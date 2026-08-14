'use client';

import React, { useState } from 'react';
import s from '../shared.module.css';
import styles from './inventory.module.css';
import { useToast } from '../../components/ToastProvider';
import { useModal } from '../../components/ModalProvider';

const metrics = [
  { label: 'Total Items', value: '1,284', icon: '📦' },
  { label: 'Inventory Value', value: '$84,200', icon: '💎' },
  { label: 'Low Stock', value: '12', icon: '⚠️', warn: true },
  { label: 'Out of Stock', value: '3', icon: '🛑', danger: true }
];

const inventoryItems = [
  { sku: 'SOL-400W', name: 'Monocrystalline Panel 400W', category: 'Solar Panels', icon: '☀️', stock: 145, price: '$220.00', status: 'good' },
  { sku: 'INV-5KW', name: 'Hybrid Inverter 5kW', category: 'Inverters', icon: '⚡', stock: 12, price: '$1,450.00', status: 'low' },
  { sku: 'BAT-10KWH', name: 'Lithium Battery 10kWh', category: 'Batteries', icon: '🔋', stock: 2, price: '$3,850.00', status: 'low' },
  { sku: 'MNT-RL-10', name: 'Mounting Rails (10m)', category: 'Hardware', icon: '🔩', stock: 0, price: '$120.00', status: 'out' },
  { sku: 'CBL-10AWG', name: 'PV Cable 10AWG (500ft)', category: 'Wiring', icon: '🔌', stock: 45, price: '$340.00', status: 'good' },
];

export default function InventoryPage() {
  const { showToast } = useToast();
  const { openModal } = useModal();
  const [showAIBanner, setShowAIBanner] = useState(true);

  const handleDraftPO = () => {
    showToast('Purchase Order drafted for 20x Hybrid Inverters', 'success');
    setShowAIBanner(false);
  };

  const handleAddItem = () => {
    openModal('Add Inventory Item', (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Item Name</label>
          <input type="text" placeholder="e.g. Solar Panel 400W" style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--border-light)' }} />
        </div>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Initial Stock</label>
          <input type="number" placeholder="0" style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--border-light)' }} />
        </div>
        <button className="btn-primary" onClick={() => showToast('Item added to inventory!')} style={{ marginTop: '8px' }}>Save Item</button>
      </div>
    ));
  };
  return (
    <div className={styles.layout}>
      
      {/* Header */}
      <div className={s.pageHeader}>
        <div>
          <h1 className={s.pageTitle}>Inventory Management</h1>
          <p className={s.pageSubtitle}>Track stock, suppliers, and value across your warehouses</p>
        </div>
        <button className="btn-primary" style={{ width: 'auto' }} onClick={handleAddItem}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Item
        </button>
      </div>

      {/* AI Alert Banner */}
      {showAIBanner && (
        <div className={styles.aiBanner}>
          <div className={styles.aiIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
          </div>
          <div className={styles.aiContent}>
            <div className={styles.aiTitle}>AI Predictive Alert: High Usage Detected</div>
            <div className={styles.aiDesc}>
              Based on upcoming scheduled installations next week, you will need <strong>32 Hybrid Inverters</strong>. You currently only have 12 in stock. Would you like me to automatically draft a PO for your supplier?
            </div>
          </div>
          <button onClick={handleDraftPO} className="btn-primary" style={{ width: 'auto', background: 'var(--purple)' }}>Draft PO</button>
        </div>
      )}

      {/* Metrics */}
      <div className={styles.metricsGrid}>
        {metrics.map((m, i) => (
          <div key={i} className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <div className={styles.metricTitle}>{m.label}</div>
              <div className={styles.metricIcon}>{m.icon}</div>
            </div>
            <div className={`${styles.metricValue} ${m.warn ? styles.warning : ''} ${m.danger ? styles.danger : ''}`}>
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Main Table Panel */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.panelTitle}>Current Stock</div>
          <div className={styles.searchBar}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-muted)' }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" placeholder="Search SKU or Name..." />
          </div>
        </div>
        
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Item</th>
              <th>Category</th>
              <th>Unit Price</th>
              <th>Stock Level</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {inventoryItems.map((item, i) => (
              <tr key={i}>
                <td>
                  <div className={styles.itemInfo}>
                    <div className={styles.itemImage}>{item.icon}</div>
                    <div>
                      <div className={styles.itemName}>{item.name}</div>
                      <div className={styles.itemSku}>{item.sku}</div>
                    </div>
                  </div>
                </td>
                <td>{item.category}</td>
                <td style={{ fontWeight: 600 }}>{item.price}</td>
                <td style={{ fontWeight: 700, fontSize: '15px' }}>{item.stock}</td>
                <td>
                  <span className={`${styles.stockTag} ${
                    item.status === 'good' ? styles.stockGood : 
                    item.status === 'low' ? styles.stockLow : styles.stockOut
                  }`}>
                    {item.status === 'good' ? 'In Stock' : item.status === 'low' ? 'Low Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td>
                  <button className="iconBtn" onClick={() => showToast('Options menu opened', 'info')}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
