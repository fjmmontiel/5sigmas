---
title: "Bankinter: de buscar una operación a saber cuál atender"
description: "Cómo Bankinter prioriza avisos para empresas y qué se sabe del uso actual y de los resultados."
lang: es
seo_title: "Bankinter: de buscar una operación a saber cuál atender"
---

# Bankinter: de buscar una operación a saber cuál atender

**Corte de investigación · 3 de diciembre de 2026**

## Quién prioriza y quién decide

**Interpretación propia.** Cuando una empresa entra en su banco para revisar una firma pendiente, tiene que encontrar la operación y decidir qué hacer. Bankinter ya resolvía la primera parte con módulos de consulta y firma. Su nueva función para empresas intenta anticipar qué merece atención, reunir avisos y proponer la siguiente acción. La evidencia disponible permite seguir ese cambio hasta la decisión del cliente. El valor comercial exigiría comprobar si la empresa resolvió la gestión antes y con menos errores. [B2] · [B3]

## Una web transaccional anterior a los agentes

**Declaración de la empresa.** En 1985, Nexo conectaba a clientes, sobre todo empresas, al ordenador central de Bankinter para realizar pagos y cobros en tiempo real. Bankinternet empezó en 1996 como servidor de información. En 1997 los clientes ya podían consultar cuentas y operar. En 2022, la web de Empresas documentaba posición global y firmas pendientes para varias sociedades, accesos a operaciones frecuentes y consultas de remesas y facturas. El usuario ya tenía datos, permisos y herramientas para actuar dentro del canal. [B1] · [B2]

**Declaración de la empresa.** El 17 de noviembre de 2026, Bankinter describió una función ya disponible en la web de Empresas. Los agentes analizan eventos como adeudos devueltos, firmas pendientes y alertas de seguridad. Elaboran un resumen priorizado con posibles acciones. La empresa puede pedir contexto adicional, y el cliente decide qué transacciones realiza. La nota sitúa en fases futuras la recomendación de productos, el análisis avanzado y la preconfiguración de operativa. La función descrita cambia el orden en que llegan los asuntos a quien puede resolverlos. La nota deja abierta la cobertura por tipo de evento y la arquitectura específica del servicio. [B3]

**Interpretación propia.** Una firma pendiente ayuda a distinguir capacidad de decisión. El software puede llamar la atención sobre una operación que ya existe. Para la empresa, la pregunta es si la gestión se resolvió antes y si el orden propuesto funcionó incluso cuando había varios asuntos urgentes. Un listado consolidado con reglas simples también podría mejorar ese recorrido. El caso público no compara su efecto con el de la IA ni documenta cambios en las reglas de firma. [B2] · [B3]

{{ include_html("snippets/analisis-de-empresas/bankinter/firma-pendiente.html", anim_shell="on") }}

## Adopción, frecuencia y escala prevista

**Declaración de la empresa.** El **40 %** de las sociedades clientes que usan la web de Banca de Empresas utilizaba la función con frecuencia el 17 de noviembre. La base declarada son las sociedades usuarias de esa web. El banco no publica cuántas eran, qué entiende por uso frecuente ni durante qué ventana lo midió. La frase del resumen automático de la noticia abrevia el alcance. El subtítulo y el cuerpo fijan el denominador completo. La sección de preguntas frecuentes informa de **más de 10.000 peticiones diarias** y las expresa como aproximadamente **4 millones de interacciones al año**. Es una equivalencia anualizada publicada por el banco. Las peticiones pueden repetirse por empresa y pueden quedarse en consulta. [B3]

**Objetivo anunciado.** Bankinter prevé llevar la función a la página principal de posición global y calcula que ahí podría alcanzar **hasta 60 millones de comunicaciones basadas en IA al año**. La previsión usa otra unidad, comunicaciones, y otro grado de implantación. Los datos públicos impiden calcular una tasa de conversión de peticiones a operaciones o un multiplicador de adopción a partir de ambas cifras. [B3]

## La posición comercial y el coste

**Declaración de la empresa.** En septiembre de 2026, la cartera de crédito de Banca de Empresas ascendía a €37.000 millones, un 7 % más interanual. Bankinter comparó el crecimiento de su cartera española, 7,6 % a septiembre, con el 4,1 % sectorial del Banco de España a agosto. Los meses y perímetros requieren conservarse al citarlo. En agosto, antes del anuncio de la función, el banco ya había reorganizado Empresas por tamaños de cliente para reforzar especialización y asesoramiento. La Encuesta de Préstamos Bancarios de octubre recoge demanda empresarial más débil en el tercer trimestre, concentrada en pymes, y ningún impacto significativo de la expansión de la IA sobre la demanda o política crediticia según las entidades encuestadas. Mide un fenómeno sectorial diferente del uso del portal. [B4] · [B5] · [B6] · [B7]

**Hecho documentado.** En los primeros nueve meses de 2026, el margen bruto del grupo creció un 6,5 %, a €2.397 millones. Los costes operativos subieron un 2,3 %, a €833,9 millones. La ratio de eficiencia fue del 34,8 %. Bankinter menciona entre los factores la integración de Consumo y las medidas digitales, incluida la IA generativa. Las comisiones netas también recibieron una aportación extraordinaria de inversión alternativa en el segundo trimestre. Los resultados cierran en septiembre, antes de la comunicación del caso en noviembre. Las cuentas prueban que los ingresos crecieron más que los costes, sin separar el efecto de la nueva función. [B4] · [B5]

