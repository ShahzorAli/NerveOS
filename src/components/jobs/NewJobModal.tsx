'use client';

import { useState } from 'react';
import { STAFF, DUMMY_CUSTOMERS, JOB_TYPES } from '@/hooks/useJobs';
import type { Job } from '@/types';
import styles from './NewJobModal.module.css';

interface NewJobModalProps {
  onClose: () => void;
  onSubmit: (data: Partial<Job> & { milestoneTemplateNames?: string[] }) => void;
}

export function NewJobModal({ onClose, onSubmit }: NewJobModalProps) {
  const [title, setTitle] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [jobTypeId, setJobTypeId] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('09:00');
  const [duration, setDuration] = useState('240');
  const [assigneeIds, setAssigneeIds] = useState<string[]>([]);
  const [priority, setPriority] = useState<Job['priority']>('medium');
  const [description, setDescription] = useState('');

  const selectedType = JOB_TYPES.find(t => t.id === jobTypeId);
  const customers = Object.entries(DUMMY_CUSTOMERS).map(([id, c]) => ({ id, ...c }));

  function toggleStaff(id: string) {
    setAssigneeIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }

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
      milestoneTemplateNames: selectedType?.milestoneTemplate ? [...selectedType.milestoneTemplate] : [],
    });
    onClose();
  }

  const isValid = title.trim() && scheduledDate;

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.modal} role="dialog" aria-label="Create new job">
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
            {/* Job Title */}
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

            {/* Customer */}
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

            {/* Job Type */}
            <div className="field">
              <label className="label" htmlFor="nj-type">Job Type</label>
              <select
                id="nj-type"
                className="input"
                value={jobTypeId}
                onChange={e => setJobTypeId(e.target.value)}
              >
                <option value="">Select job type…</option>
                {JOB_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </div>

            {/* Milestone preview */}
            {selectedType && (
              <div className={styles.milestonePreview} style={{ gridColumn: '1 / -1' }}>
                <div className={styles.previewLabel}>Auto-populated milestones:</div>
                <div className={styles.previewSteps}>
                  {selectedType.milestoneTemplate.map((step, i) => (
                    <div key={i} className={styles.previewStep}>
                      <span className={styles.stepNum}>{i + 1}</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Date */}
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

            {/* Time */}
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

            {/* Duration */}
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

            {/* Priority */}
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

            {/* Staff assignment */}
            <div className="field" style={{ gridColumn: '1 / -1' }}>
              <label className="label">Assign To (optional)</label>
              <div className={styles.staffGrid}>
                {STAFF.map(s => {
                  const checked = assigneeIds.includes(s.id);
                  return (
                    <label
                      key={s.id}
                      className={`${styles.staffOption} ${checked ? styles.staffChecked : ''}`}
                      htmlFor={`nj-staff-${s.id}`}
                    >
                      <div className={styles.staffAvatar} style={{ background: s.color }}>{s.avatar}</div>
                      <div className={styles.staffInfo}>
                        <div className={styles.staffName}>{s.name}</div>
                        <div className={styles.staffRole}>{s.role}</div>
                      </div>
                      <input
                        type="checkbox"
                        id={`nj-staff-${s.id}`}
                        checked={checked}
                        onChange={() => toggleStaff(s.id)}
                        style={{ display: 'none' }}
                      />
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Description */}
            <div className="field" style={{ gridColumn: '1 / -1' }}>
              <label className="label" htmlFor="nj-desc">Notes / Description</label>
              <textarea
                id="nj-desc"
                className="input"
                rows={3}
                placeholder="Any special instructions, access notes, customer context…"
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
