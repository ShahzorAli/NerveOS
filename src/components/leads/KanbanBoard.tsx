'use client';

import { useState } from 'react';
import type { Lead } from '@/types';
import { LEAD_STAGES } from '@/constants';
import styles from './KanbanBoard.module.css';

interface KanbanBoardProps {
  leadsByStage: Record<string, Lead[]>;
  onMove: (leadId: string, newStage: Lead['stage']) => void;
  onCardClick: (lead: Lead) => void;
  onAddLead: () => void;
}

function ScorePill({ score }: { score: number }) {
  const cls = score >= 80 ? styles.scoreHigh : score >= 55 ? styles.scoreMid : styles.scoreLow;
  return <span className={`${styles.scorePill} ${cls}`}>{score}</span>;
}

function SourceTag({ source }: { source: string }) {
  const labels: Record<string, string> = {
    form: 'Web Form', referral: 'Referral', ad: 'Ad', call: 'Cold Call',
    'walk-in': 'Walk-in', whatsapp: 'WhatsApp', other: 'Other',
  };
  return <span className={styles.sourceTag}>{labels[source] ?? source}</span>;
}

function KanbanCard({
  lead,
  isDragging,
  onDragStart,
  onDragEnd,
  onClick,
}: {
  lead: Lead;
  isDragging: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
  onClick: () => void;
}) {
  const daysSinceContact = lead.lastContactedAt
    ? Math.floor((Date.now() - new Date(lead.lastContactedAt).getTime()) / 86400000)
    : null;

  const isCold = daysSinceContact !== null && daysSinceContact >= 3;

  return (
    <div
      className={`${styles.card} ${isDragging ? styles.cardDragging : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('leadId', lead.id);
        onDragStart();
      }}
      onDragEnd={onDragEnd}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      {isCold && <div className={styles.coldBadge}>❄ Cold</div>}

      <div className={styles.cardHeader}>
        <div className={styles.cardAvatar}>{lead.name.charAt(0)}</div>
        <div className={styles.cardNameArea}>
          <div className={styles.cardName}>{lead.name}</div>
          {lead.company && <div className={styles.cardCompany}>{lead.company}</div>}
        </div>
        <ScorePill score={lead.score} />
      </div>

      <div className={styles.cardValue}>
        ${(lead.value / 100).toLocaleString('en-US', { maximumFractionDigits: 0 })}
      </div>

      <div className={styles.cardFooter}>
        <SourceTag source={lead.source} />
        {lead.tags.slice(0, 1).map(t => (
          <span key={t} className={styles.tagPill}>{t}</span>
        ))}
        {daysSinceContact !== null && (
          <span className={`${styles.lastContact} ${isCold ? styles.lastContactCold : ''}`}>
            {daysSinceContact === 0 ? 'Today' : `${daysSinceContact}d ago`}
          </span>
        )}
      </div>
    </div>
  );
}

export function KanbanBoard({ leadsByStage, onMove, onCardClick, onAddLead }: KanbanBoardProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<string | null>(null);

  // Show all stages, including won and lost
  const allStages = LEAD_STAGES;

  return (
    <div className={styles.board}>
      {allStages.map(stage => {
        const cards = leadsByStage[stage.id] ?? [];
        const isOver = dragOverStage === stage.id;

        return (
          <div
            key={stage.id}
            className={`${styles.column} ${isOver ? styles.columnDragOver : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
              setDragOverStage(stage.id);
            }}
            onDragLeave={(e) => {
              // only clear if leaving the column entirely
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setDragOverStage(null);
              }
            }}
            onDrop={(e) => {
              e.preventDefault();
              const leadId = e.dataTransfer.getData('leadId');
              if (leadId) onMove(leadId, stage.id as Lead['stage']);
              setDraggingId(null);
              setDragOverStage(null);
            }}
          >
            {/* Column header */}
            <div className={styles.colHeader}>
              <div className={styles.colLeft}>
                <div className={styles.colDot} style={{ background: stage.color }} />
                <span className={styles.colName}>{stage.label}</span>
                <span className={styles.colCount}>{cards.length}</span>
              </div>
              <div className={styles.colValue}>
                ${(cards.reduce((s, l) => s + l.value, 0) / 100).toLocaleString('en-US', {
                  maximumFractionDigits: 0, notation: 'compact'
                })}
              </div>
            </div>

            {/* Drop area with cards */}
            <div className={styles.colCards}>
              {cards.map(lead => (
                <KanbanCard
                  key={lead.id}
                  lead={lead}
                  isDragging={draggingId === lead.id}
                  onDragStart={() => setDraggingId(lead.id)}
                  onDragEnd={() => { setDraggingId(null); setDragOverStage(null); }}
                  onClick={() => onCardClick(lead)}
                />
              ))}

              {/* Drop placeholder when dragging over empty column */}
              {isOver && draggingId && (
                <div className={styles.dropPlaceholder}>Drop here</div>
              )}

              {/* Empty column */}
              {cards.length === 0 && !isOver && (
                <div className={styles.emptyCol}>No leads</div>
              )}
            </div>

            {/* Add lead shortcut at bottom of each col */}
            {stage.id === 'new' && (
              <button className={styles.colAddBtn} onClick={onAddLead}>
                + Add Lead
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
