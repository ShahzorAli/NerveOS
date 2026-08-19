'use client';

import { useState, useCallback, useMemo } from 'react';
import type { Lead, LeadStage, LeadSource } from '@/types';
import { LEAD_STAGES } from '@/constants';

// ============================================================
// Dummy data — 12 leads across all stages.
// Replace function bodies with Supabase calls when ready.
// ============================================================

export const LOST_REASONS = [
  'Price too high',
  'Went with competitor',
  'Bad timing',
  'Not interested',
  'No response',
  'Project cancelled',
  'Budget cut',
  'Other',
] as const;

export const LEAD_SOURCES: { id: LeadSource; label: string }[] = [
  { id: 'form',     label: 'Website Form' },
  { id: 'referral', label: 'Referral' },
  { id: 'call',     label: 'Cold Call' },
  { id: 'ad',       label: 'Ad Campaign' },
  { id: 'walk-in',  label: 'Walk-in' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'other',    label: 'Other' },
];

export const CONTACT_METHODS = ['Phone', 'Email', 'WhatsApp', 'SMS'];

export const REPS = [
  { id: 'u1', name: 'Shawn Stone' },
  { id: 'u2', name: 'Randy Delgado' },
  { id: 'u3', name: 'Emily Tyler' },
];

const DUMMY_LEADS: Lead[] = [
  {
    id: 'l1', name: 'Marcus Johnson', email: 'marcus@johnsonhome.com', phone: '+1 555 0101',
    company: 'Johnson Residence', source: 'form', stage: 'new', score: 82, value: 1200000,
    assigneeId: 'u1', tags: ['solar', 'residential'],
    notes: 'Interested in 10kW residential system. Has south-facing roof.',
    createdAt: '2024-11-14T10:00:00Z', updatedAt: '2024-11-15T08:00:00Z',
    lastContactedAt: '2024-11-15T14:00:00Z', nextFollowUpAt: '2024-11-18T09:00:00Z',
  },
  {
    id: 'l2', name: 'Priya Nair', email: 'priya@gmail.com', phone: '+1 555 0109',
    source: 'whatsapp', stage: 'new', score: 55, value: 700000,
    assigneeId: 'u3', tags: ['residential'],
    createdAt: '2024-11-15T09:00:00Z', updatedAt: '2024-11-15T09:00:00Z',
  },
  {
    id: 'l3', name: 'Sarah Chen', email: 'sarah@innovate.com', phone: '+1 555 0102',
    company: 'Innovate Solutions', source: 'referral', stage: 'contacted', score: 91, value: 4800000,
    assigneeId: 'u2', tags: ['commercial', 'high-value'],
    notes: 'Referred by Elena Rodriguez. Decision maker is the CFO.',
    createdAt: '2024-10-20T10:00:00Z', updatedAt: '2024-11-14T12:00:00Z',
    lastContactedAt: '2024-11-13T15:00:00Z',
  },
  {
    id: 'l4', name: 'Tom Whitfield', email: 'tom@whitfield.biz', phone: '+1 555 0110',
    company: 'Whitfield Farms', source: 'call', stage: 'contacted', score: 67, value: 3100000,
    assigneeId: 'u1', tags: ['commercial', 'agriculture'],
    createdAt: '2024-11-10T10:00:00Z', updatedAt: '2024-11-13T08:00:00Z',
    lastContactedAt: '2024-11-12T11:00:00Z',
  },
  {
    id: 'l5', name: 'David Park', email: 'david@parkfamily.com', phone: '+1 555 0103',
    company: 'Park Family Home', source: 'ad', stage: 'qualified', score: 74, value: 850000,
    assigneeId: 'u1', tags: ['residential', 'battery'],
    createdAt: '2024-11-05T10:00:00Z', updatedAt: '2024-11-15T08:00:00Z',
    lastContactedAt: '2024-11-14T11:00:00Z',
  },
  {
    id: 'l6', name: 'Fatima Al-Rashid', email: 'fatima@alrashid.co', phone: '+1 555 0111',
    company: 'Al-Rashid Properties', source: 'form', stage: 'qualified', score: 88, value: 6500000,
    assigneeId: 'u2', tags: ['commercial', 'high-value'],
    createdAt: '2024-11-02T10:00:00Z', updatedAt: '2024-11-14T16:00:00Z',
    lastContactedAt: '2024-11-14T10:00:00Z',
  },
  {
    id: 'l7', name: 'Acme Corp', email: 'ops@acmecorp.com', phone: '+1 555 0104',
    company: 'Acme Corp', source: 'whatsapp', stage: 'proposal', score: 93, value: 9200000,
    assigneeId: 'u2', tags: ['enterprise', 'commercial'],
    notes: 'Full campus solar install. Proposal sent 48h ago, waiting on sign-off.',
    createdAt: '2024-10-10T10:00:00Z', updatedAt: '2024-11-16T16:00:00Z',
    lastContactedAt: '2024-11-14T09:00:00Z',
  },
  {
    id: 'l8', name: 'Carlos Medina', email: 'carlos@medinabuild.com', phone: '+1 555 0112',
    company: 'Medina Construction', source: 'referral', stage: 'proposal', score: 78, value: 2800000,
    assigneeId: 'u3', tags: ['commercial', 'new-build'],
    createdAt: '2024-10-28T10:00:00Z', updatedAt: '2024-11-15T14:00:00Z',
    lastContactedAt: '2024-11-15T14:00:00Z',
  },
  {
    id: 'l9', name: 'Elena Rodriguez', email: 'elena@gmail.com', phone: '+1 555 0105',
    source: 'walk-in', stage: 'won', score: 95, value: 1650000,
    assigneeId: 'u1', tags: ['residential'],
    createdAt: '2024-09-15T10:00:00Z', updatedAt: '2024-11-10T09:00:00Z',
    lastContactedAt: '2024-11-10T09:00:00Z',
  },
  {
    id: 'l10', name: 'James Okafor', email: 'james@okafortech.com', phone: '+1 555 0113',
    company: 'Okafor Technologies', source: 'ad', stage: 'won', score: 89, value: 5400000,
    assigneeId: 'u2', tags: ['commercial'],
    createdAt: '2024-08-20T10:00:00Z', updatedAt: '2024-10-30T10:00:00Z',
    lastContactedAt: '2024-10-30T10:00:00Z',
  },
  {
    id: 'l11', name: 'BrightPath LLC', email: 'ceo@brightpath.com', phone: '+1 555 0106',
    company: 'BrightPath LLC', source: 'form', stage: 'lost', score: 44, value: 2200000,
    assigneeId: 'u2', tags: ['commercial'], lostReason: 'Went with competitor',
    createdAt: '2024-10-01T10:00:00Z', updatedAt: '2024-11-08T17:00:00Z',
  },
  {
    id: 'l12', name: 'Ruby Sinclair', email: 'ruby@sinclair.io', phone: '+1 555 0114',
    company: undefined, source: 'call', stage: 'lost', score: 31, value: 900000,
    assigneeId: 'u3', tags: ['residential'], lostReason: 'Price too high',
    createdAt: '2024-10-15T10:00:00Z', updatedAt: '2024-11-01T09:00:00Z',
  },
];

