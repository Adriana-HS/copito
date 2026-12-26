import * as T from 'three'
import { batch, box, flat, group, part, star, tube } from './toys.js'

const cream=0xffedbd, ivory=0xfff8dd, beam=0x6e3840, brick=0xc86347,
  honey=0xfba82f, aqua=0x149f9c, green=0x23836c, pine=0x07534e,
  red=0xe53c4e, purple=0x442d53, shadow=0x27244c, navy=0x164264
const paints=[0xffb744,0x67d9ce,0xfa8c70,0x63a4dd,0xffce85,0xf89bad,0x70c997]
const roofs=[0xc7523e,0xd54d39,0xe7693c,0xb74443]
const lights=[0xffec7d,0xff6378,0x69ffff,0xffba58,0xc4ff7c].map(flat)
const lantern=flat(0xffdf7a)
const panes=flat(0xffb84a)
const half=new T.CircleGeometry(1,14,0,Math.PI)
const sphere=new T.SphereGeometry(1,8,6)
const bauble=new T.IcosahedronGeometry(1,0)
const disc=new T.CircleGeometry(1,16)
const sides=[-1,1]
const PI=Math.PI
const pick=(list,i)=>list[Math.abs(i)%list.length]
const oval=(p,c,x,y,z,w,h=w,d=w)=>part(p,sphere,c,x,y,z,w,h,d)
const jewel=(p,c,x,y,z,r)=>part(p,bauble,c,x,y,z,r,r,r)
const round=(p,c,x,y,z,r)=>part(p,disc,c,x,y,z,r,r,1)

function arch(p,x,y,z,w,h,c,trim=cream){
  const r=w/2
  box(p,trim,x,y+(h-r)/2,z,w+.2,h-r,.13)
  part(p,half,trim,x,y+h-r,z+.063,r+.1,r+.1,1)
  box(p,c,x,y+(h-r)/2,z+.074,w,h-r,.04)
  part(p,half,c,x,y+h-r,z+.094,r,r,1)
}

function string(p,x,y,z,length,n,drop=.32){
  for(let i=0;i<=n;i++){
    const u=i/n
    const dy=Math.sin(u*PI)*drop
    const px=x+(u-.5)*length
    box(p,pine,px,y-dy,z,length/n+.05,.042,.05).rotation.z=-Math.cos(u*PI)*PI*drop/length
    jewel(p,pick(lights,i+Math.floor(y*5)),px,y-dy-.095,z+.04,.104)
  }
}

function flag(p,x,y,z){
  tube(p,cream,x,y-1.2,z,.04,2.6,.04,8)
  for(let i=0;i<3;i++)box(p,i===1?ivory:green,x+.54,y-i*.21,z,1.08,.211,.05)
  jewel(p,honey,x,y+.14,z,.09)
}

// Hand-cut fronds on a curved central rib. Two triangles per side per slice.
function frondGeometry(){
  const v=[]
  const point=(i,side)=>{
    const u=i/14
    const w=Math.sin(Math.PI*Math.pow(u,.77))*.205*(i%2?1:.7)
    return [u+Math.abs(side)*w*.6,1.42*u-1.62*u*u-Math.abs(side)*w*.55,w*side]
  }
  for(let i=0;i<14;i++){
    for(const side of sides){
      const a=point(i,0), b=point(i+1,0),c=point(i,side),d=point(i+1,side)
      if(side===1) v.push(...a,...c,...b,...c,...d,...b)
      else v.push(...a,...b,...c,...c,...b,...d)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3))
  g.computeVertexNormals()
  return g
}
const frond=frondGeometry()
const leafColors=[0x258e52,0x4abd55,0x78c950,0x29a869,0x16764e].map(color=>
  new T.MeshStandardMaterial({color,side:T.DoubleSide}))

