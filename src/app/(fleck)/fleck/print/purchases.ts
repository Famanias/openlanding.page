/** Prices are in cents. Every one of them leaves some change behind when it is rounded up. */
export const PURCHASES = [
  { what: "coffee", price: 465 },
  { what: "bus", price: 275 },
  { what: "milk", price: 189 },
  { what: "a sandwich", price: 820 },
  { what: "stamps", price: 438 },
  { what: "oranges", price: 312 },
  { what: "a birthday card", price: 549 },
  { what: "parking", price: 640 },
  { what: "bread", price: 385 },
  { what: "a haircut", price: 2850 },
  { what: "batteries", price: 1179 },
  { what: "cat food", price: 1694 },
  { what: "a film", price: 1345 },
  { what: "socks", price: 926 },
  { what: "toothpaste", price: 471 },
  { what: "another coffee", price: 465 },
] as const;

/** What is left over when a price is rounded up to the next whole `step`. Both in cents. */
export const change = (price: number, step = 100) => (step - (price % step)) % step;

/** The same dot always belongs to the same purchase. */
export function purchaseAt(i: number, j: number) {
  const n = Math.imul(i, 73856093) ^ Math.imul(j, 19349663);
  return PURCHASES[((n ^ (n >>> 13)) >>> 0) % PURCHASES.length];
}

export const cents = (amount: number) => (amount < 100 ? `${amount}¢` : `$${(amount / 100).toFixed(2)}`);
