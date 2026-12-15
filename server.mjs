import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const types={html:'text/html',css:'text/css',js:'text/javascript',hdr:'image/vnd.radiance',jpg:'image/jpeg'}
const files=new Set(['index.html','review.html','art.js','style.css','scene.js','flux.js','stone.js','studio.js','studio.hdr','flux.jpg'])
const port=Number(process.env.PORT||5173)
createServer(async(req,res)=>{
  const file=req.url.split('?')[0].slice(1)||'index.html'
  if(!files.has(file)&&!/^node_modules\/three\/(?:build|examples\/jsm)\/(?:[\w-]+\/)*[\w.-]+\.js$/.test(file)) return res.writeHead(404).end()
  try{
    const data=await readFile(new URL(file,import.meta.url))
    res.writeHead(200,{'Content-Type':types[file.split('.').pop()]}).end(data)
  }catch{res.writeHead(404).end()}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
