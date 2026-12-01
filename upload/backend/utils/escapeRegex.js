// Makes text typed by a user safe to use inside a MongoDB $regex search.
// Without this, typing a character like "(" or "*" in a search box crashes
// the request with "Regular expression is invalid". After escaping, those
// characters are matched as plain text, so "(" simply searches for "(".
module.exports = function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};
