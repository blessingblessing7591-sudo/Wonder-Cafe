import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getMenuItem } from "../data/menu.ts";
import type { CartLine } from "../types.ts";
import { CartContext, type CartItem } from "./cart-context.ts";

const STORAGE_KEY = "wonder-cafe-cart";

function readStoredCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line) =>
        typeof line?.id === "string" &&
        typeof line?.quantity === "number" &&
        line.quantity > 0 &&
        Boolean(getMenuItem(line.id)),
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => readStoredCart());
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addItem = useCallback((id: string, quantity = 1) => {
    const item = getMenuItem(id);
    if (!item) return;
    setLines((current) => {
      const existing = current.find((line) => line.id === id);
      if (existing) {
        return current.map((line) =>
          line.id === id ? { ...line, quantity: line.quantity + quantity } : line,
        );
      }
      return [...current, { id, quantity }];
    });
    setToast(`${item.name} added to your cart`);
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    setLines((current) => {
      if (quantity <= 0) return current.filter((line) => line.id !== id);
      return current.map((line) => (line.id === id ? { ...line, quantity } : line));
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setLines((current) => current.filter((line) => line.id !== id));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const items = useMemo(
    () =>
      lines
        .map((line) => {
          const item = getMenuItem(line.id);
          return item ? { ...line, item } : null;
        })
        .filter((line): line is CartItem => line !== null),
    [lines],
  );

  const count = useMemo(() => items.reduce((sum, line) => sum + line.quantity, 0), [items]);
  const total = useMemo(
    () => items.reduce((sum, line) => sum + line.item.price * line.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({ lines, items, count, total, toast, addItem, setQuantity, removeItem, clearCart }),
    [lines, items, count, total, toast, addItem, setQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
