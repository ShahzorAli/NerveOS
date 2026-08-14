'use client';

import Link from 'next/link';
import s from '../shared.module.css';

const customers: any[] = [];

export default function CustomersPage() {
  return (
    <div>
      <div className={s.pageHeader}>
        <div>
          <h1 className={s.pageTitle}>Customers</h1>
          <p className={s.pageSubtitle}>0 total customers</p>
        </div>
        <button className="btn-primary" style={{ width: 'auto' }}>+ Add Customer</button>
      </div>

      <div className={s.controls}>
        <div className={s.controlsLeft}>
          <div className={s.searchBar}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-muted)', flexShrink: 0 }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" placeholder="Search customers..." className={s.searchInput} />
          </div>
          <button className={s.filterBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Advanced Filters
          </button>
        </div>
        <div className={s.controlsRight}>
          <select className="input-field" style={{ width: '160px' }} defaultValue="all">
            <option value="all">All Statuses</option>
            <option value="active">Quoted</option>
            <option value="trial">Contract Signed</option>
            <option value="lead">Lead</option>
            <option value="installed">Installed</option>
          </select>
          <select className="input-field" style={{ width: '160px' }} defaultValue="last">
            <option value="last">Last Contact</option>
            <option value="name">Name A–Z</option>
            <option value="value">Contract Value</option>
          </select>
        </div>
      </div>

      <div className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <th style={{ width: 36 }}><input type="checkbox" /></th>
              <th>Customer</th>
              <th>Email</th>
              <th>Phone</th>
              <th>System Size (kW)</th>
              <th>Status</th>
              <th>Assigned</th>
              <th>Last Contact</th>
              <th>Next Follow-up</th>
              <th style={{ width: 60 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id}>
                <td><input type="checkbox" /></td>
                <td>
                  <div className={s.cellWithAvatar}>
                    <div className={s.avatar}>{c.init}</div>
                    <div>
                      <Link href={`/customers/${c.id}`} style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 13.5, textDecoration: 'none' }} className="customerLink">{c.name}</Link>
                    </div>
                  </div>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{c.email}</td>
                <td>{c.phone}</td>
                <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{c.systemSize || '—'}</td>
                <td>
                  <span className={`${s.badge} ${s[c.status as keyof typeof s]}`}>{c.status}</span>
                </td>
                <td>
                  <div className={s.avatar} style={{ width: 28, height: 28, fontSize: 10 }}>{c.assigned}</div>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{c.lastContact}</td>
                <td style={{ color: c.nextFollowUp === '—' ? 'var(--text-muted)' : 'var(--text-primary)', fontWeight: c.nextFollowUp !== '—' ? 500 : 400 }}>{c.nextFollowUp}</td>
                <td>
                  <div style={{ display: 'flex', gap: 2 }}>
                    <button className={s.iconBtn} title="Edit">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button className={s.iconBtn} title="More">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={s.pagination}>
          <div>Showing 1–5 of 1,248 customers</div>
          <div className={s.pageControls}>
            <button className={s.pageBtn}>&lt;</button>
            <button className={`${s.pageBtn} ${s.active}`}>1</button>
            <button className={s.pageBtn}>2</button>
            <button className={s.pageBtn}>3</button>
            <button className={s.pageBtn}>...</button>
            <button className={s.pageBtn}>250</button>
            <button className={s.pageBtn}>&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}
