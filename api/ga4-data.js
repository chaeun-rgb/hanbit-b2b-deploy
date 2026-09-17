export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const GAS_URL = process.env.GAS_URL;
  if (!GAS_URL) return res.status(500).json({ error: 'GAS_URL not configured' });

  try {
    const r = await fetch(GAS_URL);
    const data = await r.json();
    res.setHeader('Cache-Control', 's-maxage=3600');
    res.status(200).json(data);
  } catch (e) {
    res.status(502).json({ error: 'Failed to fetch GA4 data', detail: e.message });
  }
}
