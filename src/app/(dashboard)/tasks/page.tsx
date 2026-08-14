'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './tasks.module.css';
import { useToast } from '../../components/ToastProvider';
import { useModal } from '../../components/ModalProvider';

const INITIAL_KANBAN_DATA: { [key: string]: any[] } = {
  todo: [
    { id: 'T-101', title: 'Update onboarding flow', type: 'Feature', priority: 'High', assignee: 'Evan', date: 'Nov 12' },
    { id: 'T-102', title: 'Fix mobile layout on Inbox', type: 'Bug', priority: 'High', assignee: 'Sarah', date: 'Nov 13' }
  ],
  inProgress: [
    { id: 'T-103', title: 'Connect Stripe API', type: 'Backend', priority: 'Medium', assignee: 'Mike', date: 'Nov 15' }
  ],
  review: [],
  done: [
    { id: 'T-100', title: 'Initial setup', type: 'Chore', priority: 'Low', assignee: 'Evan', date: 'Nov 1' }
  ]
};

export default function TasksPage() {
  const [board, setBoard] = useState(INITIAL_KANBAN_DATA);
  const { showToast } = useToast();
  const { openModal } = useModal();

  const moveTask = (e: React.MouseEvent, taskId: string, currentCol: string) => {
    e.preventDefault();
    const cols = ['todo', 'inProgress', 'review', 'done'];
    const currentIndex = cols.indexOf(currentCol);
    if (currentIndex === cols.length - 1) return; // Already done

    const nextCol = cols[currentIndex + 1];
    const task = board[currentCol].find(t => t.id === taskId);
    
    setBoard(prev => ({
      ...prev,
      [currentCol]: prev[currentCol].filter(t => t.id !== taskId),
      [nextCol]: [...prev[nextCol], task]
    }));
    showToast(`Task moved to ${nextCol === 'inProgress' ? 'In Progress' : nextCol === 'review' ? 'Review' : 'Done'}`);
  };

  const handleCreateTask = () => {
    openModal('Create New Task', (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Task Title</label>
          <input type="text" placeholder="Enter task name..." style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--border-light)' }} />
        </div>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Assignee</label>
          <select style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
            <option>Evan Yates</option>
            <option>Sarah Chen</option>
          </select>
        </div>
        <button className="btn-primary" onClick={() => showToast('Task Created!', 'success')} style={{ marginTop: '8px' }}>Create Task</button>
      </div>
    ));
  };

  const renderTask = (task: any, colName: string) => (
    <Link href="#" onClick={(e) => moveTask(e, task.id, colName)} className={styles.taskCard} key={task.id}>
      <div className={styles.taskTags}>
        <span className={`${styles.tag} ${styles[task.priority.toLowerCase()]}`}>{task.priority}</span>
        <span className={`${styles.tag} ${styles.feature}`}>{task.type}</span>
      </div>
      <div className={styles.taskTitle}>{task.title}</div>
      <div className={styles.taskFooter}>
        <div className={styles.taskDate}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          {task.date}
        </div>
        <div className={styles.taskAssignee}>{task.assignee}</div>
      </div>
      <div style={{ fontSize: '10px', color: 'var(--primary)', marginTop: '8px', textAlign: 'right' }}>Click to advance ➜</div>
    </Link>
  );

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Task Management</h1>
      </div>

      <div className={styles.controls}>
        <div className={styles.controlsLeft}>
          <div className="input-group" style={{ marginBottom: 0, width: '250px' }}>
            <input type="text" className="input-field" placeholder="Search tasks..." />
          </div>
          <div className={styles.viewToggle}>
            <button className={styles.viewBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
              List
            </button>
            <button className={`${styles.viewBtn} ${styles.active}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>
              Kanban
            </button>
          </div>
          <button className="btn-secondary" style={{ width: 'auto' }}>Filters</button>
        </div>
        <div className={styles.controlsRight}>
          <button className="btn-primary" style={{ width: 'auto' }} onClick={handleCreateTask}>+ Create Task</button>
        </div>
      </div>

      <div className={styles.kanbanBoard}>
        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#94a3b8' }}></div>
              To Do
            </div>
            <span className={styles.taskCount}>{board.todo.length}</span>
          </div>
          <div className={styles.taskList}>
            {board.todo.map(t => renderTask(t, 'todo'))}
          </div>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#3b82f6' }}></div>
              In Progress
            </div>
            <span className={styles.taskCount}>{board.inProgress.length}</span>
          </div>
          <div className={styles.taskList}>
            {board.inProgress.map(t => renderTask(t, 'inProgress'))}
          </div>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }}></div>
              In Review
            </div>
            <span className={styles.taskCount}>{board.review.length}</span>
          </div>
          <div className={styles.taskList}>
            {board.review.map(t => renderTask(t, 'review'))}
          </div>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
              Done
            </div>
            <span className={styles.taskCount}>{board.done.length}</span>
          </div>
          <div className={styles.taskList}>
            {board.done.map(t => renderTask(t, 'done'))}
          </div>
        </div>
      </div>
    </div>
  );
}
