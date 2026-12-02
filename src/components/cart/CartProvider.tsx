"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import type { CartItem } from "@/lib/cart";

const STORAGE_KEY = "rio-store-cart";

let items: CartItem[] = [];
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();

function readStored(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as CartItem[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persist() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  items = readStored();
  emit();
  return () => {
    listeners.delete(listener);
  };
}

function getItemsSnapshot(): CartItem[] {
  return items;
}

function getServerItemsSnapshot(): CartItem[] {
  return EMPTY;
}

function updateItems(updater: (prev: CartItem[]) => CartItem[]) {
  items = updater(items);
  persist();
  emit();
}

const noopSubscribe = () => () => {};

type CartContextValue = {
  items: CartItem[];
  hydrated: boolean;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getItemsSnapshot, getServerItemsSnapshot);
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const addItem = useCallback((item: Omit<CartItem, "quantity">, quantity = 1) => {
    const qty = Math.max(1, Math.floor(quantity));
    updateItems((prev) => {
      const existing = prev.find((i) => i.productId === item.productId);
      const maxStock = item.stock > 0 ? item.stock : existing?.stock ?? qty;
      if (existing) {
        const nextQty = Math.min(existing.quantity + qty, maxStock);
        return prev.map((i) => (i.productId === item.productId ? { ...i, ...item, quantity: nextQty } : i));
      }
      return [...prev, { ...item, quantity: Math.min(qty, maxStock) }];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    updateItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    updateItems((prev) => {
      const target = prev.find((i) => i.productId === productId);
      if (!target) return prev;
      if (quantity < 1) return prev.filter((i) => i.productId !== productId);
      const maxStock = target.stock > 0 ? target.stock : quantity;
      const nextQty = Math.min(quantity, maxStock);
      return prev.map((i) => (i.productId === productId ? { ...i, quantity: nextQty } : i));
    });
  }, []);

  const clearCart = useCallback(() => {
    updateItems(() => []);
  }, []);

  const totalItems = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const totalPrice = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);

  const value = useMemo<CartContextValue>(
    () => ({ items, hydrated, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }),
    [items, hydrated, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
