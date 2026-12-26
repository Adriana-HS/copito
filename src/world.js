import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import files,{sources} from 'virtual:models'
import {place,group,ball,box,flat,ring,shadow,halo,batch,girl,star} from './toys.js'
import {city} from './city.js'
import {prop} from './street.js'
import {ventilador} from './props.js'
import {makeCopito} from './copito.js'
import {LENGTH} from './game.js'
import {pothole,reactions,flight} from './effects.js'
import {greeting} from './greeting.js'

const {lerp,clamp,smoothstep}=T.MathUtils
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
export async function model(file,h,w=99){
  const {scene}=await loader.loadAsync(sources[file]??import.meta.env.BASE_URL+'models/'+file+'.glb')
  const bounds=new T.Box3().setFromObject(scene)
  const size=bounds.getSize(new T.Vector3()), center=bounds.getCenter(new T.Vector3())
  center.y=bounds.min.y
  scene.position.sub(center)
  const root=new T.Group()
  root.add(scene)
  if(['copito','copitosao','sofia','vendedora','catedral','helados','paraba','tambor','tipoy','percy','horneados','parrilla'].includes(file))root.rotation.y=-Math.PI/2
  root.scale.setScalar(Math.min(h/size.y,w/Math.max(size.x,size.z)))
  root.traverse(o=>{if(o.isMesh)o.castShadow=true})
  return root
}

function sign(parent,x,s,title,color=0x076368){
  const canvas=document.createElement('canvas')
  canvas.width=640;canvas.height=144
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#'+color.toString(16).padStart(6,'0')
  ctx.fillRect(0,0,640,144)
  ctx.strokeStyle=ctx.fillStyle='#fff4c4'
  ctx.lineWidth=5
  ctx.strokeRect(9,9,622,126)
  ctx.font='58px "Lilita One", sans-serif'
  ctx.textAlign='center'
  ctx.fillText(title,320,94,570)
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  const g=group(parent,x,0,-s)
  g.rotation.y=-Math.sign(x)*.33
  box(g,0x6d3735,0,1.53,0,.138,3.06,.14)
  box(g,0x482e30,0,3.05,0,3.68,.86,.15,.045)
  const panel=new T.Mesh(new T.PlaneGeometry(3.6,.81),new T.MeshBasicMaterial({map}))
  place(g,panel,0,3.05,.081)
}
function area(p,x,s,r,color,opacity){
  const mat=new T.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false})
  const disk=place(p,new T.Mesh(new T.CircleGeometry(r,40),mat),x,.04,-s)
  disk.rotation.x=-Math.PI/2
  return disk
}
function ground(scene,items){
  const street=group(scene)
  const strands=[]
  const asphalt=0x595570, white=0xfff1cf
  box(street,0xc98561,0,-.21,-208,80,.28,464)
  box(street,0x75ac55,0,-.09,-44,64,.085,122)
  for(const a of [-1,1]){
    for(let i=0;i<14;i++){
      if(a===-1&&i>0&&i<4)continue
      const x=a*(9+i%3),z=-i*8
      box(street,0xffc08e,x,.08,z,1.81,.38,3.82)
      box(street,0x31985a,x,.39,z,1.67,.51,3.68)
      for(let j=0;j<11;j++)ball(street,[0xff5c81,0xffdc4a,0xffefdc][j%3],x+Math.cos(j*3.5)*.55,.68,z-1.5+j*.29,.14,.14,.15)
    }
  }
  for(let i=-3;i<=71;i++){
    const s=i*6+3
    const c=s<105?0xe7b786:s<210?asphalt:s<315?0xd88865:0x907478
    const edge=s>=105&&s<210?0xdbab85:0xffd89d
    box(street,c,0,-.064,-s,11.95,.121,5.994)
    for(const a of [-1,1]){
      box(street,edge,a*6.97,-.025,-s,2.5,.16,5.972)
      box(street,a===1?0xe59669:0xd99363,a*5.69,.028,-s,.17,.126,5.97)
      if(s>=105&&s<210)box(street,white,a*4.79,.009,-s,.105,.012,4.7)
      else{
        for(let j=0;j<4;j++){
          box(street,s<105?0xbc7957:0xffbb80,a*5.18,.008,-s+j*1.5-2,.46,.012,.46).rotation.y=Math.PI/4
        }
        box(street,edge,a*4.69,.01,-s,.08,.01,6)
      }
    }
    if(s>=105&&s<210)box(street,0xffce58,0,.005,-s,.14,.015,2.25)
    else{
      for(let j=0;j<3;j++)box(street,0xbc805d,0,.002,-s+j*2-2,11.32,.006,.02)
      for(let j=-2;j<=2;j++)box(street,0xbd8263,2.12*j+(i%2?.81:-.39),.002,-s,.026,.006,6)
    }
    if(i%3===0)for(const a of [-1,1]){
      box(street,white,a*.26,.028,-s,.78,.025,.17).rotation.y=-a*.6
    }
  }
  for(const o of items)if(o.dir){
    box(street,asphalt,0,.016,-o.s,17,.016,4.76)
    for(const a of [-1,1]){
      for(let i=0;i<6;i++)box(street,white,a*4.4,.032,-o.s+i*.71-1.8,1.37,.012,.3)
    }
  }
  for(let s=84;s<=418;s+=32){
    const strand=group(scene)
    strands.push({strand,s})
    const y=5.75
    for(let i=0;i<=22;i++){
      const x=(i-11)*.56
      const h=y+.028*x*x
      box(strand,0x3e2532,x,h,-s,.589,.046,.05).rotation.z=.056*x
      ball(strand,flat([0xffce36,0x76fff4,0xff666e,0xffef87][i%4]),x,h-.126,-s,.081,.116,.081)
    }
    batch(strand)
  }
  batch(street)
  for(const [x,s,name,color] of [
    [5.68,14,'Plaza 24 de Septiembre'],[-5.7,36,'Calle Libertad'],[5.7,56,'La Recova',0x9f3e32],
    [-5.8,81,'Somó con hielo',0xb54725],[5.7,101,'Calle Junín'],[-5.6,135,'¡Parada, por favor!',0xac4b38],
    [5.7,178,'Calle Sucre'],[-5.67,210,'Siete Calles',0x922d46],[5.57,245,'Achachairú',0xb9441a],
    [-5.6,278,'Cuñapés calentitos',0x9d361e],[5.6,310,'Barrio de Sofía'],[-5.56,360,'¡Falta poquito!'],[5.65,409,'¡Feliz Navidad!',0xaf253e]
  ])sign(scene,x,s,name,color)
  return s=>{for(const row of strands)row.strand.visible=row.s>s-2.7&&row.s<s+42}
}

