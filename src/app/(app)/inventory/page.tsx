'use client';

import { useState, useMemo } from 'react';
import { useInventory, LOCATIONS, CATEGORIES, SERIAL_STATUS_CONFIG, WARRANTY_STATUS } from '@/hooks/useInventory';
import { useAppStore } from '@/store/useAppStore';
import type { InventoryItem, SerializedAsset, StockLocation } from '@/types';

import { LowStockStrip }     from '@/components/inventory/LowStockStrip';
import { ReceiveStockModal } from '@/components/inventory/ReceiveStockModal';
import { NewItemTypeModal }  from '@/components/inventory/NewItemTypeModal';
import { TransferModal }     from '@/components/inventory/TransferModal';
import { ItemDetailPanel }   from '@/components/inventory/ItemDetailPanel';
import { StockTable }        from '@/components/inventory/StockTable';
import { SerializedTable }   from '@/components/inventory/SerializedTable';

import styles from './inventory.module.css';

type View = 'stock' | 'serialized';
type SortKey = 'low_stock_first' | 'recently_received' | 'alphabetical';

function formatCurrency(cents: number) {
  return '$' + (cents / 100).toLocaleString('en-US', { maximumFractionDigits: 0 });
}

export default function InventoryPage() {
  const {
    items, serials, lowStockItems, totalValue,
    addItemType, receiveStock, transferStock, adjustQuantity, markSerialFaulty,
    getItemMovements, getItemSerials, draftPurchaseOrder,
  } = useInventory();
  const { addToast } = useAppStore();

  // ---- View state ----
  const [view, setView] = useState<View>('stock');

  // ---- Filters ----
  const [search, setSearch]       = useState('');
  const [filterCat, setFilterCat] = useState('');
  const [filterLoc, setFilterLoc] = useState<StockLocation | ''>('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterWarranty, setFilterWarranty] = useState('');
  const [sortKey, setSortKey]     = useState<SortKey>('low_stock_first');

  // ---- Modal / panel state ----
  const [showReceive, setShowReceive]   = useState(false);
  const [showNewType, setShowNewType]   = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);
  const [preselectedTransferItem, setPreselectedTransferItem] = useState<string | undefined>();
  const [preselectedReceiveItem, setPreselectedReceiveItem]   = useState<string | undefined>();

  const [selectedItem,   setSelectedItem]   = useState<InventoryItem | null>(null);
  const [selectedSerial, setSelectedSerial] = useState<SerializedAsset | null>(null);

  // ---- Filtered & sorted items (Stock view) ----
  const filteredItems = useMemo(() => {
    let list = [...items];

    if (search)       list = list.filter(i =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.sku.toLowerCase().includes(search.toLowerCase()) ||
      i.category.toLowerCase().includes(search.toLowerCase())
    );
    if (filterCat)    list = list.filter(i => i.category === filterCat);
    if (filterLoc)    list = list.filter(i => i.location === filterLoc);
    if (filterStatus) list = list.filter(i => i.status === filterStatus);

    if (sortKey === 'low_stock_first') {
      const order = { out_of_stock: 0, low_stock: 1, in_stock: 2 };
      list.sort((a, b) => order[a.status] - order[b.status]);
    } else if (sortKey === 'alphabetical') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    }

    return list;
  }, [items, search, filterCat, filterLoc, filterStatus, sortKey]);

  // ---- Filtered serials (Serialized view) ----
  const filteredSerials = useMemo(() => {
    let list = [...serials];

    if (search)        list = list.filter(s =>
      s.serialNumber.toLowerCase().includes(search.toLowerCase()) ||
      s.itemName.toLowerCase().includes(search.toLowerCase()) ||
      (s.customerName?.toLowerCase() ?? '').includes(search.toLowerCase()) ||
      (s.jobTitle?.toLowerCase() ?? '').includes(search.toLowerCase())
    );
    if (filterCat)     list = list.filter(s => s.itemCategory === filterCat);
    if (filterLoc)     list = list.filter(s => s.location === filterLoc);
    if (filterStatus)  list = list.filter(s => s.status === filterStatus);
    if (filterWarranty) {
      list = list.filter(s => {
        const wc = WARRANTY_STATUS(s.warrantyExpiry);
        if (filterWarranty === 'active')        return wc.label === 'Active';
        if (filterWarranty === 'expiring_soon') return wc.label === 'Expiring Soon';
        if (filterWarranty === 'expired')       return wc.label === 'Expired';
        return true;
      });
    }

    return list;
  }, [serials, search, filterCat, filterLoc, filterStatus, filterWarranty]);

  // ---- KPI counts ----
  const kpiSerialCount  = serials.length;
  const kpiLowCount     = lowStockItems.filter(i => i.status === 'low_stock').length;
  const kpiOutCount     = lowStockItems.filter(i => i.status === 'out_of_stock').length;

  // ---- Handlers ----
  function handleCreatePO(item: InventoryItem) {
    const po = draftPurchaseOrder(item.id);
    if (po) {
      addToast(
        `PO drafted: ${po.quantity}× ${po.itemName} from ${po.supplier ?? 'supplier'}`,
        'success',
      );
    }
  }

  function handleReceiveSubmit(
    itemId: string, qty: number, supplier: string, cost: number, sn: string[],
  ) {
    receiveStock(itemId, qty, supplier, cost, sn);
    const item = items.find(i => i.id === itemId);
    addToast(`${qty}× ${item?.name ?? 'item'} received into warehouse`, 'success');
  }

  function handleTransferSubmit(
    itemId: string, qty: number, from: StockLocation, to: StockLocation, sns: string[],
  ) {
    transferStock(itemId, qty, from, to, sns);
    const fromLabel = LOCATIONS.find(l => l.value === from)?.label ?? from;
    const toLabel   = LOCATIONS.find(l => l.value === to)?.label ?? to;
    addToast(`${qty} unit${qty !== 1 ? 's' : ''} transferred: ${fromLabel} → ${toLabel}`, 'success');
  }

  function handleAdjustQty(itemId: string, delta: number, reason: string) {
    adjustQuantity(itemId, delta, reason);
    addToast(`Quantity adjusted (${delta > 0 ? '+' : ''}${delta}) — ${reason}`, 'info');
  }

  function handleMarkFaulty(serialId: string, notes: string) {
    markSerialFaulty(serialId, notes);
    addToast('Unit marked as faulty and returned to warehouse', 'info');
  }

  function openTransferFor(item: InventoryItem) {
    setPreselectedTransferItem(item.id);
    setShowTransfer(true);
  }

  function openReceiveFor(item: InventoryItem) {
    // Pre-open receive modal with this item pre-selected
    setPreselectedReceiveItem(item.id);
    setShowReceive(true);
  }

  function clearFilters() {
    setSearch('');
    setFilterCat('');
    setFilterLoc('');
    setFilterStatus('');
    setFilterWarranty('');
  }

  const hasActiveFilter = !!(search || filterCat || filterLoc || filterStatus || filterWarranty);

  return (
    <div>
      {/* Page header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Assets & Inventory</h1>
          <p className="page-subtitle">
            {items.length} item types · {kpiSerialCount} serialized units · {formatCurrency(totalValue)} total value
          </p>
        </div>
        <div className="page-actions">
          <button
            className="btn btn-secondary"
            onClick={() => setShowNewType(true)}
            id="new-item-type-btn"
          >
            + New Item Type
          </button>
          <button
            className="btn btn-primary"
            onClick={() => { setPreselectedReceiveItem(undefined); setShowReceive(true); }}
            id="receive-stock-btn"
          >
            📥 Receive Stock
          </button>
        </div>
      </div>

      {/* KPI strip */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        <div className="kpi-card">
          <div className="kpi-label">Total Item Types</div>
          <div className="kpi-value">{items.length}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Inventory Value</div>
          <div className="kpi-value" style={{ fontSize: 20 }}>{formatCurrency(totalValue)}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Serialized Units</div>
          <div className="kpi-value">{kpiSerialCount}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Low Stock</div>
          <div className="kpi-value" style={{ color: 'var(--amber)' }}>{kpiLowCount}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Out of Stock</div>
          <div className="kpi-value" style={{ color: 'var(--red)' }}>{kpiOutCount}</div>
        </div>
      </div>

      {/* Low-stock alert strip */}
      <LowStockStrip items={lowStockItems} onCreatePO={handleCreatePO} />

      {/* View toggle + Filter bar */}
      <div className={styles.controlBar}>
        {/* View toggle */}
        <div className={styles.viewToggle}>
          <button
            className={`${styles.toggleBtn} ${view === 'stock' ? styles.toggleBtnActive : ''}`}
            onClick={() => setView('stock')}
            id="view-toggle-stock"
          >
            📦 Stock
          </button>
          <button
            className={`${styles.toggleBtn} ${view === 'serialized' ? styles.toggleBtnActive : ''}`}
            onClick={() => setView('serialized')}
            id="view-toggle-serialized"
          >
            🔖 Serialized Assets
          </button>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          <input
            className="input"
            placeholder={view === 'stock' ? 'Search items…' : 'Search serial, job, customer…'}
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: 220 }}
            id="inventory-search"
          />

          <select
            className="input"
            value={filterCat}
            onChange={e => setFilterCat(e.target.value)}
            style={{ width: 150 }}
            id="filter-category"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <select
            className="input"
            value={filterLoc}
            onChange={e => setFilterLoc(e.target.value as StockLocation | '')}
            style={{ width: 140 }}
            id="filter-location"
          >
            <option value="">All Locations</option>
            {LOCATIONS.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
          </select>

          {view === 'stock' && (
            <select
              className="input"
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              style={{ width: 140 }}
              id="filter-status"
            >
              <option value="">All Status</option>
              <option value="in_stock">In Stock</option>
              <option value="low_stock">Low Stock</option>
              <option value="out_of_stock">Out of Stock</option>
            </select>
          )}

          {view === 'serialized' && (
            <>
              <select
                className="input"
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
                style={{ width: 140 }}
                id="filter-serial-status"
              >
                <option value="">All Status</option>
                {Object.entries(SERIAL_STATUS_CONFIG).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
              <select
                className="input"
                value={filterWarranty}
                onChange={e => setFilterWarranty(e.target.value)}
                style={{ width: 150 }}
                id="filter-warranty"
              >
                <option value="">All Warranty</option>
                <option value="active">Active</option>
                <option value="expiring_soon">Expiring Soon</option>
                <option value="expired">Expired</option>
              </select>
            </>
          )}

          {view === 'stock' && (
            <select
              className="input"
              value={sortKey}
              onChange={e => setSortKey(e.target.value as SortKey)}
              style={{ width: 170 }}
              id="sort-select"
            >
              <option value="low_stock_first">Low Stock First</option>
              <option value="recently_received">Recently Updated</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          )}

          {hasActiveFilter && (
            <button className="btn btn-ghost btn-sm" onClick={clearFilters} id="clear-filters">
              ✕ Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="table-wrap">
        <div className={styles.tableHeader}>
          <div className="section-title">
            {view === 'stock'
              ? `${filteredItems.length} item${filteredItems.length !== 1 ? 's' : ''}`
              : `${filteredSerials.length} unit${filteredSerials.length !== 1 ? 's' : ''}`}
          </div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => { setPreselectedTransferItem(undefined); setShowTransfer(true); }}
            id="transfer-btn"
          >
            ⇄ Transfer Stock
          </button>
        </div>

        {view === 'stock' ? (
          <StockTable
            items={filteredItems}
            onRowClick={setSelectedItem}
            onTransfer={openTransferFor}
            onReceive={openReceiveFor}
          />
        ) : (
          <SerializedTable
            assets={filteredSerials}
            onRowClick={setSelectedSerial}
          />
        )}
      </div>

      {/* ---- Modals ---- */}
      {showReceive && (
        <ReceiveStockModal
          items={items}
          onClose={() => { setShowReceive(false); setPreselectedReceiveItem(undefined); }}
          onSubmit={handleReceiveSubmit}
        />
      )}

      {showNewType && (
        <NewItemTypeModal
          onClose={() => setShowNewType(false)}
          onSubmit={data => {
            addItemType(data);
            addToast(`Item type "${data.name}" created`, 'success');
          }}
        />
      )}

      {showTransfer && (
        <TransferModal
          items={items}
          serials={serials}
          preselectedItemId={preselectedTransferItem}
          onClose={() => { setShowTransfer(false); setPreselectedTransferItem(undefined); }}
          onSubmit={handleTransferSubmit}
        />
      )}

      {/* ---- Detail Panel ---- */}
      {(selectedItem || selectedSerial) && (
        <ItemDetailPanel
          item={selectedItem ?? undefined}
          serial={selectedSerial ?? undefined}
          movements={getItemMovements(
            selectedItem?.id ?? selectedSerial?.itemId ?? ''
          )}
          allSerials={selectedItem ? getItemSerials(selectedItem.id) : []}
          onClose={() => { setSelectedItem(null); setSelectedSerial(null); }}
          onAdjustQty={handleAdjustQty}
          onMarkFaulty={handleMarkFaulty}
          onTransfer={item => { setSelectedItem(null); openTransferFor(item); }}
          onReceive={item => { setSelectedItem(null); openReceiveFor(item); }}
        />
      )}
    </div>
  );
}
