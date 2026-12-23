export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Starter API endpoint. Add authentication, question-bank and result APIs here.
    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        app: "Board Exam Review Center",
        message: "Cloudflare Worker is running."
      });
    }

    // Serve the review-center frontend from ./public.
    return env.ASSETS.fetch(request);
  }
};
