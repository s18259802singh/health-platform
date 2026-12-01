// Basic security headers on every API response.
// - nosniff: browsers must not guess a different content type
// - DENY framing: the API cannot be embedded in another site's page
// - no-referrer: API URLs are not leaked to other sites
// - Express's "X-Powered-By" header is removed in server.js so the server
//   software is not advertised.

const securityHeaders = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  next();
};

module.exports = securityHeaders;
