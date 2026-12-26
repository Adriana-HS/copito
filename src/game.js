export const LENGTH=420
export const names=['Plaza 24 de Septiembre','La calle del caos','Mercado Siete Calles','El barrio de Sofía']
export const abilities={
  dash:{name:'Impulso',key:'Shift',cost:5,cd:1.6},
  ball:{name:'Bola',key:'F',cost:8,cd:.75},
  slide:{name:'Deslizá',key:'C',cost:3,cd:4},
  freeze:{name:'Congelá',key:'E',cost:12,cd:10},
  jump:{name:'Salto',key:'Espacio',cost:0,cd:.9}
}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
export function course(){
  const list=[]
  function add(kind,x,s,options={}){list.push({kind,x,s,...options})}
  function palm(x,s){
    add('palm',x,s)
    add('shade',x*.55,s+1,{radius:2.8})
  }
  let bus=0
  function crossing(s,dir,phase,moto=false){
    add(moto?'moto':'micro',dir*-9,s,{dir,phase,speed:moto?6.8:4.7,line:moto?null:bus++%2?79:72})
  }
  for(const [x,s] of [[-4,10],[4.3,25],[-4.1,42],[4,55],[-4.1,70],[4.2,90],[-4.1,103],[4,136],[-4,167],[4,203],[-4,264],[4,318],[-4,341]])palm(x,s)
  for(const [x,s] of [[-1,7],[2,9],[1,8],[-3,23],[1.4,35],[-1.5,63],[.5,65],[2,67],[3,91]])add('dove',x,s)
  for(const [x,s] of [[1.6,16],[-1.9,30],[0,47],[-2.2,59],[2.8,76],[0,85],[2,100],[-1,332],[3,353],[-3,371],[0,391]])add('bench',x,s)
  for(const [x,s] of [[4.3,36],[-4.2,82],[-4,116],[4,152],[4,217],[-4,247],[4,293],[-4,324],[4,362]]){
    add('cart',x,s)
    add('somo',x*.48,s-1.4)
  }
  for(const [x,s] of [[-1.8,20],[3,48],[-2,72],[2.8,96],[1.2,119],[-2,141],[2.2,164],[-3.5,183],[2,204],[-2.2,224],[3.5,254],[-3,287],[2,310],[-3.2,334],[1.8,363],[-2.7,383],[2.8,401]])add('ice',x,s)
  for(const [i,s] of [111,126,132,145,160,171,178,191,199].entries()){
    crossing(s,i%2?1:-1,(i*7)%19,i%3===1)
  }
  for(const [x,s] of [[.2,115.8],[-2.65,121.3],[1.4,137.3],[-.65,151],[3.1,166.3],[-2.2,185.6],[.3,205.9],[.5,341.7],[2.2,385.9]])add('hole',x,s)
  for(const [x,s] of [[-2,123],[2,156],[0,188],[2.3,212],[1,228],[-3.1,229],[-1.6,229],[.2,243],[1.6,243],[2.9,243],[-2,261],[0,277],[-1.4,277],[2,298],[3.4,298],[1,329],[0,349],[1.35,349],[-1.6,377],[.4,396]])add('crate',x,s)
  for(const [x,s] of [[-1.7,138],[2.25,193],[1.9,237],[-2.9,252],[1.55,271],[-1.55,281],[-2.4,304],[1,369]])add('grill',x,s)
  for(const [x,s] of [[-4.5,236],[4.6,262],[4.4,284],[-4.5,301]]){
    add('fridge',x,s)
    add('cold',x*.74,s-1.2,{radius:2.5})
  }
  for(const [x,s] of [[-3.85,220],[3.96,248],[-4.4,274],[4.2,303],[3.9,343]])add('fan',x,s)
  for(const [x,s] of [[-1.1,95],[1.4,182],[-1.6,240],[2.65,289],[-2.7,350],[1.9,380]])add('arch',x,s)
  return list.sort((a,b)=>a.s-b.s)
}
export const ending=life=>life<=0?'lost':life<=5?'snow':life<=25?'head':life>75?'perfect':'home'
const collisions={
  palm:[.31,.31,5],bench:[1.2,.37,1],crate:[.7,.65,1.15],grill:[.82,.62,1],
  cart:[1.3,.8,2.65],fridge:[.75,.6,2.15],arch:[1.5,.38,2],fan:[.43,.36,1.44]
}
export class Adventure{
  constructor(notify=()=>{}){
    this.notify=notify
    this.items=course()
    this.t=0
    this.s=0
    this.x=0
    this.y=0
    this.life=100
    this.temp=36
    this.ice=0
    this.sector=0
    this.furthest=0
    this.cool={}
    this.dx=0
    this.ds=1
    this.started=false
    this.moving=false
    this.result=null
    this.jumped=-2
    this.hit=-2
    this.impact=null
    this.splash=null
    this.boost=0
    this.sliding=0
    this.chilled=0
    this.freeze=null
    this.shot=null
    this.zone='Sol'
    this.tipTime=0
    this.quips=new Set()
    this.updateTraffic()
  }
  get rolling(){return this.life<=25 && this.moving}
  get speed(){return this.life<=5?6.75:this.life<=25?5.8:this.life<=50?4.3:this.life<=75?3.85:3.22}
  get radius(){return this.life<=25?.25:this.life<=50?.33:.455}
  say(message,sound='tap',hold=2.2){
    this.tipTime=this.t+hold
    this.notify(message,sound,hold)
  }
  once(id,cond,msg){
    if(cond && !this.quips.has(id)){
      this.quips.add(id)
      this.say(msg)
    }
  }
  use(key){
    const action=abilities[key]
    if(this.result||!action||this.cool[key]>this.t)return false
    let cost=action.cost
    if(this.life<=25&&key==='dash')cost=0
    if(this.life<=cost){this.say('¡Necesitás más nieve!','miss');return false}
    this.started=true
    this.life-=cost
    this.cool[key]=this.t+action.cd
    if(key==='jump')this.jumped=this.t
    if(key==='dash'){
      this.boost=this.t+.38
      this.dashDir=[this.dx,this.ds]
    }
    if(key==='slide')this.sliding=this.t+3.1
    if(key==='freeze'){
      this.freeze={x:this.x,s:this.s,until:this.t+8}
      this.say('¡Una sombrita de hielo!','enter')
    }
    if(key==='ball'){
      const target=this.items.find(o=>o.kind==='grill'&&!o.off&&o.s>=this.s-1&&o.s<=this.s+15&&Math.abs(o.x-this.x)<5)
      const dx=(target?.x??this.x)-this.x, ds=(target?.s??this.s+15)-this.s
      const scale=23/(Math.hypot(dx,ds)||1)
      this.shot={x:this.x,s:this.s,dx:dx*scale,ds:ds*scale,until:this.t+.78}
    }
    if(key!=='freeze')this.notify('','tap')
    return true
  }
  updateTraffic(){
    for(const o of this.items)if(o.dir)o.x=o.dir*((this.t*o.speed+o.phase)%22-11)
  }
  move(axis,delta){
    if(delta===0)return
    const cur=this[axis]
    this[axis]=axis==='x'?clamp(cur+delta,-5.4,5.4):clamp(cur+delta,0,LENGTH)
    for(const o of this.items){
      const shape=collisions[o.kind]
      if(!shape||Math.abs(o.s-this.s)>2.1)continue
      const [w,d,h]=shape, r=this.radius
      const ax=Math.abs(o.x-this.x), az=Math.abs(o.s-this.s)
      if(ax>=w+r||az>=d+r||this.y>=h)continue
      if(o.kind==='arch'&&this.life<=50&&ax<.91-r&&this.y===0)continue
      if(o.kind==='crate'&&this.life>50){
        const push=delta*1.15
        const x=o.x+(axis==='x'?push:0), s=o.s+(axis==='s'?push:0)
        if(Math.abs(x)<5.44&&!this.items.some(t=>t!==o&&collisions[t.kind]&&Math.abs(t.x-x)<collisions[t.kind][0]+w&&Math.abs(t.s-s)<collisions[t.kind][1]+d)){
          o[axis]+=push
          continue
        }
      }
      // Always allow movement away from a surface after a jump or size change.
      if(Math.abs(cur-o[axis])>=Math.abs(this[axis]-o[axis])){
        this[axis]=cur
        if(this.tipTime<this.t){
          this.say(o.kind==='arch'?'Con 50 % de nieve o menos cabés por debajo.':'¡Saltá o rodeá el obstáculo!','tap',1.7)
        }
        break
      }
    }
  }
  step(dt,xInput=0,sInput=0){
    if(this.result)return
    const len=Math.hypot(xInput,sInput)
    if(len)this.started=true
    if(!this.started)return
    this.t+=dt
    const t=this.t
    this.updateTraffic()
    const jump=(t-this.jumped)/.77
    this.y=Math.max(0,6.27*jump*(1-jump))
    const sprint=t<this.boost, sliding=t<this.sliding
    let x=xInput/Math.max(1,len),s=sInput/Math.max(1,len)
    if(sprint)[x,s]=this.dashDir
    if(x||s){this.dx=x;this.ds=s}
    this.moving=!!(x||s)
    const slip=this.splash && t-this.splash.t<.65
    const distance=dt*(sprint?15:this.speed*(sliding?1.73:1))*(slip?.42:1)
    this.move('x',x*distance)
    this.move('s',s*distance)
    if(this.shot){
      this.shot.x+=this.shot.dx*dt
      this.shot.s+=this.shot.ds*dt
      if(t>this.shot.until)this.shot=null
    }
    if(this.freeze?.until<t)this.freeze=null
    let zone=this.s>=105&&this.s<210?'Asfalto':'Sol'
    let hot=false,cold=this.chilled>t,shaded=false,fan=false
    for(const o of this.items){
      if(o.taken||Math.abs(o.s-this.s)>20)continue
      const dx=Math.abs(o.x-this.x),ds=Math.abs(o.s-this.s)
      const d=Math.hypot(dx,ds)
      if(o.kind==='hole'){
        const inside=Math.hypot(dx/1.08,ds/.68)<1
        if(inside&&this.y<.13&&!o.wet){
          o.wet=true
          this.splash={x:o.x,s:o.s,t}
          this.say('¡Pucha, un bache! Saltá con Espacio.','splash',1.7)
        }
        if(!inside)o.wet=false
      }
      if(o.kind==='grill'&&!o.off){
        if(this.shot&&Math.hypot(this.shot.x-o.x,this.shot.s-o.s)<1.05){
          o.off=true
          this.shot=null
          this.say('¡Parrilla apagada!','enter')
        }else if(d<2.88)hot=true
      }
      if(o.kind==='shade'&&d<o.radius)shaded=true
      if(o.kind==='cold'&&d<o.radius)cold=true
      if(o.kind==='fan'&&d<3.3)fan=true
      if(o.kind==='ice'&&d<1.19){
        o.taken=true
        this.ice++
        this.life=Math.min(100,this.life+16)
        this.chilled=Math.max(this.chilled,t+1.8)
        this.say('¡Hielito!  +16 % de nieve','enter',1.3)
      }
      if(o.kind==='somo'&&d<1.17){
        o.taken=true
        this.chilled=t+6
        this.say('¡Somó heladito!  6 s de frescura','enter')
      }
      if(o.dir&&t-this.hit>1.65&&dx<(o.kind==='micro'?2.2:1.04)+this.radius&&ds<(o.kind==='micro'?.97:.41)+this.radius&&this.y<1.46){
        this.hit=t
        this.impact={x:this.x,s:this.s,t,dir:o.dir,kind:o.kind}
        o.brake=t
        this.life-=o.kind==='micro'?14:9
        this.say(o.kind==='micro'?'¡Parada, puej!  −14 %':'¡Cuidado con la moto!  −9 %','horn')
      }
    }
    if(this.freeze&&Math.hypot(this.freeze.x-this.x,this.freeze.s-this.s)<=5.2)cold=true
    if(shaded)zone='Sombra'
    if(hot)zone='Parrilla'
    if(fan)zone='Ventilador'
    if(cold)zone='Helado'
    this.zone=zone
    const temp={Sol:36,Asfalto:38,Sombra:27,Parrilla:38,Ventilador:24,Helado:20}[zone]
    this.temp+=(temp-this.temp)*Math.min(1,dt*4)
    const melt={Sol:1.3,Asfalto:1.92,Sombra:.1,Parrilla:6,Ventilador:0,Helado:0}[zone]
    this.life=clamp(this.life-melt*dt*(this.life<=25?1.25:1),0,100)
    this.sector=Math.min(3,Math.floor(this.s/105))
    if(this.sector>this.furthest){
      this.furthest=this.sector
      this.say(['','¡Ojo con los micros! Saltá los baches.','Buscá las heladeras o apagá las parrillas con F.','¡Ya se ven las luces de Sofía!'][this.sector],'enter',3)
    }
    if(t>this.tipTime){
      this.once('tree',this.s>2,'¡Una sombrita, por favor!')
      this.once('greeting',this.s>21.3&&this.s<26.6,'¡Buenas, don Percy!')
      this.once('heat',hot,'¡Puej, prendan el aire!')
      this.once('small',this.life<=50,'¡Ahora cabés bajo las barreras!')
      this.once('head',this.life<=25,'¡A rodar! Tu impulso ahora es gratis.')
      this.once('nose',this.life<=9,'¡Mi nariz, camba!')
    }
    if(!this.life)this.result='lost'
    else if(this.s>=LENGTH)this.result=ending(this.life)
  }
}
