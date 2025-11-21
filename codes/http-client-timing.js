const http = require('http');
const urls = new Array(100).fill(0).map((_, i) => `http://localhost:3000/?q=${i}`);

function request(url) {
  const t0 = Date.now();
  http.get(url, res => {
    res.on('data', () => {}); // drain
    res.on('end', () => console.log('done', url, Date.now() - t0, 'ms'));
  });
}

urls.forEach(request);
