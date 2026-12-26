---
titulo: Museo DoseCat
resumen: Un museo 3D que se recorre en el navegador, con 228 dibujos del concurso Dibuja al DoseCat.
orden: 1
hecho_con: [Godot, GDScript, WebAssembly, Supabase]
demo: https://museo.dosekai.cl/
demo_texto: Entrar al museo
repo: https://github.com/Kytope/Museo_Dosecat
portada: ../../assets/proyectos/museo.png
portada_alt: Salón de ganadores del museo, con dibujos enmarcados e iluminados a ambos lados de una alfombra roja
video: /video/museo.mp4
fondo: "#4d0812"
acento: "#ffd24d"
---

El concurso Dibuja al DoseCat reunió dibujos en 2023, 2024 y 2025. El museo los pone todos en un mismo lugar y deja recorrerlos caminando.

![Lobby del museo con la escultura del gato al centro](../../assets/proyectos/museo-lobby.png)

## El recorrido

Se parte en el lobby y desde ahí se llega al salón de ganadores o a una sala por cada año. Quien no quiera caminar puede abrir el menú y saltar directo a la sala que busca. Cada dibujo se puede ver de cerca.

![Dos dibujos enmarcados en la sala de 2024](../../assets/proyectos/museo-sala.png)

## Votos y comentarios

Entrar es libre. Para votar o comentar se inicia sesión con Discord, a través de Supabase, en una ventana aparte que se cierra sola.

## Que cargue en la web

Los originales llegan a los 7.000 píxeles de alto. Por eso cada dibujo tiene dos copias livianas en WebP: una miniatura y otra para verlo de cerca. La imagen del museo se dibuja a 240 líneas por defecto, lo que le da su aspecto retro.
