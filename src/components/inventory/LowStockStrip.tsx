'use client';

import type { InventoryItem } from '@/types';
import styles from './LowStockStrip.module.css';

interface LowStockStripProps {
  items: InventoryItem[];
  onCreatePO: (item: InventoryItem) => void;
}

function fmtQty(qty: number, uom: string) {
  return `${qty} ${uom}${qty !== 1 && uom === 'unit' ? 's' : ''}`;
}

export function LowStockStrip({ items, onCreatePO }: LowStockStripProps) {
  if (items.length === 0) return null;

  const outOfStock = items.filter(i => i.status === 'out_of_stock');
  const lowStock   = items.filter(i => i.status === 'low_stock');

  return (
    <section className={styles.strip} aria-label="Low stock alert">
      <div className={styles.stripHeader}>
        <div className={styles.headerLeft}>
          <div className={styles.alertIcon}>⚠</div>
          <div>
            <div className={styles.stripTitle}>Stock Alert</div>
            <div className={styles.stripSub}>
              {outOfStock.length > 0 && (
                <span className={styles.criticalBadge}>{outOfStock.length} out of stock</span>
              )}
              {lowStock.length > 0 && (
                <span className={styles.lowBadge}>{lowStock.length} below threshold</span>
              )}
            </div>
          </div>
        </div>
        <div className={styles.dot} />
      </div>

      <div className={styles.cards}>
        {items.map(item => {
          const isOut = item.status === 'out_of_stock';
          const available = item.stockQuantity - item.reservedQuantity;

          return (
            <div
              key={item.id}
              className={`${styles.card} ${isOut ? styles.cardCritical : ''}`}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardCategory}>{item.category}</span>
                {isOut
                  ? <span className={styles.outPip}>OUT OF STOCK</span>
                  : <span className={styles.lowPip}>LOW STOCK</span>
                }
              </div>

              <div className={styles.cardName}>{item.name}</div>

              <div className={styles.cardStats}>
                <div className={styles.stat}>
                  <span className={styles.statVal} style={{ color: isOut ? '#FECACA' : '#FDE68A' }}>
                    {fmtQty(item.stockQuantity, item.unitOfMeasure)}
                  </span>
                  <span className={styles.statLabel}>on hand</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                  <span className={styles.statVal}>{item.reservedQuantity}</span>
                  <span className={styles.statLabel}>reserved</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                  <span className={styles.statVal}>{available < 0 ? 0 : available}</span>
                  <span className={styles.statLabel}>available</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                  <span className={styles.statVal}>{item.lowStockThreshold}</span>
                  <span className={styles.statLabel}>threshold</span>
                </div>
              </div>

              <div className={styles.cardFooter}>
                {item.supplier && (
                  <span className={styles.supplier}>
                    <span>🏭</span> {item.supplier}
                  </span>
                )}
                <button
                  className={styles.poBtn}
                  onClick={() => onCreatePO(item)}
                  id={`create-po-${item.id}`}
                >
                  Create PO ↗
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