function palm(p,x,z,height,index){
  const h=height/7
  for(let j=0;j<7;j++){
    tube(p,j%2?0xba6240:0x945035,x+Math.sin(j*.52)*.16,(j+.5)*h,z,.14,h+.05,.205,8)
  }
  const crown=group(p,x,height,z)
  // Flatten the canopy facing the runner on particularly narrow sidewalks.
  const clearance=Math.abs(p.position.x)-z-5.82
  crown.scale.z=Math.min(1,clearance/(height*.436))
  for(let j=0;j<10;j++){
    const length=(j<6?1.85:1.32)*height/4.8
    const leaf=part(crown,frond,pick(leafColors,index+j),0,0,0,length,length,length)
    leaf.rotation.order='YXZ'
    leaf.rotation.y=(j<6?j*PI/3:j*PI/2+.56)+index
    leaf.rotation.z=j<6?-.17+j%3*.1:.55
  }
  for(const d of sides)oval(p,0x9e622e,x+d*.16,height-.18,z+.08,.15,.2,.15)
}

function planter(p,x,z,l=1.85){
  box(p,0xc25836,x,.23,z,l,.46,.69)
  box(p,0xf3884b,x,.43,z,l+.09,.13,.78)
  for(let i=0;i<5;i++){
    const px=x+(i-2)*l/5
    oval(p,i%2?green:0x5dbb57,px,.58,z,.32,.3,.33)
    jewel(p,i%2?0xff5884:honey,px,.8,z+.136,.146)
  }
}

function bench(p){
  for(const a of sides){
    box(p,navy,a*.95,.37,0,.11,.72,.56)
    box(p,navy,a*.95,.96,-.29,.11,.99,.11)
    box(p,navy,a*.95,.89,.02,.12,.12,.69)
  }
  for(let i=0;i<3;i++){
    box(p,0xcb6731,0,.606,i*.198-.19,2.21,.12,.18)
    box(p,0xe58839,0,.903+i*.18,-.26,2.21,.157,.095)
  }
}

function lamp(p,x,z){
  tube(p,navy,x,.27,z,.145,.54,.23,8)
  tube(p,navy,x,1.95,z,.064,3.1,.064,8)
  tube(p,honey,x,3.35,z,.13,.12,.13,8)
  oval(p,lantern,x,3.64,z,.258,.32,.258)
  tube(p,navy,x,4,z,.025,.32,.35,8)
  jewel(p,honey,x,4.19,z,.087)
  for(const a of sides)oval(p,red,x+.129*a,2.85,z+.072,.135,.15,.1)
}

function cross(p,x,y,z){
  box(p,honey,x,y,z,.09,1.05,.09)
  box(p,honey,x,y+.2,z,.65,.087,.09)
}

function cathedral(p){
  const rose=0xe88f69, deep=0xc15942, buff=0xffbe89
  // Front arcade, pediment and circular rose window.
  box(p,rose,0,2.88,-3.38,10.2,5.76,6.76)
  for(let i=-1;i<=1;i++){
    arch(p,i*1.86,.08,.06,1.54,3.32,deep,buff)
    arch(p,i*1.86,.08,.18,1.21,3.04,shadow,rose)
    arch(p,i*1.86,.08,.29,.97,2.73,beam,deep)
    box(p,buff,i*1.86,1.1,.39,.046,2.1,.04)
  }
  for(let i=-1.5;i<=1.5;i++){
    const x=i*1.85
    box(p,buff,x,1.94,.36,.26,3.88,.28)
    for(const y of [.2,2.4,3.73])box(p,cream,x,y,.39,.435,.15,.39)
  }
  for(const h of [3.92,5.68])box(p,buff,0,h,.1,6.28,.21,.58)
  round(p,deep,0,4.82,.14,.86)
  round(p,cream,0,4.82,.16,.736)
  round(p,navy,0,4.82,.17,.64)
  for(let i=0;i<8;i++){
    round(p,lantern,Math.cos(i*PI/4)*.429,4.82+Math.sin(i*PI/4)*.429,.187,.124)
  }
  round(p,lantern,0,4.82,.19,.18)
  for(let j=0;j<11;j++)box(p,rose,0,5.84+j*.139,-.55,5.92-.51*j,.16,1.36)
  for(const a of sides){
    box(p,buff,1.49*a,6.54,.18,3.57,.19,.34).rotation.z=-a*.47
    arch(p,1.94*a,4.32,.08,.645,1.04,shadow,buff)
  }
  cross(p,0,7.8,.04)
  for(const side of sides){
    const tower=group(p,side*4.3,0,.32)
    box(tower,rose,0,3.7,-1.45,2.73,7.4,2.9)
    box(tower,deep,0,8.42,-1.45,2.38,2.23,2.55)
    for(const a of sides){
      box(tower,buff,a*1.13,3.66,.063,.2,7.32,.21)
      box(tower,rose,a*.94,8.47,-.147,.21,2.13,.21)
    }
    for(const h of [.31,2.82,4.95,7.12,7.36,9.52]){
      box(tower,h===7.12?deep:buff,0,h,-1.45,h<9?3.02:2.76,.195,3.26)
    }
    arch(tower,0,.8,.024,.97,1.64,deep,buff)
    arch(tower,0,3.27,.024,.97,1.35,shadow,buff)
    arch(tower,0,7.78,-.12,1.11,1.55,shadow,buff)
    tube(tower,honey,0,8.42,.024,.155,.45,.35,12)
    for(const s of sides){
      const face=group(tower,s*1.205,0,-1.45)
      face.rotation.y=s*PI/2
      arch(face,0,7.78,.017,1.1,1.55,shadow,rose)
    }
    round(tower,deep,0,6.05,.08,.865)
    round(tower,cream,0,6.05,.09,.74)
    box(tower,beam,0,6.21,.12,.08,.43,.06)
    box(tower,beam,.16,5.94,.12,.46,.081,.06).rotation.z=-.57
    oval(tower,brick,0,9.65,-1.45,1.18,.97,1.18)
    tube(tower,buff,0,10.65,-1.45,.13,.51,.33,8)
    cross(tower,0,11.36,-1.45)
  }
  string(p,0,3.94,.72,5.6,17)
  planter(p,4.3,1.28)
  planter(p,-4.3,1.28)
}

