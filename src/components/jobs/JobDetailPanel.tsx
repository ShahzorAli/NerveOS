'use client';

import { useState } from 'react';
import type { Job } from '@/types';
import {
  STAFF, DUMMY_CUSTOMERS, DUMMY_JOB_ACTIVITY,
  getMilestoneProgress, getCurrentMilestone,
  fmtDate, fmtTime, fmtDuration, isOverdue,
} from '@/hooks/useJobs';
import { JOB_STATUS_CONFIG } from '@/constants';
import styles from './JobDetailPanel.module.css';

type Tab = 'overview' | 'activity' | 'conversation' | 'documents';

interface JobDetailPanelProps {
  job: Job | null;
  onClose: () => void;
  onCompleteMilestone: (jobId: string, milestoneId: string) => void;
  onAssign: (jobId: string, assigneeIds: string[]) => void;
  onReschedule: (jobId: string, scheduledAt: string) => void;
  onCancel: (jobId: string) => void;
  onUpdateStatus: (jobId: string, status: Job['status']) => void;
}

const ACTIVITY_ICONS: Record<string, string> = {
  created: '✦', assigned: '👤', milestone: '✅', note: '📝', status: '🔀', rescheduled: '📅',
};

const DUMMY_MESSAGES = [
  { id: 'msg1', role: 'user'  as const, content: 'Hi, just checking — what time will the team arrive?', sentAt: '2024-11-15T09:12:00Z' },
  { id: 'msg2', role: 'ai'   as const, content: 'Hi! Your install team is scheduled to arrive between 8:00–8:30 AM tomorrow. You\'ll get an SMS 30 min before they arrive.', sentAt: '2024-11-15T09:12:15Z' },
  { id: 'msg3', role: 'user' as const, content: 'Perfect, thanks!', sentAt: '2024-11-15T09:13:00Z' },
];

