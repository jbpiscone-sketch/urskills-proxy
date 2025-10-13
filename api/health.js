export default async function handler(req, res) {
  try {
    const url = process.env.SUPABASE_URL || "";
    const bucket = process.env.REPORT_BUCKET || "";
    res.status(200).json({ ok: true, env: { SUPABASE_URL: !!url, REPORT_BUCKET: bucket } });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e?.message || e) });
  }
}
