'use client';

import { useState } from 'react';
import type { Lead, LeadStage, LeadSource } from '@/types';
import { useLeads, LEAD_SOURCES, REPS, type SortKey } from '@/hooks/useLeads';
import { useAppStore } from '@/store/useAppStore';
import { LEAD_STAGES } from '@/constants';
import dynamic from 'next/dynamic';
import { KanbanBoard } from '@/components/leads/KanbanBoard';
import { LeadTable } from '@/components/leads/LeadTable';

const LeadDetailPanel = dynamic(
  () => import('@/components/leads/LeadDetailPanel').then((m) => m.LeadDetailPanel),
  { ssr: false }
);

const NewLeadModal = dynamic(
  () => import('@/components/leads/NewLeadModal').then((m) => m.NewLeadModal),
  { ssr: false }
);
import styles from './leads.module.css';


type LayoutMode = 'kanban' | 'table';

const SAVED_VIEWS = [
  { id: 'all',      label: 'All Leads',  filters: {} },
  { id: 'mine',     label: 'My Leads',   filters: { repId: 'u1' } },
  { id: 'unassigned', label: 'Unassigned', filters: { repId: '' } },
  { id: 'hot',      label: '🔥 Hot Leads (Score ≥80)', filters: { scoreMin: 80 } },
  { id: 'cold',     label: '❄ Cold',    filters: {} },
];

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'newest',         label: 'Newest First' },
  { value: 'oldest',         label: 'Oldest First' },
  { value: 'score_desc',     label: 'Highest Score' },
  { value: 'least_contacted', label: 'Least Recently Contacted ⚡' },
];

function fmtValue(cents: number) {
  return '$' + (cents / 100).toLocaleString('en-US', { notation: 'compact', maximumFractionDigits: 1 });
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <div className={styles.chip}>
      {label}
      <button className={styles.chipRemove} onClick={onRemove} aria-label={`Remove ${label} filter`}>✕</button>
    </div>
  );
}

