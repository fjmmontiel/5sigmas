// Each page has one worked example. Bar denominators stay fixed as the reader
// changes the assumption. Units and domains come from the example in the text.
(() => {
  const cases = {
    "inditex-vs-fast-retailing": x => [20000*x, 10000, 20000, "€"],
    "bbva-vs-santander": x => [12000, 2000*x, 12000, "h"],
    "ubs-vs-unicredit": x => [10000/60, 8000*x/60, 16000/60, "h"],
    "walmart-vs-inditex": x => [1600, 7*x, 1600, "€"],
    "broadcom-vs-nvidia": x => [120000/(900000*.90), 180000/(x*.95), .24, "€"],
    "ia-en-banca": x => [95, 120-x, 120, ""],
    "ia-en-retail": x => [10, x, 12, ""],
    "ia-en-energia": x => [6, 2*x, 6, "MWh"],
    "ia-en-fabricacion": x => [18, x, 200, ""],
    "ia-en-semiconductores": x => [12/1200, 12/x, .06, "€"],
    "ia-en-farmaceuticas": x => [40, x, 120, ""],
  };

  function bind(panel) {
    const key = panel.dataset.scenario;
    const input = panel.querySelector("input");
    const locale = document.documentElement.lang;
    const en = locale.startsWith("en");
    const number = (n, digits = 2) => n.toLocaleString(locale, {
      maximumFractionDigits: digits, useGrouping: true,
    });
    const format = (n, unit) => {
      if (unit === "€") return en ? "€" + number(n, 4) : number(n, 4) + " €";
      return (number(n) + " " + unit).trim();
    };
    const rows = panel.querySelectorAll(".dv-row");
    function render() {
      const x = input.valueAsNumber;
      const [a, b, max, unit] = cases[key](x);
      panel.querySelector("output").value = number(x);
      [a, b].forEach((value, i) => {
        rows[i].querySelector("b").textContent = format(value, unit);
        rows[i].querySelector("i").style.width = (value / max * 100) + "%";
      });
      let result;
      switch (key) {
        case "broadcom-vs-nvidia":
          result = (a < b ? "A" : "B") + " · " + format(Math.min(a,b), unit);
          break;
        case "ia-en-fabricacion":
          result = number(100*a/(a+b), 1) + "%";
          break;
        case "ia-en-semiconductores":
        case "ia-en-banca":
        case "ia-en-farmaceuticas":
          result = format(b-a, unit);
          break;
        default:
          result = format(a-b, unit);
      }
      panel.querySelector(".dv-result strong").textContent = result;
    }
    panel.querySelectorAll(".dv-scale span").forEach((label,i) => {
      label.textContent = number(Number(i ? input.max : input.min));
    });
    input.addEventListener("input", render);
    panel.querySelector("button").addEventListener("click", () => {
      input.value = input.defaultValue;
      render();
    });
    render();
    panel.querySelectorAll("[hidden]").forEach(el => { el.hidden = false; });
  }
  document.querySelectorAll(".s5-decisions [data-scenario]").forEach(bind);
})();
