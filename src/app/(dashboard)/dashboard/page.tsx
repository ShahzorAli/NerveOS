'use client';

import Link from 'next/link';
import styles from './dashboard.module.css';

const employees = [
  { img: '/assets/avatar_1_1786047823658.png', name: 'Shawn Stone', role: 'Lead Installer', status: 'On-site' },
  { img: '/assets/avatar_2_1786047832137.png', name: 'Randy Delgado', role: 'Electrician', status: 'Available' },
  { img: '/assets/avatar_3_1786047841093.png', name: 'Emily Tyler', role: 'Energy Consultant', status: 'In Meeting' },
  { img: '/assets/avatar_1_1786047823658.png', name: 'Louis Castro', role: 'Project Manager', status: 'Office' },
  { img: '/assets/avatar_2_1786047832137.png', name: 'Blake Silva', role: 'Solar Tech', status: 'On-site' },
  { img: '/assets/avatar_3_1786047841093.png', name: 'Joel Phillips', role: 'Energy Consultant', status: 'Available' },
  { img: '/assets/avatar_1_1786047823658.png', name: 'Wayne Marsh', role: 'Electrician', status: 'On-site' },
  { img: '/assets/avatar_2_1786047832137.png', name: 'Oscar Holloway', role: 'Lead Installer', status: 'Available' },
];

const projects = [
  {
    id: 'INS-3001285',
    name: 'Residential 10kW System',
    created: 'Created Sep 12, 2024',
    priority: 'High',
    priorityColor: '#F59E0B',
    tasks: 12,
    activeTasks: 3,
    members: ['/assets/avatar_1_1786047823658.png', '/assets/avatar_2_1786047832137.png', '/assets/avatar_3_1786047841093.png']
  },
  {
    id: 'INS-3001221',
    name: 'Commercial Solar 50kW',
    created: 'Created Sep 10, 2024',
    priority: 'Medium',
    priorityColor: '#F59E0B',
    tasks: 45,
    activeTasks: 18,
    members: ['/assets/avatar_3_1786047841093.png', '/assets/avatar_1_1786047823658.png', '/assets/avatar_2_1786047832137.png']
  },
  {
    id: 'INS-3001200',
    name: 'Battery Backup Retrofit',
    created: 'Created May 28, 2024',
    priority: 'Low',
    priorityColor: '#22C55E',
    tasks: 8,
    activeTasks: 2,
    members: ['/assets/avatar_2_1786047832137.png', '/assets/avatar_3_1786047841093.png', '/assets/avatar_1_1786047823658.png']
  }
];

const events = [
  { day: 'Nov 16', time: 'Today | 8:00 AM', name: 'Site Survey - Smith Residence', color: '#3D5AFE', duration: '2h', dir: 'up' },
  { day: 'Nov 16', time: 'Today | 1:00 PM', name: 'City Permit Inspection', color: '#22C55E', duration: '1h', dir: 'up' },
  { day: 'Nov 17', time: 'Tomorrow | 9:00 AM', name: 'Panel Delivery - Commercial Site', color: '#22C55E', duration: '4h', dir: 'down' },
];

const activities = [
  { img: '/assets/avatar_1_1786047823658.png', name: 'Oscar Holloway', role: 'Lead Installer', text: 'Completed wiring for the inverter at Site A', time: '3 hours ago', icon: 'status' },
  { img: '/assets/avatar_2_1786047832137.png', name: 'Emily Tyler', role: 'Energy Consultant', text: 'Attached the updated roof design plan', time: '5 hours ago', icon: 'file' },
  { img: '/assets/avatar_3_1786047841093.png', name: 'Emily Tyler', role: 'Energy Consultant', text: 'Signed contract received for Residential 10kW System', time: '1 day ago', icon: 'status' },
];

