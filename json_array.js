const http = require('http');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/json-array') {
    let body = '';

    req.on('data', chunk => { body += chunk.toString(); });

    req.on('end', () => {
      let parsed;

      try {
        parsed = JSON.parse(body);
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }

      const { numbers } = parsed;

      if (numbers === undefined || numbers === null) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Missing numbers' }));
      }

      if (!Array.isArray(numbers)) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'numbers must be an array' }));
      }

      if (numbers.some(n => typeof n !== 'number')) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'All values must be numbers' }));
      }

      const count = numbers.length;
      const sum = numbers.reduce((acc, n) => acc + n, 0);
      const average = count === 0 ? 0 : sum / count;

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ count, sum, average }));
    });

  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});