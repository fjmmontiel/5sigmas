---
title: "Telefónica: acelerar el diseño de red deja abierta la fecha de activación"
description: "Qué mide el tiempo de diseño de red en Fractal y cómo comprobar el efecto en la activación."
lang: es
seo_title: "Telefónica: acelerar el diseño de red deja abierta la fecha de activación"
---

# Telefónica: acelerar el diseño de red deja abierta la fecha de activación

_Corte documental · 3 de diciembre de 2026._

## Por qué importa una semana de ingeniería

Al conectar un nodo móvil nuevo, el equipo tiene que decidir si reutiliza un tramo de fibra, por dónde llega hasta el concentrador y qué caminos quedan separados si hay un corte. Vivo, la operadora brasileña de Telefónica, describe un cambio en ese trabajo. Con Fractal, el equipo introduce requisitos y restricciones y el sistema calcula agrupaciones de nodos, concentradores y rutas. La tabla que publica Telefónica sitúa la **creación del proyecto técnico** en una semana frente a 60 días. Es una declaración de la empresa sobre el trabajo de diseño. La fuente omite el número de proyectos, los periodos y el método de comparación. La fecha de activación del servicio depende además de lo que sucede en campo. [Telefónica, descripción técnica de Fractal][T1] · [Tabla de indicadores de Fractal][T2]

{{ include_html("snippets/analisis-de-empresas/telefonica/diseno-red.html", anim_shell="on") }}

## De revisar inventarios a calcular rutas

La oportunidad nace del inventario y de la ingeniería de red. En 2017 Telefónica ya anunciaba con Juniper el desarrollo de mecanismos de supervisión y corrección en redes inteligentes. En 2021 lanzó *Autonomous Network Journey*. Fractal retoma un problema más acotado: cruzar fuentes de inventario y revisar manualmente información para crear la capacidad de transporte que conecta el acceso con el núcleo de la red. Con emplazamientos, fibra existente, restricciones de capacidad y demanda como entradas, el flujo documentado agrupa sitios por densidad con DBSCAN, decide qué concentradores reutilizar, organiza las relaciones entre nodos y busca caminos con Dijkstra. Combina agrupación, heurísticas de optimización y un algoritmo de caminos. La descripción permite seguir decisiones concretas sin tener que asumir que un modelo generativo diseña la red. [Telefónica, anuncio de 2017][T3] · [Telefónica, programa ANJ y casos 2025][T4] · [Telefónica, descripción técnica de Fractal][T1]

En España, el caso Smart CapEx FTTH parte de reglas de diseño y costes históricos de despliegues en zonas similares para estimar recursos y priorizar zonas. Telefónica lo cuenta entre sus casos operativos al cierre de 2025, pero no publica proyectos terminados ni una comparación de retorno local. NetCheck, otro flujo citado por la compañía, automatiza comprobaciones de routers antes y después de intervenciones. Que una comprobación se ejecute automáticamente no explica cuánto aporta el modelo empleado en el diseño brasileño. [Telefónica, caso Smart CapEx FTTH][T5] · [Telefónica, NetCheck][T6] · [Telefónica, programa ANJ y casos 2025][T4]

## Doce casos y dos metas de autonomía

Telefónica declaró 12 casos de nivel 4 en operación al cierre de 2025 entre España, Brasil y Alemania. Para esos mercados anunció una trayectoria hacia una media de 3,75 en 2028 y el nivel 4 en 2030. TM Forum define y evalúa niveles por escenario de red, por ejemplo, gestión de fallos en un dominio concreto. Telefónica indica que Fractal alcanza el nivel 4 en creación y planificación de red de transmisión. Su documentación pública no incluye una validación independiente de los tiempos de Fractal. El recuento de casos tampoco expresa la proporción del tráfico o de los cambios ordinarios ya cubierta. [Telefónica, programa ANJ y casos 2025][T4] · [TM Forum, metodología IG1252][T7] · [Telefónica, resultados 3T26, resumen][T8]

