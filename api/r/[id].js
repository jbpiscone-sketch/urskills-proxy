export const config = { runtime: "edge" };

export default async function handler(req) {
  try {
    const { pathname } = new URL(req.url);
    const id = pathname.split("/").pop();
    if (!id) return new Response("Missing id", { status: 400 });

    const SUPABASE_URL = process.env.SUPABASE_URL || "";
    const REPORT_BUCKET = process.env.REPORT_BUCKET || "reports";
    if (!SUPABASE_URL) return new Response("Missing SUPABASE_URL", { status: 500 });

    const storageUrl = `${SUPABASE_URL.replace(/\/+$/,"")}/storage/v1/object/public/${REPORT_BUCKET}/${encodeURIComponent(id)}.html`;

    const r = await fetch(storageUrl, { redirect: "follow" });
    if (!r.ok) {
      return new Response(
        `Not found in storage: ${storageUrl} (status ${r.status})`,
        { status: 404, headers: { "Content-Type": "text/plain" } }
      );
    }

    // Proxy le HTML tel quel
    const html = await r.text();
    return new Response(html, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=60"
      }
    });
  } catch (e) {
    return new Response(`Viewer error: ${String(e?.message || e)}`, { status: 500 });
  }
}
