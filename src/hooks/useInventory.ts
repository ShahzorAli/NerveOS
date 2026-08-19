'use client';

import { useState, useCallback, useMemo } from 'react';
import type {
  InventoryItem,
  SerializedAsset,
  StockMovement,
  InventoryReservation,
  StockLocation,
  SerialStatus,
} from '@/types';

// ============================================================
// DUMMY DATA — swap with Supabase calls by replacing the
// initial state values and the action callbacks below.
// ============================================================

const DUMMY_ITEMS: InventoryItem[] = [
  {
    id: 'i1', sku: 'SOL-400W', name: 'Monocrystalline Panel 400W', category: 'Solar Panels',
    description: '400W high-efficiency monocrystalline solar panel with 25-year power warranty',
    unitOfMeasure: 'unit', unitPrice: 22000, stockQuantity: 145, reservedQuantity: 32,
    lowStockThreshold: 20, reorderQuantity: 100, status: 'in_stock',
    serialTracked: true, location: 'warehouse', supplier: 'SunTech Suppliers',
    defaultWarrantyMonths: 300, // 25 years
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z',
  },
  {
    id: 'i2', sku: 'INV-5KW', name: 'Hybrid Inverter 5kW', category: 'Inverters',
    description: '5kW hybrid inverter with battery management and grid-tie capability',
    unitOfMeasure: 'unit', unitPrice: 145000, stockQuantity: 12, reservedQuantity: 8,
    lowStockThreshold: 15, reorderQuantity: 20, status: 'low_stock',
    serialTracked: true, location: 'warehouse', supplier: 'PowerEdge Distributors',
    defaultWarrantyMonths: 60,
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z',
  },
  {
    id: 'i3', sku: 'BAT-10KWH', name: 'Lithium Battery 10kWh', category: 'Batteries',
    description: 'LiFePO4 lithium battery pack 10kWh with BMS',
    unitOfMeasure: 'unit', unitPrice: 385000, stockQuantity: 2, reservedQuantity: 2,
    lowStockThreshold: 5, reorderQuantity: 10, status: 'low_stock',
    serialTracked: true, location: 'warehouse', supplier: 'BatteryWorld',
    defaultWarrantyMonths: 120,
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z',
  },
  {
    id: 'i4', sku: 'MNT-RL-10', name: 'Mounting Rails (10m)', category: 'Hardware',
    description: 'Aluminium roof mounting rails, 10m length',
    unitOfMeasure: 'meter', unitPrice: 12000, stockQuantity: 0, reservedQuantity: 0,
    lowStockThreshold: 10, reorderQuantity: 50, status: 'out_of_stock',
    serialTracked: false, location: 'warehouse', supplier: 'AlumaPro',
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z',
  },
  {
    id: 'i5', sku: 'CBL-10AWG', name: 'PV Cable 10AWG (500ft)', category: 'Wiring',
    description: 'UV-resistant PV solar cable, 10 AWG, 500ft roll',
    unitOfMeasure: 'roll', unitPrice: 34000, stockQuantity: 45, reservedQuantity: 6,
    lowStockThreshold: 10, reorderQuantity: 30, status: 'in_stock',
    serialTracked: false, location: 'truck_1', supplier: 'CableMax',
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z',
  },
  {
    id: 'i6', sku: 'FUSE-63A', name: 'DC Fuse 63A', category: 'Protection',
    description: '63A DC fuse for solar string protection',
    unitOfMeasure: 'unit', unitPrice: 850, stockQuantity: 3, reservedQuantity: 0,
    lowStockThreshold: 20, reorderQuantity: 50, status: 'low_stock',
    serialTracked: false, location: 'warehouse', supplier: 'SafeElec',
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z',
  },
  {
    id: 'i7', sku: 'SCR-SS-M6', name: 'Stainless Screws M6 (100pk)', category: 'Hardware',
    description: 'M6 stainless steel self-tapping screws, box of 100',
    unitOfMeasure: 'box', unitPrice: 2200, stockQuantity: 18, reservedQuantity: 3,
    lowStockThreshold: 10, reorderQuantity: 20, status: 'in_stock',
    serialTracked: false, location: 'truck_2', supplier: 'FastenPro',
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z',
  },
  {
    id: 'i8', sku: 'OPT-3KW', name: 'Power Optimizer 3kW', category: 'Inverters',
    description: 'Module-level power optimizer, 3kW rated',
    unitOfMeasure: 'unit', unitPrice: 18500, stockQuantity: 22, reservedQuantity: 10,
    lowStockThreshold: 10, reorderQuantity: 30, status: 'in_stock',
    serialTracked: true, location: 'warehouse', supplier: 'SolarEdge',
    defaultWarrantyMonths: 300,
    createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-11-15T00:00:00Z',
  },
];

