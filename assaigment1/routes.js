const fs = require('fs')

const requestHandler = (req, res) => {
  const url = req.url
  const method = req.method

  // API: returns a flower as a STRING (plain text)
  if (url.startsWith('/api/flower') && method === 'GET') {
    const flower =
` ──────██────────────██
───███▓▓█─██────██─█▓▓███
──█▒▒█▓▓██▒▒█──█▒▒██▓▓█▒▒█
──█▒▒███░█▒▒████▒▒█░███▒▒█
─████░░░░░███▓▓███░░░░░███​█
█▓▓█░░░░░░░░█▓▓█░░░░░░░░█▓​▓█
█▓▓█░░░░░░░░░██░░░░░░░░░█▓​▓█
─██░░░░░░░░░░░░░░░░░░░░░░█​█
█▒▒█░░▄██▄██▄░░▄██▄██▄░░█▒​▒█
█▒▒█░░▀██▄██▀░░▀██▄██▀░░█▒​▒█
─████░░░▀█▀░░░░░░▀█▀░░░███​█
──█▓▓█░░░░░░░░░░░░░░░░░█▓▓​█
──█▓▓█░░▀▄▄▄▄▄▄▄▄▄▄▀░░░█▓▓​█
───████░░░▄▄▄▄▄▄▄▄♥░░████
────█▒▒█░░░░░░░░░░░░█▒▒█
────█▒▒███░░░░░░░░███▒▒█
─────███▓▓█░░░░░░█▓▓███
───────█▓▓███░░███▓▓█
────────███▒▒██▒▒███
──────────█▒▒██▒▒█
───────────██▓▓██
────────────█▓▓█
─────────────██

  `

    res.statusCode = 200
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    return res.end(flower)
  }

  // Page that fetches the flower string from the API
  if (url === '/' && method === 'GET') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    return res.end(`
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { background:#0f172a; color:#e2e8f0; font-family: system-ui; display:grid; place-items:center; height:100vh; }
            pre  { font-size: 18px; line-height: 1.1; padding: 16px 18px; border:1px solid rgba(255,255,255,.15); border-radius: 12px; background: rgba(255,255,255,.06); }
            button { margin-top: 12px; padding:10px 14px; border-radius:10px; border:0; cursor:pointer; font-weight:700; }
          </style>
        </head>
        <body>
          <div>
            <pre id="flower">Loading flower...</pre>
            <button id="reload">New flower</button>
          </div>

          <script>
            async function loadFlower() {
              const res = await fetch('/api/flower')
              const text = await res.text()
              document.getElementById('flower').textContent = text
            }
            document.getElementById('reload').addEventListener('click', loadFlower)
            loadFlower()
          </script>
        </body>
      </html>
    `)
  }

  res.statusCode = 404
  res.end('Not found')
}

module.exports = requestHandler