function person(p,x,z,i,scale=1){
  const a=group(p,x,0,z)
  a.scale.setScalar(scale)
  const shirt=pick([aqua,0xff6138,honey,red,0x944cb5],i)
  const skin=pick([0xda8051,0xffaf73,0xae5e3b],i)
  for(const d of sides){
    box(a,navy,d*.133,.33,0,.195,.49,.218)
    oval(a,beam,d*.133,.11,.04,.135,.112,.165)
    oval(a,skin,d*.295,.716,0,.085,.22,.101)
  }
  tube(a,shirt,0,.765,0,.221,.49,.28,8)
  oval(a,skin,0,1.243,0,.304,.332,.3)
  oval(a,0x3e2234,0,1.402,-.04,.32,.238,.315)
  for(const d of sides)jewel(a,shadow,d*.116,1.251,.277,.04)
  if(i%2){
    tube(a,honey,0,1.5,0,.461,.074,.461,12)
    tube(a,0xffdf89,0,1.62,0,.221,.224,.324,12)
  }else{
    tube(a,red,0,1.661,0,.015,.433,.354,12)
    tube(a,ivory,0,1.49,0,.34,.13,.34,12)
    jewel(a,ivory,0,1.901,0,.113)
  }
}

function awning(p,c,width,h,z,n=9){
  const w=width/n
  for(let i=0;i<n;i++){
    const color=i%2?cream:c
    const x=(i-(n-1)/2)*w
    box(p,color,x,h+.325,z-.88,w+.012,.11,1.92).rotation.x=.35
    box(p,color,x,h-.092,z,w,.23,.098)
    oval(p,color,x,h-.169,z,w*.5,.181,.072)
  }
}

function stall(p,i){
  const color=pick([red,aqua,0xff9635,0x9b55bf,0x468aed],i)
  box(p,0xe18f42,0,.449,.126,4.22,.893,1.01)
  for(let j=0;j<8;j++)box(p,0x9f4d30,j*.526-1.85,.435,.647,.039,.83,.04)
  box(p,cream,0,.874,.16,4.37,.13,1.19)
  person(p,.21,-.77,i,1.08)
  for(const a of sides)box(p,beam,a*1.993,1.369,.178,.124,2.74,.143)
  for(let k=-1;k<=1;k++){
    const x=1.36*k
    const c=pick([0xffce25,0xfb4632,0x8fcd39,0xff8330,0x9d5090],i+k)
    box(p,beam,x,1,.198,1.27,.21,.913)
    box(p,0xe8ac64,x,1.03,.663,1.31,.125,.053)
    for(let j=-1;j<=1;j++){
      for(let a=0;a<2;a++)oval(p,c,x+j*.35,1.203,.407-a*.401,.17,.177,.18)
      jewel(p,green,x+j*.35+.067,1.376,.406,.059)
    }
  }
  awning(p,color,4.862,2.388,.864,9)
  string(p,0,2.282,1.002,3.89,10,.155)
}

