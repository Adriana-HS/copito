import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const textures=new Map(), geometries=new Map()
function cached(key,create){
  if(!geometries.has(key)) geometries.set(key,create())
  return geometries.get(key)
}
function coat(color){
  if(color.isMaterial) return color
  if(!textures.has(color)) textures.set(color,new T.MeshStandardMaterial({color,roughness:.8}))
  return textures.get(color)
}
export function place(parent,obj,x=0,y=0,z=0){
  obj.position.set(x,y,z)
  parent.add(obj)
  return obj
}
export const group=(p,...pos)=>place(p,new T.Group(),...pos)
export function part(p,geo,col,x,y,z,w=1,h=1,d=1){
  const mesh=place(p,new T.Mesh(geo,coat(col)),x,y,z)
  mesh.scale.set(w,h,d)
  mesh.castShadow=mesh.receiveShadow=true
  return mesh
}
export function box(p,c,x,y,z,w,h,d,r=0){
  if(!r) return part(p,cached('box',()=>new T.BoxGeometry()),c,x,y,z,w,h,d)
  const geo=cached([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,2,r))
  return part(p,geo,c,x,y,z)
}
export function ball(p,c,x,y,z,w,h=w,d=w){
  const small=Math.max(w,h,d)<.19
  return part(p,cached('ball'+small,()=>new T.SphereGeometry(1,small?10:18,small?7:12)),c,x,y,z,w,h,d)
}
export function tube(p,c,x,y,z,r,h,b=r,n=24){
  const geo=cached('cyl'+[r/b,n].join(),()=>new T.CylinderGeometry(r/b,1,1,n))
  return part(p,geo,c,x,y,z,b,h,b)
}
export function ring(p,c,x,y,z,r,t){
  return part(p,cached('ring'+t/r,()=>new T.TorusGeometry(1,t/r,6,r<.5?24:48)),c,x,y,z,r,r,r)
}
export function star(p,c,x,y,z,r){
  const geom=cached('star',()=>{
    const path=new T.Shape()
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5,rad=i%2?.49:1
      path[i?'lineTo':'moveTo'](Math.sin(a)*rad,Math.cos(a)*rad)
    }
    path.closePath()
    return new T.ExtrudeGeometry(path,{depth:.2,bevelSegments:2,bevelSize:.07,bevelThickness:.06})
  })
  return part(p,geom,c,x,y,z,r,r,r)
}
export function flat(color){
  return new T.MeshBasicMaterial({color})
}
let soft
function softMap(){
  if(soft) return soft
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const ctx=canvas.getContext('2d')
  const grad=ctx.createRadialGradient(64,64,0,64,64,64)
  grad.addColorStop(0,'#fff')
  grad.addColorStop(.32,'#ffffff99')
  grad.addColorStop(1,'#ffffff00')
  ctx.fillStyle=grad
  ctx.fillRect(0,0,128,128)
  return soft=new T.CanvasTexture(canvas)
}
export function halo(p,color,x,y,z,size,opacity=.7){
  const mat=new T.SpriteMaterial({map:softMap(),color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const s=place(p,new T.Sprite(mat),x,y,z)
  s.scale.setScalar(size)
  return s
}
export function shadow(p,x,z,width,depth,y=.015){
  const m=new T.MeshBasicMaterial({color:0x380f24,map:softMap(),transparent:true,opacity:.68,depthWrite:false})
  const mesh=part(p,cached('plane',()=>new T.PlaneGeometry()),m,x,y,z,width,depth,1)
  mesh.rotation.x=-Math.PI/2
  mesh.castShadow=mesh.receiveShadow=false
  return mesh
}

// Batch repeated toy parts once. Only use on groups whose children never move.
export function batch(root){
  const byShape=new Map()
  root.updateWorldMatrix(true,true)
  const inv=root.matrixWorld.clone().invert()
  root.traverse(o=>{
    if(!o.isMesh || o.material.transparent) return
    const key=o.geometry.uuid+o.material.type
    if(!byShape.has(key)) byShape.set(key,[])
    byShape.get(key).push(o)
  })
  for(const items of byShape.values()){
    if(items.length<2) continue
    const mat=items[0].material.clone()
    mat.color.set(0xffffff)
    const inst=new T.InstancedMesh(items[0].geometry,mat,items.length)
    inst.receiveShadow=inst.castShadow=true
    items.forEach((o,i)=>{
      inst.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
      inst.setColorAt(i,o.material.color)
      o.removeFromParent()
    })
    root.add(inst)
  }
}

const snow=0xfff9f4, red=0xe32133, hat=0x0299ad, ink=0x241225
export function girl(p){
  const g=group(p,0,0,-3.68)
  const hair=0x381522,skin=0xc8754b
  for(const i of [-1,1]){
    ball(g,0x76312c,i*.16,.12,.09,.135,.116,.17)
    ball(g,hair,i*.386,1.05,-.13,.205,.32,.19)
    ball(g,red,i*.394,1.28,-.08,.1)
    ball(g,skin,i*.365,.69,.16,.099)
  }
  tube(g,red,0,.5,0,.195,.64,.389)
  tube(g,0xffd263,0,.27,0,.37,.07,.39)
  ball(g,hair,0,1.18,-.046,.47,.47,.45)
  ball(g,skin,0,1.142,.09,.417,.409,.39)
  ball(g,hair,-.125,1.425,.235,.331,.147,.2).rotation.z=.32
  for(const i of [-1,1])ball(g,ink,i*.155,1.158,.451,.046,.059,.033)
  ball(g,ink,0,1.03,.468,.056,.028,.012)
  star(g,0xffc424,.31,1.41,.342,.126)
  batch(g)
  return g
}

