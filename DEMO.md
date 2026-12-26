# Persona 2 · Presentación y pruebas

Trabajá solo en esta rama y en los archivos DEMO.md y demo/. La persona 1 se encarga del código y los modelos.

```sh
git clone https://github.com/Adriana-HS/copito.git
cd copito
git switch demo
```

1. Minutos 0–15. Prepará en demo/pitch.md un guion hablado de 40 segundos. Abrí con «¿Cuánto dura un muñeco de nieve en Santa Cruz?». Mostrá una vuelta de 15 segundos y cómo la copia sigue trabajando sola. Cerrá con el deseo de Sofía de ver nieve. Ensayá con cronómetro.
2. Minutos 15–35. Anotá en demo/pruebas.md el equipo de presentación, navegador, resolución y controles preferidos. Revisá la consigna del jurado y prepará la presentación sin depender de internet.
3. Minutos 35–55. Cuando el juego esté disponible en main, guardá tus cambios y actualizá la rama con los comandos de abajo. Probá con alguien que no conozca el juego. Anotá si entiende la segunda vuelta, cómo gana, qué le cuesta y si pudo reiniciar. Avisá enseguida si hay fallos, con pasos y captura.
4. Minutos 55–75. Grabá una partida ganadora como respaldo local. Ensayá la demo en el equipo final, con sonido, sin conexión y en pantalla completa. Guardá el video fuera de Git.

```sh
git add DEMO.md demo/
git commit -m "Prepara presentación y plan de pruebas"
git push -u origin demo
git fetch origin
git merge origin/main
npm ci
npm run dev
```

Para cerrar, subí las notas finales a demo y abrí un pull request a main. No hace falta generar modelos ni gastar créditos.
