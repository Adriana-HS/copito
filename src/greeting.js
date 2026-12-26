import {Box3,Vector3,MathUtils,Float32BufferAttribute} from 'three'

// Tripo supplied a single mesh. Rig only the extended forearm, shorter influence
// at the elbow. Measurements use the front-facing figure in its neutral pose.
export function greeting(root){
  const bounds=new Box3().setFromObject(root)
  const h=bounds.max.y-bounds.min.y, w=bounds.max.x-bounds.min.x
  const elbow=new Vector3(bounds.min.x+w*.16,bounds.min.y+h*.642,0)
  const v=new Vector3()
  const parts=[]
  root.traverse(mesh=>{
    if(!mesh.isMesh)return
    const m=mesh.matrixWorld.clone(),back=m.clone().invert()
    mesh.geometry=mesh.geometry.clone()
    const geo=mesh.geometry,positions=geo.attributes.position
    const coords=[]
    const out=new Float32Array(positions.count*3)
    for(let i=0;i<positions.count;i++){
      v.fromBufferAttribute(positions,i)
      v.toArray(out,i*3)
      v.applyMatrix4(m)
      const rx=(v.x-bounds.min.x)/w,ry=(v.y-bounds.min.y)/h
      const weight=(1-MathUtils.smoothstep(rx,.191,.332))*MathUtils.smoothstep(ry,.571,.722)
      if(weight>0)coords.push([i,v.x-elbow.x,v.y-elbow.y,v.z,weight])
    }
    const pose=new Float32BufferAttribute(out,3)
    geo.setAttribute('position',pose)
    if(coords.length)parts.push({pose,back,coords})
  })
  return (time,strength=1)=>{
    const a=strength*(.29*Math.sin(time*8.25)+.04)
    for(const {pose,back,coords} of parts){
      for(const [i,x,y,z,weight] of coords){
        const angle=weight*a,c=Math.cos(angle),s=Math.sin(angle)
        v.set(elbow.x+x*c-y*s,elbow.y+x*s+y*c,z).applyMatrix4(back)
        pose.setXYZ(i,v.x,v.y,v.z)
      }
      pose.needsUpdate=true
    }
  }
}
