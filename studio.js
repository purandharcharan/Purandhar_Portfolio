import * as T from 'three'
export function studio(){
  const profile=[new T.Vector2(14,20)],distance=[9+5*Math.PI/2+15]
  for(let i=48;i>=0;i--){
    const a=i*Math.PI/96
    profile.push(new T.Vector2(9+5*Math.sin(a),5*(1-Math.cos(a))))
    distance.push(9+5*a)
  }
  profile.push(new T.Vector2(0,0))
  distance.push(0)
  const sweep=new T.LatheGeometry(profile,192)
  const {position,uv,normal}=sweep.attributes
  for(let i=0;i<position.count;i++){
    const j=i%profile.length
    const a=j===0?Math.PI/2:Math.max(0,49-j)*Math.PI/96
    const theta=Math.floor(i/profile.length)*2*Math.PI/192
    const x=Math.sin(theta),z=Math.cos(theta)
    normal.setXYZ(i,-x*Math.sin(a),Math.cos(a),-z*Math.sin(a))
    uv.setXY(i,x*distance[j],z*distance[j])
  }
  const pixels=new Uint8Array(256*256*4)
  let seed=7821
  for(let i=0;i<pixels.length;i+=4){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    pixels[i]=pixels[i+1]=pixels[i+2]=236+(seed>>>28)
    pixels[i+3]=255
  }
  const paper=new T.DataTexture(pixels,256,256)
  paper.wrapS=paper.wrapT=T.RepeatWrapping
  paper.magFilter=T.LinearFilter
  paper.minFilter=T.LinearMipmapLinearFilter
  paper.generateMipmaps=paper.needsUpdate=true
  const backdrop=new T.Mesh(sweep,new T.MeshStandardMaterial({
    color:0xd9d5cf,roughness:.93,map:paper,dithering:true
  }))
  backdrop.material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      float gap=max(0.,length(vMapUv)-1.834);
      diffuseColor.rgb*=1.-.64*exp(-gap*18.)-.22*exp(-gap*2.);
    `)
  }
  backdrop.position.y=-.38
  return backdrop
}
