import './style.css'
import './journey.css'
import {Adventure,abilities,names,LENGTH} from './game.js'
import {icon,$,sfx} from './ui.js'
import {collection} from './museum.js'
import {demoStep} from './demo.js'

const mod=import('./world.js')
const keys=new Set(), dialog=$('#modal'),music=$('#theme')
let mode='home',game,world,last=0,clock=0,endTime=0,best=0,until=0
let touch=null,tx=0,ty=0
let demo=false,demoTime=0,arrival=0
music.volume=.31
try{best=Number(localStorage.getItem('camba-snow'))||0}catch{}
function soundOn(){
  music.play().catch(()=>{})
}
function resetInput(){
  keys.clear()
  touch=null
  tx=ty=0
  $('#stick span').style.transform=''
}
function screen(state){
  mode=state
  resetInput()
  $('#home').hidden=state!=='home'
  $('#museum').hidden=state!=='museum'
  $('#letter').hidden=state!=='letter'
  $('#pause').hidden=state!=='play'||demo
  $('#game').hidden=['home','letter','museum'].includes(state)
  $('#hud').hidden=state!=='play'
  $('#loading').hidden=state!=='loading'
  if(state==='play')last=performance.now()
}
function home(){
  demo=false
  screen('home')
  music.pause()
  $('#record').hidden=!best
  $('#record').innerHTML=icon('star')+'Récord · '+best+' % de nieve'
}
function panel(symbol,title,body,actions){
  $('#heading').textContent=title
  $('#badge').innerHTML=icon(symbol)
  $('#copy').innerHTML=body
  $('#actions').replaceChildren()
  actions.forEach(([title,action],i)=>{
    const b=document.createElement('button')
    b.textContent=title
    if(!i)b.className='primary'
    b.onclick=()=>{dialog.close();sfx('tap');action()}
    $('#actions').append(b)
  })
  if(!dialog.open)dialog.showModal()
  $('#actions button').focus()
}
function letter(){screen('letter');soundOn();$('#go').focus({preventScroll:true})}
function guide(paused){
  const body=`<p>Llegá a la casa de Sofía antes de derretirte. <b>Tu cuerpo es tu reserva de nieve.</b></p>
    <div class="tip">${icon('dash')}<div>Movete con <b>WASD, flechas o arrastrando</b>. Saltá con Espacio. Si sos grande, empujás cajones.</div></div>
    <div class="tip">${icon('freeze')}<div>Buscá <b>sombra, hielo y somó</b>. Saltá los baches y esquivá los micros. Cada poder te cuesta nieve.</div></div>
    <div class="tip">${icon('ball')}<div><b>F</b> apaga parrillas cercanas. Con 50 % o menos pasás bajo barreras. Con 25 % o menos rodás gratis.</div></div>`
  panel('help','Cómo jugar',body,paused?[['Continuar',resume],['Volver',pause]]:[['Leer la carta',letter],['Volver al inicio',home]])
}
function pause(){
  screen('pause')
  music.pause()
  panel('pause','Una sombrita','<p>Tomate un respiro. Acá no te derretís.</p>',[
    ['Continuar',resume],['Cómo jugar',()=>guide(true)],['Reiniciar recorrido',start],['Volver al inicio',home]])
}
function resume(){screen('play');soundOn()}
function notice(text,sound,seconds=2.2){
  if(sound)sfx(sound)
  if(text){
    $('#toast').textContent=text
    until=game.t+seconds
  }
}
function finish(){
  const result=game.result, lost=result==='lost'
  screen('end')
  const snow=Math.ceil(game.life)
  if(!demo && !lost && snow>best){
    best=snow
    try{localStorage.setItem('camba-snow',best)}catch{}
  }
  const [title,copy]={
    perfect:['¡Llegaste enterito!','Sofía sale corriendo. Al tocar la mano helada de Copito, descubre que la nieve también puede dar abrazos.'],
    home:['¡Lo lograste, camba!','Sofía abre la puerta y recibe un abrazo fresquito. Juntos hacen el primer muñequito de nieve del barrio.'],
    head:['¡Al congelador!','Sofía recoge a Copito y le prepara una casita de hielo entre las cubeteras. ¡Hasta le puso luces!'],
    snow:['La primera nevada','Copito se vuelve un remolino de copos que caen en las manos de Sofía. «Mirá, mamá. ¡Está nevando en Santa Cruz!»'],
    lost:['Te hiciste refresco','Quedó el sombrero de saó, la zanahoria y un charquito con ojos. Probá saltar los bancos y recoger el hielo celeste.']
  }[result]
  const stats=`<p><b>${Math.floor(game.s)} m · ${snow} % de nieve · ${game.ice} hielos</b></p>`
  panel(lost?'fire':'heart',title,'<p>'+copy+'</p>'+stats,[[demo?'Jugar ahora':lost?'Otra oportunidad':'Volver a jugar',start],['Volver al inicio',home]])
}
async function start(asDemo=false){
  if(mode==='loading')return
  demo=asDemo===true
  arrival=0
  demoTime=0
  $('#controls').hidden=$('#stick').hidden=demo
  $('#stopDemo').hidden=!demo
  music.currentTime=0
  soundOn()
  screen('loading')
  endTime=0
  game=new Adventure(notice)
  try{
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
    const {createWorld}=await mod
    world??=createWorld($('#world'),game)
    await world.statues
    notice('¡Yo pensé que aquí era invierno!','enter',2)
    update()
    world.draw(game,clock,0,0,arrival)
    screen('play')
  }catch(error){
    console.error(error)
    panel('help','No se pudo abrir la plaza','Comprobá la aceleración gráfica en Chrome o Edge y volvé a intentarlo.',[['Reintentar',start],['Volver al inicio',home]])
  }
}
$('#start').onclick=()=>{sfx('tap');letter()}
$('#guide').onclick=()=>{sfx('tap');guide(false)}
$('#go').onclick=start
$('#demo').onclick=()=>start(true)
$('#stopDemo').onclick=home
$('#collection').onclick=async()=>{
  screen('museum')
  sfx('tap')
  try{await collection(home)}catch(error){
    console.error(error)
    panel('help','Taller 3D','Revisá que tu navegador tenga aceleración gráfica.',[['Volver al inicio',home]])
  }
}
$('#back').onclick=home
$('#pause').onclick=pause
dialog.oncancel=e=>{
  e.preventDefault()
  dialog.close()
  if(mode==='pause')resume()
  else home()
}

