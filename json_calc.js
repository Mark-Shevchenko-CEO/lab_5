const http = require('http');

const port = process.argv[2] || 3000;

const OPERATIONS = ['add', 'subtract', 'multiply', 'divide'];

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/json-calc') {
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

      const { a, b, operation } = parsed;

      // Missing fields -> 422
      if (a === undefined || a === null) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Missing field: a' }));
      }
      if (b === undefined || b === null) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Missing field: b' }));
      }
      if (operation === undefined || operation === null) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Missing field: operation' }));
      }

      // Type checks -> 422
      if (typeof a !== 'number') {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'a must be a number' }));
      }
      if (typeof b !== 'number') {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'b must be a number' }));
      }

      // Invalid operation -> 400
      if (!OPERATIONS.includes(operation)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid operation' }));
      }

      // Division by zero -> 400
      if (operation === 'divide' && b === 0) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Division by zero' }));
      }

      let result;
      switch (operation) {
        case 'add':      result = a + b; break;
        case 'subtract': result = a - b; break;
        case 'multiply': result = a * b; break;
        case 'divide':   result = a / b; break;
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ result }));
    });

  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});