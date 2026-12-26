/* The Pugs' Data Viz Studies: shared study-page header behavior.
   - adds an "About this site" link to the right of the site name
   - folds the credits (AI note, project, article, data) behind a "Sources and credits" button; collapsed by default.
   Loaded by every Words page, human page and the About page. */
(function () {
  if (/[?&]potd=/.test(location.search) || window.top !== window) return;
  var st = document.createElement("style");
  st.textContent =
    ".pug-hdr .pug-about{font-weight:600;font-size:12px;white-space:nowrap;opacity:.9}" +
    ".pug-hdr .pug-more{font:600 11.5px/1 'Sora',system-ui,sans-serif;color:var(--pug-ink,inherit);background:transparent;border:1px solid var(--pug-line,rgba(127,127,127,.4));border-radius:99px;padding:6px 11px;min-height:30px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;margin-left:auto}" +
    ".pug-hdr .pug-more::after{content:'\\25BE';font-size:10px;transition:transform .15s}" +
    ".pug-hdr .pug-more[aria-expanded=true]::after{transform:rotate(180deg)}" +
    ".pug-hdr .pug-more:focus-visible,.pug-hdr .pug-about:focus-visible{outline:2px solid #ffb347;outline-offset:2px}" +
    ".pug-hdr.pug-c .pug-fold{display:none!important}" +
    ".pug-hdr.pug-c + .disclaimer{display:none}";
  document.head.appendChild(st);
  function go() {
    var h = document.querySelector(".pug-hdr");
    if (!h || h.getAttribute("data-pugc")) return;
    h.setAttribute("data-pugc", "1");
    var home = h.querySelector(".pug-home");
    if (home && !h.querySelector(".pug-about")) {
      var a = document.createElement("a");
      a.className = "pug-about"; a.textContent = "About this site";
      a.href = home.getAttribute("href").replace(/\/?$/, "/") + "about/";
      home.insertAdjacentElement("afterend", a);
    }
    var wk = null;
    Array.prototype.forEach.call(h.children, function (c) {
      if (c.classList.contains("pug-home") || c.classList.contains("pug-about")) return;
      if (!wk && c.tagName === "SPAN" && !c.classList.contains("pug-ai") && c.querySelector("b")) { wk = c; return; }
      c.classList.add("pug-fold");
    });
    if (!h.querySelector(".pug-fold")) return; // nothing to fold
    var b = document.createElement("button");
    b.type = "button"; b.className = "pug-more"; b.setAttribute("aria-expanded", "false");
    b.textContent = "Sources and credits";
    b.addEventListener("click", function () {
      var open = h.classList.toggle("pug-c") === false;
      b.setAttribute("aria-expanded", String(open));
    });
    h.appendChild(b);
    h.classList.add("pug-c");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
