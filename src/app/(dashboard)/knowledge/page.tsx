'use client';

import s from '../shared.module.css';
import styles from './knowledge.module.css';

const categories = [
  { name: 'All Documents', count: 142, icon: '📁', active: true },
  { name: 'Product Guides', count: 34, icon: '📘' },
  { name: 'HR Policies', count: 18, icon: '👥' },
  { name: 'Sales Playbooks', count: 23, icon: '📈' },
  { name: 'Technical Docs', count: 41, icon: '⚙️' },
  { name: 'Legal & Compliance', count: 12, icon: '⚖️' },
  { name: 'Onboarding', count: 14, icon: '🚀' },
];

const docs = [
  { id: 1, name: 'Employee Handbook 2024.pdf', category: 'HR Policies', size: '2.4 MB', indexed: true, uploadedBy: 'DK', date: 'Oct 25, 2024' },
  { id: 2, name: 'Q3 Sales Playbook.docx', category: 'Sales Playbooks', size: '1.1 MB', indexed: true, uploadedBy: 'SC', date: 'Oct 23, 2024' },
  { id: 3, name: 'NerveOS API Documentation v2.pdf', category: 'Technical Docs', size: '5.8 MB', indexed: false, uploadedBy: 'EP', date: 'Oct 22, 2024' },
  { id: 4, name: 'Product Roadmap H2 2024.pptx', category: 'Product Guides', size: '3.2 MB', indexed: true, uploadedBy: 'JB', date: 'Oct 20, 2024' },
  { id: 5, name: 'GDPR Compliance Framework.pdf', category: 'Legal & Compliance', size: '0.9 MB', indexed: true, uploadedBy: 'DK', date: 'Oct 18, 2024' },
];

const recentUploads = [
  { name: 'Employee Handbook 2024.pdf', by: 'David Kim', time: '2 hours ago' },
  { name: 'Q3 Sales Playbook.docx', by: 'Sarah Chen', time: '1 day ago' },
  { name: 'Product Roadmap H2.pptx', by: 'Jerome Bell', time: '2 days ago' },
];

function DocIcon({ type }: { type: string }) {
  const colors: Record<string, { bg: string, text: string }> = {
    pdf: { bg: '#fee2e2', text: '#dc2626' },
    docx: { bg: '#dbeafe', text: '#1d4ed8' },
    pptx: { bg: '#ffedd5', text: '#c2410c' },
    xlsx: { bg: '#dcfce7', text: '#15803d' },
  };
  const c = colors[type] || { bg: '#f1f5f9', text: '#475569' };
  return (
    <div style={{ width: 36, height: 36, borderRadius: 6, background: c.bg, color: c.text, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, flexShrink: 0 }}>
      {type.toUpperCase()}
    </div>
  );
}

export default function KnowledgePage() {
  return (
    <div className={styles.layout}>
      {/* Left Sidebar: Categories */}
      <div className={styles.catSidebar}>
        <div className={styles.catHeader}>
          <div className={s.panelTitle}>Categories</div>
          <button className={s.iconBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
        <div className={styles.catList}>
          {categories.map(cat => (
            <div key={cat.name} className={`${styles.catItem} ${cat.active ? styles.catActive : ''}`}>
              <span>{cat.icon}</span>
              <span className={styles.catName}>{cat.name}</span>
              <span className={styles.catCount}>{cat.count}</span>
            </div>
          ))}
        </div>

        {/* Recent Uploads */}
        <div className={styles.recentSection}>
          <div className={styles.recentTitle}>Recent Uploads</div>
          <div className={styles.recentList}>
            {recentUploads.map(u => (
              <div key={u.name} className={styles.recentItem}>
                <div className={styles.recentName}>{u.name}</div>
                <div className={styles.recentMeta}>By {u.by} · {u.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.mainArea}>
        <div className={s.pageHeader}>
          <div>
            <h1 className={s.pageTitle}>Knowledge Base</h1>
            <p className={s.pageSubtitle}>142 documents · AI indexed</p>
          </div>
          <div className={s.controlsRight}>
            <button className={s.filterBtn}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
              Filters
            </button>
            <button className="btn-primary" style={{ width: 'auto' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              Upload Document
            </button>
          </div>
        </div>

        <div className={s.controls}>
          <div className={s.controlsLeft}>
            <div className={s.searchBar}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-muted)', flexShrink: 0 }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search documents..." className={s.searchInput} />
            </div>
          </div>
          <div className={s.controlsRight}>
            <select className="input-field" style={{ width: '150px' }} defaultValue="all">
              <option value="all">All Types</option>
              <option value="pdf">PDF</option>
              <option value="docx">Word</option>
            </select>
          </div>
        </div>

        {/* AI Indexing Status */}
        <div className={styles.indexingBanner}>
          <div className={styles.indexingLeft}>
            <div className={styles.indexingPulse}></div>
            <div>
              <div className={styles.indexingTitle}>AI Indexing Active</div>
              <div className={styles.indexingDesc}>NerveOS has indexed 138 of 142 documents. 4 documents pending processing.</div>
            </div>
          </div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--primary)' }}>97% Complete</div>
        </div>

        {/* Document Table */}
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th style={{ width: 40 }}><input type="checkbox" /></th>
                <th>Document</th>
                <th>Category</th>
                <th>Size</th>
                <th>AI Status</th>
                <th>Uploaded By</th>
                <th>Date</th>
                <th style={{ width: 60 }}></th>
              </tr>
            </thead>
            <tbody>
              {docs.map(doc => {
                const ext = doc.name.split('.').pop()!;
                return (
                  <tr key={doc.id}>
                    <td><input type="checkbox" /></td>
                    <td>
                      <div className={s.cellWithAvatar}>
                        <DocIcon type={ext} />
                        <div>
                          <div className={s.cellName}>{doc.name}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '2px 8px', borderRadius: 12, fontSize: 11.5, fontWeight: 600 }}>{doc.category}</span>
                    </td>
                    <td>{doc.size}</td>
                    <td>
                      {doc.indexed
                        ? <span className={`${s.badge} ${s.active}`}>✓ Indexed</span>
                        : <span className={`${s.badge} ${s.pending}`}>⟳ Processing</span>
                      }
                    </td>
                    <td>
                      <div className={s.avatar} style={{ width: 28, height: 28, fontSize: 10 }}>{doc.uploadedBy}</div>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>{doc.date}</td>
                    <td>
                      <button className={s.iconBtn}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className={s.pagination}>
            <div>Showing 1–5 of 142 documents</div>
            <div className={s.pageControls}>
              <button className={s.pageBtn}>&lt;</button>
              <button className={`${s.pageBtn} ${s.active}`}>1</button>
              <button className={s.pageBtn}>2</button>
              <button className={s.pageBtn}>3</button>
              <button className={s.pageBtn}>&gt;</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
