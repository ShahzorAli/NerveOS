'use client';

import React, { useState } from 'react';
import s from '../shared.module.css';
import styles from './notifications.module.css';
import { useToast } from '../../components/ToastProvider';

const initialNotifications = [
  {
    group: 'Today',
    items: [
      {
        id: 1,
        type: 'ai',
        title: 'AI Receptionist Action',
        time: '10 mins ago',
        desc: 'The AI Receptionist successfully scheduled 3 new appointments and resolved 2 common queries in the last hour.',
        unread: true,
        action: 'View Transcript'
      },
      {
        id: 2,
        type: 'system',
        title: 'Low Stock Alert',
        time: '2 hours ago',
        desc: 'Inventory for "Industrial Lubricant" has dropped below the threshold (2 remaining).',
        unread: true,
        action: 'Order Stock'
      }
    ]
  },
  {
    group: 'Yesterday',
    items: [
      {
        id: 3,
        type: 'billing',
        title: 'Payment Received',
        time: 'Yesterday at 3:45 PM',
        desc: 'Invoice INV-2041 for Sarah Chen ($4,500.00) has been paid successfully via Stripe.',
        unread: false,
        action: 'View Invoice'
      },
      {
        id: 4,
        type: 'ai',
        title: 'AI Workflow Executed',
        time: 'Yesterday at 9:00 AM',
        desc: 'The "Customer Onboarding" workflow was executed successfully for 5 new clients.',
        unread: false,
        action: 'View Logs'
      }
    ]
  }
];

export default function NotificationsPage() {
  const [feed, setFeed] = useState(initialNotifications);
  const { showToast } = useToast();

  const markAllAsRead = () => {
    setFeed(feed.map(group => ({
      ...group,
      items: group.items.map(item => ({ ...item, unread: false }))
    })));
    showToast('All notifications marked as read', 'success');
  };
  return (
    <div className={styles.layout}>
      
      {/* Header */}
      <div className={s.pageHeader}>
        <div>
          <h1 className={s.pageTitle}>Notifications</h1>
          <p className={s.pageSubtitle}>Stay updated on system alerts and AI activity</p>
        </div>
      </div>

      {/* Main Panel */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.panelTitle}>Your Feed</div>
          <button className={styles.markAllBtn} onClick={markAllAsRead}>Mark all as read</button>
        </div>

        <div className={styles.feed}>
          {feed.map((group, idx) => (
            <div key={idx}>
              <div className={styles.dateGroup}>{group.group}</div>
              
              {group.items.map((item) => (
                <div key={item.id} className={`${styles.notificationItem} ${item.unread ? styles.unread : ''}`}>
                  <div className={`${styles.iconWrapper} ${
                    item.type === 'ai' ? styles.iconAI : 
                    item.type === 'system' ? styles.iconSystem : styles.iconBilling
                  }`}>
                    {item.type === 'ai' ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                    ) : item.type === 'system' ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                    )}
                  </div>
                  
                  <div className={styles.content}>
                    <div className={styles.titleRow}>
                      <div className={styles.title}>{item.title}</div>
                      <div className={styles.time}>{item.time}</div>
                    </div>
                    <div className={styles.desc}>{item.desc}</div>
                    <div className={styles.actions}>
                      <button 
                        className="btn-secondary" 
                        style={{ padding: '6px 12px', fontSize: '12px', width: 'auto' }}
                        onClick={() => showToast(`Executing: ${item.action}...`, 'info')}
                      >
                        {item.action}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
