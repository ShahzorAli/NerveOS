'use client';

import { useState, useCallback } from 'react';
import type { Lead, PaginatedResponse } from '@/types';
import { LEAD_STAGES } from '@/constants';

// ============================================================
// DUMMY DATA — replace with real API calls when backend is live.
// Just swap the contents of each function body.
// ============================================================

const DUMMY_LEADS: Lead[] = [
  {
    id: 'l1', name: 'Marcus Johnson', email: 'marcus@email.com', phone: '+1 555 0101',
    company: 'Johnson Residence', source: 'form', stage: 'new', score: 82, value: 1200000,
    assigneeId: 'u1', tags: ['solar', 'residential'], createdAt: '2024-11-01T10:00:00Z',
    updatedAt: '2024-11-12T08:00:00Z', lastContactedAt: '2024-11-10T14:00:00Z',
    nextFollowUpAt: '2024-11-18T09:00:00Z',
  },
  {
    id: 'l2', name: 'Sarah Chen', email: 'sarah@innovate.com', phone: '+1 555 0102',
    company: 'Innovate Solutions', source: 'referral', stage: 'contacted', score: 91, value: 4800000,
    assigneeId: 'u2', tags: ['commercial', 'high-value'], createdAt: '2024-10-20T10:00:00Z',
    updatedAt: '2024-11-14T12:00:00Z', lastContactedAt: '2024-11-13T15:00:00Z',
  },
  {
    id: 'l3', name: 'David Park', email: 'david@parkfamily.com', phone: '+1 555 0103',
    company: 'Park Family Home', source: 'ad', stage: 'qualified', score: 74, value: 850000,
    assigneeId: 'u1', tags: ['residential', 'battery'], createdAt: '2024-11-05T10:00:00Z',
    updatedAt: '2024-11-15T08:00:00Z', lastContactedAt: '2024-11-14T11:00:00Z',
  },
  {
    id: 'l4', name: 'Acme Corp', email: 'ops@acmecorp.com', phone: '+1 555 0104',
    company: 'Acme Corp', source: 'whatsapp', stage: 'proposal', score: 88, value: 9200000,
    assigneeId: 'u2', tags: ['enterprise', 'commercial'], createdAt: '2024-10-10T10:00:00Z',
    updatedAt: '2024-11-16T16:00:00Z', lastContactedAt: '2024-11-16T09:00:00Z',
  },
  {
    id: 'l5', name: 'Elena Rodriguez', email: 'elena@gmail.com', phone: '+1 555 0105',
    company: undefined, source: 'call', stage: 'won', score: 95, value: 1650000,
    assigneeId: 'u1', tags: ['residential'], createdAt: '2024-09-15T10:00:00Z',
    updatedAt: '2024-11-10T09:00:00Z', lastContactedAt: '2024-11-10T09:00:00Z',
  },
  {
    id: 'l6', name: 'BrightPath LLC', email: 'ceo@brightpath.com', phone: '+1 555 0106',
    company: 'BrightPath LLC', source: 'form', stage: 'lost', score: 44, value: 2200000,
    assigneeId: 'u2', tags: ['commercial'], lostReason: 'went with competitor',
    createdAt: '2024-10-01T10:00:00Z', updatedAt: '2024-11-08T17:00:00Z',
  },
];

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>(DUMMY_LEADS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const leadsByStage = LEAD_STAGES.reduce((acc, stage) => {
    acc[stage.id] = leads.filter(l => l.stage === stage.id);
    return acc;
  }, {} as Record<string, Lead[]>);

  const moveLeadStage = useCallback((leadId: string, newStage: Lead['stage']) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, stage: newStage, updatedAt: new Date().toISOString() } : l));
  }, []);

  const addLead = useCallback((lead: Partial<Lead>) => {
    const newLead: Lead = {
      id: `l${Date.now()}`,
      name: lead.name ?? 'New Lead',
      email: lead.email ?? '',
      phone: lead.phone ?? '',
      source: lead.source ?? 'form',
      stage: 'new',
      score: 0,
      value: lead.value ?? 0,
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setLeads(prev => [newLead, ...prev]);
    return newLead;
  }, []);

  return { leads, leadsByStage, loading, error, moveLeadStage, addLead };
}
