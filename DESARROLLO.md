# Cómo trabajar en este sitio

Sitio estático hecho con [Astro](https://astro.build) y publicado en GitHub Pages. Requiere Node 22.23.4 o superior.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Agregar un proyecto

1. Guarda la captura en `src/assets/proyectos/`.
2. Copia un archivo de `src/content/proyectos/` y cambia sus datos. El nombre del archivo será su dirección.
3. Haz `git push`.

`fondo` y `acento` son los colores del proyecto y `orden` es su posición en el inicio. `repo` es opcional: si el código es privado, no lo pongas. Si falta otro dato, el build falla e indica cuál.

La versión en puntos de la portada, que se ve a los lados del carrusel, se crea sola al compilar.

`video` también es opcional. Va en `public/video/`, sin sonido, y se escribe como `/video/nombre.mp4`. Conviene que dure menos de 10 segundos y pese menos de 2 MB.

## Agregar una tecnología

Guarda su icono en `src/assets/iconos/`, de un solo color, y súmala a la lista de `src/components/Tecnologias.astro`. El mosaico calza justo con 12; con otra cantidad queda un espacio en la última fila.

Los iconos vienen de [Simple Icons](https://simpleicons.org) y [Devicon](https://devicon.dev). Las marcas son de sus dueños.

## Cambiar el CV

Reemplaza `public/cv-cristopher-rojas.pdf` y conserva el nombre.

## Publicar

En el repositorio `Kytope/Kytope`, abre **Settings → Pages** y elige **GitHub Actions** en *Source*. Cada push a `main` publica el sitio en https://kytope.github.io/Kytope/.

## Colores y letras

La paleta está al inicio de `src/styles/global.css`. Los tonos de la trama de puntos están en `src/components/Trama.astro` (portada) y en `src/pages/puntos/[id].webp.ts` (carrusel).

La fuente coreana solo incluye las sílabas de 키토페, 기술 ("tecnología"), 소개 ("presentación") y 연락 ("contacto"). Para escribir otras hay que generar de nuevo `src/assets/fuentes/black-han-sans-subset.woff2` desde Black Han Sans.

## Capturas

El video del visualizador se grabó con la versión de escritorio, que usa una señal sintética. No contiene música.

Los del museo y de Sismos de Chile se grabaron en sus sitios publicados. En el de Sismos, la espera mientras baja el sismograma va acelerada. El de Terracluster muestra su portada pública, porque el resto pide una cuenta.
