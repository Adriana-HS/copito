import { $,sfx } from './ui.js'
import './museum.css'
import {greeting} from './greeting.js'

const figures=[
  ['copitosao','Copito con saó','Tripo dio forma al muñeco que cae en la plaza. Para que se derrita pieza por pieza, reconstruimos su cuerpo y el sombrero de saó en Three.js.'],
  ['percy','El saludo de Percy','Un guiño a Percy Fernández en la vereda de la plaza. Tripo convirtió una ilustración basada en fotos en esta figura. Animamos el brazo desde el codo.'],
  ['linea72','Micro 72','Blanco, azul y rojo. La referencia para este micro cruceño fue una foto de la línea 72 del segundo anillo.'],
  ['linea79','Micro 79','Amarillo y verde. El micro del cuarto anillo se ve desde lejos. ¡Calculá el cruce y cuidá esa nieve!'],
  ['sofia','Sofía','Ella pidió nieve en una carta. Usamos el vestido rojo bordado y el prendedor de estrella para reconocerla al final del camino.'],
  ['catedral','La Catedral','Las dos torres de ladrillo te ubican en la Plaza 24 de Septiembre. Es una miniatura inspirada en la Basílica de San Lorenzo.'],
  ['vendedora','La casera','Buscá el sombrero de saó y el vaso de somó. Cerca de la casera hay un refresco que te da seis segundos sin derretirte.'],
  ['helados','El carrito de helados','Su toldo a rayas y sus ruedas de madera marcan el inicio del paseo. El turquesa del carrito hace juego con el gorro de Copito.'],
  ['palmera','Bajo las palmeras','Estas palmeras son refugios. Calculamos la sombra en el suelo para que la misma regla funcione en todas las computadoras.'],
  ['fruta','Achachairú','Las cajas están llenas de fruta de temporada. Copito puede empujarlas mientras conserve más de la mitad de su nieve.'],
  ['mototaxi','El mototaxi','La moto atraviesa calles del centro. Sincronizamos el movimiento de la figura y su zona de choque con el mismo reloj.'],
  ['trineo','El trineo','Copito viajó escondido entre los paquetes. Al sobrevolar la plaza, un salto del trineo lo hizo caer en el corazón de Santa Cruz.'],
  ['parrilla','La churrasquera','Las brasas te quitan al menos un 6 % de nieve por segundo si no tenés protección. Una bola de nieve las apaga.'],
  ['arbol','El arbolito','El arbolito de la familia de Sofía anuncia el final de la carrera. La estrella dorada también aparece en la portada.'],
  ['horneados','Horneados','Los canastos de cuñapés son parte del paseo por Siete Calles. Para que se distingan desde arriba, dejamos el paño a cuadros a la vista.'],
  ['paraba','La paraba','En lo alto de los letreros, unas plumas azules y amarillas te siguen con la mirada.'],
  ['tambor','El tamborero','En la plaza hay fiesta. El tamborero lleva el ritmo junto a la bailarina y vuelven a aparecer junto a los vecinos del barrio.'],
  ['tipoy','Un taquirari en la plaza','Desde la vereda, la bailarina te anima a seguir. Buscá las flores de su tipoy cuando llegués al barrio.'],
  ['cart','Somó de la casera','Karen preparó este puesto para la ruta. El vaso que flota al lado te da seis segundos sin derretirte.'],
  ['fridge','La heladera','Karen dejó la puerta abierta en Siete Calles. Aprovechá el círculo de aire frío para elegir el próximo salto.'],
  ['micro','El primer micro','Karen diseñó este micro para la primera versión. En el juego corren los micros inspirados en las líneas 72 y 79.'],
  ['copito','Primer boceto de Copito','El prototipo del Polo Norte tenía gorro de lana. Al llegar a Santa Cruz le dimos su sombrero de saó, que ya lo acompaña desde el trineo.']
]
let cache
export async function collection(close){
  const [T,{model}]=await Promise.all([import('three'),import('./world.js')])
  const mount=$('#viewer')
  if(!cache){
    const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.1,30)
    camera.position.set(0,1.23,6.61)
    camera.lookAt(0,-.18,0)
    scene.add(new T.HemisphereLight(0xfff9ed,0xffc1b9,1.91))
    for(const [color,x,y,z,power] of [[0xffedcc,4,5,3,1.72],[0x96daff,-3,2,1,1.04],[0xffd778,2,3,-4,2.06]]){
      const l=new T.DirectionalLight(color,power)
      l.position.set(x,y,z)
      scene.add(l)
    }
    const holder=new T.Group()
    scene.add(holder)
    const stand=new T.Mesh(new T.CylinderGeometry(1.43,1.54,.15,72),new T.MeshStandardMaterial({color:0x138b98}))
    stand.position.y=-1.25
    const trim=new T.Mesh(new T.TorusGeometry(1.45,.028,7,72),new T.MeshBasicMaterial({color:0xffcf65}))
    trim.rotation.x=Math.PI/2
    trim.position.y=-1.216
    scene.add(stand,trim)
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
    mount.append(renderer.domElement)
    cache={renderer,camera,scene,holder,items:{}}
  }
  const {renderer,camera,scene,holder,items}=cache
  function resize(){
    const w=mount.clientWidth,h=mount.clientHeight
    if(w*h===0)return
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    renderer.setSize(w,h)
  }
  let index=0, pointer, angle=0,spin=true,open=true,wave
  async function show(direction){
    index=(index+direction+figures.length)%figures.length
    const [file,name,story]=figures[index]
    $('#modelName').textContent=name
    $('#story').textContent=story
    $('#counter').textContent=(index+1)+' / '+figures.length+'   ·   Arrastrá para girar'
    sfx('tap')
    holder.clear()
    wave=null
    angle=0
    spin=true
    try{
      items[file]??=model(file,2.37,2.82)
      const mesh=await items[file]
      if(!open||file!==figures[index][0])return
      holder.clear()
      if(file==='percy')wave=mesh.userData.wave??=greeting(mesh)
      mesh.position.y=-1.16
      holder.add(mesh)
    }catch{$('#story').textContent='No se pudo cargar esta figura.'}
  }
  mount.onpointerdown=e=>{mount.setPointerCapture(e.pointerId);pointer=e.clientX;spin=false}
  mount.onpointermove=e=>{
    if(pointer==null)return
    angle+=(e.clientX-pointer)*.016
    pointer=e.clientX
  }
  mount.onlostpointercapture=()=>{pointer=null}
  const leave=()=>{
    open=false
    removeEventListener('keydown',keyboard)
    removeEventListener('resize',resize)
    renderer.setAnimationLoop(null)
    close()
  }
  function keyboard(e){
    if(e.key==='Escape')leave()
    if(e.key==='ArrowRight')show(1)
    if(e.key==='ArrowLeft')show(-1)
  }
  $('#prev').onclick=()=>show(-1)
  $('#next').onclick=()=>show(1)
  $('#leave').onclick=leave
  addEventListener('keydown',keyboard)
  addEventListener('resize',resize)
  resize()
  show(0)
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches
  renderer.setAnimationLoop(ms=>{
    if(!still)wave?.(ms*.001)
    holder.rotation.y=spin&&!still?.36*Math.sin(ms*.001):angle
    renderer.render(scene,camera)
  })
}
