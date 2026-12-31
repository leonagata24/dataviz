/* Counting: first vote logs <key>/wag or /meh; undo logs undo-<vote>; a switch logs switch-<from>-to-<to>.
   Net wags = wag - undo-wag - switch-wag-to-meh + switch-meh-to-wag (same for meh).
   Pug-flavored thumbs feedback ("Wag" / "Meh") for The Pugs' Data Viz Studies.
   Every page gets the floating paw thumbs up/down pill (the inline Wag wag / Meh buttons were retired Dec 25, 2026).
   Counts also go to Google Analytics as a pug_feedback dataLayer event. Counts go to GoatCounter as events (feedback/<key>/wag or /meh). No cookies; one vote per
   study per browser is remembered in localStorage (casual repeat guard only). */
(function () {
  var css = ".pf{--pf-bg:#F6EBDA;--pf-ink:#241B16;--pf-muted:#6F5B47;--pf-line:#E6D3B8;--pf-acc:#8A5A36;--pf-on:#241B16;--pf-onink:#F6EBDA}" +
    "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .pf{--pf-bg:#2A211B;--pf-ink:#F3E8D9;--pf-muted:#C3AE95;--pf-line:#3E3229;--pf-acc:#DDB07A;--pf-on:#E2C59B;--pf-onink:#17120E}}" +
    ":root[data-theme=dark] .pf{--pf-bg:#2A211B;--pf-ink:#F3E8D9;--pf-muted:#C3AE95;--pf-line:#3E3229;--pf-acc:#DDB07A;--pf-on:#E2C59B;--pf-onink:#17120E}" +
    ".pf{box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;background:var(--pf-bg);color:var(--pf-muted);border:1px solid var(--pf-line);border-radius:12px;padding:10px 14px;margin:28px auto;max-width:760px;font:13px/1.4 Sora,system-ui,sans-serif}" +
    ".pf.pf-in{margin:14px 0 0;max-width:none}" +
    ".pf-q{flex:1 1 220px;color:var(--pf-ink);font-weight:600}" +
    ".pf-b{display:flex;gap:8px}" +
    ".pf button{font:600 13px/1 Sora,system-ui,sans-serif;display:inline-flex;align-items:center;gap:7px;background:transparent;color:var(--pf-ink);border:1.5px solid var(--pf-line);border-radius:99px;padding:8px 14px;cursor:pointer;min-height:36px}" +
    ".pf button:hover,.pf button:focus-visible{border-color:var(--pf-acc);outline:none}" +
    ".pf button svg{width:16px;height:16px;fill:currentColor}" +
    ".pf button[aria-pressed=true]{background:var(--pf-on);color:var(--pf-onink);border-color:var(--pf-on)}" +
    ".pf.pf-done button:not([aria-pressed=true]){opacity:.45}" +
    ".pf-t{width:100%;color:var(--pf-muted)}" +
    ".pf.pf-fl{position:fixed;z-index:60;right:max(12px,env(safe-area-inset-right));bottom:calc(max(12px,env(safe-area-inset-bottom)) + var(--pf-lift,0px));width:auto;max-width:none;margin:0;padding:5px 7px;gap:2px;border-radius:99px;flex-wrap:nowrap;box-shadow:0 4px 16px rgba(0,0,0,.28)}" +
    ".pf-fl .pf-b{gap:2px}.pf-fl button{border:0;padding:5px 7px;gap:0}.pf-fl button svg{width:28px;height:28px}.pf-fl.pf-done button:not([aria-pressed=true]){opacity:.4}" +
    ".pf-fl .pf-t{position:absolute;right:calc(100% + 8px);bottom:50%;transform:translateY(50%);width:max-content;max-width:220px;background:var(--pf-bg);color:var(--pf-ink);border:1px solid var(--pf-line);border-radius:10px;padding:7px 11px;font-size:12.5px;line-height:1.35;box-shadow:0 4px 14px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:opacity .2s}.pf-fl .pf-t.on{opacity:1}" +
    ".pf.pf-sc{--pf-bg:#2A211B;--pf-ink:#F3E8D9;--pf-muted:#C3AE95;--pf-line:#3E3229;--pf-acc:#DDB07A;--pf-on:#E2C59B;--pf-onink:#17120E;position:relative;width:auto;max-width:none;margin:0;padding:5px 7px;gap:2px;border-radius:99px;flex-wrap:nowrap;flex:none}" +
    ".pf-sc .pf-b{gap:2px}.pf-sc button{border:0;padding:5px 7px;gap:0}.pf-sc button svg{width:26px;height:26px}.pf-sc.pf-done button:not([aria-pressed=true]){opacity:.4}" +
    ".pf-sc .pf-t{position:absolute;right:0;bottom:calc(100% + 8px);width:max-content;max-width:200px;background:var(--pf-bg);color:var(--pf-ink);border:1px solid var(--pf-line);border-radius:10px;padding:7px 11px;font-size:12.5px;line-height:1.35;box-shadow:0 4px 14px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:opacity .2s;z-index:5}.pf-sc .pf-t.on{opacity:1}" +
    "body.open .pf-fl.pf-onmap{display:none}.pf-pad{padding-bottom:72px}";
  var paw = '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="16" rx="5.5" ry="4.6"/><ellipse cx="5.2" cy="10" rx="2.2" ry="2.8"/><ellipse cx="9.5" cy="5.8" rx="2.2" ry="2.9"/><ellipse cx="14.5" cy="5.8" rx="2.2" ry="2.9"/><ellipse cx="18.8" cy="10" rx="2.2" ry="2.8"/></svg>';
  var up = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/><g fill="var(--pf-bg)"><ellipse cx="14" cy="16.6" rx="2.9" ry="2.3"/><ellipse cx="10.9" cy="12.6" rx="1.05" ry="1.4"/><ellipse cx="13.2" cy="11" rx="1.05" ry="1.4"/><ellipse cx="15.7" cy="11.4" rx="1.05" ry="1.4"/><ellipse cx="17.7" cy="13" rx="1" ry="1.3"/></g></svg>';
  var down = up.replace("<svg ", '<svg style="transform:scaleY(-1)" ');
  var flat = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18v2.4H3z"/></svg>';
  var msg = { wag: "Tail wag logged. The pugs thank you.", meh: "Noted. The pugs will try harder." };
  function get(k) { try { return localStorage.getItem("pugfb:" + k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem("pugfb:" + k, v); } catch (e) {} }
  function mount(host, key, inline, q, fl) {
    if (!host || host.querySelector(".pf")) return;
    if (!document.getElementById("pf-css")) { var s = document.createElement("style"); s.id = "pf-css"; s.textContent = css; document.head.appendChild(s); }
    var box = document.createElement("div");
    box.className = "pf" + (inline ? " pf-in" : "");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Feedback");
    box.innerHTML = '<span class="pf-q">' + (q || "Did this one earn a tail wag?") + '</span><span class="pf-b"><button type="button" data-v="wag" aria-pressed="false">' + paw + 'Wag wag</button><button type="button" data-v="meh" aria-pressed="false">' + flat + 'Meh</button></span><span class="pf-t" role="status" aria-live="polite"></span>';
    if (fl) {
      box.className = "pf " + (fl === "scene" ? "pf-sc" : "pf-fl");
      box.innerHTML = '<span class="pf-b"><button type="button" data-v="wag" aria-pressed="false" aria-label="Wag wag: I liked this page" title="Wag wag">' + up + '</button><button type="button" data-v="meh" aria-pressed="false" aria-label="Meh: this page could be better" title="Meh">' + down + '</button></span><span class="pf-t" role="status"></span>';
    }
    var note = box.querySelector(".pf-t");
    var tmr;
    function show(v) {
      box.classList.toggle("pf-done", !!v);
      box.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === v ? "true" : "false"); });
      note.textContent = v ? msg[v] + (fl ? "" : " Tap again to undo or switch.") : "";
      if (fl) { note.classList.toggle("on", !!v); clearTimeout(tmr); if (v) tmr = setTimeout(function () { note.classList.remove("on"); }, 2600); }
    }
    function log(name, label) {
      try {
        if (window.goatcounter && window.goatcounter.count)
          window.goatcounter.count({ path: "feedback/" + key + "/" + name, title: label + ": " + key, event: true });
      } catch (err) {}
      // Google Analytics (through Tag Manager): one custom event per click. In Tag Manager, a Custom Event trigger
      // named pug_feedback fires a GA4 event tag that sends feedback_study, feedback_vote and feedback_action.
      try {
        var act = name.indexOf("undo-") === 0 ? "undo" : name.indexOf("switch-") === 0 ? "switch" : "vote";
        var vote = act === "undo" ? name.slice(5) : act === "switch" ? name.split("-to-")[1] : name;
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "pug_feedback", feedback_study: key, feedback_vote: vote, feedback_action: act, feedback_detail: name });
      } catch (err) {}
    }
    var cur = get(key) || "";
    if (cur) show(cur);
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-v]");
      if (!b) return;
      var v = b.dataset.v, prev = cur;
      if (prev === v) { cur = ""; put(key, ""); show(""); log("undo-" + v, "Undo " + v); return; }
      cur = v; put(key, v); show(v);
      if (!prev) log(v, v === "wag" ? "Wag" : "Meh");
      else log("switch-" + prev + "-to-" + v, "Switch " + prev + " to " + v);
    });
    host.appendChild(box);
  }
  window.pugFeedbackScene = function (host, key) { mount(host, key, false, null, "scene"); };
  window.pugFeedbackFloat = function (key) { mount(document.body, key, false, null, true); };
  if (!/[?&]potd=/.test(location.search) && window.top === window && !document.documentElement.hasAttribute("data-pf-scenes")) {
    var parts = location.pathname.replace(/^\/dataviz\//, "/").replace(/index\.html$/, "").split("/").filter(Boolean);
    var key = parts.length ? parts.join("/") : "home";
    var go = function () {
      mount(document.body, key, false, null, true);
      var f = document.querySelector(".pf-fl"), hasMap = document.querySelector(".mz");
      if (f && hasMap) f.classList.add("pf-onmap"); if (f && hasMap) f.style.setProperty("--pf-lift", "calc(var(--fh, 0px) + 32px)");
      if (!hasMap) document.body.classList.add("pf-pad");
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
  }
})();
