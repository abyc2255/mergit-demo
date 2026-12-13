// Reads which issues and which bounty a pull request description points at.

/**
 * @param {string} body pull request description
 * @returns {{closes: number[], bounty: number|null}}
 */
export function parseClaim(body) {
  if (typeof body !== "string") throw new TypeError("body must be a string");

  const closes = [];
  let bounty = null;
  let inFence = false;

  for (const line of body.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    for (const match of line.matchAll(/\b(?:closes|fixes|resolves)\s+#(\d+)/gi)) {
      const n = Number(match[1]);
      if (!closes.includes(n)) closes.push(n);
    }
    if (bounty === null) {
      const match = /\bBounty:\s*#(\d+)/i.exec(line);
      if (match) bounty = Number(match[1]);
    }
  }

  return { closes, bounty };
}