const DUMMY_SERIALS: SerializedAsset[] = [
  {
    id: 's1', serialNumber: 'INV-SN-2024-001', itemId: 'i2', itemName: 'Hybrid Inverter 5kW',
    itemCategory: 'Inverters', status: 'installed', location: 'job_site',
    jobId: 'j1', jobTitle: 'Solar Install — Ahmed Residence',
    customerId: 'c1', customerName: 'Ahmed Al-Rashid',
    receivedAt: '2024-09-10T00:00:00Z', installedAt: '2024-10-02T00:00:00Z',
    warrantyExpiry: '2029-10-02T00:00:00Z',
  },
  {
    id: 's2', serialNumber: 'INV-SN-2024-002', itemId: 'i2', itemName: 'Hybrid Inverter 5kW',
    itemCategory: 'Inverters', status: 'installed', location: 'job_site',
    jobId: 'j2', jobTitle: 'Solar Upgrade — Butt Commercial',
    customerId: 'c2', customerName: 'Usman Butt',
    receivedAt: '2024-09-10T00:00:00Z', installedAt: '2024-10-18T00:00:00Z',
    warrantyExpiry: '2029-10-18T00:00:00Z',
  },
  {
    id: 's3', serialNumber: 'INV-SN-2024-003', itemId: 'i2', itemName: 'Hybrid Inverter 5kW',
    itemCategory: 'Inverters', status: 'reserved', location: 'warehouse',
    jobId: 'j3', jobTitle: 'New Install — Malik Estate',
    receivedAt: '2024-10-01T00:00:00Z',
    warrantyExpiry: undefined,
  },
  {
    id: 's4', serialNumber: 'BAT-SN-2024-001', itemId: 'i3', itemName: 'Lithium Battery 10kWh',
    itemCategory: 'Batteries', status: 'reserved', location: 'warehouse',
    jobId: 'j3', jobTitle: 'New Install — Malik Estate',
    receivedAt: '2024-10-15T00:00:00Z',
    warrantyExpiry: undefined,
  },
  {
    id: 's5', serialNumber: 'BAT-SN-2024-002', itemId: 'i3', itemName: 'Lithium Battery 10kWh',
    itemCategory: 'Batteries', status: 'returned_faulty', location: 'warehouse',
    receivedAt: '2024-08-20T00:00:00Z',
    notes: 'BMS failure on arrival, awaiting supplier return',
  },
  {
    id: 's6', serialNumber: 'PNL-SN-2024-001', itemId: 'i1', itemName: 'Monocrystalline Panel 400W',
    itemCategory: 'Solar Panels', status: 'installed', location: 'job_site',
    jobId: 'j1', jobTitle: 'Solar Install — Ahmed Residence',
    customerId: 'c1', customerName: 'Ahmed Al-Rashid',
    receivedAt: '2024-09-05T00:00:00Z', installedAt: '2024-10-02T00:00:00Z',
    warrantyExpiry: '2049-10-02T00:00:00Z',
  },
  {
    id: 's7', serialNumber: 'OPT-SN-2024-001', itemId: 'i8', itemName: 'Power Optimizer 3kW',
    itemCategory: 'Inverters', status: 'in_stock', location: 'warehouse',
    receivedAt: '2024-11-01T00:00:00Z',
    warrantyExpiry: undefined,
  },
  {
    id: 's8', serialNumber: 'OPT-SN-2024-002', itemId: 'i8', itemName: 'Power Optimizer 3kW',
    itemCategory: 'Inverters', status: 'reserved', location: 'warehouse',
    jobId: 'j2', jobTitle: 'Solar Upgrade — Butt Commercial',
    receivedAt: '2024-11-01T00:00:00Z',
    warrantyExpiry: undefined,
  },
];

const DUMMY_MOVEMENTS: StockMovement[] = [
  { id: 'm1', itemId: 'i2', type: 'receive', quantity: 5, toLocation: 'warehouse', supplier: 'PowerEdge Distributors', performedBy: 'Sara K.', performedAt: '2024-10-01T09:00:00Z' },
  { id: 'm2', itemId: 'i2', type: 'transfer', quantity: 2, fromLocation: 'warehouse', toLocation: 'truck_1', performedBy: 'Ali R.', performedAt: '2024-10-05T08:30:00Z' },
  { id: 'm3', itemId: 'i2', type: 'install', quantity: 1, fromLocation: 'truck_1', serialNumbers: ['INV-SN-2024-001'], jobId: 'j1', performedBy: 'Ali R.', performedAt: '2024-10-02T14:00:00Z' },
  { id: 'm4', itemId: 'i3', type: 'receive', quantity: 4, toLocation: 'warehouse', supplier: 'BatteryWorld', performedBy: 'Sara K.', performedAt: '2024-08-20T10:00:00Z' },
  { id: 'm5', itemId: 'i3', type: 'return', quantity: 1, fromLocation: 'warehouse', serialNumbers: ['BAT-SN-2024-002'], reason: 'BMS failure on arrival', performedBy: 'Sara K.', performedAt: '2024-09-01T11:00:00Z' },
  { id: 'm6', itemId: 'i5', type: 'transfer', quantity: 10, fromLocation: 'warehouse', toLocation: 'truck_1', performedBy: 'Zain M.', performedAt: '2024-11-10T08:00:00Z' },
];

