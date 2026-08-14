'use client';

import { useState } from 'react';
import s from '../shared.module.css';
import styles from './ai.module.css';

const convHistory = [
  { id: 1, title: 'Analyze Q3 Revenue Performance', time: '2h ago', pinned: true },
  { id: 2, title: 'Draft email to Sarah Chen re: renewal', time: '4h ago', pinned: true },
  { id: 3, title: 'Summarize Acme Corp trial status', time: '1d ago' },
  { id: 4, title: 'Generate weekly sales report', time: '2d ago' },
  { id: 5, title: 'Employee onboarding checklist', time: '3d ago' },
];

const messages = [
  {
    role: 'ai',
    text: "Good morning! I've analyzed your business activity overnight. Here are today's key insights:\n\n• 3 customers approaching renewal (30 days)\n• Sarah Chen has an open critical API ticket — no response in 18hrs\n• Revenue is trending +8.9% above projection this month\n\nWhat would you like to work on?",
    time: '8:02 AM',
  },
  {
    role: 'user',
    text: "Draft a follow-up email to Sarah Chen about her API ticket and schedule a 15-minute call.",
    time: '8:10 AM',
  },
  {
    role: 'ai',
    text: "Done! I've prepared both for you:",
    time: '8:10 AM',
    actions: [
      { label: 'Email Draft: RE: API Ticket #2291', sub: 'To: sarah@innovate.com · Ready to send', btnText: 'Review & Send' },
      { label: 'Calendar Event: Quick Check-In — Sarah', sub: 'Tomorrow 10:00 AM — 10:15 AM (Google Meet)', btnText: 'Schedule' },
    ],
  },
];

const quickCommands = [
  { label: 'Generate Report', icon: '📊', color: '#EEF2FF' },
  { label: 'Create Customer', icon: '👤', color: '#F0FDF4' },
  { label: 'Schedule Meeting', icon: '📅', color: '#FFF7ED' },
  { label: 'Assign Employee', icon: '👥', color: '#F5F3FF' },
  { label: 'Search Documents', icon: '🔍', color: '#ECFDF5' },
];

const suggestedQuestions = [
  "Which customers are at churn risk this week?",
  "Summarize this week's employee performance",
  "What's blocking our top 5 open deals?",
];

const insights = [
  { text: 'Revenue on track — $48.2K of $52K monthly target reached (93%)', type: 'positive' },
  { text: 'Sarah Chen (Innovate Solutions) has not responded to last 2 emails', type: 'warning' },
  { text: 'Task completion rate dropped 11% this week — 3 overdue tasks', type: 'alert' },
];

import { useToast } from '../../components/ToastProvider';

