/* Visual map engine for The Pugs' Data Viz Studies.
   A study's visual/index.html sets window.VMAP = {title, eyebrow, nodes:[{id,key,short,title,sub,src,wait?}], edges:[[a,b,strength,label]]}
   and loads this file. Charts are floating panels in 3D (three.js); a chart opens as the live card of the study page (?potd=key). */
(function () {
"use strict";
const CFG = window.VMAP;
const HMODE = !!CFG.humanView; /* the home map's Human view: the studies that have a human page */
const QMODE = /[?&]view=questions/.test(location.search) && !!window.PugQuiz; /* the Questions view: the quiz instead of the map */
let bgm = null;
if (CFG.bg && !CFG.home) { const st = document.createElement("style"); st.textContent = "html,body{background-image:url(\"" + CFG.bg.img + "\") !important;background-position:" + (CFG.bg.pos || "center") + " !important;background-size:" + (CFG.bg.size || "cover") + " !important}" + (CFG.bg.mpos || CFG.bg.msize ? "@media (max-width:700px){html,body{background-position:" + (CFG.bg.mpos || CFG.bg.pos || "center") + " !important;background-size:" + (CFG.bg.msize || CFG.bg.size || "cover") + " !important}}" : ""); document.head.appendChild(st); }
if (CFG.home) document.documentElement.classList.add("home-map");
if (HMODE) document.documentElement.classList.add("human-map");
document.body.insertAdjacentHTML("afterbegin", `
${CFG.home ? `<header class="hdr"><div class="hlogo"><a class="hlpic" href="../"><img src="../pug-rock.png" alt=""></a><span class="ht"><span class="hlrow"><a class="hltit" href="../"><b>The Pugs’ Data Viz Studies</b></a><a class="habout" href="../about/">About this site</a></span><i class="htag"><strong>The Pug factor:</strong> the right amount of random thinking and creativity that makes life and data a lot more interesting.</i></span></div><span class="hnote">${CFG.homeNote || ""}</span><span class="hview" role="group" aria-label="Home page view"><a href="../map/" id="vvis"${QMODE || HMODE ? "" : ' aria-current="page"'}>Visual</a><a href="../?view=cards" id="vcards" onclick="try{localStorage.setItem('pug-home-view','cards')}catch(e){}">Words</a><a href="../map/?view=questions" id="vq"${QMODE ? ' aria-current="page"' : ""}>Questions</a><a href="../map/?view=human" id="vhum"${HMODE ? ' aria-current="page"' : ""}>Human</a></span></header>` : `<div class="bar">
  <a class="home" href="https://leonagata24.github.io/dataviz/">The Pugs’ Data Viz Studies</a><a class="habout" href="../../about/">About this site</a>
  <span class="ttl"><b>${CFG.title}</b> · ${CFG.eyebrow}</span>
  ${CFG.home ? `<div class="vt"><span class="note">${CFG.homeNote || ""}</span></div>` : `<div class="vt">
    <span class="seg" role="group" aria-label="Page view"><a href="./"${QMODE ? "" : ' aria-current="page"'}>Visual</a><a href="../" id="go-words">Words</a><a href="./?view=questions"${QMODE ? ' aria-current="page"' : ""}>Questions</a><a href="${CFG.human || "../../map/?view=human"}">Human</a></span>
    <span class="note"><b>Visual</b> is mostly charts and headlines. <b>Words</b> has detailed explanations. <b>Questions</b> is a question-led way in, then a quiz on each study’s points. <b>Human</b> goes beyond the data into broader strategic reflections.</span>
  </div>`}
</div>
${CFG.summary && !CFG.home ? `<details class="sum" id="sum"><summary>About this study</summary><span>${CFG.summary}</span></details>` : ""}`}

${CFG.home ? `<div class="mtools" id="mtools"><div class="msearch"><input id="msq" type="search" placeholder="Search studies and charts…" aria-label="Search studies and charts" autocomplete="off" spellcheck="false"><ul id="mres" class="mres" hidden></ul></div><div class="mchips" id="mchips" role="group" aria-label="Zoom to a theme"></div></div>` : ""}
${CFG.footer ? `<footer class="hfoot">${CFG.footer}</footer>` : ""}
<div class="mz" role="group" aria-label="Zoom the map"><button type="button" id="mzin" aria-label="Zoom the map in">+</button><button type="button" id="mzout" aria-label="Zoom the map out">−</button><button type="button" id="mzfit" aria-label="Reset the map view">⟲</button>${'<button type="button" class="lbl" id="mzlab" aria-pressed="false" aria-label="Show or hide the labels on the connectors">Labels</button>'}</div>
${CFG.home ? "" : `<div class="bgcredit">${CFG.bg ? CFG.bg.credit : "Background photo: Hana Nagata, Fort Funston pioneer explorer"}</div>`}
<canvas id="scene" tabindex="0" aria-label="A 3D map of ${CFG.nodes.length} charts. Drag to turn it, scroll or pinch to zoom, press a chart to open it."></canvas>
<div class="tip" id="tip"></div>
<p class="hint" id="hint">${innerWidth < 700 ? "Drag to turn · pinch to zoom · tap a chart" : "Drag to turn the map · scroll or pinch to zoom · tap a chart to open it"}</p>
<nav class="sr" id="srlist" aria-label="Charts"></nav>
<div id="fallback"><ul id="fblist"></ul></div>
<div class="ov" id="ov" role="dialog" aria-modal="true" aria-labelledby="ov-h">
  <div class="panel">
    <div class="ph"><button type="button" class="back" id="back">${CFG.backLabel || "← Back to map"}</button><span class="where" id="where"></span><a class="go" id="go" hidden></a></div>
    <p class="ctx" id="ctx" hidden></p>
    <div class="alts" id="alts" role="group" aria-label="Choose a view" hidden></div>
    <h1 id="ov-h"></h1>
    <p class="sub" id="ov-sub"></p>
    <div class="zoom" id="zoom" role="group" aria-label="Zoom the chart"><span class="act" id="act"></span><span>Zoom</span><button type="button" id="zout" aria-label="Zoom out">−</button><button type="button" id="zfit" aria-label="Fit to screen">Fit</button><button type="button" id="zin" aria-label="Zoom in">+</button></div>
    <div class="frame"><iframe id="fr" title=""></iframe></div>
    <div class="foot"><p class="src" id="ov-src"></p><div class="rel" id="rel"><h2>Linked on the map to</h2><ul id="rel-l"></ul></div></div>
  </div>
</div>`);
/* Optional video (CFG.video = {id, title, label}). Tablets and larger: a small player docked bottom left (collapsible).
   Phones: just a small "Watch" pill; the player is only created when it is tapped, and opens in a sheet that closes again. */
if (CFG.video && !CFG.home) {
  const v = CFG.video, phone = innerWidth < 768, d = document.createElement("aside"); d.className = "vdock" + (phone ? " phone" : ""); d.setAttribute("aria-label", "Video");
  const ttl = (v.title || "Video").replace(/"/g, "&quot;"), frame = () => `<iframe title="${ttl}" src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0&modestbranding=1&playsinline=1" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  if (!phone) {
    d.innerHTML = `<button type="button" class="vtog" aria-expanded="true" aria-controls="vdbody"><span>${v.label || "Watch"}</span><i aria-hidden="true">−</i></button><div class="vbody" id="vdbody">${frame().replace("<iframe", '<iframe loading="lazy"')}</div>`;
    const tg = d.querySelector(".vtog"), bd = d.querySelector(".vbody"), ic = tg.querySelector("i");
    tg.addEventListener("click", () => { const on = tg.getAttribute("aria-expanded") !== "true"; tg.setAttribute("aria-expanded", on); bd.hidden = !on; ic.textContent = on ? "−" : "+"; });
  } else {
    d.innerHTML = `<button type="button" class="vtog" aria-expanded="false" aria-controls="vdbody"><span>\u25B6 ${v.label || "Watch"}</span></button><div class="vbody" id="vdbody" hidden></div>`;
    const tg = d.querySelector(".vtog"), bd = d.querySelector(".vbody");
    tg.addEventListener("click", () => {
      const on = tg.getAttribute("aria-expanded") !== "true"; tg.setAttribute("aria-expanded", on); bd.hidden = !on; d.classList.toggle("openv", on); document.body.classList.toggle("vplay", on); [30, 250, 700].forEach((t) => setTimeout(() => typeof placeSum === "function" && placeSum(), t));
      tg.firstElementChild.textContent = on ? "\u2715 Close" : "\u25B6 " + (v.label || "Watch");
      bd.innerHTML = on ? frame() : "";
    });
  }
  document.body.appendChild(d);
}
if (!CFG.home) { try { localStorage.setItem("pug-view", "visual"); } catch (e) {} document.getElementById("go-words").addEventListener("click", () => { try { localStorage.setItem("pug-view", "words"); } catch (e) {} }); }
if (QMODE) { initMusic(); PugQuiz.page(CFG); return; }
const PW = CFG.home ? 5.2 : 4.6, PH = PW / 2; /* chart width in world units, and half of it */
const NODES = CFG.nodes; NODES.forEach((n) => { n.img = n.img || n.id; });
const EDGES = CFG.edges.map((e) => [e[0], e[1], e[2], e[3], e[4]]);
const byId = {}; NODES.forEach((n, i) => { n.i = i; byId[n.id] = n; });
EDGES.forEach((e) => { e.a = byId[e[0]]; e.b = byId[e[1]]; e.s = e[2]; e.label = e[3]; e.short = e[4] || e[3]; });
NODES.forEach((n) => { n.links = EDGES.filter((e) => e.a === n || e.b === n).map((e) => ({ other: e.a === n ? e.b : e.a, label: e.short, s: e.s })).sort((x, y) => y.s - x.s); });

/* Layout: a small spring simulation in 3D. Strong links get short springs, every chart pushes the others away. Fixed seed, so the map is the same every visit. */
function layout() {
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - .5; };
  const P = NODES.map(() => new THREE.Vector3(rnd() * 12, rnd() * 12, rnd() * 12));
  const SP = CFG.spread || 1, rest = (s) => (4.8 + (1 - s) * 6) * SP;
  for (let it = 0; it < 900; it++) {
    const F = P.map(() => new THREE.Vector3());
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const d = P[i].clone().sub(P[j]), L = Math.max(d.length(), .01), f = 16 * SP * SP / (L * L);
      d.multiplyScalar(f / L); F[i].add(d); F[j].sub(d);
    }
    EDGES.forEach((e) => {
      const d = P[e.b.i].clone().sub(P[e.a.i]), L = Math.max(d.length(), .01), k = .06 + .1 * e.s, f = (L - rest(e.s)) * k;
      d.multiplyScalar(f / L); F[e.a.i].add(d); F[e.b.i].sub(d);
    });
    P.forEach((p, i) => { F[i].addScaledVector(p, -.012 / SP); p.add(F[i].multiplyScalar(.5)); });
  }
  const c = P.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / P.length);
  P.forEach((p, i) => { p.sub(c); NODES[i].pos = p; });
  if (CFG.positions) NODES.forEach((n) => { const q = CFG.positions[n.id]; if (q) n.pos = new THREE.Vector3(q[0], q[1], q[2]); });
  if (!CFG.home) ringOrder();
}

