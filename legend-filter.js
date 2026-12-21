/* Legend spotlight: makes the color items of a legend selectable.
   Select one or more legend items and every mark of that chart drawn in a different legend color is dimmed.
   Marks are matched by their fill or stroke color, so it works on any SVG chart that is colored by category.
   Usage: LegendFilter.bind("#kf", "#sc")   (legend selector, chart selector; the chart defaults to the next svg after the legend)
          LegendFilter.auto(".key.ck, .legend")  (bind every legend that matches, each to the next svg after it) */
(function () {
  "use strict";
  var SH = "path,circle,rect,polygon,polyline,ellipse,use,g[data-lf]";
  var SKIP = /^(hollow|solid|dashed|dotted|line\b|whisker|median|mean|average|95%|90%|99|range|bubble|each |one |click|bar |dot:|cumulative|fitted|straight|trend|share)/i;
  var css = document.createElement("style");
  css.textContent = ".lf-item{cursor:pointer;border-radius:99px;padding:3px 8px;margin:-3px -4px;transition:background .15s}" +
    ".lf-item:hover{background:rgba(127,127,127,.16)}" +
    ".lf-item[aria-pressed=true]{background:var(--fg,var(--text,var(--ink,#231a12)));color:var(--bg,var(--panel,var(--card,#fff)))}" +
    ".lf-item[aria-pressed=true] *{color:inherit}" +
    ".lf-item:focus-visible{outline:3px solid var(--or,var(--accent,#d9690f));outline-offset:1px}" +
    ".lf-dim{opacity:.12!important;transition:opacity .15s}" +
    ".lf-hint{font-size:11.5px;font-style:italic;opacity:.7;align-self:center}";
  document.head.appendChild(css);
  function rgb(c) { return (c || "").replace(/\s+/g, "").toLowerCase(); }
  function clear(c) { return !c || c === "none" || c === "transparent" || /^rgba\(\d+,\d+,\d+,0\)$/.test(rgb(c)); }
  // the color a legend item shows: first swatch inside it
  function swatch(item) {
    var els = [item].concat([].slice.call(item.querySelectorAll("*")));
    for (var i = 0; i < els.length; i++) {
      var cs = getComputedStyle(els[i]), tag = els[i].tagName.toLowerCase();
      if (els[i] instanceof SVGElement && /^(path|circle|rect|polygon|ellipse|line|polyline)$/.test(tag)) {
        if (!clear(cs.fill)) return rgb(cs.fill);
        if (!clear(cs.stroke)) return rgb(cs.stroke);
      } else if (els[i] !== item || item.children.length === 0) {
        if (!clear(cs.backgroundColor) && els[i].offsetWidth <= 40) return rgb(cs.backgroundColor);
        if (parseFloat(cs.borderTopWidth) > 0 && !clear(cs.borderTopColor) && els[i].offsetWidth <= 40) return rgb(cs.borderTopColor);
      }
    }
    return null;
  }
  function marks(chart, legend) {
    var out = [].slice.call(chart.querySelectorAll(SH));
    // HTML bars drawn next to the chart in the same card (for example a ranked list) are spotlighted by background color too
    var box = chart.closest(".card,.bb-card,.panel,section"); 
    if (box) [].forEach.call(box.querySelectorAll("div,span,i,b"), function (e) {
      if (e.children.length || legend.contains(e) || chart.contains(e) || e.classList.contains("lf-item")) return;
      var cs = getComputedStyle(e); if (!clear(cs.backgroundColor) && e.offsetHeight > 0) out.push(e);
    });
    return out;
  }
  function colorsOf(el) {
    var cs = getComputedStyle(el), o = [];
    if (!(el instanceof SVGElement)) { if (!clear(cs.backgroundColor)) o.push(rgb(cs.backgroundColor)); return o; }
    if (!clear(cs.fill)) o.push(rgb(cs.fill));
    if (!clear(cs.stroke)) o.push(rgb(cs.stroke));
    return o;
  }
  function Legend(legend, chart) {
    var self = this; this.legend = legend; this.chartSel = chart; this.sel = {}; this.raf = 0;
    this.items = [].slice.call(legend.children).filter(function (e) { return e.textContent.trim() && !e.classList.contains("lf-hint"); });
    if (this.items.length === 1 && this.items[0].children.length > 2) this.items = [].slice.call(this.items[0].children).filter(function (e) { return e.textContent.trim(); });
    this.wire();
    var cobs = new MutationObserver(function () { if (self.busy) return; clearTimeout(self.t); self.t = setTimeout(function () { self.wire(); self.apply(); }, 120); });
    var ch = this.chart(); if (ch) cobs.observe(ch, { childList: true, subtree: true });
    var lobs = new MutationObserver(function () { if (self.busy) return; clearTimeout(self.t2); self.t2 = setTimeout(function () { self.items = [].slice.call(legend.children).filter(function (e) { return e.textContent.trim() && !e.classList.contains("lf-hint"); }); self.wire(); self.apply(); }, 120); });
    lobs.observe(legend, { childList: true });
  }
  Legend.prototype.chart = function () {
    if (typeof this.chartSel === "string") return document.querySelector(this.chartSel);
    if (this.chartSel) return this.chartSel;
    var all = [].slice.call(document.querySelectorAll("svg")), l = this.legend;
    for (var i = 0; i < all.length; i++) if (!l.contains(all[i]) && (l.compareDocumentPosition(all[i]) & Node.DOCUMENT_POSITION_FOLLOWING)) return all[i];
    return null;
  };
  Legend.prototype.wire = function () {
    var self = this, ch = this.chart(); if (!ch) return;
    this.busy = true;
    var present = {}; marks(ch, self.legend).forEach(function (m) { colorsOf(m).forEach(function (c) { present[c] = (present[c] || 0) + 1; }); });
    this.colors = [];
    this.items.forEach(function (it) {
      var c = SKIP.test(it.textContent.trim()) ? null : swatch(it); it._lf = c; var ok = c && present[c] >= 4;
      if (ok) self.colors.push(c);
      if (ok && !it.classList.contains("lf-item")) {
        it.classList.add("lf-item"); it.setAttribute("role", "button"); it.setAttribute("tabindex", "0"); it.setAttribute("aria-pressed", "false");
        it.addEventListener("click", function () { self.toggle(it); });
        it.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); self.toggle(it); } });
      }
      if (!ok && it.classList.contains("lf-item")) { it.classList.remove("lf-item"); it.removeAttribute("role"); it.removeAttribute("tabindex"); it.removeAttribute("aria-pressed"); }
    });
    var uniq = this.colors.filter(function (c, i, a) { return a.indexOf(c) === i; });
    if (uniq.length < 2) {
      this.items.forEach(function (it) { it.classList.remove("lf-item"); it.removeAttribute("role"); it.removeAttribute("tabindex"); it.removeAttribute("aria-pressed"); });
      var oh = this.legend.querySelector(".lf-hint"); if (oh) oh.remove();
      this.colors = []; this.busy = false; return;
    }
    if (this.colors.length >= 2 && !this.legend.querySelector(".lf-hint")) {
      var h = document.createElement("span"); h.className = "lf-hint"; h.textContent = "Select a color to spotlight it"; this.legend.appendChild(h);
    }
    this.busy = false;
  };
  Legend.prototype.toggle = function (it) {
    var c = it._lf; if (this.sel[c]) delete this.sel[c]; else this.sel[c] = 1;
    this.items.forEach(function (x) { if (x.classList.contains("lf-item")) x.setAttribute("aria-pressed", String(!!this.sel[x._lf])); }, this);
    this.apply();
  };
  Legend.prototype.apply = function () {
    var ch = this.chart(); if (!ch) return; this.busy = true;
    var on = Object.keys(this.sel), cats = this.colors || [];
    marks(ch, this.legend).forEach(function (m) {
      var cs = colorsOf(m), isCat = cs.some(function (c) { return cats.indexOf(c) >= 0; });
      var keep = !on.length || !isCat || cs.some(function (c) { return on.indexOf(c) >= 0; });
      m.classList.toggle("lf-dim", !keep);
    });
    this.busy = false;
  };
  window.LegendFilter = {
    bind: function (legend, chart) { var l = typeof legend === "string" ? document.querySelector(legend) : legend; if (l && !l._lf) { l._lf = new Legend(l, chart); } return l && l._lf; },
    auto: function (sel) { [].forEach.call(document.querySelectorAll(sel), function (l) { LegendFilter.bind(l); }); }
  };
})();