function wreath(p,x,y,z,r){
  for(let j=0;j<12;j++){
    const a=j*PI/6
    jewel(p,j%2?pine:green,x+Math.cos(a)*r,y+Math.sin(a)*r,z,r*.422)
  }
  for(const d of sides)oval(p,red,x+d*r*.271,y-r*.847,z+r*.265,r*.39,r*.303,r*.22)
}

function gift(p,x,z,c,size){
  box(p,c,x,size*.5,z,size,size,size)
  box(p,honey,x,size*.5,z,size+.02,size+.02,size*.157)
  box(p,honey,x,size*.5,z,size*.15,size+.034,size+.02)
  for(const d of sides)oval(p,honey,x+d*size*.095,size*1.052,z,size*.145,size*.11,size*.071)
}

function fir(p,x,z,h){
  tube(p,beam,x,h*.14,z,h*.064,h*.28,h*.064,8)
  for(let i=0;i<3;i++){
    const r=h*(.33-.055*i)
    tube(p,i===1?green:pine,x,h*(.382+i*.21),z,.02,h*.427,r,10)
    for(let k=0;k<6;k++){
      const a=(k+i*.5)*PI/3
      jewel(p,pick(lights,k+i),x+Math.sin(a)*r*.821,h*(.24+.21*i),z+Math.cos(a)*r*.821,.107)
    }
  }
  star(p,lantern,x,h*1.05,z,.14*h)
}

function house(p,i,festive=false,finale=false){
  const w=finale?10.7:7.62, h=finale?4.35:3.67
  const c=finale?0xffaa68:pick(paints,i),roof=pick(roofs,i)
  const glass=festive?panes:navy
  box(p,c,0,h/2,-2.71,w,h,5.42)
  box(p,cream,0,.29,-2.7,w+.09,.58,5.56)
  box(p,beam,0,h-.136,-2.36,w+.24,.28,6.57)
  for(const a of sides){
    box(p,roof,0,h+.57,-2.46+a*1.89,w+.42,.212,3.97).rotation.x=a*.34
    for(let j=-8;j<=8;j++){
      box(p,brick,j*(w/16),h+.687,-2.46+a*1.89,.116,.109,3.97).rotation.x=a*.34
    }
    const x=a*w*.31
    arch(p,x,.91,.04,1.259,1.87,glass)
    for(const j of [-1,0,1])box(p,beam,x+j*.393,1.754,.158,.051,1.658,.038)
    box(p,beam,x,1.934,.169,1.29,.075,.053)
    box(p,cream,x,.866,.128,1.69,.145,.36)
    for(const j of sides)box(p,pick([green,navy,aqua],i),x+j*.928,1.66,.122,.341,1.391,.081)
    box(p,cream,a*(w/2-.315),1.766,.893,.217,3.541,.225)
    box(p,beam,a*(w/2-.315),.363,.893,.368,.73,.379)
    box(p,cream,a*(w/2-.315),3.214,.893,.433,.185,.445)
    if(festive)planter(p,x,.594,1.56)
  }
  box(p,roof,0,h+1.286,-2.46,w+.56,.183,.267)
  arch(p,0,0,.068,1.685,2.961,beam)
  arch(p,0,0,.18,1.363,2.739,finale?panes:0x9c432c,brick)
  box(p,beam,0,1.154,.318,.061,2.341,.062)
  for(const a of sides)jewel(p,honey,a*.176,1.183,.383,.069)
  if(festive){
    string(p,0,h-.245,1.414,w,22,.397)
    wreath(p,0,2.185,.396,.369)
    gift(p,-1.224,1.333,red,.649)
    gift(p,-1.691,1.489,aqua,.477)
    if(finale){
      for(const a of sides){
        string(p,a*2.55,h+1.246,-2.41,4.86,12,.043)
        for(let j=0;j<7;j++)jewel(p,pick(lights,j),a*1.118,.526+j*.361,.538,.122)
      }
      star(p,lantern,0,h+.225,1.591,.59)
      gift(p,1.609,1.479,red,.76)
      gift(p,2.191,1.82,honey,.55)
    }
  }else if(i%3===0)awning(p,pick([aqua,red,0xf38037],Math.floor(i/3)),5.86,2.7,1.821)
  else if(i%2)flag(p,-2.154,4.674,.643)
}

