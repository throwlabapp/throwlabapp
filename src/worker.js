const PRIMARY_HOSTS = new Set(['throwlabapp.com']);

export default {
  async fetch(request, env) {
    const { pathname, hostname } = new URL(request.url);
    if (pathname === '/api' || pathname.startsWith('/api/')) {
      return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
    }
    const response = await env.ASSETS.fetch(request);
    // Any other hostname serving this site (for example signup.throwlabapp.com)
    // must not be indexed, so it does not compete with throwlabapp.com.
    if (PRIMARY_HOSTS.has(hostname)) return response;
    const out = new Response(response.body, response);
    out.headers.set('X-Robots-Tag', 'noindex, follow');
    return out;
  }
};
