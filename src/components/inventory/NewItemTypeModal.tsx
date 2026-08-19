'use client';

import { useState } from 'react';
import type { InventoryItem } from '@/types';
import { CATEGORIES, UNITS_OF_MEASURE } from '@/hooks/useInventory';
import styles from './NewItemTypeModal.module.css';

interface NewItemTypeModalProps {
  onClose: () => void;
  onSubmit: (data: Partial<InventoryItem>) => void;
}

export function NewItemTypeModal({ onClose, onSubmit }: NewItemTypeModalProps) {
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [uom, setUom] = useState('unit');
  const [unitPrice, setUnitPrice] = useState('');
  const [threshold, setThreshold] = useState('10');
  const [reorderQty, setReorderQty] = useState('20');
  const [serialTracked, setSerialTracked] = useState(false);
  const [warrantyMonths, setWarrantyMonths] = useState('60');
  const [supplier, setSupplier] = useState('');
  const [description, setDescription] = useState('');

  const finalCategory = category === '__custom__' ? customCategory : category;

  function canSubmit() {
    return name.trim().length > 0 && finalCategory.trim().length > 0 && parseInt(threshold) > 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit()) return;
    onSubmit({
      name: name.trim(),
      sku: sku.trim() || `SKU-${Date.now()}`,
      category: finalCategory.trim(),
      description: description.trim() || undefined,
      unitOfMeasure: uom,
      unitPrice: Math.round(parseFloat(unitPrice || '0') * 100),
      stockQuantity: 0,
      reservedQuantity: 0,
      lowStockThreshold: parseInt(threshold),
      reorderQuantity: parseInt(reorderQty),
      serialTracked,
      defaultWarrantyMonths: serialTracked ? parseInt(warrantyMonths) : undefined,
      supplier: supplier.trim() || undefined,
      location: 'warehouse',
    });
    onClose();
  }

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal aria-label="New Item Type">
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <div className={styles.title}>New Item Type</div>
            <div className={styles.subtitle}>Define what this business tracks — setup, not receiving</div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form className={styles.body} onSubmit={handleSubmit}>
          {/* Tracking mode toggle — most important decision, shown first */}
          <div className={styles.toggleSection}>
            <button
              type="button"
              className={`${styles.toggleBtn} ${!serialTracked ? styles.toggleActive : ''}`}
              onClick={() => setSerialTracked(false)}
              id="item-type-bulk"
            >
              <span className={styles.toggleIcon}>📦</span>
              <div>
                <div className={styles.toggleLabel}>Bulk / Consumable</div>
                <div className={styles.toggleDesc}>Track by quantity only — screws, cable, fuses</div>
              </div>
            </button>
            <button
              type="button"
              className={`${styles.toggleBtn} ${serialTracked ? styles.toggleActive : ''}`}
              onClick={() => setSerialTracked(true)}
              id="item-type-serialized"
            >
              <span className={styles.toggleIcon}>🔖</span>
              <div>
                <div className={styles.toggleLabel}>Serialized Asset</div>
                <div className={styles.toggleDesc}>Each unit has a serial number — inverters, panels, batteries</div>
              </div>
            </button>
          </div>

          {/* Name & SKU row */}
          <div className={styles.row}>
            <div className="field" style={{ flex: 2 }}>
              <label className="label" htmlFor="item-name">Item Name *</label>
              <input
                id="item-name"
                className="input"
                placeholder="e.g. Hybrid Inverter 5kW"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label className="label" htmlFor="item-sku">SKU</label>
              <input
                id="item-sku"
                className="input"
                placeholder="Auto-generated"
                value={sku}
                onChange={e => setSku(e.target.value)}
                style={{ fontFamily: 'monospace', fontSize: 12 }}
              />
            </div>
          </div>

          {/* Category & UOM row */}
          <div className={styles.row}>
            <div className="field" style={{ flex: 1 }}>
              <label className="label" htmlFor="item-category">Category *</label>
              <select
                id="item-category"
                className="input"
                value={category}
                onChange={e => setCategory(e.target.value)}
                required
              >
                <option value="">Select category…</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                <option value="__custom__">+ New category</option>
              </select>
            </div>
            {category === '__custom__' && (
              <div className="field" style={{ flex: 1 }}>
                <label className="label" htmlFor="item-custom-cat">Category Name *</label>
                <input
                  id="item-custom-cat"
                  className="input"
                  placeholder="New category name…"
                  value={customCategory}
                  onChange={e => setCustomCategory(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="field" style={{ flex: 1 }}>
              <label className="label" htmlFor="item-uom">Unit of Measure</label>
              <select
                id="item-uom"
                className="input"
                value={uom}
                onChange={e => setUom(e.target.value)}
              >
                {UNITS_OF_MEASURE.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>

          {/* Price & Thresholds */}
          <div className={styles.row}>
            <div className="field" style={{ flex: 1 }}>
              <label className="label" htmlFor="item-price">Unit Price ($)</label>
              <input
                id="item-price"
                type="number"
                min={0}
                step="0.01"
                placeholder="0.00"
                className="input"
                value={unitPrice}
                onChange={e => setUnitPrice(e.target.value)}
              />
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label className="label" htmlFor="item-threshold">Low-Stock Threshold *</label>
              <input
                id="item-threshold"
                type="number"
                min={1}
                className="input"
                value={threshold}
                onChange={e => setThreshold(e.target.value)}
                required
              />
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label className="label" htmlFor="item-reorder">Reorder Quantity</label>
              <input
                id="item-reorder"
                type="number"
                min={1}
                className="input"
                value={reorderQty}
                onChange={e => setReorderQty(e.target.value)}
              />
            </div>
          </div>

          {/* Warranty — only for serialized */}
          {serialTracked && (
            <div className={styles.warrantySection}>
              <div className={styles.warrantySectionTitle}>Warranty Settings</div>
              <div className={styles.row}>
                <div className="field" style={{ flex: 1 }}>
                  <label className="label" htmlFor="item-warranty">Default Warranty (months)</label>
                  <input
                    id="item-warranty"
                    type="number"
                    min={0}
                    className="input"
                    value={warrantyMonths}
                    onChange={e => setWarrantyMonths(e.target.value)}
                    placeholder="e.g. 60 for 5 years"
                  />
                </div>
                <div className="field" style={{ flex: 1, alignSelf: 'flex-end', paddingBottom: 0 }}>
                  <div className={styles.warrantyPreview}>
                    ≈ {Math.round(parseInt(warrantyMonths || '0') / 12 * 10) / 10} years from install date
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Supplier & Description */}
          <div className="field">
            <label className="label" htmlFor="item-supplier">Default Supplier</label>
            <input
              id="item-supplier"
              className="input"
              placeholder="Supplier name…"
              value={supplier}
              onChange={e => setSupplier(e.target.value)}
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="item-desc">Description</label>
            <textarea
              id="item-desc"
              className="input"
              placeholder="Brief description of this item…"
              rows={2}
              value={description}
              onChange={e => setDescription(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div className={styles.footer}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!canSubmit()}
              id="new-item-type-submit"
            >
              Create Item Type
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
