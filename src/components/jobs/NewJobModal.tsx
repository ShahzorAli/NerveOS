'use client';

import { useState, useRef, useCallback } from 'react';
import { STAFF, DUMMY_CUSTOMERS, JOB_TYPES } from '@/hooks/useJobs';
import type { Job } from '@/types';
import styles from './NewJobModal.module.css';

// ─── Types ───────────────────────────────────────────────────
interface NewJobModalProps {
  onClose: () => void;
  onSubmit: (data: Partial<Job> & { milestoneTemplateNames: string[] }) => void;
}

interface MilestoneRow {
  id: string;
  title: string;
}

// ─── Helpers ─────────────────────────────────────────────────
const uid = () => `ms_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
const templateRows = (typeId: string): MilestoneRow[] => {
  const type = JOB_TYPES.find(t => t.id === typeId);
  return type ? [...type.milestoneTemplate].map(title => ({ id: uid(), title })) : [];
};

// ─── Component ───────────────────────────────────────────────
export function NewJobModal({ onClose, onSubmit }: NewJobModalProps) {
  // Core fields
  const [title, setTitle]                   = useState('');
  const [customerId, setCustomerId]         = useState('');
  const [jobTypeId, setJobTypeId]           = useState('');
  const [scheduledDate, setScheduledDate]   = useState('');
  const [scheduledTime, setScheduledTime]   = useState('09:00');
  const [duration, setDuration]             = useState('240');
  const [priority, setPriority]             = useState<Job['priority']>('medium');
  const [description, setDescription]       = useState('');
  const [assigneeIds, setAssigneeIds]       = useState<string[]>([]);

  // Milestones
  const [milestonesOn, setMilestonesOn]     = useState(false);
  const [milestones, setMilestones]         = useState<MilestoneRow[]>([]);
  const [editingId, setEditingId]           = useState<string | null>(null);
  const lastInputRef                        = useRef<HTMLInputElement>(null);

  const customers = Object.entries(DUMMY_CUSTOMERS).map(([id, c]) => ({ id, ...c }));

  // ── Handlers ─────────────────────────────────────────────
  function onTypeChange(id: string) {
    setJobTypeId(id);
    if (milestonesOn) setMilestones(templateRows(id));
  }

  function onToggleMilestones(on: boolean) {
    setMilestonesOn(on);
    setMilestones(on ? (jobTypeId ? templateRows(jobTypeId) : [{ id: uid(), title: '' }]) : []);
  }

  const updateMilestone = useCallback((id: string, title: string) =>
    setMilestones(prev => prev.map(m => m.id === id ? { ...m, title } : m)), []);

  const removeMilestone = useCallback((id: string) =>
    setMilestones(prev => prev.filter(m => m.id !== id)), []);

  function addMilestone() {
    const row = { id: uid(), title: '' };
    setMilestones(prev => [...prev, row]);
    setEditingId(row.id);
    setTimeout(() => lastInputRef.current?.focus(), 30);
  }

  function moveMilestone(id: string, dir: 'up' | 'down') {
    setMilestones(prev => {
      const i = prev.findIndex(m => m.id === id);
      if (i < 0) return prev;
      const j = dir === 'up' ? i - 1 : i + 1;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  function toggleStaff(id: string) {
    setAssigneeIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !scheduledDate) return;
    onSubmit({
      title: title.trim(),
      customerId,
      type: JOB_TYPES.find(t => t.id === jobTypeId)?.label ?? 'General',
      scheduledAt: new Date(`${scheduledDate}T${scheduledTime}:00`).toISOString(),
      estimatedDuration: parseInt(duration, 10),
      assigneeIds,
      priority,
      description: description.trim(),
      milestoneTemplateNames: milestonesOn
        ? milestones.filter(m => m.title.trim()).map(m => m.title.trim())
        : [],
    });
    onClose();
  }

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Create new job">

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerIcon}>📋</div>
          <div>
            <div className={styles.headerTitle}>New Job</div>
            <div className={styles.headerSub}>Fill in the details to schedule a new job</div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close" id="new-job-close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.body}>

            {/* ── Grid: Title (full width) */}
            <div className={styles.field2col}>
              <label className="label" htmlFor="nj-title">Job Title *</label>
              <input
                id="nj-title"
                className="input"
                placeholder="e.g. Residential 10kW Solar Install — Smith"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />
            </div>

            {/* ── Customer + Job Type */}
            <div className={styles.fieldGroup}>
              <div>
                <label className="label" htmlFor="nj-customer">Customer</label>
                <select id="nj-customer" className="input" value={customerId}
                  onChange={e => setCustomerId(e.target.value)}>
                  <option value="">Select customer…</option>
                  {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="nj-type">Job Type</label>
                <select id="nj-type" className="input" value={jobTypeId}
                  onChange={e => onTypeChange(e.target.value)}>
                  <option value="">Select job type…</option>
                  {JOB_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
                </select>
              </div>
            </div>

            {/* ── Date + Time + Duration + Priority */}
            <div className={styles.fieldGroup}>
              <div>
                <label className="label" htmlFor="nj-date">Date *</label>
                <input id="nj-date" type="date" className="input" value={scheduledDate}
                  onChange={e => setScheduledDate(e.target.value)} required />
              </div>
              <div>
                <label className="label" htmlFor="nj-time">Start Time</label>
                <input id="nj-time" type="time" className="input" value={scheduledTime}
                  onChange={e => setScheduledTime(e.target.value)} />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <div>
                <label className="label" htmlFor="nj-duration">Duration</label>
                <select id="nj-duration" className="input" value={duration}
                  onChange={e => setDuration(e.target.value)}>
                  <option value="60">1 hour</option>
                  <option value="120">2 hours</option>
                  <option value="180">3 hours</option>
                  <option value="240">4 hours</option>
                  <option value="360">6 hours</option>
                  <option value="480">8 hours</option>
                  <option value="960">Full day (16h)</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="nj-priority">Priority</label>
                <select id="nj-priority" className="input" value={priority}
                  onChange={e => setPriority(e.target.value as Job['priority'])}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>

            {/* ════════════════════════════════════════════
                MILESTONES — toggle-gated, editable list
            ════════════════════════════════════════════ */}
            <div className={styles.field2col}>
              <div className={styles.milestoneSection}>

                {/* Header row with toggle */}
                <div className={styles.milestoneHeader}>
                  <div className={styles.milestoneHeaderLeft}>
                    <span aria-hidden="true">🏁</span>
                    <div>
                      <div className={styles.milestoneLabel}>Milestones</div>
                      <div className={styles.milestoneHint}>
                        {milestonesOn
                          ? `${milestones.length} step${milestones.length !== 1 ? 's' : ''} · click to edit`
                          : 'Enable to add a step-by-step checklist'}
                      </div>
                    </div>
                  </div>

                  {/* React-controlled toggle — no CSS :checked dependency */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={milestonesOn}
                    id="nj-milestones-toggle"
                    className={styles.toggleBtn}
                    onClick={() => onToggleMilestones(!milestonesOn)}
                  >
                    <span
                      className={styles.toggleTrack}
                      style={{ background: milestonesOn ? 'var(--primary)' : 'var(--border-strong)' }}
                    >
                      <span
                        className={styles.toggleThumb}
                        style={{ transform: milestonesOn ? 'translateX(18px)' : 'translateX(0)' }}
                      />
                    </span>
                  </button>
                </div>

                {/* Editor — only when enabled */}
                {milestonesOn && (
                  <div className={styles.milestoneEditor}>
                    {milestones.length === 0 && (
                      <p className={styles.milestoneEmpty}>
                        No steps yet — click <strong>+ Add Step</strong> below
                      </p>
                    )}

                    {milestones.map((m, idx) => (
                      <div key={m.id} className={styles.msRow}>
                        <span className={styles.msNum}>{idx + 1}</span>

                        {editingId === m.id ? (
                          <input
                            ref={idx === milestones.length - 1 ? lastInputRef : undefined}
                            className={`input ${styles.msInput}`}
                            value={m.title}
                            onChange={e => updateMilestone(m.id, e.target.value)}
                            onBlur={() => setEditingId(null)}
                            onKeyDown={e => {
                              if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                setEditingId(null);
                              }
                            }}
                            placeholder="Step name…"
                            autoFocus
                            id={`ms-input-${m.id}`}
                          />
                        ) : (
                          <div className={styles.msTitle} onClick={() => setEditingId(m.id)}
                            id={`ms-title-${m.id}`} title="Click to rename">
                            {m.title || <span className={styles.msTitleEmpty}>Click to name…</span>}
                            <span className={styles.msEditIcon}>✎</span>
                          </div>
                        )}

                        <div className={styles.msMoveGroup}>
                          <button type="button" className={styles.msMoveBtn}
                            onClick={() => moveMilestone(m.id, 'up')} disabled={idx === 0}
                            title="Move up" id={`ms-up-${m.id}`}>↑</button>
                          <button type="button" className={styles.msMoveBtn}
                            onClick={() => moveMilestone(m.id, 'down')} disabled={idx === milestones.length - 1}
                            title="Move down" id={`ms-down-${m.id}`}>↓</button>
                        </div>

                        <button type="button" className={styles.msRemoveBtn}
                          onClick={() => removeMilestone(m.id)} title="Remove step"
                          id={`ms-remove-${m.id}`}>✕</button>
                      </div>
                    ))}

                    <button type="button" className={styles.msAddBtn}
                      onClick={addMilestone} id="ms-add-step">
                      + Add Step
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ════════════════════════════════════════════
                ASSIGN TO — horizontal staff slider
            ════════════════════════════════════════════ */}
            <div className={styles.field2col}>
              <div className={styles.assignHeader}>
                <span className="label" style={{ margin: 0 }}>Assign To</span>
                {assigneeIds.length > 0 && (
                  <span className={styles.assignCount}>{assigneeIds.length} selected</span>
                )}
              </div>
              <div className={styles.staffSlider}>
                {STAFF.map(s => {
                  const selected = assigneeIds.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={styles.staffCard}
                      data-selected={selected}
                      onClick={() => toggleStaff(s.id)}
                      aria-pressed={selected}
                      id={`nj-staff-${s.id}`}
                      style={selected ? {
                        borderColor: 'var(--primary)',
                        background: 'var(--primary-light)',
                        boxShadow: '0 0 0 3px rgba(37,99,235,0.12)',
                      } : undefined}
                    >
                      {selected && <span className={styles.staffTick} aria-hidden="true">✓</span>}
                      <div className={styles.staffAvatar} style={{
                        background: s.color,
                        boxShadow: selected ? `0 0 0 3px #fff, 0 0 0 5px ${s.color}` : undefined,
                      }}>
                        {s.avatar}
                      </div>
                      <div className={styles.staffName}>{s.name}</div>
                      <div className={styles.staffRole}>{s.role}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Notes */}
            <div className={styles.field2col}>
              <label className="label" htmlFor="nj-desc">Notes</label>
              <textarea id="nj-desc" className="input" rows={2}
                placeholder="Access notes, special instructions, customer context…"
                value={description} onChange={e => setDescription(e.target.value)}
                style={{ resize: 'vertical' }} />
            </div>

          </div>

          <div className={styles.footer}>
            <button type="button" className="btn btn-secondary" onClick={onClose} id="new-job-cancel">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary"
              disabled={!title.trim() || !scheduledDate} id="new-job-submit">
              📋 Create Job
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
