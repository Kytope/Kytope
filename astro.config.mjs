import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// Los enlaces a otros sitios escritos en los .md también abren en una pestaña nueva.
const enlacesExternos = {
  name: 'enlaces-externos',
  element: {
    filter: ['a'],
    visit(nodo, ctx) {
      if (!/^https?:\/\//.test(nodo.properties?.href ?? '')) return;
      ctx.setProperty(nodo, 'target', '_blank');
      ctx.setProperty(nodo, 'rel', 'noopener');
      ctx.setProperty(nodo, 'className', ['externo']);
      // La misma flecha y el mismo aviso que pone src/components/Externo.astro.
      ctx.appendChild(nodo, {
        type: 'raw',
        value: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1h7v7M9 1 1 9" /></svg><span class="oculto"> (se abre en otra pestaña)</span>',
      });
    },
  },
};

export default defineConfig({
  // Solo para compilar en local: al publicar, GitHub Pages entrega la dirección (ver deploy.yml).
  site: 'https://kytope.github.io',
  markdown: { processor: satteri({ hastPlugins: [enlacesExternos] }) },
});
