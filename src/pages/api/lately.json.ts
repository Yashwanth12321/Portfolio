import type { APIRoute } from "astro";

import { loadLately } from "@/lib/load-lately";

export const prerender = false;

/** Vercel keeps an answer for ten minutes, and serves the old one while it fetches the next. */
export const GET: APIRoute = async () => {
  try {
    return Response.json(await loadLately(), {
      headers: { "Cache-Control": "public, max-age=0, s-maxage=600, stale-while-revalidate=86400" },
    });
  } catch (error) {
    console.error("Lately:", error instanceof Error ? error.message : "unknown error");
    return Response.json(
      { error: "GitHub is unavailable" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
};
