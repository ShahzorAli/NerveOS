import { apiClient } from './client';
import type { Lead, PaginatedResponse } from '@/types';

export async function getLeads(params?: {
  stage?: string;
  page?: number;
  search?: string;
}): Promise<PaginatedResponse<Lead>> {
  const query = new URLSearchParams();
  if (params?.stage) query.set('stage', params.stage);
  if (params?.page) query.set('page', String(params.page));
  if (params?.search) query.set('search', params.search);
  return apiClient<PaginatedResponse<Lead>>(`/leads?${query}`);
}

export async function getLead(id: string): Promise<Lead> {
  return apiClient<Lead>(`/leads/${id}`);
}

export async function createLead(data: Partial<Lead>): Promise<Lead> {
  return apiClient<Lead>('/leads', { method: 'POST', body: data });
}

export async function updateLead(id: string, data: Partial<Lead>): Promise<Lead> {
  return apiClient<Lead>(`/leads/${id}`, { method: 'PATCH', body: data });
}

export async function deleteLead(id: string): Promise<void> {
  return apiClient<void>(`/leads/${id}`, { method: 'DELETE' });
}

export async function moveLeadStage(id: string, stage: Lead['stage']): Promise<Lead> {
  return apiClient<Lead>(`/leads/${id}/stage`, { method: 'PATCH', body: { stage } });
}
