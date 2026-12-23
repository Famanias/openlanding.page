import { describe, expect, it } from "vitest";
import { INITIAL_QUIZ, formatPhone, quizReducer, validateContact, type Contact } from "./quizState";

const contact: Contact = { name: "Dana Reyes", email: "dana@example.com", phone: "", sms: false };

describe("quizReducer", () => {
  it("advances when a goal and a score range are chosen", () => {
    let s = quizReducer(INITIAL_QUIZ, { type: "goal", value: "home" });
    expect(s).toMatchObject({ step: 1, goal: "home", direction: 1 });
    s = quizReducer(s, { type: "range", value: "580-669" });
    expect(s).toMatchObject({ step: 2, range: "580-669" });
  });
  it("toggles items and lets 'not sure' stand alone", () => {
    let s = quizReducer(INITIAL_QUIZ, { type: "item", value: "late" });
    s = quizReducer(s, { type: "item", value: "medical" });
    expect(s.items).toEqual(["late", "medical"]);
    s = quizReducer(s, { type: "item", value: "unsure" });
    expect(s.items).toEqual(["unsure"]);
    s = quizReducer(s, { type: "item", value: "late" });
    expect(s.items).toEqual(["late"]);
    s = quizReducer(s, { type: "item", value: "late" });
    expect(s.items).toEqual([]);
  });
  it("refuses to pass the items step empty", () => {
    const at2 = { ...INITIAL_QUIZ, step: 2 };
    expect(quizReducer(at2, { type: "next" })).toMatchObject({ step: 2, itemsError: true });
    expect(quizReducer({ ...at2, items: ["late"] }, { type: "next" })).toMatchObject({ step: 3, itemsError: false });
  });
  it("marks the quiz as submitted and then ignores further moves", () => {
    const s = quizReducer({ ...INITIAL_QUIZ, step: 3 }, { type: "submitted" });
    expect(s).toMatchObject({ step: 3, submitted: true });
    expect(quizReducer(s, { type: "back" })).toBe(s);
  });
  it("goes back without losing answers and stops at the first step", () => {
    const s = quizReducer({ ...INITIAL_QUIZ, step: 1, goal: "auto" }, { type: "back" });
    expect(s).toMatchObject({ step: 0, goal: "auto", direction: -1 });
    expect(quizReducer(s, { type: "back" }).step).toBe(0);
  });
});

describe("validateContact", () => {
  it("accepts a name and email with no phone", () => {
    expect(validateContact(contact)).toEqual({});
  });
  it("requires a phone number only when texts are requested", () => {
    expect(validateContact({ ...contact, sms: true }).phone).toBeTruthy();
    expect(validateContact({ ...contact, sms: true, phone: "(512) 555-0142" })).toEqual({});
  });
  it("rejects a malformed phone or email", () => {
    expect(validateContact({ ...contact, phone: "555-01" }).phone).toBeTruthy();
    expect(validateContact({ ...contact, email: "dana@" }).email).toBeTruthy();
    expect(validateContact({ ...contact, name: " " }).name).toBeTruthy();
  });
});

it("formats US numbers as they are typed, dropping a leading 1", () => {
  expect(formatPhone("512")).toBe("512");
  expect(formatPhone("512555")).toBe("(512) 555");
  expect(formatPhone("+1 512 555 0142")).toBe("(512) 555-0142");
  expect(formatPhone("51255501429999")).toBe("(512) 555-0142");
});
