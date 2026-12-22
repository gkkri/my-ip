export default function handler(req, res) {
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim() ||
    req.headers["x-real-ip"] ||
    req.socket?.remoteAddress ||
    "알 수 없음";

  const html = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>내 IP 확인</title>
  <style>
    body {
      margin: 0;
      height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background: #0f172a;
      color: #ffffff;
      font-family: -apple-system, sans-serif;
    }
    .label {
      color: #94a3b8;
      font-size: 18px;
      margin-bottom: 12px;
    }
    .ip {
      font-size: 42px;
      font-weight: bold;
      letter-spacing: 1px;
      font-family: monospace;
      background: #1e293b;
      padding: 20px 32px;
      border-radius: 16px;
      border: 2px solid #334155;
    }
  </style>
</head>
<body>
  <div class="label">현재 접속 중인 당신의 IP</div>
  <div class="ip">${ip}</div>
</body>
</html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.status(200).send(html);
}
