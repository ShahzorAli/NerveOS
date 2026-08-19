'use client';

import { useState } from 'react';
import type { InventoryItem, SerializedAsset, StockMovement } from '@/types';
import {
  SERIAL_STATUS_CONFIG, WARRANTY_STATUS, LOCATIONS,
} from '@/hooks/useInventory';
import styles from './ItemDetailPanel.module.css';

interface ItemDetailPanelProps {
  // Pass exactly one of item (bulk detail) or serial (serialized detail)
  item?: InventoryItem;
  serial?: SerializedAsset;
  movements: StockMovement[];
  allSerials: SerializedAsset[]; // all serials for this item (used in bulk view)
  onClose: () => void;
  onAdjustQty: (itemId: string, delta: number, reason: string) => void;
  onMarkFaulty: (serialId: string, notes: string) => void;
  onTransfer: (item: InventoryItem) => void;
  onReceive: (item: InventoryItem) => void;
}

function fmtDate(iso?: string) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  });
}

function formatCurrency(cents: number) {
  return '$' + (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const MOVEMENT_ICONS: Record<string, string> = {
  receive:  '📥',
  transfer: '🔄',
  reserve:  '🔒',
  install:  '🔧',
  adjust:   '✏️',
  return:   '↩️',
};

export function ItemDetailPanel({
  item, serial, movements, allSerials,
  onClose, onAdjustQty, onMarkFaulty, onTransfer, onReceive,
}: ItemDetailPanelProps) {
  const [tab, setTab] = useState<'overview' | 'history' | 'serials'>('overview');
  const [adjDelta, setAdjDelta] = useState('');
  const [adjReason, setAdjReason] = useState('');
  const [showAdjust, setShowAdjust] = useState(false);
  const [faultyNotes, setFaultyNotes] = useState('');
  const [showFaulty, setShowFaulty] = useState(false);

  const warrantyCfg = serial ? WARRANTY_STATUS(serial.warrantyExpiry) : null;
  const statusCfg   = serial ? SERIAL_STATUS_CONFIG[serial.status] : null;
  const isSerial    = !!serial;

  function handleAdjust() {
    if (!item) return;
    const delta = parseInt(adjDelta);
    if (!delta || !adjReason.trim()) return;
    onAdjustQty(item.id, delta, adjReason.trim());
    setAdjDelta('');
    setAdjReason('');
    setShowAdjust(false);
  }

  function handleMarkFaulty() {
    if (!serial || !faultyNotes.trim()) return;
    onMarkFaulty(serial.id, faultyNotes.trim());
    setShowFaulty(false);
  }

  const title    = isSerial ? serial!.serialNumber : item!.name;
  const subtitle = isSerial ? `${serial!.itemName} · ${serial!.itemCategory}` : `${item!.sku} · ${item!.category}`;

  return (
    <div className={styles.overlay} onClick={onClose} aria-label="Item detail panel">
      <div className={styles.panel} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerTop}>
            <div className={styles.headerIcon}>{isSerial ? '🔖' : '📦'}</div>
            <div className={styles.headerText}>
              <div className={styles.title}>{title}</div>
              <div className={styles.subtitle}>{subtitle}</div>
            </div>
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
          </div>

          {/* Status badges */}
          <div className={styles.badges}>
            {isSerial && statusCfg && (
              <span className={`badge ${statusCfg.cls}`}>{statusCfg.label}</span>
            )}
            {isSerial && warrantyCfg && (
              <span className={`badge ${warrantyCfg.cls}`}>
                {serial!.warrantyExpiry ? `Warranty: ${warrantyCfg.label}` : 'No Warranty'}
              </span>
            )}
            {!isSerial && item && (
              <>
                <span className={`badge ${item.status === 'in_stock' ? 'badge-green' : item.status === 'low_stock' ? 'badge-amber' : 'badge-red'}`}>
                  {item.status === 'in_stock' ? 'In Stock' : item.status === 'low_stock' ? 'Low Stock' : 'Out of Stock'}
                </span>
                {item.serialTracked && <span className="badge badge-purple">Serialized</span>}
              </>
            )}
          </div>

          {/* Tabs */}
          <div className={styles.tabs}>
            {(['overview', 'history', ...(item?.serialTracked ? ['serials'] : [])] as const).map(t => (
              <button
                key={t}
                className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}
                onClick={() => setTab(t as typeof tab)}
                id={`detail-tab-${t}`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className={styles.body}>
          {/* ---- OVERVIEW TAB ---- */}
          {tab === 'overview' && (
            <div>
              {/* Bulk item overview */}
              {!isSerial && item && (
                <>
                  <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                      <div className={styles.statLabel}>On Hand</div>
                      <div className={styles.statValue} style={{
                        color: item.status === 'out_of_stock' ? 'var(--red)'
                          : item.status === 'low_stock' ? 'var(--amber)'
                          : 'var(--text-primary)',
                      }}>
                        {item.stockQuantity}
                        <span className={styles.statUnit}>{item.unitOfMeasure}</span>
                      </div>
                    </div>
                    <div className={styles.statCard}>
                      <div className={styles.statLabel}>Reserved</div>
                      <div className={styles.statValue} style={{ color: 'var(--blue)' }}>{item.reservedQuantity}</div>
                    </div>
                    <div className={styles.statCard}>
                      <div className={styles.statLabel}>Available</div>
                      <div className={styles.statValue} style={{ color: 'var(--green)' }}>
                        {Math.max(0, item.stockQuantity - item.reservedQuantity)}
                      </div>
                    </div>
                    <div className={styles.statCard}>
                      <div className={styles.statLabel}>Threshold</div>
                      <div className={styles.statValue}>{item.lowStockThreshold}</div>
                    </div>
                  </div>

                  <div className={styles.infoList}>
                    <div className={styles.infoRow}>
                      <span className={styles.infoKey}>Location</span>
                      <span className={styles.infoVal}>
                        {LOCATIONS.find(l => l.value === item.location)?.label ?? item.location}
                      </span>
                    </div>
                    <div className={styles.infoRow}>
                      <span className={styles.infoKey}>Unit Price</span>
                      <span className={styles.infoVal}>{formatCurrency(item.unitPrice)}</span>
                    </div>
                    <div className={styles.infoRow}>
                      <span className={styles.infoKey}>Reorder Qty</span>
                      <span className={styles.infoVal}>{item.reorderQuantity} {item.unitOfMeasure}s</span>
                    </div>
                    {item.supplier && (
                      <div className={styles.infoRow}>
                        <span className={styles.infoKey}>Supplier</span>
                        <span className={styles.infoVal}>{item.supplier}</span>
                      </div>
                    )}
                    {item.serialTracked && item.defaultWarrantyMonths && (
                      <div className={styles.infoRow}>
                        <span className={styles.infoKey}>Default Warranty</span>
                        <span className={styles.infoVal}>
                          {item.defaultWarrantyMonths} months ({Math.round(item.defaultWarrantyMonths / 12)} years)
                        </span>
                      </div>
                    )}
                    <div className={styles.infoRow}>
                      <span className={styles.infoKey}>Last Updated</span>
                      <span className={styles.infoVal}>{fmtDate(item.updatedAt)}</span>
                    </div>
                  </div>

                  {/* Adjust quantity */}
                  {!showAdjust ? (
                    <button
                      className={`btn btn-secondary ${styles.adjustToggle}`}
                      onClick={() => setShowAdjust(true)}
                      id={`adjust-qty-btn-${item.id}`}
                    >
                      ✏️ Adjust Quantity
                    </button>
                  ) : (
                    <div className={styles.adjustForm}>
                      <div className={styles.adjustTitle}>Adjust Quantity</div>
                      <div className={styles.adjustRow}>
                        <input
                          type="number"
                          className="input"
                          placeholder="+5 or -3"
                          value={adjDelta}
                          onChange={e => setAdjDelta(e.target.value)}
                          style={{ flex: 1 }}
                          id="adjust-delta"
                        />
                      </div>
                      <div className="field" style={{ marginTop: 8, marginBottom: 0 }}>
                        <label className="label" htmlFor="adjust-reason">Reason (required)</label>
                        <input
                          id="adjust-reason"
                          className="input"
                          placeholder="e.g. Damaged during transit, stock count correction…"
                          value={adjReason}
                          onChange={e => setAdjReason(e.target.value)}
                        />
                      </div>
                      <div className={styles.adjustActions}>
                        <button className="btn btn-secondary btn-sm" onClick={() => setShowAdjust(false)}>Cancel</button>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={handleAdjust}
                          disabled={!adjDelta || !adjReason.trim()}
                          id="adjust-confirm"
                        >
                          Confirm Adjustment
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Quick actions */}
                  <div className={styles.quickActions}>
                    <button className="btn btn-secondary" onClick={() => onTransfer(item)} id={`detail-transfer-${item.id}`}>
                      ⇄ Transfer
                    </button>
                    <button className="btn btn-primary" onClick={() => onReceive(item)} id={`detail-receive-${item.id}`}>
                      📥 Receive Stock
                    </button>
                  </div>
                </>
              )}

              {/* Serialized asset overview */}
              {isSerial && serial && (
                <>
                  <div className={styles.timeline}>
                    <div className={styles.timelineTitle}>Lifecycle</div>

                    <div className={styles.timelineItem}>
                      <div className={`${styles.timelineDot} ${styles.dotGreen}`} />
                      <div>
                        <div className={styles.timelineLabel}>Received</div>
                        <div className={styles.timelineDate}>{fmtDate(serial.receivedAt)}</div>
                      </div>
                    </div>

                    {serial.installedAt && (
                      <div className={styles.timelineItem}>
                        <div className={`${styles.timelineDot} ${styles.dotBlue}`} />
                        <div>
                          <div className={styles.timelineLabel}>Installed</div>
                          <div className={styles.timelineDate}>{fmtDate(serial.installedAt)}</div>
                          {serial.jobTitle && <div className={styles.timelineSub}>{serial.jobTitle}</div>}
                          {serial.customerName && <div className={styles.timelineSub}>Customer: {serial.customerName}</div>}
                        </div>
                      </div>
                    )}

                    {serial.status === 'returned_faulty' && (
                      <div className={styles.timelineItem}>
                        <div className={`${styles.timelineDot} ${styles.dotRed}`} />
                        <div>
                          <div className={styles.timelineLabel}>Marked Faulty / Returned</div>
                          {serial.notes && <div className={styles.timelineSub}>{serial.notes}</div>}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className={styles.infoList}>
                    <div className={styles.infoRow}>
                      <span className={styles.infoKey}>Location</span>
                      <span className={styles.infoVal}>
                        {LOCATIONS.find(l => l.value === serial.location)?.label ?? serial.location}
                      </span>
                    </div>
                    {serial.warrantyExpiry && (
                      <div className={styles.infoRow}>
                        <span className={styles.infoKey}>Warranty Expiry</span>
                        <span className={styles.infoVal} style={{ color: warrantyCfg?.cls.includes('red') ? 'var(--red)' : 'var(--text-primary)' }}>
                          {fmtDate(serial.warrantyExpiry)}
                        </span>
                      </div>
                    )}
                    {serial.jobTitle && (
                      <div className={styles.infoRow}>
                        <span className={styles.infoKey}>Linked Job</span>
                        <span className={styles.infoVal}>{serial.jobTitle}</span>
                      </div>
                    )}
                    {serial.customerName && (
                      <div className={styles.infoRow}>
                        <span className={styles.infoKey}>Customer</span>
                        <span className={styles.infoVal}>{serial.customerName}</span>
                      </div>
                    )}
                  </div>

                  {serial.notes && (
                    <div className={styles.notesBox}>
                      <div className={styles.notesLabel}>Notes</div>
                      <div className={styles.notesText}>{serial.notes}</div>
                    </div>
                  )}

                  {/* Mark faulty */}
                  {serial.status !== 'returned_faulty' && (
                    !showFaulty ? (
                      <button
                        className="btn btn-danger"
                        style={{ marginTop: 16, width: '100%' }}
                        onClick={() => setShowFaulty(true)}
                        id={`mark-faulty-btn-${serial.id}`}
                      >
                        ⚠ Mark as Faulty / Returned
                      </button>
                    ) : (
                      <div className={styles.faultyForm}>
                        <div className={styles.faultyTitle}>Mark as Faulty</div>
                        <div className="field" style={{ marginBottom: 0 }}>
                          <label className="label" htmlFor="faulty-notes">Notes (required)</label>
                          <textarea
                            id="faulty-notes"
                            className="input"
                            rows={2}
                            placeholder="Describe the fault or reason for return…"
                            value={faultyNotes}
                            onChange={e => setFaultyNotes(e.target.value)}
                            style={{ resize: 'vertical' }}
                          />
                        </div>
                        <div className={styles.adjustActions}>
                          <button className="btn btn-secondary btn-sm" onClick={() => setShowFaulty(false)}>Cancel</button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={handleMarkFaulty}
                            disabled={!faultyNotes.trim()}
                            id="faulty-confirm"
                          >
                            Confirm
                          </button>
                        </div>
                      </div>
                    )
                  )}
                </>
              )}
            </div>
          )}

          {/* ---- HISTORY TAB ---- */}
          {tab === 'history' && (
            <div className={styles.historyList}>
              {movements.length === 0 ? (
                <div className={styles.emptyHistory}>No movement history yet.</div>
              ) : (
                movements.map(m => (
                  <div key={m.id} className={styles.historyItem}>
                    <div className={styles.historyIcon}>{MOVEMENT_ICONS[m.type] ?? '📋'}</div>
                    <div className={styles.historyContent}>
                      <div className={styles.historyAction}>
                        <span className={styles.historyType}>{m.type.charAt(0).toUpperCase() + m.type.slice(1)}</span>
                        {' '}
                        <span className={styles.historyQty}>{m.quantity}</span>
                        {m.fromLocation && <span className={styles.historyLoc}> from {LOCATIONS.find(l => l.value === m.fromLocation)?.label ?? m.fromLocation}</span>}
                        {m.toLocation && <span className={styles.historyLoc}> → {LOCATIONS.find(l => l.value === m.toLocation)?.label ?? m.toLocation}</span>}
                      </div>
                      {m.supplier && <div className={styles.historyMeta}>Supplier: {m.supplier}</div>}
                      {m.reason && <div className={styles.historyMeta}>{m.reason}</div>}
                      {m.jobId && <div className={styles.historyMeta}>Job #{m.jobId}</div>}
                      <div className={styles.historyDate}>{fmtTime(m.performedAt)} · {m.performedBy}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ---- SERIALS TAB (bulk items with serialTracked=true) ---- */}
          {tab === 'serials' && item && (
            <div className={styles.serialsList}>
              {allSerials.length === 0 ? (
                <div className={styles.emptyHistory}>No serial units received yet.</div>
              ) : (
                allSerials.map(s => {
                  const sc = SERIAL_STATUS_CONFIG[s.status];
                  const wc = WARRANTY_STATUS(s.warrantyExpiry);
                  return (
                    <div key={s.id} className={styles.serialItem}>
                      <div className={styles.serialNumber}>{s.serialNumber}</div>
                      <div className={styles.serialMeta}>
                        <span className={`badge ${sc.cls}`} style={{ fontSize: 10 }}>{sc.label}</span>
                        {s.warrantyExpiry && (
                          <span className={`badge ${wc.cls}`} style={{ fontSize: 10 }}>
                            Warranty: {wc.label}
                          </span>
                        )}
                        {s.jobTitle && <span className={styles.serialJob}>{s.jobTitle}</span>}
                      </div>
                      <div className={styles.serialDates}>
                        Rcvd {fmtDate(s.receivedAt)}
                        {s.installedAt && ` · Installed ${fmtDate(s.installedAt)}`}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
