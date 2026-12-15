import * as T from 'three'
function limestone(){
  const samples=new Uint8Array(64**3)
  let seed=737
  for(let i=0;i<samples.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    samples[i]=seed>>>24
  }
  const field=new T.Data3DTexture(samples,64,64,64)
  field.format=T.RedFormat
  field.wrapS=field.wrapT=field.wrapR=T.RepeatWrapping
  field.magFilter=T.LinearFilter
  field.minFilter=T.LinearMipmapLinearFilter
  field.generateMipmaps=field.needsUpdate=true
  const mat=new T.MeshStandardMaterial({color:0xe0d5c1,roughness:.62})
  mat.addEventListener('dispose',()=>field.dispose())
  mat.onBeforeCompile=shader=>{
    shader.uniforms.strata={value:field}
    shader.vertexShader='varying vec3 stonePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n stonePoint=position;')
    shader.fragmentShader=`
      varying vec3 stonePoint;
      uniform highp sampler3D strata;
      float mineral(vec3 p){return texture(strata,p/64.).r;}
    `+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 rock=stonePoint;
      // Ambient occlusion from the two feet of the ribbon
      for(int i=0;i<2;i++){
        vec2 delta=rock.xz-(i==0?1.:-1.)*vec2(.702,.535);
        vec2 q=vec2(dot(delta,vec2(.95,-.31)),dot(delta,vec2(.31,.95)));
        float r=length(q*vec2(1.,2.3));
        diffuseColor.rgb*=1.-.76*exp(-r*10.)-.20*exp(-r*2.);
      }
      float cloud=mineral(rock*3.8),grit=mineral(rock*134.);
      rock.y+=.048*rock.z+.03*cloud+.007*mineral(rock*17.);
      float bed=mineral(rock*vec3(3.5,41.,5.3));
      float band=mineral(rock*vec3(8.6,119.,9.4));
      float pits=smoothstep(.715,.925,mineral(rock*vec3(54.,101.,68.))+.22*(bed-.5)+.28*(grit-.5));
      float variation=.17*(cloud-.5)+.22*(bed-.5)+.12*(band-.5)+.20*(grit-.5);
      diffuseColor.rgb*=1.+variation*vec3(.88,1.,1.19)-.60*pits;
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor+=.16*(grit-.5)+.23*pits;
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      float relief=.00055*grit-.002*pits;
      vec3 dxStone=dFdx(-vViewPosition),dyStone=dFdy(-vViewPosition);
      vec3 rxStone=cross(dyStone,normal),ryStone=cross(normal,dxStone);
      float areaStone=dot(dxStone,rxStone);
      vec3 slope=rxStone*dFdx(relief)+ryStone*dFdy(relief);
      normal=normalize(normal-slope*sign(areaStone)/max(1e-8,abs(areaStone)));
    `)
  }
  return mat
}
export function stone(){
  const radius=1.86,height=.38,edge=.024
  const profile=[new T.Vector2(0,-height)]
  for(const side of [-1,1]){
    const y=side<0?edge-height:-edge
    for(let i=0;i<=8;i++){
      const a=(i+(side<0?-8:0))*Math.PI/16
      profile.push(new T.Vector2(radius-edge+edge*Math.cos(a),y+edge*Math.sin(a)))
    }
  }
  profile.push(new T.Vector2(0,0))
  return new T.Mesh(new T.LatheGeometry(profile,192),limestone())
}