export default function DashboardPage() {
  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>Welcome back, Evan!</div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
        </div>
        <div className={styles.actions}>
          <div className={styles.dateBadge}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Nov 16, 2020 — Dec 16, 2020
          </div>
        </div>
      </div>

      {/* Main Grid Layout matching Figma */}
      <div className={styles.mainGrid}>
        
        {/* Left Column */}
        <div className={styles.column}>
          
          {/* Workload */}
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>Installation Crews</div>
              <span className={styles.panelLink}>View all &gt;</span>
            </div>
            <div className={styles.panelBody}>
              <div className={styles.employeeGrid}>
                {employees.map((emp, i) => (
                  <div key={i} className={styles.employeeCard}>
                    <img src={emp.img} alt={emp.name} className={styles.employeeAvatar} />
                    <div className={styles.employeeName}>{emp.name}</div>
                    <div className={styles.employeeRole}>{emp.role}</div>
                    <div className={styles.employeeStatusTag}>{emp.status}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Projects */}
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>Active Installations</div>
              <span className={styles.panelLink}>View all &gt;</span>
            </div>
            <div className={styles.panelBody} style={{ padding: 0 }}>
              <div className={styles.projectList}>
                {projects.map((proj, idx) => (
                  <div key={idx} className={styles.projectItem}>
                    <div className={styles.projectInfo}>
                      <div className={styles.projMetaId}>{proj.id}</div>
                      <div className={styles.projName}>{proj.name}</div>
                      <div className={styles.projCreated}>{proj.created}</div>
                      <span className={styles.projPriority} style={{ color: proj.priorityColor }}>
                        <span className={styles.priorityDot} style={{ background: proj.priorityColor }}></span>
                        {proj.priority}
                      </span>
                    </div>

                    <div className={styles.projectData}>
                      <div className={styles.dataCol}>
                        <div className={styles.dataLabel}>All tasks</div>
                        <div className={styles.dataValue}>{proj.tasks}</div>
                      </div>
                      <div className={styles.dataCol}>
                        <div className={styles.dataLabel}>Active tasks</div>
                        <div className={styles.dataValue}>{proj.activeTasks}</div>
                      </div>
                      <div className={styles.dataCol}>
                        <div className={styles.dataLabel}>Assignees</div>
                        <div className={styles.membersRow}>
                          {proj.members.map((m, mIdx) => (
                            <img key={mIdx} src={m} alt="Member" className={styles.memberAvatar} style={{ zIndex: 3 - mIdx }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column */}
        <div className={styles.column}>
          
          {/* Nearest Events */}
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>Nearest Events</div>
              <span className={styles.panelLink}>View all &gt;</span>
            </div>
            <div className={styles.panelBody} style={{ paddingTop: 0, paddingBottom: 0 }}>
              <div className={styles.eventsList}>
                {events.map((event, i) => (
                  <div key={i} className={styles.eventRow}>
                    <div className={styles.eventLeft}>
                      <div className={styles.eventArrow} style={{ background: event.color }}>
                        {event.dir === 'up' ? (
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="18 15 12 9 6 15"/></svg>
                        ) : (
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="6 9 12 15 18 9"/></svg>
                        )}
                      </div>
                      <div>
                        <div className={styles.eventName}>{event.name}</div>
                        <div className={styles.eventTime}>{event.time}</div>
                      </div>
                    </div>
                    <div className={styles.eventDurationBadge}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      {event.duration}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Activity Stream */}
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>Activity Stream</div>
            </div>
            <div className={styles.panelBody} style={{ paddingTop: 0 }}>
              <div className={styles.activityList}>
                {activities.map((act, i) => (
                  <div key={i} className={styles.activityItem}>
                    <img src={act.img} alt={act.name} className={styles.activityAvatar} />
                    <div className={styles.activityContent}>
                      <div className={styles.activityUserHeader}>
                        <span className={styles.activityUserName}>{act.name}</span>
                        <span className={styles.activityUserRole}>{act.role}</span>
                      </div>
                      <div className={styles.activityTextRow}>
                        <div className={styles.activityIconWrapper}>
                          {act.icon === 'status' ? (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                          ) : (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                          )}
                        </div>
                        <div className={styles.activityText}>{act.text}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.viewMoreWrapper}>
                <span className={styles.viewMoreLink}>View more ▾</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
