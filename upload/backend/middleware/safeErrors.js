// Checks every server-error reply (status 500 and above) before it reaches the browser.
//
// 1. A wrong or broken ID in a link (for example /api/emergency/abc) makes
//    MongoDB fail with "Cast to ObjectId failed". That is not a server fault:
//    the thing simply does not exist, so the reply becomes a proper 404.
// 2. Technical error text (the "error" field) is removed from the reply, so
//    visitors never see internal details. It is still printed to the server
//    log, so it shows up in Render's Logs tab for debugging.

const NOT_FOUND = /Cast to ObjectId failed|must be a 24 character hex string/i;

const safeErrors = (req, res, next) => {
  const originalJson = res.json.bind(res);

  res.json = (body) => {
    if (res.statusCode >= 500 && body && typeof body === 'object' && !Array.isArray(body) && 'error' in body) {
      const detail = String(body.error);
      console.error(`[${req.method} ${req.originalUrl}] ${detail}`);

      if (NOT_FOUND.test(detail)) {
        res.status(404);
        return originalJson({ message: 'Not found' });
      }

      const { error, ...safeBody } = body;
      return originalJson(safeBody);
    }
    return originalJson(body);
  };

  next();
};

module.exports = safeErrors;
