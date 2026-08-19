'use client';

import { useState } from 'react';
import { useLeads } from '@/hooks/useLeads';
import { useAppStore } from '@/store/useAppStore';
import { LEAD_STAGES } from '@/constants';
import type { Lead } from '@/types';
import styles from './leads.module.css';

function formatValue(cents: number) {
  return '$' + (cents / 100).toLocaleString('en-US', { maximumFractionDigits: 0 });
}

function ScoreBadge({ score }: { score: number }) {
  const cls = score >= 80 ? 'badge-green' : score >= 50 ? 'badge-amber' : 'badge-red';
  return <span className={`badge ${cls}`}>{score}</span>;
}

function LeadCard({ lead, onMove }: { lead: Lead; onMove: (id: string, stage: Lead['stage']) => void }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <div className={styles.cardAvatar}>{lead.name[0]}</div>
        <div className={styles.cardInfo}>
          <div className={styles.cardName}>{lead.name}</div>
          {lead.company && <div className={styles.cardCompany}>{lead.company}</div>}
        </div>
        <ScoreBadge score={lead.score} />
      </div>
      <div className={styles.cardValue}>{formatValue(lead.value)}</div>
      <div className={styles.cardMeta}>
        <span className="badge badge-slate">{lead.source}</span>
        {lead.tags.slice(0, 1).map(t => <span key={t} className="badge badge-blue">{t}</span>)}
      </div>
      <div className={styles.cardActions}>
        <button
          className="btn btn-ghost btn-sm"
          style={{ fontSize: 11 }}
          onClick={() => {
            const stages = LEAD_STAGES.map(s => s.id) as Lead['stage'][];
            const idx = stages.indexOf(lead.stage);
            if (idx < stages.length - 1) onMove(lead.id, stages[idx + 1]);
          }}
        >
          Advance →
        </button>
      </div>
    </div>
  );
}

export default function LeadsPage() {
  const { leadsByStage, moveLeadStage, addLead } = useLeads();
  const { addToast } = useAppStore();
  const [view, setView] = useState<'kanban' | 'list'>('kanban');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');

  function handleAdd() {
    if (!newName) return;
    addLead({ name: newName, email: newEmail });
    addToast(`Lead "${newName}" created`, 'success');
    setNewName(''); setNewEmail(''); setShowAdd(false);
  }

  const totalLeads = Object.values(leadsByStage).flat().length;
  const pipelineValue = Object.values(leadsByStage).flat().reduce((s, l) => s + l.value, 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Leads & Pipeline</h1>
          <p className="page-subtitle">{totalLeads} leads · {formatValue(pipelineValue)} pipeline value</p>
        </div>
        <div className="page-actions">
          <div className={styles.viewToggle}>
            <button className={`${styles.viewBtn} ${view === 'kanban' ? styles.active : ''}`} onClick={() => setView('kanban')}>Kanban</button>
            <button className={`${styles.viewBtn} ${view === 'list' ? styles.active : ''}`} onClick={() => setView('list')}>List</button>
          </div>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ Add Lead</button>
        </div>
      </div>

      {/* Add Lead inline form */}
      {showAdd && (
        <div className={styles.addForm}>
          <input className="input" placeholder="Name *" value={newName} onChange={e => setNewName(e.target.value)} style={{ width: 220 }} />
          <input className="input" placeholder="Email" value={newEmail} onChange={e => setNewEmail(e.target.value)} style={{ width: 220 }} />
          <button className="btn btn-primary btn-sm" onClick={handleAdd}>Save</button>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}>Cancel</button>
        </div>
      )}

      {/* Kanban */}
      {view === 'kanban' && (
        <div className={styles.kanban}>
          {LEAD_STAGES.map(stage => {
            const leads = leadsByStage[stage.id] ?? [];
            return (
              <div key={stage.id} className={styles.column}>
                <div className={styles.colHeader}>
                  <div className={styles.colDot} style={{ background: stage.color }} />
                  <span className={styles.colName}>{stage.label}</span>
                  <span className={styles.colCount}>{leads.length}</span>
                </div>
                <div className={styles.colCards}>
                  {leads.map(lead => (
                    <LeadCard key={lead.id} lead={lead} onMove={(id, s) => { moveLeadStage(id, s); addToast(`Moved to ${s}`, 'success'); }} />
                  ))}
                  {leads.length === 0 && (
                    <div className={styles.emptyCol}>No leads here</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List */}
      {view === 'list' && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th><th>Company</th><th>Stage</th><th>Score</th><th>Value</th><th>Source</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(leadsByStage).flat().map(l => (
                <tr key={l.id}>
                  <td><strong>{l.name}</strong><br/><span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{l.email}</span></td>
                  <td>{l.company ?? '—'}</td>
                  <td>
                    <span className="badge" style={{ background: LEAD_STAGES.find(s => s.id === l.stage)?.color + '22', color: LEAD_STAGES.find(s => s.id === l.stage)?.color }}>
                      {LEAD_STAGES.find(s => s.id === l.stage)?.label}
                    </span>
                  </td>
                  <td><ScoreBadge score={l.score} /></td>
                  <td style={{ fontWeight: 600 }}>{formatValue(l.value)}</td>
                  <td><span className="badge badge-slate">{l.source}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
