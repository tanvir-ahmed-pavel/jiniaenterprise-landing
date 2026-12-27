const http=require('http');const fs=require('fs');const LOG=__dirname+'/events.jsonl';
fs.writeFileSync(LOG,'');
http.createServer((req,res)=>{let b='';req.on('data',c=>b+=c);req.on('end',()=>{
 res.setHeader('Access-Control-Allow-Origin',req.headers.origin||'*');res.setHeader('Access-Control-Allow-Headers','*');res.setHeader('Access-Control-Allow-Credentials','true');
 if(req.method==='OPTIONS'){res.statusCode=204;return res.end()}
 if(req.url.includes('/events')&&req.method==='POST'){fs.appendFileSync(LOG,JSON.stringify({t:Date.now(),url:req.url,ct:req.headers['content-type'],ua:req.headers['user-agent'],body:b})+'\n');res.statusCode=202;res.setHeader('content-type','application/json');return res.end('{"data":{"accepted":1,"ignored":0}}')}
 res.statusCode=404;res.setHeader('content-type','application/json');res.end('{"message":"Not found"}')})}).listen(4010,'127.0.0.1',()=>console.log('mock up'));
