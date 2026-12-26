import * as T from 'three'
import { group, ball, box, tube, star, batch, flat, part } from './toys.js'

const ink=0x1b2142, steel=0x354067, chrome=0xb7dfed, cloud=0xfff7db
const red=0xfa3841, mango=0xffb120, gold=0xffdc45, tangerine=0xff6b19
const green=0x00a965, pine=0x096453, mint=0x45faba, aqua=0x05bfdb
const skin=0xc47245, log=0x804128, plank=0xbc622f, cedar=0xed9b49
const sides=[-1,1]
const halfPi=Math.PI/2

function bar(g,c,a,b,w,d=w){
  const start=new T.Vector3(...a), end=new T.Vector3(...b)
  const mid=start.clone().lerp(end,.5)
  const mesh=box(g,c,mid.x,mid.y,mid.z,w,start.distanceTo(end),d)
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize())
}

function wheel(g,x,y,z,r,depth){
  for(const [color,size,w] of [[ink,r,depth],[steel,r*.68,depth+.012],[chrome,r*.52,depth+.023],[ink,r*.22,depth+.042]]){
    tube(g,color,x,y,z,size,w).rotation.x=halfPi
  }
}

function micro(g){
  box(g,ink,0,.44,0,3.92,.22,1.68)
  box(g,cloud,0,1.23,0,4.28,1.49,1.83,.19)
  box(g,green,0,.77,0,4.3,.245,1.85)
  box(g,pine,0,.58,0,4.29,.072,1.84)
  box(g,cloud,0,1.994,0,4.28,.15,1.85,.074)
  for(const s of sides){
    box(g,chrome,s*2.087,.526,0,.21,.145,1.864)
    box(g,pine,0,1.914,.906*s,4.018,.054,.054)
    for(let i=0;i<6;i++){
      const x=-1.64+i*.657
      box(g,ink,x,1.49,s*.91,.586,.704,.038)
      box(g,0x27577a,x,1.491,s*.926,.515,.617,.02)
      box(g,0x42779c,x,1.673,s*.937,.492,.194,.009)
      box(g,0x83b7d2,x-.157,1.379,s*.94,.051,.312,.009).rotation.z=-.28
    }
    for(const x of [-1.406,1.407]){
      wheel(g,x,.36,.84*s,.36,.237)
      box(g,mango,x,.977,.918*s,.15,.053,.028)
    }
    box(g,chrome,1.35,1.007,s*.926,.202,.051,.044)
    box(g,red,-2.14,.845,.729*s,.039,.315,.16)
    box(g,ink,2.149,.84,.685*s,.025,.226,.347)
    box(g,flat(0xffef91),2.171,.84,.651*s,.031,.158,.193)
    box(g,tangerine,2.17,.84,.811*s,.032,.158,.084)
    box(g,ink,s*2.135,1.49,0,.04,.675,1.586)
    box(g,0x295372,s*2.159,1.49,0,.021,.574,1.493)
    box(g,0x5394b8,s*2.168,1.682,0,.012,.162,1.48)
    box(g,chrome,s*2.173,1.493,0,.015,.578,.042)
    box(g,steel,.1,2.09,s*.646,2.5,.074,.064)
  }
  for(const y of [.73,.82,.91])box(g,ink,2.161,y,0,.043,.05,.69)
  box(g,mango,2.196,.516,0,.02,.107,.366)
  // Equipaje amarrado al portaequipajes.
  for(let i=0;i<3;i++){
    const x=-.766+i*.736
    box(g,[red,aqua,gold][i],x,2.203,0,.686,.246,1.075,.064)
    for(const s of sides) box(g,log,x+s*.19,2.208,0,.046,.263,1.085)
  }
}

