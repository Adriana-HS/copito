# Dirección de arte para Karen · Copito

Tu primera tarea es preparar la utilería en Tripo Studio con tu cuenta si disponés de créditos. El juego ya incluye versiones hechas en código. Si alguna pieza queda peor que la original, dejala fuera. El saldo de la API de Adriana se consulta por separado.

## Cómo entregar

1. En tu clon de copito, usá `git switch demo`, `git fetch origin` y `git merge origin/main`. Creá la carpeta `public/models` si todavía no existe.
2. Generá **cada objeto por separado**, con el mismo aspecto de juguete que la [portada](public/copito.webp). Seleccioná low poly P1 si está disponible, color y texturas normales. Sin rig, base, suelo, texto ni animaciones. Verificá el precio que muestra tu cuenta antes de cada generación. No necesitás comprar nada.
3. Exportá **GLB** con texturas embebidas, sin compresión Draco, un objeto por archivo. Usá los nombres de abajo en minúscula y sin acentos. Frente hacia +Z, arriba +Y. El juego ajusta la escala y apoya cada figura en el piso.
4. Priorizá al perrito. Apenas lo tengas, subilo para probarlo. Avisá al equipo si decidís que solo vas a preparar uno. No subas claves, capturas del panel ni registros privados.

```sh
git add public/models/perrito.glb
git commit -m "Agrega cachorro de Nochebuena"
git push origin demo
```

Repetí con los demás archivos y abrí un PR de demo hacia main. Al añadir archivos a una sesión de Vite reiniciá `npm run dev` para actualizar el manifiesto. La segunda prioridad es probar la demo y preparar el guion de DEMO.md.

## 1 · public/models/perrito.glb

Altura en el mundo 1,15. Presupuesto objetivo 6.500 triángulos. Debe leerse de frente y desde arriba, con hocico claro y orejas oscuras.

> Cute small golden brown puppy, floppy chocolate ears, big shiny black eyes, red collar with gold bell, short chubby paws, standing on four legs, adorable stylized Christmas toy, rounded matte painted clay, bright colors, one isolated figure without base.

## 2 · public/models/paneton.glb

Altura 0,7. Objetivo 3.500 triángulos. Que se reconozca la fruta desde arriba.

> One festive tall round golden brown Italian panettone bread with domed top, chocolate chips and colorful candied fruit, red pleated paper cup with gold stars, stylized rounded painted toy food, no plate, no lettering.

## 3 · public/models/ventilador.glb

Altura 1,4. Objetivo 5.000 triángulos. Silueta limpia con aspas grandes.

> Single retro vintage turquoise electric desk fan with three thick aqua blades, ivory safety grill, rounded pedestal, orange center, stylized painted toy, no cord, no text.

Copito, Sofía, el árbol, el horno, los regalos y los muebles se hacen directamente en Three.js. No gastes créditos en ellos.
