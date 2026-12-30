/** Every home, record and phone number here is invented for the demo. The towns are real. */

export const NEEDS = [
  { id: "steps", label: "No steps", sign: "a ribbon ramp to the door" },
  { id: "night", label: "Awake at night", sign: "a lamp on the porch" },
  { id: "memory", label: "Memory care", sign: "a garden path that loops" },
  { id: "short", label: "Short stays", sign: "a suitcase by the door" },
] as const;
export type Need = (typeof NEEDS)[number]["id"];

/** The three kinds of licence, as Kentucky names them. A family care home has three beds at most. */
export const KINDS = { family: "Family care home", personal: "Personal care home", assisted: "Assisted living community" } as const;
export type Kind = keyof typeof KINDS;

export type Home = {
  name: string;
  town: string;
  /** Column and row of its patch on the quilt. West is left, the Ohio River is at the top. */
  at: [number, number];
  kind: Kind;
  beds: number;
  free: number;
  needs: Need[];
  /** The front: the home's own words. */
  says: string;
  /** The back: the record. */
  licence: string;
  visit: string;
  findings: string;
  phone: string;
};

const home = (
  name: string, town: string, at: [number, number], kind: Kind, beds: number, free: number, needs: Need[],
  says: string, licence: string, visit: string, findings: string, phone: string,
): Home => ({ name, town, at, kind, beds, free, needs, says, licence, visit, findings, phone });

export const HOMES: Home[] = [
  home("Redbud House", "Berea", [7, 7], "family", 3, 1, ["steps", "night", "short"], "Three bedrooms, one long table, biscuits on Sunday.", "DEMO-0417", "12 Mar 2026", "1, fixed", "(859) 555-0117"),
  home("Mill Street", "Paducah", [2, 6], "family", 2, 0, ["steps"], "Two rooms over the garden. The cat comes with it.", "DEMO-0102", "4 Feb 2026", "none", "(270) 555-0102"),
  home("The Larkins", "Murray", [3, 9], "personal", 12, 2, ["short"], "Porch chairs for everyone, and we use them.", "DEMO-0138", "21 Jan 2026", "2, fixed", "(270) 555-0138"),
  home("Pennyrile", "Hopkinsville", [4, 7], "assisted", 38, 4, ["steps", "night", "memory"], "A small wing, the same faces every day.", "DEMO-0155", "9 Apr 2026", "none", "(270) 555-0155"),
  home("Ferry Road", "Owensboro", [4, 4], "family", 3, 1, ["night"], "Someone is up all night. Usually baking.", "DEMO-0163", "17 Feb 2026", "none", "(270) 555-0163"),
  home("Barren Creek", "Bowling Green", [5, 9], "assisted", 44, 3, ["steps", "memory"], "Every hall leads back to the kitchen.", "DEMO-0171", "2 Mar 2026", "3, fixed", "(270) 555-0171"),
  home("Goss Avenue", "Louisville", [6, 3], "personal", 16, 0, ["short", "night"], "City noise, quiet garden, good bus.", "DEMO-0204", "28 Jan 2026", "1, open", "(502) 555-0104"),
  home("Dogwood", "Bardstown", [6, 5], "family", 3, 2, ["steps", "memory"], "We grew up in this house. Now we run it.", "DEMO-0219", "11 May 2026", "none", "(502) 555-0119"),
  home("Capitol View", "Frankfort", [8, 3], "assisted", 52, 6, ["steps", "short"], "Yes, there really is a view.", "DEMO-0226", "19 Mar 2026", "none", "(502) 555-0126"),
  home("Paddock Lane", "Lexington", [8, 5], "assisted", 40, 1, ["night", "memory", "steps"], "Horses at the fence most mornings.", "DEMO-0240", "6 Feb 2026", "1, fixed", "(859) 555-0140"),
  home("Limestone", "Maysville", [9, 2], "family", 2, 1, ["short"], "A brick house by the river, and two spare rooms.", "DEMO-0258", "23 Apr 2026", "none", "(606) 555-0158"),
  home("Cumberland", "Somerset", [7, 9], "personal", 14, 3, ["night", "short"], "Fish on Friday, cards on every other day.", "DEMO-0266", "14 Jan 2026", "2, fixed", "(606) 555-0166"),
  home("Cave Run", "Morehead", [10, 4], "family", 3, 0, ["steps", "night"], "Flat floors, wide doors, big dog.", "DEMO-0273", "30 Mar 2026", "none", "(606) 555-0173"),
  home("Laurel", "Corbin", [9, 9], "assisted", 36, 5, ["memory", "short"], "The path goes round, so nobody gets lost.", "DEMO-0281", "8 May 2026", "none", "(606) 555-0181"),
  home("Perry Fork", "Hazard", [10, 7], "family", 3, 1, ["night", "steps", "memory"], "Three neighbours looking after three neighbours.", "DEMO-0295", "25 Feb 2026", "1, fixed", "(606) 555-0195"),
];
/** The empty patch, for a home that is not on the quilt yet. */
export const PLOT: [number, number] = [5, 10];

export const fits = (h: Home, needs: Need[], free: boolean) => needs.every((n) => h.needs.includes(n)) && (!free || h.free > 0);
