const http = require('node:http');
const { DatabaseSync } = require('node:sqlite');
const { readFileSync } = require('node:fs');
const page = readFileSync(__dirname + '/index.html');

function createApp(path) {
  const db = new DatabaseSync(path);
  db.exec("CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY, product TEXT NOT NULL, created TEXT DEFAULT CURRENT_TIMESTAMP)");
  const insert = db.prepare('INSERT INTO orders(product) VALUES (?)');
  const list = db.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 30');
  const count = db.prepare('SELECT COUNT(*) AS n FROM orders');
  let rejected = 0;
  const server = http.createServer((req, res) => {
    function send(status, body, type = 'application/json') {
      res.writeHead(status, {'Content-Type': type + '; charset=utf-8', 'Cache-Control':'no-store'});
      res.end(type === 'application/json' ? JSON.stringify(body) : body);
    }
    try {
      const url = new URL(req.url, 'http://localhost');
      const route = req.method + ' ' + url.pathname;
      switch (route) {
        case 'GET /': return send(200, page, 'text/html');
        case 'GET /health':
          count.get();
          return send(200, {status:'ok'});
        case 'GET /metrics':
          return send(200, '# TYPE lab_orders gauge\nlab_orders ' + count.get().n +
            '\n# TYPE lab_rejected_total counter\nlab_rejected_total ' + rejected + '\n', 'text/plain');
        case 'GET /orders': return send(200, list.all());
        case 'POST /orders': {
          const product = url.searchParams.get('product');
          if (!['Espresso','Latte','Mocha'].includes(product) || req.headers['x-order-lab'] !== '1') {
            rejected++;
            return send(400, {error:'Invalid order'});
          }
          const id = insert.run(product).lastInsertRowid;
          const event = {type:'order.created',id,product};
          console.log(JSON.stringify(event));
          return send(201, event);
        }
        default: return send(404, {error:'Not found'});
      }
    } catch (error) {
      console.error(error.message);
      send(500, {error:'Internal error'});
    }
  });
  server.on('close', () => db.close());
  return server;
}
module.exports = createApp;
if (require.main === module) {
  createApp(process.env.DB_PATH || __dirname + '/orders.db')
    .listen(Number(process.env.PORT || 8090), process.env.HOST || '127.0.0.1');
}
