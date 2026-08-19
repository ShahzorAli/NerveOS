'use client';

import type { SerializedAsset } from '@/types';
import { SERIAL_STATUS_CONFIG, WARRANTY_STATUS, LOCATIONS } from '@/hooks/useInventory';
import styles from './SerializedTable.module.css';

interface SerializedTableProps {
  assets: SerializedAsset[];
  onRowClick: (asset: SerializedAsset) => void;
}

function fmtDate(iso?: string) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function locationLabel(loc: string) {
  return LOCATIONS.find(l => l.value === loc)?.label ?? loc;
}

export function SerializedTable({ assets, onRowClick }: SerializedTableProps) {
  if (assets.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🔖</div>
        <div className="empty-state-title">No serialized assets match your filters</div>
        <div className="empty-state-desc">Try changing the search or filter criteria.</div>
      </div>
    );
  }

  return (
    <div className={styles.tableWrap}>
      <table className="table">
        <thead>
          <tr>
            <th>Serial Number</th>
            <th>Item Type</th>
            <th>Status</th>
            <th>Location</th>
            <th>Assigned To</th>
            <th>Received</th>
            <th>Installed</th>
            <th>Warranty</th>
          </tr>
        </thead>
        <tbody>
          {assets.map(asset => {
            const statusCfg = SERIAL_STATUS_CONFIG[asset.status];
            const warrantyCfg = WARRANTY_STATUS(asset.warrantyExpiry);
            const isFaulty = asset.status === 'returned_faulty';

            return (
              <tr
                key={asset.id}
                className={`${styles.row} ${isFaulty ? styles.rowFaulty : ''}`}
                onClick={() => onRowClick(asset)}
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onRowClick(asset)}
                id={`serial-row-${asset.id}`}
              >
                <td>
                  <span className={styles.serial}>{asset.serialNumber}</span>
                </td>
                <td>
                  <div className={styles.itemType}>{asset.itemName}</div>
                  <div className={styles.itemCategory}>{asset.itemCategory}</div>
                </td>
                <td>
                  <span className={`badge ${statusCfg.cls}`}>{statusCfg.label}</span>
                </td>
                <td>
                  <span className={styles.location}>{locationLabel(asset.location)}</span>
                </td>
                <td>
                  {asset.jobTitle || asset.customerName ? (
                    <div>
                      {asset.jobTitle && <div className={styles.jobTitle}>{asset.jobTitle}</div>}
                      {asset.customerName && <div className={styles.customerName}>{asset.customerName}</div>}
                    </div>
                  ) : (
                    <span className={styles.muted}>—</span>
                  )}
                </td>
                <td className={styles.date}>{fmtDate(asset.receivedAt)}</td>
                <td className={styles.date}>{fmtDate(asset.installedAt)}</td>
                <td>
                  {asset.warrantyExpiry ? (
                    <div>
                      <span className={`badge ${warrantyCfg.cls}`}>{warrantyCfg.label}</span>
                      <div className={styles.warrantyDate}>{fmtDate(asset.warrantyExpiry)}</div>
                    </div>
                  ) : (
                    <span className="badge badge-slate">N/A</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
