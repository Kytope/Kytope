---
titulo: Visualizador de música
resumen: Un túnel de cubos que reacciona al bombo, la caja y los platillos de la canción que pongas.
orden: 2
hecho_con: [Rust, WebAssembly, macroquad, Web Audio]
demo: https://kytope.github.io/visualizador_musica/
demo_texto: Abrir el visualizador
repo: https://github.com/Kytope/visualizador_musica
portada: ../../assets/proyectos/visualizador.png
portada_alt: Cubos naranjos y morados volando por un túnel de líneas de luz
video: /video/visualizador.mp4
fondo: "#000000"
acento: "#ff9a3d"
---

Empezó como un sketch de Processing. Esta versión está reescrita en Rust y corre en el navegador con WebAssembly. Se puede abrir un archivo de audio, arrastrarlo o usar el micrófono.

## Qué escucha

El navegador reproduce la canción y entrega las últimas 1.024 muestras. Rust calcula la transformada de Fourier y separa los golpes:

- **El bombo** empuja la cámara y lanza un anillo de luz por los muros.
- **La caja** inclina la cámara, alternando de lado.
- **Los platillos** sueltan chispas.

## De dónde sale el color

Rojo para los graves, verde para los medios y azul para los agudos. Cada zona se compara con su propio promedio de los últimos segundos, así que manda la que sube más de lo normal y no la que siempre suena fuerte.

Cada objeto muestra el color que sonaba hace un instante, más antiguo mientras más lejos está. Así los cambios de la canción recorren el túnel hacia el fondo.
