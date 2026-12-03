// Returns the visitor's approximate location from Vercel's edge headers.
// Used by quiz.html to count visits by country. No IP is stored or returned.
module.exports = (req, res) => {
  const h = req.headers || {};
  const dec = (v) => { try { return decodeURIComponent(v || ''); } catch (e) { return v || ''; } };
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.statusCode = 200;
  res.end(JSON.stringify({
    country: h['x-vercel-ip-country'] || '',
    region: h['x-vercel-ip-country-region'] || '',
    city: dec(h['x-vercel-ip-city'])
  }));
};
