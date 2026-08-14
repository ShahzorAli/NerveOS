'use client';

import { useState } from 'react';
import styles from './builder.module.css';
import { useToast } from '../../../components/ToastProvider';

const componentPanels = [
  {
    title: 'Triggers',
    icon: '⚡',
    items: ['New Customer', 'New Lead', 'Form Submitted', 'Ticket Opened', 'Invoice Overdue', 'Meeting Scheduled'],
  },
  {
    title: 'Conditions',
    icon: '🔀',
    items: ['If/Else Branch', 'Filter', 'Wait Delay', 'Time Window', 'Data Check'],
  },
  {
    title: 'Actions',
    icon: '▶',
    items: ['Send Email', 'Create Task', 'Assign Employee', 'Update Record', 'Send SMS', 'Create Invoice'],
  },
  {
    title: 'Integrations',
    icon: '🔗',
    items: ['Slack Message', 'Google Calendar', 'Stripe Charge', 'Zapier Hook', 'HubSpot Sync'],
  },
];

const nodes = [
  { id: 'trigger', type: 'trigger', label: 'Trigger', sub: 'New Customer Created', color: '#3D5AFE', bg: '#EEF2FF', border: '#c7d2fe' },
  { id: 'condition', type: 'condition', label: 'Condition', sub: 'If Enterprise Plan', color: '#8B5CF6', bg: '#F5F3FF', border: '#ddd6fe' },
  { id: 'ai', type: 'ai', label: 'AI Decision', sub: 'Score & Prioritize Lead', color: '#3D5AFE', bg: '#EEF2FF', border: '#c7d2fe' },
  { id: 'action', type: 'action', label: 'Action', sub: 'Send Welcome Email', color: '#22C55E', bg: '#F0FDF4', border: '#bbf7d0' },
  { id: 'notify', type: 'notify', label: 'Notification', sub: 'Slack: Notify Sales Team', color: '#F59E0B', bg: '#FFFBEB', border: '#fde68a' },
];

const rightPanelTabs = ['Properties', 'Settings', 'Variables', 'History'];

