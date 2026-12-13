import sys,io,os
sys.path.insert(0,'/home/claude/dataviz/tools')
from vm_cfg import *
from playwright.sync_api import sync_playwright
from PIL import Image
J0={("more-cowbell","trend"):"[...document.querySelectorAll('button,.chip')].find(b=>/^1970s/.test(b.textContent.trim())).click()",
   ("world-population","c0"):"[...document.querySelectorAll('#s1 button')].find(b=>/^Population$/.test(b.textContent.trim())).click()"}
J={("deadliest-animals","c2"):"window.postMessage({type:'pug-live'},'*')",("himalayan-climbing","c5"):"window.postMessage({type:'pug-live'},'*')",("tourism-nights","map"):"window.postMessage({type:'pug-live'},'*')"}
WAIT={('deadliest-animals','c2'):9000,('himalayan-climbing','c5'):14000,('tourism-nights','map'):26000}
with sync_playwright() as p:
    b=p.chromium.launch()
    for (d,i),js in J.items():
        w=[n for n in PAGES[d][1] if n[0]==i][0]
        for sch in ('light','dark'):
            ctx=b.new_context(viewport={'width':1000,'height':900},color_scheme=sch)
            pg=ctx.new_page();pg.route('**/*',lambda r:r.continue_() if 'localhost' in r.request.url else r.abort())
            pg.goto(f'http://localhost:8765/{d}/?potd={key(d,i)}');pg.wait_for_timeout(3000)
            pg.evaluate(js);pg.wait_for_timeout(WAIT[(d,i)])
            pg.add_style_tag(content='.replay,.replay-row,.swipe{display:none!important}')
            el=pg.query_selector('.pug-embed-target');Image.open(io.BytesIO(el.screenshot())).convert('RGB').save(f'{d}/visual/{i}-{sch}.webp','WEBP',quality=82);print(d,i,sch)
            ctx.close()
