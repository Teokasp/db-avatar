import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const types={js:'text/javascript',html:'text/html',css:'text/css',svg:'image/svg+xml'};
const files=new Set('index.html srt.html practice.js practice.css avatar.svg demo.js studio.js calendar-panel.js hypotheses.js'.split(' '));
createServer(async(req,res)=>{
 const path=req.url.split('?')[0].slice(1)||'index.html';
 res.setHeader('Cache-Control','no-store');
 if(path==='api/me'){
  res.setHeader('Content-Type','application/json');
  return res.end(JSON.stringify({role:'student',storage:false}));
 }
 if(!files.has(path)){res.writeHead(404);return res.end()}
 try{
  const body=await readFile(new URL(path,import.meta.url));
  res.setHeader('Content-Type',types[path.split('.').pop()]+'; charset=utf-8');
  res.end(body);
 }catch{res.writeHead(500);res.end()}
}).listen(8765,'127.0.0.1',()=>console.log('DB Avatar · http://127.0.0.1:8765'));