export default function AiAssistantPage() {
  const [input, setInput] = useState('');
  const [chatMessages, setChatMessages] = useState(messages);
  const { showToast } = useToast();

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg = {
      role: 'user',
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages([...chatMessages, newMsg]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className={styles.layout}>
      {/* Left: Conversation History */}
      <div className={styles.leftCol}>
        <div className={styles.convHeader}>
          <div className={s.panelTitle}>Conversations</div>
          <button className={s.iconBtn}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
        </div>
        <div className={styles.newChatBtn}>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Conversation
          </button>
        </div>

        <div className={styles.convSection}>
          <div className={styles.convSectionLabel}>📌 Pinned</div>
          {convHistory.filter(c => c.pinned).map(c => (
            <div key={c.id} className={`${styles.convItem} ${c.id === 1 ? styles.convActive : ''}`}>
              <div className={styles.convTitle}>{c.title}</div>
              <div className={styles.convTime}>{c.time}</div>
            </div>
          ))}
        </div>

        <div className={styles.convSection}>
          <div className={styles.convSectionLabel}>🕓 Recent</div>
          {convHistory.filter(c => !c.pinned).map(c => (
            <div key={c.id} className={styles.convItem}>
              <div className={styles.convTitle}>{c.title}</div>
              <div className={styles.convTime}>{c.time}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Center: Chat */}
      <div className={styles.centerCol}>
        {/* Header */}
        <div className={styles.chatHeader}>
          <div className={styles.aiIdent}>
            <div className={styles.aiIdentIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
            </div>
            <div>
              <div className={styles.aiName}>Nerve Copilot</div>
              <div className={styles.aiStatus}>
                <div className={styles.aiStatusDot}></div>
                Connected to your CRM, Calendar, Tasks
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className={styles.messages}>
          {chatMessages.map((msg, i) => (
            <div key={i} className={`${styles.msg} ${msg.role === 'user' ? styles.msgUser : ''}`}>
              {msg.role === 'ai' && (
                <div className={styles.msgIcon}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                </div>
              )}
              <div className={styles.msgBubble}>
                <div className={styles.msgText} style={{ whiteSpace: 'pre-line' }}>{msg.text}</div>
                {msg.actions && (
                  <div className={styles.msgActions}>
                    {msg.actions.map((a, j) => (
                      <div key={j} className={styles.actionCard}>
                        <div><div className={styles.actionLabel}>{a.label}</div><div className={styles.actionSub}>{a.sub}</div></div>
                        <button 
                          className="btn-secondary" 
                          style={{ width: 'auto', padding: '5px 12px', fontSize: 12 }}
                          onClick={() => showToast(`Executing action: ${a.btnText}...`, 'info')}
                        >
                          {a.btnText}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className={styles.msgTime}>{msg.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Suggested Questions */}
        <div className={styles.suggestions}>
          {suggestedQuestions.map((q, i) => (
            <button key={i} className={styles.suggestion} onClick={() => setInput(q)}>{q}</button>
          ))}
        </div>

        {/* Quick Commands */}
        <div className={styles.commands}>
          {quickCommands.map(cmd => (
            <button 
              key={cmd.label} 
              className={styles.cmd} 
              style={{ background: cmd.color }}
              onClick={() => showToast(`Triggered: ${cmd.label}`, 'success')}
            >
              <span>{cmd.icon}</span>
              <span>{cmd.label}</span>
            </button>
          ))}
        </div>

        {/* Input */}
        <div className={styles.inputArea}>
          <div className={styles.inputBox}>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Copilot about your customers, tasks, or business health..."
              className={styles.inputField}
            />
            <button className={styles.sendBtn} onClick={handleSend}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Right: Insights */}
      <div className={styles.rightCol}>

        {/* Today's AI Insights */}
        <div className={s.panel}>
          <div className={s.panelHeader}>
            <div className={s.panelTitle}>Today's AI Insights</div>
          </div>
          <div className={s.panelBody} style={{ paddingTop: 0 }}>
            {insights.map((ins, i) => (
              <div key={i} className={`${styles.insightRow} ${styles['insight_' + ins.type]}`}>
                <div className={styles.insightDot} style={{ background: ins.type === 'positive' ? 'var(--green)' : ins.type === 'warning' ? 'var(--yellow)' : 'var(--red)' }}></div>
                <div className={styles.insightText}>{ins.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Business Health */}
        <div className={s.panel}>
          <div className={s.panelHeader}><div className={s.panelTitle}>Business Health</div></div>
          <div className={s.panelBody}>
            {[
              { label: 'Revenue', score: 93, color: 'var(--green)' },
              { label: 'Customer Satisfaction', score: 82, color: 'var(--primary)' },
              { label: 'Task Velocity', score: 67, color: 'var(--yellow)' },
              { label: 'Team Productivity', score: 75, color: 'var(--primary)' },
            ].map(m => (
              <div key={m.label} className={styles.healthRow}>
                <div className={styles.healthLabel}>{m.label}</div>
                <div className={styles.healthBar}>
                  <div className={styles.healthFill} style={{ width: m.score + '%', background: m.color }}></div>
                </div>
                <div className={styles.healthScore} style={{ color: m.color }}>{m.score}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Actions */}
        <div className={s.panel}>
          <div className={s.panelHeader}><div className={s.panelTitle}>Recommended Actions</div></div>
          <div className={s.panelBody} style={{ paddingTop: 0 }}>
            {[
              'Follow up with Sarah Chen on ticket #2291',
              'Send renewal offer to Acme Corp (trial expires Nov 1)',
              'Review 3 overdue tasks in Engineering',
            ].map((a, i) => (
              <div key={i} className={styles.recAction}>
                <div className={styles.recDot}>{i + 1}</div>
                <div className={styles.recText}>{a}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
