'use client';

import { useInventory } from '@/hooks/useInventory';
import { useAppStore } from '@/store/useAppStore';
import styles from './inventory.module.css';

function formatCurrency(cents: number) {
  return '$' + (cents / 100).toLocaleString('en-US', { maximumFractionDigits: 0 });
}

export default function InventoryPage() {
  const { items, lowStockItems, totalValue } = useInventory();
  const { addToast } = useAppStore();

  const statusMap = {
    in_stock:     { label: 'In Stock',    cls: 'badge-green' },
    low_stock:    { label: 'Low Stock',   cls: 'badge-amber' },
    out_of_stock: { label: 'Out of Stock', cls: 'badge-red' },
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Assets & Inventory</h1>
          <p className="page-subtitle">{items.length} items · {formatCurrency(totalValue)} total value</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary" onClick={() => addToast('Purchase Order drafted', 'success')}>Draft PO</button>
          <button className="btn btn-primary" onClick={() => addToast('Add item form coming soon', 'info')}>+ Add Item</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="kpi-card"><div className="kpi-label">Total Items</div><div className="kpi-value">{items.length}</div></div>
        <div className="kpi-card"><div className="kpi-label">Inventory Value</div><div className="kpi-value">{formatCurrency(totalValue)}</div></div>
        <div className="kpi-card"><div className="kpi-label">Low Stock</div><div className="kpi-value" style={{ color: 'var(--amber)' }}>{lowStockItems.filter(i => i.status === 'low_stock').length}</div></div>
        <div className="kpi-card"><div className="kpi-label">Out of Stock</div><div className="kpi-value" style={{ color: 'var(--red)' }}>{lowStockItems.filter(i => i.status === 'out_of_stock').length}</div></div>
      </div>

      {/* AI Alert */}
      {lowStockItems.length > 0 && (
        <div className={styles.aiBanner}>
          <span className={styles.aiIcon}>✦</span>
          <div className={styles.aiContent}>
            <div className={styles.aiTitle}>AI Predictive Alert</div>
            <div className={styles.aiDesc}>
              Based on upcoming installations, you may run short on <strong>Hybrid Inverter 5kW</strong> (12 in stock, 32 needed next week).
            </div>
          </div>
          <button className="btn btn-primary btn-sm" style={{ background: 'var(--purple)', borderColor: 'var(--purple)' }} onClick={() => addToast('Purchase Order drafted for 20× Hybrid Inverter', 'success')}>
            Auto-Draft PO
          </button>
        </div>
      )}

      {/* Table */}
      <div className="table-wrap">
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
          <div className="section-title">Current Stock</div>
          <input className="input" placeholder="Search items…" style={{ width: 220 }} />
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Item</th><th>Category</th><th>SKU</th><th>Unit Price</th><th>Stock</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => {
              const sm = statusMap[item.status];
              return (
                <tr key={item.id}>
                  <td><strong>{item.name}</strong></td>
                  <td><span className="badge badge-slate">{item.category}</span></td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text-muted)' }}>{item.sku}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(item.unitPrice)}</td>
                  <td>
                    <span style={{ fontWeight: 700, fontSize: 15, color: item.status === 'out_of_stock' ? 'var(--red)' : item.status === 'low_stock' ? 'var(--amber)' : 'var(--text-primary)' }}>
                      {item.stockQuantity}
                    </span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 4 }}>/ {item.lowStockThreshold} min</span>
                  </td>
                  <td><span className={`badge ${sm.cls}`}>{sm.label}</span></td>
                  <td>
                    <button className="btn btn-ghost btn-sm" onClick={() => addToast(`Editing ${item.name}`, 'info')}>Edit</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
