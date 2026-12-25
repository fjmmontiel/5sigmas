(() => {
  const catalogue = document.querySelector(".company-catalogue");
  if (!catalogue) return;

  const filters = catalogue.querySelector(".company-filters");
  const search = filters.querySelector('input[type="search"]');
  const marketFilter = filters.querySelector('select[name="market"]');
  const sectorFilter = filters.querySelector('select[name="sector"]');
  const clear = filters.querySelector("button");
  const status = filters.querySelector('[role="status"]');
  const locale = document.documentElement.lang;
  // Fold variants such as ß/ẞ and final sigma into the same search key.
  const normalize = (value) => value.toLocaleLowerCase(locale).toLocaleUpperCase(locale).normalize("NFD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1").normalize("NFC");
  // MkDocs appends a permalink to each directory heading.
  const labelOf = (section, heading) => section.querySelector(heading).firstChild.textContent.trim();
  const sectors = new Map();
  const markets = Array.from(catalogue.querySelectorAll(".company-market"), (market) => ({
    element: market,
    groups: Array.from(market.querySelectorAll("[data-sector]"), (group) => {
      const key = group.dataset.sector;
      sectors.set(key, labelOf(group, "h4"));
      return {
        element: group,
        key,
        entries: Array.from(group.querySelectorAll("li"), (entry) => ({
          element: entry,
          text: normalize(entry.textContent),
        })),
      };
    }),
  }));

  for (const { element } of markets) {
    marketFilter.add(new Option(labelOf(element, "h3"), element.id));
  }
  const collator = new Intl.Collator(locale);
  for (const [key, label] of [...sectors].sort((a, b) => collator.compare(a[1], b[1]))) {
    sectorFilter.add(new Option(label, key));
  }
  marketFilter.closest("label").hidden = markets.length < 2;
  sectorFilter.closest("label").hidden = sectors.size < 2;

  function update() {
    const terms = normalize(search.value).match(/[\p{L}\p{N}\p{M}]+/gu) || [];
    let count = 0;
    for (const market of markets) {
      const matchesMarket = !marketFilter.value || market.element.id === marketFilter.value;
      let marketCount = 0;
      for (const group of market.groups) {
        const matchesSector = !sectorFilter.value || group.key === sectorFilter.value;
        let groupCount = 0;
        for (const entry of group.entries) {
          const visible = matchesMarket && matchesSector && terms.every((term) => entry.text.includes(term));
          entry.element.hidden = !visible;
          if (visible) groupCount += 1;
        }
        group.element.hidden = groupCount === 0;
        marketCount += groupCount;
      }
      market.element.hidden = marketCount === 0;
      count += marketCount;
    }
    const resultLabel = count === 1 ? status.dataset.one : status.dataset.many;
    const message = count === 0 ? status.dataset.empty : resultLabel;
    status.textContent = message.replace("{count}", String(count));
    clear.hidden = !search.value && !marketFilter.value && !sectorFilter.value;
  }

  function reset(market = "") {
    search.value = "";
    marketFilter.value = market;
    sectorFilter.value = "";
    update();
  }

  for (const link of catalogue.querySelectorAll(".company-markets a")) {
    link.addEventListener("click", () => {
      const market = document.getElementById(link.hash.slice(1));
      if (market?.hidden) reset(market.id);
    });
  }

  search.addEventListener("input", update);
  marketFilter.addEventListener("change", update);
  sectorFilter.addEventListener("change", update);
  clear.addEventListener("click", () => {
    search.focus();
    reset();
  });
  filters.hidden = false;
  update();
  const study = catalogue.querySelector(".ai-study");
  if (study) {
    const menu = study.querySelector(".impact-modes");
    function selectChapter(id) {
      for (const button of menu.children) {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        panel.hidden = panel.id !== id;
        button.setAttribute("aria-pressed", String(!panel.hidden));
      }
    }
    for (const button of menu.children) {
      button.addEventListener("click", () => {
        const id = button.getAttribute("aria-controls");
        selectChapter(id);
        history.replaceState(history.state, "", "#" + id);
      });
    }
    menu.hidden = false;
    function readChapter() {
      const anchor = document.getElementById(location.hash.slice(1));
      const chapter = anchor?.closest(".study-page");
      if (chapter && study.contains(chapter)) {
        selectChapter(chapter.id);
        (chapter === anchor ? study : anchor).scrollIntoView({ block: "start" });
      } else if (location.hash === "#impact-charts") {
        selectChapter("study-results");
      }
    }
    selectChapter("study-results");
    readChapter();
    window.addEventListener("hashchange", readChapter);
  }

  // Join to the directory so links, translated sectors and shared market entries stay in sync.
  const atlas = catalogue.querySelector("#ai-impact-index");
  if (!atlas) return;
  const en = atlas.dataset.language === "en";
  const labels = {
    ibex: "IBEX 35", europa: en ? "Europe" : "Europa", sp500: "S&P 500",
    apac: "APAC", asia: "Asia", latam: "LATAM",
  };
  const entries = new Map();
  for (const market of markets) {
    const id = market.element.id.replace(/^mercado-/, "").replace(/^.*ibex.*$/, "ibex");
    for (const group of market.groups) {
      for (const { element } of group.entries) {
        const link = element.querySelector("a");
        const slug = new URL(link.href).pathname.split("/analisis-de-empresas/").pop().replace(/\/$/, "");
        if (!entries.has(slug)) {
          entries.set(slug, { name: link.querySelector("strong").textContent, href: link.href,
            sector: group.key, markets: [] });
        }
        entries.get(slug).markets.push(id);
      }
    }
  }

  function showIndex(records) {
    const get = selector => atlas.querySelector(selector);
    const market = get("[data-market]");
    const industry = get("[data-industry]");
    const use = get("[data-use]");
    const query = get("input");
    const world = get("[data-world]");
    const map = get(".impact-world");
    const lead = get(".impact-lead");
    const rows = get(".impact-rows");
    const prev = get("[data-prev]");
    const next = get("[data-next]");
    const pageSize = 10;
    const descriptions = en ? [
      ["Plan", "Described capability", "Activity, estimate or indirect measure", "Operational outcome or association", "Measured change in the task"],
      ["No comparison reported", "Reference not specified", "Reference identified", "Both values or detailed periods"],
      ["No documented deployment", "Limited test", "Live operation"],
      ["Limited measurement detail", "Sample, coverage, period or quality check"],
    ] : [
      ["Plan", "Función descrita", "Actividad, estimación o indicador indirecto", "Resultado operativo o asociación", "Cambio medido en la tarea"],
      ["Sin comparación publicada", "Referencia sin precisar", "Referencia identificada", "Ambos valores o periodos detallados"],
      ["Sin uso acreditado", "Prueba limitada", "Operación real"],
      ["Medición poco detallada", "Muestra, cobertura, periodo o control de calidad"],
    ];
    const criteria = en ? ["Outcome", "Comparison", "Use", "Measurement"] :
      ["Resultado", "Comparación", "Uso", "Medición"];
    let page = 0;

    function el(tag, text, cls) {
      const item = document.createElement(tag);
      if (text !== undefined) item.textContent = text;
      if (cls) item.className = cls;
      return item;
    }

    // One primary outcome per quantified case, including pilots. See methodology.
    const outcomes = {
      time: [
        "latam/banco-do-brasil", "15_telefonica", "sp500/cisco",
        "europa/deutsche-telekom", "europa/asml", "apac/recruit-holdings",
        "apac/china-construction-bank", "sp500/palo-alto-networks", "03_santander",
        "sp500/thermo-fisher", "europa/zurich", "26_acciona-energia",
        "21_acciona", "sp500/merck", "europa/nestle",
        "sp500/procter-gamble", "sp500/rtx", "apac/mizuho",
        "latam/b3", "latam/suzano", "24_unicaja",
        "latam/grupo-mexico", "02_iberdrola", "europa/abb",
        "sp500/oracle", "apac/midea", "latam/inbursa",
      ],
      resources: [
        "latam/ambev", "27_grifols", "europa/ab-inbev",
        "europa/siemens", "sp500/ibm", "europa/unilever",
        "34_colonial",
      ],
      output: [
        "apac/pdd-holdings", "europa/accenture", "apac/mediatek",
        "sp500/micron", "apac/petrochina", "europa/rio-tinto",
        "apac/samsung-electronics", "latam/cerro-verde", "sp500/lam-research",
        "apac/sk-hynix", "sp500/wells-fargo", "apac/toyota",
        "latam/cemex",
      ],
      quality: [
        "europa/hsbc", "apac/alibaba", "apac/china-mobile",
        "europa/safran", "sp500/intel", "17_sabadell",
        "apac/china-merchants-bank", "22_puig", "apac/bank-of-communications",
        "apac/mitsubishi-corporation", "apac/postal-savings-bank-of-china", "07_arcelormittal",
      ],
      auto: [
        "sp500/jpmorgan", "europa/sap", "europa/schneider-electric",
        "europa/allianz", "apac/ping-an", "10_repsol",
        "apac/sinopec", "apac/bank-of-china", "apac/commonwealth-bank",
        "latam/credicorp", "sp500/palantir", "europa/ubs",
      ],
      sales: [
        "sp500/alphabet", "sp500/mastercard", "sp500/meta",
        "europa/unicredit",
      ],
    };
    const topic = new Map(Object.entries(outcomes).flatMap(([key, slugs]) =>
      slugs.map(slug => [slug, key])));
    const all = records.map(record => {
      const company = entries.get(record.slug);
      if (!company) throw new Error("Missing company " + record.slug);
      const points = record.score.reduce((sum, value) => sum + value, 0);
      return { ...company, score: record.score, claim: en ? record.en : record.es,
        source: record.source, points, topic: topic.get(record.slug) };
    }).sort((a, b) => b.score[2] - a.score[2] || Number(!!b.topic) - Number(!!a.topic)
      || collator.compare(a.name, b.name));

    for (const [id, label] of Object.entries(labels)) {
      market.add(new Option(label, id));
      const button = el("button", label);
      button.type = "button";
      button.dataset.region = id;
      button.addEventListener("click", () => {
        subset = null;
        market.value = id === market.value ? "" : id;
        query.value = "";
        updateIndex();
      });
      map.append(button);
    }
    for (const [id, label] of [...sectors].sort((a, b) => collator.compare(a[1], b[1]))) {
      if (all.some(item => item.sector === id)) industry.add(new Option(label, id));
    }

    function links(item) {
      const group = el("div", undefined, "impact-links");
      const report = el("a", en ? "Read analysis" : "Ver análisis");
      report.href = item.href;
      const source = el("a", (en ? "Source · " : "Fuente · ") + new URL(item.source).hostname.replace(/^www\./, "") + " ↗");
      source.href = item.source;
      source.target = "_blank";
      source.rel = "noopener";
      group.append(report, source);
      return group;
    }

    function row(item) {
      const box = el("details");
      const summary = el("summary");
      const name = el("strong", item.name);
      name.append(el("small", item.markets.map(key => labels[key]).join(" · ")));
      summary.append(name, el("span", sectors.get(item.sector)), el("b", descriptions[2][item.score[2]]));
      const body = el("div", undefined, "impact-detail");
      const scores = el("div", undefined, "impact-scores");
      item.score.forEach((v, i) => {
        const part = el("span", descriptions[i][v]);
        part.prepend(el("strong", criteria[i] + " " + v + "/" + (descriptions[i].length - 1)));
        scores.append(part);
      });
      const method = el("details");
      method.append(el("summary", (en ? "Documentation · " : "Documentación · ") + item.points + "/10"), scores);
      body.append(el("p", item.claim), links(item), method);
      box.append(summary, body);
      return box;
    }

    const measures = en ? [
      ["Operational results", "A result for a task in use or in a trial. Estimates of value and user counts are excluded."],
      ["Time per task", "Time spent, waiting time or how early a problem was identified.", "time"],
      ["Automation and uptake of suggestions", "Work completed automatically or recommendations people accepted.", "auto"],
      ["Quality and detection", "Accuracy, detection of problems or successful resolution.", "quality"],
      ["Output and capacity", "Volume produced, productivity or equipment availability.", "output"],
      ["Costs, energy and waste", "Expenses, energy consumed or materials discarded.", "resources"],
      ["Commercial response", "Clicks, conversions, projects completed or deals closed.", "sales"],
    ] : [
      ["Resultados operativos", "Resultado de una tarea en uso o en pruebas. Se excluyen estimaciones de valor y recuentos de usuarios."],
      ["Tiempo de una tarea", "Duración, espera o antelación con la que se identifica un problema.", "time"],
      ["Automatización y uso de sugerencias", "Trabajo automatizado o recomendaciones que aceptaron las personas.", "auto"],
      ["Calidad y detección", "Precisión, detección de problemas o resolución satisfactoria.", "quality"],
      ["Producción y capacidad", "Volumen producido, productividad o disponibilidad de equipos.", "output"],
      ["Costes, energía y residuos", "Gastos, energía consumida o materiales descartados.", "resources"],
      ["Respuesta comercial", "Clics, conversiones, proyectos completados o acuerdos cerrados.", "sales"],
    ];
    const meets = (item, index) => index === 0 ? !!item.topic : item.topic === measures[index][2];
    const percentage = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
    const fraction = (n, total) => n + (en ? " of " : " de ") + total;
    const cases = n => n + (en ? (n === 1 ? " case" : " cases") : (n === 1 ? " caso" : " casos"));
    let mode = "overview";
    let subset = null;

    const charts = el("section", undefined, "impact-charts");
    charts.id = "impact-sample";
    charts.setAttribute("aria-labelledby", "impact-chart-title");
    const toolbar = el("div", undefined, "impact-toolbar");
    const title = el("h3");
    title.id = "impact-chart-title";
    const modes = el("div", undefined, "impact-modes");
    const compare = el("label", en ? "Compare" : "Comparar", "impact-compare");
    const measure = el("select");
    measures.forEach(([text], index) => measure.add(new Option(text, index)));
    compare.append(measure);
    const intro = el("div", undefined, "impact-explain");
    const plot = el("div", undefined, "impact-plot");
    const example = el("div", undefined, "impact-example");
    const body = el("div", undefined, "impact-body");
    const note = el("div", undefined, "impact-note");
    const selectionLabel = el("b");
    const browse = el("a");
    browse.href = "#impact-ranking";
    const clearChart = el("button", en ? "Clear chart filter" : "Quitar filtro del gráfico");
    clearChart.type = "button";
    clearChart.addEventListener("click", () => {
      subset = null;
      updateIndex();
      modes.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
    });
    const views = [
      ["overview", en ? "Overview" : "Resumen"], ["markets", en ? "Markets" : "Mercados"],
      ["sectors", en ? "Sectors" : "Sectores"],
    ];
    for (const [key, text] of views) {
      const control = el("button", text);
      control.type = "button";
      control.dataset.view = key;
      control.addEventListener("click", () => {
        mode = key;
        subset = null;
        updateIndex();
      });
      modes.append(control);
    }
    toolbar.append(title, modes);
    body.append(plot, example);
    note.append(selectionLabel, clearChart, browse);
    charts.append(toolbar, compare, intro, body, note);
    get("#impact-ranking").before(charts);

    function showExample(heading, description, item) {
      example.replaceChildren(el("h4", heading), el("p", description));
      if (!item) return;
      const name = el("strong", (en ? "Example · " : "Ejemplo · ") + item.name);
      example.append(name, el("p", item.claim), links(item));
    }

    function bar(label, value, ratio, key, active, action, disabled = false) {
      const button = el("button", undefined, "impact-bar");
      button.type = "button";
      button.dataset.key = key;
      button.setAttribute("aria-pressed", String(active));
      button.disabled = disabled;
      const track = el("span", undefined, "impact-track");
      const fill = el("i");
      fill.style.width = ratio * 100 + "%";
      track.append(fill);
      button.append(el("span", label), el("b", value), track);
      button.addEventListener("click", () => {
        action();
        updateIndex();
        for (const row of plot.children) {
          if (row.dataset.key === String(key)) row.focus({ preventScroll: true });
        }
      });
      plot.append(button);
    }

    function overview(list) {
      title.textContent = en ? "What changed in these companies?" : "¿Qué cambió en estas empresas?";
      const count = list.filter(item => item.topic).length;
      intro.textContent = fraction(count, list.length) + (en
        ? " cases report an operational result. Each bar counts one kind of result as a share of the whole selection. Select a bar to see the cases."
        : " casos tienen un resultado operativo. Cada barra muestra un tipo de resultado sobre toda la selección. Elige una barra para ver los casos.");
      const focus = subset ?? measures.findIndex((_, i) => i > 0 && list.some(item => meets(item, i)));
      if (focus < 0) showExample(en ? "No operational results" : "Sin resultados operativos",
        en ? "The selection includes plans, features, activity or estimates." :
          "La selección incluye planes, funciones, actividad o estimaciones.", list[0]);
      measures.forEach(([label, explanation], index) => {
        if (!index) return;
        const group = list.filter(item => meets(item, index));
        const ratio = group.length / list.length;
        bar(label, fraction(group.length, list.length) + " · " + percentage.format(ratio), ratio,
          index, subset === index, () => { subset = subset === index ? null : index; }, !group.length);
        if (index === focus) {
          showExample(label, explanation, group[0]);
        }
      });
    }

    function comparison(list) {
      const byMarket = mode === "markets";
      const filter = byMarket ? market : industry;
      const index = Number(measure.value);
      title.textContent = byMarket ? (en ? "Markets" : "Mercados") : (en ? "Sectors" : "Sectores");
      const groups = Array.from(filter.options).slice(1).map(option => {
        const members = list.filter(item => byMarket
          ? item.markets.includes(option.value) : item.sector === option.value);
        const size = members.length;
        const count = members.filter(item => meets(item, index)).length;
        return { option, size, count, ratio: size ? count / size : 0 };
      }).filter(group => group.size).sort((a, b) => b.ratio - a.ratio || b.size - a.size);
      intro.textContent = (en ? "Cases with this result out of all cases in each group. Select a group to view its cases."
        : "Casos con ese resultado sobre el total de cada grupo. Elige un grupo para ver sus casos.")
        + (byMarket ? (en ? " Markets overlap." : " Una empresa puede estar en varios mercados.") : "");
      for (const { option, size, count, ratio } of groups) {
        const value = fraction(count, size) + " · " + percentage.format(ratio);
        const active = filter.value === option.value && subset === index;
        bar(option.text, value, ratio, option.value, active, () => {
          filter.value = active ? "" : option.value;
          subset = active ? null : index;
        });
      }
      const group = groups.find(g => g.option.value === filter.value) || groups[0];
      const result = measures[index][1];
      const summary = fraction(group.count, group.size);
      const hint = group.size < 10 ? (en
        ? " This is a small group. One case can change the figure substantially."
        : " Es un grupo pequeño. Un solo caso puede cambiar mucho la cifra.") : "";
      const sample = list.find(item => (byMarket ? item.markets.includes(group.option.value) :
        item.sector === group.option.value) && meets(item, index));
      showExample(group.option.text + " · " + summary, result + hint, sample);
    }

    function drawCharts(list, matches) {
      for (const button of modes.children) button.setAttribute("aria-pressed", String(button.dataset.view === mode));
      compare.hidden = mode !== "markets" && mode !== "sectors";
      plot.replaceChildren();
      if (mode === "overview") overview(list);
      else comparison(list);
      const parts = [market, industry, use].filter(control => control.value).map(control => control.selectedOptions[0].text);
      if (query.value.trim()) parts.push(query.value.trim());
      if (subset !== null) parts.push(measures[subset][0]);
      selectionLabel.textContent = parts.join(" · ") || (en ? "All cases" : "Todos los casos");
      clearChart.hidden = subset === null;
      browse.textContent = (en ? "View " : "Ver ") + cases(matches.length) + " ↓";
      browse.hidden = !matches.length;
    }

    function updateIndex(resetPage = true) {
      if (resetPage) page = 0;
      const sector = all.filter(item => !industry.value || industry.value === item.sector);
      const inMarket = item => !market.value || item.markets.includes(market.value);
      const scope = sector.filter(inMarket);
      const term = normalize(query.value.trim());
      const selected = item => normalize(item.name).includes(term) && (!use.value || item.score[2] === Number(use.value));
      const selection = scope.filter(selected);
      const matches = selection.filter(item => subset === null || meets(item, subset));
      if (resetPage) {
        // Compare peers within the other filters, even after selecting a single row.
        let list = selection;
        if (mode === "markets") list = sector.filter(selected);
        if (mode === "sectors") list = all.filter(item => inMarket(item) && selected(item));
        charts.hidden = !list.length;
        if (list.length) drawCharts(list, matches);
      }
      world.setAttribute("aria-pressed", String(!market.value));
      for (const pin of map.children) {
        const id = pin.dataset.region;
        const count = sector.filter(item => selected(item) && item.markets.includes(id)).length;
        pin.setAttribute("aria-pressed", String(id === market.value));
        pin.textContent = labels[id] + " · " + count;
      }
      get('[role="status"]').textContent = matches.length + (en ? " of " : " de ") + all.length +
        (en ? " companies" : " empresas");
      lead.replaceChildren();
      const first = matches[0];
      if (first) {
        const title = el("div", undefined, "impact-kicker");
        const area = [market.selectedOptions[0].text];
        if (industry.value) area.push(industry.selectedOptions[0].text);
        if (use.value) area.push(use.selectedOptions[0].text);
        title.append(el("span", area.join(" · ") + " · " + descriptions[2][first.score[2]]));
        lead.append(title, el("h3", first.name), el("p", first.claim), links(first));
      } else {
        lead.append(el("p", en ? "No matches. Change a filter or reset the selection." :
          "Sin resultados. Cambia un filtro o restablece la selección."));
      }
      rows.replaceChildren(...matches.slice(page * pageSize, (page + 1) * pageSize).map(row));
      get(".impact-pages").hidden = matches.length <= pageSize;
      get(".impact-pages span").textContent = (page + 1) + " / " + Math.ceil(matches.length / pageSize);
      prev.disabled = page === 0;
      next.disabled = (page + 1) * pageSize >= matches.length;
    }

    measure.addEventListener("change", () => {
      subset = null;
      updateIndex();
    });
    for (const input of [query, industry, market, use]) input.addEventListener("input", () => {
      subset = null;
      updateIndex();
    });
    world.addEventListener("click", () => {
      subset = null;
      market.value = query.value = "";
      updateIndex();
    });
    get("[data-reset]").addEventListener("click", () => {
      subset = null;
      use.value = industry.value = market.value = query.value = "";
      measure.value = "0";
      updateIndex();
    });
    for (const button of [prev, next]) {
      button.addEventListener("click", () => {
        page += button === next ? 1 : -1;
        updateIndex(false);
        get("#impact-ranking").scrollIntoView({ block: "start" });
        get(".impact-rows summary").focus({ preventScroll: true });
      });
    }
    for (const link of atlas.querySelectorAll('a[href="#impact-method"]')) {
      link.addEventListener("click", () => { get("#impact-method").open = true; });
    }
    updateIndex();
    atlas.hidden = false;
    // Open the same live cases that make up each global total.
    if (study) {
      study.querySelectorAll("#study-results .study-bar").forEach((original, i) => {
        const button = el("button", undefined, "study-bar");
        button.type = "button";
        button.append(...original.childNodes);
        button.addEventListener("click", () => {
          mode = "overview";
          industry.value = market.value = query.value = "";
          use.value = "2";
          subset = i + 1;
          updateIndex();
          charts.scrollIntoView({ block: "start" });
          browse.focus({ preventScroll: true });
        });
        original.replaceWith(button);
      });
    }
    if (location.hash === "#impact-charts") study?.scrollIntoView({ block: "start" });
  }

  fetch("/assets/data/ai-impact-index.json")
    .then(response => {
      if (!response.ok) throw new Error("AI Impact Index HTTP " + response.status);
      return response.json();
    })
    .then(showIndex)
    .catch(error => console.error("AI Impact Index", error));
})();
