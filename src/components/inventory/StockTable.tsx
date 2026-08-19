'use client';

import type { InventoryItem, StockLocation } from '@/types';
import { LOCATIONS } from '@/hooks/useInventory';
import styles from './StockTable.module.css';

interface StockTableProps {
  items: InventoryItem[];
  onRowClick: (item: InventoryItem) => void;
  onTransfer: (item: InventoryItem) => void;
  onReceive: (item: InventoryItem) => void;
}

const STATUS_CONFIG = {
  in_stock:     { label: 'In Stock',    cls: 'badge-green'  },
  low_stock:    { label: 'Low Stock',   cls: 'badge-amber'  },
  out_of_stock: { label: 'Out of Stock', cls: 'badge-red'   },
};

function locationLabel(loc: StockLocation) {
  return LOCATIONS.find(l => l.value === loc)?.label ?? loc;
}

function formatCurrency(cents: number) {
  return '$' + (cents / 100).toLocaleString('en-US', { maximumFractionDigits: 0 });
}

export function StockTable({ items, onRowClick, onTransfer, onReceive }: StockTableProps) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📦</div>
        <div className="empty-state-title">No items match your filters</div>
        <div className="empty-state-desc">Try changing the search or filter criteria.</div>
      </div>
    );
  }

  return (
    <div className={styles.tableWrap}>
      <table className="table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>On Hand</th>
            <th>Reserved</th>
            <th>Available</th>
            <th>Location</th>
            <th>Threshold</th>
            <th>Unit Price</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {items.map(item => {
            const sm = STATUS_CONFIG[item.status];
            const available = Math.max(0, item.stockQuantity - item.reservedQuantity);
            const isLow = item.status === 'low_stock' || item.status === 'out_of_stock';

            return (
              <tr
                key={item.id}
                className={`${styles.row} ${isLow ? styles.rowLow : ''}`}
                onClick={() => onRowClick(item)}
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onRowClick(item)}
                id={`stock-row-${item.id}`}
              >
                <td>
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemSku}>{item.sku}</div>
                </td>
                <td><span className="badge badge-slate">{item.category}</span></td>
                <td>
                  <span className={styles.qty} style={{
                    color: item.status === 'out_of_stock' ? 'var(--red)'
                      : item.status === 'low_stock' ? 'var(--amber)'
                      : 'var(--text-primary)',
                  }}>
                    {item.stockQuantity}
                  </span>
                  <span className={styles.uom}>{item.unitOfMeasure}</span>
                </td>
                <td>
                  {item.reservedQuantity > 0
                    ? <span className={styles.reserved}>{item.reservedQuantity}</span>
                    : <span className={styles.zero}>—</span>
                  }
                </td>
                <td>
                  <span className={available === 0 ? styles.zero : styles.available}>
                    {available}
                  </span>
                </td>
                <td>
                  <span className={styles.location}>{locationLabel(item.location)}</span>
                </td>
                <td>
                  <span className={styles.threshold}>{item.lowStockThreshold}</span>
                </td>
                <td className={styles.price}>{formatCurrency(item.unitPrice)}</td>
                <td><span className={`badge ${sm.cls}`}>{sm.label}</span></td>
                <td>
                  <div className={styles.actions} onClick={e => e.stopPropagation()}>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => onTransfer(item)}
                      id={`transfer-btn-${item.id}`}
                      title="Transfer"
                    >
                      ⇄
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => onReceive(item)}
                      id={`receive-quick-btn-${item.id}`}
                      title="Receive"
                    >
                      +
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
