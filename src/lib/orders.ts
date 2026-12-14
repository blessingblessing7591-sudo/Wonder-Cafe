import type { OrderRecord } from "../types.ts";

const STORAGE_KEY = "wonder-cafe-orders";

export function saveOrder(order: OrderRecord) {
  const existing = readOrders();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([order, ...existing].slice(0, 20)));
}

export function readOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as OrderRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function createOrderId() {
  const stamp = Date.now().toString(36).toUpperCase();
  const extra = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `WC-${stamp}-${extra}`;
}
