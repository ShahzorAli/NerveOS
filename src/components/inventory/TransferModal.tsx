'use client';

import { useState } from 'react';
import type { InventoryItem, SerializedAsset, StockLocation } from '@/types';
import { LOCATIONS } from '@/hooks/useInventory';
import styles from './TransferModal.module.css';

interface TransferModalProps {
  items: InventoryItem[];
  serials: SerializedAsset[];
  preselectedItemId?: string;
  onClose: () => void;
  onSubmit: (itemId: string, qty: number, from: StockLocation, to: StockLocation, serials: string[]) => void;
}

export function TransferModal({
  items, serials, preselectedItemId, onClose, onSubmit,
}: TransferModalProps) {
  const [itemId, setItemId] = useState(preselectedItemId ?? '');
  const [fromLoc, setFromLoc] = useState<StockLocation>('warehouse');
  const [toLoc, setToLoc] = useState<StockLocation>('truck_1');
  const [quantity, setQuantity] = useState(1);
  const [selectedSerials, setSelectedSerials] = useState<string[]>([]);

  const selectedItem = items.find(i => i.id === itemId);
  const itemSerials = serials.filter(
    s => s.itemId === itemId && s.location === fromLoc && s.status === 'in_stock'
  );
  const available = selectedItem
    ? selectedItem.stockQuantity - selectedItem.reservedQuantity
    : 0;

  function toggleSerial(sn: string) {
    setSelectedSerials(prev =>
      prev.includes(sn) ? prev.filter(s => s !== sn) : [...prev, sn]
    );
  }

  function canSubmit() {
    if (!itemId || fromLoc === toLoc) return false;
    if (selectedItem?.serialTracked) return selectedSerials.length > 0;
    return quantity >= 1 && quantity <= available;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit()) return;
    const finalQty = selectedItem?.serialTracked ? selectedSerials.length : quantity;
    onSubmit(itemId, finalQty, fromLoc, toLoc, selectedSerials);
    onClose();
  }

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal aria-label="Transfer Stock">
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <div className={styles.title}>Transfer Stock</div>
            <div className={styles.subtitle}>Move inventory between locations</div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form className={styles.body} onSubmit={handleSubmit}>
          {/* Item select */}
          <div className="field">
            <label className="label" htmlFor="transfer-item">Item *</label>
            <select
              id="transfer-item"
              className="input"
              value={itemId}
              onChange={e => { setItemId(e.target.value); setSelectedSerials([]); }}
              required
            >
              <option value="">Select item…</option>
              {items.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name} {item.serialTracked ? '(Serialized)' : `— ${item.stockQuantity - item.reservedQuantity} available`}
                </option>
              ))}
            </select>
          </div>

          {/* Location route */}
          <div className={styles.routeRow}>
            <div className="field" style={{ flex: 1 }}>
              <label className="label" htmlFor="transfer-from">From *</label>
              <select
                id="transfer-from"
                className="input"
                value={fromLoc}
                onChange={e => { setFromLoc(e.target.value as StockLocation); setSelectedSerials([]); }}
                required
              >
                {LOCATIONS.filter(l => l.value !== 'job_site').map(l => (
                  <option key={l.value} value={l.value}>{l.label}</option>
                ))}
              </select>
            </div>
            <div className={styles.arrow}>→</div>
            <div className="field" style={{ flex: 1 }}>
              <label className="label" htmlFor="transfer-to">To *</label>
              <select
                id="transfer-to"
                className="input"
                value={toLoc}
                onChange={e => setToLoc(e.target.value as StockLocation)}
                required
              >
                {LOCATIONS.filter(l => l.value !== fromLoc).map(l => (
                  <option key={l.value} value={l.value}>{l.label}</option>
                ))}
              </select>
            </div>
          </div>

          {fromLoc === toLoc && (
            <p className={styles.warning}>From and To locations cannot be the same.</p>
          )}

          {/* Quantity — only for bulk */}
          {selectedItem && !selectedItem.serialTracked && (
            <div className="field">
              <label className="label" htmlFor="transfer-qty">
                Quantity * <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>({available} available)</span>
              </label>
              <input
                id="transfer-qty"
                type="number"
                min={1}
                max={available}
                className="input"
                value={quantity}
                onChange={e => setQuantity(Math.min(available, Math.max(1, parseInt(e.target.value) || 1)))}
              />
            </div>
          )}

          {/* Serial picker — for serialized items */}
          {selectedItem?.serialTracked && (
            <div className={styles.serialPicker}>
              <div className={styles.serialPickerHeader}>
                <span className={styles.serialPickerTitle}>Select Units to Transfer</span>
                <span className={styles.serialCount}>{selectedSerials.length} selected</span>
              </div>
              {itemSerials.length === 0 ? (
                <div className={styles.noSerials}>
                  No units available at {LOCATIONS.find(l => l.value === fromLoc)?.label ?? fromLoc}
                </div>
              ) : (
                <div className={styles.serialGrid}>
                  {itemSerials.map(s => (
                    <button
                      key={s.id}
                      type="button"
                      className={`${styles.serialChip} ${selectedSerials.includes(s.serialNumber) ? styles.serialChipSelected : ''}`}
                      onClick={() => toggleSerial(s.serialNumber)}
                      id={`transfer-serial-${s.id}`}
                    >
                      {s.serialNumber}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className={styles.footer}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!canSubmit()}
              id="transfer-submit"
            >
              Transfer{selectedItem?.serialTracked
                ? ` ${selectedSerials.length} unit${selectedSerials.length !== 1 ? 's' : ''}`
                : ` ${quantity}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
