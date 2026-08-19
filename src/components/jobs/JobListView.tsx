'use client';

import { useState, useMemo } from 'react';
import type { Job } from '@/types';
import {
  STAFF, DUMMY_CUSTOMERS,
  getMilestoneProgress, getCurrentMilestone,
  fmtTime, fmtDate, fmtDuration, isOverdue,
} from '@/hooks/useJobs';
import { JOB_STATUS_CONFIG } from '@/constants';
import styles from './JobListView.module.css';

interface JobListViewProps {
  jobs: Job[];
  onJobClick: (job: Job) => void;
  onAssign: (jobId: string, assigneeIds: string[]) => void;
}

type SortKey = 'soonest' | 'overdue' | 'completed';
type FilterStatus = 'all' | Job['status'] | 'unassigned';

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'soonest',   label: 'Soonest First' },
  { key: 'overdue',   label: 'Overdue First' },
  { key: 'completed', label: 'Recently Completed' },
];

export function JobListView({ jobs, onJobClick, onAssign }: JobListViewProps) {
  const [sort, setSort]               = useState<SortKey>('soonest');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterStaff, setFilterStaff]   = useState<string>('all');
  const [filterType, setFilterType]     = useState<string>('all');
  const [selected, setSelected]         = useState<Set<string>>(new Set());
  const [bulkAssignee, setBulkAssignee] = useState<string>('');

  const jobTypes = useMemo(() => Array.from(new Set(jobs.map(j => j.type))), [jobs]);

  const filtered = useMemo(() => {
    let result = [...jobs];

    if (filterStatus === 'unassigned') {
      result = result.filter(j => j.assigneeIds.length === 0);
    } else if (filterStatus !== 'all') {
      result = result.filter(j => j.status === filterStatus);
    }

    if (filterStaff !== 'all') {
      result = result.filter(j => j.assigneeIds.includes(filterStaff));
    }

    if (filterType !== 'all') {
      result = result.filter(j => j.type === filterType);
    }

    if (sort === 'soonest') {
      result.sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
    } else if (sort === 'overdue') {
      const now = Date.now();
      result.sort((a, b) => {
        const aOver = new Date(a.scheduledAt).getTime() - now;
        const bOver = new Date(b.scheduledAt).getTime() - now;
        return aOver - bOver; // most overdue first (most negative)
      });
    } else if (sort === 'completed') {
      result.sort((a, b) => {
        const aT = a.completedAt ? new Date(a.completedAt).getTime() : 0;
        const bT = b.completedAt ? new Date(b.completedAt).getTime() : 0;
        return bT - aT;
      });
    }

    return result;
  }, [jobs, filterStatus, filterStaff, filterType, sort]);

  const allSelected = filtered.length > 0 && filtered.every(j => selected.has(j.id));

  function toggleAll() {
    if (allSelected) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map(j => j.id)));
    }
  }

  function toggleOne(id: string) {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function bulkAssign() {
    if (!bulkAssignee) return;
    selected.forEach(id => onAssign(id, [bulkAssignee]));
    setSelected(new Set());
    setBulkAssignee('');
  }

  const statusOptions: { value: FilterStatus; label: string }[] = [
    { value: 'all',         label: 'All Statuses' },
    { value: 'unassigned',  label: '⚠ Unassigned' },
    { value: 'scheduled',   label: 'Scheduled' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'on_hold',     label: 'On Hold' },
    { value: 'completed',   label: 'Completed' },
    { value: 'cancelled',   label: 'Cancelled' },
  ];

  return (
    <div className={styles.wrap}>
      {/* Filter bar */}
      <div className={styles.filterBar}>
        <div className={styles.filterGroup}>
          <select
            className={`input ${styles.select}`}
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as FilterStatus)}
            id="list-filter-status"
          >
            {statusOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <select
            className={`input ${styles.select}`}
            value={filterStaff}
            onChange={e => setFilterStaff(e.target.value)}
            id="list-filter-staff"
          >
            <option value="all">All Staff</option>
            <option value="unassigned">Unassigned</option>
            {STAFF.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>

          <select
            className={`input ${styles.select}`}
            value={filterType}
            onChange={e => setFilterType(e.target.value)}
            id="list-filter-type"
          >
            <option value="all">All Types</option>
            {jobTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className={styles.sortGroup}>
          {SORT_OPTIONS.map(opt => (
            <button
              key={opt.key}
              className={`btn btn-sm ${sort === opt.key ? styles.sortActive : 'btn-ghost'}`}
              onClick={() => setSort(opt.key)}
              id={`list-sort-${opt.key}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className={styles.bulkBar}>
          <span className={styles.bulkCount}>{selected.size} job{selected.size !== 1 ? 's' : ''} selected</span>
          <select
            className={`input ${styles.bulkSelect}`}
            value={bulkAssignee}
            onChange={e => setBulkAssignee(e.target.value)}
            id="bulk-assignee-select"
          >
            <option value="">Assign to…</option>
            {STAFF.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <button
            className="btn btn-primary btn-sm"
            onClick={bulkAssign}
            disabled={!bulkAssignee}
            id="bulk-assign-confirm"
          >
            Assign
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => setSelected(new Set())}>
            Clear
          </button>
        </div>
      )}

      {/* Table */}
      <div className={styles.tableWrap}>
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 40 }}>
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleAll}
                  id="list-select-all"
                />
              </th>
              <th>Customer / Job</th>
              <th>Type</th>
              <th>Scheduled</th>
              <th>Duration</th>
              <th>Assigned To</th>
              <th>Milestone</th>
              <th>Progress</th>
              <th>Status</th>
              <th style={{ width: 60 }} />
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={10}>
                  <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <div className="empty-state-title">No jobs match these filters</div>
                    <div className="empty-state-desc">Try clearing a filter or changing your sort.</div>
                  </div>
                </td>
              </tr>
            )}
            {filtered.map(job => {
              const overdue = isOverdue(job);
              const sc = JOB_STATUS_CONFIG[job.status];
              const customer = DUMMY_CUSTOMERS[job.customerId];
              const currentMilestone = getCurrentMilestone(job);
              const { pct } = getMilestoneProgress(job);
              const assignees = STAFF.filter(s => job.assigneeIds.includes(s.id));
              const isChecked = selected.has(job.id);

              const badgeClass = {
                scheduled: 'badge-blue',
                in_progress: 'badge-amber',
                on_hold: 'badge-slate',
                completed: 'badge-green',
                cancelled: 'badge-red',
              }[job.status];

              return (
                <tr
                  key={job.id}
                  className={`${styles.row} ${overdue ? styles.rowOverdue : ''} ${isChecked ? styles.rowSelected : ''}`}
                  onClick={() => onJobClick(job)}
                >
                  <td onClick={e => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleOne(job.id)}
                      id={`row-check-${job.id}`}
                    />
                  </td>

                  <td>
                    <div className={styles.jobCell}>
                      <div className={styles.jobTitle}>{job.title}</div>
                      {customer && <div className={styles.jobCustomer}>{customer.name}</div>}
                    </div>
                  </td>

                  <td>
                    <span className={styles.typeTag}>{job.type}</span>
                  </td>

                  <td>
                    <div className={`${styles.scheduledCell} ${overdue ? styles.overdueDate : ''}`}>
                      {overdue && <span className={styles.overdueFlag}>OVERDUE</span>}
                      <div>{fmtDate(job.scheduledAt)}</div>
                      <div className={styles.timeText}>{fmtTime(job.scheduledAt)}</div>
                    </div>
                  </td>

                  <td className={styles.muted}>{fmtDuration(job.estimatedDuration)}</td>

                  <td>
                    {assignees.length > 0 ? (
                      <div className={styles.avatarGroup}>
                        {assignees.slice(0, 3).map(s => (
                          <div
                            key={s.id}
                            className={styles.avatar}
                            style={{ background: s.color }}
                            title={s.name}
                          >
                            {s.avatar}
                          </div>
                        ))}
                        {assignees.length > 3 && (
                          <div className={`${styles.avatar} ${styles.avatarMore}`}>
                            +{assignees.length - 3}
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className={styles.unassignedChip}>Unassigned</span>
                    )}
                  </td>

                  <td>
                    {currentMilestone ? (
                      <span className={styles.milestoneChip}>
                        <span className={styles.milestoneDot} />
                        {currentMilestone.title}
                      </span>
                    ) : (
                      <span className={styles.doneMilestone}>✅ All done</span>
                    )}
                  </td>

                  <td>
                    <div className={styles.progressCell}>
                      <div className={styles.miniTrack}>
                        <div className={styles.miniFill} style={{ width: `${pct}%` }} />
                      </div>
                      <span className={styles.pctLabel}>{pct}%</span>
                    </div>
                  </td>

                  <td>
                    <span className={`badge ${badgeClass}`}>{sc.label}</span>
                  </td>

                  <td onClick={e => e.stopPropagation()}>
                    <button
                      className="btn btn-ghost btn-sm btn-icon"
                      onClick={() => onJobClick(job)}
                      id={`open-job-${job.id}`}
                      title="Open job"
                    >
                      →
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className={styles.tableFooter}>
        {filtered.length} job{filtered.length !== 1 ? 's' : ''} shown
        {filtered.length !== jobs.length && ` (${jobs.length} total)`}
      </div>
    </div>
  );
}