// ---- Activity log (per lead) ----
export const DUMMY_ACTIVITY: Record<string, { id: string; type: string; text: string; at: string; by?: string }[]> = {
  l3: [
    { id: 'a1', type: 'stage', text: 'Moved from New to Contacted', at: '2024-10-22T10:00:00Z', by: 'Randy Delgado' },
    { id: 'a2', type: 'call', text: 'Call logged: Introduction call, 15 min', at: '2024-10-25T14:30:00Z', by: 'Randy Delgado' },
    { id: 'a3', type: 'note', text: 'Note: CFO wants ROI analysis before decision', at: '2024-10-28T09:00:00Z', by: 'Randy Delgado' },
    { id: 'a4', type: 'email', text: 'Email sent: ROI proposal summary', at: '2024-11-05T11:00:00Z' },
  ],
  l7: [
    { id: 'a5', type: 'stage', text: 'Moved from Qualified to Proposal', at: '2024-11-12T08:00:00Z', by: 'Randy Delgado' },
    { id: 'a6', type: 'email', text: 'Proposal PDF sent: $92,000 campus install', at: '2024-11-14T09:00:00Z' },
  ],
};

// ---- Sorting ----
export type SortKey = 'newest' | 'oldest' | 'score_desc' | 'least_contacted';

// ---- Hook ----
export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>(DUMMY_LEADS);

  // Filters
  const [filterStages, setFilterStages] = useState<LeadStage[]>([]);
  const [filterSources, setFilterSources] = useState<LeadSource[]>([]);
  const [filterRep, setFilterRep] = useState<string>('');
  const [filterScoreMin, setFilterScoreMin] = useState<number>(0);
  const [filterScoreMax, setFilterScoreMax] = useState<number>(100);
  const [sortKey, setSortKey] = useState<SortKey>('newest');
  const [searchQuery, setSearchQuery] = useState('');

  // Derived: filtered + sorted
  const filteredLeads = useMemo(() => {
    let out = [...leads];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      out = out.filter(l =>
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        (l.company ?? '').toLowerCase().includes(q) ||
        l.phone.includes(q)
      );
    }

    if (filterStages.length > 0) out = out.filter(l => filterStages.includes(l.stage));
    if (filterSources.length > 0) out = out.filter(l => filterSources.includes(l.source));
    if (filterRep) out = out.filter(l => l.assigneeId === filterRep);
    out = out.filter(l => l.score >= filterScoreMin && l.score <= filterScoreMax);

    switch (sortKey) {
      case 'newest': out.sort((a, b) => b.createdAt.localeCompare(a.createdAt)); break;
      case 'oldest': out.sort((a, b) => a.createdAt.localeCompare(b.createdAt)); break;
      case 'score_desc': out.sort((a, b) => b.score - a.score); break;
      case 'least_contacted': {
        const epoch = '1970-01-01T00:00:00Z';
        out.sort((a, b) => (a.lastContactedAt ?? epoch).localeCompare(b.lastContactedAt ?? epoch));
        break;
      }
    }

    return out;
  }, [leads, filterStages, filterSources, filterRep, filterScoreMin, filterScoreMax, sortKey, searchQuery]);

  const leadsByStage = useMemo(() =>
    LEAD_STAGES.reduce((acc, stage) => {
      acc[stage.id] = filteredLeads.filter(l => l.stage === stage.id);
      return acc;
    }, {} as Record<string, Lead[]>),
  [filteredLeads]);

  // Actions
  const moveLeadStage = useCallback((leadId: string, newStage: LeadStage) => {
    setLeads(prev => prev.map(l =>
      l.id === leadId ? { ...l, stage: newStage, updatedAt: new Date().toISOString() } : l
    ));
  }, []);

  const addLead = useCallback((data: Partial<Lead>): Lead => {
    const rep = REPS[Math.floor(Math.random() * REPS.length)];
    const newLead: Lead = {
      id: `l${Date.now()}`,
      name: data.name ?? 'New Lead',
      email: data.email ?? '',
      phone: data.phone ?? '',
      company: data.company,
      source: data.source ?? 'form',
      stage: 'new',
      score: Math.floor(Math.random() * 40) + 40,
      value: data.value ?? 0,
      tags: data.tags ?? [],
      notes: data.notes,
      assigneeId: data.assigneeId ?? rep.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setLeads(prev => [newLead, ...prev]);
    return newLead;
  }, []);

  const markWon = useCallback((leadId: string) => {
    setLeads(prev => prev.map(l =>
      l.id === leadId ? { ...l, stage: 'won', updatedAt: new Date().toISOString() } : l
    ));
  }, []);

  const markLost = useCallback((leadId: string, reason: string) => {
    setLeads(prev => prev.map(l =>
      l.id === leadId ? { ...l, stage: 'lost', lostReason: reason, updatedAt: new Date().toISOString() } : l
    ));
  }, []);

  const updateLead = useCallback((leadId: string, patch: Partial<Lead>) => {
    setLeads(prev => prev.map(l =>
      l.id === leadId ? { ...l, ...patch, updatedAt: new Date().toISOString() } : l
    ));
  }, []);

  const totalPipelineValue = useMemo(() =>
    filteredLeads
      .filter(l => !['won', 'lost'].includes(l.stage))
      .reduce((s, l) => s + l.value, 0),
  [filteredLeads]);

  return {
    leads: filteredLeads,
    allLeads: leads,
    leadsByStage,
    totalPipelineValue,
    // Filter state
    filterStages, setFilterStages,
    filterSources, setFilterSources,
    filterRep, setFilterRep,
    filterScoreMin, setFilterScoreMin,
    filterScoreMax, setFilterScoreMax,
    sortKey, setSortKey,
    searchQuery, setSearchQuery,
    // Actions
    moveLeadStage,
    addLead,
    markWon,
    markLost,
    updateLead,
  };
}