const shortcuts={ShiftLeft:'dash',ShiftRight:'dash',KeyF:'ball',KeyC:'slide',KeyE:'freeze',Space:'jump'}
const arrows=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyD','KeyA']
const buttons=Object.entries(abilities).map(([id,a])=>{
  const button=document.createElement('button')
  button.innerHTML=icon(id)+'<span>'+a.name+'</span><small></small><kbd>'+a.key+'</kbd>'
  button.title={dash:'Avanzá de golpe',ball:'Apagá una parrilla delante tuyo',slide:'Acelerá durante 3 segundos',freeze:'Creá una zona fría por 8 segundos',jump:'Saltá bancos y cajones'}[id]
  button.setAttribute('aria-label',a.name+' · '+button.title)
  // A second finger does not generate a primary click while steering.
  button.onpointerdown=e=>{
    if(e.pointerType==='mouse'||button.disabled||mode!=='play'||demo)return
    e.preventDefault()
    game.use(id)
  }
  button.onclick=e=>{
    if(e.pointerType==='touch'||e.pointerType==='pen')return
    if(mode==='play'&&!demo)game.use(id)
  }
  $('#controls').append(button)
  return {button,id,a}
})
function update(){
  const g=game
  $('#amount').style.width=g.life+'%'
  $('#health').classList.toggle('low',g.life<=25)
  $('#percent').textContent=Math.ceil(g.life)+' %'
  $('#degrees').textContent=Math.round(g.temp)+' °C'
  $('#zone').textContent=g.zone
  $('#district').textContent=names[g.sector]
  $('#distance').textContent=Math.ceil(LENGTH-g.s)+' m'
  $('#travel').style.width=Math.min(100,g.s/LENGTH*100)+'%'
  $('#toast').hidden=g.started&&g.t>until
  if(!g.started)$('#toast').textContent=arrival<2?'¡¿36 °C?! ¡Yo pensé que era invierno!':'Avanzá con ↑ o W, o arrastrá para moverte'
  $('#game').classList.toggle('hit',g.t-g.hit<.32)
  for(const {button,id,a} of buttons){
    const free=id==='dash'&&g.life<=25
    const left=(g.cool[id]||0)-g.t
    button.disabled=left>0||(!free&&g.life<=a.cost)
    button.querySelector('span').textContent=free?'Rodá':a.name
    button.querySelector('small').textContent=left>0?left.toFixed(1)+' s':free||a.cost===0?'Gratis':'−'+a.cost+' %'
  }
  const next=g.items.find(o=>o.dir&&o.s>=g.s-1&&o.s-g.s<8)
  $('#warn').hidden=!next
  if(next){
    const vehicle=next.kind==='micro'?'Micro '+next.line:'Moto'
    $('#warn').textContent=next.dir<0?'← '+vehicle+' por la derecha':vehicle+' por la izquierda →'
  }
}
window.addEventListener('keydown',e=>{
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return
  if(mode==='letter'&&e.code==='Escape')home()
  if(mode==='home'&&e.code==='Enter'&&e.target===document.body)letter()
  if(mode!=='play')return
  if(demo){
    if(e.code==='Escape')home()
    return
  }
  if(arrows.includes(e.code)){e.preventDefault();keys.add(e.code)}
  if(shortcuts[e.code]){
    e.preventDefault()
    if(!e.repeat)game.use(shortcuts[e.code])
  }
  if(e.code==='Escape'||e.code==='KeyP'){
    e.preventDefault()
    pause()
  }
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',()=>{if(mode==='play'&&game.started&&!demo)pause();else resetInput()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play'&&!demo)pause()})
const joystick=$('#stick')
function drag(e){
  if(e.pointerId!==touch?.id)return
  const x=e.clientX-touch.x,y=e.clientY-touch.y
  const norm=Math.max(30,Math.hypot(x,y))
  tx=x/norm;ty=-y/norm
  joystick.querySelector('span').style.transform='translate('+tx*25+'px,'+(-ty*25)+'px)'
}
for(const area of [joystick,$('#world')]){
  area.onpointerdown=e=>{
    if(mode!=='play'||touch||demo)return
    const rect=joystick.getBoundingClientRect()
    const fixed=area===joystick
    touch={id:e.pointerId,x:fixed?rect.left+rect.width/2:e.clientX,y:fixed?rect.top+rect.height/2:e.clientY}
    area.setPointerCapture(e.pointerId)
    drag(e)
  }
  area.onpointermove=drag
  area.onlostpointercapture=e=>{
    if(e.target===area&&e.pointerId===touch?.id)resetInput()
  }
}
const down=(a,b)=>Number(keys.has(a)||keys.has(b))
function frame(now){
  requestAnimationFrame(frame)
  const dt=Math.min(.18,Math.max(0,(now-last)/1000))
  last=now
  if(mode!=='play'&&mode!=='finish')return
  clock+=dt
  if(mode==='play'){
    arrival+=dt
    const x=down('ArrowRight','KeyD')-down('ArrowLeft','KeyA')+tx
    const s=down('ArrowUp','KeyW')-down('ArrowDown','KeyS')+ty
    if(demo){
      if(arrival>=2.8)demoTime+=dt*4
      while(demoTime>=1/60&&!game.result){
        demoStep(game)
        demoTime-=1/60
      }
    }else{
      for(let left=dt;left>0;left-=1/60)game.step(Math.min(left,1/60),x,s)
    }
    update()
    if(game.result){
      screen('finish')
      sfx(game.result==='lost'?'miss':'win')
      music.volume=.14
    }
  }else{
    endTime+=dt
    if(endTime>(game.result==='lost'?2.5:4.3)){
      music.volume=.31
      finish()
    }
  }
  world.draw(game,clock,dt,endTime,arrival)
}
home()
requestAnimationFrame(frame)
