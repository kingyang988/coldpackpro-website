/**
 * Compatibility endpoint for /api/send-inquiry.
 *
 * The live inquiry form sends the actual lead notification directly from the
 * browser to Web3Forms (see index.html). This Vercel Function exists so the
 * legacy API path does not fall through to the homepage fallback, and so
 * search engines receive an explicit non-200, noindex response instead of a
 * duplicate of the home page.
 */
module.exports = function handler(req, res) {
  // Never let search engines index this API path.
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    // A HEAD response must not contain a body.
    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    res.end(JSON.stringify({ success: false, message: 'Method Not Allowed' }));
    return;
  }

  // The browser has already delivered the inquiry through Web3Forms.
  // Keep the route compatible without sending a duplicate notification.
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ success: true, handledBy: 'client-web3forms' }));
};
