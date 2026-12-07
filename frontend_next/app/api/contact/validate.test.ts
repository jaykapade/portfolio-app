import { test } from "node:test";
import assert from "node:assert/strict";
import { checkContact, HONEYPOT_FIELD } from "./validate.ts";

const valid = { name: "Ada", email: "ada@example.com", message: "Hello!" };

test("accepts a valid message and trims fields", () => {
  const result = checkContact({ name: "  Ada ", email: " ada@example.com", message: "Hello! " });
  assert.deepEqual(result, { kind: "ok", fields: valid });
});

test("flags the honeypot as spam", () => {
  assert.equal(checkContact({ ...valid, [HONEYPOT_FIELD]: "https://spam.example" }).kind, "spam");
});

test("rejects missing, non-text and bad input", () => {
  for (const body of [
    null,
    "not an object",
    { ...valid, name: "" },
    { ...valid, name: "   " },
    { ...valid, name: { $ne: "" } },
    { ...valid, email: "not-an-email" },
    { ...valid, message: "x".repeat(5001) },
    { ...valid, name: "x".repeat(101) },
  ]) {
    assert.equal(checkContact(body).kind, "invalid", JSON.stringify(body)?.slice(0, 60));
  }
});

test("accepts a message right at the length limit", () => {
  assert.equal(checkContact({ ...valid, message: "x".repeat(5000) }).kind, "ok");
});