function moto(g){
  for(const x of [-.709,.709])wheel(g,x,.329,0,.329,.223)
  box(g,steel,-.064,.442,0,.69,.316,.344,.069)
  box(g,red,-.238,.668,0,1.082,.222,.442,.094)
  box(g,ink,-.313,.792,0,.746,.112,.39,.053)
  ball(g,red,.19,.742,0,.298,.163,.225)
  box(g,ink,-.32,.316,0,.88,.092,.127)
  box(g,steel,.384,.972,0,.076,.09,.789)
  box(g,red,.557,.86,0,.225,.254,.408,.078)
  ball(g,flat(0xffffc7),.675,.85,0,.033,.096,.135)
  for(const s of sides){
    bar(g,chrome,[.715,.326,s*.146],[.447,.981,s*.146],.068)
    bar(g,0x3259ac,[-.19,.86,s*.242],[.134,.701,s*.258],.172)
    bar(g,0x25497c,[.128,.711,s*.248],[-.021,.407,s*.265],.141)
    box(g,brownShoe,-.007,.386,s*.264,.32,.116,.167)
    bar(g,tangerine,[-.076,1.187,s*.158],[.096,1.012,s*.264],.139)
    bar(g,skin,[.077,1.011,s*.265],[.401,.979,s*.288],.112)
    ball(g,ink,.404,.976,s*.312,.082)
  }
  box(g,mango,-.143,1.014,0,.37,.454,.409,.115).rotation.z=-.309
  box(g,0x184c6a,-.383,1.061,0,.187,.371,.332,.049).rotation.z=-.27
  ball(g,red,-.015,1.436,0,.257,.25,.258)
  ball(g,ink,.127,1.424,0,.164,.127,.239)
  ball(g,0x49aec6,.184,1.444,0,.113,.076,.226)
  box(g,cloud,-.02,1.681,0,.161,.027,.069)
  box(g,red,-.744,.783,0,.093,.141,.294)
}
const brownShoe=0x422237

function bench(g){
  for(const s of sides){
    box(g,pine,s*.846,.258,0,.123,.516,.624)
    box(g,steel,s*.846,.077,0,.216,.154,.718)
    bar(g,pine,[s*.846,.311,-.184],[s*.846,1.024,-.352],.106)
  }
  box(g,steel,0,.426,0,2.11,.095,.227)
  for(let i=-1;i<=1;i++)box(g,cedar,0,.527,i*.21,2.4,.097,.182)
  for(let i=0;i<2;i++){
    const y=.723+i*.217,z=-.226-i*.047
    box(g,plank,0,y,z,2.4,.183,.089).rotation.x=-.22
    for(const s of sides)ball(g,gold,s*.846,y,z+.045,.023)
  }
}

function crate(g){
  box(g,log,0,.525,0,1.174,.711,1.111)
  for(const s of sides){
    for(const z of sides) box(g,plank,s*.609,.484,z*.568,.14,.968,.14)
    for(let i=0;i<3;i++){
      box(g,cedar,0,.158+i*.315,s*.624,1.38,.246,.09)
      box(g,cedar,s*.649,.158+i*.315,0,.09,.246,1.176)
    }
    box(g,log,0,.809,s*.673,.455,.097,.013)
  }
  for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++){
    const color=[red,mango,0x85cb21,tangerine][(x+2*z+3)%4]
    ball(g,color,x*.37,.945,z*.357,.183,.169,.181)
    ball(g,pine,x*.37+.035,1.112,z*.357,.095,.032,.043).rotation.z=.39
  }
}

function grill(g){
  for(const s of sides){
    for(const z of sides)bar(g,ink,[s*.636,.017,z*.456],[s*.471,.708,z*.34],.083)
    box(g,steel,s*.734,.816,0,.09,.068,1.131)
    box(g,log,s*.793,.776,0,.115,.106,.474)
  }
  box(g,ink,0,.661,0,1.438,.251,1.14,.082)
  box(g,red,0,.611,0,1.449,.069,1.143)
  box(g,flat(0xe13d0b),0,.788,0,1.322,.024,1.008)
  for(let i=-5;i<=5;i++) box(g,steel,i*.133,.821,0,.053,.066,1.109)
  for(const s of sides){
    const steak=group(g,s*.394,.897,-.16)
    steak.rotation.y=s*.34
    ball(steak,0xffbe75,0,0,0,.227,.079,.32)
    ball(steak,0x942e14,0,.018,0,.205,.079,.301)
    for(let i=-1;i<=1;i++) box(steak,brownShoe,0,.087,.103*i,.328,.019,.029)
    ball(g,0xd74b17,s*.341,.915,.337,.263,.077,.078)
  }
}

