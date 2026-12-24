---
titulo: YugoTracker
resumen: Las estadísticas de ARAM Caos de mi grupo de amigos, un modo de League of Legends que la API de Riot no muestra.
orden: 3
hecho_con: [TypeScript, Vite, Chart.js, Vitest, GitHub Actions]
demo: https://kytope.github.io/YugoTracker/
demo_texto: Ver las estadísticas
repo: https://github.com/Kytope/YugoTracker
portada: ../../assets/proyectos/tracker.png
portada_alt: Página principal del tracker con el winrate del grupo, gráficos de actividad y la tabla de jugadores
fondo: "#1b1c2e"
acento: "#a5a6ff"
---

Winrate, KDA, sinergias, campeones, aumentos, logros y récords de siete jugadores. Cada partida tiene su propia página para compartirla.

## El problema

Riot no incluye ARAM Caos en su API pública: las partidas no aparecen en el historial y pedirlas directamente devuelve un error 403. El cliente de League sí las tiene, pero solo las 20 más recientes de cada jugador.

## La solución

Un script lee las partidas desde el cliente abierto en el PC y guarda solo las nuevas. Una tarea programada lo corre cada 15 minutos, sube los datos al repositorio y GitHub Actions publica la página actualizada.

No hay servidor ni base de datos. Las partidas viven en un archivo JSON y las estadísticas se calculan en el navegador.

## Cuidar los números

Un campeón con dos partidas ganadas no es mejor que uno con 60% en treinta. Por eso, junto al winrate, la página muestra uno ajustado que considera cuántas partidas hay detrás. Los cálculos tienen pruebas automáticas que se ejecutan antes de cada publicación.
