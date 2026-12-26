# Me derrito, camba
**Copito y la primera nieve de Sofía** · Santa Cruz de la Sierra · 36 °C

[**Jugar en el navegador**](https://copito-me-derrito-camba.vercel.app/) · [Figuras y proceso con Tripo](TRIPO.md) · [Guion para el jurado](demo/jurado.md) · [QR](docs/jugar.png)

![Copito cruza la plaza con la carta de Sofía, su sombrero de saó y el 79 detrás](public/copito.webp)

Sofía le escribió a Papá Noel para conocer la nieve. Copito encuentra la carta en el Polo Norte, se sube al trineo y cae en medio de una plaza tropical. En esta aventura arcade 3D para una persona, tu cuerpo es tu vida. Elegí cuándo gastar nieve para ganar tiempo, cuándo refugiarte en la sombra y cuándo aprovechar tu tamaño para pasar por un atajo.

## Recorrido

| Tramo | Decisión |
|---|---|
| Plaza 24 de Septiembre | Buscar sombra entre palmeras o ir derecho al hielo |
| Calle del Caos | Saltar baches o arriesgar un impulso entre los micros 72 y 79 |
| Mercado | Apagar parrillas o rodearlas por la zona fría |
| Barrio de Sofía | Reservar nieve para el final o gastar el último impulso |

La ruta de 420 m es una interpretación de Santa Cruz para el juego. Toma como referencias la [Plaza 24 de Septiembre](https://distritomunicipal11.gmsantacruz.gob.bo/plaza-24-de-septiembre) y [La Recova](https://cambaween.gmsantacruz.gob.bo/2025/lugares.php?expandir=pestana-la-recova&lugar=la-recova). Las distancias, conexiones y trayectos de los micros son ficticios.

## Cómo jugar

Movete con WASD o flechas, o arrastrá el dedo en pantalla. Saltá con Espacio. Pausá con Esc. Usá Shift para impulsarte (5 %), F para apagar una parrilla (8 %), C para deslizarte (3 %) y E para congelar el suelo (12 %). El salto es gratis. El hielo recupera hasta 16 puntos y el somó te protege durante seis segundos.

Sobre 50 % empujás cajones. Con 50 % o menos pasás por los arcos bajos y con 25 % o menos rodás gratis. Con más de 75 % llegás entero. Con apenas 5 % o menos, Sofía verá algo especial. Si perdés toda la nieve, ¡te hiciste refresco!

**Ver demo** reproduce una partida acelerada con las mismas reglas y sin tocar el récord. **Figuras 3D** permite girar los 22 modelos y conocer sus usos.

## Equipo

- **Adriana-HS** · Dirección del juego, historia, recorrido, animaciones, modelos, interfaces, sonido y presentación.
- **Karenlz20** · Somó, heladera, primer micro, [guion corto](demo/pitch.md) y [pruebas](demo/pruebas.md). [Tareas](https://github.com/Adriana-HS/copito/issues?q=is%3Aissue%20assignee%3AKarenlz20).

## Ejecución

Con Node 22.12+ usá `npm ci`, luego `npm run dev`. Para distribución local, `npm run build` y `npm run preview`. Pruebas con `npm test`.

Para compilar un único archivo autónomo ejecutá `npm run offline` y abrí `entrega/Copito.html` con Chrome o Edge con WebGL 2. No necesita servidor ni conexión después de compilar.