function buildObjects(scene,items){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const templates=new Map()
  const mounts={}
  const vendors=[]
  let wave
  model('percy',2.59).then(actor=>{
    const animate=greeting(actor)
    place(scene,actor,-4.85,.062,-26.6)
    shadow(scene,-4.85,-26.6,2.45,1.46,.09)
    wave=(s,t)=>{
      const d=26.6-s
      actor.visible=d<44&&d> -8
      if(!actor.visible)return
      const near=1-smoothstep(d,7.5,14)
      actor.rotation.y=-Math.PI/2+.27+near*.18
      actor.rotation.x=-near*.13
      if(!reduced)animate(t,near)
    }
  }).catch(e=>console.warn('Error en el saludo',e))
  const actors=items.map(o=>{
    const g=group(scene,o.x,0,-o.s)
    let animate,flame,zone
    const k=o.kind
    if(k==='hole'){
      pothole(g,o.s)
    }else if(k==='shade'||k==='cold'){
      area(g,0,0,o.radius,k==='cold'?0x39f5ff:0x283768,.31)
      const border=ring(g,flat(k==='cold'?0x8dfcff:0x78a6ad),0,.05,0,o.radius,.027)
      border.rotation.x=Math.PI/2
    }else if(k==='fan'){
      const spin=ventilador(g)
      const flags=new Set()
      animate=t=>spin(t,flags)
      area(g,0,0,3.3,0x3cfaff,.17)
      g.rotation.y=o.x>0?-.65:.65
    }else{
      if(!templates.has(k))templates.set(k,prop(k))
      const mount=group(g)
      mount.add(templates.get(k).clone())
      ;(mounts[k]??=[]).push(mount)
      const w={micro:5,moto:2.5,bench:3,cart:3,arch:3.25,palm:1.5,dove:.6}[k]||1.82
      shadow(g,0,0,w,w*.77,.049)
      if(k==='ice'||k==='somo'){
        const glow=halo(g,k==='ice'?0x5cfaff:0xffdc4a,0,.82,0,2.3,.49)
        const sparkle=star(g,flat(0xfffea4),.51,1.23,.02,.107)
        animate=t=>{
          mount.position.y=.32+.12*Math.sin(t*3+o.s)
          mount.rotation.y=t*1.74
          sparkle.rotation.z=t*1.5
          glow.material.opacity=.54+.17*Math.sin(t*4)
        }
      }
      if(k==='grill'){
        zone=area(g,0,0,2.88,0xff5224,.33)
        flame=group(g)
        for(let a=-2;a<3;a++){
          const fire=ball(flame,flat(a%2?0xff6021:0xffb229),a*.27,1.24,.12,.129,.24+.08*Math.cos(a),.14)
          fire.rotation.z=a*.18
        }
        halo(flame,0xff6923,0,1.45,0,3.6)
        animate=t=>{flame.scale.y=.99+.093*Math.sin(t*15)}
      }
      if(o.dir)g.rotation.y=o.dir===1?0:Math.PI
    }
    return {g,animate,flame,zone}
  })
  for(const [k,file,h,w] of [['micro','linea72',2.4,4.45],['micro','linea79',2.4,4.45],['cart','cart',2.72,2.7],['fridge','fridge',2.16,1.82],['palm','palmera',5,4.8],['moto','mototaxi',1.8,2.2],['crate','fruta',1.22,1.48],['grill','parrilla',1.1,1.72]]){
    if(!files.includes(file+'.glb'))continue
    model(file,h,w).then(source=>{
      for(const [i,m] of mounts[k].entries()){
        if(k==='micro'&&file!==(i%2?'linea79':'linea72'))continue
        m.clear()
        m.add(source.clone())
      }
    }).catch(()=>console.warn('Se conserva la figura artesanal',k))
  }
  const baskets=[[-5.65,219,.7],[5.58,231,-.8],[5.62,256,-.58],[-5.6,274,.49],[-5.6,299,.8]]
  for(const [x,s] of baskets){
    box(scene,0x994a29,x,.91,-s,1.37,.13,1.54,.03)
    for(const a of [-1,1])box(scene,0x663226,x,.48,-s+a*.56,1.11,.84,.1)
  }
  for(const [file,h,w,places] of [
    ['catedral',11.8,16,[[-12.8,18,1.06]]],
    ['horneados',.82,1.3,baskets],
    ['arbol',3.85,3.42,[[-4.13,422.65,0],[4.13,422.65,0]]],
    ['paraba',.95,1.13,[[5.68,14,-.64],[-5.7,36,.67],[5.7,101,-.95],[-5.67,210,.43],[5.6,310,-.73]]],
    ['tambor',2.22,1.82,[[-5.29,6.1,.57],[5.58,63,-.51],[-5.39,357,.74],[5.14,413,-.58]]],
    ['tipoy',2.28,2.5,[[-5.21,8.31,.79],[5.5,65.5,-.75],[-5.37,359,.68],[5.26,415.5,-.81]]],
    ['helados',2.68,2.75,[[6.3,8,-.53],[-6.46,46,.74],[6.4,78,-.64]]],
    ['vendedora',2.13,1.67,[[5.6,6,-.45],[5.38,34,-.73],[-5.7,80,.6],[5.45,215,-.75],[-5.58,245,.72],[5.5,291,-.52]]]
  ]){
    model(file,h,w).then(mesh=>{
      for(const [x,s,a] of places){
        const y=file==='horneados'?.98:file==='paraba'?3.48:.07
        const actor=place(scene,mesh.clone(),x,y,-s)
        actor.rotation.y+=a
        vendors.push({actor,s,file,base:actor.rotation.y,y})
      }
    }).catch(()=>console.warn('No se cargó',file))
  }
  return (game,t)=>{
    wave?.(game.s,t)
    for(const {actor,s,file,base,y} of vendors){
      actor.visible=s-game.s<48&&s-game.s> -12
      if(!actor.visible)continue
      if(file==='tipoy'||file==='tambor'){
        actor.rotation.y=base+Math.sin(t*4.5)*(file==='tipoy'?.46:.08)
        actor.rotation.z=.081*Math.sin(t*4.5)
        actor.position.y=y+.112*Math.abs(Math.sin(t*4.5))
      }
      if(file==='paraba')actor.rotation.y=base+Math.sin(t*2.8)*.43
    }
    for(let i=0;i<actors.length;i++){
      const {g,animate,flame,zone}=actors[i]
      const o=game.items[i],d=o.s-game.s
      g.visible=!o.taken&&d<48&&d> -6.5
      if(!g.visible)continue
      g.position.set(o.x,0,-o.s)
      if(o.dir){
        const braking=clamp((game.t-(o.brake??-2))/.52,0,1)
        g.rotation.z=-.095*Math.sin(braking*Math.PI*2)*(1-braking)
        g.position.y=Math.abs(g.rotation.z)*1.65
      }
      if(o.kind==='dove'&&d<4){
        g.position.y=(4-d)*.9
        g.position.x+=Math.sign(o.x)*(4-d)*.8
      }
      if(flame)flame.visible=zone.visible=!o.off
      animate?.(t)
    }
  }
}
export function createWorld(host,game){
  const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.18,79)
  host.append(renderer.domElement)
  const bg=new T.Color(0x84dff4)
  scene.background=bg
  scene.fog=new T.Fog(bg,20,53)
  const sky=new T.HemisphereLight(0xfff8e7,0xdbacc5,1.85)
  scene.add(sky)
  const sun=place(scene,new T.DirectionalLight(0xffecbe,2.17),-8,14,6)
  scene.add(sun.target)
  const fill=place(scene,new T.DirectionalLight(0x9edefb,.91),6,7,-8)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.BasicShadowMap
  sun.castShadow=true
  sun.shadow.mapSize.set(1024,1024)
  Object.assign(sun.shadow.camera,{left:-15,right:15,bottom:-16,top:16,near:.3,far:58})
  sun.shadow.bias=-.00042
  sun.shadow.normalBias=.046
  const stage=city(scene,!files.includes('catedral.glb'))
  const garlands=ground(scene,game.items)
  const objects=buildObjects(scene,game.items)
  const hero=makeCopito(scene)
  const sofia=group(scene,0,0,-421.9)
  const doll=girl(sofia)
  doll.position.set(0,0,0)
  const original=group(scene)
  const sleigh=group(scene)
  const arrive=flight(scene,sleigh)
  const statues=Promise.all(['sofia','copitosao','trineo'].map(async name=>{
    try{
      const mesh=await model(name,name==='sofia'?2.38:2.12,4.19)
      if(name==='sofia'){sofia.clear();sofia.add(mesh)}
      else if(name==='trineo')sleigh.add(mesh)
      else original.add(mesh)
    }catch{ console.warn('Usando figura local para '+name) }
  }))
  const shot=ball(scene,0xe4feff,0,1,0,.27)
  const freeze=area(scene,0,0,5.2,0x6efaff,.51)
  const glow=halo(scene,0x4bdfff,0,0,0,2.8,.42)
  const lamp=place(scene,new T.PointLight(0xffae41,0,9),0,3.8,2)
  const icebox=prop('fridge')
  place(scene,icebox,1.84,0,-421.23)
  const snowData=new Float32Array(790*3)
  for(let i=0;i<snowData.length;i+=3){
    snowData[i]=Math.random()*15-7.5
    snowData[i+1]=Math.random()*10
    snowData[i+2]=-424+Math.random()*11
  }
  const snowGeo=new T.BufferGeometry()
  snowGeo.setAttribute('position',new T.BufferAttribute(snowData,3))
  const puff=document.createElement('canvas')
  puff.width=puff.height=48
  const paint=puff.getContext('2d')
  paint.fillStyle='white'
  paint.beginPath();paint.arc(24,24,19,0,Math.PI*2);paint.fill()
  const snow=new T.Points(snowGeo,new T.PointsMaterial({size:.086,color:0xf3ffff,map:new T.CanvasTexture(puff),transparent:true,alphaTest:.1,depthWrite:false}))
  scene.add(snow)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const react=reactions(scene,reduced)
  let ratio,slow=0
  function resize(){
    camera.aspect=innerWidth/innerHeight
    camera.fov=camera.aspect<1?62:48
    camera.updateProjectionMatrix()
    ratio=Math.min(1.45,devicePixelRatio,1800/innerWidth)
    renderer.setPixelRatio(ratio)
    renderer.setSize(innerWidth,innerHeight)
  }
  resize()
  addEventListener('resize',resize)
  let angle=0
  const dusk=new T.Color(0xffa273),night=new T.Color(0x252665),day=new T.Color(0x88dbf2)
  function draw(g,t,dt,ending=0,arrival=3){
    if(dt>.065)slow++
    else slow=Math.max(0,slow-1)
    if(slow>8&&ratio>.66){
      slow=0
      ratio=Math.max(.66,ratio*.77)
      renderer.setPixelRatio(ratio)
      if(ratio<.9)renderer.shadowMap.enabled=false
    }
    const {x,s,life,result}=g
    const lost=result==='lost',win=result&&!lost
    const twilight=smoothstep(s,232,337), dark=smoothstep(s,321,402)
    bg.copy(day).lerp(dusk,twilight).lerp(night,dark)
    scene.fog.color.copy(bg)
    sky.intensity=1.77-dark*.74
    sky.color.set(0xfff7eb).lerp(new T.Color(0xa7acff),dark)
    sun.intensity=2.05-dark*1.27
    fill.intensity=.69+dark*.49
    sun.position.set(-9,16,4-s)
    sun.target.position.set(0,0,-s-6)
    lamp.position.set(x,3.7,1-s)
    lamp.intensity=dark*13
    objects(g,t)
    stage(s)
    garlands(s)
    const finish=smoothstep(ending,0,1.6)
    const portrait=camera.aspect<1
    const zoom=portrait?1.24:1
    const preview=!g.started && original.children.length>0
    const intro=!g.started?1:1-smoothstep(g.t,0,1)
    const showModel=preview || (result==='perfect'&&original.children.length>0)
    const heroX=win?lerp(x,-.85,finish):x
    const heroZ=win?-s-finish*.46:-s
    const center=win?lerp(x*.64,0,finish):x*.62
    const dist=(portrait?10.45:9.4)-intro*2.8
    const landing=preview&&!reduced?1-smoothstep(arrival,.9,2.12):0
    camera.position.set(center,lerp(8.68*zoom-intro*2.7,win?2.48:3,finish),-s+lerp(dist,win?4.52:4.4,finish))
    camera.lookAt(center,lerp(.48+landing*2.4,win?1.12:.31,finish),-s-lerp(4.46-intro*2.4,win?.94:0,finish))
    shot.visible=!!g.shot
    if(g.shot)shot.position.set(g.shot.x,1.1,-g.shot.s)
    freeze.visible=!!g.freeze
    if(g.freeze)freeze.position.set(g.freeze.x,.07,-g.freeze.s)
    glow.visible=g.chilled>g.t||g.sliding>g.t||g.boost>g.t
    glow.position.set(x,.68+g.y,-s)
    const goal=g.moving&&!result?Math.atan2(g.dx,-g.ds):0
    angle+=Math.atan2(Math.sin(goal-angle),Math.cos(goal-angle))*Math.min(1,dt*12)
    hero.root.position.set(heroX,result?0:g.y,heroZ)
    hero.root.rotation.y=angle
    hero.root.rotation.z=0
    hero.root.visible=!showModel
    original.visible=showModel
    original.position.set(heroX,.03+.038*Math.sin(t*3),heroZ)
    original.rotation.y=win?.36:Math.sin(t*1.2)*.27
    arrive(original,arrival,preview&&!reduced)
    hero.update(life,g.temp,t,g.moving&&!result,g.rolling,lost)
    hero.root.scale.setScalar(result==='snow'?1-finish:1)
    if(result==='head')hero.root.position.set(lerp(x,1.84,finish),finish*.98,-s-finish*.62)
    sofia.position.set(win?finish*.65:0,win?Math.abs(Math.sin(t*4))*.085:0,-421.9+(win?finish:0))
    sofia.rotation.y=win?-.49:0
    icebox.visible=result==='head'
    snow.visible=!!win
    if(win&&!reduced){
      for(let i=0;i<snowData.length;i+=3){
        snowData[i+1]-=dt*(1.1+i%7*.34)
        snowData[i]+=dt*.26*Math.sin(t*2+i)
        if(snowData[i+1]<0)snowData[i+1]+=10
      }
      snowGeo.attributes.position.needsUpdate=true
    }
    react(g,hero.root,camera,ending)
    renderer.render(scene,camera)
  }
  return {draw,statues}
}
