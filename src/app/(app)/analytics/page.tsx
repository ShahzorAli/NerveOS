'use client';

import { useAppStore } from '@/store/useAppStore';
import styles from './analytics.module.css';

const reports = [
  { title: 'Lead Source ROI', value: '$4.2', sub: 'avg return per $1 spent on ads', color: 'var(--primary)', icon: '📣' },
  { title: 'Avg. Job Cycle Time', value: '4.3d', sub: 'from scheduled to completed', color: 'var(--amber)', icon: '⏱' },
  { title: 'AI Resolution Rate', value: '78%', sub: 'conversations resolved without human', color: 'var(--green)', icon: '🤖' },
  { title: 'Complaint Trend', value: '−14%', sub: 'vs last month', color: 'var(--green)', icon: '📉' },
];

const leaderboard = [
  { name: 'Shawn Stone', role: 'Lead Installer', jobs: 18, rating: 4.9 },
  { name: 'Randy Delgado', role: 'Electrician', jobs: 15, rating: 4.8 },
  { name: 'Emily Tyler', role: 'Energy Consultant', jobs: 22, rating: 4.7 },
  { name: 'Louis Castro', role: 'Project Manager', jobs: 9, rating: 4.6 },
];

const sourceData = [
  { source: 'Online Form', leads: 42, pct: 42 },
  { source: 'Referral', leads: 28, pct: 28 },
  { source: 'Paid Ads', leads: 18, pct: 18 },
  { source: 'WhatsApp', leads: 8, pct: 8 },
  { source: 'Walk-in', leads: 4, pct: 4 },
];

const sourceColors = ['var(--primary)', 'var(--green)', 'var(--amber)', 'var(--purple)', 'var(--text-muted)'];

export default function AnalyticsPage() {
  const { addToast } = useAppStore();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Business Intelligence</h1>
          <p className="page-subtitle">November 2024 · Pinnacle Solutions</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary" onClick={() => addToast('Report scheduled for weekly delivery', 'success')}>Schedule Digest</button>
          <button className="btn btn-primary" onClick={() => addToast('Custom report builder coming soon', 'info')}>+ Create Report</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Revenue MTD</div><div className="kpi-value">$48,200</div><div className="kpi-trend up">+8.9% vs Oct</div></div>
        <div className="kpi-card"><div className="kpi-label">Jobs Completed</div><div className="kpi-value">47</div><div className="kpi-trend up">+12% vs Oct</div></div>
        <div className="kpi-card"><div className="kpi-label">Conversion Rate</div><div className="kpi-value">32%</div><div className="kpi-trend up">+4pp vs Oct</div></div>
        <div className="kpi-card"><div className="kpi-label">Open Tickets</div><div className="kpi-value">14</div><div className="kpi-trend down">3 escalated</div></div>
      </div>

      <div className={styles.grid}>
        {/* Pre-built reports */}
        <div>
          <div className="section-title" style={{ marginBottom: 12 }}>Pre-built Reports</div>
          <div className={styles.reportGrid}>
            {reports.map(r => (
              <button key={r.title} className={styles.reportCard} onClick={() => addToast(`Opening ${r.title}…`, 'info')}>
                <div className={styles.reportIcon}>{r.icon}</div>
                <div className={styles.reportValue} style={{ color: r.color }}>{r.value}</div>
                <div className={styles.reportTitle}>{r.title}</div>
                <div className={styles.reportSub}>{r.sub}</div>
              </button>
            ))}
          </div>

          {/* Lead source breakdown */}
          <div className="card" style={{ marginTop: 16 }}>
            <div className="section-title" style={{ marginBottom: 16 }}>Lead Source Breakdown</div>
            {sourceData.map((s, i) => (
              <div key={s.source} className={styles.sourceRow}>
                <div className={styles.sourceLabel}>{s.source}</div>
                <div className={styles.sourceTrack}>
                  <div className={styles.sourceFill} style={{ width: `${s.pct}%`, background: sourceColors[i] }} />
                </div>
                <div className={styles.sourceCount}>{s.leads}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Staff leaderboard */}
        <div>
          <div className="section-title" style={{ marginBottom: 12 }}>Staff Performance</div>
          <div className="card" style={{ padding: 0 }}>
            {leaderboard.map((person, i) => (
              <div key={person.name} className={styles.staffRow}>
                <div className={styles.staffRank}>{i + 1}</div>
                <div className={styles.staffAvatar}>{person.name[0]}</div>
                <div className={styles.staffInfo}>
                  <div className={styles.staffName}>{person.name}</div>
                  <div className={styles.staffRole}>{person.role}</div>
                </div>
                <div className={styles.staffStats}>
                  <div className={styles.staffJobs}>{person.jobs} jobs</div>
                  <div className={styles.staffRating}>⭐ {person.rating}</div>
                </div>
              </div>
            ))}
          </div>

          {/* KPI threshold setter */}
          <div className="card" style={{ marginTop: 16 }}>
            <div className="section-title" style={{ marginBottom: 12 }}>KPI Alerts</div>
            <div className={styles.alertRow}>
              <span className={styles.alertLabel}>Alert when conversion rate drops below</span>
              <input className="input" defaultValue="25" style={{ width: 70, textAlign: 'center' }} />
              <span>%</span>
            </div>
            <div className={styles.alertRow} style={{ marginTop: 10 }}>
              <span className={styles.alertLabel}>Alert when open tickets exceed</span>
              <input className="input" defaultValue="20" style={{ width: 70, textAlign: 'center' }} />
              <span></span>
            </div>
            <button className="btn btn-primary btn-sm" style={{ marginTop: 14 }} onClick={() => addToast('KPI alerts saved', 'success')}>Save Thresholds</button>
          </div>
        </div>
      </div>
    </div>
  );
}
