import test from 'node:test'
import assert from 'node:assert/strict'
import {Adventure,course,ending,LENGTH} from '../src/game.js'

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
