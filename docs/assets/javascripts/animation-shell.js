(() => {
  "use strict";

  const state = {
    overlay: null,
    body: null,
    isOpen: false,
    activeShell: null,
    placeholder: null,
    _resizeObserver: null,
    _scaleRaf: null,
    _tabClickHandler: null,
  };

  // ---- Scale-to-fit logic ----
  // Wraps the animation root in a sized container and applies transform:scale
  // so the animation fills the viewport proportionally (aspect-ratio preserved).
  // Only scales UP (never shrinks). Safe-guard: scale <= 1.01 → skip.

  function applyScaleToFit(shell) {
    const viewport = shell && shell.querySelector(".anim-brand-shell__viewport");
    if (!viewport) return;
    const animRoot = viewport.firstElementChild;
    if (!animRoot || animRoot.classList.contains("anim-scale-wrapper")) return;

    // Clear previous rAF if still pending
    if (state._scaleRaf) { cancelAnimationFrame(state._scaleRaf); state._scaleRaf = null; }

    state._scaleRaf = requestAnimationFrame(() => {
      state._scaleRaf = null;

      // Measure natural dimensions (before any scaling wrapper)
      const natW = animRoot.offsetWidth;
      const natH = animRoot.offsetHeight;
      if (!natW || !natH) return;

      const vpStyle = getComputedStyle(viewport);
      const padW = (parseFloat(vpStyle.paddingLeft) || 0) + (parseFloat(vpStyle.paddingRight) || 0);
      const padH = (parseFloat(vpStyle.paddingTop) || 0) + (parseFloat(vpStyle.paddingBottom) || 0);
      const availW = viewport.clientWidth - padW;
      const availH = viewport.clientHeight - padH;
      if (!availW || !availH) return;

      const scale = Math.min(availW / natW, availH / natH);
      if (scale <= 1.01) return; // already fits — no scaling needed

      // Build wrapper sized to the available space so the viewport's layout is correct
      const wrapper = document.createElement("div");
      wrapper.className = "anim-scale-wrapper";
      wrapper.style.width = availW + "px";
      wrapper.style.height = availH + "px";

      viewport.insertBefore(wrapper, animRoot);
      wrapper.appendChild(animRoot);

      // Fix the animRoot width so flex centering doesn't re-stretch it
      animRoot.style.width = natW + "px";
      animRoot.style.flexShrink = "0";
      animRoot.style.transformOrigin = "center center";
      animRoot.style.transform = "scale(" + scale + ")";
    });
  }

  function clearScale(shell) {
    if (!shell) return;
    const viewport = shell.querySelector(".anim-brand-shell__viewport");
    if (!viewport) return;
    const wrapper = viewport.querySelector(".anim-scale-wrapper");
    if (!wrapper) return;

    const animRoot = wrapper.firstElementChild;
    if (animRoot) {
      animRoot.style.transform = "";
      animRoot.style.transformOrigin = "";
      animRoot.style.width = "";
      animRoot.style.flexShrink = "";
      viewport.insertBefore(animRoot, wrapper);
    }
    wrapper.remove();
  }

  function scheduleResize() {
    if (!state.isOpen || !state.activeShell) return;
    clearScale(state.activeShell);
    applyScaleToFit(state.activeShell);
  }

  function onReady(fn) {
    if (typeof window.document$ !== "undefined" &&
        window.document$ && typeof window.document$.subscribe === "function") {
      window.document$.subscribe(() => fn());
    } else if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  function closeModal() {
    if (!state.overlay) return;
    if (state._scaleRaf) { cancelAnimationFrame(state._scaleRaf); state._scaleRaf = null; }
    if (state._resizeObserver) { state._resizeObserver.disconnect(); }
    if (state._tabClickHandler && state.activeShell) {
      state.activeShell.removeEventListener("click", state._tabClickHandler);
      state._tabClickHandler = null;
    }
    clearScale(state.activeShell);
    state.overlay.classList.remove("is-open");
    state.overlay.setAttribute("aria-hidden", "true");
    if (state.activeShell && state.placeholder && state.placeholder.parentNode) {
      state.activeShell.removeAttribute("data-anim-shell-live");
      state.placeholder.replaceWith(state.activeShell);
      state.activeShell.querySelector("[data-anim-shell-open]")?.focus({ preventScroll: true });
    }
    if (state.body) state.body.innerHTML = "";
    document.body.classList.remove("anim-shell-modal-open");
    state.isOpen = false;
    state.activeShell = null;
    state.placeholder = null;
  }

  function ensureModal() {
    if (state.overlay) return;

    const overlay = document.createElement("div");
    overlay.className = "anim-shell-modal";
    overlay.setAttribute("aria-hidden", "true");

    const backdrop = document.createElement("div");
    backdrop.className = "anim-shell-modal__backdrop";
    backdrop.addEventListener("click", closeModal);

    const dialog = document.createElement("div");
    dialog.className = "anim-shell-modal__dialog";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");

    const head = document.createElement("div");
    head.className = "anim-shell-modal__head";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "anim-shell-modal__close";
    const en = document.documentElement.lang?.startsWith("en");
    closeBtn.textContent = en ? "Close" : "Cerrar";
    closeBtn.setAttribute("aria-label", en ? "Close expanded view" : "Cerrar vista ampliada");
    closeBtn.addEventListener("click", closeModal);

    const body = document.createElement("div");
    body.className = "anim-shell-modal__body";

    head.appendChild(closeBtn);
    dialog.appendChild(head);
    dialog.appendChild(body);
    overlay.appendChild(backdrop);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && state.isOpen) closeModal();
    });

    state.overlay = overlay;
    state.body = body;
  }

  function openModalFromShell(shell) {
    if (!shell) return;
    ensureModal();
    if (state.isOpen) closeModal();

    if (!state.body) return;

    state.body.innerHTML = "";
    const placeholder = document.createElement("div");
    placeholder.hidden = true;
    shell.after(placeholder);
    shell.setAttribute("data-anim-shell-live", "modal");
    state.body.appendChild(shell);
    state.body.dataset.animContrast = shell.getAttribute("data-anim-contrast") || "force";
    state.activeShell = shell;
    state.placeholder = placeholder;

    state.overlay.classList.add("is-open");
    state.overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("anim-shell-modal-open");
    state.isOpen = true;
    state.overlay.querySelector(".anim-shell-modal__close").focus();

    if (window.TabbedAnimations && typeof window.TabbedAnimations.initAll === "function") {
      window.TabbedAnimations.initAll();
    }

    // Scale animation to fill the modal viewport
    applyScaleToFit(shell);

    // Re-scale on window/dialog resize
    if (typeof ResizeObserver !== "undefined") {
      if (state._resizeObserver) state._resizeObserver.disconnect();
      state._resizeObserver = new ResizeObserver(scheduleResize);
      const vp = shell.querySelector(".anim-brand-shell__viewport");
      if (vp) state._resizeObserver.observe(vp);
    }

    // Re-scale when user switches tabs (different panels may have different heights)
    const tabHandler = (ev) => {
      const btn = ev.target && typeof ev.target.closest === "function"
        ? ev.target.closest("[data-tab], .num-tab, [role='tab']")
        : null;
      if (!btn) return;
      setTimeout(() => {
        if (state.isOpen && state.activeShell) {
          clearScale(state.activeShell);
          applyScaleToFit(state.activeShell);
        }
      }, 50);
    };
    shell.addEventListener("click", tabHandler);
    state._tabClickHandler = tabHandler;
  }

  function bindShells(root) {
    (root || document).querySelectorAll('[data-anim-shell][data-anim-fullscreen="on"]').forEach((shell) => {
      if (shell.dataset.animShellBound === "1") return;
      shell.dataset.animShellBound = "1";

      const btn = shell.querySelector("[data-anim-shell-open]");
      if (!btn) return;
      btn.hidden = false;
      btn.addEventListener("click", () => openModalFromShell(shell));

      const viewport = shell.querySelector(".anim-brand-shell__viewport");
      if (viewport) {
        viewport.addEventListener("dblclick", (ev) => {
          const target = ev.target;
          if (target && typeof target.closest === "function" && target.closest("a,button,input,select,textarea,label")) {
            return;
          }
          openModalFromShell(shell);
        });
      }
    });
  }

  // Keep the experiment mounted while opening its supporting explanation.
  const compact = matchMedia("(max-width: 560px)");
  const noteSelector = [
    ".secpath__kicker", ".secpath__lead", ".secpath__lesson", ".ragtrace__sub", ".ragtrace__foot",
    ".defsim__sub", ".defsim__legend", ".ctxmix__sub", ".ctxmix__principle",
    ".jbsearch__sub", ".jbsearch__note", ".jbladder__sub", ".jbladder__counter", ".jbbudget__sub",
    ".memlife__copy", ".memlife__sub", ".memlife__lesson", ".memlayers__sub", ".memlayers__counter",
    ".memprop__sub", ".regloop__sub", ".regloop__counter", ".uplift3__sub", ".uplift3__take",
    ".causalrt__sub", ".mcpbound__sub", ".killpath__sub", ".releasegate__sub", ".releasegate__copy",
    ".releasegate__legend", ".aix-loop-sub", ".aix-eval-dimensions", ".aix-eval-counterexample"
  ].join(",");

  function syncNotes() {
    const english = document.documentElement.lang.startsWith("en");
    for (const button of document.querySelectorAll(".s5-reading-toggle")) {
      const open = !compact.matches || button.dataset.expanded === "true";
      button.setAttribute("aria-expanded", String(open));
      button.textContent = english
        ? (open ? "Hide reading notes" : "Show reading notes")
        : (open ? "Ocultar explicación" : "Mostrar explicación");
      for (const id of button.getAttribute("aria-controls").split(" ")) {
        const panel = document.getElementById(id);
        if (panel) panel.inert = !open;
      }
    }
  }

  let noteId = 0;
  function bindReadingNotes() {
    for (const root of document.querySelectorAll(".anim-brand-shell__viewport, .aix-loop, .aix-eval")) {
      const notes = [...root.querySelectorAll(noteSelector)].filter(note =>
        !note.closest(".s5-reading-note") && !note.querySelector("button, a, input, select, [aria-live]")
      );
      if (!notes.length) continue;
      const ids = notes.map(note => {
        const panel = document.createElement("div");
        panel.className = "s5-reading-note";
        panel.id = "s5-reading-note-" + (++noteId);
        note.before(panel);
        panel.append(note);
        return panel.id;
      });
      const button = document.createElement("button");
      button.type = "button";
      button.className = "s5-reading-toggle";
      button.setAttribute("aria-controls", ids.join(" "));
      button.addEventListener("click", () => {
        button.dataset.expanded = String(button.dataset.expanded !== "true");
        syncNotes();
      });
      const toolbar = root.closest(".anim-brand-shell")?.querySelector(".anim-brand-shell__toolbar");
      if (toolbar && getComputedStyle(toolbar).display !== "none") {
        toolbar.prepend(button);
      } else if (root.matches(".aix-loop, .aix-eval")) {
        // Standalone diagrams own their controls. An image role hides child buttons.
        if (root.getAttribute("role") === "img") root.setAttribute("role", "group");
        root.prepend(button);
      } else {
        root.before(button);
      }
    }
    syncNotes();
  }

  compact.addEventListener("change", syncNotes);

  function guideChartNotes() {
    const english = document.documentElement.lang.startsWith("en");
    const groups = [
      [".cap-verdict, .pd-foot, .pat-footer, .fd-takeaway, .ei-conclusion, .dif-takeaway",
        "Cómo interpretar el gráfico", "How to read the chart"],
      [".ib-note, .ivs-note, .pft-footer-note, .jc-note, .kic-note, .cc2-footnote, .lat-breakdown-note, .tr-note, .emb-footnote",
        "Notas y contexto", "Notes and context"],
      [".les-formula-note, .s12-chart-note, .emb-arith-note", "Cómo se calcula", "How it is calculated"]
    ];
    for (const [selectors, es, en] of groups) {
      for (const note of document.querySelectorAll(selectors)) {
        if (note.closest("details") || note.querySelector("button, input, select, [aria-live]")) continue;
        const details = document.createElement("details");
        details.className = "s5-chart-note";
        details.open = matchMedia("(min-width: 701px)").matches;
        const title = document.createElement("summary");
        title.textContent = english ? en : es;
        note.before(details);
        details.append(title, note);
      }
    }
  }

  function groupDialogue() {
    // Keep each challenge next to the answer it elicited.
    for (const flow of document.querySelectorAll(".sy-chat-flow")) {
      if (flow.querySelector(".s5-exchange")) continue;
      const turns = [...flow.children];
      let group;
      for (const turn of turns) {
        if (!group || turn.matches(".sy-arr")) {
          group = document.createElement("div");
          group.className = "s5-exchange";
          flow.append(group);
        }
        group.append(turn);
      }
    }
  }

  function guideWideCharts() {
    if (!window.ResizeObserver) return;
    // Only independent examples or ordered steps. Parallel plots and interactive
    // controls must stay together when the page narrows.
    const steps = [
      ".atcs-panorama-compact__grid",
      ".eco-tl", ".mec-timeline", ".sy-chat-flow",
      ".rlvr-loop", ".po-steps", ".dif2-stages", ".rmm-flow"
    ];
    const cases = [
      ".ai-row3",
      ".cc2-grid", ".cue-grid", ".eca-scale-row", ".ei-cols", ".elec-channels",
      ".fal-grid", ".ha-cards", ".imp-cards", ".kk-countries", ".ma-fw-grid",
      ".ml-row", ".pd-scale", ".rl-destinations", ".rut-cols",
      ".sea2-facts", ".wg-grid", ".sc-levers", ".learn-summary",
      ".ivh-list", ".raz-props", ".ai-mat .ai-grid"
    ];
    for (const selector of [steps, cases]) {
      document.querySelectorAll(selector.join(",")).forEach((list) => {
        if (list.querySelector(":scope > [aria-hidden=true]") || list.children.length < 2 || list.querySelector("input, button, select, [tabindex], a")) return;
        list.dataset.chartSequence = selector === steps ? "steps" : "cases";
      });
    }
    const english = document.documentElement.lang.startsWith("en");
    const panels = document.querySelectorAll(
      "[data-chart-sequence], .slc-chart-wrap, .jc-svg-wrap, .kic-svg-wrap, .ot-curve-wrap, " +
      ".memlife__map, .releasegate__map, .jbsearch__trace, .jbbudget__field, " +
      ".atcs-sheet, .atca-sheet, .mlops-viz, .lops-viz, " +
      ".s5v [class*='__scroll'], .s5v [class$='-scroll']"
    );
    for (const panel of panels) {
      const sequence = panel.dataset.chartSequence;
      if (panel.dataset.readingChart || (!sequence && !panel.querySelector("svg"))) continue;
      panel.dataset.readingChart = "true";
      // Existing technical diagrams are static, keyboard-scrollable regions.
      // Keep their source topology and give the focused diagram more space.
      const svg = panel.querySelector("svg[viewBox]");
      if (!sequence && panel.closest(".s5v")) {
        if (!svg || svg.viewBox.baseVal.width < 450) continue;
        const drawing = svg.parentElement === panel ? svg : svg.parentElement;
        drawing.style.setProperty("--s5-diagram-width", Math.ceil(svg.viewBox.baseVal.width * 1.4) + "px");
        drawing.classList.add("s5-chart-detail");
        panel.classList.add("s5-chart-focus");
        // Fit a single line to its node, using the same SVG text sizing as the source.
        // Leave multiline annotations, manual lengths and off-centre labels alone.
        document.fonts.ready.then(() => {
          for (const label of svg.querySelectorAll("g[data-node] > text, g[data-source] > text")) {
            if (label.childElementCount || label.hasAttribute("textLength")) continue;
            const box = label.parentElement.querySelector(":scope > rect:only-of-type");
            if (!box || getComputedStyle(label).textAnchor !== "middle") continue;
            const width = box.width.baseVal.value;
            const center = box.x.baseVal.value + width / 2;
            if (!label.x.baseVal.length || Math.abs(label.x.baseVal[0].value - center) > 1 || width < 100) continue;
            const length = label.getComputedTextLength();
            if (length <= width - 8 || length > width * 1.3) continue;
            label.setAttribute("lengthAdjust", "spacingAndGlyphs");
            label.setAttribute("textLength", width - 8);
          }
        });
        if (!panel.hasAttribute("tabindex")) panel.tabIndex = 0;
        const note = document.createElement("small");
        note.className = "s5-chart-help";
        note.textContent = english ? "Click or focus the diagram to zoom. Press Esc to reset."
          : "Haz clic o enfoca el gráfico para ampliarlo. Pulsa Esc para volver.";
        // A standalone embed owns a single diagram. Only the article reader
        // has room for a sibling hint. Both keep the accessible description.
        const figure = panel.closest(".s5v");
        if (figure.closest(".md-content__inner") &&
            !figure.previousElementSibling?.classList.contains("s5-chart-help")) {
          figure.before(note);
        }
        panel.setAttribute("aria-description", note.textContent);
        panel.addEventListener("keydown", event => {
          if (event.target === panel && event.key === "Escape") panel.blur();
        });
        continue;
      }
      // Preserve the controls and live output of interactive security diagrams.
      if (panel.matches(".memlife__map, .releasegate__map, .jbsearch__trace, .jbbudget__field")) {
        if (!panel.hasAttribute("tabindex")) panel.tabIndex = 0;
        continue;
      }
      const nav = document.createElement("div");
      nav.className = "s5-chart-pan";
      const status = document.createElement("span");
      if (sequence) status.setAttribute("aria-live", "polite");
      status.textContent = english ? "Explore diagram" : "Recorrer gráfico";
      const buttons = [-1, 1].map((step) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = step < 0 ? "←" : "→";
        const labels = english ? ["Pan left", "Pan right"] : ["Mover a la izquierda", "Mover a la derecha"];
        button.setAttribute("aria-label", labels[step < 0 ? 0 : 1]);
        button.addEventListener("click", () => {
          if (button.getAttribute("aria-disabled") === "true") return;
          const distance = sequence ? panel.clientWidth : panel.clientWidth * .72;
          panel.scrollBy({left: step * distance,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
        });
        return button;
      });
      nav.append(buttons[0], status, buttons[1]);
      // Keep paired grid columns in the same row.
      if (sequence) {
        panel.before(nav);
      } else {
        panel.after(nav);
      }
      const sync = () => {
        const end = panel.scrollWidth - panel.clientWidth;
        nav.hidden = !panel.clientWidth || end <= 4;
        if (nav.hidden) return;
        if (!panel.hasAttribute("tabindex")) panel.tabIndex = 0;
        if (sequence) {
          const label = sequence === "steps" ? (english ? "Step" : "Paso") : (english ? "Card" : "Ficha");
          const count = panel.children.length;
          const current = Math.round(panel.scrollLeft / Math.max(1, end) * (count - 1)) + 1;
          const position = label + " " + current + " / " + count;
          if (position !== status.textContent) status.textContent = position;
        }
        buttons[0].setAttribute("aria-disabled", String(panel.scrollLeft < 1));
        buttons[1].setAttribute("aria-disabled", String(panel.scrollLeft >= end - 1));
        nav.style.setProperty("--read-progress", (panel.scrollLeft / Math.max(1, end) * 100) + "%");
      };
      panel.addEventListener("scroll", sync, {passive: true});
      new ResizeObserver(sync).observe(panel);
      sync();
    }
  }

  function init() {
    if (state.isOpen) closeModal();
    bindShells(document);
    groupDialogue();
    guideChartNotes();
    bindReadingNotes();
    guideWideCharts();
  }

  onReady(init);
})();
