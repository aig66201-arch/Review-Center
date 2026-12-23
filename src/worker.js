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

    // Serve public/index.html and other static assets instead of returning
    // a default Hello World response.
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Static assets binding is not configured. Check wrangler.toml.", {
      status: 500,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
};
