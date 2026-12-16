import {sitePath} from './path'
import * as T from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {flux} from '../flux.js'
import {stone} from '../stone.js'
import {studio} from '../studio.js'

import {frame} from './story'
export async function mount(holder,signal){
if(signal.aborted)return
const canvas=holder.querySelector('#stage')
const renderer=new T.WebGLRenderer({canvas,antialias:true})
renderer.toneMapping=T.NeutralToneMapping
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.VSMShadowMap
const scene=new T.Scene(), camera=new T.PerspectiveCamera(31,1,.05,70)
const parts={flux:flux(),stone:stone(),studio:studio()}
for(const [name,obj] of Object.entries(parts)){
  scene.add(obj)
  obj.traverse(m=>{if(m.isMesh){m.castShadow=name!=='studio';m.receiveShadow=true}})
}
// Reduce reflected light where the stone occludes the lower surface.
parts.flux.material.onBeforeCompile=shader=>{
  shader.vertexShader='varying float aboveStone;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n aboveStone=position.y;')
  shader.fragmentShader='varying float aboveStone;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight*=1.-.85*exp(-max(aboveStone,0.)*16.);
    #include <opaque_fragment>
  `)
}
const env=await new HDRLoader().setDataType(T.FloatType).loadAsync(sitePath('/studio.hdr'))
if(signal.aborted){env.dispose();renderer.dispose();return}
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

const turntable=new T.Group()
turntable.add(parts.flux,parts.stone)
scene.add(turntable,key.target)
const paper={value:new T.Color()},bounce={value:new T.Color()}
// Keep the measured studio illumination. Change the paper sweep and tint the
// indirect reflection of the sweep, leaving the softbox highlights intact.
for(const [name,obj] of Object.entries(parts)){
  const material=obj.material
  const compile=material.onBeforeCompile.bind(material)
  material.customProgramCacheKey=()=>name
  material.onBeforeCompile=shader=>{
    compile(shader)
    shader.uniforms.paper=paper
    shader.uniforms.bounce=bounce
    shader.fragmentShader='uniform vec3 paper,bounce;\n'+shader.fragmentShader
    if(name==='studio'){
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 shade=outgoingLight;
        #include <opaque_fragment>
      `).replace('#include <tonemapping_fragment>',`
        float grain=texture2D(map,vMapUv).r;
        float contact=1.-.64*exp(-gap*18.)-.22*exp(-gap*2.);
        float shadow=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,
          directionalLightShadows[0].shadowIntensity,directionalLightShadows[0].shadowBias,
          directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
        gl_FragColor.rgb=paper*(.985+.015*grain)*contact*mix(.72,1.,shadow);
      `)
    }else{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.indirectSpecular*=bounce;
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect*=bounce;
        #endif
      `)
    }
  }
}
const screen=canvas.parentElement,copies=holder.querySelectorAll('.copy')
const count=holder.querySelector('#count'),bar=holder.querySelector('.meter i')
const center=new T.Vector3(0,.89,0)
camera.position.setFromSphericalCoords(8.85,Math.PI/2-.20,.245).add(center)
camera.lookAt(center)
const right=new T.Vector3(Math.cos(.245),0,-Math.sin(.245))
let shift,compact,last=-1,raf=0
function resize(){
  const width=screen.clientWidth,height=screen.clientHeight
  compact=width/height<=1.18
  const span=compact?Math.max(8.25,4.85*height/width):Math.max(height<540?6.2:5.45,8.2*height/width)
  shift=compact?0:Math.min(3.8,span*width/height*.219)
  camera.fov=T.MathUtils.radToDeg(2*Math.atan(span/17.7))
  camera.setViewOffset(width,height,0,compact?-height*.135:0,width,height)
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(1.6,devicePixelRatio,1920/width))
  renderer.setSize(width,height,false)
  last=-1
  paint()
}
function paint(){
  raf=0
  const p=T.MathUtils.clamp(-holder.getBoundingClientRect().top/(holder.offsetHeight-screen.offsetHeight),0,1)
  const {a,b,ease,index,opacity}=frame(p)
  const angle=T.MathUtils.lerp(a.angle,b.angle,ease)
  if(angle===last)return
  last=angle
  turntable.rotation.y=angle
  turntable.position.copy(right).multiplyScalar(shift*T.MathUtils.lerp(a.x,b.x,ease))
  parts.studio.position.x=turntable.position.x
  parts.studio.position.z=turntable.position.z
  key.target.position.copy(turntable.position)
  key.position.copy(source).multiplyScalar(10).add(turntable.position)
  const dark=document.documentElement.dataset.theme==='dark'
  const palette=dark?'dark':'color'
  paper.value.set(a[palette]).lerp(new T.Color(b[palette]),ease)
  bounce.value.copy(paper.value).lerp(new T.Color(1,1,1),dark ? .82 : .48)
  scene.background.copy(paper.value)
  screen.style.backgroundColor=paper.value.getStyle()
  copies.forEach((el,i)=>{el.style.opacity=i===index?opacity:0})
  count.textContent='0'+(index+1)
  bar.style.transform='scaleX('+(.25+.75*angle/(2*Math.PI))+')'
  renderer.render(scene,camera)
  canvas.style.opacity=1
}
function schedule(){if(!raf)raf=requestAnimationFrame(paint)}
window.addEventListener('scroll',schedule,{passive:true,signal})
window.addEventListener('portfolio-theme',()=>{last=-1;paint()},{signal})
const observer=new ResizeObserver(resize)
observer.observe(screen)
resize()
signal.addEventListener('abort',()=>{
  observer.disconnect()
  cancelAnimationFrame(raf)
  Object.values(parts).forEach(o=>{o.geometry.dispose();o.material.map?.dispose();o.material.dispose()})
  key.shadow.dispose()
  env.dispose()
  renderer.dispose()
})
}
