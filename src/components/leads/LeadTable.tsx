'use client';

import { useState } from 'react';
import type { Lead, LeadStage } from '@/types';
import { LEAD_STAGES } from '@/constants';
import { REPS } from '@/hooks/useLeads';
import styles from './LeadTable.module.css';

interface LeadTableProps {
  leads: Lead[];
  onRowClick: (lead: Lead) => void;
  onBulkAction: (ids: string[], action: string) => void;
  onStageChange: (leadId: string, stage: LeadStage) => void;
}

type SortCol = 'name' | 'score' | 'value' | 'stage' | 'source' | 'createdAt' | 'lastContactedAt';

const SOURCE_LABELS: Record<string, string> = {
  form: 'Web Form', referral: 'Referral', ad: 'Ad Campaign',
  call: 'Cold Call', 'walk-in': 'Walk-in', whatsapp: 'WhatsApp', other: 'Other',
};

function fmtValue(cents: number) {
  return '$' + (cents / 100).toLocaleString('en-US', { maximumFractionDigits: 0 });
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' });
}

function fmtContactAge(iso?: string) {
  if (!iso) return '—';
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (d === 0) return 'Today';
  if (d === 1) return '1 day ago';
  return `${d} days ago`;
}

export function LeadTable({ leads, onRowClick, onBulkAction, onStageChange }: LeadTableProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sortCol, setSortCol] = useState<SortCol>('createdAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  // --- Sort ---
  const sorted = [...leads].sort((a, b) => {
    let va: string | number = 0;
    let vb: string | number = 0;
    switch (sortCol) {
      case 'name': va = a.name; vb = b.name; break;
      case 'score': va = a.score; vb = b.score; break;
      case 'value': va = a.value; vb = b.value; break;
      case 'stage': va = a.stage; vb = b.stage; break;
      case 'source': va = a.source; vb = b.source; break;
      case 'createdAt': va = a.createdAt; vb = b.createdAt; break;
      case 'lastContactedAt': va = a.lastContactedAt ?? ''; vb = b.lastContactedAt ?? ''; break;
    }
    const cmp = typeof va === 'number' ? (va as number) - (vb as number) : (va as string).localeCompare(vb as string);
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const toggleSort = (col: SortCol) => {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('desc'); }
  };

  // --- Selection ---
  const allSelected = sorted.length > 0 && selected.size === sorted.length;
  const toggleAll = () => {
    if (allSelected) setSelected(new Set());
    else setSelected(new Set(sorted.map(l => l.id)));
  };
  const toggleRow = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const SortIcon = ({ col }: { col: SortCol }) => {
    if (sortCol !== col) return <span className={styles.sortIconInert}>↕</span>;
    return <span className={styles.sortIconActive}>{sortDir === 'asc' ? '↑' : '↓'}</span>;
  };

  const stageColor = (stage: string) => LEAD_STAGES.find(s => s.id === stage)?.color ?? '#94A3B8';
  const stageLabel = (stage: string) => LEAD_STAGES.find(s => s.id === stage)?.label ?? stage;
  const repName = (id?: string) => REPS.find(r => r.id === id)?.name ?? '—';

  const scoreClass = (s: number) => s >= 80 ? styles.hi : s >= 55 ? styles.mid : styles.lo;

  return (
    <div className={styles.wrap}>
      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className={styles.bulkBar}>
          <span className={styles.bulkCount}>{selected.size} selected</span>
          <button className={styles.bulkBtn} onClick={() => { onBulkAction([...selected], 'reassign'); setSelected(new Set()); }}>Reassign</button>
          <button className={styles.bulkBtn} onClick={() => { onBulkAction([...selected], 'tag'); setSelected(new Set()); }}>Tag</button>
          <button className={styles.bulkBtn} onClick={() => { onBulkAction([...selected], 'stage'); setSelected(new Set()); }}>Change Stage</button>
          <button className={styles.bulkBtn} onClick={() => { onBulkAction([...selected], 'export'); setSelected(new Set()); }}>Export CSV</button>
          <button className={`${styles.bulkBtn} ${styles.bulkBtnDanger}`} onClick={() => { onBulkAction([...selected], 'lose'); setSelected(new Set()); }}>Mark Lost</button>
          <button className={styles.bulkClear} onClick={() => setSelected(new Set())}>✕ Clear</button>
        </div>
      )}

      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.checkTh}>
              <input type="checkbox" checked={allSelected} onChange={toggleAll} className={styles.checkbox} />
            </th>
            <th className={styles.th} onClick={() => toggleSort('name')}>
              Name <SortIcon col="name" />
            </th>
            <th className={styles.th}>Phone</th>
            <th className={styles.th} onClick={() => toggleSort('source')}>
              Source <SortIcon col="source" />
            </th>
            <th className={styles.th} onClick={() => toggleSort('score')}>
              Score <SortIcon col="score" />
            </th>
            <th className={styles.th} onClick={() => toggleSort('stage')}>
              Stage <SortIcon col="stage" />
            </th>
            <th className={styles.th} onClick={() => toggleSort('value')}>
              Value <SortIcon col="value" />
            </th>
            <th className={styles.th}>Rep</th>
            <th className={styles.th} onClick={() => toggleSort('lastContactedAt')}>
              Last Activity <SortIcon col="lastContactedAt" />
            </th>
            <th className={styles.th} onClick={() => toggleSort('createdAt')}>
              Created <SortIcon col="createdAt" />
            </th>
            <th className={styles.th}></th>
          </tr>
        </thead>
        <tbody>
          {sorted.map(lead => {
            const isCold = lead.lastContactedAt
              ? Math.floor((Date.now() - new Date(lead.lastContactedAt).getTime()) / 86400000) >= 3
              : false;

            return (
              <tr
                key={lead.id}
                className={`${styles.row} ${selected.has(lead.id) ? styles.rowSelected : ''}`}
                onClick={(e) => {
                  // Don't open panel if clicking checkbox or stage selector
                  if ((e.target as HTMLElement).closest('input, select')) return;
                  onRowClick(lead);
                }}
              >
                <td className={styles.checkTd} onClick={e => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selected.has(lead.id)}
                    onChange={() => toggleRow(lead.id)}
                    className={styles.checkbox}
                  />
                </td>

                <td className={styles.td}>
                  <div className={styles.nameCell}>
                    <div className={styles.avatar}>{lead.name.charAt(0)}</div>
                    <div>
                      <div className={styles.nameMain}>{lead.name}</div>
                      <div className={styles.nameSub}>{lead.email}</div>
                    </div>
                    {isCold && <span className={styles.coldPip} title="Not contacted in 3+ days">❄</span>}
                  </div>
                </td>

                <td className={styles.td}>
                  <span className={styles.phone}>{lead.phone}</span>
                </td>

                <td className={styles.td}>
                  <span className={styles.sourcePill}>{SOURCE_LABELS[lead.source] ?? lead.source}</span>
                </td>

                <td className={styles.td}>
                  <span className={`${styles.scoreBadge} ${scoreClass(lead.score)}`}>{lead.score}</span>
                </td>

                <td className={styles.td} onClick={e => e.stopPropagation()}>
                  <select
                    className={styles.stageSelect}
                    value={lead.stage}
                    style={{ color: stageColor(lead.stage) }}
                    onChange={e => onStageChange(lead.id, e.target.value as LeadStage)}
                  >
                    {LEAD_STAGES.map(s => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </td>

                <td className={styles.td}>
                  <span className={styles.value}>{fmtValue(lead.value)}</span>
                </td>

                <td className={styles.td}>
                  <span className={styles.rep}>{repName(lead.assigneeId)}</span>
                </td>

                <td className={styles.td}>
                  <span className={`${styles.contactAge} ${isCold ? styles.contactAgeCold : ''}`}>
                    {fmtContactAge(lead.lastContactedAt)}
                  </span>
                </td>

                <td className={styles.td}>
                  <span className={styles.dateVal}>{fmtDate(lead.createdAt)}</span>
                </td>

                <td className={styles.td} onClick={e => e.stopPropagation()}>
                  <button
                    className={styles.rowAction}
                    onClick={() => onRowClick(lead)}
                    title="View details"
                  >
                    →
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {sorted.length === 0 && (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🔍</div>
          <div className={styles.emptyTitle}>No leads match your filters</div>
          <div className={styles.emptyDesc}>Try adjusting your filters or search query.</div>
        </div>
      )}
    </div>
  );
}
