---
order: 1
title: "Cómo crear animaciones 3D con Canvas"
date: "27 Jun 2026"
category: "Tutorial"
readTime: "4 min lectura"
preview: "Guía paso a paso para renderizar una esfera 3D interactiva usando HTML Canvas y JavaScript puro, aplicando proyección de perspectiva y rotación por matrices."
---

Renderizar una esfera 3D en HTML Canvas sin librerías externas permite mantener el bundle liviano y controlar cada detalle de la interacción.

1. **Distribución Fibonacci**: distribuimos los puntos de forma uniforme sobre la superficie esférica para evitar acumulaciones en los polos.
2. **Rotación en 3D**: aplicamos matrices de rotación sobre los ejes `X` e `Y` en cada frame de `requestAnimationFrame`.
3. **Proyección de perspectiva**: escalamos cada punto según su profundidad `z` (`fov / (fov + z)`) y ordenamos de atrás hacia adelante para dibujar conexiones y brillos coherentes.
4. **Interacción táctil y ratón**: usando `PointerEvent` con `touch-action: none` e inercia al soltar, la esfera responde igual de fluido en desktop y móvil.
