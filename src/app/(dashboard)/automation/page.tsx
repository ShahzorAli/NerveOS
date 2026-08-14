'use client';

import Link from 'next/link';
import s from '../shared.module.css';
import styles from './automation.module.css';

const stats = [
  { label: 'Active Workflows', value: '12', icon: '⚡', color: '#EEF2FF', trend: '+2 this week' },
  { label: 'Successful Runs', value: '4,821', icon: '✅', color: '#F0FDF4', trend: '+18% vs last week' },
  { label: 'Failed Runs', value: '14', icon: '❌', color: '#FEF2F2', trend: '-3 vs last week' },
  { label: 'Time Saved', value: '128h', icon: '⏱', color: '#FFF7ED', trend: 'This month' },
];

const workflows = [
  { id: 1, name: 'Lead Nurturing (Solar)', trigger: 'New lead submitted', runs: 142, success: 139, status: 'active', lastRun: '5 min ago' },
  { id: 2, name: 'Permit Approval Routing', trigger: 'Permit status = Approved', runs: 87, success: 85, status: 'active', lastRun: '12 min ago' },
  { id: 3, name: 'Inventory Reorder', trigger: 'Solar Panels stock < 20', runs: 56, success: 54, status: 'active', lastRun: '1 hr ago' },
  { id: 4, name: 'Weather Delay Alert', trigger: 'Rain forecast on install date', runs: 23, success: 23, status: 'active', lastRun: '2 hrs ago' },
  { id: 5, name: 'Post-Install Survey', trigger: '24h after installation completed', runs: 198, success: 196, status: 'paused', lastRun: '6 hrs ago' },
];

const recentExecutions = [
  { wf: 'Lead Nurturing (Solar)', result: 'success', time: '5 min ago', customer: 'Smith Residence' },
  { wf: 'Permit Approval Routing', result: 'success', time: '12 min ago', customer: 'Downtown Commercial' },
  { wf: 'Inventory Reorder', result: 'failed', time: '1 hr ago', customer: 'Supplier: SolarTech' },
  { wf: 'Weather Delay Alert', result: 'success', time: '2 hrs ago', customer: 'Johnson Family' },
];

const aiRecs = [
  'Add a delay node to Lead Nurturing — sending the solar guide immediately has a low open rate.',
  'Inventory Reorder failed because the supplier email was outdated. Update supplier contact info.',
  'Permit Approval Routing could benefit from an auto-scheduling node to immediately book the installation crew.',
];

export default function AutomationPage() {
  return (
    <div>
      <div className={s.pageHeader}>
        <div>
          <h1 className={s.pageTitle}>Automation Center</h1>
          <p className={s.pageSubtitle}>Manage and monitor all your business workflows</p>
        </div>
        <div className={s.controlsRight}>
          <button className="btn-secondary" style={{ width: 'auto' }}>Import</button>
          <Link href="/automation/builder">
            <button className="btn-primary" style={{ width: 'auto' }}>+ Create Workflow</button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {stats.map(st => (
          <div key={st.label} className={s.kpiCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div className={s.kpiLabel}>{st.label}</div>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: st.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{st.icon}</div>
            </div>
            <div className={s.kpiValue}>{st.value}</div>
            <div className={s.kpiTrend} style={{ color: 'var(--text-muted)' }}>{st.trend}</div>
          </div>
        ))}
      </div>

      <div className={styles.mainGrid}>
        {/* Workflow Cards */}
        <div className={styles.workflowCol}>
          <div className={styles.colHeader}>
            <div className={s.panelTitle}>Workflows</div>
          </div>

          <div className={styles.workflowList}>
            {workflows.map(wf => (
              <div key={wf.id} className={styles.workflowCard}>
                <div className={styles.wfTop}>
                  <div className={styles.wfLeft}>
                    <div className={styles.wfName}>{wf.name}</div>
                    <div className={styles.wfTrigger}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                      {wf.trigger}
                    </div>
                  </div>
                  <div className={styles.wfRight}>
                    <span className={`${s.badge} ${wf.status === 'active' ? s.active : s.pending}`}>{wf.status}</span>
                    <Link href="/automation/builder">
                      <button className={s.iconBtn}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                      </button>
                    </Link>
                  </div>
                </div>

                <div className={styles.wfStats}>
                  <div className={styles.wfStat}>
                    <div className={styles.wfStatVal}>{wf.runs}</div>
                    <div className={styles.wfStatLabel}>Total Runs</div>
                  </div>
                  <div className={styles.wfStat}>
                    <div className={styles.wfStatVal} style={{ color: 'var(--green)' }}>{wf.success}</div>
                    <div className={styles.wfStatLabel}>Success</div>
                  </div>
                  <div className={styles.wfStat}>
                    <div className={styles.wfStatVal} style={{ color: 'var(--red)' }}>{wf.runs - wf.success}</div>
                    <div className={styles.wfStatLabel}>Failed</div>
                  </div>
                  <div className={styles.wfStat}>
                    <div className={styles.wfStatVal}>{wf.lastRun}</div>
                    <div className={styles.wfStatLabel}>Last Run</div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className={styles.successBar}>
                  <div className={styles.successFill} style={{ width: `${(wf.success / wf.runs) * 100}%` }}></div>
                </div>
                <div className={styles.successLabel}>{Math.round((wf.success / wf.runs) * 100)}% success rate</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div className={styles.rightCol}>

          {/* Recent Executions */}
          <div className={s.panel}>
            <div className={s.panelHeader}>
              <div className={s.panelTitle}>Recent Executions</div>
              <span className={s.panelLink}>View log →</span>
            </div>
            <div className={s.panelBody} style={{ paddingTop: 0 }}>
              {recentExecutions.map((ex, i) => (
                <div key={i} className={styles.execRow}>
                  <div className={styles.execDot} style={{ background: ex.result === 'success' ? 'var(--green)' : 'var(--red)' }}></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)' }}>{ex.wf}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{ex.customer} · {ex.time}</div>
                  </div>
                  <span className={`${s.badge} ${ex.result === 'success' ? s.active : s.inactive}`}>{ex.result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className={styles.aiPanel}>
            <div className={styles.aiHeader}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
              AI Recommendations
            </div>
            {aiRecs.map((rec, i) => (
              <div key={i} className={styles.aiRec}>
                <div className={styles.aiRecNum}>{i + 1}</div>
                <div className={styles.aiRecText}>{rec}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
