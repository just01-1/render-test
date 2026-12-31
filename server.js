const http = require('http');
const port = process.env.PORT || 10000;
http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
  res.end(JSON.stringify({ok:true, service:'wanghui-render-test', time:new Date().toISOString(), path:req.url}));
}).listen(port, () => console.log('listening', port));
