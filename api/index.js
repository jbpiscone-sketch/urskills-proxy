export default function handler(req, res) {
  res.status(200).send(
    'Urskills viewer is running. Try: GET /api/health or /api/r/<individual_id>'
  );
}
