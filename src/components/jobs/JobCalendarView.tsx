'use client';

import { useState, useRef } from 'react';
import type { Job } from '@/types';
import { STAFF, DUMMY_CUSTOMERS, getMilestoneProgress, fmtTime, isOverdue } from '@/hooks/useJobs';
import { JOB_STATUS_CONFIG } from '@/constants';
import styles from './JobCalendarView.module.css';

const HOURS = Array.from({ length: 12 }, (_, i) => i + 7); // 7 AM – 6 PM

interface JobCalendarViewProps {
  jobs: Job[];
  onJobClick: (job: Job) => void;
  onAssign: (jobId: string, assigneeIds: string[]) => void;
}

type DragState = { jobId: string } | null;

function getJobColumn(job: Job): number {
  const h = new Date(job.scheduledAt).getHours();
  return Math.max(0, h - 7); // 0-indexed from 7 AM
}

function getJobWidth(job: Job): number {
  return Math.min(job.estimatedDuration / 60, 9); // cap at 9 columns
}

function calendarDaysOfWeek(): Date[] {
  const today = new Date();
  const day = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

export function JobCalendarView({ jobs, onJobClick, onAssign }: JobCalendarViewProps) {
  const [weekDays] = useState<Date[]>(calendarDaysOfWeek);
  const [dragState, setDragState] = useState<DragState>(null);
  const [activeDay, setActiveDay] = useState<Date>(new Date());
  const dragOverStaff = useRef<string | null>(null);

  const today = new Date();

  // Jobs for the active day
  const dayJobs = jobs.filter(j => isSameDay(new Date(j.scheduledAt), activeDay));

  function handleDragStart(jobId: string) {
    setDragState({ jobId });
  }

  function handleDragOverRow(staffId: string) {
    dragOverStaff.current = staffId;
  }

  function handleDrop(staffId: string) {
    if (!dragState) return;
    const job = jobs.find(j => j.id === dragState.jobId);
    if (!job) return;
    const newIds = job.assigneeIds.includes(staffId)
      ? job.assigneeIds
      : [staffId, ...job.assigneeIds.filter(id => id !== staffId)];
    onAssign(dragState.jobId, newIds);
    setDragState(null);
    dragOverStaff.current = null;
  }

  function handleDragEnd() {
    setDragState(null);
    dragOverStaff.current = null;
  }

  return (
    <div className={styles.wrap}>
      {/* Week picker */}
      <div className={styles.weekNav}>
        {weekDays.map(day => {
          const isToday = isSameDay(day, today);
          const isActive = isSameDay(day, activeDay);
          const hasDayJobs = jobs.some(j => isSameDay(new Date(j.scheduledAt), day));
          return (
            <button
              key={day.toISOString()}
              className={`${styles.dayBtn} ${isToday ? styles.dayToday : ''} ${isActive ? styles.dayActive : ''}`}
              onClick={() => setActiveDay(day)}
              id={`cal-day-${day.toISOString().slice(0, 10)}`}
            >
              <span className={styles.dayName}>
                {day.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
              <span className={styles.dayNum}>{day.getDate()}</span>
              {hasDayJobs && <span className={styles.dayDot} />}
            </button>
          );
        })}
      </div>

      {/* Unassigned banner */}
      {(() => {
        const unassigned = dayJobs.filter(j => j.assigneeIds.length === 0);
        if (unassigned.length === 0) return null;
        return (
          <div className={styles.unassignedBanner}>
            <span className={styles.unassignedIcon}>⚠️</span>
            <span>{unassigned.length} unassigned job{unassigned.length !== 1 ? 's' : ''} today — drag to assign</span>
          </div>
        );
      })()}

      {/* Staff rows */}
      <div className={styles.calGrid}>
        {/* Time header */}
        <div className={styles.timeHeader}>
          <div className={styles.staffLabel} />
          {HOURS.map(h => (
            <div key={h} className={styles.hourLabel}>
              {h === 12 ? '12 PM' : h > 12 ? `${h - 12} PM` : `${h} AM`}
            </div>
          ))}
        </div>

        {/* Rows per staff member */}
        {STAFF.map(staff => {
          const staffJobs = dayJobs.filter(j => j.assigneeIds.includes(staff.id));
          return (
            <div
              key={staff.id}
              className={`${styles.staffRow} ${dragState ? styles.dropTarget : ''}`}
              onDragOver={e => { e.preventDefault(); handleDragOverRow(staff.id); }}
              onDrop={() => handleDrop(staff.id)}
            >
              <div className={styles.staffInfo}>
                <div className={styles.staffAvatar} style={{ background: staff.color }}>
                  {staff.avatar}
                </div>
                <div>
                  <div className={styles.staffName}>{staff.name}</div>
                  <div className={styles.staffRole}>{staff.role}</div>
                </div>
              </div>

              <div className={styles.timeSlots}>
                {HOURS.map(h => <div key={h} className={styles.timeSlot} />)}
                {staffJobs.map(job => {
                  const col = getJobColumn(job);
                  const span = getJobWidth(job);
                  const overdue = isOverdue(job);
                  const sc = JOB_STATUS_CONFIG[job.status];
                  const { pct } = getMilestoneProgress(job);
                  const customer = DUMMY_CUSTOMERS[job.customerId];
                  return (
                    <div
                      key={job.id}
                      className={`${styles.calCard} ${overdue ? styles.calCardOverdue : ''}`}
                      style={{
                        left: `calc(${col} * (100% / ${HOURS.length}))`,
                        width: `calc(${span} * (100% / ${HOURS.length}) - 4px)`,
                      }}
                      draggable
                      onDragStart={() => handleDragStart(job.id)}
                      onDragEnd={handleDragEnd}
                      onClick={() => onJobClick(job)}
                      title={job.title}
                    >
                      <div className={styles.calCardTime}>{fmtTime(job.scheduledAt)}</div>
                      <div className={styles.calCardTitle}>{job.title}</div>
                      {customer && <div className={styles.calCardSub}>{customer.name}</div>}
                      <div className={styles.calCardFooter}>
                        <span className={`badge badge-${sc.color}`}>{sc.label}</span>
                        <span className={styles.calCardPct}>{pct}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Unassigned row */}
        {(() => {
          const unassigned = dayJobs.filter(j => j.assigneeIds.length === 0);
          if (unassigned.length === 0) return null;
          return (
            <div className={`${styles.staffRow} ${styles.unassignedRow} ${dragState ? styles.dropTarget : ''}`}
              onDragOver={e => e.preventDefault()}
            >
              <div className={styles.staffInfo}>
                <div className={styles.staffAvatar} style={{ background: '#94A3B8' }}>?</div>
                <div>
                  <div className={styles.staffName}>Unassigned</div>
                  <div className={styles.staffRole}>{unassigned.length} job{unassigned.length !== 1 ? 's' : ''}</div>
                </div>
              </div>
              <div className={styles.timeSlots}>
                {HOURS.map(h => <div key={h} className={styles.timeSlot} />)}
                {unassigned.map(job => {
                  const col = getJobColumn(job);
                  const span = getJobWidth(job);
                  return (
                    <div
                      key={job.id}
                      className={`${styles.calCard} ${styles.calCardUnassigned}`}
                      style={{
                        left: `calc(${col} * (100% / ${HOURS.length}))`,
                        width: `calc(${span} * (100% / ${HOURS.length}) - 4px)`,
                      }}
                      draggable
                      onDragStart={() => handleDragStart(job.id)}
                      onDragEnd={handleDragEnd}
                      onClick={() => onJobClick(job)}
                    >
                      <div className={styles.calCardTime}>{fmtTime(job.scheduledAt)}</div>
                      <div className={styles.calCardTitle}>{job.title}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </div>

      <div className={styles.calHint}>
        <span>💡 Drag a job card onto a staff row to assign or reassign</span>
      </div>
    </div>
  );
}
