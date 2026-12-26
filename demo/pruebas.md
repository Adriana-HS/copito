# Pruebas de la demo

Fecha · 26 de diciembre de 2026
Base de la prueba · `753f6ef`, incorporado desde `main` a `demo`.

## Lógica del juego

- `npm test` pasó las 10 pruebas del proyecto. Cubren sombra y asfalto, hielo y somó, consumo de habilidades y rodada gratuita, apagado de parrillas, empuje de cajones, arcos, salto, daño de micros, derrota y los cuatro finales.
- La simulación del recorrido completo atravesó los cuatro sectores en 150,85 s. Llegó a los 420 m con 86,77 % de nieve y 17 hielos. El resultado fue `perfect`.
- El impulso cuesta 5 %, la bola 8 %, el deslizamiento 3 % y la congelación 12 %. Al 25 % de nieve o menos, el impulso se convierte en rodada gratuita. El salto es gratuito.

## Presentación sin internet

- `npm run build` funciona con Node 24.15.0 e incluye los modelos, la música y las fuentes en `dist`.
- Con las dependencias instaladas, ejecutar `npm run preview -- --host 127.0.0.1` y abrir la dirección local que indique Vite. La página se sirve desde el equipo de demo.

## Verificación en navegador

- En el navegador integrado de Codex se abrió la portada, se leyó la carta y se cargó la plaza. Shift, F, C, E y Espacio activaron sus habilidades. La música avanzó en el reproductor y no se registraron errores de consola en esa prueba.
- El botón de pantalla completa estuvo visible. Su activación no se confirmó en el navegador integrado.
- Se comprobó la bola de somó renderizada en la plaza. Los GLB incluyen tres mapas incrustados cada uno y carecen de Draco. Micro: 7.636 triángulos con frente +X. Bola de somó: 5.834 con rótulo hacia +Z. Heladera abierta: 5.568.
