// Slows down password guessing on the login forms.
//
// Every FAILED sign-in (wrong email or password) is counted for that email
// address from that network address. After 5 failures in 15 minutes, further
// attempts are refused for the rest of those 15 minutes. A successful sign-in
// clears the count. Counting per email + network address means one person
// typing a wrong password cannot lock out everyone else on the same Wi-Fi.
//
// The counts live in memory, so they reset whenever the server restarts.
// That is fine for this purpose and needs no extra database or package.

const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000;
const failures = new Map(); // key -> { count, firstAt }

// On Render the visitor's real address arrives in the X-Forwarded-For header.
const clientIp = (req) =>
  String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '')
    .split(',')[0]
    .trim();

const loginLimiter = (req, res, next) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const key = `${clientIp(req)}|${email}`;
  const now = Date.now();

  const entry = failures.get(key);
  if (entry && now - entry.firstAt > WINDOW_MS) failures.delete(key);

  const current = failures.get(key);
  if (current && current.count >= MAX_FAILURES) {
    const minutesLeft = Math.ceil((WINDOW_MS - (now - current.firstAt)) / 60000);
    return res.status(429).json({
      message: `Too many failed sign-in attempts. Please wait ${minutesLeft} minute${minutesLeft === 1 ? '' : 's'} and try again.`,
    });
  }

  // Count the attempt once we know how it ended.
  res.on('finish', () => {
    if (res.statusCode === 401) {
      const e = failures.get(key);
      if (e) e.count += 1;
      else failures.set(key, { count: 1, firstAt: Date.now() });
    } else if (res.statusCode < 400) {
      failures.delete(key);
    }
  });

  next();
};

// Drop old entries every 15 minutes so the list cannot grow forever.
setInterval(() => {
  const now = Date.now();
  for (const [key, e] of failures) if (now - e.firstAt > WINDOW_MS) failures.delete(key);
}, WINDOW_MS).unref();

module.exports = loginLimiter;
