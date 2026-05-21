export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  const body = await req.text();

  const openclawUrl = process.env.OPENCLAW_HOOKS_URL;
  const openclawToken = process.env.OPENCLAW_HOOKS_TOKEN;

  if (!openclawUrl || !openclawToken) {
    return new Response('Missing env vars', { status: 500 });
  }

  // Log the Read.ai signature for verification
  const signature = req.headers.get('x-read-signature') || req.headers.get('authorization') || 'none';
  console.log('Read.ai webhook received | sig:', signature.slice(0, 20), '| body:', body.slice(0, 120));

  try {
    const res = await fetch(`${openclawUrl}/hooks/agent`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openclawToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: `A Read.ai meeting just ended. Here is the webhook payload:\n\n${body}\n\nExtract the session_id from the payload, then use the readai MCP tools to fetch the full meeting transcript and action items for that session. Save a markdown summary to /data/.openclaw/workspace/atlas/meetings/ named with the session_id.`,
        name: 'readai-meeting',
        agentId: 'atlas',
        deliver: false
      }),
    });

    const text = await res.text();
    console.log('OpenClaw response:', res.status, text);
    return new Response(JSON.stringify({ ok: true, upstream: res.status }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    console.error('Failed to forward to OpenClaw:', err);
    return new Response(JSON.stringify({ ok: false, error: err.message }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