function fridge(g){
  box(g,0x45c6ed,0,1.075,-.129,1.364,2.15,.91,.109)
  box(g,cloud,0,1.078,.326,1.289,2.054,.042)
  box(g,0x237fbb,0,1.078,.357,1.155,1.934,.04)
  for(let i=0;i<3;i++){
    const y=.23+i*.593
    box(g,0xd6faff,0,y,.461,1.102,.066,.276)
    for(let j=-1;j<=1;j++){
      const cube=box(g,(j+i)%2 ? 0x6bedff:0xc4f7ff,.322*j,y+.189,.451,.27,.264,.252,.042)
      cube.rotation.z=Math.sin(i*4+j)*.125
    }
  }
  // La puerta queda plegada al costado para mantener libre el paso.
  box(g,0x249ac4,-.704,1.078,.052,.124,2.034,1.097,.055)
  box(g,cloud,-.623,1.078,.045,.052,1.878,1.045)
  box(g,chrome,-.773,1.019,-.301,.084,.562,.076)
  box(g,flat(0xccffff),0,1.911,.397,.824,.056,.043)
}

function ice(g){
  const cold=new T.MeshStandardMaterial({color:0x2ac5ff,emissive:0x008da9,roughness:.18})
  box(g,cold,0,.45,0,.879,.879,.879,.112)
  const glint=flat(0xe5ffff)
  box(g,glint,.009,.896,-.258,.541,.015,.044)
  box(g,glint,-.271,.896,-.107,.037,.015,.348)
  for(const s of sides){
    box(g,0xaefbff,s*.441,.492,.036,.01,.412,.064).rotation.x=.445
    box(g,glint,-.244,.594,s*.441,.041,.221,.016).rotation.z=-.373
    box(g,glint,-.157,.654,s*.441,.035,.096,.016).rotation.z=-.373
    box(g,0x94ffff,.071,.214,s*.441,.471,.038,.018)
  }
}

function somo(g){
  tube(g,cloud,0,.312,0,.288,.616,.208)
  tube(g,tangerine,0,.324,0,.272,.282,.242)
  tube(g,gold,0,.1,0,.224,.068)
  tube(g,0xdefaff,0,.617,0,.304,.064)
  tube(g,0xffc65a,0,.654,0,.267,.027)
  for(let i=0;i<3;i++){
    box(g,0xc5f6ff,.141*Math.cos(i*2.1),.681,.141*Math.sin(i*2.1),.119,.093,.112).rotation.y=i*.475
  }
  tube(g,red,-.08,.755,0,.029,.318).rotation.z=.312
  star(g,cloud,0,.34,.273,.095)
}

function cart(g){
  for(const s of sides){
    for(const k of sides)wheel(g,s*.839,.303,k*.523,.303,.13)
    box(g,steel,s*1.027,1.461,.028,.068,1.993,.074)
  }
  box(g,tealShade,0,.759,.029,2.151,.758,1.049,.108)
  box(g,0x16bfa1,0,.888,.035,2.178,.325,1.058)
  box(g,cloud,0,1.173,.032,2.284,.103,1.225)
  box(g,mango,0,.862,.574,1.165,.455,.041)
  for(let i=-1;i<=1;i++)star(g,cloud,i*.343,.859,.604,.133)
  const seller=group(g,0,0,-.471)
  box(seller,green,0,1.294,0,.569,.612,.298,.079)
  box(seller,cloud,0,1.326,.151,.432,.292,.057)
  ball(seller,skin,0,1.774,0,.254,.268,.246)
  for(const s of sides){
    ball(seller,ink,s*.097,1.792,.222,.034)
    ball(seller,skin,s*.254,1.752,0,.054)
    bar(seller,skin,[s*.266,1.477,.006],[s*.39,1.309,.29],.139)
    ball(seller,skin,s*.389,1.309,.319,.095)
  }
  ball(seller,log,0,1.677,.217,.062,.027,.012)
  tube(seller,cedar,0,2.102,0,.193,.214,.281)
  tube(seller,mango,0,1.991,0,.418,.054)
  tube(seller,log,0,2.045,0,.277,.059)
  tube(g,0xffd65a,-.684,1.508,.183,.223,.57)
  tube(g,cloud,-.684,1.801,.183,.242,.073)
  tube(g,red,-.684,1.846,.183,.113,.04)
  for(const s of sides){
    const cup=group(g,.508+s*.177,1.23,.356)
    cup.scale.setScalar(.495)
    somo(cup)
  }
  for(let i=-4;i<=4;i++){
    const color=i%2===0 ? red : cloud
    box(g,color,i*.284,2.51,0,.285,.112,1.559).rotation.x=.14
    box(g,color,i*.284,2.334,.754,.285,.163,.082)
    ball(g,color,i*.284,2.25,.754,.141,.106,.047)
  }
}
const tealShade=0x00848b

