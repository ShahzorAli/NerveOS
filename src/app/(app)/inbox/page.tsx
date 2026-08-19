'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { KNOWLEDGE_SOURCE_TYPES } from '@/constants';
import styles from './inbox.module.css';

const conversations = [
  { id: 'c1', name: 'Sarah Chen', company: 'Innovate Solutions', preview: 'Critical API ticket still unresolved — can we get...', time: '2h ago', status: 'escalated', unread: true },
  { id: 'c2', name: 'Marcus Johnson', company: 'Johnson Residence', preview: 'What is the timeline for my install?', time: '4h ago', status: 'open', unread: false },
  { id: 'c3', name: 'Acme Corp', company: 'Acme Corp', preview: 'Received your proposal, have some questions...', time: '1d ago', status: 'pending', unread: false },
  { id: 'c4', name: 'Elena Rodriguez', company: undefined, preview: 'My panels are making a noise, is that normal?', time: '2d ago', status: 'resolved', unread: false },
];

const messages = [
  { role: 'user', text: 'My API integration ticket #2291 has been open for 18 hours with no response. This is critical for our go-live.', time: '8:02 AM' },
  { role: 'ai', text: 'I can see ticket #2291 — it was assigned to the backend team at 2:15 PM yesterday. I\'ve flagged this as high priority and a team member will reach out within the next 30 minutes. I\'m also sending you a summary of the current status via email right now.', time: '8:02 AM' },
  { role: 'user', text: 'I need to speak with a real person, not an AI.', time: '8:05 AM' },
  { role: 'staff', text: 'Hi Sarah, this is Evan from the NerveOS team. I\'ve pulled up your ticket now — let me get this resolved for you immediately.', time: '8:08 AM' },
];

const knowledgeArticles = [
  { id: 'a1', title: 'Solar panel installation process explained', folder: 'Installation', resolutions: 124, updated: '2 days ago' },
  { id: 'a2', title: 'Warranty terms & conditions', folder: 'Support', resolutions: 89, updated: '1 week ago' },
  { id: 'a3', title: 'Payment and financing options', folder: 'Sales', resolutions: 67, updated: '3 days ago' },
  { id: 'a4', title: 'After-installation maintenance guide', folder: 'Installation', resolutions: 45, updated: '5 days ago' },
];

const statusCls: Record<string, string> = {
  open: 'badge-blue', pending: 'badge-amber', escalated: 'badge-red', resolved: 'badge-green'
};

export default function InboxPage() {
  const [tab, setTab] = useState<'inbox' | 'knowledge'>('inbox');
  const [activeConv, setActiveConv] = useState(conversations[0]);
  const [input, setInput] = useState('');
  const { addToast } = useAppStore();

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">AI Agent Inbox</h1>
        <div className="page-actions">
          <div className={styles.tabBar}>
            <button className={`${styles.tabBtn} ${tab === 'inbox' ? styles.active : ''}`} onClick={() => setTab('inbox')}>
              Inbox <span className="badge badge-red" style={{ marginLeft: 4 }}>3</span>
            </button>
            <button className={`${styles.tabBtn} ${tab === 'knowledge' ? styles.active : ''}`} onClick={() => setTab('knowledge')}>
              Knowledge Base
            </button>
          </div>
        </div>
      </div>

      {/* INBOX TAB */}
      {tab === 'inbox' && (
        <div className={styles.inboxLayout}>
          {/* Conversation list */}
          <div className={styles.convList}>
            {conversations.map(conv => (
              <button
                key={conv.id}
                className={`${styles.convItem} ${activeConv.id === conv.id ? styles.convActive : ''}`}
                onClick={() => setActiveConv(conv)}
              >
                <div className={styles.convAvatar}>{conv.name[0]}</div>
                <div className={styles.convMeta}>
                  <div className={styles.convTop}>
                    <span className={styles.convName}>{conv.name}</span>
                    <span className={styles.convTime}>{conv.time}</span>
                  </div>
                  {conv.company && <div className={styles.convCompany}>{conv.company}</div>}
                  <div className={styles.convPreview}>{conv.preview}</div>
                  <span className={`badge ${statusCls[conv.status]}`} style={{ marginTop: 4 }}>{conv.status}</span>
                </div>
                {conv.unread && <div className={styles.unreadDot} />}
              </button>
            ))}
          </div>

          {/* Thread */}
          <div className={styles.thread}>
            <div className={styles.threadHeader}>
              <div className={styles.threadTitle}>{activeConv.name}</div>
              <div className={styles.threadMeta}>{activeConv.company ?? 'Individual'} · {activeConv.status}</div>
              <div className={styles.threadActions}>
                <button className="btn btn-secondary btn-sm" onClick={() => addToast('Conversation assigned', 'info')}>Assign</button>
                <button className="btn btn-secondary btn-sm" onClick={() => addToast('Conversation escalated', 'warning')}>Escalate</button>
                <button className="btn btn-primary btn-sm" onClick={() => addToast('Conversation resolved', 'success')}>Resolve</button>
              </div>
            </div>

            <div className={styles.messages}>
              {messages.map((msg, i) => (
                <div key={i} className={`${styles.msg} ${msg.role === 'user' ? styles.msgUser : msg.role === 'staff' ? styles.msgStaff : styles.msgAi}`}>
                  <div className={styles.msgBubble}>
                    {msg.role === 'ai' && <div className={styles.aiLabel}>✦ Nerve AI</div>}
                    {msg.role === 'staff' && <div className={styles.staffLabel}>Evan (Staff)</div>}
                    <div className={styles.msgText}>{msg.text}</div>
                    <div className={styles.msgTime}>{msg.time}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.inputArea}>
              <input
                className={styles.msgInput}
                placeholder="Reply as staff…"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && input.trim()) { addToast('Message sent', 'success'); setInput(''); }}}
              />
              <button className="btn btn-primary btn-sm" onClick={() => { if (input.trim()) { addToast('Message sent', 'success'); setInput(''); }}}>Send</button>
            </div>
          </div>
        </div>
      )}

      {/* KNOWLEDGE TAB */}
      {tab === 'knowledge' && (
        <div>
          <div className={styles.kbHeader}>
            <div className={styles.kbSources}>
              {KNOWLEDGE_SOURCE_TYPES.map(src => (
                <button key={src.id} className={styles.kbSource} onClick={() => addToast(`Opening ${src.label}…`, 'info')}>
                  <span className={styles.kbSourceIcon}>{src.icon}</span>
                  <div>
                    <div className={styles.kbSourceLabel}>{src.label}</div>
                    <div className={styles.kbSourceDesc}>{src.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap" style={{ marginTop: 16 }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="section-title">Articles ({knowledgeArticles.length})</div>
              <button className="btn btn-primary btn-sm" onClick={() => addToast('Article editor coming soon', 'info')}>+ New Article</button>
            </div>
            <table className="table">
              <thead><tr><th>Title</th><th>Folder</th><th>Resolutions</th><th>Updated</th><th></th></tr></thead>
              <tbody>
                {knowledgeArticles.map(a => (
                  <tr key={a.id}>
                    <td><strong>{a.title}</strong></td>
                    <td><span className="badge badge-slate">{a.folder}</span></td>
                    <td>{a.resolutions}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{a.updated}</td>
                    <td>
                      <button className="btn btn-ghost btn-sm" onClick={() => addToast('Opening article…', 'info')}>Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
