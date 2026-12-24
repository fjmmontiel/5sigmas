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
      ["No applicable comparison", "Unspecified baseline", "Identified comparator", "Both values or detailed periods"],
      ["No documented deployment", "Limited test", "Live operation"],
      ["Limited measurement detail", "Sample, coverage, period or quality check"],
    ] : [
      ["Plan", "Función descrita", "Actividad, estimación o indicador indirecto", "Resultado operativo o asociación", "Cambio medido en la tarea"],
      ["Sin contraste aplicable", "Referencia sin precisar", "Referencia identificada", "Ambos valores o periodos detallados"],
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
      const source = el("a", en ? "Original source ↗" : "Fuente original ↗");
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

    // Every mark is one scored report. The directory also includes unscored reports.
    const charts = el("section", undefined, "impact-charts");
    charts.id = "impact-charts";
    const chartTitle = el("h3", en ? "Inside the index" : "El índice en detalle");
    chartTitle.id = "impact-chart-title";
    charts.setAttribute("aria-labelledby", chartTitle.id);
    const toolbar = el("div", undefined, "impact-toolbar");
    const modes = el("div", undefined, "impact-modes");
    const plot = el("div", undefined, "impact-plot");
    const note = el("div", undefined, "impact-note");
    const method = el("a", en ? "Method · 24 Dec 2026" : "Método · 24 dic 2026");
    method.href = "#impact-method";
    const browse = el("a");
    browse.href = "#impact-ranking";
    const caption = el("span");
    note.append(caption, method, browse);
    toolbar.append(chartTitle, modes);
    charts.append(toolbar, plot, note);
    get("#impact-ranking").before(charts);

    function chartButton(text, action) {
      const control = el("button", text);
      control.type = "button";
      control.addEventListener("click", action);
      return control;
    }

    // Use the same thresholds in the profile and in both comparison matrices.
    const measures = [
      [2, 2, en ? "Live operation" : "Uso en operación real", en ? "Live" : "Uso"],
      [3, 1, en ? "Measurement details" : "Medición detallada", en ? "Detail" : "Detalle"],
      [0, 3, en ? "Operational or task outcome" : "Resultado operativo o en la tarea", en ? "Result" : "Resultado"],
      [1, 2, en ? "Identified comparator" : "Referencia identificada", en ? "Baseline" : "Referencia"],
    ];
    const meets = (item, index) => item.score[measures[index][0]] >= measures[index][1];
    const counts = list => measures.map((_, i) => list.filter(item => meets(item, i)).length);
    const percent = new Intl.NumberFormat(locale, { style: "percent" });
    const decimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const fraction = (n, total) => n + (en ? " of " : " de ") + total;
    const cases = n => n + (en ? (n === 1 ? " case" : " cases") : (n === 1 ? " caso" : " casos"));
    let mode = "scores";
    let subset = null;
    const views = [
      ["scores", en ? "Scores" : "Notas"], ["markets", en ? "Markets" : "Mercados"],
      ["sectors", en ? "Sectors" : "Sectores"], ["flows", en ? "Overlap" : "Cruces"],
    ];
    views.forEach(([key, text]) => {
      modes.append(chartButton(text, () => {
        mode = key;
        subset = null;
        updateIndex();
      }));
    });

    function distribution(list, matches) {
      const bins = Array(11).fill(0);
      for (const item of list) bins[item.points]++;
      const peak = Math.max(...bins);
      const common = bins.indexOf(peak);
      const histogram = el("div", undefined, "impact-histogram");
      const singlePeak = bins.lastIndexOf(peak) === common && peak > 1;
      const title = singlePeak
        ? (en ? "Most common score · " : "Nota más frecuente · ") + common + "/10"
        : (en ? "Cases by score" : "Casos por puntuación");
      histogram.append(el("h4", title), el("span", en
        ? "One dot per company. Select a score to filter the ranking."
        : "Cada punto es una empresa. Elige una nota para filtrar la clasificación."));
      const bars = el("div", undefined, "impact-bins");
      bins.forEach((count, value) => {
        const bar = chartButton(undefined, () => {
          subset = subset === value ? null : value;
          updateIndex();
          plot.querySelectorAll(".impact-bins button")[value].focus({ preventScroll: true });
        });
        bar.disabled = !count;
        bar.setAttribute("aria-label", value + "/10 · " + cases(count));
        bar.setAttribute("aria-pressed", String(subset === value));
        const dots = el("span", undefined, "impact-dots");
        dots.setAttribute("aria-hidden", "true");
        for (let i = 0; i < count; i++) dots.append(el("i"));
        bar.append(el("b", count), dots, el("strong", value));
        bars.append(bar);
      });
      histogram.append(bars);
      const profile = el("div", undefined, "impact-profile");
      profile.append(el("h4", en ? "What do the sources document?" : "¿Qué documentan las fuentes?"),
        el("span", cases(matches.length) + (subset === null ? "" : " · " + subset + "/10")));
      counts(matches).forEach((count, index) => {
        const line = el("div", undefined, "impact-meter");
        const ratio = count / matches.length;
        const fill = el("i");
        fill.style.width = ratio * 100 + "%";
        const track = el("div");
        track.append(fill);
        line.append(el("span", measures[index][2]), el("b", count + " · " + percent.format(ratio)), track);
        profile.append(line);
      });
      plot.append(histogram, profile);
      caption.textContent = subset === null
        ? (en ? "Published evidence for one case per company, not a measure of ROI."
          : "La nota mide la evidencia publicada sobre un caso por empresa. No estima la rentabilidad.")
        : (en ? "Select the same score again to show all scores."
          : "Vuelve a elegir la misma nota para verlas todas.");
    }

    function comparison(list) {
      const byMarket = mode === "markets";
      const filter = byMarket ? market : industry;
      const matrix = el("div", undefined, "impact-matrix");
      const header = el("div", undefined, "impact-band");
      header.append(el("b", en ? "Group · cases" : "Grupo · casos"));
      for (const metric of measures) header.append(el("b", metric[3]));
      header.append(el("b", en ? "Mean /10" : "Media /10"));
      matrix.append(header);
      const groups = Array.from(filter.options).slice(1).map(option => {
        const members = list.filter(item => byMarket
          ? item.markets.includes(option.value) : item.sector === option.value);
        const total = members.reduce((sum, item) => sum + item.points, 0);
        return { option, members, average: members.length ? total / members.length : 0 };
      }).filter(group => group.members.length).sort((a, b) => b.average - a.average);
      for (const { option, members, average } of groups) {
        const size = members.length;
        const band = chartButton(undefined, () => {
          filter.value = filter.value === option.value ? "" : option.value;
          updateIndex();
          plot.querySelectorAll(".impact-band[data-group]").forEach(row => {
            if (row.dataset.group === option.value) row.focus({ preventScroll: true });
          });
        });
        band.className = "impact-band";
        band.dataset.group = option.value;
        band.setAttribute("aria-pressed", String(filter.value === option.value));
        const name = el("span", option.text);
        name.append(el("small", size));
        band.append(name);
        const summary = [option.text, cases(size)];
        counts(members).forEach((count, index) => {
          const ratio = count / size;
          const cell = el("span", percent.format(ratio));
          cell.style.setProperty("--share", ratio * 100 + "%");
          cell.toggleAttribute("data-dark", ratio >= .67);
          cell.title = measures[index][2] + " · " + fraction(count, size);
          summary.push(cell.title);
          band.append(cell);
        });
        band.append(el("b", decimal.format(average)));
        summary.push(header.lastChild.textContent + " · " + decimal.format(average));
        band.setAttribute("aria-label", summary.join(", "));
        matrix.append(band);
      }
      plot.append(matrix);
      caption.textContent = (en
        ? "Share of cases with live use, measurement details, an operational or task outcome, or an identified comparator. Select a row to filter the ranking."
        : "Porcentaje de casos con uso real, medición detallada, resultado operativo o en la tarea, o referencia de comparación. Elige una fila para filtrar la clasificación.")
        + (byMarket ? (en ? " Asia and APAC overlap." : " Asia y APAC comparten empresas.") : "");
    }

    // The ribbons show overlapping criteria, not stages in a deployment timeline.
    let target = 3;
    const pair = item => (meets(item, 0) ? 0 : 2) + (meets(item, target) ? 0 : 1);
    function flows(list) {
      const sizes = [0, 0, 0, 0];
      for (const item of list) sizes[pair(item)]++;
      const live = sizes[0] + sizes[1];
      const documented = sizes[0] + sizes[2];
      const left = en ? ["Live use", "Other cases"] : ["Uso real", "Otros casos"];
      const right = (en ? [
        [], ["With detail", "No detail"], ["With outcome", "No outcome"], ["With baseline", "No baseline"],
      ] : [
        [], ["Con detalle", "Sin detalle"], ["Con resultado", "Sin resultado"], ["Con referencia", "Sin referencia"],
      ])[target];
      const diagram = el("div", undefined, "impact-flow");
      const metric = (en ? ["", "Measurement details", "Outcome", "Baseline"] :
        ["", "Medición detallada", "Resultado", "Referencia"])[target];
      const heading = el("h4", live ? (en
        ? metric + " in " + fraction(sizes[0], live) + (live === 1 ? " live case" : " live cases")
        : metric + " en " + fraction(sizes[0], live) + (live === 1 ? " caso de uso real" : " casos de uso real"))
        : (en ? "No documented live use" : "No consta uso real"));
      diagram.append(heading);
      function ends(index, a, b) {
        const line = el("div");
        line.append(el("span", left[index] + " · " + a), el("span", right[index] + " · " + b));
        return line;
      }
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 600 240");
      svg.setAttribute("preserveAspectRatio", "none");
      svg.setAttribute("aria-hidden", "true");
      const unit = 208 / list.length;
      const starts = [0, sizes[0] * unit, live * unit + 32, (live + sizes[2]) * unit + 32];
      const endsAt = [0, documented * unit + 32, sizes[0] * unit, (documented + sizes[1]) * unit + 32];
      const controls = el("div", undefined, "impact-pairs");
      const selector = el("select");
      selector.setAttribute("aria-label", en ? "Compare live use with" : "Comparar el uso real con");
      for (let i = 1; i < measures.length; i++) selector.add(new Option(measures[i][2], i));
      selector.value = String(target);
      selector.addEventListener("change", () => {
        target = Number(selector.value);
        subset = null;
        updateIndex();
        get(".impact-pairs select").focus({ preventScroll: true });
      });
      const label = el("label", en ? "Compare live use with" : "Comparar el uso real con");
      label.append(selector);
      controls.append(label);
      sizes.forEach((size, index) => {
        const a = starts[index], b = endsAt[index], h = size * unit;
        const path = document.createElementNS(svg.namespaceURI, "path");
        path.setAttribute("d", "M0 " + a + " C290 " + a + " 310 " + b + " 600 " + b +
          " v" + h + " C310 " + (b+h) + " 290 " + (a+h) + " 0 " + (a+h) + " Z");
        const name = left[Math.floor(index / 2)] + " · " + right[index % 2].toLowerCase();
        const control = chartButton(undefined, () => {
          subset = subset === index ? null : index;
          updateIndex();
          plot.querySelectorAll(".impact-pairs button")[index].focus({ preventScroll: true });
        });
        control.append(el("i"), el("span", name), el("b", size));
        control.disabled = !size;
        control.setAttribute("aria-pressed", String(subset === index));
        control.dataset.pair = path.dataset.pair = index;
        path.addEventListener("click", () => control.click());
        svg.append(path);
        controls.append(control);
      });
      function highlight(index) {
        for (const path of svg.children) {
          path.style.opacity = index === null || path.dataset.pair === String(index) ? "0.91" : "0.19";
        }
      }
      for (const node of [...svg.children, ...controls.querySelectorAll("button")]) {
        node.addEventListener("pointerenter", () => highlight(node.dataset.pair));
        node.addEventListener("pointerleave", () => highlight(subset));
      }
      highlight(subset);
      diagram.append(ends(0, live, documented), svg, ends(1, list.length - live, list.length - documented));
      plot.append(diagram, controls);
      caption.textContent = en
        ? "Width shows the number of cases. Select a ribbon to filter the ranking. A missing criterion means the source does not establish it."
        : "El grosor indica cuántos casos hay. Elige una franja para filtrar la clasificación. Si falta un criterio, la fuente no lo acredita.";
    }

    function drawCharts(list, matches) {
      [...modes.children].forEach((control, index) => control.setAttribute("aria-pressed", String(views[index][0] === mode)));
      plot.replaceChildren();
      if (mode === "flows") flows(list);
      else if (mode === "scores") distribution(list, matches);
      else comparison(list);
      browse.textContent = (en ? "View " : "Ver ") + cases(matches.length) + " ↓";
      browse.hidden = !matches.length;
    }

    function updateIndex(resetPage = true) {
      if (resetPage) page = 0;
      const sector = all.filter(item => !industry.value || industry.value === item.sector);
      const inMarket = item => !market.value || item.markets.includes(market.value);
      const scope = rank(sector.filter(inMarket));
      const term = normalize(query.value.trim());
      const named = item => normalize(item.name).includes(term);
      const selection = scope.filter(named);
      const matches = selection.filter(item => subset === null || (mode === "flows" ? pair(item) : item.points) === subset);
      if (resetPage) {
        // Compare peers within the other filters, even after selecting a single row.
        let list = selection;
        if (mode === "markets") list = sector.filter(named);
        if (mode === "sectors") list = all.filter(item => inMarket(item) && named(item));
        charts.hidden = !list.length;
        if (list.length) drawCharts(list, matches);
      }
      world.setAttribute("aria-pressed", String(!market.value));
      for (const pin of map.children) {
        const id = pin.dataset.region;
        const count = sector.filter(item => item.markets.includes(id)).length;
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
        title.append(el("span", "#" + first.position + " · " + area.join(" · ")),
          el("strong", first.points + "/10"));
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

    for (const input of [query, industry, market]) input.addEventListener("input", () => {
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
      industry.value = market.value = query.value = "";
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
