import fs from 'node:fs'
import assert from 'node:assert/strict'
const base = process.env.NEXT_PUBLIC_BASE_PATH
assert(base)
function check(url) {
  if (!url.startsWith('/')) return
  assert(url.startsWith(base+'/'), 'Wrong site path: '+url)
  const path='out'+decodeURIComponent(url.slice(base.length).split(/[?#]/)[0])
  assert(fs.existsSync(path.endsWith('/')?path+'index.html':path), 'Missing '+url)
}
for(const route of ['index.html','about/index.html','resume/index.html']){
  const html=fs.readFileSync('out/'+route,'utf8')
  for(const [,url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) check(url)
  assert(html.includes('Sai Krishna Purandhar'))
}
const files=fs.readdirSync('out/_next/static',{recursive:true})
assert(files.some(f=>f.endsWith('.woff2')))
for(const file of files.filter(f=>f.endsWith('.css'))){
  const css=fs.readFileSync('out/_next/static/'+file,'utf8')
  for(const [,url] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) check(url)
}
for(const file of fs.readdirSync('public',{recursive:true})){
  if(fs.statSync('public/'+file).isFile())
    assert(fs.readFileSync('public/'+file).equals(fs.readFileSync('out/'+file)),file)
}
console.log('Checked exported pages, CSS, fonts and public files.')
