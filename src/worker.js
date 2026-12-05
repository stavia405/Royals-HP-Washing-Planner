export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const h = new Headers(res.headers);
    const p = new URL(request.url).pathname;
    if (!h.get("content-type") && (p.endsWith("/") || p.endsWith(".html"))) h.set("content-type", "text/html; charset=utf-8");
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  }
};
