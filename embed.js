/* Live "visualization of the day" embeds for The Pugs' Data Viz Studies.
   The home page loads a study page in an iframe as  <page>/?potd=<key>.
   This script then shows only that chart's card (with all its controls), hides the rest
   of the page, and tells the home page how tall the card is so the iframe fits it.
   Loaded (not deferred) in the <head> of every study page; does nothing without ?potd=. */
(function () {
  var m = location.search.match(/[?&]potd=([\w-]+)/);
  if (!m) { window.PUG_EMBED = false; return; }
  var key = m[1];
  var VMK = /^vm-/.test(key) || /^ap-/.test(key) || /^bt-/.test(key); // the visual map opens these charts fully interactive
  window.PUG_EMBED = true;
  // The home page and the visual view size this frame to the chart's height, and every such change fires "resize" in here.
  // Charts that redraw on resize can then change height again and shake forever (iPhone, Everest dots), so only a width change gets through.
  var vw = window.innerWidth;
  window.addEventListener("resize", function (e) {
    if (e.isTrusted && window.innerWidth === vw) e.stopImmediatePropagation();
    vw = window.innerWidth;
  }, true);
  document.documentElement.classList.add("pug-embed");
  // Beauty frames: every chart but the balloons is shown in its dark palette, whatever the visitor's own setting is.
  var BT = /^bt-/.test(key), BTDARK = BT && key !== "bt-hb";
  window.PUG_VH = +((location.search.match(/[?&]vh=(\d+)/) || [])[1] || 0);
  if (BTDARK) {
    var de = document.documentElement; de.dataset.theme = "dark"; de.style.colorScheme = "dark";
    var mm = window.matchMedia.bind(window);
    window.matchMedia = function (q) { var r = mm(q); if (/prefers-color-scheme:\s*dark/.test(q)) { return { matches: true, media: q, addEventListener: function () {}, removeEventListener: function () {}, addListener: function () {}, removeListener: function () {}, onchange: null }; } return r; };
    var fixSheets = function () {
      for (var i = 0; i < document.styleSheets.length; i++) {
        var rules; try { rules = document.styleSheets[i].cssRules; } catch (e) { continue; }
        for (var j = 0; j < rules.length; j++) { var r = rules[j]; if (r.media && /prefers-color-scheme:\s*dark/.test(r.media.mediaText)) r.media.mediaText = "all"; }
      }
    };
    new MutationObserver(fixSheets).observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener("DOMContentLoaded", fixSheets);
  }

  // key -> [selector, closest container to show]
  var T = {
    "mn-dist": ["#stress .card"],
    "hb-surv": ["#card-surv"],
    "pz-ai": ["#c-ai", ".card"],
    "mc-trend": ["#trend .panel"],
    "cc-map": ["#map .plate"],
    "bb-stops": ["#chart-yarddots", ".bb-card"],
    "bw-animals": ["section[aria-labelledby=\"s1\"] .card"],
    "tn-offseason": ["#offseason .panel"],
    "tn-map": ["#map-sec .panel"],
    "uf-rate": ["#cFun", ".card"],
    "cf-scatter": ["#flip"],
    "lk-matrix": ["#s5 .card"],
    "hk-dots": ["#card5"],
    "ap-map": ["#vd .card"],
    "ap-c1": ["#s1 .card"],
    "ap-c2": ["#s2 .card"],
    "ap-c3": ["#s3 .card"],
    "ap-c4": ["#s4 .two"],
    "ap-mapv": ["#vd .card"],
    "cr-c1": ["#card1"],
    "cr-c2": ["#card2"],
    "cr-c3": ["#card3"],
    "cr-grid": ["#grid-card"],
    "sq-map": ["#run", ".card"],
    "dc-map": ["#c-map", ".card"],
    "da-skulls": ["#c2", ".card"],
    "ut-ts": ["#c-ts", ".card"],
    "tc-year": ["#card1v"],
    "pk-morph": ["#card2"],
    "ts-record": ["#c-vB"],
    "pt-table": ["#c-pt"],
    "oil-baton": ["#c-oil"],
    "lpi-half": ["#c-lpi"],
    "gpu-zipper": ["#c-gpu"],
    "xm-swans": ["#c-xm"],
    "slop-cups": ["#c-slop"],
    "vm-slop-all": ["#c-slop"],
    "vm-slop-served": ["#p-served"],
    "vm-slop-eaten": ["#p-eaten"],
    "vm-slop-remembered": ["#p-remembered"],
    "mp-pipes": ["#c-mp"],
    "vm-mp-wide": ["#c-mp"],
    "vm-mp-again": ["#c-mp"],
    "vm-mp-rerun": ["#c-mp"],
    "vm-mp-once": ["#c-mp"],
    "vm-mp-time": ["#c-mp"],
    "bm-menu": ["#c-bm"],
    "an-dots": ["#c-an"],
    "bmh-lines": ["#c-h"],
    "fch-effects": ["#c-eff"],
    "wc-score": ["#c-score"],
    "wc-ladder": ["#c-ladder"],
    "gr-tree": ["#card1"],
    "gb-bowl": ["#c4", ".card"],
    "st-yard": ["#c5", ".card"],
    /*VM-BEGIN*/
    "vm-bw-c1": ["#c1",".card"],
    "vm-bw-c1b": ["#c1b",".card"],
    "vm-bw-c1c": ["#c1c",".card"],
    "vm-bw-c2": ["#c2",".card"],
    "vm-bw-c3": ["#c3",".card"],
    "vm-bb-attrition": ["#chart-attrition",".bb-card"],
    "vm-bb-yarddots": ["#chart-yarddots",".bb-card"],
    "vm-bb-yardhaz": ["#chart-yardhaz",".bb-card"],
    "vm-bb-hazard": ["#chart-hazard",".bb-card"],
    "vm-bb-lap": ["#chart-lap",".bb-card"],
    "vm-bb-stops": ["#chart-stops",".bb-card"],
    "vm-bb-depth": ["#chart-depth",".bb-card"],
    "vm-bb-rest": ["#chart-rest",".bb-card"],
    "vm-bb-gap": ["#chart-gap",".bb-card"],
    "vm-bb-strip": ["#chart-strip",".bb-card"],
    "vm-bb-resttop": ["#chart-resttop",".bb-card"],
    "vm-cc-rank": ["#rank .plate"],
    "vm-cc-map": ["#map .plate"],
    "vm-cc-share": ["#share .plate"],
    "vm-cc-growth": ["#growth .plate"],
    "vm-cf-kf": ["#kf","section"],
    "vm-cf-fl": ["#fl","section"],
    "vm-cf-pr": ["#pr","section"],
    "vm-cf-gp": ["#gp","section"],
    "vm-cf-cf": ["#cf","section"],
    "vm-cf-pt": ["#pt","section"],
    "vm-da-c1": ["#c1",".card"],
    "vm-da-c2": ["#c2",".card"],
    "vm-da-c3": ["#c3",".card"],
    "vm-da-c4": ["#c4",".card"],
    "vm-gb-c1": ["#c1",".card"],
    "vm-gb-c2": ["#c2",".card"],
    "vm-gb-c3": ["#c3",".card"],
    "vm-gb-c4": ["#c4",".card"],
    "vm-hm-c1": ["#c1",".card"],
    "vm-hm-c2a": ["#c2a",".card"],
    "vm-hm-c3": ["#c3",".card"],
    "vm-hm-c4": ["#c4",".card"],
    "vm-hm-c5": ["#c5",".card"],
    "vm-hb-surv": ["#card-surv"],
    "vm-hb-mk": ["#c-mk",".card"],
    "vm-hb-size": ["#card-size"],
    "vm-hb-ani": ["#c-ani",".card"],
    "vm-hb-seen": ["#c-seen",".card"],
    "vm-hb-scale": ["#c-scale",".card"],
    "vm-lp-c1": ["#c1",".card"],
    "vm-lp-c2": ["#c2",".card"],
    "vm-lp-c3": ["#ladder-card"],
    "vm-lp-c4": ["#c4",".card"],
    "vm-lp-c5": ["#c5",".card"],
    "vm-mt-waffle": ["#c-waffle",".card"],
    "vm-mt-states": ["#c-states",".card"],
    "vm-mt-markets": ["#c-markets",".card"],
    "vm-mt-flow": ["#c-flow",".card"],
    "vm-mc-rank": ["#rank",".panel"],
    "vm-mc-trend": ["#chart",".panel"],
    "vm-mc-words": ["#words",".panel"],
    "vm-pz-ai": ["#c-ai",".card"],
    "vm-pz-bd": ["#c-bd",".card"],
    "vm-pz-bm": ["#c-bm",".card"],
    "vm-pz-cor": ["#c-cor",".card"],
    "vm-pz-aa": ["#c-aa",".card"],
    "vm-tn-map": ["#map-sec .panel"],
    "vm-tn-monthly": ["#monthly",".panel"],
    "vm-tn-slope": ["#slope",".panel"],
    "vm-tn-heat": ["#heat",".panel"],
    "vm-tn-scatter": ["#scatter",".panel"],
    "vm-tn-perres": ["#perres"],
    "vm-uf-map": ["#map",".mapwrap"],
    "vm-uf-fun": ["#cFun",".card"],
    "vm-uf-rate": ["#cRate",".card"],
    "vm-uf-hour": ["#cHour",".card"],
    "vm-uf-shape": ["#cShape",".card"],
    "vm-uf-dur": ["#cDur",".card"],
    "vm-uf-lag": ["#cLag",".card"],
    "vm-wp-c0": ["#c0",".card"],
    "vm-wp-c1": ["#c1",".card"],
    "vm-wp-c2b": ["#c2b",".card"],
    "vm-dc-map": ["#c-map",".card"],
    "vm-dc-who": ["#c-who",".card"],
    "vm-dc-size": ["#c-size",".card"],
    "vm-dc-push": ["#c-pb",".card"],
    "vm-wp-c3a": ["#c3a",".card"],
    "vm-wp-c4": ["#c4",".card"],
    "vm-wp-c2a": ["#c2a",".card"],
    "vm-wp-shrink": ["table.shrink",".card"],
    "vm-ny-c1": ["#c1",".card"],
    "vm-ny-c2": ["#c2",".card"],
    "vm-ny-c3": ["#c3",".card"],
    "vm-ny-c4": ["#c4",".card"],
    "vm-sq-map": ["#c-map",".card"],
    "vm-sq-bars": ["#c-bars",".card"],
    "vm-sq-app": ["#c-app",".card"],
    "vm-sq-fur": ["#c-fur",".card"],
    "vm-sq-abv": ["#c-abv",".card"],
    "vm-sl-map": ["#c-map",".card"],
    "vm-sl-cad": ["#c-cad",".card"],
    "vm-sl-lat": ["#c-lat",".card"],
    "vm-sl-fail": ["#c-fail",".card"],
    "vm-ut-ts": ["#c-ts",".card"],
    "vm-ut-c1": ["#c-1",".card"],
    "vm-ut-c2": ["#c-2",".card"],
    "vm-ut-c3": ["#c-3",".card"],
    "vm-ut-c4": ["#c-4",".card"],
    "vm-pk-c1": ["#card1"],
    "vm-pk-c1b": ["#card1b"],
    "vm-pk-c2": ["#card2"],
    "vm-pk-c2b": ["#card2b"],
    "vm-pk-c3": ["#card3"],
    "vm-pk-c4": ["#card4"],
    "vm-cr-c1": ["#card1"],
    "vm-cr-c2": ["#card2"],
    "vm-cr-c3": ["#card3"],
    "vm-cr-grid": ["#grid-card"],
    "vm-tc-c1": ["#card1"],
    "vm-tc-c1v": ["#card1v"],
    "vm-tc-c2": ["#card2"],
    "vm-tc-c2b": ["#card2b"],
    "vm-tc-c3": ["#card3"],
    "vm-tc-c4": ["#card4"],
    "vm-ts-c1": ["#c-mat"],
    "vm-ts-c2": ["#c-len"],
    "vm-ts-c3": ["#c-dots"],
    "vm-ts-c4": ["#c-age"],
    "vm-ts-votd": ["#c-vB"],
    "vm-pt-money": ["#c-pt"],
    "vm-pt-mom": ["#c-pt"],
    "vm-pt-chase": ["#c-pt"],
    "vm-pt-checks": ["#c-pt"],
    "vm-pt-crowd": ["#c-pt"],
    "vm-pt-claim": ["#c-pt"],
    "vm-oil-baton": ["#c-oil"],
    "vm-oil-sprint": ["#c-oil"],
    "vm-oil-cliffs": ["#c-oil"],
    "vm-oil-peak": ["#c-oil"],
    "vm-oil-comeback": ["#c-oil"],
    "vm-lpi-drop": ["#c-lpi"],
    "vm-lpi-half": ["#c-lpi"],
    "vm-lpi-hurt": ["#c-lpi"],
    "vm-lpi-slow": ["#c-lpi"],
    "vm-lpi-sure": ["#c-lpi"],
    "vm-lpi-up": ["#c-lpi"],
    "vm-bm-feast": ["#c-bm"],
    "vm-bm-lost": ["#c-bm"],
    "vm-bm-home": ["#c-bm"],
    "vm-bm-then": ["#c-bm"],
    "vm-bm-infl": ["#c-bm"],
    "vm-bm-same": ["#c-bm"],
    "vm-gpu-flip": ["#c-gpu"],
    "vm-gpu-records": ["#c-gpu"],
    "vm-gpu-rack": ["#c-gpu"],
    "vm-gpu-price": ["#c-gpu"],
    "ms-back": ["#c-back"],
    "vm-ms-out": ["#c-out"],
    "vm-ms-back": ["#c-back"],
    "vm-ms-shield": ["#c-shield"],
    "vm-xm-swans": ["#c-xm"],
    "vm-xm-cost": ["#c-xm"],
    "vm-xm-movers": ["#c-xm"],
    "vm-xm-online": ["#c-xm"],
    "vm-xm-flip": ["#c-xm"],
    "vm-xm-return": ["#c-xm"],
    "vm-wc-baton": ["#c-score"],
    "vm-wc-bench": ["#c-score"],
    "vm-wc-climb": ["#c-score"],
    "vm-wc-lifers": ["#c-score"],
    "vm-wc-running": ["#c-score"],
    "vm-wc-firsts": ["#c-score"],
    "vm-wc-ladder": ["#c-ladder"],
    "vm-gr-c1": ["#card1"],
    "vm-gr-c1b": ["#card1b"],
    "vm-gr-c2": ["#card2"],
    "vm-gr-c3": ["#card3"],
    "vm-gr-c4": ["#card4"],
    "vm-st-c1": ["#c1",".card"],
    "vm-st-c2": ["#c2",".card"],
    "vm-st-c3": ["#c3",".card"],
    "vm-st-c4": ["#c4",".card"],
    "vm-st-c5": ["#c5",".card"],
    "bt-ut": ["#c-ts",".card"],
    "bt-hm": ["#c5",".card"],
    "bt-tcmap": ["#card1v"],
    "bt-tcarea": ["#card1"],
    "bt-hb": ["#card-surv"],
    "bt-wcsank": ["#c-ladder"],
    "bt-wcscore": ["#c-score"],
    "bt-pcmap": ["#c0",".card"],
    "bt-pcbars": ["#cb",".card"],
    "bt-pcrank": ["#c2a"],
        /*VM-END*/
  };

  var css = document.createElement("style");
  css.textContent =
    "html.pug-embed,html.pug-embed body{margin:0!important;padding:0!important;min-height:0!important;height:auto!important;overflow:hidden!important}" +
    "html.pug-embed .pug-embed-path{margin:0!important;padding:0!important;gap:0!important;border:0!important;max-width:none!important;min-height:0!important;box-shadow:none!important;transform:none!important}" +
    "html.pug-embed .pug-embed-target{margin:0!important;max-width:none!important}" +
    (key === "cc-map" || /^vm-cc-/.test(key) ? "" :
    "html.pug-embed .pug-embed-target{border:0!important;border-image:none!important;box-shadow:none!important;background-image:none!important;border-radius:0!important}" +
    "html.pug-embed .pug-embed-path::before,html.pug-embed .pug-embed-path::after,html.pug-embed .pug-embed-target::before,html.pug-embed .pug-embed-target::after{content:none!important;display:none!important}") +
    "html.pug-embed .pf{display:none!important}" +
    (/^bt-/.test(key) ? "html.pug-embed .chart-src,html.pug-embed .chart-src *,html.pug-embed .music-credit,html.pug-embed .music-credit *{font-size:11px!important;line-height:1.45!important}html.pug-embed .chart-src{opacity:.85}" : "") +
    (BT ? "html.pug-embed,html.pug-embed body,html.pug-embed .pug-embed-path{background:transparent!important}" + (BTDARK ? "html.pug-embed .pug-embed-target{background:rgba(7,9,10,.66)!important;backdrop-filter:blur(3px)}" : "") : "") +
    (/^bt-wc/.test(key) ? "html.pug-embed .sc-head h2,html.pug-embed #chips,html.pug-embed #c-score .pt-note,html.pug-embed .pug-line,html.pug-embed #ld-note,html.pug-embed .pugp,html.pug-embed .cap{display:none!important}html.pug-embed .sc-head p{font-size:12.5px!important;margin:0 0 8px!important}html.pug-embed .pug-embed-target{display:flex!important;flex-direction:column}" : "") +
    (/^bt-pc/.test(key) ? "html.pug-embed .pug-embed-target{background:rgba(7,9,10,.34)!important;backdrop-filter:none!important;position:relative}html.pug-embed .ct,html.pug-embed .cs,html.pug-embed .src,html.pug-embed .chart-src,html.pug-embed .foot{display:none!important}html.pug-embed .cartrow{display:block!important}" : "") +
    (key === "bt-pcmap" ? "html.pug-embed #cb{display:none!important}html.pug-embed .pug-embed-target{display:flex;flex-direction:column}html.pug-embed .cartrow{margin-top:auto!important}html.pug-embed .lg{margin-bottom:auto!important}html.pug-embed .lg span:last-child{display:none!important}html.pug-embed .seg button[data-m]{display:none!important}html.pug-embed .seg{position:absolute!important;top:10px;right:12px;margin:0!important}html.pug-embed .yr{padding-right:104px;margin-top:0!important}html.pug-embed #c0 svg>path:nth-of-type(1){fill-opacity:.4!important}html.pug-embed #c0 svg>path:nth-of-type(2){fill-opacity:.85!important}" : "") +
    (key === "bt-pcbars" ? "html.pug-embed #c0,html.pug-embed .seg,html.pug-embed #yrbox,html.pug-embed .lg{display:none!important}" : "") +
    (key === "bt-pcrank" ? "html.pug-embed .pug-embed-target{padding:10px 12px 4px!important}" : "") +
    (key === "bt-ut" ? "html.pug-embed .chart-src{display:none!important}" : "") +
    (key === "bt-hm" ? "html.pug-embed .srcB,html.pug-embed .credit{display:none!important}" : "") +
    (key === "bt-hb" ? "html.pug-embed .music-credit,html.pug-embed .chart-src{display:none!important}" : "") +
    (/^bt-tc/.test(key) ? "html.pug-embed #card1 .cap,html.pug-embed #card1v .cap{display:none!important}" : "") +
    (key === "bt-tcmap" || key === "bt-tcarea" ? "html.pug-embed .pug-embed-target{background:rgba(7,9,10,.34)!important;backdrop-filter:none!important}" : "") +
    (key === "bt-tcmap" ? "html.pug-embed #cm>g>rect:first-of-type{fill-opacity:.22!important}html.pug-embed #cm .land{opacity:.3!important}html.pug-embed #card1v{display:flex!important;flex-direction:column}html.pug-embed #card1v #cmwrap{margin-block:auto}" : "") +
    (key === "bt-ut" ? "html.pug-embed .replay-row{display:flex!important}" : "") +
    (key === "bt-hm" ? "html.pug-embed .replay{display:block!important}html.pug-embed .card.has-replay .cap{padding-right:92px!important;min-height:2.6em}" : "") +
    (key === "bt-hb" ? "html.pug-embed .skywrap .play{display:inline-block!important}" : "") +
    (key === "bt-hb" ? "html.pug-embed .pug-embed-target{background:transparent!important;backdrop-filter:none!important}html.pug-embed .pug-embed-target h3,html.pug-embed .pug-embed-target .note{color:#fff!important;font-weight:600}html.pug-embed .pug-embed-target h3,html.pug-embed .pug-embed-target .note,html.pug-embed .pug-embed-target .clg,html.pug-embed .pug-embed-target .clg li{color:#fff!important;text-shadow:0 1px 6px rgba(6,24,56,.85),0 0 2px rgba(6,24,56,.7)}" : "") +
    
    (VMK ? "html.pug-embed .pug-embed-path{grid-template-columns:minmax(0,1fr)!important}html.pug-embed,html.pug-embed body{overflow-x:auto!important;overflow-y:hidden!important}" : "") +
    "html.pug-embed{-webkit-text-size-adjust:100%!important;text-size-adjust:100%!important}" +
    // one typeface family on the home page: the studies keep their own type on their own pages, but the preview speaks the site's Sora
    "html.pug-embed,html.pug-embed *{font-family:\"Sora\",system-ui,sans-serif!important}";
  document.head.appendChild(css);

  function post(h) {
    try { parent.postMessage({ type: "pug-embed", key: key, h: h }, "*"); } catch (e) {}
  }

  function setup() {
    var t = T[key], el = t && document.querySelector(t[0]);
    if (el && t[1]) el = el.closest(t[1]);
    if (!el) { post(-1); return; } // the home page keeps its snapshot image
    el.classList.add("pug-embed-target");
    // the home page already shows this chart's insight headline beside it: drop the card's duplicate kicker and title
    var dupes = { "cf-scatter": [".pq", "h2"] }[key] || [];
    for (var d = 0; d < dupes.length; d++) { var x = el.querySelector(dupes[d]); if (x) x.style.setProperty("display", "none", "important"); }
    // the chart's source line may sit just outside the card (at the end of its section): bring it in
    if (!el.querySelector(".chart-src")) {
      for (var a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        var srcs = a.querySelectorAll(".chart-src"), hit = null;
        for (var j = 0; j < srcs.length; j++) if (el.compareDocumentPosition(srcs[j]) & Node.DOCUMENT_POSITION_FOLLOWING) { hit = srcs[j]; break; }
        if (hit) { el.appendChild(hit.cloneNode(true)); break; }
      }
    }
    // house rule: every chart shows its source wherever it appears; if the card has none, borrow the page's own source line
    if (!el.querySelector(".chart-src")) {
      var cs = el.querySelectorAll(".cap"); for (var q = 0; q < cs.length; q++) if (/^\s*source/i.test(cs[q].textContent)) cs[q].classList.add("chart-src");
    }
    if (!el.querySelector(".chart-src")) {
      var ps = document.querySelector(".chart-src") || document.querySelector("footer.foot span, footer span");
      if (ps && /source/i.test(ps.textContent)) {
        var sp = document.createElement("p"); sp.className = "cap chart-src pug-src-fallback";
        sp.textContent = ps.textContent.replace(/\s+/g, " ").trim().slice(0, 260);
        el.appendChild(sp);
      }
    }
    // on the home page the chart is a preview: remove the simulation controls and selections (they live on the full page)
    var CTRL = {
      "bmh-lines": [".ctl", "details", "#read"], "fch-effects": [".ctl", "details", "#read"], "pt-table": [], "mp-pipes": [], "vm-mp-wide": [".replay"], "vm-mp-again": [".replay"], "vm-mp-rerun": [".replay"], "vm-mp-once": [".replay"], "vm-mp-time": [".replay"], "gpu-zipper": [], "xm-swans": [], "slop-cups": [], "bm-menu": [], "vm-bm-feast": [], "an-dots": [".eyebrow", "h2", ".sub", ".stats"], "vm-bm-lost": [], "vm-bm-home": [], "vm-bm-then": [], "vm-bm-infl": [], "vm-bm-same": [], "vm-xm-swans": [], "vm-xm-cost": [], "vm-xm-movers": [], "vm-xm-online": [], "vm-xm-flip": [], "vm-xm-return": [], "lpi-half": [], "vm-lpi-drop": [], "vm-lpi-half": [], "vm-lpi-hurt": [], "vm-lpi-slow": [], "vm-lpi-sure": [], "vm-lpi-up": [], "oil-baton": [], "wc-score": [], "wc-ladder": [], "pk-morph": [], "mn-dist": [".note"], "hb-surv": [".replay", ".note"], "cc-map": [".note-s", ".why"],
      "lk-matrix": [".cap"], "sq-map": [".cap"], "dc-map": [".replay", ".replay-row"], "pz-ai": [], "mc-trend": [".hint"], "tn-offseason": [], "tn-map": [],
      "bb-stops": [".bb-note"], "bw-animals": [".cstat", ".sec-p", ".tbl"], "uf-rate": [".cstat", ".sec-p"], "cf-scatter": [], "hk-dots": [], "ap-map": [".mcap"], "ap-c1": [".cap"], "ap-c2": [".cap"], "ap-c3": [".cap"], "ap-mapv": [".mcap"], "tc-year": [], "st-yard": [".replay"], "ts-record": [".replay-row"], "cr-c1": [".cap"], "cr-c2": [".cap"], "cr-c3": [".cap"], "cr-grid": [".trophy"], "da-skulls": [".mag"], "ut-ts": [".replay-row"]
    }[key] || (/^bt-/.test(key) ? [] : VMK ? [".replay", ".replay-row", ".swipe"] : []); /*VMCTRL*/
    for (var c = 0; c < CTRL.length; c++) {
      var hits = el.querySelectorAll(CTRL[c]);
      for (var h = 0; h < hits.length; h++) {
        var hide = CTRL[c] === ".chip" ? hits[h].parentElement : hits[h];
        if (hide && !(/^\s*(data[^.]*\.\s*)?source/i.test(hide.textContent || "") && CTRL[c] !== ".chip")) hide.style.setProperty("display", "none", "important"); // sources stay visible
      }
    }
    // cowbell: the decade buttons stay visible and clickable on the home page (clicking one stops the animation and lights that decade)
    // drop sentences that tell the reader to press, pick or click something that is no longer there
    var STRIP = {
      "mc-trend": [/Click a (dot|channel) to list that year, or pick a decade above\.\s*/],
    }[key];
    if (STRIP) {
      var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), tn;
      while ((tn = tw.nextNode())) {
        var rule = STRIP[0], rep = STRIP[1] || "";
        if (rule.test(tn.nodeValue)) tn.nodeValue = tn.nodeValue.replace(rule, rep);
      }
    }
    var KEEP = { "mp-pipes": ".pt-q, .leg, .replay", "pt-table": ".pt-q", "oil-baton": ".pt-q", "lpi-half": ".pt-q", "gpu-zipper": ".pt-q, .leg, #mode, #replay, #gloss", "xm-swans": ".pt-q, .leg", "ms-back": ".ctl, .leg", "slop-cups": ".key, #r", "bm-menu": ".pt-q, .leg, .ctl", "an-dots": ".ctl, #ch", "wc-score": ".pt-q, .leg", "wc-ladder": ".pt-q, .leg", "pk-morph": ".ctrl", "mn-dist": ".ctrl", "cc-map": ".slider, .ticks", "sq-map": "#sel", "tn-map": ".controls, .anim", "bb-stops": ".bb-chips", "bw-animals": ".controls", "uf-rate": ".controls", "cf-scatter": ".fp", "hk-dots": ".nB", "ap-map": ".dchips", "tc-year": ".replay .sl", "ut-ts": ".ctl", "cr-grid": ".cr-sort" };
    // clicks, taps and keys on the chart's buttons, inputs and marks do nothing here (hover tooltips and info icons still work)
    var block = function (ev) {
      var t = ev.target;
      if (!el.contains(t) || !t.closest) return;
      return; // house rule: every interactive feature works wherever the chart is shown (home, visual map, full page)
      if (VMK) return; // the visual map opens charts fully interactive
      if (KEEP[key] && t.closest(KEEP[key])) return; // the view controls and the time controls of a chart of the day work
      if (t.closest(".ii, a, .pf, [data-keep]")) return;
      if (key === "uf-rate" && t.closest("svg")) return; // a saucer opens the full page on that state
      if (key === "mc-trend" && t.closest(".chip")) return; // cowbell: the decade buttons work on the home page
      if (key === "da-skulls" && t.closest(".seg, #c2, .c2-side, .readout")) return; // skulls: the toggle and tap-to-highlight work on the home page
      if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return;
      if (t.closest("button, input, select, svg, [role=button], [tabindex]")) { ev.stopPropagation(); ev.preventDefault(); }
    };
    ["click", "mousedown", "pointerdown", "touchstart", "keydown", "change", "input"].forEach(function (n) { document.addEventListener(n, block, true); });
    // hide everything that is not on the path from <body> to the chart's card
    for (var n = el; n && n !== document.body; n = n.parentElement) {
      var p = n.parentElement;
      if (!p) break;
      for (var i = 0; i < p.children.length; i++) {
        var c = p.children[i];
        if (c !== n && !/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(c.tagName) && !/^(fixed|absolute)$/.test(getComputedStyle(c).position)) c.style.setProperty("display", "none", "important");
      }
      if (p !== document.body) p.classList.add("pug-embed-path");
    }
    var last = 0;
    // phones: a chart wider than the panel scrolls sideways, so say so (the full page's own hint is hidden here)
    if (VMK && innerWidth < 700) {
      var hint = function () {
        el.querySelectorAll("*").forEach(function (n) {
          if (n.__sw || n.closest("svg") || n.clientWidth < 200 || n.scrollWidth <= n.clientWidth + 8) return;
          var o = getComputedStyle(n).overflowX; if (o !== "auto" && o !== "scroll") return;
          n.__sw = 1; var d = document.createElement("div"); d.textContent = "Swipe sideways to see more \u2192";
          d.className = "pug-sw"; d.style.cssText = "font:600 11px/1.3 'JetBrains Mono',ui-monospace,monospace;color:#8a6f55;margin:0 0 4px;text-align:right";
          n.parentNode.insertBefore(d, n);
        });
        // the whole embedded page scrolls sideways (the chart is wider than the panel)
        if (!el.__sw0 && !el.querySelector(".pug-sw") && (el.scrollWidth > el.clientWidth + 8 || document.documentElement.scrollWidth > innerWidth + 8)) {
          el.__sw0 = 1; var g = document.createElement("div"); g.className = "pug-sw"; g.textContent = "Swipe sideways to see more \u2192";
          g.style.cssText = "font:600 11px/1.3 'JetBrains Mono',ui-monospace,monospace;color:#8a6f55;margin:0 0 4px;text-align:right;position:sticky;left:0;width:" + innerWidth + "px;box-sizing:border-box;padding-right:8px";
          el.insertBefore(g, el.firstChild);
        }
      };
      setTimeout(hint, 900); setTimeout(hint, 2800);
    }
    var measure = function () {
      var h = Math.ceil(el.getBoundingClientRect().bottom + (window.scrollY || 0));
      // iOS can lay text out larger than the first reading: never report less than what the card's own content needs
      var sh = el.getBoundingClientRect().top + (window.scrollY || 0) + el.scrollHeight;
      if (sh > h) h = Math.ceil(sh);
      if (h > 0 && Math.abs(h - last) > 1) { last = h; post(h); }
    };
    measure();
    if (window.ResizeObserver) { var ro = new ResizeObserver(measure); ro.observe(el); ro.observe(document.body); el.querySelectorAll("svg,.mx-scroll").forEach(function (n) { ro.observe(n); }); }
    window.addEventListener("load", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    setTimeout(measure, 600); setTimeout(measure, 2000); setTimeout(measure, 4500);
    window.dispatchEvent(new Event("resize"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();

  // a click inside the embed that would act on a hidden part of the page opens the full page instead
  window.pugOpenFull = function (query) {
    var url = location.pathname + (query ? "?" + query : "");
    window.open(url, "_blank", "noopener");
  };
})();
