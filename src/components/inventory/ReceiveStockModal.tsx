'use client';

import { useState, useRef } from 'react';
import type { InventoryItem } from '@/types';
import { LOCATIONS, CATEGORIES } from '@/hooks/useInventory';
import styles from './ReceiveStockModal.module.css';

interface ReceiveStockModalProps {
  items: InventoryItem[];
  onClose: () => void;
  onSubmit: (itemId: string, qty: number, supplier: string, cost: number, serials: string[]) => void;
}

export function ReceiveStockModal({ items, onClose, onSubmit }: ReceiveStockModalProps) {
  const [itemId, setItemId] = useState('');
  const [search, setSearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [supplier, setSupplier] = useState('');
  const [costPerUnit, setCostPerUnit] = useState('');
  const [serialInputs, setSerialInputs] = useState<string[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);

  const selectedItem = items.find(i => i.id === itemId);
  const filteredItems = items.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.sku.toLowerCase().includes(search.toLowerCase())
  );

  function selectItem(item: InventoryItem) {
    setItemId(item.id);
    setSearch(item.name);
    setShowDropdown(false);
    if (item.supplier) setSupplier(item.supplier);
    if (item.serialTracked) {
      setSerialInputs(Array(quantity).fill(''));
    } else {
      setSerialInputs([]);
    }
  }

  function handleQtyChange(val: number) {
    const q = Math.max(1, val);
    setQuantity(q);
    if (selectedItem?.serialTracked) {
      setSerialInputs(prev => {
        const arr = [...prev];
        while (arr.length < q) arr.push('');
        return arr.slice(0, q);
      });
    }
  }

  function handleSerialChange(idx: number, val: string) {
    setSerialInputs(prev => {
      const arr = [...prev];
      arr[idx] = val;
      return arr;
    });
  }

  function canSubmit() {
    if (!itemId || !supplier || quantity < 1) return false;
    if (selectedItem?.serialTracked) {
      return serialInputs.every(s => s.trim().length > 0);
    }
    return true;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit()) return;
    const cost = Math.round(parseFloat(costPerUnit || '0') * 100);
    onSubmit(itemId, quantity, supplier, cost, serialInputs.filter(Boolean));
    onClose();
  }

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal aria-label="Receive Stock">
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <div className={styles.title}>Receive Stock</div>
            <div className={styles.subtitle}>Record incoming inventory from a supplier</div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form className={styles.body} onSubmit={handleSubmit}>
          {/* Item type autocomplete */}
          <div className="field">
            <label className="label">Item Type *</label>
            <div className={styles.autocomplete}>
              <input
                ref={searchRef}
                className="input"
                placeholder="Search by name or SKU…"
                value={search}
                onChange={e => { setSearch(e.target.value); setShowDropdown(true); setItemId(''); setSerialInputs([]); }}
                onFocus={() => setShowDropdown(true)}
                autoComplete="off"
                id="receive-item-search"
              />
              {showDropdown && filteredItems.length > 0 && (
                <div className={styles.dropdown}>
                  {filteredItems.map(item => (
                    <button
                      key={item.id}
                      type="button"
                      className={styles.dropdownItem}
                      onClick={() => selectItem(item)}
                    >
                      <div className={styles.dropdownItemLeft}>
                        <span className={styles.dropdownName}>{item.name}</span>
                        <span className={styles.dropdownSku}>{item.sku}</span>
                      </div>
                      <div className={styles.dropdownRight}>
                        {item.serialTracked && (
                          <span className={styles.serialBadge}>Serialized</span>
                        )}
                        <span className={styles.dropdownCategory}>{item.category}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            {selectedItem && (
              <div className={styles.selectedInfo}>
                <span>📦 {selectedItem.stockQuantity} currently on hand · threshold {selectedItem.lowStockThreshold}</span>
                {selectedItem.serialTracked && (
                  <span className={styles.serialBadge} style={{ marginLeft: 8 }}>Serialized — requires serial numbers</span>
                )}
              </div>
            )}
          </div>

          {/* Quantity & Cost row */}
          <div className={styles.row}>
            <div className="field" style={{ flex: 1 }}>
              <label className="label" htmlFor="receive-qty">Quantity Received *</label>
              <input
                id="receive-qty"
                type="number"
                min={1}
                className="input"
                value={quantity}
                onChange={e => handleQtyChange(parseInt(e.target.value) || 1)}
                disabled={!selectedItem}
              />
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label className="label" htmlFor="receive-cost">Cost per Unit ($)</label>
              <input
                id="receive-cost"
                type="number"
                min={0}
                step="0.01"
                placeholder="0.00"
                className="input"
                value={costPerUnit}
                onChange={e => setCostPerUnit(e.target.value)}
                disabled={!selectedItem}
              />
            </div>
          </div>

          {/* Supplier */}
          <div className="field">
            <label className="label" htmlFor="receive-supplier">Supplier *</label>
            <input
              id="receive-supplier"
              type="text"
              className="input"
              placeholder="Supplier name…"
              value={supplier}
              onChange={e => setSupplier(e.target.value)}
            />
          </div>

          {/* Serial number capture — only for serialized items */}
          {selectedItem?.serialTracked && quantity > 0 && (
            <div className={styles.serialSection}>
              <div className={styles.serialHeader}>
                <span className={styles.serialTitle}>
                  🔖 Serial Numbers ({quantity} required)
                </span>
                <span className={styles.serialHint}>One per unit — scan or type</span>
              </div>

              <div className={styles.serialList}>
                {serialInputs.map((sn, idx) => (
                  <div key={idx} className={styles.serialRow}>
                    <span className={styles.serialIndex}>#{idx + 1}</span>
                    <input
                      className={`input ${styles.serialInput}`}
                      placeholder={`Serial number ${idx + 1}…`}
                      value={sn}
                      onChange={e => handleSerialChange(idx, e.target.value)}
                      id={`receive-serial-${idx}`}
                    />
                    <button
                      type="button"
                      className={styles.scanBtn}
                      title="Scan barcode/QR"
                      onClick={() => {
                        // Placeholder — barcode scan integration
                        const fake = `SN-${Date.now()}-${idx}`;
                        handleSerialChange(idx, fake);
                      }}
                    >
                      📷
                    </button>
                  </div>
                ))}
              </div>

              {serialInputs.some(s => !s.trim()) && (
                <p className={styles.serialWarning}>
                  All serial numbers must be filled before submitting.
                </p>
              )}
            </div>
          )}

          {/* Footer */}
          <div className={styles.footer}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!canSubmit()}
              id="receive-stock-submit"
            >
              Receive {quantity > 0 ? quantity : ''} {selectedItem?.unitOfMeasure ?? 'Unit'}{quantity !== 1 ? 's' : ''}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
