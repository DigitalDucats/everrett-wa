// Call button counter: records time, page and which button. Nothing about the visitor.
export async function onRequest({ request, env, waitUntil }) {
  const u = new URL(request.url), q = u.searchParams;
  if (q.get("e") === "call" && env.TAPS) {
    const rec = { e: "call", w: (q.get("w") || "").slice(0, 40), p: (q.get("p") || "").slice(0, 200) };
    const key = u.hostname + "/" + new Date().toISOString() + "-" + crypto.randomUUID().slice(0, 4);
    waitUntil(env.TAPS.put(key, JSON.stringify(rec), { metadata: rec }).catch(() => {}));
  }
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
