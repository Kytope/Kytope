// Agrega la carpeta donde se publica el sitio: /Kytope en GitHub Pages, nada en local.
export const ruta = (camino: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + camino;
