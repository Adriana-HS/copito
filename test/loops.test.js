import test from 'node:test'
import assert from 'node:assert/strict'
import {Game,spots,spotAt,DURATION,poseAt} from '../src/game.js'

function go(game,id){
  game.target=spots.find(s=>s.id===id)
  while(game.target && game.time<DURATION) game.step(1/60)
  assert.equal(spotAt(game.player),id)
}
test('El reloj espera el primer movimiento',()=>{
  const game=new Game()
  game.step(10)
  assert.equal(game.time,0)
  game.step(.1,1,0)
  assert.equal(game.time,.1)
})
test('Los ecos reproducen también el paso por el horno y se quedan al adelantar',()=>{
  const game=new Game()
  go(game,'oven')
  const ovenTime=game.time
  go(game,'tree')
  const frames=game.frames
  game.finish()
  game.reset()
  assert.equal(game.stateAt(0).active.size,0)
  assert.equal(spotAt(poseAt(frames,ovenTime)),'oven')
  assert.equal(game.stateAt(ovenTime).active.has('oven'),true)
  assert.equal(game.stateAt(15).active.has('tree'),true)
  assert.equal(game.stateAt(15).active.has('oven'),true)
})
test('No hay victoria sin horno. Las vueltas fallidas no quitan copias',()=>{
  const g=new Game()
  for(const id of ['tree','lights','dog']){
    go(g,id)
    assert.equal(g.finish(),'saved')
    g.reset()
  }
  go(g,'sofia')
  assert.equal(g.finish(),'retry')
  g.reset()
  assert.equal(g.echoes.length,3)
  go(g,'oven')
  go(g,'sofia')
  assert.equal(g.canWin,true)
  assert.equal(g.finish(),'win')
})
test('No se duplican puestos. Deshacer elimina también las acciones de la copia',()=>{
  const g=new Game()
  go(g,'oven')
  go(g,'lights')
  g.finish()
  g.reset()
  go(g,'lights')
  assert.equal(g.finish(),'retry')
  assert.equal(g.echoes.length,1)
  g.undo()
  assert.equal(g.echoes.length,0)
  assert.equal(g.coveredOven,false)
})
test('Se puede ganar al agotarse el tiempo real en cuatro vueltas',()=>{
  const g=new Game()
  for(const id of ['dog','tree','lights','sofia']){
    if(id==='lights') go(g,'oven')
    go(g,id)
    while(g.time<DURATION) g.step(1/30)
    assert.equal(g.finish(),id==='sofia'?'win':'saved')
    g.reset()
  }
  assert.equal(g.rounds,4)
})
