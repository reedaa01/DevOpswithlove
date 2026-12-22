const assert = require('node:assert/strict');
const createApp = require('./server');
const server = createApp(':memory:');
server.listen(0,'127.0.0.1',async () => {
  const get = (path,options) => fetch('http://127.0.0.1:'+server.address().port+path,options);
  try {
    assert.match(await (await get('/')).text(),/Espresso/);
    assert.equal((await get('/health')).status,200);
    const post = {method:'POST',headers:{'X-Order-Lab':'1'}};
    assert.equal((await get('/orders?product=Tea',post)).status,400);
    assert.equal((await get('/orders?product=Latte',post)).status,201);
    assert.equal((await (await get('/orders')).json())[0].product,'Latte');
    assert.match(await (await get('/metrics')).text(),/lab_orders 1[\s\S]*lab_rejected_total 1/);
    console.log('6 checks passed');
  } finally { server.close(); }
});