// A folded frond with a notched silhouette, shared by both foliage tiers.
function frond(){
  const vertices=[]
  const point=(i,s)=>{
    const t=i/14
    const w=Math.sin(t*Math.PI)**.68*(i%3===1?.42:.58)
    return [s*w,.98*Math.sin(3.45*t)-.371*t-.302*Math.abs(s)*w,t*2.237]
  }
  for(let i=0;i<14;i++)for(const s of sides){
    const a=point(i,0),b=point(i,s),c=point(i+1,s),d=point(i+1,0)
    vertices.push(...a,...c,...b,...a,...d,...c,...a,...b,...c,...a,...c,...d)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.computeVertexNormals()
  return geo
}
const leaf=frond()
function palm(g){
  tube(g,plank,0,1.993,0,.181,3.986,.308,10)
  for(let i=0;i<11;i++){
    const r=.329-.011*i
    tube(g,i%2?log:cedar,0,.179+i*.342,0,r,.112,r,10)
  }
  for(let i=0;i<15;i++){
    const lower=i<9
    const color=[0x009666,0x00785c,0x36bd5f,0x47b456,0x11a463][i%5]
    const l=part(g,leaf,color,0,lower?3.831:4.012,0)
    l.rotation.order='YXZ'
    l.rotation.y=lower?i*Math.PI*2/9:i*Math.PI/3+.181
    l.rotation.x=lower?.162:-.243
    l.scale.set(lower?1:.838,lower?.827:.893,lower?1:.776)
  }
  for(let i=0;i<4;i++) ball(g,0x904820,.263*Math.sin(i*1.57),3.703,.263*Math.cos(i*1.57),.197)
}

function dove(g){
  for(const s of sides){
    box(g,tangerine,.018,.046,s*.057,.105,.092,.034)
    ball(g,chrome,-.074,.184,s*.086,.167,.073,.061).rotation.z=-.32
  }
  ball(g,cloud,0,.19,0,.189,.122,.12)
  ball(g,cloud,.134,.312,0,.103)
  for(const s of sides)ball(g,ink,.179,.336,s*.083,.016)
  tube(g,tangerine,.251,.306,0,.005,.1,.037,8).rotation.z=-halfPi
  box(g,cloud,-.205,.237,0,.206,.056,.157).rotation.z=-.297
}

function arch(g){
  for(const s of sides){
    box(g,steel,s*1.191,.076,0,.603,.152,.744)
    box(g,tangerine,s*1.17,.855,0,.538,1.479,.513)
    for(const y of [.419,.985])box(g,cloud,s*1.17,y,0,.544,.238,.521)
    box(g,ink,s*1.171,1.866,0,.371,.082,.436)
    ball(g,flat(0xffcb25),s*1.171,1.921,0,.124,.102,.127)
  }
  box(g,ink,0,1.591,0,3,.482,.611)
  for(let i=-4;i<=4;i++){
    for(const s of sides)box(g,i%2?cloud:tangerine,i*.307,1.59,s*.313,.243,.416,.04).rotation.z=-.355
  }
  for(const face of sides){
    box(g,ink,0,1.592,face*.344,.559,.472,.055)
    for(const s of sides)bar(g,gold,[s*.162,1.619,face*.391],[0,1.453,face*.391],.078,.049)
    box(g,gold,0,1.614,face*.391,.078,.261,.047)
  }
}

const builders={micro,moto,bench,crate,grill,fridge,ice,somo,cart,palm,dove,arch}
export function prop(kind){
  const model=new T.Group()
  model.name=kind
  builders[kind](model)
  batch(model)
  return model
}
