// Kept free of imports so it can be tested with plain `node --test`.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 100, email: 200, message: 5000 } as const;

/** Hidden form field that people never see; bots that fill every field fill this too. */
export const HONEYPOT_FIELD = "website";

export type ContactFields = { name: string; email: string; message: string };

export type ContactCheck =
  | { kind: "ok"; fields: ContactFields }
  | { kind: "spam" }
  | { kind: "invalid"; error: string };

/** Validates a contact form body: honeypot, required fields, email format, length limits. */
export function checkContact(body: unknown): ContactCheck {
  const data = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const text = (key: string) => (typeof data[key] === "string" ? (data[key] as string).trim() : "");

  if (text(HONEYPOT_FIELD)) return { kind: "spam" };

  const fields = { name: text("name"), email: text("email"), message: text("message") };

  if (!fields.name || !fields.email || !fields.message) {
    return { kind: "invalid", error: "Please fill in all fields." };
  }
  if (!EMAIL.test(fields.email)) {
    return { kind: "invalid", error: "Please enter a valid email address." };
  }
  for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    if (fields[key].length > LIMITS[key]) {
      return { kind: "invalid", error: `Your ${key} is too long.` };
    }
  }
  return { kind: "ok", fields };
}
