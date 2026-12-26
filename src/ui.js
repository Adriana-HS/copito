const icons={
  cube:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10M8 5l9 5',
  dash:'M2 8h6M2 12h4M2 16h6M14 2 6 14h6l-2 8 12-13h-8z',
  slide:'M2 19h20M4 15l5-5 4 4 7-6M15 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 14l3-3',
  jump:'M12 19V4M5 11l7-7 7 7M3 21h18',
  ball:'M21 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M14 6q-3 0-3 3M3 14l-1 2M6 17l-3 4M10 19l-1 2',
  freeze:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-2-1-4M18 19l-1-4 4-2M3 13l4 2-1 4M18 5l-1 4 4 2',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  play:'M6 4Q6 2 8 3L21 11Q22.5 12 21 13L8 21Q6 22 6 20Z',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12.5 12 14M12 17h.01',
  sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 4q8 8 0 16',
  mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6M22 9l-6 6',
  expand:'M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5',
  pause:'M6 5h3v14H6zM15 5h3v14h-3z',
  undo:'M3 5v6h6M3 11C7 1 21 4 21 13Q20 23 8 20',
  timer:'M9 2h6M12 2v3M20 5l-2 2M20.5 13.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0M12 9v5l3 1',
  rewind:'M12 12l10-8v16zM2 12l10-8v16z',
  tree:'M12 2l-7 9h3l-5 7h18l-5-7h3zM12 18v4',
  bulb:'M9 21h6M9 17c0-4-4-3-4-9a7 7 0 0 1 14 0c0 6-4 5-4 9z',
  fire:'M12 2q1 5-2 9L7 7q-4 6-2 10a8 8 0 0 0 14-1Q21 10 12 2z',
  bone:'M4 14A3 3 0 1 0 7 19a3 3 0 1 0 5-3l4-4a3 3 0 1 0 4-5 3 3 0 1 0-5-3L6 13Z',
  check:'M4 12l5 5L20 6',
  heart:'M12 21L3 12C-2 4 8 0 12 7C16 0 26 4 21 12Z',
  star:'M12 2l3 6.6 7 1-5 5 .9 7-5.9-3.5L6 21.6l1-7-5-5 7-1Z'
}
export const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" fill="${['heart','star','rewind','play','pause'].includes(name)?'currentColor':'none'}"><path d="${icons[name]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
export const $=s=>document.querySelector(s)

let ctx
export let audible=true
export function sfx(type){
  if(!audible || !window.AudioContext) return
  ctx??=new AudioContext()
  if(ctx.state==='suspended')ctx.resume()
  if(type==='horn'||type==='splash'){
    const horn=type==='horn'
    const emit=(f,d,offset)=>{
      const now=ctx.currentTime+offset, osc=ctx.createOscillator(),vol=ctx.createGain()
      osc.type=horn?'sawtooth':'sine'
      osc.frequency.setValueAtTime(f,now)
      osc.frequency.exponentialRampToValueAtTime(f*(horn?.83:3),now+d)
      vol.gain.setValueAtTime(.001,now)
      vol.gain.exponentialRampToValueAtTime(horn?.024:.036,now+.013)
      vol.gain.exponentialRampToValueAtTime(.001,now+d)
      osc.connect(vol).connect(ctx.destination)
      osc.start(now)
      osc.stop(now+d)
    }
    if(horn)for(const f of [305,385]){emit(f,.135,0);emit(f,.28,.145)}
    else for(let i=0;i<8;i++)emit(130+(i*71)%340,.12,i*.028)
    return
  }
  const [start,end,duration,wave]={
    tap:[480,870,.095], enter:[720,1440,.23], tick:[380,280,.06],
    reverse:[1330,85,.78,'triangle'], win:[620,1860,.75], miss:[320,160,.35]
  }[type]
  const now=ctx.currentTime, osc=ctx.createOscillator(), vol=ctx.createGain()
  osc.type=wave||'sine'
  osc.frequency.setValueAtTime(start,now)
  osc.frequency.exponentialRampToValueAtTime(end,now+duration)
  vol.gain.setValueAtTime(.001,now)
  vol.gain.exponentialRampToValueAtTime(.095,now+.01)
  vol.gain.exponentialRampToValueAtTime(.001,now+duration)
  osc.connect(vol).connect(ctx.destination)
  osc.start()
  osc.stop(now+duration)
}
$('#sound').onclick=()=>{
  audible=!audible
  $('#theme').muted=!audible
  $('#sound').innerHTML=icon(audible?'sound':'mute')
  $('#sound').setAttribute('aria-label',audible?'Silenciar sonido':'Activar sonido')
  sfx('tap')
}
$('#expand').hidden=!document.fullscreenEnabled
$('#expand').onclick=async()=>{
  if(document.fullscreenElement) await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
}
for(let i=0;i<34;i++){
  const point=document.createElement('em')
  point.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:-${Math.random()*6}s`
  $('#motes').append(point)
}
