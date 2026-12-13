import sys,io,os
sys.path.insert(0,'/home/claude/dataviz/tools')
from vm_cfg import *
from playwright.sync_api import sync_playwright
from PIL import Image
J0={("more-cowbell","trend"):"[...document.querySelectorAll('button,.chip')].find(b=>/^1970s/.test(b.textContent.trim())).click()",
   ("world-population","c0"):"[...document.querySelectorAll('#s1 button')].find(b=>/^Population$/.test(b.textContent.trim())).click()"}
J={("tourism-nights","map"):"0"}
WAIT={("tourism-nights","map"):9000}
LIB={'d3.min.js':'/home/claude/libs/d3/package/dist/d3.min.js','topojson-client.min.js':'/home/claude/libs/topo/package/dist/topojson-client.min.js'}
def route(r):
    u=r.request.url
    if 'localhost' in u: return r.continue_()
    for k,v in LIB.items():
        if u.endswith(k): return r.fulfill(path=v,content_type='application/javascript')
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch()
    for (d,i),js in J.items():
        w=[n for n in PAGES[d][1] if n[0]==i][0]
        for sch in ('light','dark'):
            ctx=b.new_context(viewport={'width':1000,'height':900},color_scheme=sch)
            pg=ctx.new_page();pg.route('**/*',route)
            pg.goto(f'http://localhost:8765/{d}/?potd={key(d,i)}');pg.wait_for_timeout(3000)
            pg.evaluate(js);pg.wait_for_timeout(WAIT[(d,i)])
            pg.add_style_tag(content='.replay,.replay-row,.swipe{display:none!important}')
            el=pg.query_selector('.pug-embed-target');Image.open(io.BytesIO(el.screenshot())).convert('RGB').save(f'{d}/visual/{i}-{sch}.webp','WEBP',quality=82);print(d,i,sch)
            ctx.close()
