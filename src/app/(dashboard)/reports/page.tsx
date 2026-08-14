'use client';

import s from '../shared.module.css';
import styles from './reports.module.css';
import { useToast } from '../../components/ToastProvider';

const cards = [
  { label: 'Revenue', value: '$128,450', trend: '+12.5%', up: true, icon: '💰' },
  { label: 'Customers', value: '1,248', trend: '+4.2%', up: true, icon: '👥' },
  { label: 'Employees', value: '38', trend: '+2', up: true, icon: '🧑‍💼' },
  { label: 'Open Tasks', value: '87', trend: '-11%', up: false, icon: '📋' },
  { label: 'Automations Run', value: '4,821', trend: '+18%', up: true, icon: '⚡' },
];

const charts = [
  {
    title: 'Monthly Revenue',
    aiNote: 'Revenue is trending up 12.5% month-over-month. The spike in October correlates with the enterprise tier launch. Continue targeting similar customer profiles.',
    bars: [65, 72, 58, 80, 68, 91, 85, 93, 78, 100, 88, 95],
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    color: 'var(--primary)',
  },
  {
    title: 'Lead Conversion Rate',
    aiNote: "Conversion rate improved from 18% to 26% after the AI lead scoring roll-out. Recommend expanding AI scoring to inbound email leads as well.",
    bars: [40, 35, 50, 45, 60, 55, 70, 65, 72, 80, 68, 78],
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    color: '#22C55E',
  },
  {
    title: 'Employee Productivity',
    aiNote: 'Team productivity dipped in August (vacation season). September rebounded to 85% efficiency. Consider Q4 incentive program to maintain momentum.',
    bars: [80, 85, 82, 88, 75, 70, 65, 72, 85, 90, 88, 92],
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    color: '#8B5CF6',
  },
  {
    title: 'Customer Growth',
    aiNote: 'Customer count grew 4.2% this month. Churn rate is at an all-time low of 1.8%. The onboarding automation is credited with improving 90-day retention by 31%.',
    bars: [30, 45, 55, 50, 65, 70, 80, 75, 85, 90, 95, 100],
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    color: '#F59E0B',
  },
];

function BarChart({ bars, labels, color }: { bars: number[]; labels: string[]; color: string }) {
  const max = Math.max(...bars);
  return (
    <div className={styles.chart}>
      <div className={styles.chartBars}>
        {bars.map((val, i) => (
          <div key={i} className={styles.barCol}>
            <div className={styles.bar} style={{ height: `${(val / max) * 100}%`, background: color, opacity: i === bars.length - 3 ? 1 : 0.45 + (i / bars.length) * 0.55 }}></div>
            <div className={styles.barLabel}>{labels[i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const { showToast } = useToast();

  return (
    <div>
      <div className={s.pageHeader}>
        <div>
          <h1 className={s.pageTitle}>Reports & Analytics</h1>
          <p className={s.pageSubtitle}>Business performance for November 2024</p>
        </div>
        <div className={s.controlsRight}>
          <button className="btn-secondary" style={{ width: 'auto' }} onClick={() => showToast('Exporting to PDF...', 'info')}>Export PDF</button>
          <button className="btn-secondary" style={{ width: 'auto' }} onClick={() => showToast('Exporting to Excel...', 'info')}>Export Excel</button>
          <button className="btn-primary" style={{ width: 'auto' }} onClick={() => showToast('AI Report generated', 'success')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
            Generate AI Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className={styles.kpiGrid}>
        {cards.map(c => (
          <div key={c.label} className={s.kpiCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div className={s.kpiLabel}>{c.label}</div>
              <span style={{ fontSize: 22 }}>{c.icon}</span>
            </div>
            <div className={s.kpiValue}>{c.value}</div>
            <div className={`${s.kpiTrend} ${c.up ? s.up : s.down}`}>
              {c.up ? '▲' : '▼'} {c.trend} vs last month
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className={styles.chartsGrid}>
        {charts.map(chart => (
          <div key={chart.title} className={s.panel}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>{chart.title}</div>
              <div className={s.controlsRight} style={{ gap: 6 }}>
                <select className="input-field" defaultValue="12m" style={{ width: '90px', fontSize: 12, padding: '4px 8px', height: 'auto' }}>
                  <option value="12m">12 months</option>
                  <option value="6m">6 months</option>
                  <option value="3m">3 months</option>
                </select>
              </div>
            </div>
            <div style={{ padding: '20px 22px' }}>
              <BarChart bars={chart.bars} labels={chart.labels} color={chart.color} />
            </div>
            {/* AI Explanation */}
            <div className={styles.aiNote}>
              <div className={styles.aiNoteHeader}>
                <div className={styles.aiNoteIcon}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                </div>
                AI Insight
              </div>
              <div className={styles.aiNoteText}>{chart.aiNote}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