const DUMMY_RESERVATIONS: InventoryReservation[] = [
  { id: 'r1', itemId: 'i1', jobId: 'j1', jobTitle: 'Solar Install — Ahmed Residence', quantity: 20, serialNumbers: ['PNL-SN-2024-001'], reservedAt: '2024-09-28T00:00:00Z' },
  { id: 'r2', itemId: 'i2', jobId: 'j3', jobTitle: 'New Install — Malik Estate', quantity: 1, serialNumbers: ['INV-SN-2024-003'], reservedAt: '2024-10-10T00:00:00Z' },
  { id: 'r3', itemId: 'i3', jobId: 'j3', jobTitle: 'New Install — Malik Estate', quantity: 1, serialNumbers: ['BAT-SN-2024-001'], reservedAt: '2024-10-15T00:00:00Z' },
];

// ============================================================
// Hook
// ============================================================

export function useInventory() {
  const [items, setItems] = useState<InventoryItem[]>(DUMMY_ITEMS);
  const [serials, setSerials] = useState<SerializedAsset[]>(DUMMY_SERIALS);
  const [movements, setMovements] = useState<StockMovement[]>(DUMMY_MOVEMENTS);
  const [reservations] = useState<InventoryReservation[]>(DUMMY_RESERVATIONS);
  const [loading] = useState(false);
  const [error] = useState<string | null>(null);

  const lowStockItems = useMemo(
    () => items.filter(i => i.status === 'low_stock' || i.status === 'out_of_stock'),
    [items]
  );

  const totalValue = useMemo(
    () => items.reduce((sum, i) => sum + i.unitPrice * i.stockQuantity, 0),
    [items]
  );

  // ---- helpers ----

  function deriveStatus(qty: number, threshold: number): InventoryItem['status'] {
    if (qty === 0) return 'out_of_stock';
    if (qty < threshold) return 'low_stock';
    return 'in_stock';
  }

  // ---- actions ----

  const addItemType = useCallback((data: Partial<InventoryItem>) => {
    const qty = data.stockQuantity ?? 0;
    const threshold = data.lowStockThreshold ?? 10;
    const newItem: InventoryItem = {
      id: `i${Date.now()}`,
      sku: data.sku ?? `SKU-${Date.now()}`,
      name: data.name ?? 'New Item',
      category: data.category ?? 'General',
      unitOfMeasure: data.unitOfMeasure ?? 'unit',
      unitPrice: data.unitPrice ?? 0,
      stockQuantity: qty,
      reservedQuantity: 0,
      lowStockThreshold: threshold,
      reorderQuantity: data.reorderQuantity ?? threshold * 2,
      status: deriveStatus(qty, threshold),
      serialTracked: data.serialTracked ?? false,
      location: data.location ?? 'warehouse',
      supplier: data.supplier,
      defaultWarrantyMonths: data.defaultWarrantyMonths,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setItems(prev => [newItem, ...prev]);
    return newItem;
  }, []);

  const receiveStock = useCallback((
    itemId: string,
    quantity: number,
    supplier: string,
    cost: number,
    serialNumbers: string[],
  ) => {
    setItems(prev => prev.map(item => {
      if (item.id !== itemId) return item;
      const newQty = item.stockQuantity + quantity;
      return {
        ...item,
        stockQuantity: newQty,
        status: deriveStatus(newQty, item.lowStockThreshold),
        supplier,
        updatedAt: new Date().toISOString(),
      };
    }));

    // Create serial records for serialized items
    if (serialNumbers.length > 0) {
      const item = items.find(i => i.id === itemId);
      if (item?.serialTracked) {
        const newSerials: SerializedAsset[] = serialNumbers.map((sn, idx) => ({
          id: `s${Date.now()}_${idx}`,
          serialNumber: sn,
          itemId,
          itemName: item.name,
          itemCategory: item.category,
          status: 'in_stock' as SerialStatus,
          location: 'warehouse' as StockLocation,
          receivedAt: new Date().toISOString(),
          warrantyExpiry: item.defaultWarrantyMonths
            ? new Date(Date.now() + item.defaultWarrantyMonths * 30 * 24 * 60 * 60 * 1000).toISOString()
            : undefined,
        }));
        setSerials(prev => [...prev, ...newSerials]);
      }
    }

    const movement: StockMovement = {
      id: `m${Date.now()}`,
      itemId,
      type: 'receive',
      quantity,
      toLocation: 'warehouse',
      supplier,
      reason: `Cost: $${(cost / 100).toFixed(2)}`,
      performedBy: 'Current User',
      performedAt: new Date().toISOString(),
    };
    setMovements(prev => [movement, ...prev]);
  }, [items]);

  const transferStock = useCallback((
    itemId: string,
    quantity: number,
    fromLocation: StockLocation,
    toLocation: StockLocation,
    serialNos: string[],
  ) => {
    setItems(prev => prev.map(item => {
      if (item.id !== itemId) return item;
      return { ...item, location: toLocation, updatedAt: new Date().toISOString() };
    }));

    if (serialNos.length > 0) {
      setSerials(prev => prev.map(s =>
        serialNos.includes(s.serialNumber) ? { ...s, location: toLocation } : s
      ));
    }

    const movement: StockMovement = {
      id: `m${Date.now()}`,
      itemId,
      type: 'transfer',
      quantity,
      fromLocation,
      toLocation,
      serialNumbers: serialNos.length > 0 ? serialNos : undefined,
      performedBy: 'Current User',
      performedAt: new Date().toISOString(),
    };
    setMovements(prev => [movement, ...prev]);
  }, []);

  const adjustQuantity = useCallback((itemId: string, delta: number, reason: string) => {
    setItems(prev => prev.map(item => {
      if (item.id !== itemId) return item;
      const newQty = Math.max(0, item.stockQuantity + delta);
      return {
        ...item,
        stockQuantity: newQty,
        status: deriveStatus(newQty, item.lowStockThreshold),
        updatedAt: new Date().toISOString(),
      };
    }));

    const movement: StockMovement = {
      id: `m${Date.now()}`,
      itemId,
      type: 'adjust',
      quantity: Math.abs(delta),
      reason,
      performedBy: 'Current User',
      performedAt: new Date().toISOString(),
    };
    setMovements(prev => [movement, ...prev]);
  }, []);

  const markSerialFaulty = useCallback((serialId: string, notes: string) => {
    setSerials(prev => prev.map(s =>
      s.id === serialId ? { ...s, status: 'returned_faulty', notes } : s
    ));
  }, []);

  const getItemMovements = useCallback(
    (itemId: string) => movements.filter(m => m.itemId === itemId),
    [movements]
  );

  const getItemSerials = useCallback(
    (itemId: string) => serials.filter(s => s.itemId === itemId),
    [serials]
  );

  // Swap: return apiClient('/inventory/purchase-orders', { method: 'POST', body: { itemId, ... } })
  const draftPurchaseOrder = useCallback((itemId: string) => {
    const item = items.find(i => i.id === itemId);
    return item
      ? { itemName: item.name, supplier: item.supplier, quantity: item.reorderQuantity }
      : null;
  }, [items]);

  return {
    items,
    serials,
    movements,
    reservations,
    lowStockItems,
    totalValue,
    loading,
    error,
    addItemType,
    receiveStock,
    transferStock,
    adjustQuantity,
    markSerialFaulty,
    getItemMovements,
    getItemSerials,
    draftPurchaseOrder,
  };
}

// ---- Exported constants (used in components without magic strings) ----

export const LOCATIONS: { value: StockLocation; label: string }[] = [
  { value: 'warehouse', label: 'Warehouse' },
  { value: 'truck_1', label: 'Truck 1' },
  { value: 'truck_2', label: 'Truck 2' },
  { value: 'truck_3', label: 'Truck 3' },
  { value: 'job_site', label: 'Job Site' },
];

export const CATEGORIES = [
  'Solar Panels', 'Inverters', 'Batteries', 'Hardware',
  'Wiring', 'Protection', 'Mounting', 'General',
];

export const UNITS_OF_MEASURE = [
  'unit', 'meter', 'roll', 'box', 'bag', 'set', 'pair',
];

export const SERIAL_STATUS_CONFIG: Record<SerializedAsset['status'], { label: string; cls: string }> = {
  in_stock:        { label: 'In Stock',        cls: 'badge-green'  },
  reserved:        { label: 'Reserved',         cls: 'badge-blue'   },
  installed:       { label: 'Installed',        cls: 'badge-purple' },
  returned_faulty: { label: 'Faulty/Returned',  cls: 'badge-red'    },
};

export const WARRANTY_STATUS = (expiry?: string): { label: string; cls: string } => {
  if (!expiry) return { label: 'N/A', cls: 'badge-slate' };
  const months = (new Date(expiry).getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30);
  if (months < 0)  return { label: 'Expired',       cls: 'badge-red'   };
  if (months < 6)  return { label: 'Expiring Soon', cls: 'badge-amber' };
  return                  { label: 'Active',         cls: 'badge-green' };
};
