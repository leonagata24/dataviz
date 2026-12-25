import sys,json,re
sys.path.insert(0,'/home/claude/dataviz/tools')
from vm_cfg import PAGES,key
from vm_text import T
meta=json.load(open('/tmp/meta.json'))
def js(x): return json.dumps(x,ensure_ascii=False)
for d,t in T.items():
    ids=[n[0] for n in PAGES[d][1]]
    assert ids==[n[0] for n in t['nodes']],(d,ids,[n[0] for n in t['nodes']])
    for e in t['edges']: assert e[0] in ids and e[1] in ids,(d,e)
    title=meta[d]['t'].split(' · ')[0]
    eb=re.sub(r'\s+Week',' · Week',meta[d]['eb']).replace(' · · ',' · ')
    nodes=[]
    for (i,short,ti,sub,src) in t['nodes']:
        nodes.append('  { id: %s, key: %s, short: %s, title: %s,\n    sub: %s,\n    src: %s }'%(js(i),js(key(d,i)),js(short),js(ti),js(sub),js(src or t['src'])))
    edges=',\n'.join('  [%s, %s, %s, %s]'%(js(a),js(b),s,js(l)) for a,b,s,l in t['edges'])
    html=f'''<!doctype html>
<html lang="en">
<head>
<!-- Google Tag Manager -->
<script>window.dataLayer=window.dataLayer||[];(function(w,d,s,l,i){{w[l]=w[l]||[];w[l].push({{'gtm.start':new Date().getTime(),event:'gtm.js'}});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);}})(window,document,'script','dataLayer','GTM-KF22G6CD');</script>
<!-- End Google Tag Manager -->

<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title} · Visual map</title>
<meta name="description" content="The charts of this study as a map you can orbit: closer charts share more of the same data, lines say how they connect.">
<link rel="stylesheet" href="../../pug-header.css">
<link rel="stylesheet" href="../../visual-map.css">
</head>
<body>
<!-- Google Tag Manager (noscript) --><noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KF22G6CD" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript><!-- End Google Tag Manager (noscript) -->
<script>
window.VMAP = {{
  spread: 1.4, title: {js(title)}, eyebrow: {js(eb)},
  nodes: [
{(","+chr(10)).join(nodes)}
],
  edges: [
{edges}
]
}};
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
<script src="../../visual-map.js"></script>
<script defer src="../../analytics.js"></script>
<script defer src="../../feedback.js?v=5"></script>
</body>
</html>
'''
    import os;os.makedirs(f'/home/claude/dataviz/{d}/visual',exist_ok=True)
    open(f'/home/claude/dataviz/{d}/visual/index.html','w').write(html)
    print('wrote',d,title,'|',eb)
