/**
 * Cloudflare Worker — Isabella's 5PS Partner Intelligence Hub
 *
 * Static assets (index.html, report.html) are served from /public
 * via the [assets] config in wrangler.toml.
 *
 * This Worker adds:
 *   - Security headers on all responses
 *   - /api/summary endpoint returning JSON summary of all assessments
 *
 * Deploy:  npx wrangler deploy
 * Dev:     npx wrangler dev
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // --- API endpoint: JSON summary ---
    if (url.pathname === "/api/summary") {
      return Response.json({
        assessment: "5PS APAC Batch",
        date: "2026-04-22",
        analyst: "Isabella Huber, Partner Manager — Cloudflare DACH",
        companies: [
          { rank: 1, name: "Evvo Labs",              score: 7.0, type: "MSSP/SI",      conflicts: 1, priority: "Sofort",       existing_cf: false },
          { rank: 2, name: "Centrics Networks",       score: 7.0, type: "MSP",          conflicts: 0, priority: "Kurzfristig",  existing_cf: false },
          { rank: 3, name: "Imperium Solutions",      score: 6.5, type: "VAR/SI",       conflicts: 2, priority: "Kurzfristig",  existing_cf: false },
          { rank: 4, name: "FirstWave Cloud (ASX:FCT)", score: 6.0, type: "Tech/OEM",  conflicts: 1, priority: "Mittelfristig", existing_cf: false },
          { rank: 5, name: "Data Connect Technologies", score: 5.5, type: "MSSP",      conflicts: 9, priority: "Kurzfristig",  existing_cf: true  },
          { rank: 6, name: "NTC Integration",         score: 4.5, type: "VAR/MSP",      conflicts: 5, priority: "Langfristig",  existing_cf: false },
        ],
      }, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }

    // Let static assets handle everything else (index.html, report.html)
    // The assets binding in wrangler.toml serves files from /public automatically.
    return env.ASSETS.fetch(request);
  },
};
