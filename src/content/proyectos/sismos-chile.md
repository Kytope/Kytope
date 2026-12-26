---
titulo: Sismos de Chile
resumen: Un visor 3D con más de 22.000 sismos desde el año 2000. Al tocar uno, se ven avanzar sus ondas.
orden: 5
hecho_con: [Rust, macroquad, WebAssembly, GitHub Actions]
demo: https://kytope.github.io/sismos_chile/
demo_texto: Abrir el visor
repo: https://github.com/Kytope/sismos_chile
portada: ../../assets/proyectos/sismos.png
portada_alt: Relieve de Chile en 3D con miles de sismos coloreados según su profundidad y la placa de Nazca debajo
video: /video/sismos.mp4
fondo: "#3a0b3f"
acento: "#ff8ad8"
---

Muestra los sismos de magnitud 4 o más, cada uno a la profundidad registrada, bajo el relieve. Está escrito en Rust y es el mismo programa en el escritorio y en el navegador. También funciona en el teléfono.

![Un sismo elegido, con sus ondas avanzando sobre el mapa y el sismograma real debajo](../../assets/proyectos/sismos-ondas.png)

## Qué se puede ver

- **Las ondas** P y S de cualquier sismo, junto al sismograma real de la estación más cercana.
- **Las secuencias** de réplicas. El programa encuentra por sí solo las de Maule 2010, Illapel 2015 e Iquique 2014.
- **La placa de Nazca**, dibujada a partir de la profundidad de los sismos.
- **El paso del tiempo**, con los sismos apareciendo día a día.

## Qué tan bueno es el modelo

El visor predice cuándo llega la onda P suponiendo una velocidad constante. Para saber cuánto se equivoca, lo comparé con la llegada real en 47 sismogramas: el error mediano es de 1,5 segundos. Cerca del sismo acierta más, y empeora con la distancia.

## Datos nuevos cada día

GitHub Actions descarga a diario los sismos nuevos y las correcciones del USGS, y revisa fechas, rangos y duplicados. Si algo falla, el sitio anterior sigue en línea.

El visor describe sismos que ya ocurrieron: no los predice.
