// Cloudflare Worker: visitor counter for the homepage globe.
// Bind a KV namespace as VISITS. Deploy, then set SITE.visitors.endpoint in data.js
// to this worker's URL (no trailing slash).
//
// Protocol:
//   POST /hit   -> counts this visit (once per IP per 30 min), returns stats
//   GET  /stats -> returns stats without counting
// Response: { total, today, places:[{city,country,lat,lon,n}], recent:[{id,t,city,country,lat,lon}], you }

const MAX_RECENT = 40;
const DEDUP_TTL = 1800; // 30 minutes

function geo(request) {
  const cf = request.cf || {};
  const lat = Number(cf.latitude);
  const lon = Number(cf.longitude);
  return {
    city: cf.city || '',
    country: (cf.country || '').toUpperCase(),
    lat: Number.isFinite(lat) ? lat : null,
    lon: Number.isFinite(lon) ? lon : null,
  };
}

function placeKey(p) { return `${p.city}|${p.country}|${p.lat}|${p.lon}`; }

async function loadData(kv) {
  const raw = await kv.get('data');
  if (!raw) return { total: 0, today: 0, todayDate: '', places: {}, recent: [], id: 0 };
  try { return JSON.parse(raw); } catch { return { total: 0, today: 0, todayDate: '', places: {}, recent: [], id: 0 }; }
}

async function saveData(kv, data) { await kv.put('data', JSON.stringify(data)); }

async function hashIp(ip) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip || ''));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

function todayUtc() { return new Date().toISOString().slice(0, 10); }

function respond(data, you) {
  const places = Object.values(data.places || {}).map(p => ({ city: p.city, country: p.country, lat: p.lat, lon: p.lon, n: p.n }));
  return {
    total: data.total,
    today: data.today,
    places,
    recent: data.recent,
    you: you && Number.isFinite(you.lat) && Number.isFinite(you.lon) ? you : null,
  };
}

export default {
  async fetch(request, env) {
    const kv = env.VISITS;
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const you = geo(request);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors() });
    }

    if (path === '/stats' && request.method === 'GET') {
      const data = await loadData(kv);
      // reset today if date rolled over
      if (data.todayDate !== todayUtc()) { data.today = 0; data.todayDate = todayUtc(); await saveData(kv, data); }
      return json(respond(data, you));
    }

    if (path === '/hit' && request.method === 'POST') {
      const ip = request.headers.get('cf-connecting-ip') || '';
      const ipHash = await hashIp(ip);
      const dedupKey = `v:${ipHash}`;
      const already = await kv.get(dedupKey);

      const data = await loadData(kv);
      if (data.todayDate !== todayUtc()) { data.today = 0; data.todayDate = todayUtc(); }

      if (!already) {
        const s = geo(request);
        if (s.lat !== null && s.lon !== null) {
          const key = placeKey(s);
          if (!data.places[key]) data.places[key] = { city: s.city, country: s.country, lat: s.lat, lon: s.lon, n: 0 };
          data.places[key].n += 1;
        }
        data.total += 1;
        data.today += 1;
        data.id += 1;
        const v = { id: data.id, t: Date.now(), city: you.city, country: you.country, lat: you.lat, lon: you.lon };
        data.recent.unshift(v);
        if (data.recent.length > MAX_RECENT) data.recent.length = MAX_RECENT;
        await kv.put(dedupKey, '1', { expirationTtl: DEDUP_TTL });
      }

      await saveData(kv, data);
      return json(respond(data, you));
    }

    return new Response('Not found', { status: 404, headers: cors() });
  },
};

function cors() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

function json(obj) {
  return new Response(JSON.stringify(obj), { status: 200, headers: { 'Content-Type': 'application/json', ...cors() } });
}
