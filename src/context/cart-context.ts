import { createContext, useContext } from "react";
import type { CartLine, MenuItem } from "../types.ts";

export interface CartItem extends CartLine {
  item: MenuItem;
}

export interface CartContextValue {
  lines: CartLine[];
  items: CartItem[];
  count: number;
  total: number;
  toast: string | null;
  addItem: (id: string, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
