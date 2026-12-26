import * as T from 'three'

import { group, ball, box, tube, ring, star, batch } from './toys.js'

const gold = 0xffba27, ivory = 0xffebc0, brown = 0x56251c
const red = 0xcd192b, teal = 0x049ca4, jade = 0x065367

export function ventilador(root) {
  const base = group(root)
  tube(base, jade, 0, .048, 0, .338, .096)
  tube(base, teal, 0, .126, 0, .249, .104, .339)
  tube(base, ivory, 0, .189, 0, .12, .036)
  tube(base, jade, 0, .462, -.073, .084, .564, .089)
  tube(base, gold, 0, .292, -.073, .094, .076)
  for (let i = -1; i <= 1; i++)
    tube(base, i ? ivory : red, i * .088, .19, .192, .036, .044)
  batch(base)

  const head = group(root, 0, .889, -.023)
  const cage = group(head)
  const rotor = group(head)
  ball(cage, jade, 0, 0, -.173, .221, .223, .187)
  tube(cage, teal, 0, 0, -.1, .499, .115, .42, 48).rotation.x = Math.PI / 2
  ring(cage, teal, 0, 0, .034, .489, .047)
  ring(cage, ivory, 0, 0, .077, .464, .016)
  ring(cage, ivory, 0, 0, .123, .29, .01)
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6
    const spoke = group(cage)
    spoke.rotation.z = a
    tube(spoke, ivory, 0, .252, .123, .01, .439, .01, 6).rotation.x = -.203
  }
  for (let i = 0; i < 3; i++) {
    const blade = group(rotor)
    blade.rotation.z = i * Math.PI * 2 / 3
    ball(blade, 0x44ede2, 0, .228, .014, .132, .231, .039).rotation.z = -.4
  }
  ball(cage, gold, 0, 0, .16, .102, .102, .047)
  batch(cage)
  batch(rotor)
  return (t, active) => {
    head.rotation.set(-.28, Math.sin(t * 1.2) * .51, 0)
    rotor.rotation.z = -t * 9 - (active.has('lights') ? .19 : 0)
  }
}


