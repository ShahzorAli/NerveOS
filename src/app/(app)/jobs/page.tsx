'use client';

import { useJobs } from '@/hooks/useJobs';
import { useAppStore } from '@/store/useAppStore';
import { JOB_STATUS_CONFIG } from '@/constants';
import styles from './jobs.module.css';

function Progress({ milestones }: { milestones: { completed: boolean }[] }) {
  const done = milestones.filter(m => m.completed).length;
  const pct = milestones.length ? Math.round((done / milestones.length) * 100) : 0;
  return (
    <div className={styles.progress}>
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} style={{ width: `${pct}%` }} />
      </div>
      <span className={styles.progressLabel}>{done}/{milestones.length} steps</span>
    </div>
  );
}

export default function JobsPage() {
  const { jobs, completeMilestone } = useJobs();
  const { addToast } = useAppStore();

  const counts = {
    scheduled: jobs.filter(j => j.status === 'scheduled').length,
    in_progress: jobs.filter(j => j.status === 'in_progress').length,
    completed: jobs.filter(j => j.status === 'completed').length,
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Scheduling & Jobs</h1>
          <p className="page-subtitle">{jobs.length} total jobs · {counts.in_progress} in progress · {counts.scheduled} scheduled</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary" onClick={() => addToast('Calendar view coming soon', 'info')}>📅 Calendar</button>
          <button className="btn btn-primary" onClick={() => addToast('Job created!', 'success')}>+ New Job</button>
        </div>
      </div>

      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpi-card"><div className="kpi-label">Scheduled</div><div className="kpi-value">{counts.scheduled}</div></div>
        <div className="kpi-card"><div className="kpi-label">In Progress</div><div className="kpi-value">{counts.in_progress}</div></div>
        <div className="kpi-card"><div className="kpi-label">Completed</div><div className="kpi-value">{counts.completed}</div></div>
      </div>

      <div className={styles.jobList}>
        {jobs.map(job => {
          const sc = JOB_STATUS_CONFIG[job.status];
          const badgeCls = { scheduled: 'badge-blue', in_progress: 'badge-amber', on_hold: 'badge-slate', completed: 'badge-green', cancelled: 'badge-red' }[job.status];
          return (
            <div key={job.id} className={styles.jobCard}>
              <div className={styles.jobHeader}>
                <div>
                  <div className={styles.jobTitle}>{job.title}</div>
                  <div className={styles.jobMeta}>
                    {new Date(job.scheduledAt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    &nbsp;·&nbsp; {Math.floor(job.estimatedDuration / 60)}h est.
                    &nbsp;·&nbsp; {job.type}
                  </div>
                </div>
                <div className={styles.jobRight}>
                  <span className={`badge ${badgeCls}`}>{sc.label}</span>
                  <span className={`badge ${job.priority === 'high' ? 'badge-red' : job.priority === 'medium' ? 'badge-amber' : 'badge-slate'}`}>{job.priority}</span>
                </div>
              </div>

              <Progress milestones={job.milestones} />

              <div className={styles.milestones}>
                {job.milestones.map(m => (
                  <button
                    key={m.id}
                    className={`${styles.milestone} ${m.completed ? styles.done : ''}`}
                    onClick={() => {
                      if (!m.completed) {
                        completeMilestone(job.id, m.id);
                        addToast(`"${m.title}" marked complete`, 'success');
                      }
                    }}
                    disabled={m.completed}
                    title={m.completed ? 'Completed' : 'Mark complete'}
                  >
                    <span className={styles.mDot}>{m.completed ? '✓' : m.order}</span>
                    <span className={styles.mTitle}>{m.title}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
