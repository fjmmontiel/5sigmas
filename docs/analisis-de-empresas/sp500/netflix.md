---
title: Netflix · Cómo aplica la IA
seo_title: Netflix · Cómo aplica la IA
description: Descubrir qué ver en televisión · Identificar clips aptos para promocionar un título
lang: es
date: '2026-12-03'
date_modified: '2026-12-03'
hide:
- navigation
video: netflix-video.mp4
video_date: 2026-12-04
video_poster: netflix-video.jpg
video_title: Netflix · Cómo aplica la IA
video_summary: Descubrir qué ver en televisión · Identificar clips aptos para promocionar un título
video_duration: PT54S
video_captions: netflix-video-visual-text.vtt
video_transcript: netflix-video-transcript.html
video_chapters:
- name: Elegir un tema para ver
  start: 0
  end: 18
- name: Encontrar clips para promocionar un título
  start: 18
  end: 36
- name: De una sugerencia a un resultado
  start: 36
  end: 54
---

# Netflix · Cómo aplica la IA

**Corte de investigación:** 3 de diciembre de 2026.

**¿Qué partes de Netflix cambia la IA?** En televisión, AI Discover prueba una forma de pedir recomendaciones según lo que apetece en ese momento. En la preparación de materiales de promoción, MediaFM ayuda a preseleccionar clips a partir del contenido de cada escena. Netflix comunica un lanzamiento limitado en el primer caso y resultados de evaluación técnica en el segundo. [Netflix, AI Discover, 3 nov 2026](https://about.netflix.com/en/news/introducing-ai-discover) · [Netflix TechBlog, MediaFM, evaluación](https://netflixtechblog.com/mediafm-the-multimodal-ai-foundation-for-media-understanding-at-netflix-e8c28df82e2d?source=rss------machine_learning-5)


{{ include_html("snippets/analisis-de-empresas/sp500/netflix/recorrido.html", anim_shell="on") }}

## Qué tenía antes de la IA generativa

Netflix ya desplegaba modelos en producción antes de la capa generativa de AI Discover. En 2024 describió Metaflow como infraestructura común para llevar aplicaciones de datos y aprendizaje automático a producción. En 2025 presentó mejoras de recomendación en televisión y una prueba voluntaria de búsqueda generativa en iOS, dos cambios con alcances distintos. [Netflix TechBlog, plataforma ML, 7 mar 2024](https://netflixtechblog.com/supporting-diverse-ml-systems-at-netflix-2d2e6b6d205d?source=rss----2615bd06b42e--data_science) · [Netflix, experiencia de televisión, 2025](https://about.netflix.com/en/news/unveiling-our-innovative-new-tv-experience)

## Qué cambió en dos procesos

**Proceso 1 · Descubrir qué ver en televisión.** Netflix ya ordenaba títulos y filas a partir de señales de preferencias y consumo. En AI Discover, la persona elige y refina un tema, y una nueva capa combina modelos generativos con sus sistemas de recomendación. Netflix empezó el despliegue con un grupo pequeño en Estados Unidos, en inglés y en televisores compatibles. No publicó tamaño del grupo, reproducciones incrementales ni efecto en retención. [Netflix, AI Discover, 3 nov 2026](https://about.netflix.com/en/news/introducing-ai-discover) · [Netflix TechBlog, diseño de AI Discover, 17 nov 2026](https://netflixtechblog.com/engineering-ai-discover-e244944cdc38?source=rss-c3aeaf49d8a4------2)

**Proceso 2 · Identificar clips aptos para promocionar un título.** Entre las referencias de Netflix figuraba SeqCLIP, basado en información visual. MediaFM combina vídeo, audio y texto sincronizado para ayudar a los equipos a encontrar fragmentos. En la prueba descrita se evaluó precisión media al recuperar clips valorados por anotadores, con 6–10 positivos por título y una proporción positivo:negativo de 1:3. Netflix informa de mejoras frente a sus referencias en esa prueba. Los resultados sirven de insumo a los equipos y la empresa señala distintos grados de despliegue según la tarea. [Netflix TechBlog, MediaFM, evaluación](https://netflixtechblog.com/mediafm-the-multimodal-ai-foundation-for-media-understanding-at-netflix-e8c28df82e2d?source=rss------machine_learning-5)

## Quién captura valor y qué se puede medir

Netflix declaró 12.874 millones de USD en ingresos y un margen operativo del 34,6 % en el tercer trimestre de 2026. Atribuyó el crecimiento principalmente a suscripciones, con aportes de publicidad y divisas. En AI Discover el valor dependería de si ayuda a encontrar títulos y seguir usando el servicio. En selección de clips, importaría cuánto trabajo editorial se evita manteniendo la calidad. La carta no atribuye efectos financieros a ninguno de los dos. [Netflix, carta del 3T 2026, 20 oct](https://www.sec.gov/Archives/edgar/data/1065280/000106528026000290/ex991_q326.htm) · [Netflix, AI Discover, 3 nov 2026](https://about.netflix.com/en/news/introducing-ai-discover) · [Netflix TechBlog, MediaFM, evaluación](https://netflixtechblog.com/mediafm-the-multimodal-ai-foundation-for-media-understanding-at-netflix-e8c28df82e2d?source=rss------machine_learning-5)

## Qué puede cambiar hasta 2028

Hasta 2028 se podría comparar AI Discover con filtros temáticos y el recomendador existente, controlando catálogo y dispositivo, para observar tiempo hasta reproducir, satisfacción y retención por cuenta expuesta. Para MediaFM, una referencia es la selección editorial asistida por etiquetas o modelos de vídeo. Una prueba por título mediría coste y minutos de revisión por clip aprobado además de calidad evaluada a ciegas. [Netflix TechBlog, diseño de AI Discover, 17 nov 2026](https://netflixtechblog.com/engineering-ai-discover-e244944cdc38?source=rss-c3aeaf49d8a4------2) · [Netflix TechBlog, MediaFM, evaluación](https://netflixtechblog.com/mediafm-the-multimodal-ai-foundation-for-media-understanding-at-netflix-e8c28df82e2d?source=rss------machine_learning-5)

[Ver todos los análisis](../index.md)
