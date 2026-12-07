import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "./types";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";

/** Read-only public client, safe to use in the browser. */
export const client = createClient({ projectId, dataset, apiVersion, useCdn: true });

const builder = createImageUrlBuilder(client);

/** Modern formats (WebP/AVIF), never upscaled; callers set .width() for the slot. */
export const urlFor = (source: SanityImageSource) =>
  builder.image(source).auto("format").fit("max");
