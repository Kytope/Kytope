import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      resumen: z.string(),
      orden: z.number(),
      hecho_con: z.array(z.string()),
      demo: z.url(),
      demo_texto: z.string(),
      // Sin repo no se muestra el enlace, por ejemplo si el código es privado.
      repo: z.url().optional(),
      portada: image(),
      portada_alt: z.string(),
      video: z.string().optional(),
      // Cada proyecto se muestra con sus propios colores.
      fondo: z.string(),
      acento: z.string(),
    }),
});

export const collections = { proyectos };
