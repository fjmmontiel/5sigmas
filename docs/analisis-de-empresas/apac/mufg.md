---
title: MUFG · La grapa que hay que quitar antes de usar la IA
seo_title: MUFG · La grapa que hay que quitar antes de usar la IA
description: MUFG necesitaba consultar fichas de sellos personales en un archivo de más de 300 millones de páginas. Cómo medir si cada consulta da con la cuenta correcta.
lang: es
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- MUFG custodiaba más de 300 millones de páginas de fichas de sellos personales.
- En Nagoya, MUFG instaló máquinas de Ripcord para digitalizar el archivo.
- El robot puede quitar grapas antes de escanear las hojas.
video: mufg-video.mp4
video_poster: mufg-video.jpg
video_title: MUFG · La grapa que hay que quitar antes de usar la IA
video_summary: MUFG necesitaba consultar fichas de sellos personales en un archivo de más de 300 millones de páginas. Cómo medir si cada consulta da con la cuenta correcta.
video_duration: PT54S
video_captions: mufg-video-visual-text.vtt
video_transcript: mufg-video-transcript.html
video_chapters:
- name: El sello de la cuenta
  start: 0
  end: 18
- name: La primera tarea del robot
  start: 18
  end: 36
- name: Una página en el lugar equivocado
  start: 36
  end: 54
---

# MUFG · La grapa que hay que quitar antes de usar la IA

**Corte de investigación · 22 de diciembre de 2026**

Para buscar el sello de un cliente, un banco japonés empezó por instalar robots capaces de quitar grapas. Tiene sentido cuando uno abre las cajas. En el almacén de MUFG había más de 300 millones de páginas de fichas que vinculaban un sello personal, el *hanko*, con una cuenta. Y cada banco que se había integrado en el grupo había tenido su propia manera de diseñar el formulario. [MUFG Innovation Partners, marzo de 2024](https://www.ip.mufg.jp/en/insights/20240226/).

Una ficha impecable, leída al completo y asociada a la cuenta equivocada, puede ser más peligrosa que una página borrosa. La segunda invita a comprobar el original. La primera puede pasar por buena.

{{ include_html("snippets/analisis-de-empresas/apac/mufg/ficha.html", anim_shell="on") }}

## Qué mide la cifra de negocio de un banco

Mitsubishi UFJ Financial Group reúne a MUFG Bank y otras sociedades financieras. En el ejercicio que cerró el 31 de marzo de 2026, el grupo declaró ingresos ordinarios consolidados de 14,62 billones de yenes bajo normas japonesas, un 7,3 % más que un año antes. Su beneficio ordinario creció un 27,7 % hasta 3,41 billones. El beneficio atribuible a los propietarios de la matriz fue de 2,43 billones, un 30,3 % más. [Resultados consolidados, primera página](https://www.mufg.jp/dam/ir/fs/2025/pdf/summary2603_en.pdf#page=1).

Para interpretar esos importes pensemos en un préstamo. El banco cobra intereses al prestatario y a su vez paga por financiarse. Una subida de los intereses cobrados puede venir acompañada de una subida de los pagados. Por eso vale la pena mirar el resultado junto a la línea de ingresos. Aún queda mucha distancia entre las cuentas consolidadas y el coste de consultar una ficha en una sucursal.

{{ include_html("snippets/analisis-de-empresas/apac/mufg/banco.html", anim_shell="on") }}

## La máquina que llegó a Nagoya

MUFG Bank anunció en julio de 2020 la decisión de utilizar tecnología de Ripcord. Instaló los equipos en un recinto dedicado dentro de su centro de Shikatsu, en Nagoya. Con las restricciones de viaje de aquel año, hasta conseguir que los ingenieros del proveedor llegaran a Japón para ajustar las máquinas se convirtió en parte del problema. [Relato de la implantación](https://www.ip.mufg.jp/en/insights/20240226/).

Ripcord combina alimentación automática del papel, extracción de grapas, escaneo y reconocimiento óptico de caracteres. El software clasifica la información que lee para poder buscarla después. Imaginemos dos impresos. En uno, el número de la sucursal figura en el extremo superior derecho. En el otro, ese mismo espacio lo ocupa la fecha. Leer bien los dígitos solo resuelve la mitad del problema. Hay que saber qué representan.

{{ include_html("snippets/analisis-de-empresas/apac/mufg/lectura.html", anim_shell="on") }}

La descripción del banco permite hablar de automatización documental con IA. Sería aventurado afirmar que un modelo decide por sí solo si un sello es auténtico o autoriza una transacción. Esas decisiones requerirían pruebas distintas de las de clasificación y recuperación de documentos.

## Cinco años era una previsión

El proveedor calculó que podría procesar 300 millones de páginas en unos cinco años. A ritmo uniforme serían 60 millones al año o 240.000 por jornada si se trabajaran 250 días al año. La segunda cifra es una equivalencia para entender la capacidad necesaria. [Estimación original de Ripcord](https://blog.ripcord.com/resources/new-joint-venture-fujifilm-ripcord-to-redefine-75-billion-business-process-services-market).

En marzo de 2024, MUFG Innovation Partners explicaba que todas las máquinas desplegadas estaban operativas. La propia firma había invertido en Ripcord en 2021. El estado de las máquinas y la previsión de su proveedor dejan abierta la cuestión de cuántas fichas aceptó finalmente el banco. [Actualización y relación inversora](https://www.ip.mufg.jp/en/insights/20240226/).

{{ include_html("snippets/analisis-de-empresas/apac/mufg/ritmo.html", anim_shell="on") }}

## Cuánto cuesta equivocarse muy poco

Supongamos que una página de cada diez mil termina mal clasificada. Aplicado a 300 millones de páginas, daría 30.000 errores. Si cada comprobación llevara cuatro minutos, la revisión de esos errores consumiría 2.000 horas, incluso sabiendo de antemano dónde buscar. Es un supuesto de sensibilidad. Las fuentes citadas no publican esa tasa para MUFG.

{{ include_html("snippets/analisis-de-empresas/apac/mufg/errores.html", anim_shell="on") }}

Para medir el valor del proyecto empezaría en la sucursal. Elegiría consultas reales de cada banco de origen y comprobaría a ciegas si la primera búsqueda devuelve la ficha correcta. Registraría también las peticiones de papel y las coincidencias que parecen válidas hasta que alguien coteja la cuenta. ¿Qué formato antiguo sigue obligando al empleado a pedir una caja al almacén?
