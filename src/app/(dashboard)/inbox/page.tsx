'use client';

import { useState } from 'react';
import s from '../shared.module.css';
import styles from './inbox.module.css';

const conversations = [
  { id: 1, name: 'Sarah Chen', company: 'Innovate Solutions', preview: 'Re: API integration issue — the rate limiting is still...', time: '5m', unread: 2, status: 'active', init: 'SC' },
  { id: 2, name: 'Acme Corp Support', company: 'Acme Corp', preview: 'Can we schedule a demo for our team next week?', time: '22m', unread: 1, status: 'trial', init: 'AC' },
  { id: 3, name: 'Brim Milhers', company: 'Milhers Inc', preview: 'Thanks for the proposal. Let me review with the...', time: '1h', unread: 0, status: 'lead', init: 'BM' },
  { id: 4, name: 'TechYard Team', company: 'TechYard', preview: 'The invoice was received. We will process it by...', time: '3h', unread: 0, status: 'active', init: 'TY' },
  { id: 5, name: 'GlobalForce LLC', company: 'GlobalForce', preview: 'Hi, can you send over the SLA document again?', time: '1d', unread: 0, status: 'inactive', init: 'GF' },
];

const messages = [
  { role: 'customer', name: 'Sarah Chen', text: 'Hi, the API integration is throwing rate limit errors on our production system. We need this resolved urgently.', time: '10:02 AM' },
  { role: 'agent', name: 'Eleanor Pena', text: "Hi Sarah! I'm looking into this now. Can you share the error logs or the specific endpoint that is being affected?", time: '10:08 AM' },
  { role: 'customer', name: 'Sarah Chen', text: 'Sure — here are the logs. It happens on /api/v2/customers endpoint when batch importing more than 100 records.', time: '10:14 AM' },
  { role: 'agent', name: 'Eleanor Pena', text: "Got it. The batch limit was reduced to 50 in the latest release. I'll escalate this to engineering to increase it back. In the meantime, try batches of 50.", time: '10:21 AM' },
  { role: 'customer', name: 'Sarah Chen', text: 'Okay, we can work with that. Please make this a priority — we have a migration scheduled for tomorrow.', time: '10:23 AM' },
];

