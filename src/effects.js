import * as T from 'three'
import {group,place,ball,box,star,flat,ring,batch} from './toys.js'

const {clamp}=T.MathUtils
const pi=Math.PI
// Paint a rough edge and a shallow reflective pool in each cracked stretch of asphalt.
export function pothole(g,seed){
  const rim=new T.Shape()
  for(let i=0;i<19;i++){
    const a=2*pi*i/19,r=1+.12*Math.sin(seed+i*4.6)
    rim[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r*.68)
  }
  rim.closePath()
  const geo=new T.ShapeGeometry(rim)
  for(const [i,c] of [0x382c40,0x593b36,0x39263d,0x27627c,0x3998a6].entries()){
    const disc=place(g,new T.Mesh(geo,flat(c)),0,.046+i*.006,i*.037)
    disc.rotation.x=-pi/2
    disc.scale.setScalar(1.17-i*.117)
  }
  for(let i=0;i<7;i++){
    const a=i*.92+seed
    const stone=ball(g,i%2?0xa8825f:0x836653,Math.sin(a)*1.125,.065,Math.cos(a)*.73,.108,.078,.065)
    stone.rotation.y=i
  }
  for(const [x,z,r] of [[-.28,.2,.32],[.25,.32,.15],[.21,-.06,.17],[-.49,.04,.08]])ball(g,flat(0xc0f9ff),x,.082,z,r,.008,.033)
  for(const a of [-1,1]){
    box(g,0x3a303d,a*1.2,.028,0,.54,.021,.056).rotation.y=.38
    box(g,0x3a303d,a*1.53,.028,-a*.19,.29,.021,.057).rotation.y=.97
    box(g,0x3a303d,a*1.6,.028,-a*.34,.34,.021,.032).rotation.y=-.11
  }
  batch(g)
}
function impactCaption(text,color,ink){
  const c=document.createElement('canvas')
  c.width=512;c.height=246
  const ctx=c.getContext('2d')
  ctx.translate(256,123)
  ctx.beginPath()
  for(let i=0;i<36;i++){
    const a=i*pi/18,r=i%2?.69:.97+.03*Math.cos(i*5)
    ctx.lineTo(242*r*Math.cos(a),113*r*Math.sin(a))
  }
  ctx.closePath()
  ctx.fillStyle=color;ctx.strokeStyle=ink;ctx.lineJoin='round';ctx.lineWidth=10
  ctx.fill();ctx.stroke()
  ctx.textAlign='center';ctx.font='92px "Lilita One",sans-serif'
  ctx.fillStyle='#fff6de';ctx.lineWidth=13
  ctx.strokeText(text,0,31,342);ctx.fillText(text,0,31,342)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthTest:false,depthWrite:false,rotation:.15}))
  sprite.renderOrder=11
  return sprite
}
export function reactions(scene,reduced){
  const burst=group(scene)
  const bang=place(scene,impactCaption('¡PUM!', '#ffae24','#862330'))
  const plop=place(scene,impactCaption('¡CHOF!', '#2bccce','#193963'))
  const drops=Array.from({length:26},(_,i)=>ball(burst,flat([0xd9ffff,0x85e4ff,0x3dc9ec][i%3]),0,0,0,.046,.11,.05))
  const sparks=Array.from({length:5},()=>star(scene,flat(0xffce28),0,0,0,.17))
  const ripple=ring(scene,flat(0xc8faff),0,.115,0,1,.03)
  ripple.rotation.x=-pi/2
  return (game,hero,camera,endTime)=>{
    const {impact,splash,t,x,s}=game
    const hit=(t-(impact?.t??-2)+endTime)/.86
    const wet=(t-(splash?.t??-2)+endTime)/.66
    const smashed=hit<1, event=smashed?impact:splash, p=smashed?hit:wet
    bang.visible=smashed;plop.visible=!smashed&&wet<1
    ripple.visible=burst.visible=p<1&&!reduced
    for(const a of sparks)a.visible=smashed&&!reduced
    if(p>=1)return
    const bubble=smashed?bang:plop
    const size=(reduced?1:Math.min(1,p*8+.42)*(1+.12*Math.sin(p*pi*2)))*3.12
    bubble.position.set(x+(smashed?-impact.dir:1)*1.35,3.52,-s-.75)
    bubble.material.opacity=clamp((1-p)*5,0,1)
    bubble.scale.set(size,size*.48,1)
    if(reduced)return
    const spring=Math.sin(p*pi)
    burst.position.set(event.x,.05,-event.s)
    ripple.position.set(event.x,.115,-event.s)
    ripple.scale.set(1.9*p,.96*p,.88)
    drops.forEach((drop,i)=>{
      const a=i*2.4
      const r=.45+p*(1.32+.95*Math.cos(i*6))
      drop.position.set(r*Math.sin(a),spring*(.79+i%5*.47),r*Math.cos(a))
      drop.scale.set(.064,(.72+Math.abs(.5-p)*3)*.08,.07).multiplyScalar(1-p*.8)
      drop.rotation.z=Math.sin(a)*(p-.5)*2
    })
    if(game.result)return
    if(smashed){
      const impulse=Math.sin(pi*Math.min(1,p*1.4))
      hero.position.y+=impulse*1.64
      hero.position.x+=impact.dir*impulse*.85
      hero.rotation.z=-impact.dir*impulse*1.02
      hero.rotation.y+=impact.dir*2*pi*p
      camera.position.x+=Math.sin(p*42)*.23*(1-p)**2
      camera.position.y+=Math.sin(p*36)*.14*(1-p)**2
      sparks.forEach((m,i)=>{
        const a=i*2*pi/5+p*6
        m.position.set(hero.position.x+Math.cos(a)*1.16,hero.position.y+2.38+.31*Math.sin(a),-s+Math.sin(a)*.85)
        m.scale.setScalar(spring*.19)
        m.rotation.z=p*5+i
      })
    }else{
      hero.position.y+=Math.max(0,-Math.sin(p*pi*2))*.48
      hero.scale.y*=1-.37*Math.sin(p*pi*2)*(1-p)
      hero.rotation.z=.25*Math.sin(p*pi*4)*(1-p)
    }
  }
}

export function flight(scene,sleigh){
  const tails=Array.from({length:14},(_,i)=>star(scene,flat(i%3?0xffda54:0xffffff),0,0,0,.09))
  return (model,time,active)=>{
    sleigh.visible=active&&time<2.1
    for(const light of tails)light.visible=sleigh.visible
    if(!sleigh.visible){model.rotation.z=0;return}
    const x=(time-.8)*10.6
    sleigh.position.set(x,3.48+.34*Math.cos(time*6),-2.8)
    sleigh.rotation.z=.16*Math.sin(time*4)
    tails.forEach((light,i)=>{
      light.position.set(x-1.5-i*.36,sleigh.position.y+.42+.58*Math.sin(i+time*5),-2.85+.66*Math.cos(i*3))
      light.rotation.z=time*5+i
      light.scale.setScalar((14-i)*.014)
    })
    const fall=clamp((time-.8)/.68,0,1),bounce=clamp((time-1.48)/.56,0,1)
    const height=3.58*(1-fall*fall)+.55*Math.sin(pi*bounce)
    model.position.set(Math.min(x,0),height,-2.65*(1-fall))
    model.rotation.z=(1-fall)*1.3-.23*Math.sin(bounce*pi)
  }
}
