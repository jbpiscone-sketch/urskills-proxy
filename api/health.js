export default function handler(req, res) {
  res.status(200).json({
    ok: true,
    viewerBase: process.env.PUBLIC_BASE_URL || "https://urskills.vercel.app",
    supabase: !!process.env.SUPABASE_URL,
    bucket: process.env.REPORT_BUCKET || "reports",
    time: new Date().toISOString()
  });
}
