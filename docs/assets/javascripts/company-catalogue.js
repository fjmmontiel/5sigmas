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
})();
