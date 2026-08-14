'use client';

import React, { useState } from 'react';
import s from '../shared.module.css';
import styles from './invoices.module.css';
import { useToast } from '../../components/ToastProvider';
import { useModal } from '../../components/ModalProvider';

const metrics = [
  { label: 'Total Revenue', value: '$124,500', icon: '💰' },
  { label: 'Outstanding', value: '$12,450', icon: '⏳' },
  { label: 'Overdue', value: '$3,200', icon: '⚠️' },
  { label: 'Drafts', value: '4', icon: '📝' }
];

const invoices = [
  { id: 'INV-2041', client: 'Sarah Chen', img: '/assets/avatar_2_1786047832137.png', amount: '$4,500.00', date: 'Nov 12, 2024', status: 'paid' },
  { id: 'INV-2042', client: 'Innovate Tech', img: '/assets/avatar_1_1786047823658.png', amount: '$1,250.00', date: 'Nov 14, 2024', status: 'pending' },
  { id: 'INV-2043', client: 'Emily Tyler', img: '/assets/avatar_3_1786047841093.png', amount: '$3,200.00', date: 'Nov 01, 2024', status: 'overdue' },
  { id: 'INV-2044', client: 'Global Solutions', img: '/assets/avatar_1_1786047823658.png', amount: '$850.00', date: 'Nov 16, 2024', status: 'paid' },
  { id: 'INV-2045', client: 'Oscar Holloway', img: '/assets/avatar_2_1786047832137.png', amount: '$5,400.00', date: 'Nov 18, 2024', status: 'pending' },
];

export default function InvoicesPage() {
  const { showToast } = useToast();
  const { openModal } = useModal();
  const [showReminderAI, setShowReminderAI] = useState(true);
  const [showDiscountAI, setShowDiscountAI] = useState(true);

  const handleSendReminder = () => {
    showToast('Reminder sent via WhatsApp to Emily Tyler', 'success');
    setShowReminderAI(false);
  };

  const handleEnableDiscount = () => {
    showToast('5% early-payment discount enabled for all eligible retainers', 'success');
    setShowDiscountAI(false);
  };

  const handleCreateInvoice = () => {
    openModal('Create New Invoice', (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Client Name</label>
          <input type="text" placeholder="e.g. Acme Corp" style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--border-light)' }} />
        </div>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Amount</label>
          <input type="number" placeholder="$0.00" style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--border-light)' }} />
        </div>
        <button className="btn-primary" onClick={() => showToast('Invoice generated successfully!')} style={{ marginTop: '8px' }}>Generate Invoice</button>
      </div>
    ));
  };
  return (
    <div className={styles.layout}>
      
      {/* Header */}
      <div className={s.pageHeader}>
        <div>
          <h1 className={s.pageTitle}>Invoices & Billing</h1>
          <p className={s.pageSubtitle}>Manage your cash flow and automated payments</p>
        </div>
        <button className="btn-primary" style={{ width: 'auto' }} onClick={handleCreateInvoice}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Create Invoice
        </button>
      </div>

      {/* Metrics */}
      <div className={styles.metricsGrid}>
        {metrics.map((m, i) => (
          <div key={i} className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <div className={styles.metricTitle}>{m.label}</div>
              <div className={styles.metricIcon}>{m.icon}</div>
            </div>
            <div className={styles.metricValue}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className={styles.mainGrid}>
        
        {/* Table */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <div className={styles.panelTitle}>Recent Invoices</div>
            <button className="iconBtn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            </button>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Client</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{inv.id}</td>
                  <td>
                    <div className={styles.clientInfo}>
                      <img src={inv.img} alt={inv.client} className={styles.clientAvatar} />
                      <span className={styles.clientName}>{inv.client}</span>
                    </div>
                  </td>
                  <td style={{ fontWeight: 600 }}>{inv.amount}</td>
                  <td>{inv.date}</td>
                  <td>
                    <span className={`${styles.statusBadge} ${
                      inv.status === 'paid' ? styles.statusPaid : 
                      inv.status === 'pending' ? styles.statusPending : styles.statusOverdue
                    }`}>
                      {inv.status}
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

        {/* AI Collections Assistant */}
        <div className={styles.panel}>
          <div className={styles.aiPanel}>
            <div className={styles.aiHeader}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a10 10 0 1 0 10 10H12V2z"/><path d="M21.18 8.02c-1-2.3-2.85-4.17-5.16-5.18"/></svg>
              AI Billing Assistant
            </div>
            
            
            {showReminderAI && (
              <div className={styles.aiCard}>
                <div className={styles.aiCardText}>
                  <strong>INV-2043</strong> (Emily Tyler) is 5 days overdue. Would you like me to send a polite automated reminder via WhatsApp?
                </div>
                <div className={styles.actions}>
                  <button onClick={handleSendReminder} className="btn-primary" style={{ padding: '6px 12px', fontSize: '12px' }}>Send Reminder</button>
                  <button onClick={() => setShowReminderAI(false)} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>Ignore</button>
                </div>
              </div>
            )}

            {showDiscountAI && (
              <div className={styles.aiCard}>
                <div className={styles.aiCardText}>
                  Based on current cash flow, I recommend offering a 5% early-payment discount for next month's recurring retainers.
                </div>
                <button onClick={handleEnableDiscount} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>Enable Discount</button>
              </div>
            )}
            
            {!showReminderAI && !showDiscountAI && (
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '20px' }}>
                You're all caught up on billing insights! 🎉
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
