export const config = { runtime: 'edge' };
export default async function handler(req) {
  return new Response(JSON.stringify({ ok: true, service: 'readai-webhook-relay', ts: Date.now() }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
