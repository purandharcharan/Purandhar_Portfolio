import * as T from 'three'
export function flux(){
  const {sin,cos,PI}=Math,rings=576,sides=56
  const points=[],triangles=[],V=T.Vector3
  for(let i=0;i<rings;i++){
    const t=i*2*PI/rings
    const center=new V(2*sin(2*t)-sin(t),2*cos(2*t)+cos(t),1.08*sin(3*t))
    const tangent=new V(4*cos(2*t)-cos(t),-4*sin(2*t)-sin(t),3.24*cos(3*t)).normalize()
    const wide=new V(-tangent.y,tangent.x,0).normalize().applyAxisAngle(tangent,.65*sin(3*t))
    const thin=new V().crossVectors(tangent,wide)
    for(let j=0;j<sides;j++){
      const a=j*2*PI/sides
      const radius=(cos(a)**4+sin(a)**4)**(-.25)
      const p=center.clone().addScaledVector(wide,.56*radius*cos(a)).addScaledVector(thin,.255*radius*sin(a))
      points.push(p.x,p.y,p.z)
      const u=i*sides,v=((i+1)%rings)*sides,k=(j+1)%sides
      triangles.push(u+j,u+k,v+j,v+j,u+k,v+k)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(triangles)
  g.computeVertexNormals()
  g.computeBoundingBox()
  const bounds=g.boundingBox,s=3/(bounds.max.x-bounds.min.x)
  g.translate(0,-bounds.min.y,0)
  g.scale(s,s,s)
  return new T.Mesh(g,new T.MeshPhysicalMaterial({
    color:0x103de8,metalness:.38,roughness:.26,clearcoat:.92,clearcoatRoughness:.135
  }))
}
