/* Words | Visual switch for a study page. Visual (the 3D chart map in ./visual/) is the default view;
   a visitor who picked Words on this device stays on Words. Loaded synchronously in the page <head>. */
(function () {
  var q = location.search;
  if (/[?&]potd=/.test(q)) return; // home-page embeds never redirect or show the switch
  var pref = "visual";
  try { pref = localStorage.getItem("pug-view") || "visual"; } catch (e) {}
  if (!/[?&]view=/.test(q) && pref !== "words") { location.replace("visual/" + location.search + location.hash); return; }
  var css = document.createElement("style");
  css.textContent = ".vtog{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin:10px 0 0;font-family:'Sora',system-ui,sans-serif}" +
    ".vtog .seg{display:inline-flex;background:var(--panel,#fbf8f2);border:1px solid var(--line,rgba(127,127,127,.35));border-radius:99px;padding:3px;gap:2px}" +
    ".vtog .seg a{font:600 12px/1 'Sora',system-ui,sans-serif;color:var(--fg,#231b13);text-decoration:none;border-radius:99px;padding:8px 14px;min-height:32px;display:inline-flex;align-items:center}" +
    ".vtog .seg a[aria-current=page]{background:var(--fg,#231b13);color:var(--bg,#efeae1)}" +
    ".vtog .seg a:focus-visible{outline:2px solid #ffb347;outline-offset:2px}" +
    ".vtog .note{font-size:12px;color:var(--muted,#66594a);line-height:1.4}" +
    "@media (max-width:480px){.vtog .seg{max-width:100%}.vtog .seg a{padding:8px 6px;font-size:11.5px;flex:1 1 auto;justify-content:center}}";
  document.head.appendChild(css);

  document.addEventListener("DOMContentLoaded", function () {
    var h = document.querySelector(".pug-hdr");
    if (!h || document.querySelector(".vtog")) return;
    var d = document.createElement("div");
    d.className = "vtog";
    d.innerHTML = '<span class="seg" role="group" aria-label="Page view"><a href="./?view=words" aria-current="page" id="go-w">Words</a><a href="visual/?view=questions" id="go-q">Questions</a><a href="visual/" id="go-v">Visual</a>' + '<a href="../beauty/">Beauty</a>' + '<a href="' + (/\/(ai-workslop|big-mac|himalayan-climbing|fastest-cars|global-gdp-ranks)\//.test(location.pathname) ? 'human/' : /\/(tourism-nights|pisa-2025)\//.test(location.pathname) ? '../quadrants/human/' : '../map/?view=human') + '">Human</a>' + '</span><span class="note"><b>Words</b> has detailed explanations. <b>Questions</b> is a question-led way in, then a quiz on each study’s points. <b>Visual</b> is mostly charts and headlines. <b>Beauty</b> is a few charts shown full screen. <b>Human</b> goes beyond the data into broader strategic reflections.</span>';
    h.parentNode.insertBefore(d, h.nextSibling);
    // Take colors from the page itself so the pill is readable on any theme, light or dark.
    try {
      var cs = getComputedStyle(document.body), fg = cs.color, bg = cs.backgroundColor;
      if (!bg || /rgba\(.*,\s*0\)$|transparent/.test(bg)) bg = getComputedStyle(document.documentElement).backgroundColor;
      var n = (fg.match(/[\d.]+/g) || [35, 27, 19]).map(Number), lum = (0.299 * n[0] + 0.587 * n[1] + 0.114 * n[2]);
      if (!bg || /rgba\(.*,\s*0\)$|transparent/.test(bg)) bg = lum > 140 ? "#10171A" : "#fbf8f2";
      d.style.setProperty("--fg", fg); d.style.setProperty("--bg", bg); d.style.setProperty("--panel", bg);
      d.style.setProperty("--muted", "color-mix(in srgb, " + fg + " 72%, transparent)");
    } catch (e) {}
    d.querySelector("#go-v").addEventListener("click", function () { try { localStorage.setItem("pug-view", "visual"); } catch (e) {} });
    d.querySelector("#go-q").addEventListener("click", function () { try { localStorage.setItem("pug-view", "visual"); } catch (e) {} });
    d.querySelector("#go-w").addEventListener("click", function () { try { localStorage.setItem("pug-view", "words"); } catch (e) {} });
  });
})();
