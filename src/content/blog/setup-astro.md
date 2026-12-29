---
order: 2
title: "Mi setup de desarrollo con Astro"
date: "20 Jun 2026"
category: "DevOps"
readTime: "3 min lectura"
preview: "Por qué elegí Astro para mi portafolio estático y cómo estructuré los componentes modulares manteniendo cero JS innecesario en producción."
---

Para un portafolio y sitios orientados a contenido, Astro permite enviar HTML estático casi puro y sumar JavaScript solo donde realmente aporta interacción.

- **Componentes modulares**: header, dock, paneles estilo ventana y colecciones de contenido desacopladas en Markdown.
- **Content Collections**: esquemas tipados con Zod para validar proyectos y artículos en tiempo de build.
- **Despliegue simple**: salida estática en `dist/` lista para Vercel o Cloudflare Pages sin servidor que mantener.
