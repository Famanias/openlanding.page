import type { BureauId } from "../overlay/report";

export type StoryId = "home" | "refinance" | "auto";

export type Story = {
  id: StoryId;
  label: string;
  who: string;
  steps: { day: string; title: string; body: string }[];
};

/**
 * SAMPLE CONTENT. These are invented to show the layout, and the page labels them as samples.
 * Before launch, replace them with documented client results you have written permission to use, then remove the labels.
 */
export const STORIES: Story[] = [
  {
    id: "home",
    label: "Buying a home",
    who: "First-time buyer, conventional loan",
    steps: [
      { day: "Day 1", title: "Reports compared", body: "Five lines didn't match across the three bureaus." },
      { day: "Day 6", title: "Disputes sent", body: "Five letters, each with its own evidence." },
      { day: "Day 38", title: "Bureaus replied", body: "Three deleted, one corrected, one verified and kept." },
      { day: "Day 74", title: "Lender rechecked", body: "The loan officer pulled updated reports." },
      { day: "Day 81", title: "Approved", body: "30-year fixed, with an offer accepted the same week." },
    ],
  },
  {
    id: "refinance",
    label: "Refinancing",
    who: "Homeowner, rate and term refinance",
    steps: [
      { day: "Day 1", title: "Reports compared", body: "A paid collection still showed a balance at one bureau." },
      { day: "Day 4", title: "Dispute sent", body: "One letter, with the payoff receipt attached." },
      { day: "Day 29", title: "Bureau replied", body: "The balance was corrected to zero." },
      { day: "Day 52", title: "Approved", body: "The refinance closed with the original lender." },
    ],
  },
  {
    id: "auto",
    label: "Financing a car",
    who: "Commuter, used-car loan",
    steps: [
      { day: "Day 1", title: "Reports compared", body: "Two inquiries and one address belonged to someone else." },
      { day: "Day 5", title: "Disputes sent", body: "Three letters and an identity theft report." },
      { day: "Day 33", title: "Bureaus replied", body: "All three lines were deleted." },
      { day: "Day 40", title: "Approved", body: "Financed through a local credit union." },
    ],
  },
];

export const LETTERS: { bureau: BureauId; name: string; item: string; result: string; body: string }[] = [
  { bureau: "experian", name: "Experian", item: "Hard inquiry", result: "Deleted", body: "We could not verify that this inquiry was authorized. It has been removed from your file." },
  { bureau: "transunion", name: "TransUnion", item: "Collection account", result: "Deleted", body: "The company that reported this account did not confirm the balance. It has been removed from your file." },
  { bureau: "equifax", name: "Equifax", item: "Previous address", result: "Deleted", body: "This address does not belong to you. It has been removed from your file." },
];
