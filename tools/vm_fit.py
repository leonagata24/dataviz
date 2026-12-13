import sys
sys.path.insert(0,'/home/claude/dataviz/tools')
from vm_cfg import PAGES
from playwright.sync_api import sync_playwright
L='/home/claude/libs/package/'
def route(r):
    u=r.request.url
    if 'three.min.js' in u: return r.fulfill(path=L+'build/three.min.js',content_type='application/javascript')
    if 'OrbitControls' in u: return r.fulfill(path=L+'examples/js/controls/OrbitControls.js',content_type='application/javascript')
    if u.endswith('d3.min.js'): return r.fulfill(path='/home/claude/libs/d3/package/dist/d3.min.js',content_type='application/javascript')
    if u.endswith('topojson-client.min.js'): return r.fulfill(path='/home/claude/libs/topo/package/dist/topojson-client.min.js',content_type='application/javascript')
    if 'localhost' in u: return r.continue_()
    r.abort()
W,H=int(sys.argv[1]),int(sys.argv[2]);only=sys.argv[3:]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for d,(pre,ns) in PAGES.items():
        if only and d not in only: continue
        for n in ns:
            pg=b.new_page(viewport={'width':W,'height':H});pg.route('**/*',route)
            pg.goto(f'http://localhost:8765/{d}/visual/#{n[0]}');pg.wait_for_timeout(6000)
            r=pg.evaluate("(()=>{const o=document.getElementById('ov');return [o.scrollHeight-o.clientHeight,+(document.querySelector('.frame').style.height.replace('px','')),(document.getElementById('fr').style.transform||'1')]})()")
            print(d,n[0],r,'OVER' if r[0]>2 else '',flush=True);pg.close()