export function JobDetailPanel({
  job,
  onClose,
  onCompleteMilestone,
  onAssign,
  onReschedule,
  onCancel,
  onUpdateStatus,
}: JobDetailPanelProps) {
  const [tab, setTab] = useState<Tab>('overview');
  const [assignOpen, setAssignOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [noteText, setNoteText] = useState('');

  if (!job) return null;

  const customer = DUMMY_CUSTOMERS[job.customerId];
  const assignees = STAFF.filter(s => job.assigneeIds.includes(s.id));
  const currentMilestone = getCurrentMilestone(job);
  const { done, total, pct } = getMilestoneProgress(job);
  const overdue = isOverdue(job);
  const sc = JOB_STATUS_CONFIG[job.status];
  const activity = DUMMY_JOB_ACTIVITY[job.id] ?? [];
  const allMilestoneDone = done === total && total > 0;

  const badgeClass = {
    scheduled: 'badge-blue',
    in_progress: 'badge-amber',
    on_hold: 'badge-slate',
    completed: 'badge-green',
    cancelled: 'badge-red',
  }[job.status];

  function handleReschedule() {
    if (!newDate || !job) return;
    const iso = new Date(`${newDate}T${newTime || '09:00'}:00`).toISOString();
    onReschedule(job.id, iso);
    setRescheduleOpen(false);
  }

  function handleAssign(staffId: string) {
    if (!job) return;
    const ids = job.assigneeIds.includes(staffId)
      ? job.assigneeIds.filter(id => id !== staffId)
      : [...job.assigneeIds, staffId];
    onAssign(job.id, ids);
  }

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'overview',      label: 'Overview',      icon: '📋' },
    { id: 'activity',      label: 'Activity',       icon: '📜' },
    { id: 'conversation',  label: 'Conversation',   icon: '💬' },
    { id: 'documents',     label: 'Documents',      icon: '📎' },
  ];

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <aside className={styles.panel} role="dialog" aria-label="Job detail">
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerTop}>
            <div className={styles.jobIcon}>🔧</div>
            <div className={styles.headerMeta}>
              <div className={styles.jobTitle}>{job.title}</div>
              <div className={styles.jobSub}>
                {customer?.name} · {job.type}
              </div>
            </div>
            <div className={styles.headerRight}>
              <span className={`badge ${badgeClass}`}>{sc.label}</span>
              {overdue && <span className="badge badge-red">OVERDUE</span>}
            </div>
            <button
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close panel"
              id="job-panel-close"
            >
              ✕
            </button>
          </div>

          {/* Progress bar */}
          <div className={styles.progressRow}>
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} style={{ width: `${pct}%` }} />
            </div>
            <span className={styles.progressLabel}>{done}/{total} milestones</span>
          </div>

          {/* Quick stats */}
          <div className={styles.quickStats}>
            <div className={styles.stat}>
              <div className={styles.statLabel}>Scheduled</div>
              <div className={styles.statValue}>{fmtDate(job.scheduledAt)}</div>
              <div className={styles.statSub}>{fmtTime(job.scheduledAt)}</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statLabel}>Duration</div>
              <div className={styles.statValue}>{fmtDuration(job.estimatedDuration)}</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statLabel}>Priority</div>
              <div className={`${styles.statValue} ${styles[`priority_${job.priority}`]}`}>
                {job.priority.charAt(0).toUpperCase() + job.priority.slice(1)}
              </div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statLabel}>Assigned</div>
              <div className={styles.avatarRow}>
                {assignees.length > 0 ? assignees.map(s => (
                  <div key={s.id} className={styles.avatar} style={{ background: s.color }} title={s.name}>
                    {s.avatar}
                  </div>
                )) : <span className={styles.unassigned}>None</span>}
              </div>
            </div>
          </div>

          {/* Action bar */}
          <div className={styles.actionBar}>
            <button className="btn btn-secondary btn-sm" onClick={() => setRescheduleOpen(v => !v)} id="job-reschedule">
              📅 Reschedule
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => setAssignOpen(v => !v)} id="job-reassign">
              👤 {assignees.length > 0 ? 'Reassign' : 'Assign'}
            </button>
            {allMilestoneDone && job.status !== 'completed' && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onUpdateStatus(job.id, 'completed')}
                id="job-generate-invoice"
              >
                📄 Generate Invoice
              </button>
            )}
            {job.status !== 'cancelled' && job.status !== 'completed' && (
              <button className="btn btn-danger btn-sm" onClick={() => setCancelOpen(v => !v)} id="job-cancel">
                ✕ Cancel
              </button>
            )}
          </div>

          {/* Reschedule mini-form */}
          {rescheduleOpen && (
            <div className={styles.inlineForm}>
              <div className={styles.inlineFormTitle}>Reschedule Job</div>
              <div className={styles.inlineFormRow}>
                <input type="date" className="input" value={newDate} onChange={e => setNewDate(e.target.value)} id="reschedule-date" />
                <input type="time" className="input" value={newTime} onChange={e => setNewTime(e.target.value)} id="reschedule-time" />
                <button className="btn btn-primary btn-sm" onClick={handleReschedule}>Confirm</button>
                <button className="btn btn-ghost btn-sm" onClick={() => setRescheduleOpen(false)}>Cancel</button>
              </div>
            </div>
          )}

          {/* Assign dropdown */}
          {assignOpen && (
            <div className={styles.assignDropdown}>
              <div className={styles.assignTitle}>Assign / Reassign</div>
              {STAFF.map(s => {
                const checked = job.assigneeIds.includes(s.id);
                return (
                  <label key={s.id} className={styles.assignOption} htmlFor={`assign-${s.id}`}>
                    <div className={styles.assignAvatar} style={{ background: s.color }}>{s.avatar}</div>
                    <div className={styles.assignName}>{s.name}</div>
                    <div className={styles.assignRole}>{s.role}</div>
                    <input
                      type="checkbox"
                      id={`assign-${s.id}`}
                      checked={checked}
                      onChange={() => handleAssign(s.id)}
                      className={styles.assignCheck}
                    />
                  </label>
                );
              })}
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 6 }} onClick={() => setAssignOpen(false)}>
                Done
              </button>
            </div>
          )}

          {/* Cancel confirmation */}
          {cancelOpen && (
            <div className={styles.inlineForm}>
              <div className={styles.inlineFormTitle}>⚠️ Cancel this job?</div>
              <p className={styles.cancelWarn}>This will notify all assigned staff and update the customer record.</p>
              <div className={styles.inlineFormRow}>
                <button className="btn btn-danger btn-sm" onClick={() => { onCancel(job.id); setCancelOpen(false); onClose(); }}>
                  Yes, Cancel Job
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => setCancelOpen(false)}>Never mind</button>
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          {tabs.map(t => (
            <button
              key={t.id}
              className={`${styles.tab} ${tab === t.id ? styles.tabActive : ''}`}
              onClick={() => setTab(t.id)}
              id={`job-tab-${t.id}`}
            >
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className={styles.body}>

          {/* ---- OVERVIEW ---- */}
          {tab === 'overview' && (
            <div className={styles.overviewTab}>
              {job.description && (
                <div className={styles.section}>
                  <div className={styles.sectionTitle}>Description</div>
                  <p className={styles.description}>{job.description}</p>
                </div>
              )}

              {/* Milestone checklist */}
              <div className={styles.section}>
                <div className={styles.sectionTitle}>Milestones</div>
                <div className={styles.milestoneList}>
                  {job.milestones.map((m, idx) => {
                    const isCurrent = currentMilestone?.id === m.id;
                    const isPast = m.completed;
                    const isFuture = !m.completed && !isCurrent;
                    return (
                      <div
                        key={m.id}
                        className={`${styles.milestone} ${isPast ? styles.milestoneDone : ''} ${isCurrent ? styles.milestoneCurrent : ''} ${isFuture ? styles.milestoneFuture : ''}`}
                      >
                        <div className={styles.milestoneConnector}>
                          <div className={styles.mDot}>
                            {isPast ? '✓' : idx + 1}
                          </div>
                          {idx < job.milestones.length - 1 && <div className={styles.mLine} />}
                        </div>
                        <div className={styles.milestoneContent}>
                          <div className={styles.mTitle}>{m.title}</div>
                          {m.completedAt && (
                            <div className={styles.mDate}>Completed {fmtDate(m.completedAt)}</div>
                          )}
                          {isCurrent && job.status !== 'cancelled' && (
                            <div className={styles.mActions}>
                              <button
                                className={`btn btn-primary btn-sm ${styles.completeBtn}`}
                                onClick={() => onCompleteMilestone(job.id, m.id)}
                                id={`panel-complete-${m.id}`}
                              >
                                ✓ Mark Complete
                              </button>
                              <button className="btn btn-ghost btn-sm" id={`panel-attach-${m.id}`}>
                                📎 Attach Photo
                              </button>
                            </div>
                          )}
                        </div>
                        {isCurrent && (
                          <span className={styles.inProgressBadge}>In Progress</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Customer info */}
              {customer && (
                <div className={styles.section}>
                  <div className={styles.sectionTitle}>Customer</div>
                  <div className={styles.customerCard}>
                    <div className={styles.customerAvatar}>{customer.name.charAt(0)}</div>
                    <div>
                      <div className={styles.customerName}>{customer.name}</div>
                      <div className={styles.customerDetail}>📍 {customer.address}</div>
                      <div className={styles.customerDetail}>📞 {customer.phone}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Inventory reservations placeholder */}
              <div className={styles.section}>
                <div className={styles.sectionTitle}>Inventory</div>
                <div className={styles.inventoryPlaceholder}>
                  <span>🗄️</span>
                  <span>No parts reserved yet.</span>
                  <button className="btn btn-secondary btn-sm" id="job-reserve-inventory">
                    + Reserve Parts
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ---- ACTIVITY ---- */}
          {tab === 'activity' && (
            <div className={styles.activityTab}>
              <div className={styles.logNoteForm}>
                <textarea
                  className={`input ${styles.noteTextarea}`}
                  placeholder="Log a note…"
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  id="job-log-note"
                  rows={2}
                />
                <button
                  className="btn btn-primary btn-sm"
                  disabled={!noteText.trim()}
                  onClick={() => setNoteText('')}
                  id="job-log-note-submit"
                >
                  Add Note
                </button>
              </div>

              <div className={styles.timeline}>
                {activity.length === 0 && (
                  <div className="empty-state">
                    <div className="empty-state-icon">📜</div>
                    <div className="empty-state-title">No activity yet</div>
                  </div>
                )}
                {activity.map(entry => {
                  const staff = STAFF.find(s => s.id === entry.userId);
                  return (
                    <div key={entry.id} className={styles.timelineItem}>
                      <div className={styles.timelineIcon}>
                        {ACTIVITY_ICONS[entry.type] ?? '·'}
                      </div>
                      <div className={styles.timelineBody}>
                        <div className={styles.timelineText}>{entry.text}</div>
                        <div className={styles.timelineMeta}>
                          {staff?.name} · {fmtDate(entry.createdAt)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ---- CONVERSATION ---- */}
          {tab === 'conversation' && (
            <div className={styles.conversationTab}>
              <div className={styles.inboxBanner}>
                <span className={styles.inboxIcon}>💬</span>
                <span>AI Agent Inbox thread for this job</span>
              </div>
              <div className={styles.messageList}>
                {DUMMY_MESSAGES.map(msg => (
                  <div
                    key={msg.id}
                    className={`${styles.message} ${msg.role === 'user' ? styles.messageUser : styles.messageAi}`}
                  >
                    <div className={styles.messageBubble}>{msg.content}</div>
                    <div className={styles.messageTime}>{fmtTime(msg.sentAt)}</div>
                  </div>
                ))}
              </div>
              <div className={styles.replyBar}>
                <input className="input" placeholder="Reply as staff…" id="job-conv-reply" />
                <button className="btn btn-primary btn-sm" id="job-conv-send">Send</button>
              </div>
            </div>
          )}

          {/* ---- DOCUMENTS ---- */}
          {tab === 'documents' && (
            <div className={styles.documentsTab}>
              <div className={styles.uploadZone}>
                <div className={styles.uploadIcon}>📎</div>
                <div className={styles.uploadText}>Drop files here or click to upload</div>
                <div className={styles.uploadSub}>Photos, signatures, PDFs — attached per milestone</div>
                <button className="btn btn-secondary btn-sm" id="job-upload-file">
                  Choose File
                </button>
              </div>

              {job.attachments.length === 0 && (
                <div className={styles.noFiles}>No attachments yet for this job.</div>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
