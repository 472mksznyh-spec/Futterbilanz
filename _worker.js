const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type,x-app-token", "Access-Control-Allow-Methods": "POST,OPTIONS" };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "content-type": "application/json" } });
const PROMPT = 'Das Bild zeigt einen Futterplan (Rationsübersicht) eines Milchviehbetriebs. Lies Tiergruppe, Tieranzahl und alle Futtermittel mit kg Frischmasse je Kuh und Tag sowie den TM-Gehalt in Prozent aus. Antworte NUR mit JSON in dieser Form: {"group":"","cows":0,"positions":[{"feed":"","qty_fm":0,"dm":null}]}. Unleserliches weglassen, nichts erfinden.';
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname !== "/api/parse") return env.ASSETS.fetch(req);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (req.method !== "POST") return J({ error: "method" }, 405);
    if (env.APP_TOKEN && req.headers.get("x-app-token") !== env.APP_TOKEN) return J({ error: "token" }, 401);
    let b; try { b = await req.json(); } catch (e) { return J({ error: "json" }, 400); }
    const image = b && b.image;
    if (!image || image.length > 6e6) return J({ error: "image" }, 400);
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: env.MODEL || "claude-sonnet-5-5", max_tokens: 1500,
        messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: image } }, { type: "text", text: PROMPT }] }] })
    });
    if (!r.ok) return J({ error: "upstream" }, 502);
    const j = await r.json();
    const t = (j.content || []).map(c => c.text || "").join("");
    try { return J(JSON.parse(t.replace(/```json|```/g, "").trim())); } catch (e) { return J({ error: "parse" }, 422); }
  }
};
