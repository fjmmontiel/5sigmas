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

    function updateIndex(resetPage = true) {
      if (resetPage) page = 0;
      const sector = all.filter(item => !industry.value || industry.value === item.sector);
      const scope = rank(sector.filter(item => !market.value || item.markets.includes(market.value)));
      const term = normalize(query.value.trim());
      const matches = scope.filter(item => normalize(item.name).includes(term));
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

    for (const input of [query, industry, market]) input.addEventListener("input", () => updateIndex());
    world.addEventListener("click", () => {
      market.value = query.value = "";
      updateIndex();
    });
    get("[data-reset]").addEventListener("click", () => {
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
    get('a[href="#impact-method"]').addEventListener("click", () => { get("#impact-method").open = true; });
    updateIndex();
    atlas.hidden = false;
  }

  fetch("/assets/data/ai-impact-index.json")
    .then(response => {
      if (!response.ok) throw new Error("AI Impact Index HTTP " + response.status);
      return response.json();
    })
    .then(showIndex)
    .catch(error => console.error("AI Impact Index", error));
})();