Para dimensionar la alternativa industrial, Anatel registró 4.741 municipios brasileños con red troncal de fibra en el primer semestre de 2026, el 85,1 % del total nacional. Es infraestructura de todos los operadores. Un proyecto que reutiliza fibra existente encuentra un conjunto de rutas distinto al de una localidad que exige obra nueva. El Ministerio de Comunicaciones describe por separado las obligaciones de despliegue móvil, el tendido de transporte y los permisos locales. Una mejora de cobertura puede venir de esas inversiones aunque el tiempo que tarda el diseño permanezca igual. [Anatel, PERT 2026, resumen][T9] · [Ministerio de Comunicaciones de Brasil, despliegue 5G][T10]

## Vender un asistente es otro negocio

En septiembre de 2026 Telefónica Tech comunicó que Bizum puso en marcha un asistente generativo en la web y WhatsApp Business. Contesta con documentación de Bizum y orienta hacia el banco cuando una incidencia de pago le corresponde. Telefónica atribuye al despliegue un 90 % de precisión y un 30 % menos de peticiones por correo. La nota no define el conjunto de evaluación ni indica si el volumen total derivado a bancos cambió. Es un resultado declarado en el servicio de un cliente, que no permite estimar ingresos de IA o ahorros en la red propia. En el tercer trimestre de 2026, Telefónica declaró 1.996 millones de euros de ingresos B2B, alrededor del 24 % del total del grupo. Ese segmento incluye servicios distintos de asistentes y datos. [Telefónica Tech, caso Bizum][T11] · [Telefónica, nota de resultados 3T26, p. 4][T12]

## La prueba termina cuando el nodo lleva tráfico

Compararía proyectos equivalentes con el mismo inventario de partida, separados por obra nueva o reutilización, densidad y permisos. Registraría cuatro hitos por separado: entrega de diseño, aceptación de ingeniería, ejecución y entrada en servicio. El tiempo de diseño ofrece una primera medida. Los rediseños tras revisar el trazado, la fecha de activación y la diversidad de rutas observada permiten medir si el avance llega al servicio. Para estimar el efecto económico habría que contar horas de ingeniería, coste de fibra y obra, retrabajo y coste de mantener los datos y el optimizador. Así se puede valorar dónde un diseño más rápido libera capacidad y dónde la obra sigue marcando el plazo. [Telefónica, descripción técnica de Fractal][T1] · [Anatel, PERT 2026, resumen][T9]

[T1]: https://www.telefonica.com/es/sala-comunicacion/blog/automatizacion-inteligencia-artificial-creacion-capacidad-red-proyecto-fractal-vivo/
[T2]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2025/03/Automating-Network-Capacity-Creation-with-AI-Vivos-Fractal-Project6.jpg
[T3]: https://www.telefonica.com/es/sala-comunicacion/prensa/telefonica-comienza-el-desarrollo-de-redes-inteligentes/
[T4]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2026/02/ndp_telefonica_redes_autonomas.pdf#page=2
[T5]: https://www.telefonica.com/es/sala-comunicacion/blog/como-inteligencia-artificial-revolucionando-planificacion-fibra-red/
[T6]: https://www.telefonica.com/es/sala-comunicacion/blog/netcheck-red-ip-mas-autonoma-segura/
[T7]: https://www.tmforum.org/resources/standard/ig1252-autonomous-network-levels-evaluation-methodology-v1-2-0/
[T8]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2026/10/rdos26t3-esp.pdf#page=3
[T9]: https://sistemas.anatel.gov.br/anexar-api/publico/anexos/download/d2b7fb1050cadb8baf5c6a0c4250145c#page=2
[T10]: https://www.gov.br/mcom/pt-br/noticias/noticias_alt/2026/julho/5g-uma-tecnologia-que-nao-so-conecta-pessoas-mas-tudo-o-que-esta-ao-redor-delas/
[T11]: https://www.telefonica.com/es/sala-comunicacion/prensa/telefonica-crea-asistente-virtual-modernizar-atencion-al-cliente-bizum/
[T12]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2026/11/resultados-telefonica-3t-2026-nota-de-prensa.pdf#page=4
