import test from 'node:test'
import assert from 'node:assert/strict'
import {Adventure,course,ending,LENGTH} from '../src/game.js'
import {demoStep} from '../src/demo.js'

test('se puede llegar a Sofía por los cuatro sectores con los controles normales en dos a cuatro minutos',()=>{
  const g=new Adventure()
  let lowest=100
  while(!g.result&&g.t<240){demoStep(g);lowest=Math.min(lowest,g.life)}
  assert.equal(g.result,'perfect')
  assert.equal(g.s,LENGTH)
  assert.ok(g.t>=120&&g.t<=240)
  assert.equal(g.furthest,3)
  assert.ok(g.items.some(o=>o.kind==='grill'&&o.off))
  assert.ok(g.splash&&g.impact&&lowest<50)
})

function run(g,n,x=0,s=0){for(let i=0;i<n;i++)g.step(1/60,x,s)}
function scene(...items){const g=new Adventure();g.items=items;return g}
test('la carta espera y el calor empieza al moverse',()=>{
  const g=new Adventure()
  run(g,250)
  assert.equal(g.life,100)
  run(g,60,0,1)
  assert.ok(g.life<99&&g.s>3)
})
test('la sombra protege y el asfalto derrite más rápido',()=>{
  const g=scene({kind:'shade',x:0,s:0,radius:3})
  g.started=true
  run(g,60)
  assert.ok(g.life>99.8)
  g.s=122
  run(g,60)
  assert.ok(g.life<98.1)
})
test('cada hielo se recoge una sola vez, somó enfría y la zona caduca',()=>{
  const g=scene({kind:'ice',s:0,x:0},{kind:'somo',s:0,x:0})
  g.life=65;g.started=true
  run(g,240)
  assert.ok(Math.abs(g.life-81)<.1)
  run(g,200)
  assert.ok(g.life<80)
  assert.equal(g.ice,1)
})
test('las habilidades cobran nieve, rodar es gratis y no se compra sin saldo',()=>{
  const g=scene()
  for(const k of ['dash','ball','slide','freeze'])assert.ok(g.use(k))
  assert.equal(g.life,72)
  assert.equal(g.use('slide'),false)
  g.t+=20;g.life=4
  assert.equal(g.use('ball'),false)
  assert.ok(g.use('dash'))
  assert.equal(g.life,4)
})
test('disparar apaga la parrilla elegida',()=>{
  const g=scene({kind:'grill',x:2,s:9})
  g.use('ball')
  run(g,60)
  assert.ok(g.items[0].off)
})
test('se empuja siendo grande y solo se pasa por el arco siendo pequeño',()=>{
  const g=scene({kind:'crate',x:0,s:1.4})
  run(g,30,0,1)
  assert.ok(g.items[0].s>2)
  g.items=[{kind:'arch',x:0,s:3}]
  run(g,60,0,1);assert.ok(g.s<3)
  g.life=45
  run(g,60,0,1);assert.ok(g.s>4)
})
test('un salto permite superar un banco',()=>{
  const g=scene({kind:'bench',x:0,s:1.3})
  g.life=46;g.use('jump');run(g,60,0,1)
  assert.ok(g.s>3)
})
test('un micro produce un solo daño durante la inmunidad',()=>{
  const g=scene({kind:'micro',dir:1,phase:11,speed:1,s:0})
  g.started=true;run(g,30)
  assert.ok(g.life>84&&g.life<86)
  assert.equal(g.impact.kind,'micro')
  assert.equal(g.impact.dir,1)
  assert.equal(g.items[0].brake,g.hit)
  assert.deepEqual(new Set(course().filter(o=>o.kind==='micro').map(o=>o.line)),new Set([72,79]))
})
test('el bache frena una vez al entrar, se salta y no cobra nieve extra',()=>{
  const hole={kind:'hole',x:0,s:1.24}
  const a=scene({...hole}),b=scene({...hole})
  b.use('jump')
  run(a,38,0,1);run(b,38,0,1)
  assert.ok(a.splash)
  assert.equal(b.splash,null)
  assert.ok(a.s<b.s)
  assert.equal(a.life,b.life)
  const first=a.splash.t
  run(a,30,0,0)
  assert.equal(a.splash.t,first)
})
test('un hielito no acorta los seis segundos de frescura del somó',()=>{
  const g=scene({kind:'somo',x:0,s:0},{kind:'ice',x:0,s:2})
  run(g,240,0,1)
  assert.equal(g.ice,1)
  assert.equal(g.zone,'Helado')
})
test('derrota y los cuatro finales dependen de la nieve',()=>{
  for(const [life,result] of [[0,'lost'],[4,'snow'],[22,'head'],[60,'home'],[90,'perfect']]){
    assert.equal(ending(life),result)
    const g=scene()
    g.s=LENGTH-.02;g.life=life
    run(g,2,0,1);assert.equal(g.result,result)
  }
})
test('el recorrido incluye los elementos clave de la ciudad',()=>{
  const kinds=new Set(course().map(o=>o.kind))
  for(const kind of ['palm','bench','cart','micro','moto','somo','ice','fan','grill','arch','fridge','crate','dove'])assert.ok(kinds.has(kind))
})
