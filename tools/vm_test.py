import sys
sys.path.insert(0,'/home/claude/dataviz/tools')
from vm_cfg import PAGES
from playwright.sync_api import sync_playwright
L='/home/claude/libs/package/'
D3='/home/claude/libs/d3/package/dist/d3.min.js';TJ='/home/claude/libs/topo/package/dist/topojson-client.min.js'
def route(r):
    u=r.request.url
    if 'three.min.js' in u: return r.fulfill(path=L+'build/three.min.js',content_type='application/javascript')
    if 'OrbitControls' in u: return r.fulfill(path=L+'examples/js/controls/OrbitControls.js',content_type='application/javascript')
    if u.endswith('d3.min.js'): return r.fulfill(path=D3,content_type='application/javascript')
    if u.endswith('topojson-client.min.js'): return r.fulfill(path=TJ,content_type='application/javascript')
    if 'localhost' in u: return r.continue_()
    r.abort()
W,H=int(sys.argv[1]),int(sys.argv[2]);sch=sys.argv[3];mode=sys.argv[4];only=sys.argv[6:]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for d,(pre,ns) in PAGES.items():
        if only and d not in only: continue
        ctx=b.new_context(viewport={'width':W,'height':H},color_scheme=sch,is_mobile=W<600,has_touch=W<600)
        pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
        pg.route('**/*',route)
        nid=ns[int(sys.argv[5])][0] if mode=='open' else ''
        pg.goto(f'http://localhost:8765/{d}/visual/'+('#'+nid if nid else ''));pg.wait_for_timeout(11000 if nid else 1800)
        pg.screenshot(path=f'/tmp/vt-{d}-{W}-{sch}-{mode}.png');print(d,errs[:3],flush=True)
        ctx.close()
