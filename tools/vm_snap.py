import sys,io
sys.path.insert(0,'/home/claude/dataviz/tools')
from vm_cfg import *
from playwright.sync_api import sync_playwright
from PIL import Image
only=sys.argv[1:]
LIB={'d3.min.js':'/home/claude/libs/d3/package/dist/d3.min.js','topojson-client.min.js':'/home/claude/libs/topo/package/dist/topojson-client.min.js'}
def route(r):
    u=r.request.url
    if 'localhost' in u: return r.continue_()
    for k,v in LIB.items():
        if u.endswith(k): return r.fulfill(path=v,content_type='application/javascript')
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch()
    for d,(pre,ns) in PAGES.items():
        if only and d not in only: continue
        for sch in ('light','dark'):
            for (i,sel,cl,w) in ns:
                ctx=b.new_context(viewport={'width':1000,'height':900},device_scale_factor=1,color_scheme=sch)
                pg=ctx.new_page();pg.route('**/*',route)
                pg.goto(f'http://localhost:8765/{d}/?potd={key(d,i)}');pg.wait_for_timeout(w*1000)
                pg.add_style_tag(content='.replay,.replay-row,.swipe{display:none!important}')
                pg.wait_for_timeout(300)
                el=pg.query_selector('.pug-embed-target')
                if not el: print('NOTARGET',d,i);ctx.close();continue
                png=el.screenshot()
                im=Image.open(io.BytesIO(png)).convert('RGB')
                import os;os.makedirs(f'/home/claude/dataviz/{d}/visual',exist_ok=True)
                im.save(f'/home/claude/dataviz/{d}/visual/{i}-{sch}.webp','WEBP',quality=82)
                print(d,i,sch,im.size,flush=True)
                ctx.close()
    b.close()
