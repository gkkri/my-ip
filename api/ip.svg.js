export default function handler(req, res) {
  const forwarded = req.headers["x-forwarded-for"];
  const rawIp =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim() ||
    req.headers["x-real-ip"] ||
    req.socket?.remoteAddress ||
    "0.0.0.0";

  const escapeXml = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));

  const ip = escapeXml(rawIp);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="220" viewBox="0 0 640 220">
  <defs>
    <radialGradient id="glow" cx="50%" cy="15%" r="60%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#070b14" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="640" height="220" rx="24" fill="#070b14" />
  <rect x="0" y="0" width="640" height="220" rx="24" fill="url(#glow)" />
  <rect x="24" y="24" width="592" height="172" rx="20" fill="#0d1526" stroke="#38bdf8" stroke-opacity="0.32" stroke-width="1.5" />
  <circle cx="320" cy="64" r="6" fill="#38bdf8" />
  <text x="320" y="124" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="42" font-weight="700" letter-spacing="2">${ip}</text>
  <text x="320" y="162" text-anchor="middle" fill="#38bdf8" font-family="sans-serif" font-size="14" letter-spacing="3">LIVE IP</text>
</svg>`.trim();

  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.status(200).send(svg);
}
