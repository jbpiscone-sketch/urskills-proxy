// GET /r/:id  -> sert le HTML public depuis Supabase Storage
export default async function handler(req, res) {
  try {
    const { id } = req.query;
    if (!id || Array.isArray(id)) return res.status(400).json({ error: "missing_id" });

    const SUPABASE_URL = process.env.SUPABASE_URL || "";
    const REPORT_BUCKET = process.env.REPORT_BUCKET || "reports";
    if (!SUPABASE_URL) return res.status(500).json({ error: "missing_SUPABASE_URL" });

    const fileUrl = `${SUPABASE_URL.replace(/\/+$/, "")}/storage/v1/object/public/${REPORT_BUCKET}/${encodeURIComponent(id)}.html`;

    const r = await fetch(fileUrl, { cache: "no-store" });
    if (!r.ok) {
      res.status(404).send(`<!doctype html><meta charset="utf-8"><body style="font-family:system-ui;padding:24px">
        <h1>404 — Report not found</h1><p>File: ${fileUrl}</p>
      </body>`);
      return;
    }

    const html = await r.text();
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(200).send(html);
  } catch (e) {
    res.status(500).send(`<!doctype html><meta charset="utf-8"><body style="font-family:system-ui;padding:24px">
      <h1>500 — Viewer error</h1><pre>${String(e?.message || e)}</pre>
    </body>`);
  }
}§
