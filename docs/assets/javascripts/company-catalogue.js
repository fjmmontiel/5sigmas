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

    // Totals take precedence, then the four criteria in editorial order.
    function rank(list) {
      let position = 0;
      return list.map((item, index) => {
        if (!index || item.key !== list[index - 1].key) position = index + 1;
        return { ...item, position };
      });
    }
    const all = records.map(record => {
      const company = entries.get(record.slug);
      if (!company) throw new Error("Missing company " + record.slug);
      const points = record.score.reduce((sum, value) => sum + value, 0);
      return { ...company, score: record.score, claim: en ? record.en : record.es,
        source: record.source, points, key: points * 10000 + Number(record.score.join("")) };
    }).sort((a, b) => b.key - a.key || collator.compare(a.name, b.name));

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
      const value = el("b", item.points + "/10");
      value.style.setProperty("--score", item.points * 10 + "%");
      summary.append(el("span", "#" + item.position), name, el("span", sectors.get(item.sector)), value);
      const body = el("div", undefined, "impact-detail");
      const scores = el("div", undefined, "impact-scores");
      item.score.forEach((v, i) => {
        const part = el("span", descriptions[i][v]);
        part.prepend(el("strong", criteria[i] + " " + v + "/" + (descriptions[i].length - 1)));
        scores.append(part);
      });
      body.append(el("p", item.claim), scores, links(item));
      box.append(summary, body);
      return box;
    }

    // A company can meet several criteria. Each proportion uses the whole group.
    const measures = en ? [
      ["AI is used in daily work", "The source describes AI doing a real task, beyond a trial. It may not say whether performance improved.", 2, 2],
      ["An operational result is reported", "The source gives a result such as time taken or accuracy. Counting users alone does not qualify. Trials can qualify too.", 0, 3],
      ["The source provides measurement details", "The source gives a sample size, the period studied, the scope of the measurement or a quality check.", 3, 1],
      ["The source gives a comparison point", "The source identifies a reference, such as a previous process or a comparison group. A percentage alone is not enough.", 1, 2],
    ] : [
      ["La IA ya se usa en una tarea real", "La fuente describe una tarea real en la que ya se usa IA. Eso por sí solo no indica si la tarea mejoró.", 2, 2],
      ["Se publica el resultado de una tarea", "Se indica cuánto tardó una tarea, cuántos aciertos hubo u otro resultado. También cuentan las pruebas. Un recuento de usuarios por sí solo no basta.", 0, 3],
      ["Se dan detalles de la medición", "La fuente indica el tamaño de la muestra, el periodo observado, el alcance de la medición o un control de calidad.", 3, 1],
      ["Se identifica con qué se comparó", "La fuente explica qué se usó como referencia, por ejemplo el proceso anterior o un grupo de comparación. Un porcentaje aislado no basta.", 1, 2],
    ];
    const meets = (item, index) => {
      const [, , criterion, minimum] = measures[index];
      return item.score[criterion] >= minimum;
    };
    const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
    const percentage = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
    const fraction = (n, total) => n + (en ? " of " : " de ") + total;
    const cases = n => n + (en ? (n === 1 ? " case" : " cases") : (n === 1 ? " caso" : " casos"));
    let mode = "overview";
    let subset = null;

    const charts = el("section", undefined, "impact-charts");
    charts.id = "impact-charts";
    charts.setAttribute("aria-labelledby", "impact-chart-title");
    const toolbar = el("div", undefined, "impact-toolbar");
    const title = el("h3");
    title.id = "impact-chart-title";
    const modes = el("div", undefined, "impact-modes");
    const compare = el("label", en ? "Compare" : "Comparar", "impact-compare");
    const measure = el("select");
    measures.forEach(([text], index) => measure.add(new Option(text, index)));
    measure.add(new Option(en ? "Average evidence score out of 10" : "Nota media de la evidencia sobre 10", "average"));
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
      ["sectors", en ? "Sectors" : "Sectores"], ["scores", en ? "Scores" : "Notas"],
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
      title.textContent = en ? "What does the evidence show?" : "¿Qué dicen las fuentes?";
      intro.textContent = en
        ? "Each bar counts companies that meet one condition. A company can count in several rows. Select a bar to see an example."
        : "Cada barra cuenta las empresas que cumplen una condición. Una empresa puede contar en varias filas. Elige una barra para ver un ejemplo.";
      const focus = subset ?? measures.findIndex((_, i) => list.some(item => meets(item, i)));
      if (focus < 0) showExample(en ? "No evidence for these criteria" : "Sin datos para estos criterios",
        en ? "The sources describe a plan or feature. They do not establish use in daily work." :
          "Las fuentes describen un plan o una función. No confirman su uso en una tarea real.", list[0]);
      measures.forEach(([label, explanation], index) => {
        const group = list.filter(item => meets(item, index));
        const ratio = group.length / list.length;
        bar(label, fraction(group.length, list.length) + " · " + percentage.format(ratio), ratio,
          index, subset === index, () => { subset = subset === index ? null : index; }, !group.length);
        if (index === focus) {
          // These cases illustrate use, time saved, sample size and a before/after comparison.
          const names = ["AbbVie", "Mizuho", "Sinopec", "Telefónica"];
          const sample = group.find(item => item.name === names[index]);
          showExample(label, explanation, sample || group[0]);
        }
      });
    }

    function comparison(list) {
      const byMarket = mode === "markets";
      const filter = byMarket ? market : industry;
      const average = measure.value === "average";
      const index = Number(measure.value);
      title.textContent = byMarket ? (en ? "Markets" : "Mercados") : (en ? "Sectors" : "Sectores");
      const groups = Array.from(filter.options).slice(1).map(option => {
        const members = list.filter(item => byMarket
          ? item.markets.includes(option.value) : item.sector === option.value);
        const size = members.length;
        const count = average ? members.reduce((sum, item) => sum + item.points, 0)
          : members.filter(item => meets(item, index)).length;
        return { option, size, count, ratio: size ? count / size / (average ? 10 : 1) : 0 };
      }).filter(group => group.size).sort((a, b) => b.ratio - a.ratio || b.size - a.size);
      intro.textContent = (average
        ? (en ? "The bar shows the mean evidence score. The count shows how many companies were scored."
          : "La barra muestra la nota media de la evidencia. Al lado figura cuántos casos se puntuaron.")
        : (en ? "The first number shows how many cases meet the criterion. The second is the group total."
          : "La primera cifra indica cuántos casos cumplen el criterio. La segunda es el total del grupo."))
        + (byMarket ? (en ? " Markets overlap." : " Una empresa puede estar en varios mercados.") : "")
        + (en ? " Select a group to view its cases." : " Elige un grupo para ver sus casos.");
      for (const { option, size, count, ratio } of groups) {
        const value = average ? number.format(ratio * 10) + "/10 · " + cases(size)
          : fraction(count, size) + " · " + percentage.format(ratio);
        const active = filter.value === option.value && (average || subset === index);
        bar(option.text, value, ratio, option.value, active, () => {
          filter.value = active ? "" : option.value;
          subset = active || average ? null : index;
        });
      }
      const group = groups.find(g => g.option.value === filter.value) || groups[0];
      const result = average ? (en
        ? "Average evidence score for " + cases(group.size) + ". A high score means the case is well documented."
        : "Nota media de " + cases(group.size) + ". Una nota alta indica que el caso está bien documentado.")
        : measures[index][1];
      const summary = average ? number.format(group.ratio * 10) + "/10"
        : fraction(group.count, group.size);
      const hint = group.size < 10 ? (en
        ? " This is a small group. One case can change the figure substantially."
        : " Es un grupo pequeño. Un solo caso puede cambiar mucho la cifra.") : "";
      const sample = list.find(item => (byMarket ? item.markets.includes(group.option.value) :
        item.sector === group.option.value) && (average || meets(item, index)));
      showExample(group.option.text + " · " + summary, result + hint, sample);
    }

    function distribution(list) {
      const bins = Array(11).fill(0);
      for (const item of list) bins[item.points]++;
      title.textContent = en ? "How strong is the evidence?" : "¿Qué nota tiene la evidencia?";
      intro.textContent = en
        ? "Each bar counts companies with that score. Select one to see how the points add up."
        : "Cada barra cuenta cuántas empresas tienen esa nota. Elige una para ver cómo se suman los puntos.";
      for (let value = 10; value >= 0; value--) {
        const n = bins[value];
        bar(value + "/10", cases(n), n / list.length, value, subset === value,
          () => { subset = subset === value ? null : value; }, !n);
      }
      const score = subset ?? bins.indexOf(Math.max(...bins));
      const sample = list.find(item => item.points === score && item.score[0] === 1 && item.score[2] === 2) ||
        list.find(item => item.points === score);
      showExample(score + "/10 · " + cases(bins[score]), (en
        ? "How this example earned its score. " : "Así se calcula la nota del ejemplo. ") +
        criteria.map((name, i) => name + " " + sample.score[i] + "/" + (descriptions[i].length - 1)).join(" · "), sample);
    }

    function drawCharts(list, matches) {
      for (const button of modes.children) button.setAttribute("aria-pressed", String(button.dataset.view === mode));
      compare.hidden = mode !== "markets" && mode !== "sectors";
      plot.replaceChildren();
      plot.classList.toggle("impact-distribution", mode === "scores");
      if (mode === "overview") overview(list);
      else if (mode === "scores") distribution(list);
      else comparison(list);
      const parts = [market, industry, use].filter(control => control.value).map(control => control.selectedOptions[0].text);
      if (query.value.trim()) parts.push(query.value.trim());
      if (subset !== null) parts.push(mode === "scores" ? subset + "/10" : measures[subset][0]);
      selectionLabel.textContent = parts.join(" · ") || (en ? "All cases" : "Todos los casos");
      clearChart.hidden = subset === null;
      browse.textContent = (en ? "View " : "Ver ") + cases(matches.length) + " ↓";
      browse.hidden = !matches.length;
    }

    function updateIndex(resetPage = true) {
      if (resetPage) page = 0;
      const sector = all.filter(item => !industry.value || industry.value === item.sector);
      const inMarket = item => !market.value || item.markets.includes(market.value);
      const scope = rank(sector.filter(inMarket));
      const term = normalize(query.value.trim());
      const selected = item => normalize(item.name).includes(term) && (!use.value || item.score[2] === Number(use.value));
      const selection = scope.filter(selected);
      const matches = selection.filter(item => subset === null ||
        (mode === "scores" ? item.points === subset : meets(item, subset)));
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
        title.append(el("span", "#" + first.position + " · " + area.join(" · ")),
          el("strong", (en ? "Evidence " : "Evidencia ") + first.points + "/10"));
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
    if (location.hash === "#impact-charts") charts.scrollIntoView({ block: "start" });
  }

  fetch("/assets/data/ai-impact-index.json")
    .then(response => {
      if (!response.ok) throw new Error("AI Impact Index HTTP " + response.status);
      return response.json();
    })
    .then(showIndex)
    .catch(error => console.error("AI Impact Index", error));
})();
