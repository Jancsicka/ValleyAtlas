// Run "node preview.cjs" to preview direct links on localhost without dependencies.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
 let name;
 try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400).end();return}
 if(name==='/'||/^\/(residents|maps|items|locations|crop-traits)(\/|$)/.test(name))name='/index.html';
 const file=path.resolve(__dirname,'.'+name);
 if(!file.startsWith(__dirname+path.sep)||!types[path.extname(file)])return res.writeHead(404).end();
 fs.readFile(file,(err,body)=>{
  if(err)return res.writeHead(404).end();
  res.setHeader('Content-Type',types[path.extname(file)]);
  res.end(body);
 });
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'));
