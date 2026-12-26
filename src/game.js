export const DURATION = 15
export const SPEED = 4.7
export const spots = [
  { id:'tree', x:-4.4, z:-1.45, label:'Sostener árbol', done:'Árbol firme', icon:'tree' },
  { id:'oven', x:4.4, z:-1.45, label:'Apagar horno', done:'Horno apagado', icon:'fire' },
  { id:'dog', x:-4.4, z:2.35, label:'Distraer al perro', done:'Panetón a salvo', icon:'bone' },
  { id:'lights', x:4.4, z:2.35, label:'Prender luces', done:'Luces prendidas', icon:'bulb' },
  { id:'sofia', x:0, z:-2.06, label:'Ir con Sofía', done:'Con Sofía', icon:'heart' }
]
export const pads = ['tree','dog','lights']
const spawn = () => ({x:0,z:1.6,angle:0,t:0})
export function spotAt(p){
  return spots.find(s=>Math.hypot(s.x-p.x,s.z-p.z) <= .87)?.id
}

// Record poses rather than re-simulating input. Echoes don't collide or drift.
export function poseAt(frames,t){
  let a=0, b=frames.length-1
  if(t>=frames[b].t) return frames[b]
  while(b-a>1){
    const mid=(a+b)>>1
    if(frames[mid].t<=t) a=mid
    else b=mid
  }
  const p=frames[a], q=frames[b]
  const f=(t-p.t)/(q.t-p.t || 1)
  return { x:p.x+(q.x-p.x)*f, z:p.z+(q.z-p.z)*f, angle:q.angle, t }
}
export class Game {
  constructor(){
    this.echoes=[]
    this.rounds=0
    this.reset()
  }
  reset(){
    this.player=spawn()
    this.frames=[this.player]
    this.ovenAt=Infinity
    this.started=false
    this.time=0
    this.target=null
    this.resolved=false
  }
  undo(){
    this.echoes.pop()
    this.reset()
  }
  get held(){return this.echoes.map(e=>e.pad)}
  get coveredOven(){return this.echoes.some(e=>isFinite(e.ovenAt))}
  stateAt(t=this.time){
    const echoes=this.echoes.map(e=>poseAt(e.frames,t))
    const active=new Set([...echoes,this.player].map(spotAt).filter(Boolean))
    if(this.ovenAt<=t || this.echoes.some(e=>e.ovenAt<=t)) active.add('oven')
    return {echoes,active}
  }
  get canSave(){
    const id=spotAt(this.player)
    return pads.includes(id) && !this.held.includes(id)
  }
  get canWin(){
    return this.stateAt(DURATION).active.size===spots.length
  }
  step(dt, dx=0,dz=0){
    if(this.resolved) return
    if(dx || dz) this.target=null
    if(this.target){
      dx=this.target.x-this.player.x
      dz=this.target.z-this.player.z
    }
    const length=Math.hypot(dx,dz)
    if(!this.started && !length) return
    this.started=true
    const distance=Math.min(dt,DURATION-this.time)*SPEED
    const scale=length ? Math.min(this.target ? length : Infinity,distance)/length : 0
    this.time=Math.min(this.time+dt,DURATION)
    this.player={
      t:this.time, angle:length ? Math.atan2(dx,dz) : this.player.angle,
      x:Math.max(-5.6,Math.min(5.6,this.player.x+dx*scale)),
      z:Math.max(-2.6,Math.min(3.35,this.player.z+dz*scale))
    }
    if(this.target && distance>=length) this.target=null
    if(spotAt(this.player)==='oven') this.ovenAt=Math.min(this.time,this.ovenAt)
    this.frames.push(this.player)
  }
  finish(){
    if(this.resolved) return this.result
    this.time=DURATION
    this.rounds++
    this.resolved=true
    if(this.canWin) return this.result='win'
    if(!this.canSave) return this.result='retry'
    const pad=spotAt(this.player)
    this.echoes.push({pad, frames:this.frames, ovenAt:this.ovenAt})
    return this.result='saved'
  }
}
