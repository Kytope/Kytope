---
titulo: Terracluster
resumen: Un mapa que agrupa las 191.578 manzanas censales de Chile en tipos de barrio, a partir de datos abiertos.
orden: 4
hecho_con: [Python, scikit-learn, FastAPI, Next.js, MapLibre, Firebase]
demo: https://terracluster-8f02b.web.app/
demo_texto: Abrir Terracluster
portada: ../../assets/proyectos/terracluster.png
portada_alt: Portada de Terracluster con el mapa de Chile dibujado con bloques de colores, uno por tipo de barrio
video: /video/terracluster.mp4
fondo: "#0b3a2c"
acento: "#63dbae"
---

Terracluster cubre 332 comunas y las 16 regiones de Chile continental. De cada manzana guarda 208 variables: edades, vivienda, ocupación, forma urbana, distancia a servicios, vegetación e islas de calor.

![Acercamiento al mapa, con cada manzana pintada según el tipo de barrio al que se parece](../../assets/proyectos/terracluster-manzanas.png)

## Dos preguntas

- **Agrupar** muestra qué tipos de barrio hay en una comuna, en varias o en una región completa.
- **Buscar** muestra dónde se cumple una regla, por ejemplo más de 30% de mayores de 60 y una urgencia a más de 2 km.

El resultado se ve en un mapa, manzana por manzana, y se puede descargar en CSV o en GeoJSON. Para usarlo hay que crear una cuenta.

## Cómo se forman los grupos

Nadie define los tipos de barrio de antemano. El algoritmo junta las manzanas que se parecen según las variables elegidas y nombra cada grupo por el rasgo que más lo distingue.

Al comparar varias comunas se ajusta un solo modelo para todas. Así, un mismo tipo de barrio significa lo mismo en cada una.

## De dónde salen los datos

Son ocho fuentes abiertas, entre ellas el Censo 2024, OpenStreetMap y los satélites Sentinel-2 y Landsat. La [ficha de datos](https://terracluster-8f02b.web.app/datos) explica el origen y la fecha de cada una, y también qué no se puede concluir con ellas: los grupos describen manzanas, no personas.
