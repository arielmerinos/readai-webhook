# readai-webhook

Stable webhook relay: Read.ai → OpenClaw Atlas.

## Endpoints
- `POST /webhook` — receives Read.ai meeting-end events, forwards to OpenClaw
- `GET /health` — health check

## Env vars
- `OPENCLAW_HOOKS_URL` — OpenClaw gateway public URL
- `OPENCLAW_HOOKS_TOKEN` — OpenClaw hooks bearer token
