import { useSyncExternalStore } from 'react';
import { shop } from '@/data/shifted';
import { getColor, getProduct, shopPrice } from './products';

// Carrinho de demonstração (SPEC, requisito 2). Em localStorage ficam só ids, cores e quantidades:
// os preços leem-se sempre de shifted.ts e o que já não existir nos dados é descartado ao ler.
export type CartItem = { id: string; color: string; qty: number };

const KEY = 'shifted-carrinho';
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let cache: CartItem[] | null = null;

const clamp = (qty: number) => Math.min(Math.max(Math.round(qty), 1), shop.maxQuantity);

function sanitize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return EMPTY;
  const items: CartItem[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const { id, color, qty } = entry as Record<string, unknown>;
    if (typeof id !== 'string' || typeof color !== 'string' || typeof qty !== 'number' || !Number.isFinite(qty)) continue;
    const product = getProduct(id);
    if (!product || !getColor(product, color) || shopPrice(product) === null) continue;
    if (items.some((item) => item.id === id && item.color === color)) continue;
    items.push({ id, color, qty: clamp(qty) });
  }
  return items;
}

function read(): CartItem[] {
  try {
    return sanitize(JSON.parse(localStorage.getItem(KEY) ?? '[]'));
  } catch {
    return EMPTY;
  }
}

function write(items: CartItem[]) {
  cache = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items.map(({ id, color, qty }) => ({ id, color, qty }))));
  } catch {
    // sem armazenamento: o carrinho dura só esta visita
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    cache = read();
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

const getSnapshot = () => (cache ??= read());
const getServerSnapshot = () => EMPTY;

export const useCartItems = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export const cartCount = (items: { qty: number }[]) => items.reduce((total, item) => total + item.qty, 0);

// Artigos com o produto e a cor resolvidos a partir dos dados
export function resolveItems(items: CartItem[]) {
  return items.flatMap((item) => {
    const product = getProduct(item.id);
    const color = product && getColor(product, item.color);
    const price = product && shopPrice(product);
    return product && color && price != null ? [{ ...item, product, color, price }] : [];
  });
}

// Devolve false quando o artigo já está no máximo
export function addItem(id: string, color: string): boolean {
  const items = getSnapshot();
  const existing = items.find((item) => item.id === id && item.color === color);
  if (existing && existing.qty >= shop.maxQuantity) return false;
  write(existing
    ? items.map((item) => (item === existing ? { ...item, qty: clamp(item.qty + 1) } : item))
    : [...items, { id, color, qty: 1 }]);
  return true;
}

export function setQuantity(id: string, color: string, qty: number) {
  write(getSnapshot().map((item) => (item.id === id && item.color === color ? { ...item, qty: clamp(qty) } : item)));
}

export function removeItem(id: string, color: string) {
  write(getSnapshot().filter((item) => !(item.id === id && item.color === color)));
}
