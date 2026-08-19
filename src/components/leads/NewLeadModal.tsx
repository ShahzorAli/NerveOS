'use client';

import { useState } from 'react';
import type { Lead, LeadSource } from '@/types';
import { LEAD_SOURCES, REPS } from '@/hooks/useLeads';
import styles from './NewLeadModal.module.css';

interface NewLeadModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<Lead>) => void;
}

const CONTACT_METHODS = ['Phone', 'Email', 'WhatsApp', 'SMS'] as const;

export function NewLeadModal({ open, onClose, onSubmit }: NewLeadModalProps) {
  // Required
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [source, setSource] = useState<LeadSource | ''>('');
  const [referrer, setReferrer] = useState('');

  // Recommended
  const [company, setCompany] = useState('');
  const [address, setAddress] = useState('');
  const [contactMethod, setContactMethod] = useState('');
  const [notes, setNotes] = useState('');
  const [repId, setRepId] = useState('');
  const [value, setValue] = useState('');

  // Industry-specific
  const [monthlyBill, setMonthlyBill] = useState('');
  const [roofType, setRoofType] = useState('');

  const [showRecommended, setShowRecommended] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Full name is required';
    if (!phone.trim()) e.phone = 'Phone number is required';
    if (!email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Invalid email address';
    if (!source) e.source = 'Please select a lead source';
    if (source === 'referral' && !referrer.trim()) e.referrer = 'Please enter the referring contact';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 400));

    onSubmit({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      source: source as LeadSource,
      company: company.trim() || undefined,
      notes: notes.trim() || undefined,
      assigneeId: repId || undefined,
      value: value ? Math.round(parseFloat(value) * 100) : 0,
      tags: [],
    });

    setLoading(false);
    handleClose();
  };

  const handleClose = () => {
    setName(''); setPhone(''); setEmail(''); setSource(''); setReferrer('');
    setCompany(''); setAddress(''); setContactMethod(''); setNotes(''); setRepId(''); setValue('');
    setMonthlyBill(''); setRoofType('');
    setErrors({}); setShowRecommended(false);
    onClose();
  };

  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={e => { if (e.target === e.currentTarget) handleClose(); }}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <div>
            <div className={styles.modalTitle}>Add New Lead</div>
            <div className={styles.modalSubtitle}>Lead will be auto-scored and assigned on submit.</div>
          </div>
          <button className={styles.closeBtn} onClick={handleClose} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {/* SECTION 1: Required */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>
              <span className={styles.sectionNum}>1</span> Required fields
            </div>
            <div className={styles.grid2}>
              <div className={styles.field}>
                <label className={styles.label}>Full Name *</label>
                <input
                  className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                  placeholder="Jane Smith"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  autoFocus
                />
                {errors.name && <div className={styles.error}>{errors.name}</div>}
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Phone Number *</label>
                <input
                  className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                  placeholder="+1 555 0100"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  type="tel"
                />
                {errors.phone && <div className={styles.error}>{errors.phone}</div>}
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Email Address *</label>
                <input
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  placeholder="jane@company.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  type="email"
                />
                {errors.email && <div className={styles.error}>{errors.email}</div>}
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Lead Source *</label>
                <select
                  className={`${styles.input} ${errors.source ? styles.inputError : ''}`}
                  value={source}
                  onChange={e => setSource(e.target.value as LeadSource)}
                >
                  <option value="">Select source…</option>
                  {LEAD_SOURCES.map(s => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
                {errors.source && <div className={styles.error}>{errors.source}</div>}
              </div>
            </div>

            {/* Conditional referral field */}
            {source === 'referral' && (
              <div className={styles.field} style={{ marginTop: 10 }}>
                <label className={styles.label}>Referring Contact *</label>
                <input
                  className={`${styles.input} ${errors.referrer ? styles.inputError : ''}`}
                  placeholder="Who referred this lead?"
                  value={referrer}
                  onChange={e => setReferrer(e.target.value)}
                />
                {errors.referrer && <div className={styles.error}>{errors.referrer}</div>}
              </div>
            )}
          </div>

          {/* SECTION 2: Recommended */}
          <div className={styles.section}>
            <button
              type="button"
              className={styles.toggleSectionBtn}
              onClick={() => setShowRecommended(v => !v)}
            >
              <span className={styles.sectionNum}>2</span>
              Recommended fields
              <span className={styles.toggleChevron}>{showRecommended ? '▲' : '▼'}</span>
              <span className={styles.optionalTag}>optional</span>
            </button>

            {showRecommended && (
              <div className={styles.grid2} style={{ marginTop: 10 }}>
                <div className={styles.field}>
                  <label className={styles.label}>Company / Organisation</label>
                  <input className={styles.input} placeholder="Pinnacle Solutions" value={company} onChange={e => setCompany(e.target.value)} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Estimated Deal Value ($)</label>
                  <input className={styles.input} placeholder="e.g. 12000" type="number" min="0" value={value} onChange={e => setValue(e.target.value)} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Address / Location</label>
                  <input className={styles.input} placeholder="City, State" value={address} onChange={e => setAddress(e.target.value)} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Preferred Contact Method</label>
                  <select className={styles.input} value={contactMethod} onChange={e => setContactMethod(e.target.value)}>
                    <option value="">Any</option>
                    {CONTACT_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Assign to Rep</label>
                  <select className={styles.input} value={repId} onChange={e => setRepId(e.target.value)}>
                    <option value="">Auto-assign (round robin)</option>
                    {REPS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </div>
                <div className={`${styles.field} ${styles.fullWidth}`}>
                  <label className={styles.label}>First Contact Notes</label>
                  <textarea
                    className={`${styles.input} ${styles.textarea}`}
                    placeholder="Anything to capture from first contact…"
                    rows={2}
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>

          {/* SECTION 3: Industry-specific */}
          <div className={styles.section}>
            <div className={styles.sectionTitle} style={{ marginBottom: 10 }}>
              <span className={styles.sectionNum}>3</span>
              Industry fields
              <span className={styles.optionalTag}>optional · auto-generated from Settings</span>
            </div>
            <div className={styles.grid2}>
              <div className={styles.field}>
                <label className={styles.label}>☀️ Avg. Monthly Electricity Bill</label>
                <input className={styles.input} placeholder="e.g. $280" value={monthlyBill} onChange={e => setMonthlyBill(e.target.value)} />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>☀️ Roof Type</label>
                <select className={styles.input} value={roofType} onChange={e => setRoofType(e.target.value)}>
                  <option value="">Select…</option>
                  <option>Tile</option>
                  <option>Metal</option>
                  <option>Asphalt Shingle</option>
                  <option>Flat / TPO</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className={styles.footer}>
            <div className={styles.footerHint}>
              ✦ Lead will be auto-scored, auto-assigned, and speed-to-lead will fire on submit.
            </div>
            <div className={styles.footerActions}>
              <button type="button" className={styles.cancelBtn} onClick={handleClose}>
                Cancel
              </button>
              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading
                  ? <><span className={styles.spinner} /> Creating…</>
                  : '+ Create Lead'
                }
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
