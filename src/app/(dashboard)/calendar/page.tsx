'use client';

import styles from './calendar.module.css';

export default function CalendarPage() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Generating a mock 5-week month grid
  const renderMonthGrid = () => {
    let cells = [];
    
    // Header
    for (let i = 0; i < 7; i++) {
      cells.push(<div key={`h-${i}`} className={styles.gridHeader}>{days[i]}</div>);
    }
    
    // Days
    let date = 1;
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 7; col++) {
        let isMuted = row === 0 && col < 2; // Mock prev month days
        let isToday = row === 2 && col === 3;
        let dayNum = isMuted ? 29 + col : date++;
        if (date > 31) { date = 1; isMuted = true; } // Mock next month days
        
        cells.push(
          <div key={`c-${row}-${col}`} className={styles.gridCell}>
            <div className={`${styles.dateNumber} ${isToday ? styles.today : ''} ${isMuted ? styles.muted : ''}`}>
              {dayNum}
            </div>
          </div>
        );
      }
    }
    return cells;
  };

  return (
    <div className={styles.layout}>
      
      <div className={styles.sidebar}>
        <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>+ Add New Event</button>
        
        <div className={styles.miniCalendar}>
          <div className={styles.monthHeader}>
            <button className="iconBtn">&lt;</button>
            <span>October 2024</span>
            <button className="iconBtn">&gt;</button>
          </div>
          <div className={styles.miniGrid}>
            {['S','M','T','W','T','F','S'].map((d, i) => <div key={i} className={styles.dayName}>{d}</div>)}
            <div className={`${styles.dayCell} ${styles.muted}`}>29</div>
            <div className={`${styles.dayCell} ${styles.muted}`}>30</div>
            {[...Array(31)].map((_, i) => (
              <div key={i} className={`${styles.dayCell} ${i === 15 ? styles.active : ''}`}>{i + 1}</div>
            ))}
            <div className={`${styles.dayCell} ${styles.muted}`}>1</div>
            <div className={`${styles.dayCell} ${styles.muted}`}>2</div>
          </div>
        </div>

        <div>
          <div className={styles.upcomingTitle}>Upcoming Today</div>
          <div className={styles.upcomingList}>
            <div style={{ padding: '16px 0', fontSize: 13, color: 'var(--text-muted)', textAlign: 'center' }}>No upcoming events today</div>
          </div>
        </div>
      </div>

      <div className={styles.mainCalendar}>
        <div className={styles.calendarHeader}>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>October 2024</h2>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <div className={styles.viewToggle}>
              <button className={styles.viewBtn}>Day</button>
              <button className={styles.viewBtn}>Week</button>
              <button className={`${styles.viewBtn} ${styles.active}`}>Month</button>
            </div>
            <button className="btn-secondary" style={{ width: 'auto' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
              Filters
            </button>
          </div>
        </div>
        
        <div className={styles.monthGrid}>
          {renderMonthGrid()}
        </div>
      </div>

    </div>
  );
}
