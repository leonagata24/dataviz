#!/usr/bin/env python3
"""Pre-publish mobile check: on every study's Words page, at phone widths, no pug badge or photo credit may sit on top of text.
Usage (from the repo root, with `python3 -m http.server 8765` running): python3 tools/mobile_check.py [study ...]
Prints one line per overlap; no output means clean. Fix by giving .hero-t extra padding-bottom on phones."""
import os, sys
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = """()=>{const out=[],R=e=>e.getBoundingClientRect();
const bs=[...document.querySelectorAll('[class*=badge],[class*=credit]')].filter(e=>{const c=getComputedStyle(e);return (c.position==='absolute'||c.position==='fixed')&&R(e).width>0});
for(const b of bs){const rb=R(b),root=b.offsetParent||document.body,w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){if(!n.nodeValue.trim()||b.contains(n))continue;const cs=getComputedStyle(n.parentElement);if(cs.visibility==='hidden'||cs.display==='none')continue;
  const r=document.createRange();r.selectNodeContents(n);for(const q of r.getClientRects()){if(q.width<2)continue;
   if(q.left<rb.right&&q.right>rb.left&&q.top<rb.bottom&&q.bottom>rb.top){out.push([b.className,n.nodeValue.trim().slice(0,40)]);break;}}
  if(out.length>3)break;}}return out;}"""
only = sys.argv[1:]
with sync_playwright() as p:
    b = p.chromium.launch(); bad = 0
    for d in sorted(os.listdir(ROOT)):
        if only and d not in only: continue
        if not os.path.exists(f"{ROOT}/{d}/index.html") or d in ("map", "thumbs"): continue
        for w in (320, 360, 390, 430):
            pg = b.new_context(viewport={"width": w, "height": 844}).new_page()
            pg.route("**/*", lambda r: r.continue_() if "localhost" in r.request.url else r.abort())
            pg.goto(f"http://localhost:8765/{d}/?view=words"); pg.wait_for_timeout(1200)
            r = pg.evaluate(JS)
            if r: bad += 1; print(d, w, r)
            pg.close()
    b.close(); sys.exit(1 if bad else 0)
