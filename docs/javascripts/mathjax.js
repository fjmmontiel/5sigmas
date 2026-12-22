// Pages load as full documents. MathJax typesets each one on startup.
window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"], ["$", "$"]],
    displayMath: [["\\[", "\\]"], ["$$", "$$"]],
    processEscapes: true,
    processEnvironments: true,
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex",
  },
};

// MathJax 3 needs a euro unit after TeX spacing to be in text mode.
for (const formula of document.querySelectorAll(".arithmatex")) {
  if (!formula.childElementCount && formula.textContent.includes("\\ €")) {
    formula.textContent = formula.textContent.replaceAll("\\ €", "\\ \\text{€}");
  }
}
