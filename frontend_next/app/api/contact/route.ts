import { createClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "@/lib/sanity";
import { checkContact } from "./validate";

/**
 * Stores a contact message in Sanity. The write token stays on the server;
 * the old browser-side client.create() had no token and could not write.
 */
export async function POST(request: Request) {
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) {
    console.error("SANITY_WRITE_TOKEN is not set; contact form is disabled.");
    return Response.json(
      { error: "The contact form is not available right now. Please email me instead." },
      { status: 503 },
    );
  }

  const check = checkContact(await request.json().catch(() => null));
  // Pretend success so bots don't learn to skip the honeypot; nothing is stored.
  if (check.kind === "spam") return Response.json({ ok: true });
  if (check.kind === "invalid") return Response.json({ error: check.error }, { status: 400 });

  try {
    const writeClient = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
    await writeClient.create({ _type: "contact", ...check.fields });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to save contact message", error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