export default function LeadsPage() {
  const {
    leads, allLeads, leadsByStage, totalPipelineValue,
    filterStages, setFilterStages,
    filterSources, setFilterSources,
    filterRep, setFilterRep,
    filterScoreMin, setFilterScoreMin,
    filterScoreMax, setFilterScoreMax,
    sortKey, setSortKey,
    searchQuery, setSearchQuery,
    moveLeadStage, addLead, markWon, markLost, updateLead,
  } = useLeads();

  const { addToast } = useAppStore();

  const [layoutMode, setLayoutMode] = useState<LayoutMode>('kanban');
  const [modalOpen, setModalOpen]   = useState(false);
  const [activeLead, setActiveLead] = useState<Lead | null>(null);
  const [activeView, setActiveView] = useState('all');
  const [filterOpen, setFilterOpen] = useState(false);

  // Derived display leads
  // Show only active pipeline leads (exclude won/lost)
  const displayLeads = leads.filter(l => l.stage !== 'won' && l.stage !== 'lost');
  const displayKanbanByStage = leadsByStage;

  // KPIs
  const activePipeline = allLeads.filter(l => !['won', 'lost'].includes(l.stage));
  const totalCount     = activePipeline.length;

  const handleAddLead = (data: Partial<Lead>) => {
    const lead = addLead(data);
    addToast(`Lead "${lead.name}" created and auto-assigned`, 'success');
    setModalOpen(false);
  };

  const handleBulkAction = (ids: string[], action: string) => {
    addToast(`Bulk ${action} applied to ${ids.length} leads`, 'success');
  };

  const handleWon = (id: string) => {
    markWon(id);
    addToast('🎉 Lead marked as Won — converting to Contact', 'success');
  };

  const handleLost = (id: string, reason: string) => {
    markLost(id, reason);
    addToast(`Lead marked as Lost: "${reason}"`, 'warning');
  };

  const handleMove = (leadId: string, newStage: LeadStage) => {
    const lead = allLeads.find(l => l.id === leadId);
    const stageLabel = LEAD_STAGES.find(s => s.id === newStage)?.label ?? newStage;
    moveLeadStage(leadId, newStage);
    addToast(`"${lead?.name}" moved to ${stageLabel}`, 'success');
  };

  const applyView = (id: string) => {
    setActiveView(id);
    const v = SAVED_VIEWS.find(s => s.id === id);
    if (!v) return;
    if (id === 'all')     { setFilterStages([]); setFilterRep(''); setFilterScoreMin(0); setFilterScoreMax(100); }
    if (id === 'mine')    { setFilterRep('u1'); }
    if (id === 'unassigned') { setFilterRep('none'); }
    if (id === 'hot')     { setFilterScoreMin(80); setFilterScoreMax(100); }
  };

  // Active filter chips
  const chips: { label: string; clear: () => void }[] = [];
  if (filterStages.length > 0) chips.push({ label: `Stage: ${filterStages.join(', ')}`, clear: () => setFilterStages([]) });
  if (filterSources.length > 0) chips.push({ label: `Source: ${filterSources.join(', ')}`, clear: () => setFilterSources([]) });
  if (filterRep) chips.push({ label: `Rep: ${REPS.find(r => r.id === filterRep)?.name ?? filterRep}`, clear: () => setFilterRep('') });
  if (filterScoreMin > 0 || filterScoreMax < 100) chips.push({ label: `Score: ${filterScoreMin}–${filterScoreMax}`, clear: () => { setFilterScoreMin(0); setFilterScoreMax(100); } });

  return (
    <div className={styles.page}>
      {/* ---- Page header ---- */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div>
            <h1 className={styles.title}>Leads & Pipeline</h1>
            <p className={styles.subtitle}>
              {totalCount} active leads · {fmtValue(totalPipelineValue)} pipeline
            </p>
          </div>
        </div>

        <div className={styles.headerRight}>
          {/* Layout toggle */}
          <div className={styles.layoutToggle}>
            <button
              className={`${styles.layoutBtn} ${layoutMode === 'kanban' ? styles.layoutBtnActive : ''}`}
              onClick={() => setLayoutMode('kanban')}
              title="Kanban view"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <rect x="3" y="3" width="5" height="18" rx="1"/>
                <rect x="10" y="3" width="5" height="14" rx="1"/>
                <rect x="17" y="3" width="5" height="10" rx="1"/>
              </svg>
              Kanban
            </button>
            <button
              className={`${styles.layoutBtn} ${layoutMode === 'table' ? styles.layoutBtnActive : ''}`}
              onClick={() => setLayoutMode('table')}
              title="Table view"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
              Table
            </button>
          </div>

          <button className={styles.addBtn} onClick={() => setModalOpen(true)}>
            + New Lead
          </button>
        </div>
      </div>



      {/* ---- Saved views ---- */}
      <div className={styles.savedViews}>
        {SAVED_VIEWS.map(v => (
          <button
            key={v.id}
            className={`${styles.savedViewBtn} ${activeView === v.id ? styles.savedViewBtnActive : ''}`}
            onClick={() => applyView(v.id)}
          >
            {v.label}
          </button>
        ))}
        <button className={styles.savedViewBtn} onClick={() => addToast('Saved Views editor coming soon', 'info')}>
          + Save View
        </button>
      </div>

      {/* ---- Search, sort and filter bar ---- */}
      <div className={styles.filterBar}>
        <div className={styles.searchWrap}>
          <svg className={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className={styles.search}
            placeholder="Search name, email, company…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Sort */}
        <select
          className={styles.sortSelect}
          value={sortKey}
          onChange={e => setSortKey(e.target.value as SortKey)}
        >
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {/* Filter toggle */}
        <button
          className={`${styles.filterToggleBtn} ${filterOpen ? styles.filterToggleBtnActive : ''}`}
          onClick={() => setFilterOpen(v => !v)}
        >
          ⚙ Filters {chips.length > 0 && <span className={styles.filterCount}>{chips.length}</span>}
        </button>
      </div>

      {/* ---- Filter panel (expandable) ---- */}
      {filterOpen && (
        <div className={styles.filterPanel}>
          <div className={styles.filterRow}>
            <div className={styles.filterGroup}>
              <div className={styles.filterLabel}>Stage</div>
              <div className={styles.filterOptions}>
                 {LEAD_STAGES.map(s => (
                   <label key={s.id} className={styles.filterCheckLabel}>
                     <input
                       type="checkbox"
                       checked={filterStages.includes(s.id as LeadStage)}
                       onChange={e => {
                         const sid = s.id as LeadStage;
                         setFilterStages(prev =>
                           e.target.checked ? [...prev, sid] : prev.filter(x => x !== sid)
                         );
                       }}
                     />
                     <span style={{ color: s.color }}>{s.label}</span>
                   </label>
                 ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <div className={styles.filterLabel}>Lead Source</div>
              <div className={styles.filterOptions}>
                {LEAD_SOURCES.map(s => (
                  <label key={s.id} className={styles.filterCheckLabel}>
                    <input
                      type="checkbox"
                      checked={filterSources.includes(s.id)}
                      onChange={e => {
                        setFilterSources(prev =>
                          e.target.checked ? [...prev, s.id] : prev.filter(x => x !== s.id)
                        );
                      }}
                    />
                    {s.label}
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <div className={styles.filterLabel}>Assigned Rep</div>
              <select
                className={styles.filterSelect}
                value={filterRep}
                onChange={e => setFilterRep(e.target.value)}
              >
                <option value="">All reps</option>
                {REPS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
            </div>

            <div className={styles.filterGroup}>
              <div className={styles.filterLabel}>Score Range</div>
              <div className={styles.scoreRange}>
                <input
                  type="number" min={0} max={100}
                  className={styles.scoreInput}
                  value={filterScoreMin}
                  onChange={e => setFilterScoreMin(Number(e.target.value))}
                  placeholder="0"
                />
                <span>–</span>
                <input
                  type="number" min={0} max={100}
                  className={styles.scoreInput}
                  value={filterScoreMax}
                  onChange={e => setFilterScoreMax(Number(e.target.value))}
                  placeholder="100"
                />
              </div>
            </div>
          </div>

          {chips.length > 0 && (
            <button
              className={styles.clearFiltersBtn}
              onClick={() => { setFilterStages([]); setFilterSources([]); setFilterRep(''); setFilterScoreMin(0); setFilterScoreMax(100); setSearchQuery(''); }}
            >
              Clear all filters
            </button>
          )}
        </div>
      )}

      {/* ---- Active filter chips ---- */}
      {chips.length > 0 && !filterOpen && (
        <div className={styles.chips}>
          {chips.map((chip, i) => (
            <FilterChip key={i} label={chip.label} onRemove={chip.clear} />
          ))}
          <button className={styles.clearAllChips} onClick={() => { setFilterStages([]); setFilterSources([]); setFilterRep(''); setFilterScoreMin(0); setFilterScoreMax(100); }}>
            Clear all
          </button>
        </div>
      )}

      {/* ---- Main content: Kanban or Table ---- */}
      <div className={styles.main}>
        {layoutMode === 'kanban' ? (
          <KanbanBoard
            leadsByStage={displayKanbanByStage}
            onMove={handleMove}
            onCardClick={setActiveLead}
            onAddLead={() => setModalOpen(true)}
          />
        ) : (
          <LeadTable
            leads={displayLeads}
            onRowClick={setActiveLead}
            onBulkAction={handleBulkAction}
            onStageChange={(id, stage) => {
              moveLeadStage(id, stage);
              addToast('Stage updated', 'success');
            }}
          />
        )}
      </div>

      {/* ---- Modals & panels ---- */}
      <NewLeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddLead}
      />

      <LeadDetailPanel
        lead={activeLead}
        onClose={() => setActiveLead(null)}
        onWon={handleWon}
        onLost={handleLost}
        onUpdate={(id, patch) => { updateLead(id, patch); addToast('Lead updated', 'success'); }}
        onStageChange={(id, stage) => { moveLeadStage(id, stage); addToast('Stage updated', 'success'); }}
      />
    </div>
  );
}
