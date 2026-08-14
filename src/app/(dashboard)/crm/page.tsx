'use client';

import Link from 'next/link';
import s from '../shared.module.css';
import styles from './crm.module.css';

const kpis = [
  { label: 'Total Customers', value: '0', trend: '0% change', up: true, icon: '👥', color: '#EEF2FF', iconColor: '#3D5AFE' },
  { label: 'Active Customers', value: '0', trend: '0% change', up: true, icon: '✅', color: '#F0FDF4', iconColor: '#22C55E' },
  { label: 'New Leads', value: '0', trend: '0% change', up: true, icon: '📥', color: '#FFF7ED', iconColor: '#F59E0B' },
  { label: 'Open Tickets', value: '0', trend: '0% change', up: false, icon: '🎫', color: '#FEF2F2', iconColor: '#EF4444' },
  { label: "Today's Follow-ups", value: '0', trend: '', up: true, icon: '📞', color: '#F5F3FF', iconColor: '#8B5CF6' },
  { label: 'Monthly Revenue', value: '$0', trend: '0% change', up: true, icon: '💰', color: '#ECFDF5', iconColor: '#10B981' },
];

const pipelineStages = [
  { stage: 'New Lead', count: 0, color: '#94A3B8' },
  { stage: 'Contacted', count: 0, color: '#3D5AFE' },
  { stage: 'Qualified', count: 0, color: '#8B5CF6' },
  { stage: 'Proposal', count: 0, color: '#F59E0B' },
  { stage: 'Won', count: 0, color: '#22C55E' },
];

const recentCustomers: any[] = [];

const meetings: any[] = [];

const activities: any[] = [];

const aiSuggestions: any[] = [];

const quickActions = [
  { label: 'Create Customer', icon: '👤', href: '/customers' },
  { label: 'Create Ticket', icon: '🎫', href: '#' },
  { label: 'Schedule Meeting', icon: '📅', href: '/calendar' },
  { label: 'Send Invoice', icon: '💳', href: '#' },
];

export default function CrmDashboardPage() {
  return (
    <div>
      <div className={s.pageHeader}>
        <div>
          <h1 className={s.pageTitle}>CRM Dashboard</h1>
          <p className={s.pageSubtitle}>Your customer pipeline at a glance — today, Nov 16 2024</p>
        </div>
        <div className={s.controlsRight}>
          <button className="btn-secondary" style={{ width: 'auto' }}>Export</button>
          <button className="btn-primary" style={{ width: 'auto' }}>+ Add Customer</button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className={styles.kpiGrid}>
        {kpis.map(k => (
          <div key={k.label} className={s.kpiCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div className={s.kpiLabel}>{k.label}</div>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: k.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{k.icon}</div>
            </div>
            <div className={s.kpiValue}>{k.value}</div>
            {k.trend && <div className={`${s.kpiTrend} ${k.up ? s.up : s.down}`}>{k.trend} vs last month</div>}
          </div>
        ))}
      </div>

      {/* Main Layout */}
      <div className={styles.mainGrid}>
        <div className={styles.mainCol}>

          {/* Pipeline */}
          <div className={s.panel}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>Customer Pipeline</div>
              <span className={s.panelLink}>View all →</span>
            </div>
            <div className={s.panelBody}>
              <div className={styles.pipeline}>
                {pipelineStages.map(stage => (
                  <div key={stage.stage} className={styles.pipelineCol}>
                    <div className={styles.pipelineHeader} style={{ borderTopColor: stage.color }}>
                      <div className={styles.pipelineName}>{stage.stage}</div>
                      <div className={styles.pipelineCount} style={{ background: stage.color + '22', color: stage.color }}>{stage.count}</div>
                    </div>
                    <div className={styles.pipelineCards}>
                      {[...Array(Math.min(stage.count, 2))].map((_, i) => (
                        <div key={i} className={styles.pipelineCard} style={{ borderLeftColor: stage.color }}>
                          <div className={styles.pipelineCardName}>Customer {String.fromCharCode(65 + i)}</div>
                          <div className={styles.pipelineCardValue} style={{ color: stage.color }}>$4,{200 + i * 800}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Customers Table */}
          <div className={s.tableWrap}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>Recent Customers</div>
              <Link href="/customers" className={s.panelLink}>View all →</Link>
            </div>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Status</th>
                  <th>Contract Value</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {recentCustomers.map(c => (
                  <tr key={c.init}>
                    <td><div className={s.cellWithAvatar}><div className={s.avatar}>{c.init}</div><div><div className={s.cellName}>{c.name}</div><div className={s.cellSub}>{c.company}</div></div></div></td>
                    <td><span className={`${s.badge} ${s[c.status as keyof typeof s]}`}>{c.status}</span></td>
                    <td style={{ fontWeight: 600 }}>{c.value}</td>
                    <td><button className={s.iconBtn}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* Right Panel */}
        <div className={styles.rightCol}>

          {/* AI Suggestions */}
          <div className={s.panel}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                AI Suggestions
              </div>
            </div>
            <div className={s.panelBody} style={{ paddingTop: 0 }}>
              {aiSuggestions.map((sug, i) => (
                <div key={i} className={styles.aiSuggestion}>
                  <div className={styles.aiPriority} style={{ background: sug.priority === 'High' ? 'var(--red-light)' : 'var(--yellow-light)', color: sug.priority === 'High' ? 'var(--red-text)' : 'var(--yellow-text)' }}>{sug.priority}</div>
                  <div className={styles.aiText}>{sug.text}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Today's Meetings */}
          <div className={s.panel}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>Today's Meetings</div>
              <Link href="/calendar" className={s.panelLink}>Calendar →</Link>
            </div>
            <div className={s.panelBody} style={{ paddingTop: 0 }}>
              {meetings.map((m, i) => (
                <div key={i} className={styles.meetingRow}>
                  <div className={styles.meetingDot} style={{ background: m.dot }}></div>
                  <div>
                    <div className={styles.meetingName}>{m.name}</div>
                    <div className={styles.meetingTime}>{m.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className={s.panel}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>Quick Actions</div>
            </div>
            <div className={s.panelBody}>
              <div className={styles.quickActions}>
                {quickActions.map(a => (
                  <Link key={a.label} href={a.href} className={styles.quickAction}>
                    <span style={{ fontSize: 20 }}>{a.icon}</span>
                    <span className={styles.quickLabel}>{a.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Activity */}
          <div className={s.panel}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>Latest Activity</div>
            </div>
            <div className={s.panelBody} style={{ paddingTop: 0 }}>
              {activities.map((act, i) => (
                <div key={i} className={styles.actRow}>
                  <div className={s.avatar} style={{ width: 28, height: 28, fontSize: 10 }}>{act.init}</div>
                  <div>
                    <div style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.5 }}><strong>{act.name}</strong> {act.text}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 3 }}>{act.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
