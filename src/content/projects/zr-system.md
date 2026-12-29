---
order: 2
dimension: "Tecnología"
title: "ZR-System"
subtitle: "Desarrollo de una plataforma de gestión"
cardSummary: "Plataforma web con Astro, Cloudflare Workers y Mercado Pago para gestionar inscripciones y resultados."
image: "/projects/zr-system.jpg"
imageAlt: "Captura de la plataforma web ZR-System para Carrera Zenta Running"
imageMode: "cover"
externalUrl:
  href: "https://zentas.run"
  label: "Saber más ↗"
relation:
  targetId: "zenta-running"
  label: "Creada para: Carrera Zenta Running →"
tags:
  - "Astro"
  - "Cloudflare"
  - "Mercado Pago"
sections:
  presentacion: "ZR-System es una plataforma web desarrollada para cubrir las necesidades digitales y operativas de Carrera Zenta Running. Estuve a cargo de su diseño, desarrollo y evolución, trabajando principalmente de manera individual con asistencia de IA en distintas etapas."
  contexto: "Nació a partir de los problemas de coordinación e inscripción manual de la primera edición en 2023. Lo que empezó con formularios básicos evolucionó hacia un sistema propio que centraliza inscripciones, pagos y operación."
  participacion:
    - "Relevamiento de necesidades operativas y diseño de la solución."
    - "Desarrollo completo del frontend, backend serverless y base de datos."
    - "Integración de pagos, notificaciones, autenticación y almacenamiento de media."
    - "Soporte técnico y ajustes en vivo durante la operación del evento."
  desarrolloTitle: "Funcionalidades y arquitectura"
  desarrollo:
    - "Sitio web, gestión de contenidos e inscripciones con distancias, talles, productos y promociones."
    - "Pagos con Mercado Pago API, confirmación automática vía webhooks y actualización de estado."
    - "Gestión de participantes, asignación de dorsales y herramientas administrativas."
    - "Registro de arribos y cálculo de resultados, controles de acceso y protección contra tráfico automatizado."
    - "Stack: Astro, TypeScript, Cloudflare Workers, D1 (SQLite), KV, Google OAuth, Cloudinary, Brevo/Resend y GitLab CI/CD."
  desarrolloNota: "Nota técnica: el registro de arribos se realiza de forma manual y el sistema procesa y calcula los resultados; el cronometraje automático y reconocimiento de dorsales son objetivos futuros."
  resultados: "Utilizada en producción en la edición 2026 de Carrera Zenta Running. Continúa en evolución para ampliar automatizaciones y herramientas administrativas."
---
