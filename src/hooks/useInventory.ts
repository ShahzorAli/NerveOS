'use client';

import { useState, useCallback } from 'react';
import type { InventoryItem } from '@/types';

const DUMMY_INVENTORY: InventoryItem[] = [
  { id: 'i1', sku: 'SOL-400W', name: 'Monocrystalline Panel 400W', category: 'Solar Panels',
    unitPrice: 22000, stockQuantity: 145, lowStockThreshold: 20, status: 'in_stock',
    serialTracked: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z' },
  { id: 'i2', sku: 'INV-5KW', name: 'Hybrid Inverter 5kW', category: 'Inverters',
    unitPrice: 145000, stockQuantity: 12, lowStockThreshold: 15, status: 'low_stock',
    serialTracked: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z' },
  { id: 'i3', sku: 'BAT-10KWH', name: 'Lithium Battery 10kWh', category: 'Batteries',
    unitPrice: 385000, stockQuantity: 2, lowStockThreshold: 5, status: 'low_stock',
    serialTracked: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z' },
  { id: 'i4', sku: 'MNT-RL-10', name: 'Mounting Rails (10m)', category: 'Hardware',
    unitPrice: 12000, stockQuantity: 0, lowStockThreshold: 10, status: 'out_of_stock',
    serialTracked: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z' },
  { id: 'i5', sku: 'CBL-10AWG', name: 'PV Cable 10AWG (500ft)', category: 'Wiring',
    unitPrice: 34000, stockQuantity: 45, lowStockThreshold: 10, status: 'in_stock',
    serialTracked: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z' },
];

export function useInventory() {
  const [items, setItems] = useState<InventoryItem[]>(DUMMY_INVENTORY);
  const [loading] = useState(false);
  const [error] = useState<string | null>(null);

  const lowStockItems = items.filter(i => i.status === 'low_stock' || i.status === 'out_of_stock');
  const totalValue = items.reduce((sum, i) => sum + i.unitPrice * i.stockQuantity, 0);

  const addItem = useCallback((data: Partial<InventoryItem>) => {
    const qty = data.stockQuantity ?? 0;
    const threshold = data.lowStockThreshold ?? 10;
    const newItem: InventoryItem = {
      id: `i${Date.now()}`,
      sku: data.sku ?? `SKU-${Date.now()}`,
      name: data.name ?? 'New Item',
      category: data.category ?? 'General',
      unitPrice: data.unitPrice ?? 0,
      stockQuantity: qty,
      lowStockThreshold: threshold,
      status: qty === 0 ? 'out_of_stock' : qty < threshold ? 'low_stock' : 'in_stock',
      serialTracked: data.serialTracked ?? false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setItems(prev => [newItem, ...prev]);
    return newItem;
  }, []);

  return { items, lowStockItems, totalValue, loading, error, addItem };
}
