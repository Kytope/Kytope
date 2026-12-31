// Al compilar, crea la versión en puntos (halftone) de la portada de cada proyecto.
// La usan las tarjetas de los lados del carrusel. No hay que hacer nada al agregar un proyecto.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { join } from 'node:path';
import sharp from 'sharp';

const archivos = import.meta.glob<ImageMetadata>('/src/assets/proyectos/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });

const ANCHO = 1152;
const ALTO = 648;
const PASO = 13;
const ANGULO = (20 * Math.PI) / 180;
// De la sombra a la luz: violeta, violeta claro, lavanda y turquesa.
const TONOS = [[90, 31, 224], [150, 110, 255], [185, 165, 255], [63, 224, 197]];

function tono(luz: number) {
  const t = Math.min(2.999, Math.max(0, luz * 3));
  const i = Math.floor(t);
  return `rgb(${TONOS[i].map((v, k) => Math.round(v + (TONOS[i + 1][k] - v) * (t - i))).join()})`;
}

export async function getStaticPaths() {
  return (await getCollection('proyectos')).map((proyecto) => ({ params: { id: proyecto.id }, props: { proyecto } }));
}

export async function GET({ props }: { props: { proyecto: CollectionEntry<'proyectos'> } }) {
  const { portada } = props.proyecto.data;
  const archivo = Object.keys(archivos).find((clave) => archivos[clave].src === portada.src);
  if (!archivo) throw new Error(`La portada de ${props.proyecto.id} debe estar en src/assets/proyectos/`);

  // Un valor de luz por celda de medio paso; el recorte es el mismo que usa el carrusel.
  const w = Math.round((ANCHO / PASO) * 2);
  const h = Math.round((ALTO / PASO) * 2);
  const luces = await sharp(join(process.cwd(), archivo))
    .resize(w, h, { fit: 'cover', position: 'top' })
    .removeAlpha().greyscale().normalise({ lower: 1, upper: 99 })
    .raw().toBuffer();

  const alcance = Math.ceil(Math.hypot(ANCHO, ALTO) / PASO) + 2;
  let puntos = '';
  for (let f = -alcance; f < alcance; f++) {
    for (let c = -alcance; c < alcance; c++) {
      const a = (c + (f & 1) / 2) * PASO;
      const b = f * PASO * 0.87;
      const x = a * Math.cos(ANGULO) - b * Math.sin(ANGULO);
      const y = a * Math.sin(ANGULO) + b * Math.cos(ANGULO);
      if (x < -PASO || y < -PASO || x > ANCHO + PASO || y > ALTO + PASO) continue;
      const col = Math.min(w - 1, Math.max(0, Math.floor((x / ANCHO) * w)));
      const fila = Math.min(h - 1, Math.max(0, Math.floor((y / ALTO) * h)));
      const luz = luces[fila * w + col] / 255;
      const radio = luz ** 0.6 * PASO * 0.6;
      if (radio > 0.9) puntos += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radio.toFixed(1)}" fill="${tono(luz ** 0.8)}"/>`;
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${ANCHO}" height="${ALTO}"><rect width="100%" height="100%" fill="#1b0b3b"/>${puntos}</svg>`;
  const imagen = await sharp(Buffer.from(svg), { unlimited: true }).webp({ quality: 72 }).toBuffer();
  return new Response(new Uint8Array(imagen), { headers: { 'Content-Type': 'image/webp' } });
}