export default function InboxPage() {
  const [activeConv, setActiveConv] = useState(conversations[0]);
  const [filter, setFilter] = useState('all');
  const [chatMessages, setChatMessages] = useState(messages);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg = {
      role: 'agent',
      name: 'Evan Yates', // Assuming logged in user
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages([...chatMessages, newMsg]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className={styles.layout}>
      {/* Left: Conversation List */}
      <div className={styles.leftCol}>
        <div className={styles.leftHeader}>
          <div className={s.panelTitle} style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Inbox</div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className={s.iconBtn}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
          </div>
        </div>

        <div className={styles.searchRow}>
          <div className={s.searchBar} style={{ width: '100%' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-muted)', flexShrink: 0 }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" placeholder="Search conversations..." className={s.searchInput} />
          </div>
        </div>

        <div className={styles.filterTabs}>
          {['all', 'unread', 'tickets', 'resolved'].map(f => (
            <button key={f} className={`${styles.filterTab} ${filter === f ? styles.filterTabActive : ''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className={styles.convList}>
          {conversations.map(conv => (
            <div key={conv.id} className={`${styles.convItem} ${activeConv.id === conv.id ? styles.convActive : ''}`} onClick={() => setActiveConv(conv)}>
              <div className={s.avatar} style={{ flexShrink: 0 }}>{conv.init}</div>
              <div className={styles.convInfo}>
                <div className={styles.convTop}>
                  <div className={styles.convName}>{conv.name}</div>
                  <div className={styles.convTime}>{conv.time}</div>
                </div>
                <div className={styles.convCompany}>{conv.company}</div>
                <div className={styles.convPreview}>{conv.preview}</div>
              </div>
              {conv.unread > 0 && <div className={styles.unreadBadge}>{conv.unread}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Center: Messages */}
      <div className={styles.centerCol}>
        <div className={styles.chatTopBar}>
          <div className={styles.chatTopLeft}>
            <div className={s.avatar}>{activeConv.init}</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{activeConv.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{activeConv.company}</div>
            </div>
          </div>
          <div className={styles.chatTopRight}>
            <button className={s.iconBtn} title="Call"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></button>
            <button className={s.iconBtn} title="Assign"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></button>
            <button className="btn-secondary" style={{ width: 'auto', fontSize: 12, padding: '6px 12px' }}>Close Ticket</button>
          </div>
        </div>

        <div className={styles.messages}>
          {chatMessages.map((msg, i) => (
            <div key={i} className={`${styles.msg} ${msg.role === 'agent' ? styles.msgAgent : ''}`}>
              <div className={s.avatar} style={{ flexShrink: 0, width: 30, height: 30, fontSize: 11 }}>{msg.name.split(' ').map(n => n[0]).join('')}</div>
              <div className={styles.msgContent}>
                <div className={styles.msgMeta}>{msg.name} · {msg.time}</div>
                <div className={styles.msgBubble}>{msg.text}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.inputArea}>
          <div className={styles.inputBox}>
            <div className={styles.inputActions}>
              <button className={s.iconBtn}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg></button>
              <button className={s.iconBtn}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></button>
            </div>
            <input 
              type="text" 
              placeholder="Type a message..." 
              className={styles.inputField} 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button className={styles.sendBtn} onClick={handleSend}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Right: Customer Info */}
      <div className={styles.rightCol}>
        {/* Customer card */}
        <div className={styles.customerCard}>
          <div className={s.avatarLg}>{activeConv.init}</div>
          <div className={styles.custName}>{activeConv.name}</div>
          <div className={styles.custCompany}>{activeConv.company}</div>
          <span className={`${s.badge} ${s[activeConv.status as keyof typeof s]}`}>{activeConv.status}</span>
        </div>

        {/* AI Summary */}
        <div className={styles.aiSummary}>
          <div className={styles.aiSummaryTitle}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
            AI Summary
          </div>
          <div className={styles.aiSummaryText}>
            High-value Enterprise prospect. Renewal in 45 days. Current issue: API rate limiting — escalated to Eng. Risk: medium. Sentiment: frustrated but engaged.
          </div>
        </div>

        {/* Tasks */}
        <div className={s.panel} style={{ borderRadius: 0, border: 'none', borderBottom: '1px solid var(--border-light)', boxShadow: 'none' }}>
          <div className={s.panelHeader}><div className={s.panelTitle}>Open Tasks</div><button className={s.iconBtn}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button></div>
          <div className={s.panelBody} style={{ paddingTop: 0 }}>
            {[
              { t: 'Resolve API rate limit issue', due: 'Today', priority: 'high' },
              { t: 'Send enterprise proposal', due: 'Oct 30', priority: 'medium' },
            ].map((task, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border-light)', alignItems: 'flex-start' }}>
                <div style={{ width: 14, height: 14, border: '2px solid var(--border-light)', borderRadius: 3, flexShrink: 0, marginTop: 2 }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{task.t}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Due {task.due}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className={s.panel} style={{ borderRadius: 0, border: 'none', boxShadow: 'none' }}>
          <div className={s.panelHeader}><div className={s.panelTitle}>Recent Invoices</div></div>
          <div className={s.panelBody} style={{ paddingTop: 0 }}>
            {[
              { inv: 'INV-2024-1041', amount: '$4,200', status: 'paid' },
              { inv: 'INV-2024-0988', amount: '$4,200', status: 'pending' },
            ].map((inv, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{inv.inv}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{inv.amount}</div>
                </div>
                <span className={`${s.badge} ${inv.status === 'paid' ? s.active : s.pending}`}>{inv.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