## La capa de datos y el control del despliegue

**Declaración de la empresa.** En mayo de 2025, el acuerdo con Google Cloud anunció una plataforma de datos basada en BigQuery. En junio de 2026, Bankinter describió FactorIA como su entorno de referencia para desarrollar y seguir modelos, y explicó los retos de migrar modelos ya en producción. En enero de 2026 anunció que Gloria Ortiz dirigiría IA First, con una línea para priorizar proyectos y otra para impulsar el uso por los empleados. En abril comunicó la extensión de Microsoft 365 Copilot a servicios centrales de España y de Copilot en Dynamics 365 Sales a la red comercial. Su presentación de octubre reportó 57.000 ejecuciones mensuales de agentes Copilot. Son ejecuciones de herramientas internas, con su propio perímetro. Las fuentes públicas no identifican los modelos, proveedores, coste recurrente o protocolo de calidad específicos de los agentes de la web de Empresas. [B4] · [B8] · [B9] · [B10] · [B11]

**Interpretación propia.** Para el negocio, la posible ventaja está en combinar contexto de la empresa con los permisos y acciones ya disponibles en el banco. Un competidor puede ofrecer un asistente parecido. La diferencia se vería en la calidad de la priorización, en el tiempo de resolución y en los costes de mantenerlo. Al preparar avisos para varios usuarios de una misma empresa importan también la vigencia de los datos y que cada persona reciba solo lo que puede revisar o autorizar. La fuente describe la decisión del cliente. La revisión de falsos avisos, permisos y resolución de incidencias queda por documentar. [B2] · [B3] · [B8]

## Qué evidencia cambiaría la conclusión

**Escenario propio · próximos doce meses.** Una ampliación por fases permitiría comparar empresas equivalentes con el resumen priorizado y con el listado convencional. En una firma pendiente, mediría tiempo hasta la decisión del firmante, avisos omitidos o engañosos, operaciones resueltas y contactos al gestor. Haría falta segmentar por tamaño de empresa, usuarios autorizados y actividad previa. Para atribuir valor comercial, el banco tendría que relacionar el cambio con retención o margen por cliente y descontar operación, revisión y soporte. Si suben las peticiones sin bajar el tiempo o los errores, el uso habrá crecido sin acreditar una mejora de la gestión. [B2] · [B3] · [B4] · [B6]

[B1]: https://www.bankinter.com/www/webcorp/swf/memoria2015/50aniversario/la-era-digital.html "Bankinter, memoria 2015, La era digital"
[B2]: https://www.bankinter.com/blog/noticias-bankinter/novedades-web-empresas-bankinter-2022 "Bankinter, novedades de la web de Empresas, diciembre de 2022"
[B3]: https://www.bankinter.com/webcorporativa/sala-de-comunicacion/noticias/institucional/bankinter-incorpora-la-ia-agentica-para-facilitar-las-operaciones-a-las-empresas-clientes "Bankinter, agentes en Banca de Empresas, 17 de noviembre de 2026"
[B4]: https://www.bankinter.com/file_source2/webcorporativa/estaticos/pdf/accionistas-e-inversores/informacion-financiera/informes-trimestrales/2026/t3/9m26_resultados_bankinter.pdf#page=9 "Bankinter, presentación 9M2026, pp. 9, 15 y 21"
[B5]: https://www.bankinter.com/webcorporativa/sala-de-comunicacion/noticias/institucional/bankinter-obtiene-a-septiembre-un-beneficio-de-901-millones-de-euros-un-11-mas-con-mayor-impulso-comercial-y-diversificacion-de-sus-lineas-de-ingresos "Bankinter, resultados 9M2026, 22 de octubre de 2026"
[B6]: https://www.bankinter.com/webcorporativa/sala-de-comunicacion/noticias/negocio/bankinter-impulsa-su-negocio-de-empresas-con-una-nueva-estrategia-basada-en-la-especializacion-y-el-asesoramiento "Bankinter, nueva segmentación de Empresas, agosto de 2026"
[B7]: https://www.bde.es/f/webbe/GAP/Secciones/SalaPrensa/NotasInformativas/26/presbe2026-101.pdf#page=1 "Banco de España, Encuesta de Préstamos Bancarios, 27 de octubre de 2026"
[B8]: https://www.bankinter.com/blog/noticias-bankinter/bankinter-innovacion-ia-analytics-banca-2026 "Bankinter, FactorIA, junio de 2026"
[B9]: https://www.bankinter.com/blog/noticias-bankinter/bankinter-ia-first-generativa "Bankinter, IA First, enero de 2026"
[B10]: https://www.bankinter.com/webcorporativa/sala-de-comunicacion/noticias/institucional/bankinter-se-convierte-en-el-primer-banco-espanol-en-implantar-la-ia-generativa-avanzada-de-microsoft-para-toda-su-plantilla "Bankinter, despliegue Microsoft, abril de 2026"
[B11]: https://www.bankinter.com/webcorporativa/sala-de-comunicacion/noticias/institucional/bankinter-impulsa-la-innovacion-en-datos-e-inteligencia-artificial-con-google-cloud "Bankinter, alianza de datos en Google Cloud, mayo de 2025"
