'use client';

import { useState } from 'react';
import type { Lead, LeadSource } from '@/types';
import { LEAD_SOURCES, LOST_REASONS, REPS, DUMMY_ACTIVITY } from '@/hooks/useLeads';
import { LEAD_STAGES } from '@/constants';
import styles from './LeadDetailPanel.module.css';

interface LeadDetailPanelProps {
  lead: Lead | null;
  onClose: () => void;
  onWon: (id: string) => void;
  onLost: (id: string, reason: string) => void;
  onUpdate: (id: string, patch: Partial<Lead>) => void;
  onStageChange: (id: string, stage: Lead['stage']) => void;
}

type Tab = 'overview' | 'activity' | 'conversation' | 'documents';

const ACTIVITY_ICONS: Record<string, string> = {
  stage: '🔀', call: '📞', note: '📝', email: '✉️', won: '🎉', lost: '❌', created: '✦',
};

export function LeadDetailPanel({
  lead,
  onClose,
  onWon,
  onLost,
  onUpdate,
  onStageChange,
}: LeadDetailPanelProps) {
  const [tab, setTab] = useState<Tab>('overview');
  const [lostModalOpen, setLostModalOpen] = useState(false);
  const [lostReason, setLostReason] = useState('');
  const [logNoteOpen, setLogNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');

  const repName = (id?: string) => REPS.find(r => r.id === id)?.name ?? '—';
  const sourceLabel = LEAD_SOURCES.find(s => s.id === lead?.source)?.label ?? '—';
  const stageInfo = LEAD_STAGES.find(s => s.id === lead?.stage);

  const fmtDate = (iso?: string) => iso
    ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '—';

  const fmtVal = (cents: number) =>
    '$' + (cents / 100).toLocaleString('en-US', { maximumFractionDigits: 0 });

  const activity = lead ? (DUMMY_ACTIVITY[lead.id] ?? []) : [];

  if (!lead) return null;

  return (
    <>
      {/* Overlay */}
      <div className={styles.overlay} onClick={onClose} />

      {/* Panel */}
      <aside className={styles.panel} role="dialog" aria-label="Lead detail">
        {/* Header */}
        <div className={styles.panelHeader}>
          <div className={styles.leadAvatar}>{lead.name.charAt(0)}</div>
          <div className={styles.leadMeta}>
            <div className={styles.leadName}>{lead.name}</div>
            {lead.company && <div className={styles.leadCompany}>{lead.company}</div>}
          </div>
          <div
            className={styles.stageBadge}
            style={{ color: stageInfo?.color, background: stageInfo?.color + '20' }}
          >
            {stageInfo?.label ?? lead.stage}
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close panel">✕</button>
        </div>

        {/* Quick stats */}
        <div className={styles.quickStats}>
          <div className={styles.stat}>
            <div className={styles.statLabel}>Deal Value</div>
            <div className={styles.statValue}>{fmtVal(lead.value)}</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statLabel}>Score</div>
            <div
              className={styles.statValue}
              style={{ color: lead.score >= 80 ? '#059669' : lead.score >= 55 ? '#B45309' : '#DC2626' }}
            >
              {lead.score}
            </div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statLabel}>Source</div>
            <div className={styles.statValue}>{sourceLabel}</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statLabel}>Assigned</div>
            <div className={styles.statValue}>{repName(lead.assigneeId)}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          {(['overview', 'activity', 'conversation', 'documents'] as Tab[]).map(t => (
            <button
              key={t}
              className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}
              onClick={() => setTab(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className={styles.tabContent}>

          {/* ---- Overview ---- */}
          {tab === 'overview' && (
            <div className={styles.overview}>
              <div className={styles.fieldGrid}>
                <div className={styles.field}>
                  <div className={styles.fieldLabel}>Full Name</div>
                  <input className={styles.fieldInput} defaultValue={lead.name}
                    onBlur={e => onUpdate(lead.id, { name: e.target.value })} />
                </div>
                <div className={styles.field}>
                  <div className={styles.fieldLabel}>Email</div>
                  <input className={styles.fieldInput} defaultValue={lead.email}
                    onBlur={e => onUpdate(lead.id, { email: e.target.value })} />
                </div>
                <div className={styles.field}>
                  <div className={styles.fieldLabel}>Phone</div>
                  <input className={styles.fieldInput} defaultValue={lead.phone}
                    onBlur={e => onUpdate(lead.id, { phone: e.target.value })} />
                </div>
                <div className={styles.field}>
                  <div className={styles.fieldLabel}>Company</div>
                  <input className={styles.fieldInput} defaultValue={lead.company ?? ''}
                    onBlur={e => onUpdate(lead.id, { company: e.target.value || undefined })} />
                </div>
                <div className={styles.field}>
                  <div className={styles.fieldLabel}>Lead Source</div>
                  <select
                    className={styles.fieldSelect}
                    defaultValue={lead.source}
                    onChange={e => onUpdate(lead.id, { source: e.target.value as LeadSource })}
                  >
                    {LEAD_SOURCES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <div className={styles.fieldLabel}>Assigned Rep</div>
                  <select
                    className={styles.fieldSelect}
                    defaultValue={lead.assigneeId ?? ''}
                    onChange={e => onUpdate(lead.id, { assigneeId: e.target.value })}
                  >
                    {REPS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <div className={styles.fieldLabel}>Stage</div>
                  <select
                    className={styles.fieldSelect}
                    defaultValue={lead.stage}
                    onChange={e => onStageChange(lead.id, e.target.value as Lead['stage'])}
                  >
                    {LEAD_STAGES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <div className={styles.fieldLabel}>Created</div>
                  <div className={styles.fieldReadonly}>{fmtDate(lead.createdAt)}</div>
                </div>
                <div className={styles.field}>
                  <div className={styles.fieldLabel}>Last Contacted</div>
                  <div className={styles.fieldReadonly}>{fmtDate(lead.lastContactedAt)}</div>
                </div>
                <div className={styles.field}>
                  <div className={styles.fieldLabel}>Next Follow-up</div>
                  <input
                    type="date"
                    className={styles.fieldInput}
                    defaultValue={lead.nextFollowUpAt?.split('T')[0] ?? ''}
                    onChange={e => onUpdate(lead.id, { nextFollowUpAt: e.target.value ? e.target.value + 'T09:00:00Z' : undefined })}
                  />
                </div>
              </div>

              <div className={styles.field} style={{ marginTop: 6 }}>
                <div className={styles.fieldLabel}>Notes</div>
                <textarea
                  className={styles.fieldTextarea}
                  defaultValue={lead.notes ?? ''}
                  rows={3}
                  placeholder="Add a note…"
                  onBlur={e => onUpdate(lead.id, { notes: e.target.value })}
                />
              </div>

              {/* Industry-specific section */}
              <div className={styles.industrySection}>
                <div className={styles.industrySectionTitle}>☀️ Solar-specific fields</div>
                <div className={styles.fieldGrid}>
                  <div className={styles.field}>
                    <div className={styles.fieldLabel}>Avg. Monthly Bill</div>
                    <input className={styles.fieldInput} placeholder="e.g. $280" />
                  </div>
                  <div className={styles.field}>
                    <div className={styles.fieldLabel}>Roof Type</div>
                    <select className={styles.fieldSelect}>
                      <option value="">Select…</option>
                      <option>Tile</option>
                      <option>Metal</option>
                      <option>Asphalt Shingle</option>
                      <option>Flat / TPO</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <div className={styles.fieldLabel}>Roof Age (years)</div>
                    <input className={styles.fieldInput} placeholder="e.g. 7" type="number" />
                  </div>
                  <div className={styles.field}>
                    <div className={styles.fieldLabel}>Property Type</div>
                    <select className={styles.fieldSelect}>
                      <option value="">Select…</option>
                      <option>Residential</option>
                      <option>Commercial</option>
                      <option>Agricultural</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ---- Activity ---- */}
          {tab === 'activity' && (
            <div className={styles.activity}>
              {/* Log note */}
              {!logNoteOpen ? (
                <button className={styles.logNoteBtn} onClick={() => setLogNoteOpen(true)}>
                  + Log call / note
                </button>
              ) : (
                <div className={styles.logNoteBox}>
                  <textarea
                    className={styles.logNoteTextarea}
                    value={noteText}
                    onChange={e => setNoteText(e.target.value)}
                    placeholder="Describe the call or add a note…"
                    rows={3}
                    autoFocus
                  />
                  <div className={styles.logNoteActions}>
                    <button
                      className={styles.logNoteSubmit}
                      onClick={() => { setLogNoteOpen(false); setNoteText(''); }}
                    >
                      Save Note
                    </button>
                    <button
                      className={styles.logNoteCancel}
                      onClick={() => { setLogNoteOpen(false); setNoteText(''); }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Timeline */}
              <div className={styles.timeline}>
                {/* System "created" event */}
                <div className={styles.timelineItem}>
                  <div className={styles.timelineIconWrap}>
                    <span className={styles.timelineIcon}>{ACTIVITY_ICONS['created']}</span>
                    <div className={styles.timelineLine} />
                  </div>
                  <div className={styles.timelineBody}>
                    <div className={styles.timelineText}>Lead created</div>
                    <div className={styles.timelineTime}>{fmtDate(lead.createdAt)}</div>
                  </div>
                </div>

                {activity.map((ev, i) => (
                  <div key={ev.id} className={styles.timelineItem}>
                    <div className={styles.timelineIconWrap}>
                      <span className={styles.timelineIcon}>{ACTIVITY_ICONS[ev.type] ?? '•'}</span>
                      {i < activity.length - 1 && <div className={styles.timelineLine} />}
                    </div>
                    <div className={styles.timelineBody}>
                      <div className={styles.timelineText}>{ev.text}</div>
                      {ev.by && <div className={styles.timelineBy}>by {ev.by}</div>}
                      <div className={styles.timelineTime}>{fmtDate(ev.at)}</div>
                    </div>
                  </div>
                ))}

                {activity.length === 0 && (
                  <div className={styles.emptyActivity}>No activity logged yet.</div>
                )}
              </div>
            </div>
          )}

          {/* ---- Conversation ---- */}
          {tab === 'conversation' && (
            <div className={styles.placeholder}>
              <div className={styles.placeholderIcon}>💬</div>
              <div className={styles.placeholderTitle}>AI Agent Conversation</div>
              <div className={styles.placeholderDesc}>
                The full inbox thread with {lead.name} appears here, embedded from the AI Agent Inbox. No page switch needed.
              </div>
              <button className={styles.placeholderBtn} onClick={() => {}}>Open in Inbox →</button>
            </div>
          )}

          {/* ---- Documents ---- */}
          {tab === 'documents' && (
            <div className={styles.placeholder}>
              <div className={styles.placeholderIcon}>📄</div>
              <div className={styles.placeholderTitle}>Documents & Proposals</div>
              <div className={styles.placeholderDesc}>
                Quotes, proposals, and signed contracts attached to this lead will appear here.
              </div>
              <button className={styles.placeholderBtn}>Upload Document</button>
            </div>
          )}
        </div>

        {/* Bottom action bar */}
        {lead.stage !== 'won' && lead.stage !== 'lost' && (
          <div className={styles.actionBar}>
            <button
              className={styles.wonBtn}
              onClick={() => { onWon(lead.id); onClose(); }}
            >
              🎉 Mark Won
            </button>
            <button
              className={styles.lostBtn}
              onClick={() => setLostModalOpen(true)}
            >
              ✕ Mark Lost
            </button>
            <button className={styles.quoteBtn} onClick={() => {}}>
              📄 Send Quote
            </button>
          </div>
        )}

        {lead.stage === 'won' && (
          <div className={styles.wonBanner}>🎉 Won — converted to Contact</div>
        )}

        {lead.stage === 'lost' && (
          <div className={styles.lostBanner}>
            Lost: <em>{lead.lostReason ?? 'No reason given'}</em>
          </div>
        )}
      </aside>

      {/* Lost reason modal */}
      {lostModalOpen && (
        <div className={styles.lostOverlay} onClick={() => setLostModalOpen(false)}>
          <div className={styles.lostModal} onClick={e => e.stopPropagation()}>
            <div className={styles.lostModalTitle}>Why was this lead lost?</div>
            <div className={styles.lostModalDesc}>
              This helps power re-engagement automations and BI reporting.
            </div>
            <select
              className={styles.lostSelect}
              value={lostReason}
              onChange={e => setLostReason(e.target.value)}
            >
              <option value="">Select a reason…</option>
              {LOST_REASONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <div className={styles.lostModalActions}>
              <button
                className={styles.lostConfirmBtn}
                disabled={!lostReason}
                onClick={() => {
                  if (lostReason) {
                    onLost(lead.id, lostReason);
                    setLostModalOpen(false);
                    onClose();
                  }
                }}
              >
                Confirm Lost
              </button>
              <button className={styles.lostCancelBtn} onClick={() => setLostModalOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
