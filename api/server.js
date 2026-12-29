'use strict';

const http = require('node:http');

const PORT = Number(process.env.PORT || 3000);
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const DEFAULT_MODEL = process.env.OPENROUTER_DEFAULT_MODEL || 'openai/gpt-4.1-mini';
const SITE_ORIGIN = process.env.ATLAS_SITE_ORIGIN || '*';
const MAX_BODY_BYTES = 256 * 1024;
const MAX_OUTPUT_TOKENS = 1800;
const ALLOWED_MODELS = new Set([
  'openai/gpt-4.1-mini',
  'openai/gpt-4.1',
  'anthropic/claude-sonnet-4',
  'anthropic/claude-3.7-sonnet',
  'google/gemini-2.5-flash',
  'google/gemini-2.5-pro'
]);

function send(res, status, data) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff'
  });
  res.end(JSON.stringify(data));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Request body too large'), { status: 413 }));
        req.destroy();
      }
    });
    req.on('end', () => {
      try { resolve(JSON.parse(raw || '{}')); }
      catch { reject(Object.assign(new Error('Invalid JSON body'), { status: 400 })); }
    });
    req.on('error', reject);
  });
}

async function askModel({ model, messages, temperature }) {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${OPENROUTER_API_KEY}`,
      'content-type': 'application/json',
      'HTTP-Referer': process.env.ATLAS_SITE_URL || 'https://atlas.example',
      'X-Title': 'ATLAS Learning Studio'
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: Number.isFinite(temperature) ? Math.min(1, Math.max(0, temperature)) : 0.3,
      max_tokens: MAX_OUTPUT_TOKENS
    }),
    signal: AbortSignal.timeout(60000)
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = payload?.error?.message || `Model provider returned HTTP ${response.status}`;
    throw Object.assign(new Error(message), { status: response.status >= 500 ? 502 : 400 });
  }
  return {
    model: payload.model || model,
    content: payload.choices?.[0]?.message?.content || '',
    usage: payload.usage || null
  };
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin;
  res.setHeader('access-control-allow-origin', SITE_ORIGIN === '*' ? '*' : SITE_ORIGIN);
  res.setHeader('vary', 'Origin');
  res.setHeader('access-control-allow-methods', 'GET, POST, OPTIONS');
  res.setHeader('access-control-allow-headers', 'content-type, authorization');
  if (req.method === 'OPTIONS') return send(res, 204, {});
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/health') {
    return send(res, 200, { ok: true, service: 'atlas-ai-api', keyConfigured: Boolean(OPENROUTER_API_KEY) });
  }
  if (req.method === 'GET' && url.pathname === '/api/models') {
    return send(res, 200, { defaultModel: DEFAULT_MODEL, models: [...ALLOWED_MODELS] });
  }
  if (req.method !== 'POST' || !['/api/chat', '/api/compare'].includes(url.pathname)) {
    return send(res, 404, { error: 'Route not found' });
  }
  if (!OPENROUTER_API_KEY) return send(res, 503, { error: 'OPENROUTER_API_KEY is not configured on the server' });

  try {
    const body = await readJson(req);
    const messages = Array.isArray(body.messages) ? body.messages : null;
    if (!messages || messages.length < 1 || messages.length > 30 ||
        messages.some(m => !m || !['system', 'user', 'assistant'].includes(m.role) || typeof m.content !== 'string' || m.content.length > 20000)) {
      return send(res, 400, { error: 'Provide 1–30 valid chat messages. Each message needs a supported role and text content.' });
    }

    if (url.pathname === '/api/chat') {
      const model = typeof body.model === 'string' && ALLOWED_MODELS.has(body.model) ? body.model : DEFAULT_MODEL;
      const result = await askModel({ model, messages, temperature: body.temperature });
      return send(res, 200, result);
    }

    const requested = Array.isArray(body.models) ? body.models.slice(0, 3) : [];
    const models = [...new Set(requested.filter(m => typeof m === 'string' && ALLOWED_MODELS.has(m)))];
    if (models.length < 2) return send(res, 400, { error: 'Comparison requires at least two supported model IDs.' });
    const results = await Promise.all(models.map(async model => {
      try { return { ok: true, ...await askModel({ model, messages, temperature: body.temperature }) }; }
      catch (error) { return { ok: false, model, error: error.message }; }
    }));
    return send(res, 200, { results });
  } catch (error) {
    const status = error.status || 502;
    return send(res, status, { error: status >= 500 ? 'The AI provider request failed. Check the backend logs and provider status.' : error.message });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`ATLAS AI API listening on ${PORT}`);
});
