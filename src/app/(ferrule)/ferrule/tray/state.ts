import type { InkId, InstrumentId, NibGrindId } from "../instruments/catalog";

export type TrayItemKind = "instrument" | "ink";

export interface TrayItem {
  key: string;
  kind: TrayItemKind;
  id: InstrumentId | InkId;
  name: string;
  variantLabel: string;
  unitPriceUsd: number;
  qty: number;
  swatchHex: string;
}

const MAX_QTY = 12;

export function addTrayItem(
  items: readonly TrayItem[],
  incoming: Omit<TrayItem, "qty">,
  qtyToAdd = 1,
): TrayItem[] {
  const delta = Math.max(1, Math.min(MAX_QTY, Math.round(qtyToAdd)));
  const existing = items.find((item) => item.key === incoming.key);
  if (existing) {
    return items.map((item) =>
      item.key === incoming.key ? { ...item, qty: Math.min(MAX_QTY, item.qty + delta) } : item,
    );
  }
  return [...items, { ...incoming, qty: delta }];
}

export function setTrayItemQty(items: readonly TrayItem[], key: string, nextQty: number): TrayItem[] {
  const clamped = Math.round(nextQty);
  if (clamped <= 0) return items.filter((item) => item.key !== key);
  return items.map((item) => (item.key === key ? { ...item, qty: Math.min(MAX_QTY, clamped) } : item));
}

export function removeTrayItem(items: readonly TrayItem[], key: string): TrayItem[] {
  return items.filter((item) => item.key !== key);
}

export function traySubtotal(items: readonly TrayItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPriceUsd * item.qty, 0);
}

export function trayCount(items: readonly TrayItem[]): number {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

export function instrumentTrayKey(id: InstrumentId, grind: NibGrindId, ink: InkId): string {
  return `pen:${id}:${grind}:${ink}`;
}

export function inkTrayKey(id: InkId): string {
  return `ink:${id}`;
}
