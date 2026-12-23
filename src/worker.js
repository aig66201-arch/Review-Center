export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        service: "ReviewHub Board Exam Review Center",
        timestamp: new Date().toISOString()
      });
    }

    // Only /api/* is configured to run through this Worker first.
    // Static pages and assets are served directly by Cloudflare Assets.
    return Response.json(
      { ok: false, error: "API endpoint not found" },
      { status: 404 }
    );
  }
};
