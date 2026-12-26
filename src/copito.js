import * as T from 'three'
import { ball, batch, box, flat, group, part, ring, shadow, tube } from './toys.js'

const snow = 0xf5fbff, cream = 0xffefd4, ink = 0x27182d, red = 0xe51e39
const { clamp, smoothstep } = T.MathUtils
const tau = Math.PI * 2

// A coiled palm crown, a broad upturned brim and the green-white ribbon.
function sombrero(parent) {
  const cap=group(parent)
  const weave=document.createElement('canvas')
  weave.width=512;weave.height=256
  const pen=weave.getContext('2d')
  pen.fillStyle='#ba8749'
  pen.fillRect(0,0,512,256)
  for(let j=0;j<32;j++)for(let i=-1;i<=64;i++){
    pen.strokeStyle=['#ffe392','#ffedb0','#f6d079','#ffe998'][(i+3*j+4)%4]
    pen.lineWidth=5.8
    pen.beginPath()
    pen.moveTo(i*8+(j%2?4:0),j*8)
    pen.lineTo(i*8+(j%2?0:4),j*8+8)
    pen.stroke()
  }
  const tex=new T.CanvasTexture(weave)
  tex.colorSpace=T.SRGBColorSpace
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.repeat.set(2,1)
  tex.anisotropy=4
  const straw=new T.MeshStandardMaterial({map:tex,roughness:.9,side:T.DoubleSide})
  const profile=[[0,.575],[.086,.596],[.23,.574],[.33,.54],[.39,.48],[.415,.396],[.426,.243],[.51,.253],[.62,.263],[.72,.293],[.789,.328],[.822,.361],[.827,.325],[.781,.285],[.661,.231],[.486,.208],[.39,.203],[.35,.262],[.28,.452],[0,.531]]
  part(cap,new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),64),straw,0,0,0)
  for(const [r,y,tint,width] of [[.822,.347,0x368448,.018],[.42,.262,cream,.021],[.418,.346,0x007848,.013]]){
    ring(cap,tint,0,y,0,r,width).rotation.x=Math.PI/2
  }
  tube(cap,cream,0,.281,0,.431,.071,.433,52)
  tube(cap,0x00834c,0,.344,0,.425,.069,.432,52)
  for(let i=0;i<12;i++){
    const a=i*tau/12
    const stitch=ball(cap,0xda9a3f,Math.sin(a)*.091,.598,Math.cos(a)*.091,.023,.014,.044)
    stitch.rotation.y=a+.95
  }
  cap.rotation.x=-.075
  return cap
}

