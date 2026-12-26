import { describe, expect, it } from "vitest";
import {
  addTrayItem,
  inkTrayKey,
  instrumentTrayKey,
  removeTrayItem,
  setTrayItemQty,
  trayCount,
  traySubtotal,
} from "./state";

describe("ferrule tray state", () => {
  const pen = {
    key: instrumentTrayKey("architect", "arch", "iron-gall"),
    kind: "instrument" as const,
    id: "architect" as const,
    name: "The Architect",
    variantLabel: "Arch 0.9 mm · Iron Gall",
    unitPriceUsd: 280,
    swatchHex: "#4E6178",
  };

  const bottle = {
    key: inkTrayKey("oxblood"),
    kind: "ink" as const,
    id: "oxblood" as const,
    name: "Oxblood Ink",
    variantLabel: "OX-02 · 50 ml glass",
    unitPriceUsd: 28,
    swatchHex: "#C24A55",
  };

  it("merges identical SKUs and sums count and subtotal", () => {
    let items = addTrayItem([], pen, 1);
    items = addTrayItem(items, pen, 2);
    items = addTrayItem(items, bottle, 1);
    expect(items).toHaveLength(2);
    expect(trayCount(items)).toBe(4);
    expect(traySubtotal(items)).toBe(280 * 3 + 28);
  });

  it("updates quantity and removes items when decremented to zero", () => {
    let items = addTrayItem([], pen, 1);
    items = addTrayItem(items, bottle, 2);
    items = setTrayItemQty(items, pen.key, 0);
    expect(items).toHaveLength(1);
    items = removeTrayItem(items, bottle.key);
    expect(items).toEqual([]);
  });
});
