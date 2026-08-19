'use client';

import { useMemo } from 'react';
import type { Job } from '@/types';
import {
  STAFF, CURRENT_USER_ID, DUMMY_CUSTOMERS,
  getCurrentMilestone, getMilestoneProgress, fmtTime, isOverdue,
} from '@/hooks/useJobs';
import styles from './MyJobsStrip.module.css';

interface MyJobsStripProps {
  myJobsToday: Job[];
  onJobClick: (job: Job) => void;
  onCompleteMilestone: (jobId: string, milestoneId: string) => void;
  onStartJob: (jobId: string) => void;
}

export function MyJobsStrip({
  myJobsToday,
  onJobClick,
  onCompleteMilestone,
  onStartJob,
}: MyJobsStripProps) {
  const currentUser = STAFF.find(s => s.id === CURRENT_USER_ID);

  const sortedJobs = useMemo(() =>
    [...myJobsToday].sort((a, b) =>
      new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
    ),
    [myJobsToday]
  );

  if (sortedJobs.length === 0) return null;

  return (
    <section className={styles.strip} aria-label="My jobs today">
      <div className={styles.stripHeader}>
        <div className={styles.headerLeft}>
          <div className={styles.avatarBubble}>{currentUser?.avatar ?? 'ME'}</div>
          <div>
            <div className={styles.stripTitle}>My Jobs Today</div>
            <div className={styles.stripSub}>
              {sortedJobs.length} job{sortedJobs.length !== 1 ? 's' : ''} assigned to you
            </div>
          </div>
        </div>
        <div className={styles.dot} />
      </div>

      <div className={styles.cards}>
        {sortedJobs.map(job => {
          const customer = DUMMY_CUSTOMERS[job.customerId];
          const currentMilestone = getCurrentMilestone(job);
          const { pct } = getMilestoneProgress(job);
          const overdue = isOverdue(job);
          const isActive = job.status === 'in_progress';

          return (
            <div
              key={job.id}
              className={`${styles.card} ${isActive ? styles.cardActive : ''}`}
              onClick={() => onJobClick(job)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && onJobClick(job)}
            >
              <div className={styles.cardTime}>
                {fmtTime(job.scheduledAt)}
                {overdue && <span className={styles.overduePip}>OVERDUE</span>}
              </div>

              <div className={styles.cardTitle}>{job.title}</div>

              {customer && (
                <div className={styles.cardAddress}>
                  <span className={styles.icon}>📍</span>
                  {customer.address}
                </div>
              )}

              <div className={styles.cardMilestone}>
                <span className={styles.icon}>🔧</span>
                <span>{currentMilestone ? currentMilestone.title : 'All milestones done'}</span>
              </div>

              <div className={styles.cardProgress}>
                <div className={styles.progressTrack}>
                  <div className={styles.progressFill} style={{ width: `${pct}%` }} />
                </div>
                <span className={styles.progressText}>{pct}%</span>
              </div>

              <div className={styles.cardActions} onClick={e => e.stopPropagation()}>
                {currentMilestone ? (
                  <>
                    {!isActive && (
                      <button
                        className={styles.btnStart}
                        onClick={() => onStartJob(job.id)}
                        id={`start-job-${job.id}`}
                      >
                        ▶ Start Job
                      </button>
                    )}
                    <button
                      className={styles.btnComplete}
                      onClick={() => onCompleteMilestone(job.id, currentMilestone.id)}
                      id={`complete-milestone-${job.id}`}
                    >
                      ✓ Mark Complete
                    </button>
                  </>
                ) : (
                  <span className={styles.allDone}>✅ All done</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