// A building's local +Z faces the road. World -Z is travel direction.
export function city(parent,includeCathedral=true){
  const blocks=new Map()
  function blockAt(s){
    const id=Math.floor(s/24)
    if(!blocks.has(id))blocks.set(id,group(parent,0,0,-id*24))
    return blocks.get(id)
  }
  function slot(side,s,offset,turn=0){
    const block=blockAt(s)
    const g=group(block,side*offset,0,-s-block.position.z)
    g.rotation.y=side*(turn-PI/2)
    return g
  }
  if(includeCathedral)cathedral(slot(-1,18,9.16,.342))
  for(const a of sides){
    for(let i=-1;i<13;i++){
      const s=i*8+4+(a>0?2:0)
      if(a<0 && s>7 && s<30)continue
      const p=slot(a,s,7.125)
      palm(p,-2,0,4.57+(i+1)%3*.39,i+a)
      if(i%3===0)lamp(p,2.129,0)
      if(i%3===1)planter(p,.591,.357,2.571)
      else bench(p)
      if(i%2===1)person(p,1.66,.547,i+a,.965)
      if(i===4 || i===9)stall(slot(a,s+2,10.04,.15),i+a)
      if(i%4===2)fir(p,2.996,-1.992,3.453)
      if(i%2===0)palm(p,1,-6.82,6.88,i)
      house(slot(a,s,17.85),i+3*a)
    }
    for(let i=0;i<13;i++){
      const s=109+i*8+(a>0?.228:0)
      house(slot(a,s,8.237,0),i+4*a)
      const b=slot(a,s+3.91,6.724)
      if(i%4===1)lamp(b,0,0)
      else if(i%3===0)palm(b,0,-.7,4.667,i)
      if(i%3===2)person(b,-1.395,.031,i+a,1.035)
      else if(i%2===1)planter(b,-1.834,0)
    }
    for(let i=0;i<17;i++){
      const s=213+i*6.13
      stall(slot(a,s,7.256,.055),i+3*a)
      const b=slot(a,s+2.895,7.748)
      if(i%3===0)palm(b,0,0,4.46,i)
      if(i%2===1)person(b,0,1.181,i,1.03)
      if(i%3===1)lamp(b,0,-1.08)
    }
    for(let i=0;i<13;i++)house(slot(a,214+i*8,12.345),i+7*a)
    for(let i=0;i<11;i++){
      const s=319.5+i*9.38
      house(slot(a,s,8.75),i+5*a,true)
      const b=slot(a,s+4.488,7.625)
      if(i%2===0)fir(b,0,0,3.58)
      else palm(b,0,0,5.23,i+a)
      if(i%3===0){
        person(b,-1.665,.911,i+a,1.142)
        person(b,-.944,1.291,i+a+1,.78)
      }else lamp(b,-1.223,.796)
    }
  }
  house(slot(0,425,0),0,true,true)
  for(const b of blocks.values()){
    batch(b)
    // Drop the emptied groups left by instancing.
    for(const child of [...b.children]){
      if(child.isGroup && !child.getObjectByProperty('isMesh',true))child.removeFromParent()
    }
    b.updateMatrixWorld(true)
    b.traverse(o=>{o.matrixAutoUpdate=false})
  }
  function cityUpdate(s){
    for(const [id,b] of blocks){
      const dz=id*24-s
      b.visible=dz<61 && dz>-36
    }
  }
  cityUpdate(0)
  return cityUpdate
}
