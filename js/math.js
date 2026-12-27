// Renders KaTeX in posts with `extra.math = true`.
//
// Markdown mangles bare LaTeX (`_` becomes italics, `\,` loses its backslash,
// smart punctuation rewrites `--`), so posts write math where Markdown leaves it alone:
//   inline:  `$x_i$`            (a code span that starts and ends with $)
//   display: ```math ... ```    (a fenced block tagged "math")
// Bare $...$ / $$...$$ still render as a fallback for simple formulas, including
// the table of contents, which shows heading text without the code span.
(() => {
  "use strict";
  const opts = { throwOnError: false, strict: "ignore" };

  function render() {
    const root = document.querySelector(".prose");
    if (!root || !window.katex) return;

    root.querySelectorAll("pre > code").forEach((code) => {
      const pre = code.parentElement;
      const lang = code.dataset.lang || pre.dataset.lang || code.className;
      if (!/(^|\b|language-)math\b/.test(lang)) return;
      const div = document.createElement("div");
      div.className = "math-display";
      katex.render(code.textContent.trim(), div, { ...opts, displayMode: true });
      pre.replaceWith(div);
    });

    root.querySelectorAll("code").forEach((code) => {
      if (code.closest("pre")) return;
      const t = code.textContent;
      if (t.length < 3 || t[0] !== "$" || t[t.length - 1] !== "$") return;
      const span = document.createElement("span");
      span.className = "math-inline";
      katex.render(t.slice(1, -1), span, opts);
      code.replaceWith(span);
    });

    if (window.renderMathInElement) {
      const delimiters = [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
      ];
      for (const el of document.querySelectorAll(".prose, .toc")) {
        renderMathInElement(el, { delimiters, ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"], ...opts });
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
