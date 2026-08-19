import { apiClient } from './client';
import type { Job, PaginatedResponse } from '@/types';

export async function getJobs(params?: {
  status?: string;
  assigneeId?: string;
  from?: string;
  to?: string;
  page?: number;
}): Promise<PaginatedResponse<Job>> {
  const query = new URLSearchParams();
  if (params?.status) query.set('status', params.status);
  if (params?.assigneeId) query.set('assigneeId', params.assigneeId);
  if (params?.from) query.set('from', params.from);
  if (params?.to) query.set('to', params.to);
  if (params?.page) query.set('page', String(params.page));
  return apiClient<PaginatedResponse<Job>>(`/jobs?${query}`);
}

export async function getJob(id: string): Promise<Job> {
  return apiClient<Job>(`/jobs/${id}`);
}

export async function createJob(data: Partial<Job>): Promise<Job> {
  return apiClient<Job>('/jobs', { method: 'POST', body: data });
}

export async function updateJob(id: string, data: Partial<Job>): Promise<Job> {
  return apiClient<Job>(`/jobs/${id}`, { method: 'PATCH', body: data });
}

export async function completeMilestone(jobId: string, milestoneId: string): Promise<Job> {
  return apiClient<Job>(`/jobs/${jobId}/milestones/${milestoneId}/complete`, { method: 'POST' });
}

export async function generateInvoice(jobId: string): Promise<{ invoiceId: string }> {
  return apiClient<{ invoiceId: string }>(`/jobs/${jobId}/invoice`, { method: 'POST' });
}
