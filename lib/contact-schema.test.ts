/**
 * The contact form's validation rules (shared by the client form and the
 * server action). Run: `npm test`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { contactSchema } from "./contact-schema.ts";

const valid = {
  name: "Ada",
  email: "ada@example.com",
  budget: "Let's discuss",
  projectType: "Other",
  message: "We need a voice agent that books appointments for clinics.",
  website: "",
};

test("accepts a complete inquiry", () => {
  assert.equal(contactSchema.safeParse(valid).success, true);
});

test("honeypot is optional", () => {
  const rest: Partial<typeof valid> = { ...valid };
  delete rest.website;
  assert.equal(contactSchema.safeParse(rest).success, true);
});

test("each rule reports its own friendly message", () => {
  const cases: [keyof typeof valid, string, string][] = [
    ["name", "A", "Please tell me your name."],
    ["email", "not-an-email", "Enter a valid email address."],
    ["budget", "", "Pick a budget range."],
    ["projectType", "", "Pick a project type."],
    ["message", "too short", "Give me at least a couple of sentences about the project."],
  ];
  for (const [field, value, message] of cases) {
    const r = contactSchema.safeParse({ ...valid, [field]: value });
    assert.equal(r.success, false, field);
    assert.equal(r.error?.issues[0]?.message, message, field);
    assert.deepEqual(r.error?.issues[0]?.path, [field]);
  }
});
