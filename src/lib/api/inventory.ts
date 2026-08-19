import { apiClient } from './client';
import type {
  InventoryItem,
  SerializedAsset,
  StockMovement,
  InventoryTransfer,
  PurchaseOrder,
  PaginatedResponse,
} from '@/types';

// ---- Item Types ----

export async function getInventory(params?: {
  category?: string;
  status?: string;
  location?: string;
  serialTracked?: boolean;
  page?: number;
}): Promise<PaginatedResponse<InventoryItem>> {
  const query = new URLSearchParams();
  if (params?.category)     query.set('category', params.category);
  if (params?.status)       query.set('status', params.status);
  if (params?.location)     query.set('location', params.location);
  if (params?.serialTracked !== undefined) query.set('serialTracked', String(params.serialTracked));
  if (params?.page)         query.set('page', String(params.page));
  return apiClient<PaginatedResponse<InventoryItem>>(`/inventory?${query}`);
}

export async function createInventoryItem(data: Partial<InventoryItem>): Promise<InventoryItem> {
  return apiClient<InventoryItem>('/inventory', { method: 'POST', body: data });
}

export async function updateInventoryItem(id: string, data: Partial<InventoryItem>): Promise<InventoryItem> {
  return apiClient<InventoryItem>(`/inventory/${id}`, { method: 'PATCH', body: data });
}

// ---- Receive Stock ----

export async function receiveStock(params: {
  itemId: string;
  quantity: number;
  supplier: string;
  costPerUnit: number;
  serialNumbers?: string[];
}): Promise<{ item: InventoryItem; serials: SerializedAsset[] }> {
  return apiClient('/inventory/receive', { method: 'POST', body: params });
}

// ---- Serialized Assets ----

export async function getSerializedAssets(params?: {
  itemId?: string;
  status?: string;
  warrantyStatus?: 'active' | 'expiring_soon' | 'expired';
}): Promise<PaginatedResponse<SerializedAsset>> {
  const query = new URLSearchParams();
  if (params?.itemId)         query.set('itemId', params.itemId);
  if (params?.status)         query.set('status', params.status);
  if (params?.warrantyStatus) query.set('warrantyStatus', params.warrantyStatus);
  return apiClient<PaginatedResponse<SerializedAsset>>(`/inventory/serials?${query}`);
}

export async function updateSerializedAsset(id: string, data: Partial<SerializedAsset>): Promise<SerializedAsset> {
  return apiClient<SerializedAsset>(`/inventory/serials/${id}`, { method: 'PATCH', body: data });
}

// ---- Transfers ----

export async function transferStock(data: InventoryTransfer): Promise<StockMovement> {
  return apiClient<StockMovement>('/inventory/transfers', { method: 'POST', body: data });
}

// ---- Movements / History ----

export async function getMovements(itemId: string): Promise<StockMovement[]> {
  return apiClient<StockMovement[]>(`/inventory/${itemId}/movements`);
}

// ---- Purchase Orders ----

export async function createPurchaseOrder(data: Partial<PurchaseOrder>): Promise<PurchaseOrder> {
  return apiClient<PurchaseOrder>('/inventory/purchase-orders', { method: 'POST', body: data });
}

export async function getPurchaseOrders(): Promise<PaginatedResponse<PurchaseOrder>> {
  return apiClient<PaginatedResponse<PurchaseOrder>>('/inventory/purchase-orders');
}
