'use client';

import Link from 'next/link';
import s from '../../shared.module.css';
import styles from './customer.module.css';

export default function CustomerDetailsPage() {
  return (
    <div>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link href="/customers">Customers</Link>
        <span>/</span>
        <span>Sarah Chen</span>
      </div>

      {/* Header */}
      <div className={styles.headerCard}>
        <div className={styles.headerLeft}>
          <div className={s.avatarLg}>SC</div>
          <div className={styles.headerInfo}>
            <h1 className={styles.customerName}>Sarah Chen</h1>
            <div className={styles.customerCompany}>CEO — Innovate Solutions</div>
            <div className={styles.headerMeta}>
              <span className={`${s.badge} ${s.active}`}>Active</span>
              <span className={styles.metaDot}>·</span>
              <span className={styles.metaText}>Customer since Jan 12, 2023</span>
              <span className={styles.metaDot}>·</span>
              <span className={styles.metaText}>San Francisco, CA</span>
            </div>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button className="btn-secondary" style={{ width: 'auto' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Edit
          </button>
          <button className="btn-secondary" style={{ width: 'auto' }}>Assign</button>
          <button className="btn-secondary" style={{ width: 'auto' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            Message
          </button>
          <button className="btn-primary" style={{ width: 'auto' }}>+ Create Task</button>
        </div>
      </div>

      <div className={styles.mainGrid}>
        {/* Left: Timeline & Notes */}
        <div className={styles.mainCol}>

          {/* Activity Timeline */}
          <div className={s.panel}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>Activity Timeline</div>
              <button className={s.iconBtn}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
            </div>
            <div className={s.panelBody}>
              <div className={styles.timeline}>
                {[
                  { type: 'call', text: 'Sales call completed — discussed Q4 renewal options.', user: 'Eleanor Pena', time: 'Today, 10:15 AM', color: '#3D5AFE' },
                  { type: 'ticket', text: 'Opened ticket #2291: API rate limiting issue affecting production.', user: 'Sarah Chen', time: 'Yesterday, 3:30 PM', color: '#EF4444' },
                  { type: 'email', text: 'Sent proposal email for Enterprise Tier upgrade.', user: 'David Kim', time: 'Oct 23, 2024', color: '#22C55E' },
                ].map((item, i) => (
                  <div key={i} className={styles.timelineItem}>
                    <div className={styles.timelineDot} style={{ borderColor: item.color, background: item.color + '22' }}></div>
                    <div className={styles.timelineContent}>
                      <div className={styles.timelineText}>{item.text}</div>
                      <div className={styles.timelineMeta}>By <strong>{item.user}</strong> · {item.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className={s.panel}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>Notes</div>
            </div>
            <div className={s.panelBody}>
              <div className={styles.noteBox}>
                Sarah is a high-value Enterprise prospect. She mentioned budget is approved for Q4 and is evaluating NerveOS vs Salesforce. Key decision factors: AI capabilities, API flexibility. She prefers async communication — email over calls.
                <div className={styles.noteAuthor}>— Eleanor Pena, Oct 25 2024</div>
              </div>
              <textarea className={styles.noteInput} placeholder="Add a note..."></textarea>
              <button className="btn-primary" style={{ width: 'auto', marginTop: 12 }}>Save Note</button>
            </div>
          </div>

          {/* Communication History */}
          <div className={s.panel}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>Communication History</div>
            </div>
            <div className={s.panelBody} style={{ paddingTop: 0 }}>
              {[
                { type: '📧 Email', subject: 'Enterprise Tier Proposal', date: 'Oct 23, 2024', dir: 'Outbound' },
                { type: '📞 Call', subject: 'Q4 Renewal Discovery', date: 'Oct 25, 2024', dir: 'Outbound' },
                { type: '💬 Chat', subject: 'Support ticket follow-up', date: 'Oct 22, 2024', dir: 'Inbound' },
              ].map((c, i) => (
                <div key={i} className={styles.commRow}>
                  <div className={styles.commType}>{c.type}</div>
                  <div className={styles.commSubject}>{c.subject}</div>
                  <div className={styles.commDate}>{c.date}</div>
                  <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 10, background: c.dir === 'Outbound' ? 'var(--blue-light)' : 'var(--green-light)', color: c.dir === 'Outbound' ? 'var(--blue-text)' : 'var(--green-text)', fontWeight: 600 }}>{c.dir}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className={styles.rightCol}>

          {/* Contact Info */}
          <div className={s.panel}>
            <div className={s.panelHeader}><div className={s.panelTitle}>Contact Information</div></div>
            <div className={s.panelBody}>
              <div className={styles.infoList}>
                {[
                  { label: 'Phone', value: '+1 (555) 220-1432' },
                  { label: 'Email', value: 'sarah@innovate.com' },
                  { label: 'Address', value: '44 Market St, San Francisco' },
                  { label: 'Property Type', value: 'Commercial' },
                  { label: 'Roof Type', value: 'Flat - TPO' },
                  { label: 'System Size', value: '50 kW' },
                ].map(p => (
                  <div key={p.label} className={styles.infoRow}>
                    <div className={styles.infoLabel}>{p.label}</div>
                    <div className={styles.infoValue}>{p.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Summary */}
          <div className={styles.aiSummaryCard}>
            <div className={styles.aiSummaryHeader}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
              AI Customer Summary
            </div>
            <div className={styles.aiSummaryBody}>
              Sarah is a high-intent commercial prospect looking to offset 80% of her facility's energy usage. Her roof is a Flat TPO, ideal for ballasted racking. She has budget approval for Q4 — ideal close window is before end of year for tax incentives.
            </div>
          </div>

          {/* Open Tasks */}
          <div className={s.panel}>
            <div className={s.panelHeader}><div className={s.panelTitle}>Open Tasks</div><button className={s.iconBtn}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button></div>
            <div className={s.panelBody} style={{ paddingTop: 0 }}>
              {[
                { name: 'Schedule Site Survey', due: 'Oct 30', priority: 'high' },
                { name: 'Draft Solar Design', due: 'Nov 2', priority: 'medium' },
              ].map((t, i) => (
                <div key={i} className={styles.taskRow}>
                  <div style={{ width: 16, height: 16, borderRadius: 4, border: '2px solid var(--border-light)', flexShrink: 0 }}></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)' }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Due {t.due}</div>
                  </div>
                  <span className={`${s.badge} ${t.priority === 'high' ? s.inactive : s.pending}`} style={{ fontSize: 11 }}>{t.priority}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
