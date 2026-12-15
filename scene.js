import * as T from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {flux} from './flux.js'
import {stone} from './stone.js'
import {studio} from './studio.js'

const canvas=document.querySelector('#hero')
const review=document.querySelector('#best')
const renderer=new T.WebGLRenderer({canvas,antialias:true})
const gl=renderer.getContext()
console.log(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL))
renderer.setSize(review?1080:Math.min(1200,Math.ceil(canvas.clientWidth*devicePixelRatio*1.35)),review?1080:Math.min(1200,Math.ceil(canvas.clientWidth*devicePixelRatio*1.35)),false)
renderer.toneMapping=T.NeutralToneMapping
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.VSMShadowMap
const scene=new T.Scene(), camera=new T.PerspectiveCamera(31,1,.05,70)
const parts={flux:flux(),stone:stone(),studio:studio()}
for(const [name,obj] of Object.entries(parts)){
  scene.add(obj)
  obj.traverse(m=>{if(m.isMesh){m.castShadow=name!=='studio';m.receiveShadow=true}})
  console.log(name,JSON.stringify(new T.Box3().setFromObject(obj)))
}
// Reduce reflected light where the stone occludes the lower surface.
parts.flux.material.onBeforeCompile=shader=>{
  shader.vertexShader='varying float aboveStone;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n aboveStone=position.y;')
  shader.fragmentShader='varying float aboveStone;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight*=1.-.85*exp(-max(aboveStone,0.)*16.);
    #include <opaque_fragment>
  `)
}
const env=await new HDRLoader().setDataType(T.FloatType).loadAsync('./studio.hdr')
env.mapping=T.EquirectangularReflectionMapping
const {width:w,height:h,data:d}=env.image
let max=-1,peak
for(let i=0;i<w*h;i++){
  const lum=.2126*d[4*i]+.7152*d[4*i+1]+.0722*d[4*i+2]
  if(lum>max){peak=i;max=lum}
}
// Latitude and longitude of the measured light, in Three's equirectangular convention.
const lon=((peak%w+.5)/w-.5)*2*Math.PI
const lat=(.5-(Math.floor(peak/w)+.5)/h)*Math.PI
const source=new T.Vector3(Math.cos(lon)*Math.cos(lat),Math.sin(lat),Math.sin(lon)*Math.cos(lat))
scene.environmentRotation.y=lon+Math.PI*.87
source.applyEuler(scene.environmentRotation)
scene.environment=env
scene.environmentIntensity=1.08
scene.background=new T.Color(0xe6e5de)
const key=new T.DirectionalLight(0xfff9ef,1.65)
key.position.copy(source).multiplyScalar(10)
key.castShadow=true
key.shadow.mapSize.set(2048,2048)
Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:22})
key.shadow.radius=26
key.shadow.blurSamples=16
key.shadow.normalBias=.006
key.shadow.bias=-.00015
scene.add(key)
const controls=new OrbitControls(camera,canvas)
controls.enablePan=false
controls.enableZoom=!!review
controls.minDistance=5
controls.maxDistance=11
controls.maxPolarAngle=Math.PI/2
controls.target.set(0,0.89,0)
const views=[[.245,.20],[0,0],[Math.PI,0],[-Math.PI/2,0],[Math.PI/2,0],[0,Math.PI/2]]
function pose(n){
  const [a,e]=views[n]
  controls.target.y=n===5?0:0.89
  camera.position.setFromSphericalCoords(n===5?7.9:8.85,Math.PI/2-e,a).add(controls.target)
  controls.update()
  renderer.render(scene,camera)
}
if(review){
  const img=document.createElement('canvas')
  img.width=w;img.height=h
  const ctx=img.getContext('2d'),pixels=ctx.createImageData(w,h)
  for(let i=0;i<d.length;i++)pixels.data[i]=i%4===3?255:255*Math.pow(d[i]/(1+d[i]),.45)
  ctx.putImageData(pixels,0,0)
  document.querySelector('#reference').src=img.toDataURL('image/jpeg',.9)
  for(const [n,label] of ['Best','Front','Back','Left','Right','Top'].entries()){
    pose(n)
    const src=canvas.toDataURL('image/jpeg',.95)
    if(!n)review.querySelector('img').src=src
    else document.querySelector('#angles').insertAdjacentHTML('beforeend','<figure><figcaption>0'+(n+1)+' &nbsp; '+label+'</figcaption><img alt="'+label+'" src="'+src+'"></figure>')
  }
  window.sheet=id=>{
    renderer.shadowMap.autoUpdate=true
    const out=document.createElement('canvas')
    out.width=900;out.height=600
    for(const [name,obj] of Object.entries(parts))obj.visible=id==='all'||id===name
    for(let n=0;n<6;n++){
      pose(n)
      out.getContext('2d').drawImage(canvas,n%3*300,Math.floor(n/3)*300,300,300)
    }
    Object.values(parts).forEach(obj=>obj.visible=true)
    pose(0)
    return out.toDataURL('image/jpeg',.95)
  }
}else{
  document.querySelector('#mix').onclick=()=>{
    camera.position.sub(controls.target).applyAxisAngle(new T.Vector3(0,1,0),Math.PI/3).add(controls.target)
    controls.update()
  }
}
pose(0)
renderer.shadowMap.autoUpdate=false
controls.addEventListener('change',()=>renderer.render(scene,camera))
window.ready=true
