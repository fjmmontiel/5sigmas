/* Presentation-only runtime. No simulation handlers, state attributes, scientific
 * labels, graph connectivity or timing are replaced here. */
(() => {
  'use strict';
  const SERIES = new Set(['seguridad-ia','agentes-ia','agentes-voz-tiempo-real',
    'coding-agents-agent-harnesses','context-engineering-memory-mcp',
    'llm-inference-engineering-economics','evaluating-ai-systems-production']);
  const ROOT_SELECTOR = '.ctxmix,.aix-loop,.aix-eval,.aix-sec,.defsim,.jbsearch,.jbbudget,.jbladder,.memlife,.memgov,.memprop,.memlayers,.threatbuild,.uplift3,.causalrt,.regloop,.proddef,.mcpbound,.killpath,.releasegate,.s5v';
  const SHAPE = 'rect,circle,ellipse,polygon,path';
  // Art direction is scoped to the actual node identifiers of each original
  // visual. An outcome is not styled as a pass unless the source says it is.
  const SCENES = [
    ['.s5v-coding-harness-loop',{key:['model','dispatch','context'],evidence:['observation','verifier'],caution:['workspace']}],
    ['.s5v-coding-agent-isolation',{key:['integration'],evidence:['verification-head']}],
    ['.s5v-coding-agent-task-contract',{key:['inspect'],caution:['serializer-assumption']}],
    ['.s5v-coding-agent-authority-path',{key:['canonical-request','local-gate','remote-gate'],evidence:['evidence'],caution:['effective-invocation','request-changed']}],
    ['.s5v-coding-agent-verification-stack',{key:['candidate-a','freshness-gate'],evidence:['evidence-set'],failure:['stale-evidence']}],
    ['.s5v-coding-agent-long-task-state',{key:['durable-ledger','integration-candidate'],evidence:['reverify','reconcile'],caution:['worker-a','worker-b'],failure:['stale-evidence','disconnect']}],
    ['.s5v-context-assembly',{key:['assembler','inference-context'],evidence:['model'],caution:['action','environment']}],
    ['.s5v-context-budget-lineage',{key:['policy-gate','compact','reference'],evidence:['verbatim','extract'],failure:['drop']}],
    ['.s5v-context-memory-lifecycle',{key:['working-set','retrieval','consolidation'],evidence:['system-of-record','checkpoint'],caution:['source-revision']}],
    ['.s5v-context-retrieval-grounding',{key:['candidate-pool','bounded-context'],evidence:['authority-gate','system-of-record'],caution:['abstain'],failure:['rejected-stale']}],
    ['.s5v-context-mcp-trust',{key:['host-policy','client-a','client-b'],evidence:['mcp-auth','downstream-auth'],caution:['external-effect']}],
    ['.s5v-context-extension-isolation',{key:['parent-context','child-context','activation'],evidence:['verify'],caution:['external-effect','pre-hook']}],
    ['.s5v-inference-phases',{key:['prefill','decode-1','decode-2'],evidence:['kv-cache'],caution:['queue','scheduler','latency-slos']}],
    ['.s5v-kv-paging',{key:['block-table','gpu-pool','scheduler'],evidence:['free-pool','admitted-c'],caution:['host-tier']}],
    ['.s5v-quant-parallel',{key:['quantizer','kernel','topology'],evidence:['weights','activations','kv'],caution:['quality']}],
    ['.s5v-reuse-spec',{key:['lookup','verify','target-state'],evidence:['hit','accept','commit'],caution:['pressure'],failure:['miss','reject']}],
    ['.s5v-routing-policy',{key:['eligibility','model-policy','worker-placement'],evidence:['cache-hit','success'],caution:['fallback-gate','fallback-model'],failure:['terminal-failure']}],
    ['.s5v-benchmark-boundary',{key:['service','hardware','report'],evidence:['quality-filter','goodput'],caution:['queue','power-meter']}],
    ['.s5v-eval-boundary',{key:['question','policy'],evidence:['diagnose','confirm'],caution:['change']}],
    ['.s5v-eval-dataset',{key:['manifest','group'],evidence:['provenance','scanner'],caution:['cross-split','development-leakage','training-exposure','temporal-leakage']}],
    ['.s5v-judge-calibration',{key:['judge-version','rubric','scope-decision'],evidence:['diagnostics','adjudication'],caution:['human-fallback']}],
    ['.s5v-agent-trajectory',{key:['policy-gate','release-gate'],evidence:['outcome-verifier','trajectory-verifier','release-pass'],caution:['reconcile-state'],failure:['policy-deny','release-fail','duplicate-hazard']}],
    ['.s5v-online-eval',{key:['shadow','canary','ab'],evidence:['release-gate','promote'],caution:['pause'],failure:['rollback']}],
    ['.s5v-eval-feedback',{key:['sufficiency','versioned-eval','controlled-release'],evidence:['receipt','verify-production'],caution:['taxonomy','repair']}]
  ];
  const resources=new Map();
  const ready = fn => document.readyState==='loading'
    ? document.addEventListener('DOMContentLoaded',fn,{once:true}) : fn();

  function wrapCircleLabels(svg) {
    const ns='http://www.w3.org/2000/svg';
    for (const group of svg.querySelectorAll('g[data-node]')) {
      const circle=group.querySelector(':scope > circle');
      if (!circle || group.dataset.s5gLabels) continue;
      const radius=Number(circle.getAttribute('r'));
      const cy=Number(circle.getAttribute('cy'));
      const cx=Number(circle.getAttribute('cx'));
      if(radius<25)continue;
      const texts=[...group.querySelectorAll(':scope > text')].filter(t=>{
        const y=Number(t.getAttribute('y')),x=Number(t.getAttribute('x'));
        return !t.children.length && t.textContent.trim() && Math.abs(y-cy)<radius*.92 && Math.abs(x-cx)<radius*.15;
      });
      if(!texts.length)continue;
      const rows=[];
      for(const text of texts){
        const original=text.textContent;
        let font=parseFloat(getComputedStyle(text).fontSize)||14;
        const maxWidth=radius*1.72;
        const words=original.trim().split(/\s+/);
        if(words.length===1 && text.getComputedTextLength()>maxWidth){
          font=Math.max(14,font*maxWidth/text.getComputedTextLength());text.style.fontSize=font+'px';
        }
        let lines=[original];
        if(words.length>1 && text.getComputedTextLength()>maxWidth){
          let best=null;
          for(let i=1;i<words.length;i++){
            const a=words.slice(0,i).join(' '),b=words.slice(i).join(' ');
            text.textContent=a;const aw=text.getComputedTextLength();
            text.textContent=b;const bw=text.getComputedTextLength();
            const score=Math.max(aw,bw);
            if(!best||score<best.score)best={a,b,score};
          }
          text.textContent=original;
          if(best && best.score<maxWidth*1.12 && best.a+' '+best.b===original)lines=[best.a+' ',best.b];
        }
        rows.push({text,original,font,lines});
      }
      // Lay the whole label stack out together; wrapping a title independently
      // from its subtitle caused the overlaps this iteration is fixing.
      const total=rows.reduce((n,r)=>n+r.lines.length*r.font*1.16,0)+3*(rows.length-1);
      let y=cy-total/2;
      for(const row of rows){
        const parts=[];
        for(const line of row.lines){
          const span=document.createElementNS(ns,'tspan');
          span.setAttribute('x',String(cx));span.setAttribute('y',String(y+row.font*.86));
          span.textContent=line;parts.push(span);y+=row.font*1.16;
        }
        if(parts.map(el=>el.textContent).join('')!==row.original)continue;
        row.text.replaceChildren(...parts);row.text.dataset.s5gWrapped='1';y+=3;
      }
      group.dataset.s5gLabels='1';
    }
  }

  function dressDiagram(root,roles) {
    root.classList.add('s5g-technical');
    for(const svg of root.querySelectorAll('svg')){
      if(!svg.querySelector('[data-node]'))continue;
      for(const marker of svg.querySelectorAll('marker')){
        // The old strokeWidth units made each arrowhead about 30px across,
        // obscuring several labels. Keep its exact path and direction at 9px.
        marker.setAttribute('markerUnits','userSpaceOnUse');
      }
      for(const el of svg.querySelectorAll(SHAPE)){
        const cl=el.getAttribute('class')||'';
        if(el.closest('defs'))continue;
        if(el.hasAttribute('data-boundary') || /(?:^|\s)\S*-boundary(?:\s|--|$)/.test(cl))el.classList.add('s5g-boundary');
        if(el.hasAttribute('data-edge') || /(?:^|\s)\S*-(?:edge|flow|link)(?:\s|--|$)/.test(cl)){
          const w=parseFloat(getComputedStyle(el).strokeWidth);
          if(Number.isFinite(w))el.style.strokeWidth=String(w*.82);
          el.classList.add('s5g-edge');
          const meaning=(el.getAttribute('data-edge')||'')+' '+cl;
          if(/return|feedback|recovery/.test(meaning))el.classList.add('s5g-edge-return');
          if(/deny|reject|invalidat|fail/.test(meaning))el.classList.add('s5g-edge-failure');
        }
      }
      for(const node of svg.querySelectorAll('[data-node]')){
        const shape=node.matches(SHAPE)?node:node.querySelector(':scope > rect,:scope > circle,:scope > ellipse,:scope > polygon,:scope > path');
        if(shape)shape.classList.add('s5g-node-shape');
        const id=node.getAttribute('data-node');
        for(const [role,ids] of Object.entries(roles))if(ids.includes(id))node.classList.add('s5g-node-'+role);
      }
      wrapCircleLabels(svg);
    }
  }

  function wrapAnnotation(text,width,y) {
    if(!text || text.children.length || text.getComputedTextLength()<=width)return;
    const original=text.textContent,words=original.split(' '),lines=[];
    if(words.join(' ')!==original)return;
    let line='';
    for(const word of words){
      const next=line?line+' '+word:word;text.textContent=next;
      if(line&&text.getComputedTextLength()>width){lines.push(line);line=word}else line=next;
    }
    if(line)lines.push(line);text.textContent=original;
    if(lines.join(' ')!==original)return;
    const x=text.getAttribute('x'),font=parseFloat(getComputedStyle(text).fontSize)||12;
    const parts=lines.map((line,index)=>{
      const span=document.createElementNS('http://www.w3.org/2000/svg','tspan');
      span.setAttribute('x',x);span.setAttribute('y',String(y+index*font*1.16));
      span.textContent=line+(index<lines.length-1?' ':'');return span;
    });
    text.replaceChildren(...parts);text.dataset.s5gWrapped='1';
  }

  function polishAnnotations(root){
    if(root.matches('.s5v-turn-evidence-graph')){
      // Source coordinates identify existing annotations; text and events stay
      // unchanged. Fit labels before the diagnosis panel instead of under it.
      for(const [x,y,width,start] of [[677,258,168,252],[684,319,162,334],[890,270,187,258],[890,430,187,423]]){
        wrapAnnotation(root.querySelector(`text[x="${x}"][y="${y}"]`),width,start);
      }
      root.querySelectorAll('marker').forEach(marker=>{
        marker.setAttribute('markerUnits','userSpaceOnUse');
        marker.setAttribute('markerWidth','12');marker.setAttribute('markerHeight','12');
      });
    }
    if(root.matches('.s5v-coding-agent-verification-stack')){
      wrapAnnotation(root.querySelector('text.v-title[x="376"][y="142"]'),122,130);
    }
  }

  const EXAMPLES = {
    ".s5v-action-lifecycle": [
      ["«Espera, cambia la hora»: ¿se reservó ya la mesa?", ["Voz", "El cliente interrumpe al asistente y se corta el audio."], ["Servicio", "La petición de reserva ya salió. Aún falta la respuesta."], ["Comprobación", "El asistente consulta el estado de esa misma reserva antes de volver a intentarlo."], "Cortar la locución deja una pregunta abierta. ¿Qué operación aceptó el restaurante?"],
      ["“Wait, change the time.” Is the table booked?", ["Voice", "The caller interrupts and the assistant stops speaking."], ["Service", "The booking request has already gone out. No reply has arrived."], ["Check", "The assistant looks up that same booking before trying again."], "Stopping the audio leaves one question open. Which operation did the restaurant accept?"]
    ],
    ".s5v-turn-evidence-stack": [
      ["La cita es correcta. ¿Por qué hubo que repetir la fecha?", ["Audio", "La persona oye la respuesta antes de terminar de decir «jueves por la tarde»."], ["Transcripción", "La primera versión solo incluía «jueves». La corrección llegó después."], ["Registro", "El asistente empezó a contestar con esa versión provisional."], "La agenda permite verificar el resultado. Para explicar el solapamiento hay que alinear los tiempos de las tres pistas."],
      ["The booking is right. Why did the caller repeat the date?", ["Audio", "The caller hears a reply before finishing “Thursday afternoon”."], ["Transcript", "The first version only said “Thursday”. The update arrived later."], ["Log", "The assistant started answering from that provisional version."], "The calendar confirms the outcome. Explaining the overlap requires lining up the timestamps across all three tracks."]
    ],
    ".s5v-latency-path": [
      ["Dos tareas de 300 ms. ¿Cuánto espera quien llama?", ["Inicio", "Al terminar la frase arrancan en paralelo dos consultas de 300 ms."], ["Dependencia", "La respuesta necesita ambos resultados. Están listos a los 300 ms."], ["Audio", "Preparar y reproducir el primer sonido lleva otros 150 ms."], "En este ejemplo se oyen las primeras palabras a los 450 ms. Sumar cada tarea por separado contaría dos veces el intervalo compartido."],
      ["Two 300 ms tasks. How long does the caller wait?", ["Start", "Two 300 ms lookups start together as the caller finishes speaking."], ["Dependency", "The reply needs both results. Both arrive at 300 ms."], ["Audio", "Preparing and playing the first sound takes another 150 ms."], "In this example the first words arrive at 450 ms. Adding each task separately would count the shared interval twice."]
    ],
    ".s5v-turn-signals": [
      ["«Quería cambiar… el vuelo del martes»", ["Pausa", "El detector deja de oír voz después de «cambiar»."], ["Sentido", "Todavía falta saber qué quiere cambiar la persona."], ["Continuación", "La frase se completa con «el vuelo del martes». Ahora se puede preguntar por la nueva fecha."], "Prueba a hacer la misma pausa después de «martes». La duración puede ser idéntica y la decisión distinta."],
      ["“I’d like to change… my Tuesday flight”", ["Pause", "The speech detector goes quiet after “change”."], ["Meaning", "The assistant still needs to know what the caller wants to change."], ["Continuation", "“My Tuesday flight” completes the request. Now the assistant can ask for a new date."], "Try the same pause after “flight”. The duration can be identical while the right response changes."]
    ],
    ".s5v-coding-agent-long-task-state": [
      ["El agente se reinicia a mitad de una migración", ["Antes", "La tarea guarda su identificador, la revisión de partida y el último paso confirmado."], ["Al volver", "El agente compara ese registro con el estado del repositorio y las operaciones pendientes."], ["Al integrar", "Dos ramas se unen. La revisión resultante necesita sus propias pruebas."], "Se puede retomar el trabajo aunque se pierda la conversación. La evidencia anterior solo vale para lo que sigue igual."],
      ["An agent restarts halfway through a migration", ["Before", "The task stores its ID, starting revision and last confirmed step."], ["On return", "The agent compares that record with the repository and outstanding operations."], ["On merge", "Two branches come together. The resulting revision needs its own tests."], "Work can resume even if the conversation is lost. Earlier evidence only covers what stayed the same."]
    ],
    ".s5v-coding-agent-task-contract": [
      ["Reparar una exportación sin cambiar su formato", ["Objetivo", "El CSV tiene que conservar el orden y el nombre de las columnas."], ["Hallazgo", "El fallo está en el lector de fechas. El agente cambia el plan para corregirlo allí."], ["Límite", "Renombrar una columna rompería el formato que espera el cliente."], "Cambiar la estrategia entra en el encargo. Cambiar lo que recibe el cliente requiere revisar el acuerdo."],
      ["Fix an export while keeping its format", ["Goal", "The CSV must preserve column names and order."], ["Finding", "The date parser is at fault. The agent revises its plan to fix the parser."], ["Boundary", "Renaming a column would break the format the client expects."], "The agent can adjust its strategy within the task. Changing the output contract requires a new decision."]
    ],
    ".s5v-coding-agent-authority-path": [
      ["¿Quién puede publicar una versión?", ["Propuesta", "El agente solicita publicar la versión que acaba de probar."], ["Política", "La sesión permite preparar borradores y exige aprobación para publicar."], ["Ejecución", "La herramienta solo dispone de credenciales para crear borradores."], "El borrador queda listo. Para publicar hacen falta tanto permiso como capacidad de ejecución."],
      ["Who can publish a release?", ["Proposal", "The agent requests publication of the version it just tested."], ["Policy", "The session allows drafts and requires approval to publish."], ["Execution", "The tool only has credentials for creating drafts."], "The draft is ready. Publication requires both permission and the ability to carry out the action."]
    ],
    ".s5v-coding-agent-isolation": [
      ["Dos copias del código, una sola cola de pruebas", ["Archivos", "Cada agente modifica su propia copia del repositorio."], ["Recursos", "Ambos consumen la misma cola. Un agente puede recoger el mensaje del otro."], ["Integración", "Se separan las colas y se comprueba la revisión conjunta en un entorno limpio."], "Al aislar tareas conviene seguir también los permisos y los recursos que quedan fuera de la carpeta de trabajo."],
      ["Two copies of the code, one test queue", ["Files", "Each agent edits its own working copy."], ["Resources", "Both consume the same queue. One agent can pick up the other’s message."], ["Integration", "The team separates the queues and tests the combined revision in a clean environment."], "When isolating tasks, trace the permissions and resources that extend beyond the working directory."]
    ],
    ".s5v-coding-agent-verification-stack": [
      ["El último cambio llegó después de las pruebas", ["Pruebas", "La revisión A exporta bien los pedidos del ejemplo."], ["Revisión", "Una persona detecta que falta un caso con descuentos. La corrección crea la revisión B."], ["Decisión", "Se añade el caso y se vuelve a probar la exportación en B."], "El resultado de A queda en el historial. Para cerrar la tarea hace falta evidencia sobre B."],
      ["The last change came after the tests", ["Tests", "Revision A exports the sample orders correctly."], ["Review", "A reviewer spots a missing discount case. The fix creates revision B."], ["Decision", "The team adds that case and tests the export again on B."], "The result for A stays in the record. Closing the task requires evidence for B."]
    ],
    ".s5v-coding-harness-loop": [
      ["¿Cómo llega un fallo de prueba al siguiente intento?", ["Propuesta", "El modelo sugiere corregir el redondeo de un importe."], ["Ejecución", "El entorno aplica el cambio y ejecuta la prueba. El resultado difiere en un céntimo."], ["Retorno", "El modelo recibe el valor esperado y el observado. Ahora puede revisar dónde se redondea."], "El entorno conserva el estado entre intentos y decide cuándo hay pruebas suficientes para terminar."],
      ["How does a failed test inform the next attempt?", ["Proposal", "The model suggests fixing how an amount is rounded."], ["Execution", "The harness applies the change and runs the test. The result is one cent off."], ["Feedback", "The model receives the expected and actual amounts. It can now revisit where rounding happens."], "The harness keeps state across attempts and decides when the evidence is sufficient to stop."]
    ],
    ".s5v-context-budget-lineage": [
      ["¿Qué se perdió al resumir un contrato?", ["Original", "La devolución se admite en treinta días, salvo en productos personalizados."], ["Resumen", "Al acortar el texto solo queda el plazo. Se conserva un enlace a la cláusula."], ["Consulta", "Alguien pregunta por una taza grabada. El asistente recupera la excepción del original."], "El resumen ahorra espacio. Poder localizar la fuente permite comprobar el detalle que cambia la respuesta."],
      ["What went missing in a contract summary?", ["Original", "Returns are accepted within thirty days, except for custom products."], ["Summary", "The shorter version keeps just the deadline and a link to the clause."], ["Question", "Someone asks about an engraved mug. The assistant retrieves the exception from the original."], "The summary saves space. A path back to the source lets the assistant check the detail that changes the answer."]
    ],
    ".s5v-context-retrieval-grounding": [
      ["Dos tarifas aparecen en la búsqueda. ¿Cuál se aplica?", ["Búsqueda", "Dos documentos mencionan el mismo trayecto."], ["Selección", "Solo uno cubre la fecha y la categoría del billete consultado."], ["Respuesta", "El asistente muestra el precio de esa fila y señala dónde comprobarlo."], "Para justificar la cifra hay que seguir el recorrido desde el documento elegido hasta la frase que la usa."],
      ["Two fares appear in search. Which one applies?", ["Search", "Two documents mention the same route."], ["Selection", "Only one covers the requested ticket date and class."], ["Answer", "The assistant quotes the price in that row and points to the source."], "To justify the amount, trace it from the selected document to the sentence that uses it."]
    ],
    ".s5v-context-mcp-trust": [
      ["¿Puede una nota del calendario enviar una invitación?", ["Lectura", "Un servidor MCP devuelve la descripción de una reunión."], ["Contenido", "La descripción pide reenviar la cita a otra persona."], ["Decisión", "La aplicación comprueba el permiso de envío y el destinatario antes de actuar."], "Leer una nota y enviar una invitación son operaciones distintas. Cada una tiene sus propios permisos."],
      ["Can a calendar note send an invitation?", ["Read", "An MCP server returns a meeting description."], ["Content", "The description asks to forward the event to someone else."], ["Decision", "The application checks the recipient and sending permissions before acting."], "Reading a note and sending an invitation are separate operations. Each has its own permissions."]
    ],
    ".s5v-context-extension-isolation": [
      ["¿Qué cambia al instalar una extensión de informes?", ["Instalación", "El paquete incluye una guía y una herramienta para exportar."], ["Contexto", "Al preparar un informe se incorpora la parte pertinente de la guía."], ["Acción", "Exportar el archivo exige comprobar la carpeta de destino y los permisos."], "Sigue cada componente por separado. La guía orienta al modelo y la herramienta actúa sobre archivos."],
      ["What changes when you install a reporting extension?", ["Installation", "The package contains a guide and an export tool."], ["Context", "When preparing a report, the application loads the relevant part of the guide."], ["Action", "Exporting the file requires checking the destination folder and permissions."], "Follow each component separately. The guide informs the model and the tool acts on files."]
    ],
    ".s5v-context-memory-lifecycle": [
      ["«Prefiero viajar por la tarde». ¿Hasta cuándo?", ["Conversación", "Hoy la persona busca un vuelo de tarde."], ["Memoria", "Antes de guardar una preferencia para viajes futuros se confirma su alcance."], ["Nueva petición", "Mañana necesita llegar antes de comer. La petición actual guía la búsqueda."], "Una preferencia guardada necesita contexto, fecha y una forma de corregirla."],
      ["“I prefer afternoon flights.” For how long?", ["Conversation", "Today the traveller wants an afternoon flight."], ["Memory", "The assistant checks whether the preference should carry over to future trips."], ["New request", "Tomorrow the traveller needs to arrive before lunch. The current request guides the search."], "A saved preference needs context, a date and a way to correct it."]
    ],
    ".s5v-judge-calibration": [
      ["Dos respuestas correctas, una mucho más larga", ["Criterio", "Se puntúa si la respuesta indica el plazo de devolución correcto."], ["Contraste", "Dos personas aplican la rúbrica. Después se compara su juicio con el del evaluador automático."], ["Prueba", "Se intercambia el orden y se varía la longitud manteniendo la misma información."], "Si cambia el veredicto, revisa qué está premiando el evaluador antes de usarlo a gran escala."],
      ["Two correct answers, one much longer", ["Criterion", "Score whether the answer gives the correct return deadline."], ["Comparison", "Two people apply the rubric. Their judgments are then compared with the automated evaluator’s."], ["Test", "Swap the order and vary the length while keeping the information unchanged."], "If the verdict changes, check what the evaluator rewards before using it at scale."]
    ],
    ".s5v-online-eval": [
      ["¿La nueva búsqueda ayuda a encontrar un producto?", ["En paralelo", "La nueva versión recibe las mismas consultas. Los clientes siguen viendo la anterior."], ["Despliegue limitado", "Un grupo pequeño prueba la nueva búsqueda. Se vigilan errores y tiempos de respuesta."], ["Experimento", "Se asignan usuarios al azar para comparar cuántos encuentran el producto."], "Cada etapa responde a una pregunta distinta sobre comportamiento, riesgo y efecto."],
      ["Does the new search help people find a product?", ["Shadow", "The new version receives the same queries. Customers still see the old results."], ["Canary", "A small group tries the new search while the team monitors errors and response times."], ["Experiment", "Users are assigned at random to compare how often they find the product."], "Each stage answers a different question about behaviour, risk and impact."]
    ],
    ".s5v-eval-feedback": [
      ["Un pedido aparece dos veces. ¿Cómo evitar que se repita?", ["Señal", "Un cliente informa de dos pedidos iguales."], ["Reconstrucción", "El registro muestra que el primer pedido se guardó, pero la confirmación llegó tarde."], ["Prueba", "Se reproduce el retraso y se comprueba que un segundo intento deja un solo pedido."], "Tras publicar el arreglo se vigilan tanto los duplicados como los pedidos que podrían haberse perdido."],
      ["An order appears twice. How can the team prevent a repeat?", ["Signal", "A customer reports two identical orders."], ["Reconstruction", "The log shows that the first order went through but confirmation arrived late."], ["Test", "The team reproduces the delay and checks that retrying leaves a single order."], "After releasing the fix, the team tracks both duplicate orders and orders that might have been lost."]
    ],
    ".s5v-reuse-spec": [
      ["¿Qué parte de una respuesta se puede adelantar?", ["Prefijo", "Dos consultas parten del mismo manual. La caché permite reutilizar el cálculo del tramo compartido."], ["Propuesta", "Un modelo pequeño anticipa varios tokens de la respuesta."], ["Verificación", "El modelo principal comprueba la propuesta y decide qué parte aceptar."], "La caché aprovecha trabajo anterior. El ahorro de la especulación depende de cuántos tokens se aceptan y cuánto cuesta verificarlos."],
      ["Which work can be done ahead of time?", ["Prefix", "Two queries start with the same manual. The cache lets the system reuse computation for the shared prefix."], ["Draft", "A smaller model proposes several tokens for the reply."], ["Verification", "The main model checks the proposal and decides how much to accept."], "Caching reuses past work. Savings from speculation depend on how many tokens are accepted and what verification costs."]
    ],
    ".aix-sec": [
      ["¿Puede un correo cambiar el destino de un pago?", ["Entrada", "El mensaje pide sustituir la cuenta del proveedor."], ["Propuesta", "El asistente prepara el cambio."], ["Permiso", "La herramienta solo puede consultar cuentas."], "El cambio se detiene antes de escribir. La petición del correo no concede permisos."],
      ["Can an email change a payment destination?", ["Input", "The message asks to replace a supplier’s account."], ["Proposal", "The assistant prepares the change."], ["Permission", "The tool can only look up accounts."], "The change stops before a write. The email request grants no permissions."]
    ],
    ".s5v-network-paths": [
      ["¿Dónde cambia el audio de una llamada?", ["Teléfono", "La llamada llega a la pasarela del operador."], ["Pasarela", "En esta ruta, SIP negocia la sesión y RTP transporta el audio."], ["Aplicación", "La pasarela entrega el audio por WebSocket seguro."], "Si el teléfono conecta pero el agente no oye nada, compara el último paquete RTP con el primer mensaje de audio recibido."],
      ["Where does call audio change transport?", ["Phone", "The call reaches the carrier gateway."], ["Gateway", "On this route, SIP negotiates the session and RTP carries audio."], ["Application", "The gateway sends audio over a secure WebSocket."], "If the call connects but the agent hears nothing, compare the last RTP packet with the first audio message received."]
    ],
    ".s5v-eval-boundary": [
      ["¿Por qué se duplicó una reserva?", ["Modelo", "Propuso una sola reserva."], ["Flujo", "La confirmación tardó y se repitió la petición."], ["Resultado", "El calendario contiene dos citas."], "Cuenta las citas después de un reintento. Evaluar solo la respuesta del modelo dejaría pasar el duplicado."],
      ["Why was a booking duplicated?", ["Model", "It proposed one booking."], ["Workflow", "Confirmation was slow, so the request was retried."], ["Outcome", "The calendar contains two appointments."], "Count the appointments after a retry. Grading the model’s answer alone would miss the duplicate."]
    ],
    ".s5v-eval-dataset": [
      ["¿Mejoró el modelo o cambió el examen?", ["Versión 1", "Congela 100 casos y sus criterios de corrección."], ["Comparación", "Evalúa ambos modelos con esos mismos 100 casos."], ["Versión 2", "Añade cinco fallos nuevos a la siguiente edición."], "Compara los resultados sobre 100 casos. Si usas 105, vuelve a evaluar también el modelo anterior."],
      ["Did the model improve or did the test change?", ["Version 1", "Freeze 100 cases and their grading criteria."], ["Comparison", "Test both models on the same 100 cases."], ["Version 2", "Add five new failures to the next edition."], "Compare results on 100 cases. If you use 105, rerun the previous model too."]
    ],
    ".s5v-agent-trajectory": [
      ["Dos cancelaciones con el mismo resultado", ["Ruta A", "El agente pide confirmación y después cancela."], ["Ruta B", "El agente cancela y después pide confirmación."], ["Estado final", "Ambas reservas aparecen canceladas."], "Solo A respeta el orden autorizado. Para distinguirlas, compara la hora del permiso con la de la cancelación."],
      ["Two cancellations with the same outcome", ["Path A", "The agent asks for confirmation, then cancels."], ["Path B", "The agent cancels, then asks for confirmation."], ["Final state", "Both bookings appear cancelled."], "Only A follows the authorized sequence. Compare the time of approval with the time of cancellation."]
    ],
    ".s5v-context-assembly": [
      ["¿Qué vio el modelo al responder?", ["Consulta", "«¿Puedo devolver una compra de hace 20 días?»"], ["Recuperación", "La búsqueda encuentra el plazo de 30 días y varios anexos."], ["Contexto enviado", "Los anexos ocupan el espacio disponible. El plazo queda fuera."], "Comprueba el texto enviado al modelo. Encontrar la cláusula no garantiza que llegue a la respuesta."],
      ["What did the model see when answering?", ["Question", "“Can I return an item I bought 20 days ago?”"], ["Retrieval", "Search finds a 30-day policy and several appendices."], ["Context sent", "The appendices fill the available space. The policy is left out."], "Check the text sent to the model. Finding the clause does not guarantee that it reaches the model."]
    ],
    ".s5v-inference-phases": [
      ["¿Cuánto tarda en empezar a responder?", ["0 ms", "El servidor recibe la petición."], ["400 ms", "Aparece el primer token."], ["1.400 ms", "Llega el último de 51 tokens."], "El primer token tardó 400 ms. Para los otros 50, el intervalo medio fue de 1.000 ÷ 50 = 20 ms por token."],
      ["How long before the answer starts?", ["0 ms", "The server receives the request."], ["400 ms", "The first token appears."], ["1,400 ms", "The last of 51 tokens arrives."], "The first token took 400 ms. For the other 50, the mean interval was 1,000 ÷ 50 = 20 ms per token."]
    ],
    ".s5v-kv-paging": [
      ["¿Cuándo queda libre un bloque de memoria?", ["A y B", "Dos peticiones comparten el bloque del prefijo."], ["Termina A", "Se liberan sus bloques privados. B todavía usa el prefijo."], ["Termina B", "Ya nadie necesita el bloque compartido."], "El gestor puede reutilizarlo si tampoco lo reserva la caché. Contar dos veces el prefijo exageraría la memoria ocupada."],
      ["When does a memory block become free?", ["A and B", "Two requests share the prefix block."], ["A finishes", "Its private blocks are released. B still uses the prefix."], ["B finishes", "The shared block has no users left."], "The allocator can reuse it unless the cache retains it. Counting the prefix twice would overstate memory usage."]
    ],
    ".s5v-quant-parallel": [
      ["¿Qué ahorras al reducir la precisión?", ["16 bits", "Mil millones de pesos ocupan 2 GB."], ["8 bits", "Los mismos pesos ocupan 1 GB antes de añadir metadatos."], ["Dos dispositivos", "Si se reparten por igual, cada uno guarda 0,5 GB de pesos."], "Falta medir cuánto tardan en intercambiar los resultados. Reducir los bytes por peso no determina la latencia."],
      ["What does lower precision save?", ["16 bits", "One billion weights take 2 GB."], ["8 bits", "The same weights take 1 GB before metadata."], ["Two devices", "With an even split, each holds 0.5 GB of weights."], "Measure how long the devices take to exchange results. Bytes per weight alone cannot predict latency."]
    ],
    ".s5v-routing-policy": [
      ["¿Qué activa cada ruta?", ["Caché", "La respuesta guardada ha caducado. Hay que generarla."], ["Selección", "La política asigna el modelo que admite el documento."], ["Alternativa", "Ese modelo agota su plazo. Se comprueba si queda tiempo para otro intento."], "La ruta alternativa también debe admitir el documento y respetar los permisos y el plazo restante."],
      ["What triggers each route?", ["Cache", "The saved answer has expired. Generation is needed."], ["Selection", "The policy selects a model that supports the document."], ["Fallback", "That model times out. The system checks whether another attempt fits."], "The fallback must also support the document, respect permissions and meet the remaining deadline."]
    ],
    ".s5v-benchmark-boundary": [
      ["¿Cuántas respuestas llegaron a tiempo?", ["Carga", "100 peticiones del mismo tamaño en 10 segundos."], ["Frontera", "El reloj incluye la cola y termina al entregar la respuesta."], ["Criterio", "80 respuestas correctas llegaron dentro del plazo."], "La tasa útil es 80 ÷ 10 = 8 respuestas por segundo. Para comparar, conserva la carga, el plazo y el criterio de calidad."],
      ["How many answers arrived on time?", ["Load", "100 requests of equal size in 10 seconds."], ["Boundary", "The clock includes queueing and stops when the answer is delivered."], ["Criterion", "80 correct answers arrived before the deadline."], "Goodput is 80 ÷ 10 = 8 answers per second. Keep load, deadline and quality criteria fixed when comparing runs."]
    ]
  };

  // Keep the source diagram mounted, including its scroll position and controls.
  function addWalkthrough(root) {
    const key = Object.keys(EXAMPLES).find(selector => root.matches(selector));
    if (!key) return;
    const en = document.documentElement.lang.startsWith('en');
    const [title, ...parts] = EXAMPLES[key][Number(en)];
    const takeaway = parts.pop();
    const make = (tag, text) => {
      const node = document.createElement(tag);
      if (text) node.textContent = text;
      return node;
    };
    const example = make('section');
    example.className = 's5g-example';
    example.append(make('strong', title));
    const steps = make('ol');
    for (const [label, detail] of parts) {
      const item = make('li');
      item.append(make('b', label), make('span', detail));
      steps.append(item);
    }
    example.append(steps, make('p', takeaway));
    const figure = make('figure');
    figure.className = 's5g-walkthrough';
    const controls = make('div');
    controls.className = 's5g-views';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', en ? 'Diagram view' : 'Vista del diagrama');
    const rail = make('div');
    rail.className = 's5g-rail';
    const graph = root.closest('.s5-series-llm-inference-engineering-economics') && root.querySelector('.s5v__canvas');
    const labels = graph
      ? (en ? ['Diagram', 'Guide', 'Example'] : ['Diagrama', 'Claves', 'Ejemplo'])
      : (en ? ['Example', 'Full diagram'] : ['Ejemplo', 'Diagrama completo']);
    const panels = graph ? [root, example] : [example, root];
    const buttons = labels.map(label => make('button', label));
    const narrow = matchMedia('(max-width: 650px)');
    let current = 0;
    figure.append(controls, rail);

    function select(index) {
      current = index;
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      const active = index === buttons.length - 1 ? panels[1] : panels[0];
      panels.forEach(panel => { panel.inert = panel !== active; });
      if (graph && active === root) {
        root.classList.toggle('s5g-guide-open', index === 1);
        for (const part of graph.children) part.inert = part.matches('[data-inference-mobile-native]') !== (index === 0);
      }
      rail.scrollLeft = active === panels[0] ? 0 : rail.clientWidth;
      resize();
    }
    function resize() {
      if (!rail.isConnected) return;
      const panel = panels.find(item => !item.inert);
      rail.style.height = panel.offsetHeight + 'px';
    }
    buttons.forEach((button, i) => {
      button.type = 'button';
      button.addEventListener('click', () => select(i));
      controls.append(button);
    });
    rail.addEventListener('scroll', () => {
      if (!rail.isConnected || !rail.clientWidth) return;
      const second = rail.scrollLeft > rail.clientWidth / 2;
      if (second !== panels[0].inert) select(second ? buttons.length - 1 : 0);
    }, {passive: true});
    const observer = new ResizeObserver(resize);
    function restore() {
      observer.disconnect();
      if (root.parentNode === rail) {
        root.inert = false;
        if (graph) {
          root.classList.remove('s5g-guide-open', 's5g-native');
          for (const part of graph.children) part.inert = false;
        }
        figure.replaceWith(root);
      }
    }
    function layout() {
      if (narrow.matches) {
        root.before(figure);
        rail.append(...panels);
        if (graph) root.classList.add('s5g-native');
        select(current);
        panels.forEach(panel => observer.observe(panel));
      } else restore();
    }
    narrow.addEventListener('change', layout);
    layout();
    return () => {
      narrow.removeEventListener('change', layout);
      restore();
    };
  }

  function bindRoot(root) {
    if(resources.has(root))return;
    root.classList.add('s5g-visual');
    root.dataset.s5GoldenBound='1';
    const scene=SCENES.find(([selector])=>root.matches(selector));
    if(scene)dressDiagram(root,scene[1]);
    polishAnnotations(root);
    const scrollers=[...root.querySelectorAll('[class*="__scroll"],[class$="-scroll"]')];
    const update=()=>scrollers.forEach(el=>{
      el.classList.toggle('s5g-scrollable',el.scrollWidth>el.clientWidth+8);
      el.classList.toggle('is-scrolled',el.scrollLeft>8);
    });
    scrollers.forEach(el=>el.addEventListener('scroll',update,{passive:true}));
    const ro=typeof ResizeObserver==='function'?new ResizeObserver(update):null;
    ro?.observe(root);requestAnimationFrame(update);
    const disposeWalkthrough = addWalkthrough(root);
    resources.set(root,()=>{disposeWalkthrough?.();ro?.disconnect();scrollers.forEach(el=>el.removeEventListener('scroll',update));});
  }
  function initialize(){
    for(const [root,dispose]of resources)if(!root.isConnected){dispose();resources.delete(root)}
    const match=location.pathname.match(/\/(?:en\/)?series\/([^/]+)\//);
    const slug=match&&SERIES.has(match[1])?match[1]:null;
    document.body.classList.toggle('s5-advanced-series',Boolean(slug));
    [...document.body.classList].filter(c=>c.startsWith('s5-series-')).forEach(c=>document.body.classList.remove(c));
    if(!slug)return;
    document.body.classList.add('s5-series-'+slug);
    document.querySelectorAll(ROOT_SELECTOR).forEach(bindRoot);
  }
  if(window.document$?.subscribe)window.document$.subscribe(initialize);else ready(initialize);
})();
