// Vercel Serverless Function — HTML viewer
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const REPORT_BUCKET = process.env.REPORT_BUCKET || 'reports';

// Helper: fetch via signed URL and return HTML
async function getHtmlFromStorage(path) {
  const supa = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, { auth: { persistSession: false } });

  // 1) créer une URL signée courte
  const { data, error } = await supa.storage.from(REPORT_BUCKET).createSignedUrl(path, 60);
  if (error || !data?.signedUrl) return { ok: false, status: 404 };

  // 2) télécharger le contenu HTML et le renvoyer avec le bon content-type
  const r = await fetch(data.signedUrl);
  if (!r.ok) return { ok: false, status: 404 };
  const html = await r.text();
  return {
    ok: true,
    resp: new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=60'
      }
    })
  };
}

export default async function handler(req, res) {
  try {
    const { id } = req.query || {};
    if (!id) return res.status(400).send('Missing id');

    // Nos rapports sont stockés comme "{uuid}.html"
    const path = `${id}.html`;

    const out = await getHtmlFromStorage(path);
    if (!out.ok) return res.status(out.status).send('Not found');

    // Vercel (Node API) attend un stream/texte
    const html = await out.resp.text();
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=60');
    return res.status(200).send(html);
  } catch (e) {
    console.error(e);
    return res.status(500).send('Viewer error');
  }
}