export default function WorkflowBuilderPage() {
  const [activeTab, setActiveTab] = useState('Properties');
  const [selectedNode, setSelectedNode] = useState(nodes[0]);
  const [openPanels, setOpenPanels] = useState<string[]>(['Triggers']);
  const { showToast } = useToast();

  const togglePanel = (title: string) => {
    setOpenPanels(prev => prev.includes(title) ? prev.filter(p => p !== title) : [...prev, title]);
  };

  const handleTestRun = () => {
    showToast('Initializing Test Run...', 'info');
    setTimeout(() => {
      showToast('Workflow executed successfully!', 'success');
    }, 1500);
  };

  return (
    <div className={styles.builderLayout}>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <div className={styles.topLeft}>
          <input className={styles.wfNameInput} defaultValue="Customer Onboarding Flow" />
          <span className={styles.wfStatus}>
            <div className={styles.statusDot}></div>
            Active
          </span>
        </div>
        <div className={styles.topRight}>
          <button className="btn-secondary" style={{ width: 'auto' }} onClick={handleTestRun}>Test Run</button>
          <button className="btn-secondary" style={{ width: 'auto' }} onClick={() => showToast('Changes saved successfully', 'success')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Save
          </button>
          <button className="btn-primary" style={{ width: 'auto' }} onClick={() => showToast('Workflow running...', 'info')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Run
          </button>
        </div>
      </div>

      <div className={styles.builderBody}>
        {/* Left Panel */}
        <div className={styles.leftPanel}>
          <div className={styles.panelTitle}>Components</div>
          {componentPanels.map(panel => (
            <div key={panel.title} className={styles.compSection}>
              <button className={styles.compSectionHeader} onClick={() => togglePanel(panel.title)}>
                <span>{panel.icon} {panel.title}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: openPanels.includes(panel.title) ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              {openPanels.includes(panel.title) && (
                <div className={styles.compItems}>
                  {panel.items.map(item => (
                    <div key={item} className={styles.compItem} draggable>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg>
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Canvas */}
        <div className={styles.canvas}>
          <div className={styles.canvasInner}>
            {nodes.map((node, i) => (
              <div key={node.id}>
                <div
                  className={`${styles.node} ${selectedNode.id === node.id ? styles.nodeSelected : ''}`}
                  style={{ borderColor: node.border, boxShadow: selectedNode.id === node.id ? `0 0 0 2px ${node.color}` : undefined }}
                  onClick={() => setSelectedNode(node)}
                >
                  <div className={styles.nodeHeader} style={{ background: node.bg, borderBottomColor: node.border }}>
                    <div className={styles.nodeIcon} style={{ background: node.color }}>
                      {node.type === 'trigger' && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>}
                      {node.type === 'condition' && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
                      {node.type === 'ai' && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>}
                      {node.type === 'action' && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>}
                      {node.type === 'notify' && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>}
                    </div>
                    <div>
                      <div className={styles.nodeType} style={{ color: node.color }}>{node.label}</div>
                    </div>
                  </div>
                  <div className={styles.nodeBody}>
                    <div className={styles.nodeLabel}>{node.sub}</div>
                  </div>
                  <div className={styles.nodePort} style={{ background: node.color }}></div>
                </div>
                {i < nodes.length - 1 && (
                  <div className={styles.connector}>
                    <div className={styles.connLine}></div>
                    <div className={styles.connArrow}>▼</div>
                  </div>
                )}
              </div>
            ))}

            {/* Add node button */}
            <button className={styles.addNodeBtn} onClick={() => showToast('New step added', 'success')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add Step
            </button>
          </div>

          {/* Canvas controls */}
          <div className={styles.canvasControls}>
            <button className={styles.canvasBtn}>−</button>
            <div className={styles.zoomLevel}>100%</div>
            <button className={styles.canvasBtn}>+</button>
            <button className={styles.canvasBtn}>⊡</button>
          </div>
        </div>

        {/* Right Panel */}
        <div className={styles.rightPanel}>
          <div className={styles.rightTabs}>
            {rightPanelTabs.map(tab => (
              <button key={tab} className={`${styles.rightTab} ${activeTab === tab ? styles.rightTabActive : ''}`} onClick={() => setActiveTab(tab)}>{tab}</button>
            ))}
          </div>

          {activeTab === 'Properties' && selectedNode && (
            <div className={styles.propsBody}>
              <div className={styles.propSection}>
                <div className={styles.propSectionTitle}>Selected Node</div>
                <div className={styles.propNodeBadge} style={{ background: selectedNode.bg, color: selectedNode.color, borderColor: selectedNode.border }}>
                  {selectedNode.label}
                </div>
              </div>
              <div className={styles.propSection}>
                <div className={styles.propSectionTitle}>Label</div>
                <input className="input-field" defaultValue={selectedNode.sub} style={{ fontSize: 13 }} />
              </div>
              <div className={styles.propSection}>
                <div className={styles.propSectionTitle}>Configuration</div>
                {selectedNode.type === 'trigger' && (
                  <>
                    <label className="input-label">Trigger Event</label>
                    <select className="input-field" defaultValue="new_customer" style={{ fontSize: 13, marginBottom: 12 }}>
                      <option value="new_customer">New Customer Created</option>
                      <option value="new_lead">New Lead Submitted</option>
                    </select>
                  </>
                )}
                {selectedNode.type === 'action' && (
                  <>
                    <label className="input-label">Email Template</label>
                    <select className="input-field" defaultValue="welcome" style={{ fontSize: 13, marginBottom: 12 }}>
                      <option value="welcome">Welcome Email</option>
                      <option value="onboarding">Onboarding Series</option>
                    </select>
                    <label className="input-label">Send Delay</label>
                    <input className="input-field" defaultValue="Immediately" style={{ fontSize: 13 }} />
                  </>
                )}
              </div>
              <div className={styles.propSection}>
                <div className={styles.propSectionTitle}>On Error</div>
                <select className="input-field" defaultValue="notify" style={{ fontSize: 13 }}>
                  <option value="notify">Notify Admin</option>
                  <option value="skip">Skip & Continue</option>
                  <option value="stop">Stop Workflow</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'Settings' && (
            <div className={styles.propsBody}>
              {[
                { label: 'Enable Logging', on: true },
                { label: 'Retry on Failure', on: true },
                { label: 'Run Concurrently', on: false },
                { label: 'Alert on Error', on: true },
              ].map(s => (
                <div key={s.label} className={styles.settingRow}>
                  <div style={{ fontSize: 13.5, color: 'var(--text-primary)', fontWeight: 500 }}>{s.label}</div>
                  <div style={{ width: 38, height: 22, borderRadius: 11, background: s.on ? 'var(--primary)' : 'var(--border-light)', cursor: 'pointer', position: 'relative' }}>
                    <div style={{ width: 18, height: 18, background: 'white', borderRadius: '50%', position: 'absolute', top: 2, left: s.on ? 18 : 2, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }}></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Variables' && (
            <div className={styles.propsBody}>
              {[
                { name: '{{customer.name}}', desc: 'Customer full name' },
                { name: '{{customer.email}}', desc: 'Customer email address' },
                { name: '{{customer.plan}}', desc: 'Current subscription plan' },
                { name: '{{workflow.run_id}}', desc: 'Unique run identifier' },
              ].map(v => (
                <div key={v.name} className={styles.varRow}>
                  <div style={{ fontSize: 12, fontFamily: 'monospace', color: 'var(--primary)', fontWeight: 600 }}>{v.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{v.desc}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'History' && (
            <div className={styles.propsBody}>
              {[
                { run: '#1482', status: 'success', time: '5 min ago' },
                { run: '#1481', status: 'success', time: '1 hr ago' },
                { run: '#1480', status: 'failed', time: '3 hrs ago' },
                { run: '#1479', status: 'success', time: '6 hrs ago' },
              ].map(r => (
                <div key={r.run} className={styles.histRow}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>Run {r.run}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.time}</div>
                  <span className={`${styles.histBadge} ${r.status === 'success' ? styles.histSuccess : styles.histFailed}`}>{r.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
