'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import styles from './dashboard.module.css';

export default function DashboardPage() {
  const { addToast } = useAppStore();
  const [revenueTimeframe, setRevenueTimeframe] = useState<'Monthly' | 'Weekly' | 'Daily'>('Monthly');

  const handleAction = (name: string) => {
    addToast(`${name} triggered`, 'success');
  };

  return (
    <div className={styles.dashboardContainer}>
      {/* Welcome & Action Bar */}
      <div className={styles.welcomeBar}>
        <div>
          <h1 className={styles.welcomeTitle}>Welcome back, Eleanor!</h1>
          <p className={styles.welcomeSubtitle}>
            Here&apos;s what&apos;s happening across your projects and revenue today.
          </p>
        </div>

        <div className={styles.actionGroup}>
          <button
            className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
            onClick={() => handleAction('New Project modal')}
          >
            <span className={styles.btnIcon}>＋</span> New Project
          </button>
          <button
            className={styles.actionBtn}
            onClick={() => handleAction('Create Task modal')}
          >
            <span className={styles.btnIcon}>☑</span> Create Task
          </button>
          <button
            className={styles.actionBtn}
            onClick={() => handleAction('Generate Report')}
          >
            <span className={styles.btnIcon}>📄</span> Generate Report
          </button>
          <button
            className={styles.actionBtn}
            onClick={() => handleAction('Setup Sync')}
          >
            <span className={styles.btnIcon}>🔄</span> Setup Sync
          </button>
        </div>
      </div>

      {/* TOP SECTION: Business KPI Grid (Left) + AI Insights (Right) */}
      <div className={styles.topGrid}>
        {/* Left: Business KPI Container */}
        <div className={styles.kpiContainer}>
          <div className={styles.kpiHeader}>
            <h2 className={styles.sectionTitle}>Business KPI</h2>
            <div className={styles.kpiFilter}>
              <span>All Insights</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>

          <div className={styles.kpiSubGrid}>
            {/* Total Revenue with Sparkline */}
            <div className={styles.kpiBox}>
              <div className={styles.kpiLabel}>Total Revenue</div>
              <div className={styles.kpiValueRow}>
                <span className={styles.kpiValue}>$128,450</span>
                <span className={styles.kpiBadgeGreen}>+12.5%</span>
              </div>
              <div className={styles.sparklineWrap}>
                <svg viewBox="0 0 160 45" className={styles.sparklineSvg}>
                  <defs>
                    <linearGradient id="revenueSparkGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,35 Q20,38 40,25 T80,28 T120,12 T160,18 L160,45 L0,45 Z"
                    fill="url(#revenueSparkGrad)"
                  />
                  <path
                    d="M0,35 Q20,38 40,25 T80,28 T120,12 T160,18"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
                <div className={styles.sparklineLabels}>
                  <span>Jan</span>
                  <span>Sep</span>
                  <span>Dec</span>
                </div>
              </div>
            </div>

            {/* Active Customers with Segmented Progress */}
            <div className={styles.kpiBox}>
              <div className={styles.kpiLabel}>Active Customers</div>
              <div className={styles.kpiValueRow}>
                <span className={styles.kpiValue}>1,230</span>
                <span className={styles.kpiBadgeGreen}>+5.2%</span>
              </div>
              <div className={styles.progressBarWrap}>
                <div className={styles.segmentBar}>
                  <div className={styles.segGreen} style={{ width: '45%' }} />
                  <div className={styles.segBlue} style={{ width: '30%' }} />
                  <div className={styles.segAmber} style={{ width: '15%' }} />
                  <div className={styles.segGray} style={{ width: '10%' }} />
                </div>
                <div className={styles.segLabels}>
                  <span>45% Enterprise</span>
                  <span>30% Growth</span>
                </div>
              </div>
            </div>

            {/* Open Tasks */}
            <div className={styles.kpiBox}>
              <div className={styles.kpiLabel}>Open Tasks</div>
              <div className={styles.kpiValueRow}>
                <span className={styles.kpiValue}>87</span>
                <span className={styles.kpiBadgeRed}>-3.1%</span>
              </div>
              <div className={styles.kpiMiniChart}>
                <div className={styles.miniBarGroup}>
                  <div className={styles.miniBar} style={{ height: '40%' }} />
                  <div className={styles.miniBar} style={{ height: '65%' }} />
                  <div className={styles.miniBar} style={{ height: '85%' }} />
                  <div className={styles.miniBar} style={{ height: '55%' }} />
                  <div className={`${styles.miniBar} ${styles.miniBarActive}`} style={{ height: '70%' }} />
                </div>
                <span className={styles.miniChartLabel}>5 overdue</span>
              </div>
            </div>

            {/* Team Velocity with Speed Gauge */}
            <div className={styles.kpiBox}>
              <div className={styles.kpiLabel}>Team Velocity</div>
              <div className={styles.kpiValueRow}>
                <span className={styles.kpiValue}>94%</span>
                <span className={styles.kpiBadgeGreen}>+8.1%</span>
              </div>
              <div className={styles.gaugeWrap}>
                <svg viewBox="0 0 100 55" className={styles.gaugeSvg}>
                  {/* Background Arc */}
                  <path
                    d="M 10 50 A 40 40 0 0 1 90 50"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  {/* Active Gradient Arc (94%) */}
                  <path
                    d="M 10 50 A 40 40 0 0 1 84 25"
                    fill="none"
                    stroke="url(#gaugeGrad)"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className={styles.gaugeStatus}>Optimal Pace</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: AI Insights Card */}
        <div className={styles.aiInsightsCard}>
          <div className={styles.aiHeader}>
            <div className={styles.aiTitle}>
              <span className={styles.aiSparkle}>✦</span> AI Insights
            </div>
            <button className={styles.aiMoreBtn} aria-label="Options">
              •••
            </button>
          </div>

          <div className={styles.aiPillList}>
            <div className={styles.aiPill}>
              <div className={styles.aiPillCheck}>✓</div>
              <div className={styles.aiPillText}>
                Consider targeted marketing in the APAC region to boost revenue by 10%.
              </div>
            </div>

            <div className={styles.aiPill}>
              <div className={styles.aiPillCheck}>✓</div>
              <div className={styles.aiPillText}>
                Optimize project workflows for Team Delta to reduce task completion time.
              </div>
            </div>

            <div className={styles.aiPill}>
              <div className={styles.aiPillCheck}>✓</div>
              <div className={styles.aiPillText}>
                Auto-schedule site surveys for qualified proposals to accelerate deal cycle.
              </div>
            </div>
          </div>

          <button
            className={styles.aiLearnBtn}
            onClick={() => addToast('Opening AI Action Center…', 'info')}
          >
            Learn more
          </button>
        </div>
      </div>

      {/* MIDDLE SECTION: Revenue Overview (Left) + Active Customers (Right) */}
      <div className={styles.midGrid}>
        {/* Revenue Overview Chart */}
        <div className={styles.cardBox}>
          <div className={styles.cardHeader}>
            <h2 className={styles.sectionTitle}>Revenue Overview</h2>
            <div className={styles.chartFilter}>
              <span>📈 {revenueTimeframe} revenue</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>

          <div className={styles.chartContainer}>
            {/* Y Axis Labels */}
            <div className={styles.yAxis}>
              <span>$1,200</span>
              <span>$1,000</span>
              <span>$750</span>
              <span>$500</span>
              <span>$250</span>
              <span>$0</span>
            </div>

            {/* SVG Spline Chart */}
            <div className={styles.chartArea}>
              <svg viewBox="0 0 700 240" className={styles.chartSvg} preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
                    <stop offset="60%" stopColor="#2563EB" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid lines */}
                <line x1="0" y1="20" x2="700" y2="20" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="0" y1="65" x2="700" y2="65" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="0" y1="110" x2="700" y2="110" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="0" y1="155" x2="700" y2="155" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="0" y1="200" x2="700" y2="200" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="0" y1="235" x2="700" y2="235" stroke="#E2E8F0" strokeWidth="1" />

                {/* Area Fill */}
                <path
                  d="M 20 190 C 70 175, 120 150, 170 135 C 220 150, 270 110, 320 100 C 370 125, 420 115, 470 65 C 520 85, 570 50, 620 40 L 620 235 L 20 235 Z"
                  fill="url(#chartAreaGrad)"
                />

                {/* Curve Line */}
                <path
                  d="M 20 190 C 70 175, 120 150, 170 135 C 220 150, 270 110, 320 100 C 370 125, 420 115, 470 65 C 520 85, 570 50, 620 40"
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />

                {/* Active Marker Dot */}
                <circle cx="320" cy="100" r="5.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2.5" />
              </svg>

              {/* Month X Labels */}
              <div className={styles.xAxis}>
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
                <span>Aug</span>
                <span>Sep</span>
                <span>Oct</span>
                <span>Nov</span>
                <span>Dec</span>
              </div>
            </div>
          </div>
        </div>

        {/* Active Customers List */}
        <div className={styles.cardBox}>
          <div className={styles.cardHeader}>
            <h2 className={styles.sectionTitle}>Active Customers</h2>
          </div>

          <div className={styles.custTable}>
            <div className={styles.custThead}>
              <span>Name</span>
              <span>Company</span>
              <span>Status</span>
            </div>

            <div className={styles.custTbody}>
              {[
                { name: 'Acme Corp', role: 'Acme Corp', company: 'Acme Corp', status: 'Active', statusType: 'active' },
                { name: 'Dim dr-Core', role: 'Acme Corp', company: 'Acme Corp', status: 'Trial', statusType: 'trial' },
                { name: 'Sales Dorp', role: 'Acme Corp', company: 'Acme Corp', status: 'Trial', statusType: 'trial' },
                { name: 'Brim Milhers', role: 'Acme Corp', company: 'Acme', status: 'Trial', statusType: 'trial' },
              ].map((cust, idx) => (
                <div key={idx} className={styles.custRow}>
                  <div className={styles.custUser}>
                    <div className={styles.custAvatar}>
                      {cust.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className={styles.custName}>{cust.name}</div>
                      <div className={styles.custSub}>{cust.role}</div>
                    </div>
                  </div>
                  <div className={styles.custCompany}>{cust.company}</div>
                  <div>
                    <span
                      className={
                        cust.statusType === 'active'
                          ? styles.statusBadgeActive
                          : styles.statusBadgeTrial
                      }
                    >
                      {cust.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: 3 Columns (Employee Status + Upcoming Meetings + Recent Activity) */}
      <div className={styles.bottomGrid}>
        {/* Column 1: Employee Status */}
        <div className={styles.cardBox}>
          <div className={styles.cardHeader}>
            <h2 className={styles.sectionTitle}>Employee Status</h2>
            <Link href="/settings" className={styles.headerLink}>
              More all
            </Link>
          </div>

          <div className={styles.empList}>
            {[
              { name: 'Jioanor Sander', sub: 'Online', status: 'Online', badge: 'green' },
              { name: 'Corty Greiw', sub: 'Online', status: 'Away', badge: 'red' },
              { name: 'Barona Blussara', sub: 'Online', status: 'In Meeting', badge: 'amber' },
              { name: 'Martiin Gamson', sub: 'Online', status: 'In Meeting', badge: 'amber' },
              { name: 'Jasin Lam', sub: 'Online', status: 'Online', badge: 'green' },
              { name: 'Enstan Wonrey', sub: 'Contractor', status: 'In Meeting', badge: 'amber' },
            ].map((emp, i) => (
              <div key={i} className={styles.empRow}>
                <div className={styles.empUser}>
                  <div className={styles.empAvatar}>{emp.name[0]}</div>
                  <div>
                    <div className={styles.empName}>{emp.name}</div>
                    <div className={styles.empSub}>{emp.sub}</div>
                  </div>
                </div>
                <span className={`${styles.empBadge} ${styles[`empBadge_${emp.badge}`]}`}>
                  <span className={styles.dot} /> {emp.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Upcoming Meetings */}
        <div className={styles.cardBox}>
          <div className={styles.cardHeader}>
            <h2 className={styles.sectionTitle}>Upcoming Meetings</h2>
            <button className={styles.moreIconBtn}>•••</button>
          </div>

          <div className={styles.meetingList}>
            {[
              { day: 'Mon 29', time: '7:00 AM', title: 'Upcoming calendar', sub: 'Schedule events' },
              { day: 'Mon 29', time: '4:00 PM', title: 'Upcoming Meetings', sub: 'Schedule event' },
              { day: 'Mon 29', time: '8:00 PM', title: 'Upcoming Meetings', sub: 'Schedule event' },
              { day: 'Tue 5', time: '4:30 PM', title: 'Upcoming Meetings', sub: 'Schedule event' },
            ].map((m, i) => (
              <div key={i} className={styles.meetingRow}>
                <div className={styles.meetingDate}>
                  <div className={styles.meetingDay}>{m.day}</div>
                  <div className={styles.meetingTime}>{m.time}</div>
                </div>
                <div className={styles.meetingContent}>
                  <div className={styles.meetingTitle}>{m.title}</div>
                  <div className={styles.meetingSub}>{m.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: Recent Activity */}
        <div className={styles.cardBox}>
          <div className={styles.cardHeader}>
            <h2 className={styles.sectionTitle}>Recent Activity</h2>
            <button className={styles.moreIconBtn}>•••</button>
          </div>

          <div className={styles.timelineList}>
            {[
              {
                title: 'Project Alpha completed by Team Gamma',
                time: 'Completed 1 day ago',
                isCheck: true,
              },
              {
                title: 'New customer signed up: Acme Corp',
                time: 'Completed 1 year ago',
                isCheck: false,
              },
              {
                title: 'New customer signed up: Team Gamma',
                time: 'Completed 1 month ago',
                isCheck: false,
              },
              {
                title: 'New customer signed up: Acme Corp',
                time: 'Completed 1 hour ago',
                isCheck: false,
              },
              {
                title: 'New customer signed up: Acme Alpha',
                time: 'Completed 2 hours ago',
                isCheck: false,
              },
            ].map((act, i) => (
              <div key={i} className={styles.timelineItem}>
                <div className={styles.timelineNode}>
                  {act.isCheck ? (
                    <div className={styles.nodeCheck}>✓</div>
                  ) : (
                    <div className={styles.nodeDot} />
                  )}
                  {i < 4 && <div className={styles.nodeLine} />}
                </div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineTitle}>{act.title}</div>
                  <div className={styles.timelineTime}>{act.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