function face(parent) {
  const head = group(parent)
  const shell = group(head)
  ball(shell, snow, 0, 0, 0, .469, .438, .47)
  const features = []
  const shine = flat(0xffffff)
  for (const side of [-1, 1]) {
    ball(shell, 0xff99a4, side * .282, -.066, .37, .082, .05, .023).rotation.y = side * .63
    const eye = group(head, side * .181, .037, .433)
    eye.rotation.y = side * .35
    ball(eye, ink, 0, 0, 0, .067, .089, .042)
    ball(eye, shine, -.019, .032, .038, .021)
    ball(eye, shine, .022, -.02, .039, .009)
    batch(eye)
    const brow = ball(head, ink, side * .184, .145, .41, .052, .014, .02)
    features.push({ side, eye, brow })
  }
  batch(shell)
  const mouth = group(head, 0, -.132, .448)
  mouth.rotation.x = .29
  const smile = new T.Shape()
  smile.moveTo(-.115, .051)
  smile.quadraticCurveTo(0, .02, .115, .051)
  smile.bezierCurveTo(.096, -.114, -.096, -.114, -.115, .051)
  const happy = part(mouth, new T.ShapeGeometry(smile), flat(0x4c1628), 0, 0, .017)
  const gasp = ball(mouth, 0x4c1628, 0, 0, 0, .114, .068, .027)
  ball(mouth, 0xff6782, 0, -.03, .021, .071, .029, .01)
  box(mouth, cream, 0, .038, .022, .069, .029, .011, .004)
  const nose = group(head, 0, -.021, .448)
  tube(nose, 0xff7310, 0, 0, .133, .013, .267, .078, 14).rotation.x = Math.PI / 2
  ring(nose, 0xd84d07, 0, 0, .083, .057, .005)
  ring(nose, 0xd84d07, 0, 0, .157, .039, .004)
  batch(nose)
  const cap = sombrero(head)
  const bead = ball(head, 0x46c8ff, .336, .128, .305, .043, .066, .037)
  function emote(temp, life, t, speed) {
    const panic = Math.max(smoothstep(temp, 24, 38), 1 - smoothstep(life, 5, 25))
    const blink = Math.abs(Math.sin(t * 1.14)) < .055
    for (const { side, eye, brow } of features) {
      eye.scale.y = blink ? .105 : .96 + .18 * panic
      eye.scale.x = 1 - .16 * panic
      brow.rotation.z = side * (.16 - .78 * panic)
      brow.position.y = .142 + .025 * panic
    }
    mouth.scale.set(1 - panic * .54, .9 + .35 * panic + .1 * Math.sin(t * 11), 1)
    happy.visible = panic < .47
    gasp.visible = !happy.visible
    bead.visible = temp >= 28
    bead.position.y = .15 - ((t * .93) % 1) * .28
    bead.scale.y = .07 + .02 * Math.cos(t * 8)
    cap.rotation.z = -.067 + .035 * Math.sin(t * speed)
    nose.rotation.x = panic * .22
  }
  return { head, cap, nose, emote }
}

function mitten(parent, side) {
  const arm = group(parent, side * .27, .046, 0)
  tube(arm, 0x693728, 0, .185, 0, .029, .42, .042, 9)
  ball(arm, red, 0, .407, 0, .12, .158, .107)
  ball(arm, red, -side * .089, .393, .061, .067, .083, .065)
  ball(arm, 0xac0d26, 0, .29, 0, .118, .061, .104)
  ball(arm, cream, 0, .318, 0, .113, .017, .105)
  batch(arm)
  return arm
}

function scarf(parent) {
  const wrap = group(parent, 0, .211, 0)
  for (const [c, y, radius, size] of [[red, 0, .327, .102], [cream, .026, .423, .011], [0xbe1232, -.055, .35, .071]]) {
    ring(wrap, c, 0, y, 0, radius, size).rotation.x = Math.PI / 2
  }
  const tails = []
  for (const side of [-1, 1]) {
    const tail = group(wrap, .237, 0, -.275)
    const len = side > 0 ? .68 : .48
    box(tail, red, 0, 0, -len / 2, .184, .063, len, .028)
    for (const d of [.083, .168]) box(tail, cream, 0, 0, d - len, .187, .066, .041)
    for (let k = -2; k <= 2; k++) box(tail, red, k * .035, 0, -len, .026, .036, .125)
    batch(tail)
    tail.rotation.y = -.57 - .25 * side
    tails.push(tail)
  }
  return tails
}

