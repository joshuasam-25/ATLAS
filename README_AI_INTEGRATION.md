# ATLAS multi-model AI backend

This adds a small Node.js API that keeps the OpenRouter key on the server. The static ATLAS site must call this API; it must never contain the provider key.

## Railway variables

Required:
- `OPENROUTER_API_KEY` — secret OpenRouter key

Optional:
- `OPENROUTER_DEFAULT_MODEL` — defaults to `openai/gpt-4.1-mini`
- `ATLAS_SITE_ORIGIN` — exact deployed website origin for CORS (recommended; replace the default wildcard before public launch)
- `ATLAS_SITE_URL` — URL sent to OpenRouter for app attribution

## Endpoints

- `GET /health` — health and key-configured status (never returns the key)
- `GET /api/models` — supported model IDs
- `POST /api/chat` — one model response
- `POST /api/compare` — parallel responses from 2–3 models

Example chat body:
```json
{
  "model": "anthropic/claude-sonnet-4",
  "messages": [{"role":"user","content":"Explain federalism for a Class 10 student."}]
}
```

Example comparison body:
```json
{
  "models": ["openai/gpt-4.1-mini","anthropic/claude-sonnet-4","google/gemini-2.5-flash"],
  "messages": [{"role":"user","content":"Explain federalism for a Class 10 student."}]
}
```

## Deploy

Railway detects the root `package.json` and runs `npm start`. Set the required secret in the Railway service Variables tab. The API does not log prompts, responses, or secrets.

## Important

- Model IDs and availability/pricing can change at OpenRouter. Update the allowlist in `api/server.js` when needed.
- Comparison runs models independently; it does not automatically make models debate or verify one another. A later orchestration layer should pass anonymized outputs to a reviewer model and show provenance.
- Before public release, set a strict `ATLAS_SITE_ORIGIN`, add rate limiting and authentication, and test usage limits/billing.
