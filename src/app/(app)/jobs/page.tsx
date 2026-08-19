'use client';

import { useState } from 'react';
import { useJobs } from '@/hooks/useJobs';
import { useAppStore } from '@/store/useAppStore';
import dynamic from 'next/dynamic';
import { MyJobsStrip } from '@/components/jobs/MyJobsStrip';
import { JobCalendarView } from '@/components/jobs/JobCalendarView';
import { JobListView } from '@/components/jobs/JobListView';

const JobDetailPanel = dynamic(
  () => import('@/components/jobs/JobDetailPanel').then((m) => m.JobDetailPanel),
  { ssr: false }
);

const NewJobModal = dynamic(
  () => import('@/components/jobs/NewJobModal').then((m) => m.NewJobModal),
  { ssr: false }
);
import type { Job } from '@/types';
import styles from './jobs.module.css';

type ViewMode = 'calendar' | 'list';

export default function JobsPage() {
  const {
    jobs,
    myJobsToday,
    overdueJobs,
    completeMilestone,
    assignJob,
    updateJobStatus,
    rescheduleJob,
    cancelJob,
    addJob,
  } = useJobs();

  const { addToast } = useAppStore();

  const [view, setView] = useState<ViewMode>('calendar');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showNewJob, setShowNewJob] = useState(false);

  // KPIs
  const scheduled    = jobs.filter(j => j.status === 'scheduled').length;
  const inProgress   = jobs.filter(j => j.status === 'in_progress').length;
  const completed    = jobs.filter(j => j.status === 'completed').length;
  const unassigned   = jobs.filter(j => j.assigneeIds.length === 0 && j.status !== 'cancelled' && j.status !== 'completed').length;
  const overdueCount = overdueJobs.length;

  function handleCompleteMilestone(jobId: string, milestoneId: string) {
    completeMilestone(jobId, milestoneId);
    addToast('Milestone marked complete', 'success');
    // Update selected job if it's the one being modified
    if (selectedJob?.id === jobId) {
      setSelectedJob(prev => {
        if (!prev) return null;
        return {
          ...prev,
          milestones: prev.milestones.map(m =>
            m.id === milestoneId ? { ...m, completed: true, completedAt: new Date().toISOString() } : m
          ),
        };
      });
    }
  }

  function handleStartJob(jobId: string) {
    updateJobStatus(jobId, 'in_progress');
    addToast('Job started', 'info');
  }

  function handleAssign(jobId: string, assigneeIds: string[]) {
    assignJob(jobId, assigneeIds);
    addToast('Assignment updated', 'success');
    if (selectedJob?.id === jobId) {
      setSelectedJob(prev => prev ? { ...prev, assigneeIds } : null);
    }
  }

  function handleReschedule(jobId: string, scheduledAt: string) {
    rescheduleJob(jobId, scheduledAt);
    addToast('Job rescheduled', 'success');
    if (selectedJob?.id === jobId) {
      setSelectedJob(prev => prev ? { ...prev, scheduledAt } : null);
    }
  }

  function handleCancel(jobId: string) {
    cancelJob(jobId);
    addToast('Job cancelled', 'info');
    setSelectedJob(null);
  }

  function handleUpdateStatus(jobId: string, status: Job['status']) {
    updateJobStatus(jobId, status);
    addToast(status === 'completed' ? 'Job completed — invoice ready' : 'Status updated', 'success');
    if (selectedJob?.id === jobId) {
      setSelectedJob(prev => prev ? { ...prev, status } : null);
    }
  }

  function handleNewJob(data: Partial<Job> & { milestoneTemplateNames?: string[] }) {
    const newJob = addJob(data);
    addToast(`Job "${newJob.title}" created`, 'success');
    setSelectedJob(newJob);
  }

  return (
    <div className={styles.page}>
      {/* Page header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Scheduling &amp; Jobs</h1>
          <p className="page-subtitle">
            {jobs.length} total · {inProgress} in progress · {scheduled} scheduled
            {overdueCount > 0 && (
              <span className={styles.overdueChip}> · ⚠️ {overdueCount} overdue</span>
            )}
          </p>
        </div>
        <div className="page-actions">
          {/* View toggle */}
          <div className={styles.viewToggle}>
            <button
              className={`${styles.toggleBtn} ${view === 'calendar' ? styles.toggleActive : ''}`}
              onClick={() => setView('calendar')}
              id="view-calendar"
            >
              📅 Calendar
            </button>
            <button
              className={`${styles.toggleBtn} ${view === 'list' ? styles.toggleActive : ''}`}
              onClick={() => setView('list')}
              id="view-list"
            >
              ☰ List
            </button>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowNewJob(true)}
            id="new-job-btn"
          >
            + New Job
          </button>
        </div>
      </div>

      {/* KPI strip */}
      <div className={styles.kpiRow}>
        <div className={`kpi-card ${styles.kpiCard}`}>
          <div className="kpi-label">Scheduled</div>
          <div className="kpi-value">{scheduled}</div>
        </div>
        <div className={`kpi-card ${styles.kpiCard}`}>
          <div className="kpi-label">In Progress</div>
          <div className="kpi-value" style={{ color: 'var(--amber)' }}>{inProgress}</div>
        </div>
        <div className={`kpi-card ${styles.kpiCard}`}>
          <div className="kpi-label">Completed</div>
          <div className="kpi-value" style={{ color: 'var(--green)' }}>{completed}</div>
        </div>
        <div className={`kpi-card ${styles.kpiCard} ${unassigned > 0 ? styles.kpiWarning : ''}`}>
          <div className="kpi-label">Unassigned</div>
          <div className="kpi-value" style={{ color: unassigned > 0 ? 'var(--amber)' : 'var(--text-primary)' }}>
            {unassigned}
          </div>
          {unassigned > 0 && <div className={styles.kpiSub}>Needs assignment</div>}
        </div>
        <div className={`kpi-card ${styles.kpiCard} ${overdueCount > 0 ? styles.kpiDanger : ''}`}>
          <div className="kpi-label">Overdue</div>
          <div className="kpi-value" style={{ color: overdueCount > 0 ? 'var(--red)' : 'var(--text-primary)' }}>
            {overdueCount}
          </div>
          {overdueCount > 0 && <div className={styles.kpiSub}>Past scheduled date</div>}
        </div>
      </div>

      {/* My Jobs Today strip — always visible */}
      <MyJobsStrip
        myJobsToday={myJobsToday}
        onJobClick={setSelectedJob}
        onCompleteMilestone={handleCompleteMilestone}
        onStartJob={handleStartJob}
      />

      {/* Main view */}
      {view === 'calendar' ? (
        <JobCalendarView
          jobs={jobs}
          onJobClick={setSelectedJob}
          onAssign={handleAssign}
        />
      ) : (
        <JobListView
          jobs={jobs}
          onJobClick={setSelectedJob}
          onAssign={handleAssign}
        />
      )}

      {/* Job detail panel */}
      <JobDetailPanel
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
        onCompleteMilestone={handleCompleteMilestone}
        onAssign={handleAssign}
        onReschedule={handleReschedule}
        onCancel={handleCancel}
        onUpdateStatus={handleUpdateStatus}
      />

      {/* New job modal */}
      {showNewJob && (
        <NewJobModal
          onClose={() => setShowNewJob(false)}
          onSubmit={handleNewJob}
        />
      )}
    </div>
  );
}
