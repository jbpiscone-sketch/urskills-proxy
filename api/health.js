export default function handler(req, res) {
  res.status(200).json({
    ok: true,
    // utile pour vérifier la config côté Vercel
    env: {
      SUPABASE_URL: !!process.env.SUPABASE_URL,
      SERVICE_ROLE_KEY: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
      REPORT_BUCKET: process.env.REPORT_BUCKET || 'reports',
      PUBLIC_BASE_URL: process.env.PUBLIC_BASE_URL || null,
      REPORT_UI_BASE_URL: process.env.REPORT_UI_BASE_URL || null
    }
  });
}
