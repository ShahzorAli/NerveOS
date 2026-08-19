import { apiClient } from './client';
import type { InventoryItem, PurchaseOrder, PaginatedResponse } from '@/types';

export async function getInventory(params?: {
  category?: string;
  status?: string;
  page?: number;
}): Promise<PaginatedResponse<InventoryItem>> {
  const query = new URLSearchParams();
  if (params?.category) query.set('category', params.category);
  if (params?.status) query.set('status', params.status);
  if (params?.page) query.set('page', String(params.page));
  return apiClient<PaginatedResponse<InventoryItem>>(`/inventory?${query}`);
}

export async function createInventoryItem(data: Partial<InventoryItem>): Promise<InventoryItem> {
  return apiClient<InventoryItem>('/inventory', { method: 'POST', body: data });
}

export async function updateInventoryItem(id: string, data: Partial<InventoryItem>): Promise<InventoryItem> {
  return apiClient<InventoryItem>(`/inventory/${id}`, { method: 'PATCH', body: data });
}

export async function createPurchaseOrder(data: Partial<PurchaseOrder>): Promise<PurchaseOrder> {
  return apiClient<PurchaseOrder>('/inventory/purchase-orders', { method: 'POST', body: data });
}
