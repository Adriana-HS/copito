// An itinerary of steering targets in metres. The demo uses the same jumps,
// collisions, traffic, ice and cost of abilities as a human player.
const targets=[
  [0,0],[17,-1.8],[23,-1.8],[35,1.9],[45,2.8],[50,2.8],[57,0],[65,0],
  [72,-2],[80,-2.2],[85,2],[96,2.7],[105,0],[119,1.6],[122,1.7],
  [131,2.8],[144,2],[153,-2],[158,-1],[164,2],[177,-3.3],[184,-3.3],
  [198,-1],[204,2],[214,-1.7],[224,-2],[229,2.9],[235,-3.6],[242,-3.68],
  [245.3,-1.46],[250,.8],[255,2.9],[263,3],[276,-3.1],[286,-2.9],
  [292,1.1],[305,1.7],[312,2.1],[318,-2],[325,-1.75],[332,-3.56],
  [337,-3.3],[342,0],[347,3.2],[357,0],[363,1.6],[369,-.5],[375,-.4],
  [381,-.45],[383,-2.5],[392,2.7],[402,2.7],[418,0],[424,0]
]
export function demoStep(g){
  const i=targets.findIndex(([s],i)=>i>0&&s>=g.s)
  const [old,previous]=targets[i-1], [next,goal]=targets[i]
  const target=previous+(goal-previous)*((g.s-old)/(next-old))
  for(const s of [134,176])if(g.s>=s&&g.s<s+.3&&!g.freeze)g.use('freeze')
  if(g.s>225&&g.s<226&&!g.shot)g.use('ball')
  // Let the first puddle splash, then jump the following ones.
  if(g.items.some(o=>Math.abs(o.x-g.x)<1.8&&o.s-g.s<(o.kind==='hole'?1.28:1.9)&&o.s>g.s&&o.s!==115.8&&['crate','bench','grill','hole'].includes(o.kind)))g.use('jump')
  g.step(1/60,Math.min(1,Math.max(-1,(target-g.x)*5)),1)
}
