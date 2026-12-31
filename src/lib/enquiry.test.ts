import { describe, expect, it } from "vitest";

import { contactSchema } from "./enquiry";

const valid = { name: "Ali Raza", phone: "0305 2730962", email: "Ali@Example.com", course: "Class 9", message: "" };

describe("contactSchema", () => {
  it.each(["0305 2730962", "+92 305-2730962", "923052730962", "03052730962"])("accepts and normalises %s", (phone) => {
    const result = contactSchema.safeParse({ ...valid, phone });
    expect(result.success && result.data.phone).toBe("03052730962");
  });

  it.each(["12345", "0305273096", "abc", "021-1234567", "03052730962999"])("rejects phone %s", (phone) => {
    expect(contactSchema.safeParse({ ...valid, phone }).success).toBe(false);
  });

  it("accepts Urdu and hyphenated names, rejects digits and markup", () => {
    expect(contactSchema.safeParse({ ...valid, name: "علی رضا" }).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, name: "Abdur-Rafay" }).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, name: "Ali123" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, name: "<b>x</b>" }).success).toBe(false);
  });

  it("lowercases email and requires a course", () => {
    const result = contactSchema.safeParse(valid);
    expect(result.success && result.data.email).toBe("ali@example.com");
    expect(contactSchema.safeParse({ ...valid, course: "" }).success).toBe(false);
  });
});
