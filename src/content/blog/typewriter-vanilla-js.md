---
order: 3
title: "Efecto typewriter en vanilla JS"
date: "13 Jun 2026"
category: "Frontend"
readTime: "3 min lectura"
preview: "Implementación de un efecto de escritura terminal y scramble matrix sin dependencias externas, cuidando accesibilidad y rendimiento."
---

Un efecto de escritura terminal no necesita librerías pesadas si se separa bien la lógica de presentación:

- **Contenido en el DOM**: dejar el texto completo en el HTML inicial asegura que buscadores y lectores de pantalla siempre tengan el contenido disponible.
- **Sincronización por eventos**: coordinar la secuencia de arranque mediante `CustomEvent` evita condiciones de carrera entre módulos diferidos.
- **Interrupción opcional**: permitir saltar la animación con clic o teclado mejora la experiencia en visitas repetidas.