// The caller owns the root's yaw, jumps and world position. Everything inside
// uses a +Z forward axis and is posed from absolute time for instant restarts.
export function makeCopito(parent) {
  const root = group(parent)
  const puppet = group(root)
  const base = ball(puppet, snow, 0, .361, 0, .468, .36, .451)
  const chest = group(puppet)
  const belly = group(chest)
  ball(belly, snow, 0, 0, 0, .377, .332, .375)
  for (const y of [-.121, .054]) {
    ball(belly, 0x763c20, 0, y, .365, .057, .057, .029)
    for (const i of [-1, 1]) ball(belly, ink, i * .016, y, .395, .008)
  }
  batch(belly)
  const arms = [-1, 1].map(side => mitten(chest, side))
  const feet = [-1, 1].map(side => ball(puppet, snow, .208 * side, .097, .15, .151, .101, .171))
  const tails = scarf(chest)
  const { head, cap, nose, emote } = face(puppet)
  const shade = shadow(root, 0, 0, 1.75, 1.4, .025)
  const water = new T.MeshStandardMaterial({ color: 0x5ad7fd, roughness: .11, transparent: true, opacity: .81, depthWrite: false })
  const puddle = ball(root, water, 0, .032, 0, .38, .019, .34)
  puddle.castShadow = false
  const drops = Array.from({ length: 4 }, () => ball(root, 0x57c9ef, 0, 0, 0, .039, .054, .039))
  const remains = group(root)
  const fallenHat = cap.clone()
  remains.add(fallenHat)
  fallenHat.scale.setScalar(.79)
  fallenHat.rotation.set(-.23, 0, .29)
  fallenHat.position.set(-.47, -.089, -.25)
  const carrot = nose.clone()
  remains.add(carrot)
  carrot.rotation.set(0, .86, 0)
  carrot.position.set(.195, .084, .28)
  const eyes = [-1, 1].map(side => ball(remains, ink, .211 + side * .151, .078, .13, .066, .065, .09))
  let lastTime = 0, spin = 0
  function update(life, temp, t, moving, rolling, lost) {
    const dt = clamp(t - lastTime, 0, .1)
    lastTime = t
    const full = life > 50, little = life <= 25, tiny = life <= 5
    const melt = 1 - clamp(life / 100, 0, 1)
    const speed = moving ? 10 + 7 * melt : 3
    const gait = Math.sin(t * speed)
    const isRolling = rolling && little && moving
    const size = full ? .83 + .17 * smoothstep(life, 50, 100)
      : !little ? .62 + .11 * smoothstep(life, 25, 50)
      : tiny ? .47 : .58 + .25 * smoothstep(life, 5, 25)
    const floor = full ? .84 : .37
    const rise = little ? .45 : floor + .536
    const hop = moving && !isRolling ? Math.abs(gait) * .087 : .017 * (1 + gait)
    puppet.scale.setScalar(size)
    puppet.position.y = .035 + hop * size
    puppet.rotation.z = gait * (tiny ? .16 : moving ? .044 : .025)
    base.visible = full
    chest.visible = !little
    chest.position.y = floor
    arms.forEach((arm, i) => {
      const side = i * 2 - 1
      arm.visible = life > 36
      arm.rotation.z = -side * (1.34 + .19 * gait - melt * .52)
      arm.rotation.x = moving ? side * gait * .68 : .08
      feet[i].visible = !little
      feet[i].position.y = .096 + (moving ? .131 * Math.max(0, side * gait) : 0)
      feet[i].position.z = .162 + (moving ? side * gait * .192 : 0)
      tails[i].rotation.x = (moving ? .235 : -.42) + Math.sin(t * speed + i * .82) * .17
    })
    head.position.y = rise
    spin = isRolling ? (spin + dt * 14) % tau : 0
    head.rotation.set(spin - .145, .115 * Math.sin(t * 2.36), .045 * Math.sin(t * speed + .5))
    cap.visible = life > 17
    nose.visible = life > 9
    emote(temp, life, t, speed)
    const wet = lost ? 1 : melt
    shade.scale.set(1.72 * size, 1.42 * size, 1)
    puddle.scale.set(.36 + wet * .475, .021, .294 + wet * .32)
    for (let i = 0; i < drops.length; i++) {
      const u = (t * 1.91 + i * .25) % 1
      const drip = drops[i]
      drip.visible = !lost && (temp > 27 || moving)
      drip.position.set((i % 2 ? 1 : -1) * (.38 * size + u * .19), .053 + .64 * size * (1 - u * u), moving ? -.98 * u : -.12)
      drip.scale.y = .035 + .063 * u
    }
    remains.visible = !!lost
    puppet.visible = !lost
    if (lost) {
      fallenHat.position.y = -.089 + Math.sin(t * 3) * .018
      for (const eye of eyes) eye.scale.z = Math.abs(Math.sin(t * 2)) < .09 ? .026 : .091
    }
  }
  update(100, 20, 0, false, false, false)
  return { root, update }
}
