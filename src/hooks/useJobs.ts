'use client';

import { useState, useCallback } from 'react';
import type { Job } from '@/types';

const DUMMY_JOBS: Job[] = [
  {
    id: 'j1', title: 'Residential 10kW Solar Install', customerId: 'c1',
    assigneeIds: ['u1', 'u2'], status: 'in_progress', priority: 'high',
    type: 'Solar Installation', scheduledAt: '2024-11-16T08:00:00Z', estimatedDuration: 480,
    milestones: [
      { id: 'm1', title: 'Site Survey', completed: true, completedAt: '2024-11-14T10:00:00Z', order: 1 },
      { id: 'm2', title: 'Permit Approved', completed: true, completedAt: '2024-11-15T16:00:00Z', order: 2 },
      { id: 'm3', title: 'Panel Installation', completed: false, order: 3 },
      { id: 'm4', title: 'Inverter Setup', completed: false, order: 4 },
      { id: 'm5', title: 'Final Inspection', completed: false, order: 5 },
    ],
    attachments: [], inventoryReservations: [],
    createdAt: '2024-11-10T10:00:00Z', updatedAt: '2024-11-16T08:00:00Z',
  },
  {
    id: 'j2', title: 'Commercial 50kW System — Acme HQ', customerId: 'c2',
    assigneeIds: ['u2'], status: 'scheduled', priority: 'high',
    type: 'Commercial Install', scheduledAt: '2024-11-18T09:00:00Z', estimatedDuration: 960,
    milestones: [
      { id: 'm6', title: 'Engineering Design', completed: true, order: 1 },
      { id: 'm7', title: 'Permit Submission', completed: false, order: 2 },
      { id: 'm8', title: 'Installation', completed: false, order: 3 },
      { id: 'm9', title: 'Commissioning', completed: false, order: 4 },
    ],
    attachments: [], inventoryReservations: [],
    createdAt: '2024-11-01T10:00:00Z', updatedAt: '2024-11-15T12:00:00Z',
  },
  {
    id: 'j3', title: 'Battery Backup Retrofit — Park Home', customerId: 'c3',
    assigneeIds: ['u1'], status: 'completed', priority: 'medium',
    type: 'Battery Installation', scheduledAt: '2024-11-12T09:00:00Z', estimatedDuration: 240,
    completedAt: '2024-11-12T14:30:00Z',
    milestones: [
      { id: 'm10', title: 'Delivery Confirmed', completed: true, order: 1 },
      { id: 'm11', title: 'Installation', completed: true, order: 2 },
      { id: 'm12', title: 'Testing', completed: true, order: 3 },
    ],
    attachments: [], inventoryReservations: [],
    createdAt: '2024-11-05T10:00:00Z', updatedAt: '2024-11-12T15:00:00Z',
  },
];

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>(DUMMY_JOBS);
  const [loading] = useState(false);
  const [error] = useState<string | null>(null);

  const completeMilestone = useCallback((jobId: string, milestoneId: string) => {
    setJobs(prev => prev.map(j => {
      if (j.id !== jobId) return j;
      return {
        ...j,
        milestones: j.milestones.map(m =>
          m.id === milestoneId ? { ...m, completed: true, completedAt: new Date().toISOString() } : m
        ),
        updatedAt: new Date().toISOString(),
      };
    }));
  }, []);

  const addJob = useCallback((data: Partial<Job>) => {
    const newJob: Job = {
      id: `j${Date.now()}`,
      title: data.title ?? 'New Job',
      customerId: data.customerId ?? '',
      assigneeIds: data.assigneeIds ?? [],
      status: 'scheduled',
      priority: data.priority ?? 'medium',
      type: data.type ?? 'General',
      scheduledAt: data.scheduledAt ?? new Date().toISOString(),
      estimatedDuration: data.estimatedDuration ?? 120,
      milestones: [],
      attachments: [],
      inventoryReservations: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setJobs(prev => [newJob, ...prev]);
    return newJob;
  }, []);

  return { jobs, loading, error, completeMilestone, addJob };
}
