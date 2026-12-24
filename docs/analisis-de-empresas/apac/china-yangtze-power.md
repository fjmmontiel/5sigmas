---
title: China Yangtze Power · El robot que bajó a Xiluodu
seo_title: China Yangtze Power · El robot que bajó a Xiluodu
description: En Xiluodu un robot tardó menos de veinte días en una inspección que llevaba cuarenta. ¿Qué se puede atribuir a la IA?
lang: es
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- En Xiluodu, una inspección de cuarenta días se completó con sonar en menos de veinte.
- La duración de la inspección no permite aislar el efecto de la IA.
- Para detectar omisiones hay que inspeccionar zonas que el modelo dejó sin marcar.
video: china-yangtze-power-video.mp4
video_poster: china-yangtze-power-video.jpg
video_title: China Yangtze Power · El robot que bajó a Xiluodu
video_summary: En Xiluodu un robot tardó menos de veinte días en una inspección que llevaba cuarenta. ¿Qué se puede atribuir a la IA?
video_duration: PT54S
video_captions: china-yangtze-power-video-visual-text.vtt
video_transcript: china-yangtze-power-video-transcript.html
video_chapters:
- name: Bajo el agua en Xiluodu
  start: 0
  end: 18
- name: Quién interpreta la señal
  start: 18
  end: 36
- name: Una prueba para el modelo
  start: 36
  end: 54
---

# China Yangtze Power · El robot que bajó a Xiluodu

Antes de que llegase el robot, seis buzos se turnaban durante cuarenta días para inspeccionar el cuenco de amortiguación de la central hidroeléctrica de Xiluodu. Según [China Yangtze Power](https://www.cypc.com.cn/cypc/zxgg99/xwzx29/ssxw/2025121210405556948/index.html), la inspección con el nuevo equipo llevó menos de veinte días. En aquel recinto el agua alcanzaba 46 metros de profundidad.

El dato más tentador para hablar de IA es también el más fácil de atribuir mal. Cambió el vehículo, la forma de recoger imágenes y el lugar desde el que trabajaba el personal. Para saber cuánto aporta un algoritmo de detección habría que mantener constantes esas mejoras y comparar dos lecturas del mismo fondo.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/dias.html", anim_shell="on") }}

## Cuánto depende de la inspección

La empresa opera seis grandes centrales en cascada en el curso principal del Yangtsé. En su [informe anual de 2025](https://www.cypc.com.cn/cypc/attachDir/2026/05/2026051815345898336.pdf#page=12) declara una generación total de 309,735 TWh, un 3,97 % más que el año anterior. Los ingresos crecieron un 2,07 %, hasta unos 86.242 millones de yuanes. El gasto en I+D alcanzó aproximadamente 1.167 millones de yuanes frente a 891 millones en 2024. Esa partida incluye investigación de todo tipo y no permite identificar la inversión específica en IA submarina.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/escala.html", anim_shell="on") }}

Sería un error multiplicar los días de inspección ahorrados por la generación media diaria de la compañía. Habría que saber qué unidades se detuvieron, si el trabajo coincidió con otra intervención y cuánta agua se podía turbinar durante ese período. Una revisión más corta puede reducir la exposición del personal sin adelantar un solo día la vuelta de una turbina.

## Tres máquinas para superficies distintas

[China Three Gorges, matriz del operador](https://www.ctg.com.cn/ctgenglish/news_media/news37/2024080621153481506/index.html), describió en noviembre de 2019 tres equipos. El robot sumergible podía alcanzar 300 metros y llevaba instrumentos para observar, medir e intervenir. Otro se adhería al hormigón de un canal para localizar daños. Un tercero incorporaba visión y modelado tridimensional para inspeccionar tuberías forzadas, las conducciones que llevan agua a presión hasta las turbinas.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/superficie.html", anim_shell="on") }}

Los 300 metros describen una capacidad. Para la inspección de Xiluodu, la [crónica del operador de diciembre de 2025](https://www.cypc.com.cn/cypc/zxgg99/xwzx29/ssxw/2025121210405556948/index.html) identifica un equipo que entró en el agua en 2021 con sonar tridimensional, comunicación 5G y capacidad para desplazarse adherido a una pendiente. Los antiguos buzos pasaron a dirigir las operaciones a distancia. Sigue haciendo falta decidir si una marca merece otra pasada desde un ángulo diferente.

Hay una comprobación especialmente valiosa en el historial del proyecto. En Xiangjiaba, la empresa dice que contrastó las observaciones del primer equipo con una revisión después de vaciar el recinto. Tener una superficie que más tarde puede verse en seco permite estudiar qué defectos quedaron fuera de la imagen. Esa comparación en otra central tampoco establece la tasa de error en Xiluodu.

## Una línea de IA que sí se puede identificar

En mayo de 2025, [China Yangtze Power presentó el trabajo de su equipo](https://www.cypc.com.cn/cypc/zxgg99/xwzx29/ssxw/2025052208382294936/index.html) en regresión simbólica. El [artículo en Nature Communications](https://www.nature.com/articles/s41467-025-59288-y) describe Sym-Q, un método que emplea aprendizaje por refuerzo para buscar expresiones matemáticas a partir de observaciones. Un especialista puede intervenir en la construcción de la expresión para incorporar conocimiento del fenómeno.

Pensemos en una señal que aumenta con la carga de una máquina. Si solo se dispone de mediciones a media carga, dos fórmulas pueden ajustarse a ellas y dar predicciones muy distintas cerca del máximo. Reservaría observaciones de otros regímenes para comprobar cuál conserva sentido físico. La publicación demuestra investigación sobre el método. Las fuentes consultadas no vinculan Sym-Q al robot que redujo los días de inspección.

## Lo que se queda fuera del mapa

En una prueba hipotética dividimos una pared en cuarenta zonas y un modelo selecciona diez. Los técnicos confirman defectos en ocho de ellas. Podemos decir que acertó en el 80 % de sus avisos. Falta mirar las otras treinta zonas para saber qué proporción de todos los defectos encontró.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/mapa.html", anim_shell="on") }}

Si allí aparecen otros dos defectos, el sistema encontró ocho de diez. Si aparecen ocho más, encontró ocho de dieciséis. En ambos escenarios el operario que solo revisa los avisos entrega exactamente el mismo parte. Una alerta acertada sobre una rozadura menor tampoco compensa una fisura importante que quedó sin marcar.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/cobertura.html", anim_shell="on") }}

Para evaluar la ayuda al operador entregaría los mismos recorridos a dos grupos que desconozcan el dictamen previo. Uno vería el mapa propuesto y otro empezaría con las imágenes originales. Un equipo independiente resolvería los desacuerdos y revisaría las zonas que ambos dejaron en blanco. Separaría los defectos por gravedad y las superficies sin imagen suficiente de las que realmente se pudieron examinar.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/ruta.html", anim_shell="on") }}

El indicador que llevaría a la siguiente campaña sería la superficie con dictamen verificable por hora de trabajo, junto a los defectos graves omitidos y el tiempo de exposición bajo el agua. Si el robot mejora el acceso y el mapa automático empeora la detección en agua turbia, conservaría la captura remota y retiraría ese filtro de la revisión. Son decisiones de compra separables.
