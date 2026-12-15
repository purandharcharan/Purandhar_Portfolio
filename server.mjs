import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const files=new Map([['index.html','text/html'],['style.css','text/css'],['art.js','text/javascript']])
createServer(async(req,res)=>{
  const file=req.url.split('?')[0].slice(1)||'index.html'
  if(!files.has(file)) return res.writeHead(404).end()
  try{
    const data=await readFile(new URL(file,import.meta.url))
    res.writeHead(200,{'Content-Type':files.get(file)+'; charset=utf-8'}).end(data)
  }catch{res.writeHead(500).end()}
}).listen(5173,'127.0.0.1',()=>console.log('http://127.0.0.1:5173'))
