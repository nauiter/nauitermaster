import { describe, expect, it } from "vitest";
import { contactSchema, isContactSpam } from "@/lib/contact";
const input = { name: "Visitor", email: "visitor@example.com", subject: "Hello", message: "A message", trap: "", pageUrl: "https://nauitermaster.com/en" };
describe("Contact rules", () => {
  it("trims fields and normalizes email", () => {
    const result = contactSchema.parse({ ...input, name: " Visitor ", email: " VISITOR@example.com ", message: " Message " });
    expect(result.name).toBe("Visitor"); expect(result.email).toBe("visitor@example.com"); expect(result.message).toBe("Message");
  });
  it.each(["name", "email", "message"])("requires %s", (field) => {
    expect(contactSchema.safeParse({ ...input, [field]: " " }).success).toBe(false);
  });
  it("rejects invalid email", () => { expect(contactSchema.safeParse({ ...input, email: "invalid" }).success).toBe(false); });
  it("allows no subject", () => { expect(contactSchema.parse({ ...input, subject: undefined }).subject).toBe(""); });
  it.each([["name", 100], ["subject", 150], ["message", 2000]] as const)("limits %s to %i characters", (field, length) => {
    expect(contactSchema.safeParse({ ...input, [field]: "a".repeat(length) }).success).toBe(true);
    expect(contactSchema.safeParse({ ...input, [field]: "a".repeat(length + 1) }).success).toBe(false);
  });
  it("limits email to 255 characters", () => {
    const email = `${"a".repeat(243)}@example.com`;
    expect(contactSchema.safeParse({ ...input, email }).success).toBe(true);
    expect(contactSchema.safeParse({ ...input, email: `a${email}` }).success).toBe(false);
  });
  it("marks filled honeypot as spam", () => {
    expect(isContactSpam({ trap: "bot" })).toBe(true); expect(isContactSpam({ trap: "" })).toBe(false);
  });
  it.each(["javascript:alert(1)", "https://user:password@nauitermaster.com/"])("rejects unsafe page URL %s", (pageUrl) => {
    expect(contactSchema.safeParse({ ...input, pageUrl }).success).toBe(false);
  });
});
