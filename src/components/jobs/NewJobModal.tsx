'use client';

import { useState, useRef } from 'react';
import { STAFF, DUMMY_CUSTOMERS, JOB_TYPES } from '@/hooks/useJobs';
import type { Job } from '@/types';
import styles from './NewJobModal.module.css';

interface NewJobModalProps {
  onClose: () => void;
  onSubmit: (data: Partial<Job> & { milestoneTemplateNames?: string[] }) => void;
}

interface MilestoneRow {
  id: string;   // local key only
  title: string;
}

export function NewJobModal({ onClose, onSubmit }: NewJobModalProps) {
  const [title, setTitle]               = useState('');
  const [customerId, setCustomerId]     = useState('');
  const [jobTypeId, setJobTypeId]       = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('09:00');
  const [duration, setDuration]         = useState('240');
  const [assigneeIds, setAssigneeIds]   = useState<string[]>([]);
  const [priority, setPriority]         = useState<Job['priority']>('medium');
  const [description, setDescription]   = useState('');

  // ---- Milestones ----
  const [milestonesEnabled, setMilestonesEnabled] = useState(false);
  const [milestones, setMilestones]               = useState<MilestoneRow[]>([]);
  const [editingId, setEditingId]                 = useState<string | null>(null);
  const newMilestoneRef                           = useRef<HTMLInputElement>(null);

  const selectedType = JOB_TYPES.find(t => t.id === jobTypeId);
  const customers    = Object.entries(DUMMY_CUSTOMERS).map(([id, c]) => ({ id, ...c }));

  // When job type changes, reset milestones to empty (template only loaded when toggle is turned on)
  function handleTypeChange(id: string) {
    setJobTypeId(id);
    // If milestones are already enabled, reload from new template
    if (milestonesEnabled) {
      const type = JOB_TYPES.find(t => t.id === id);
      setMilestones(
        type ? [...type.milestoneTemplate].map((title, i) => ({ id: `ms_${i}_${Date.now()}`, title })) : []
      );
    }
  }

  // Toggle milestones on/off
  function handleMilestonesToggle(enabled: boolean) {
    setMilestonesEnabled(enabled);
    if (enabled) {
      // Seed from template if a type is selected, otherwise start with one blank row
      const type = JOB_TYPES.find(t => t.id === jobTypeId);
      setMilestones(
        type
          ? [...type.milestoneTemplate].map((title, i) => ({ id: `ms_${i}_${Date.now()}`, title }))
          : [{ id: `ms_0_${Date.now()}`, title: '' }]
      );
    } else {
      setMilestones([]);
    }
  }

  // ---- Milestone CRUD ----
  function updateMilestone(id: string, title: string) {
    setMilestones(prev => prev.map(m => m.id === id ? { ...m, title } : m));
  }

  function removeMilestone(id: string) {
    setMilestones(prev => prev.filter(m => m.id !== id));
  }

  function addMilestone() {
    const newRow: MilestoneRow = { id: `ms_${Date.now()}`, title: '' };
    setMilestones(prev => [...prev, newRow]);
    setEditingId(newRow.id);
    setTimeout(() => newMilestoneRef.current?.focus(), 40);
  }

  function moveMilestone(id: string, direction: 'up' | 'down') {
    setMilestones(prev => {
      const idx = prev.findIndex(m => m.id === id);
      if (idx < 0) return prev;
      const next = [...prev];
      const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= next.length) return prev;
      [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
      return next;
    });
  }

  // ---- Staff ----
  function toggleStaff(id: string) {
    setAssigneeIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  // ---- Submit ----
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !scheduledDate) return;
    const scheduledAt = new Date(`${scheduledDate}T${scheduledTime}:00`).toISOString();
    onSubmit({
      title,
      customerId,
      type: selectedType?.label ?? 'General',
      scheduledAt,
      estimatedDuration: parseInt(duration, 10),
      assigneeIds,
      priority,
      description,
      milestoneTemplateNames: milestonesEnabled
        ? milestones.filter(m => m.title.trim()).map(m => m.title.trim())
        : [],
    });
    onClose();
  }

  const isValid = title.trim() && scheduledDate;

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.modal} role="dialog" aria-label="Create new job">

        {/* Header */}
        <div className={styles.modalHeader}>
          <div className={styles.headerIcon}>📋</div>
          <div>
            <div className={styles.modalTitle}>New Job</div>
            <div className={styles.modalSub}>Fill in the details to schedule a new job</div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close" id="new-job-close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>

            {/* ── Job Title ── */}
            <div className="field" style={{ gridColumn: '1 / -1' }}>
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

            {/* ── Customer ── */}
            <div className="field">
              <label className="label" htmlFor="nj-customer">Customer</label>
              <select
                id="nj-customer"
                className="input"
                value={customerId}
                onChange={e => setCustomerId(e.target.value)}
              >
                <option value="">Select or search customer…</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name} — {c.address}</option>)}
              </select>
            </div>

            {/* ── Job Type ── */}
            <div className="field">
              <label className="label" htmlFor="nj-type">Job Type</label>
              <select
                id="nj-type"
                className="input"
                value={jobTypeId}
                onChange={e => handleTypeChange(e.target.value)}
              >
                <option value="">Select job type…</option>
                {JOB_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </div>

            {/* ── Date / Time / Duration / Priority row ── */}
            <div className="field">
              <label className="label" htmlFor="nj-date">Scheduled Date *</label>
              <input
                id="nj-date"
                type="date"
                className="input"
                value={scheduledDate}
                onChange={e => setScheduledDate(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label className="label" htmlFor="nj-time">Start Time</label>
              <input
                id="nj-time"
                type="time"
                className="input"
                value={scheduledTime}
                onChange={e => setScheduledTime(e.target.value)}
              />
            </div>

            <div className="field">
              <label className="label" htmlFor="nj-duration">Est. Duration</label>
              <select id="nj-duration" className="input" value={duration} onChange={e => setDuration(e.target.value)}>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
                <option value="180">3 hours</option>
                <option value="240">4 hours</option>
                <option value="360">6 hours</option>
                <option value="480">8 hours</option>
                <option value="960">Full day (16h)</option>
              </select>
            </div>

            <div className="field">
              <label className="label" htmlFor="nj-priority">Priority</label>
              <select
                id="nj-priority"
                className="input"
                value={priority}
                onChange={e => setPriority(e.target.value as Job['priority'])}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            {/* ═══════════════════════════════════════════════════
                MILESTONES — toggle-gated, editable list
            ═══════════════════════════════════════════════════ */}
            <div className={styles.milestonesSection} style={{ gridColumn: '1 / -1' }}>
              {/* Toggle header */}
              <div className={styles.milestonesHeader}>
                <div className={styles.milestonesHeaderLeft}>
                  <span className={styles.milestonesIcon}>🏁</span>
                  <div>
                    <div className={styles.milestonesLabel}>Milestones</div>
                    <div className={styles.milestonesHint}>
                      {milestonesEnabled
                        ? `${milestones.length} step${milestones.length !== 1 ? 's' : ''} — click to edit, drag to reorder`
                        : 'Enable to add a step-by-step checklist for this job'}
                    </div>
                  </div>
                </div>
                <label className={styles.toggle} htmlFor="nj-milestones-toggle" aria-label="Enable milestones">
                  <input
                    type="checkbox"
                    id="nj-milestones-toggle"
                    className={styles.toggleInput}
                    checked={milestonesEnabled}
                    onChange={e => handleMilestonesToggle(e.target.checked)}
                  />
                  <span className={styles.toggleTrack}>
                    <span className={styles.toggleThumb} />
                  </span>
                </label>
              </div>

              {/* Expanded milestone editor */}
              {milestonesEnabled && (
                <div className={styles.milestoneEditor}>
                  {milestones.length === 0 && (
                    <div className={styles.emptyMilestones}>
                      No steps yet — click <strong>+ Add Step</strong> below
                    </div>
                  )}

                  {milestones.map((m, idx) => (
                    <div key={m.id} className={styles.milestoneRow}>
                      {/* Order number */}
                      <div className={styles.mRowNum}>{idx + 1}</div>

                      {/* Editable title */}
                      {editingId === m.id ? (
                        <input
                          ref={idx === milestones.length - 1 ? newMilestoneRef : undefined}
                          className={`input ${styles.mRowInput}`}
                          value={m.title}
                          onChange={e => updateMilestone(m.id, e.target.value)}
                          onBlur={() => setEditingId(null)}
                          onKeyDown={e => {
                            if (e.key === 'Enter') { e.preventDefault(); setEditingId(null); }
                            if (e.key === 'Escape') setEditingId(null);
                          }}
                          placeholder="Step name…"
                          autoFocus
                          id={`ms-input-${m.id}`}
                        />
                      ) : (
                        <div
                          className={styles.mRowTitle}
                          onClick={() => setEditingId(m.id)}
                          title="Click to edit"
                          id={`ms-title-${m.id}`}
                        >
                          {m.title || <span className={styles.mRowPlaceholder}>Click to name this step…</span>}
                          <span className={styles.mRowEditHint}>✎</span>
                        </div>
                      )}

                      {/* Move up/down */}
                      <div className={styles.mRowMoveGroup}>
                        <button
                          type="button"
                          className={styles.mRowMove}
                          onClick={() => moveMilestone(m.id, 'up')}
                          disabled={idx === 0}
                          title="Move up"
                          id={`ms-up-${m.id}`}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className={styles.mRowMove}
                          onClick={() => moveMilestone(m.id, 'down')}
                          disabled={idx === milestones.length - 1}
                          title="Move down"
                          id={`ms-down-${m.id}`}
                        >
                          ↓
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        className={styles.mRowRemove}
                        onClick={() => removeMilestone(m.id)}
                        title="Remove step"
                        id={`ms-remove-${m.id}`}
                      >
                        ✕
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    className={styles.addMilestoneBtn}
                    onClick={addMilestone}
                    id="ms-add-step"
                  >
                    + Add Step
                  </button>
                </div>
              )}
            </div>

            {/* ═══════════════════════════════════════════════════
                ASSIGN TO — horizontal scrollable staff slider
            ═══════════════════════════════════════════════════ */}
            <div className={styles.assignSection} style={{ gridColumn: '1 / -1' }}>
              <div className={styles.assignHeader}>
                <span className={styles.assignLabel}>Assign To</span>
                {assigneeIds.length > 0 && (
                  <span className={styles.assignCount}>
                    {assigneeIds.length} selected
                  </span>
                )}
              </div>
              <div className={styles.staffSlider}>
                {STAFF.map(s => {
                  const checked = assigneeIds.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={`${styles.staffCard} ${checked ? styles.staffCardSelected : ''}`}
                      onClick={() => toggleStaff(s.id)}
                      id={`nj-staff-${s.id}`}
                      aria-pressed={checked}
                    >
                      {/* Tick badge */}
                      {checked && (
                        <span className={styles.staffTick} aria-hidden="true">✓</span>
                      )}
                      <div className={styles.staffAvatar} style={{ background: s.color }}>
                        {s.avatar}
                      </div>
                      <div className={styles.staffName}>{s.name}</div>
                      <div className={styles.staffRole}>{s.role}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Description ── */}
            <div className="field" style={{ gridColumn: '1 / -1' }}>
              <label className="label" htmlFor="nj-desc">Notes / Description</label>
              <textarea
                id="nj-desc"
                className="input"
                rows={3}
                placeholder="Special instructions, access notes, customer context…"
                value={description}
                onChange={e => setDescription(e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>

          </div>

          <div className={styles.formFooter}>
            <button type="button" className="btn btn-secondary" onClick={onClose} id="new-job-cancel">
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!isValid}
              id="new-job-submit"
            >
              📋 Create Job
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