/* The middle of the picture stays clear (the background has something to see there). On a study map the charts sit on a ring around it:
   the spring layout only decides the ORDER around the ring, so linked charts stay neighbours. The ring is sized to the screen. */
const ZONE = { x: 0, y: 0, a: 0, b: 0, on: true, fade: false }; // fade: false = charts never disappear; the layout only starts with a clear center
function zoneBox() {
  const W = innerWidth, H = innerHeight, ph = W <= 700;
  ZONE.x = W * .5; ZONE.y = H * (ph ? .52 : .51); ZONE.a = Math.max(72, Math.min(150, W * .11)); ZONE.b = ph ? Math.max(50, Math.min(62, H * .08)) : Math.max(55, Math.min(96, H * .1));
}
function ringMargin() { /* pixels kept free above and below the ring: the title bar with the About pill, or the hint line, whichever is taller */
  const b = document.querySelector(".bar"), m = document.querySelector(".sum"), top = Math.max(b ? b.getBoundingClientRect().bottom : 60, m ? m.getBoundingClientRect().bottom : 0);
  return Math.max(top + 6, 56);
}
function ringOrder() {
  ZONE.flat = false; const e = axes(); NODES.forEach((n) => { n.ang = Math.atan2(n.pos.dot(e[1]), n.pos.dot(e[0])); });
  NODES.slice().sort((p, q) => p.ang - q.ang).forEach((n, i) => { n.slot = i; });
  ZONE.flat = true; ringPlace();
}
function ringPlace() {
  const N = NODES.length; if (!N || CFG.home) return; zoneBox();
  const vw = innerWidth, vh = Math.max(260, 2 * Math.min(ZONE.y - ringMargin(), innerHeight - 56 - ZONE.y)), asp = vw / vh, port = asp < 1;
  const fa = ZONE.a / vw, fb = ZONE.b / vh, gap = .75;
  const hh = NODES.map((n) => PH * (n.aspect || .8) * (n.sz || 1)), hwA = NODES.map((n) => PH * (n.sz || 1)), mh = Math.max.apply(null, hh), hwm = Math.max.apply(null, hwA);
  const lin = (n, a, b) => Array.from({ length: n }, (_, i) => (n === 1 ? (a + b) / 2 : a + (b - a) * i / (n - 1)));
  /* A frame: a row along the top, a row along the bottom, the rest down the two sides, so the corners are used and the middle stays open.
     Every split of the charts into those four runs is tried, and the one that lets the charts print largest on this screen wins. */
  function solve(nT, nB, nR, nL) {
    for (let k = 1; k < 90; k += .12) {
      const Y = k, X = k * Math.max(asp, port ? .6 : asp), P = [];
      lin(nT, -X, X).forEach((x) => P.push([x, Y]));
      lin(nR + 2, Y, -Y).slice(1, -1).forEach((y) => P.push([X, y]));
      lin(nB, X, -X).forEach((x) => P.push([x, -Y]));
      lin(nL + 2, -Y, Y).slice(1, -1).forEach((y) => P.push([-X, y]));
      const Wt = 2 * (X + hwm), Ht = 2 * (Y + mh), za = fa * Wt, zb = fb * Ht; let ok = true;
      for (let a = 0; a < N && ok; a++) {
        if (Math.hypot(Math.max(Math.abs(P[a][0]) - hwA[a], 0) / za, Math.max(Math.abs(P[a][1]) - hh[a], 0) / zb) < 1.3) ok = false;
        for (let b = a + 1; b < N && ok; b++) if (Math.abs(P[a][0] - P[b][0]) < hwA[a] + hwA[b] + gap && Math.abs(P[a][1] - P[b][1]) < hh[a] + hh[b] + gap) ok = false;
      }
      if (ok) return { P, score: Math.min(vw / Wt, vh / Ht) };
    }
    return null;
  }
  let best = null;
  for (let nT = 1; nT <= N; nT++) for (let nB = Math.max(1, nT - 1); nB <= nT && nT + nB <= N; nB++) {
    const side = N - nT - nB; if (N > 3 && nT < 2) continue;
    for (let nR = Math.floor(side / 2); nR <= Math.ceil(side / 2); nR++) {
      const r = solve(nT, nB, nR, side - nR); if (r && (!best || r.score > best.score + 1e-9)) best = r;
    }
  }
  const P = best.P;
  NODES.forEach((n) => { const q = P[n.slot]; n.pos = new THREE.Vector3(q[0], q[1], 0); if (n.base) n.base.copy(n.pos); });
  if (typeof EDGES !== "undefined" && EDGES.length && EDGES[0].cyl) EDGES.forEach(placeEdge);
}

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const dark = matchMedia("(prefers-color-scheme: dark)").matches;
const $ = (s) => document.querySelector(s);
const canvas = $("#scene");
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { renderer = null; }

