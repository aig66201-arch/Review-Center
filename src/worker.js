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

    if (!env.ASSETS) {
      return new Response(
        "ReviewHub assets are not configured. Run `npx wrangler deploy` from the folder containing wrangler.toml.",
        { status: 500, headers: { "content-type": "text/plain; charset=utf-8" } }
      );
    }

    // Cloudflare Workers Static Assets: explicitly map the site root to index.html.
    if (url.pathname === "/" || url.pathname === "") {
      const indexUrl = new URL("/index.html", request.url);
      return env.ASSETS.fetch(new Request(indexUrl, request));
    }

    return env.ASSETS.fetch(request);
  }
};