/* plain list of the charts: for keyboard and screen-reader users, and if WebGL is missing */
function buildLists() {
  NODES.forEach((n) => {
    ["#srlist", "#fblist"].forEach((sel) => {
      const host = $(sel), el = document.createElement(sel === "#fblist" ? "li" : "div");
      const b = document.createElement("button"); b.type = "button"; b.className = sel === "#fblist" ? "chip" : "";
      b.innerHTML = sel === "#fblist" ? `${n.title}<i>${n.sub}</i>` : n.title; b.addEventListener("click", () => openNode(n, true));
      el.appendChild(b); host.appendChild(el);
    });
  });
}
buildLists();
layout();

let scene, camera, controls, planes = [], meshGroup, home = { pos: null, target: null }, current = null, tween = null, hovered = null;
function textureFor(n) {
  const cv = document.createElement("canvas"), W = 1100, pad = 40, cw = W - pad * 2;
  const ctx = cv.getContext("2d"), paper = dark ? "#231c17" : "#FBF5EA", ink = dark ? "#F3E8D9" : "#241B16", line = dark ? "#3E3229" : "#E6D3B8";
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const img = new Image();
  const draw = (im) => {
    ctx.font = "700 52px Sora, system-ui, sans-serif";
    const words = n.title.split(" "), lines = []; let cur = "";
    words.forEach((w) => { const t = cur ? cur + " " + w : w; if (ctx.measureText(t).width > cw && cur) { lines.push(cur); cur = w; } else cur = t; }); lines.push(cur);
    const ih = im ? Math.round(cw * im.naturalHeight / im.naturalWidth) : 400, hh = pad + lines.length * 64 + 18, H = hh + ih + pad;
    cv.width = W; cv.height = H;
    ctx.fillStyle = paper; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(0, 0, W, H, 36) : ctx.rect(0, 0, W, H); ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = line; ctx.stroke();
    ctx.fillStyle = ink; ctx.font = "700 52px Sora, system-ui, sans-serif"; ctx.textBaseline = "top";
    lines.forEach((l, k) => ctx.fillText(l, pad, pad + k * 64));
    if (im) ctx.drawImage(im, pad, hh, cw, ih);
    tex.needsUpdate = true; n.aspect = H / W; n.sz = Math.min(1, 1 / n.aspect); /* a tall chart is drawn narrower, so none of them runs away with the screen */
    if (n.mesh) { n.mesh.scale.set(n.sz, n.aspect * n.sz, 1); refit(); }
  };
  n.aspect = .8; draw(null);
  img.onload = () => draw(img); img.src = `${n.img}-${dark ? "dark" : "light"}.webp?v=2`;
  (document.fonts && document.fonts.load ? document.fonts.load("700 52px Sora").then(() => draw(img.complete && img.naturalWidth ? img : null)).catch(() => {}) : 0);
  return tex;
}
function clusterSprite(text) {
  const cv = document.createElement("canvas"); cv.width = 900; cv.height = 140; const c = cv.getContext("2d");
  c.font = "700 64px Sora, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.lineWidth = 12; c.strokeStyle = "#15100c"; c.strokeText(text, 450, 72); c.fillStyle = "#F3E8D9"; c.fillText(text, 450, 72);
  const t = new THREE.CanvasTexture(cv), sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false }));
  sp.scale.set(4.6, 4.6 * 140 / 900, 1); sp.renderOrder = 6; return sp;
}
function labelSprite(text) {
  const font = "500 42px 'JetBrains Mono', ui-monospace, monospace", m = document.createElement("canvas").getContext("2d"); m.font = font;
  const CW = Math.max(520, Math.min(1500, Math.ceil(m.measureText(text).width + 70))), cv = document.createElement("canvas"); cv.width = CW; cv.height = 96;
  const c = cv.getContext("2d"); c.font = font;
  const w = Math.min(CW - 20, c.measureText(text).width + 56);
  c.fillStyle = "rgba(21,16,12,.88)"; c.strokeStyle = "#E2C59B"; c.lineWidth = 3;
  const x = (CW - w) / 2; c.beginPath(); c.roundRect ? c.roundRect(x, 12, w, 72, 36) : c.rect(x, 12, w, 72); c.fill(); c.stroke();
  c.fillStyle = "#F3E8D9"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, CW / 2, 49);
  const t = new THREE.CanvasTexture(cv), sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false }));
  const LK = innerWidth <= 700 ? 1.3 : 1.2; sp.scale.set(LK * 2.6 * CW / 520, LK * 2.6 * 96 / 520, 1); return sp;
}
function placeEdge(e) {
  const full = e.b.pos.clone().sub(e.a.pos), trim = Math.min(2.6, full.length() * .3), u = full.clone().normalize();
  const a = e.a.pos.clone().addScaledVector(u, trim), b = e.b.pos.clone().addScaledVector(u, -trim), dir = b.clone().sub(a), len = dir.length();
  e.len = len; e.dirv = dir.clone().normalize(); e.cyl.scale.set(e.r, len, e.r); e.cyl.position.copy(a).add(b).multiplyScalar(.5); if (!CFG.home) e.cyl.position.z = -.12; /* behind the charts */
  e.cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); e.lab.position.copy(e.cyl.position);
}
function build() {
  scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x15100c, 40, 130);
  camera = new THREE.PerspectiveCamera(42, 1, .1, 200);
  meshGroup = new THREE.Group(); scene.add(meshGroup);
  NODES.forEach((n) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PW), new THREE.MeshBasicMaterial({ map: textureFor(n), transparent: true }));
    m.scale.set(n.sz || 1, n.aspect * (n.sz || 1), 1); m.position.copy(n.pos); m.userData.n = n; n.mesh = m; n.base = n.pos.clone(); meshGroup.add(m); planes.push(m);
  });
  EDGES.forEach((e) => {
    const r = .008 + .03 * e.s, col = new THREE.Color().setHSL(.1, .75, .45 + .15 * e.s);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 10, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .3 + .5 * e.s, depthWrite: false }));
    e.r = r; scene.add(cyl);
    const sp = labelSprite(e.label); sp.renderOrder = 5; scene.add(sp);
    e.cyl = cyl; e.lab = sp; e.op = cyl.material.opacity; placeEdge(e);
  });
  fitHome(true);
  controls = new THREE.OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = .08; controls.enablePan = false; controls.rotateSpeed = .7; controls.zoomSpeed = .8;
  controls.minDistance = 4; controls.maxDistance = 38; controls.autoRotate = !reduce; controls.autoRotateSpeed = .45;
    camera.position.copy(home.pos); controls.target.copy(home.target);
  resize();
}
/* Frame the whole map: look straight at the plane the charts spread over most, with the longest side across the longer side of the screen. */
const home0 = { target: new THREE.Vector3(), pos: new THREE.Vector3() };
function axes() {
  if (!CFG.home && ZONE.flat) { const L = innerWidth >= innerHeight; return L ? [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)] : [new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 1)]; }
  const C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; NODES.forEach((n) => { const v = [n.pos.x, n.pos.y, n.pos.z]; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[i][j] += v[i] * v[j]; });
  const mul = (v) => new THREE.Vector3(C[0][0] * v.x + C[0][1] * v.y + C[0][2] * v.z, C[1][0] * v.x + C[1][1] * v.y + C[1][2] * v.z, C[2][0] * v.x + C[2][1] * v.y + C[2][2] * v.z);
  let e1 = new THREE.Vector3(1, .3, .2); for (let i = 0; i < 60; i++) e1 = mul(e1).normalize();
  let e2 = new THREE.Vector3(.2, 1, .3); for (let i = 0; i < 60; i++) { e2 = mul(e2); e2.sub(e1.clone().multiplyScalar(e2.dot(e1))).normalize(); }
  return [e1, e2, new THREE.Vector3().crossVectors(e1, e2).normalize()];
}
function fitHome(initial) {
  const [e1, e2, e3] = axes(), w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight, asp = w / h, portrait = asp < 1, t = Math.tan(camera.fov * Math.PI / 360);
  let h1 = 0, h2 = 0; NODES.forEach((n) => { h1 = Math.max(h1, Math.abs(n.pos.dot(e1))); h2 = Math.max(h2, Math.abs(n.pos.dot(e2))); });
  const along = portrait ? e1 : e2, across = portrait ? e2 : e1, hy = (portrait ? h1 : h2) + PH + .1, hx = (portrait ? h2 : h1) + PH + .3;
  const dir = e3.clone().addScaledVector(across, CFG.home ? .22 : .07).addScaledVector(along, CFG.home ? .12 : .05).normalize();
  /* back the camera off until every chart's four corners sit inside the screen (perspective makes near charts bigger, so this is measured, not guessed) */
  zoneBox(); const ylim = CFG.home ? 1 : Math.max(.4, Math.min(ZONE.y - ringMargin(), innerHeight - 56 - ZONE.y) / (h / 2));
  const tmp = new THREE.PerspectiveCamera(camera.fov, asp, .1, 800); tmp.up.copy(along);
  let d = Math.max(hy / t, hx / (t * asp)) * .8;
  for (let k = 0; k < 90; k++) {
    tmp.position.copy(dir).multiplyScalar(d); tmp.lookAt(0, 0, 0); tmp.updateMatrixWorld(); tmp.updateProjectionMatrix();
    const r = new THREE.Vector3().setFromMatrixColumn(tmp.matrixWorld, 0), u = new THREE.Vector3().setFromMatrixColumn(tmp.matrixWorld, 1);
    let ok = true;
    for (const n of NODES) for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const q = n.pos.clone().addScaledVector(r, sx * PH * (n.sz || 1)).addScaledVector(u, sy * PH * (n.aspect || .8) * (n.sz || 1)).project(tmp);
      if (CFG.home ? (Math.abs(q.x) > .94 || q.y > .8 || q.y < -.86) : (Math.abs(q.x) > .96 || Math.abs(q.y) > ylim)) ok = false;
    }
    if (ok) break; d *= 1.04;
  }
  home.target = new THREE.Vector3(0, 0, 0);
  if (typeof controls !== "undefined" && controls) controls.maxDistance = Math.max(38, d * 1.6);
  home.pos = dir.multiplyScalar(d * (CFG.homeZoom || 1));
  if (initial) camera.up.copy(along);
}
function refit() { if (!CFG.home) { ringPlace(); } if (!current && !tween && !moved) { fitHome(); camera.position.copy(home.pos); controls.target.copy(home.target); } }
function resize() {
  if (!CFG.home) ringPlace(); zoneBox();
  const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  if (!current && !tween && !moved) { fitHome(); camera.position.copy(home.pos); controls.target.copy(home.target); }
}
function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function fly(toPos, toTarget, ms, done) {
  if (reduce) ms = 0;
  const p0 = camera.position.clone(), t0 = controls.target.clone(), s = performance.now();
  tween = { run(now) {
    const k = ms ? Math.min(1, (now - s) / ms) : 1, e = ease(k);
    camera.position.lerpVectors(p0, toPos, e); controls.target.lerpVectors(t0, toTarget, e);
    if (k >= 1) { tween = null; done && done(); }
  } };
}
function distFor(n) { /* distance that makes the chart fill most of the view */
  const w = PW, hgt = PW * n.aspect, v = 2 * Math.tan(camera.fov * Math.PI / 360), fitW = w / (.78 * v * camera.aspect), fitH = hgt / (.7 * v);
  return Math.max(Math.max(fitW, fitH), 4.2);
}
let lastFocus = null, moved = false;
function openNode(n, fromList) {
  if (n.direct && n.href) { location.href = n.href; return; } /* Human map: a thumbnail goes straight to the full human page */
  if (current === n) return;
  const first = !current; if (first) { home.pos.copy(camera.position); home.target.copy(controls.target); }
  current = n; lastFocus = document.activeElement;
  controls.enabled = false; controls.autoRotate = false;
  const dir = camera.position.clone().sub(controls.target).normalize();
  const to = n.pos.clone().add(dir.multiplyScalar(distFor(n)));
  fly(to, n.pos.clone(), 900, () => {});
  setTimeout(() => showPanel(n), reduce ? 0 : 650);
  history.replaceState(null, "", "#" + n.id);
}
/* animation, music and sound buttons for charts that have them (same behavior as the home page's viz of the day) */
const ANIMK = {
  replay: ["vm-gpu-flip","vm-ts-votd","ts-record","vm-tc-c1v","tc-year","vm-cr-c1","vm-cr-c2","vm-cr-c3","vm-cr-grid","vm-cr-map","cr-grid","ap-map","ap-mapv","hk-dots","vm-hm-c5","lk-matrix","vm-lp-c4","da-skulls","vm-da-c2","pz-ai","vm-pz-ai","cf-scatter","vm-cf-fl","vm-cf-kf","bb-stops","vm-bb-yarddots","tn-map","vm-tn-map","tn-offseason","cc-map","vm-cc-map","hb-surv","vm-hb-surv","mc-trend","vm-mc-trend","vm-ny-c4","vm-sl-map","vm-sq-map","vm-ut-ts","vm-wp-c0","vm-mt-flow"],
  music: ["cc-map","vm-cc-map","hb-surv","vm-hb-surv","da-skulls","vm-da-c2"],
  sound: ["mc-trend","vm-mc-trend"]
};
const SPK = '<svg viewBox="0 0 16 16" aria-hidden="true" style="width:13px;height:13px;vertical-align:-2px;margin-right:5px;fill:currentColor"><path d="M2 6h3l4-3v10l-4-3H2z"/><path d="M11 5.5a3.5 3.5 0 0 1 0 5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 3.6a6 6 0 0 1 0 8.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
let spinHold = false;
let actSnd = null, actMus = null;
function buildActs(n) {
  const box = $("#act"); box.innerHTML = ""; actSnd = actMus = null; const k = n.key, fw = () => $("#fr").contentWindow;
  const mk = (cls, html, fn) => { const b = document.createElement("button"); b.type = "button"; b.className = "actb " + cls; b.innerHTML = html; b.addEventListener("click", fn); box.appendChild(b); return b; };
  if (ANIMK.sound.indexOf(k) >= 0) {
    let on = false; const sb = mk("snd", SPK + "Play with sound", () => {
      if (on) { try { fw().postMessage({ type: "pug-mute" }, "*"); } catch (e) {} lab(false); return; }
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!window.pugAudioCtx) window.pugAudioCtx = new AC(); const ac = window.pugAudioCtx;
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
      try { const fb = fw().PugBeat; if (fb) fb.unlock(ac); } catch (e) {}
      try { const bs = ac.createBufferSource(); bs.buffer = ac.createBuffer(1, 1, 22050); bs.connect(ac.destination); bs.start(0); } catch (e) {}
      ac.resume();
      try { if (fw().__pugSoundTap) { fw().__pugSoundTap(); return; } } catch (e) {}
      try { fw().postMessage({ type: "pug-replay", sound: true }, "*"); } catch (e) {}
    });
    const lab = (v) => { on = v; sb.innerHTML = v ? "Mute" : SPK + "Play with sound"; sb.setAttribute("aria-pressed", String(v)); }; lab(false); actSnd = lab;
  }
  if (ANIMK.music.indexOf(k) >= 0) {
    const mb = mk("mus", "\u25B6 Play with music", () => { try { if (fw().__pugMusicTap) { fw().__pugMusicTap(); return; } } catch (e) {} try { fw().postMessage({ type: "pug-music" }, "*"); } catch (e) {} });
    mb.setAttribute("aria-pressed", "false"); actMus = (v, t) => { mb.textContent = (v ? "\u275A\u275A " : "\u25B6 ") + t; mb.setAttribute("aria-pressed", String(v)); };
  }
  if (ANIMK.replay.indexOf(k) >= 0) mk("rep", "\u21BB Replay", () => { try { fw().postMessage({ type: "pug-replay" }, "*"); } catch (e) {} });
}
// Home page background music: starts by itself (as soon as the browser allows), loops, and has a play/stop button.
function initMusic() {
if (CFG.home && CFG.music) {
  const au = new Audio(CFG.music); au.loop = true; au.volume = .55; au.preload = "auto";
  let userOff = false, yielded = false, wanted = false; // the music never starts by itself: only the Play music button starts it
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "mbtn"; document.body.appendChild(btn);
  const paint = () => { const on = !au.paused; btn.classList.toggle("wait", !on && !userOff); btn.innerHTML = '<span aria-hidden="true">' + (on ? "\u275A\u275A" : "\u25B6") + '</span> ' + (on ? "Stop music" : "Play music"); btn.setAttribute("aria-pressed", String(on)); };
  const start = () => { if (!wanted || userOff || yielded || !au.paused) return; const p = au.play(); if (p && p.then) p.then(paint, () => paint()); else paint(); };
  btn.addEventListener("click", () => { if (au.paused) { wanted = true; userOff = false; yielded = false; au.play().then(paint, paint); } else { userOff = true; try { sessionStorage.setItem("pug-bgm", "off"); } catch (e) {} au.pause(); paint(); } });
  au.addEventListener("play", paint); au.addEventListener("pause", paint); paint();
  document.addEventListener("visibilitychange", () => { if (document.hidden) au.pause(); else start(); });
  bgm = { pause: () => { yielded = true; au.pause(); }, resume: () => { yielded = false; start(); } };
}
}
initMusic();
addEventListener("message", (e) => {
  const fr = $("#fr"); if (!fr || e.source !== fr.contentWindow || !e.data) return;
  if (bgm && (e.data.type === "pug-sound" || e.data.type === "pug-music-state")) { e.data.on ? bgm.pause() : bgm.resume(); }
  if (e.data.type === "pug-sound" && actSnd) actSnd(!!e.data.on);
  if (e.data.type === "pug-music-state" && actMus) actMus(!!e.data.on, e.data.label || "music");
});
function showPanel(n) {
  if (current !== n) return;
  const idx = NODES.indexOf(n) + 1;
  const cx = $("#ctx"); if (n.ctx) { cx.hidden = false; cx.innerHTML = n.ctx; } else cx.hidden = true;
  const al = $("#alts"); al.innerHTML = ""; al.hidden = !n.alts;
  const setAlt = (i) => { const a = n.alts[i]; $("#ov-h").textContent = a.t; $("#ov-sub").textContent = a.o; al.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", String(j === i))); };
  if (n.alts) n.alts.forEach((a, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = a.l; b.addEventListener("click", () => setAlt(i)); al.appendChild(b); });
  $("#ov-h").textContent = n.panelTitle || n.title; $("#ov-sub").textContent = n.sub;
  if (n.alts) setAlt(0); $("#ov-src").textContent = n.src;
  $("#where").textContent = n.where || `Chart ${idx} of ${NODES.length} · one of the connected charts on this map`;
  const go = $("#go"); if (n.href) { go.hidden = false; go.href = n.href; go.textContent = n.hrefLabel || "Open this study"; } else go.hidden = true;
  const fr = $("#fr"); fr.title = "Interactive chart: " + n.title;
  lastH = 0; lastHZ = 0; zoomedLayout = false; fitK = 1; userK = null; fr.style.width = "100%"; fr.style.transform = ""; $(".frame").style.height = ""; fr.style.height = "420px"; fr.src = `../${n.page || ""}${n.page ? "/" : ""}?potd=${n.key}&v=1`;
  fr.onload = () => { try { fr.contentWindow.postMessage({ type: "pug-live" }, "*"); } catch (e) {} };
  buildActs(n);
  const ul = $("#rel-l"); ul.innerHTML = "";
  n.links.forEach((l) => { const li = document.createElement("li"), b = document.createElement("button"); b.type = "button"; b.className = "chip";
    b.innerHTML = `${l.other.short}<i>${l.label}</i>`; b.addEventListener("click", () => switchTo(l.other)); li.appendChild(b); ul.appendChild(li); });
  document.body.classList.add("open"); $("#ov").classList.add("on"); $("#ov").scrollTop = 0; $("#back").focus({ preventScroll: true });
}
function switchTo(m) {
  $("#ov").classList.remove("on"); const from = current; current = null; document.body.classList.remove("open");
  setTimeout(() => { current = from; openNode(m); }, reduce ? 0 : 260);
}
function closeNode() {
  if (!current) return;
  current = null; $("#ov").classList.remove("on"); document.body.classList.remove("open"); $("#fr").src = "about:blank";
  history.replaceState(null, "", location.pathname + location.search);
  fly(home.pos.clone(), home.target.clone(), 900, () => { controls.enabled = true; controls.autoRotate = !reduce; });
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
$("#back").addEventListener("click", closeNode);
addEventListener("keydown", (e) => { if (e.key === "Escape") closeNode(); });
addEventListener("message", (e) => {
  const d = e.data; if (!d || d.type !== "pug-embed" || !current || e.source !== $("#fr").contentWindow || d.key !== current.key) return;
  if (d.h > 0) { if (zoomedLayout) lastHZ = d.h; else lastH = d.h; applyFit(); clearTimeout(fitT); fitT = setTimeout(applyFit, 500); setTimeout(applyFit, 1500); setTimeout(applyFit, 3500); }
});
/* On a desktop screen shrink the opened chart (scaled down, centered) until it fits without scrolling. */
let lastH = 0, fitK = 1, fitT = 0;
let userK = null, lastHZ = 0, zoomedLayout = false;
function applyFit() {
  const fr = $("#fr"), box = $(".frame"); if (!lastH) return;
  const A = innerHeight - box.getBoundingClientRect().top - 76 - (CFG.home ? 30 : 0);
  /* the fit scale is always worked out from the chart's natural-width height (lastH), never from a zoomed layout's height */
  if (innerWidth < 700) fitK = 1;
  else { const vis = lastH * fitK; if (vis > A || (fitK < 1 && vis < A * .93)) fitK = Math.max(.33, Math.min(1, fitK * A / vis)); }
  if (userK != null && userK <= fitK + .01) userK = null;
  const k = userK == null ? fitK : userK, wide = k > 1;
  if (zoomedLayout !== wide) { zoomedLayout = wide; lastHZ = 0; }
  fr.style.width = wide ? (100 / k) + "%" : "100%"; fr.style.transformOrigin = wide ? "0 0" : "50% 0"; fr.style.transform = k !== 1 ? `scale(${k})` : "";
  const ih = Math.ceil(wide ? (lastHZ || lastH * k) : lastH);
  fr.style.height = ih + "px";
  const vis = Math.ceil(ih * k), scroll = userK != null && k > fitK;
  box.style.height = (scroll ? Math.max(200, Math.min(vis, A)) : vis) + "px";
  box.style.overflow = scroll ? "auto" : "hidden";
  $("#zfit").disabled = userK == null;
}
const zoomBy = (f) => { const k = userK == null ? fitK : userK; userK = Math.max(.3, Math.min(2.2, k * f)); applyFit(); };
$("#zin").addEventListener("click", () => zoomBy(1.25)); $("#zout").addEventListener("click", () => zoomBy(.8)); $("#zfit").addEventListener("click", () => { userK = null; applyFit(); });
addEventListener("resize", () => { fitK = 1; userK = null; lastHZ = 0; applyFit(); });

/* home map: theme chips (zoom to a theme) + open search over studies and the charts inside them */
let activeTheme = null, searchIdx = null;
function dimTo(match) { NODES.forEach((n) => { n.userOp = !match || match(n) ? 1 : .18; }); }
function flyToTheme(t) {
  if (current || tween) return; moved = true; activeTheme = t;
  try { sessionStorage.setItem("pug-home-cat", t || ""); } catch (e) {} const vq = $("#vq"); if (vq) vq.href = "../map/?view=questions" + (t ? "&cat=" + encodeURIComponent(t) : ""); /* the Questions view keeps the category */
  document.querySelectorAll("#mchips button").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.t || null) === t || (!b.dataset.t && !t))));
  if (!t) { dimTo(null); fly(home.pos.clone(), home.target.clone(), 700); moved = false; return; }
  const m = NODES.filter((n) => n.theme === t); dimTo((n) => n.theme === t);
  const c = new THREE.Vector3(); m.forEach((n) => c.add(n.pos)); c.multiplyScalar(1 / m.length);
  const tn = Math.tan(camera.fov * Math.PI / 360), asp = camera.aspect, d = Math.max(6.2 / tn, 6.8 / (tn * asp)) * 1.2;
  const dir = home.pos.clone().sub(home.target).normalize();
  fly(c.clone().addScaledVector(dir, Math.max(d, controls.minDistance)), c, 800);
}
if (CFG.home) {
  const chips = $("#mchips"), themes = []; NODES.forEach((n) => { if (n.theme && themes.indexOf(n.theme) < 0) themes.push(n.theme); });
  [["All", ""]].concat(themes.map((t) => [t, t])).forEach(([label, t]) => { const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.dataset.t = t; b.setAttribute("aria-pressed", String(!t)); b.addEventListener("click", () => flyToTheme(t || null)); chips.appendChild(b); });
  const q0 = new URLSearchParams(location.search).get("cat"), q1 = (() => { try { return sessionStorage.getItem("pug-home-cat") || ""; } catch (e) { return ""; } })();
  if (q1) { const vq = $("#vq"); if (vq) vq.href = "../map/?view=questions&cat=" + encodeURIComponent(q1); }
  if (q0 && themes.indexOf(q0) >= 0) setTimeout(() => flyToTheme(q0), 1300);
  const q = $("#msq"), res = $("#mres");
  const norm = (x) => (x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const load = () => { if (searchIdx || !CFG.search) return; searchIdx = []; fetch(CFG.search).then((r) => r.json()).then((j) => { searchIdx = j; if (q.value) run(); }).catch(() => {}); };
  function run() {
    const terms = norm(q.value).split(/\s+/).filter(Boolean);
    if (!terms.length) { res.hidden = true; res.innerHTML = ""; dimTo(activeTheme ? (n) => n.theme === activeTheme : null); return; }
    const hit = (txt) => terms.every((w) => txt.indexOf(w) >= 0), list = [], pages = {};
    NODES.forEach((n) => { const txt = norm([n.title, n.panelTitle, n.sub, n.short, n.theme].join(" ")); if (hit(txt)) { list.push({ k: "s", n, sc: 0 }); pages[n.page] = 1; } });
    (searchIdx || []).forEach((e) => { const txt = norm([e.t, e.s, e.st].join(" ")); if (hit(txt)) { const st = NODES.find((n) => n.page === e.p); list.push({ k: "c", e, st, sc: 1 }); if (st) pages[st.page] = 1; } });
    dimTo((n) => pages[n.page]);
    res.innerHTML = ""; list.slice(0, 8).forEach((r) => {
      const li = document.createElement("li"), b = document.createElement("button"); b.type = "button";
      if (r.k === "s") { b.innerHTML = `<b></b><i></i>`; b.firstChild.textContent = r.n.title; b.lastChild.textContent = "Study · " + (r.n.theme || ""); b.addEventListener("click", () => { q.value = ""; run(); openNode(r.n); }); }
      else { b.innerHTML = `<b></b><i></i>`; b.firstChild.textContent = r.e.t; b.lastChild.textContent = "Chart in " + r.e.st; b.addEventListener("click", () => { location.href = `../${r.e.p}/visual/#${r.e.id}`; }); }
      li.appendChild(b); res.appendChild(li);
    });
    if (!list.length) { const li = document.createElement("li"); li.className = "none"; li.textContent = "No match. Try a topic like “bears”, “flights” or “schools”."; res.appendChild(li); }
    res.hidden = false;
  }
  q.addEventListener("focus", () => { load(); spinHold = true; }); q.addEventListener("blur", () => { spinHold = false; });
  q.addEventListener("input", () => { load(); run(); });
  q.addEventListener("keydown", (ev) => { if (ev.key === "Escape") { q.value = ""; run(); q.blur(); } else if (ev.key === "Enter") { const f = res.querySelector("button"); if (f) { ev.preventDefault(); f.click(); } } });
}

/* study summary sits right under the title bar */
function placeSum() {
  const b = $(".bar"), m = $("#sum"); if (b && m) m.style.top = b.offsetHeight + "px";
  // On phones the summary box would sit on top of the charts, so the map starts below it instead.
  const off = 0;
  // While the phone video plays, the map also stops above the small player so nothing is hidden behind it.
  const dk = document.querySelector(".vdock.openv"), sb = dk && !CFG.home ? Math.max(0, Math.ceil(innerHeight - dk.getBoundingClientRect().top + 6)) : 0;
  if (off !== placeSum.off || sb !== placeSum.sb) { placeSum.off = off; placeSum.sb = sb; const rs = document.documentElement.style; rs.setProperty("--st", off + "px"); rs.setProperty("--sb", sb + "px"); if (renderer && camera) resize(); }
}
placeSum(); addEventListener("resize", placeSum); document.fonts && document.fonts.ready.then(placeSum);

/* map zoom buttons */
function dolly(f) {
  if (current || tween) return; moved = true;
  const v = camera.position.clone().sub(controls.target); const L = Math.max(controls.minDistance, Math.min(controls.maxDistance, v.length() * f));
  camera.position.copy(controls.target).addScaledVector(v.normalize(), L);
}
let SHOWL = false; const mzl = $("#mzlab"); if (mzl) mzl.addEventListener("click", () => { SHOWL = !SHOWL; mzl.setAttribute("aria-pressed", String(SHOWL)); }); // connector labels are off until the viewer asks
$("#mzin").addEventListener("click", () => dolly(.72)); $("#mzout").addEventListener("click", () => dolly(1.39));
$("#mzfit").addEventListener("click", () => { if (current) return; if (CFG.home && activeTheme) { flyToTheme(null); return; } moved = false; fly(home.pos.clone(), home.target.clone(), 600); });

/* pointer: open on tap, not on drag */
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(); let down = null;
function pick(ev) {
  const r = canvas.getBoundingClientRect(); mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(mouse, camera); const hit = ray.intersectObjects(planes.filter((m) => m.visible), false)[0]; return hit ? hit.object.userData.n : null;
}
function wire() {
  canvas.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; spinHold = true; moved = true; });
  ["pointerup", "pointercancel"].forEach((t) => addEventListener(t, () => { spinHold = false; }));
  canvas.addEventListener("pointerup", (e) => {
    if (!down || current) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null;
    if (moved < 7) { const n = pick(e); if (n) openNode(n); }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (current || e.buttons) return; const n = pick(e); hovered = n; canvas.classList.toggle("grab", !!n);
    const tip = $("#tip"); if (n) { tip.textContent = n.title; tip.style.left = Math.min(innerWidth - 270, e.clientX + 14) + "px"; tip.style.top = (e.clientY + 16) + "px"; tip.style.opacity = 1; } else tip.style.opacity = 0;
  });
  canvas.addEventListener("pointerleave", () => { hovered = null; $("#tip").style.opacity = 0; });
  addEventListener("resize", resize);
}
const EORD = EDGES.slice().sort((a, b) => b.s - a.s);
let CR = null; const _p = new THREE.Vector3();
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function px(p) { _p.copy(p).project(camera); return [CR.left + (_p.x + 1) / 2 * CR.width, CR.top + (1 - _p.y) / 2 * CR.height]; }
function pxPerUnit(p) { const r = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), a = px(p), b = px(p.clone().add(r)); return Math.hypot(a[0] - b[0], a[1] - b[1]); }
function zRect(cx, cy, hw, hh) { const dx = Math.max(Math.abs(cx - ZONE.x) - hw, 0) / ZONE.a, dy = Math.max(Math.abs(cy - ZONE.y) - hh, 0) / ZONE.b; return sstep(.3, .9, Math.hypot(dx, dy)); }
function zSeg(a, b) { let f = 1; for (let i = 0; i <= 14; i++) { const t = i / 14, x = (a[0] + (b[0] - a[0]) * t - ZONE.x) / ZONE.a, y = (a[1] + (b[1] - a[1]) * t - ZONE.y) / ZONE.b; f = Math.min(f, sstep(.9, 1.4, Math.hypot(x, y))); } return f; }
let swayA = null;
function loop(now) {
  requestAnimationFrame(loop);
  if (tween) tween.run(now);
  controls.autoRotate = !reduce && !current && !tween && !spinHold; // keeps turning slowly after drags, zooms and fly-tos
  if (!CFG.home && controls.autoRotate) { const az = controls.getAzimuthalAngle(); if (swayA == null) swayA = az; if (az - swayA > .32) controls.autoRotateSpeed = -Math.abs(controls.autoRotateSpeed); else if (az - swayA < -.32) controls.autoRotateSpeed = Math.abs(controls.autoRotateSpeed); } // a study map sways, so its ring never turns edge-on
  controls.update();
  const t = now / 1000;
  const clear = !current && ZONE.on;
  if (clear) { zoneBox(); camera.updateMatrixWorld(); CR = canvas.getBoundingClientRect(); }
  NODES.forEach((n) => {
    const m = n.mesh; m.quaternion.copy(camera.quaternion);
    const bob = reduce || current ? 0 : Math.sin(t * .6 + n.i * 1.7) * .09; m.position.set(n.base.x, n.base.y + bob, n.base.z);
    const sc = (n === hovered && !current ? 1.07 : 1) * (n.sz || 1); m.scale.set(sc, n.aspect * sc, 1);
    n.zf = 1;
    if (clear) { m.updateMatrixWorld(); const c = px(m.position), r = pxPerUnit(m.position); n.sr = [c[0], c[1], PH * sc * r, PH * n.aspect * sc * r]; n.zf = ZONE.fade ? zRect(c[0], c[1], n.sr[2], n.sr[3]) : 1; }
    m.material.opacity = (current && n !== current ? .35 : (n.userOp == null ? 1 : n.userOp)) * n.zf; m.visible = m.material.opacity > .01;
  });
  const taken = [];
  EORD.forEach((e) => {
    let f = 1;
    if (clear) { const a = px(e.a.mesh.position), b = px(e.b.mesh.position); f = ZONE.fade ? zSeg(a, b) : 1; }
    let lf = f;
    if (clear && !CFG.home) { /* on a study map a connector label shows only where it sits in clear space between charts */
      const c = px(e.lab.position), r = pxPerUnit(e.lab.position), lw = e.lab.scale.x * r * .42, lh = e.lab.scale.y * r * .3;
      for (const n of NODES) if (n.zf > .3 && n.sr && Math.abs(c[0] - n.sr[0]) < lw + n.sr[2] - 3 && Math.abs(c[1] - n.sr[1]) < lh + n.sr[3] - 3) { lf = 0; break; }
    }
    if (clear && lf > .3) { /* two labels never sit on top of each other: the stronger link keeps its label */
      const c = px(e.lab.position), r = pxPerUnit(e.lab.position), lw = e.lab.scale.x * r * .42, lh = e.lab.scale.y * r * .34;
      if (taken.some((t) => Math.abs(c[0] - t[0]) < lw + t[2] && Math.abs(c[1] - t[1]) < lh + t[3])) lf = 0; else taken.push([c[0], c[1], lw, lh]);
    }
    e.cyl.material.opacity = e.op * f; e.cyl.visible = f > .02; e.lab.material.opacity = lf; e.lab.visible = SHOWL && lf > .02;
  });
  renderer.render(scene, camera);
}

if (!renderer || typeof THREE === "undefined") {
  $("#fallback").style.display = "block"; canvas.style.display = "none"; $("#hint").style.display = "none";
} else {
  build(); wire(); requestAnimationFrame(loop);
  const h = location.hash.slice(1) || (CFG.home && /[?&]cat=/.test(location.search) ? "" : CFG.start || ""); if (byId[h]) setTimeout(() => openNode(byId[h]), 600);
}

})();
