# id, selector, closest, wait(s)   (selector may be an #id or a full selector; closest container to show)
C=".card"
PAGES={
 "big-mac":("bm",[(i,"#c-bm",C,6) for i in "feast lost home then infl same".split()]),
 "park-amenities":("pk",[("c1","#card1",C,6),("c1b","#card1b",C,6),("c2","#card2",C,9),("c2b","#card2b",C,6),("c3","#card3",C,6),("c4","#card4",C,6)]),
 "bears-will-be-boys":("bw",[("c1","#c1",C,6),("c1b","#c1b",C,6),("c1c","#c1c",C,6),("c2","#c2",C,6),("c3","#c3",C,6)]),
 "bigs-backyard":("bb",[("attrition","#chart-attrition",".bb-card",7),("yarddots","#chart-yarddots",".bb-card",7),("yardhaz","#chart-yardhaz",".bb-card",7),("hazard","#chart-hazard",".bb-card",7),("lap","#chart-lap",".bb-card",7),("stops","#chart-stops",".bb-card",7),("depth","#chart-depth",".bb-card",7),("rest","#chart-rest",".bb-card",7)]),
 "census-century":("cc",[("rank","#rank .plate",None,8),("map","#map .plate",None,14),("share","#share .plate",None,8),("growth","#growth .plate",None,8)]),
 "cfb-budgets":("cf",[("kf","#kf","section",8),("fl","#fl","section",12),("pr","#pr","section",8),("gp","#gp","section",8),("cf","#cf","section",8),("pt","#pt","section",8)]),
 "data-centers":("dc",[("map","#c-map",C,10),("who","#c-who",C,4),("size","#c-size",C,4),("push","#c-pb",C,4)]),
 "deadliest-animals":("da",[("c1","#c1",C,8),("c2","#c2",C,8),("c3","#c3",C,8),("c4","#c4",C,8)]),
 "gen-z-betting":("gb",[("c1","#c1",C,6),("c2","#c2",C,6),("c3","#c3",C,6),("c4","#c4",C,7)]),
 "himalayan-climbing":("hm",[("c1","#c1",C,8),("c2a","#c2a",C,8),("c3","#c3",C,8),("c4","#c4",C,10),("c5","#c5",C,12)]),
 "hot-air-balloons":("hb",[("surv","#card-surv",None,12),("mk","#c-mk",C,8),("size","#card-size",None,10),("ani","#c-ani",C,8),("seen","#c-seen",C,8)]),
 "likely-phrases":("lp",[("c1","#c1",C,8),("c2","#c2",C,8),("c3","#ladder-card",None,8),("c4","#c4",C,8)]),
 "mn-turkey":("mt",[("waffle","#c-waffle",C,8),("states","#c-states",C,8),("markets","#c-markets",C,8),("flow","#c-flow",C,10)]),
 "more-cowbell":("mc",[("rank","#rank",".panel",8),("trend","#chart",".panel",12)]),
 "new-years-resolutions":("ny",[("c1","#c1",C,6),("c2","#c2",C,6),("c3","#c3",C,6),("c4","#c4",C,9)]),
 "periodic-table-ai":("pt",[("money","#c-pt",C,6),("mom","#c-pt",C,6),("chase","#c-pt",C,6),("checks","#c-pt",C,6),("claim","#c-pt",C,6)]),
 "women-conductors":("wc",[(i,"#c-score",C,6) for i in "baton bench climb lifers running firsts".split()]+[("ladder","#c-ladder",C,6)]),
 "twelve-days-christmas":("xm",[("swans","#c-xm",C,6),("cost","#c-xm",C,6),("movers","#c-xm",C,6),("online","#c-xm",C,6),("flip","#c-xm",C,6),("return","#c-xm",C,6)]),
  "gpu-price-performance":("gpu",[(i,"#c-gpu",C,6) for i in "flip records rack price".split()]),
  "living-planet-index":("lpi",[("drop","#c-lpi",C,6),("half","#c-lpi",C,6),("hurt","#c-lpi",C,6),("slow","#c-lpi",C,6),("sure","#c-lpi",C,6),("up","#c-lpi",C,6)]),

 "oil-production":("oil",[("baton","#c-oil",C,6),("sprint","#c-oil",C,6),("cliffs","#c-oil",C,6),("peak","#c-oil",C,6),("comeback","#c-oil",C,6)]),
 "pisa-2025":("pz",[("ai","#c-ai",C,9),("bd","#c-bd",C,9),("bm","#c-bm",C,9),("cor","#c-cor",C,9),("aa","#c-aa",C,9)]),
 "services-trade":("st",[("c1","#c1",C,6),("c2","#c2",C,6),("c3","#c3",C,6),("c4","#c4",C,10),("c5","#c5",C,10)]),
 "space-launches":("sl",[("map","#c-map",C,10),("cad","#c-cad",C,6),("lat","#c-lat",C,6),("fail","#c-fail",C,4)]),
 "taylor-swift-tours":("ts",[("c1","#c-mat",C,6),("c2","#c-len",C,6),("c3","#c-dots",C,6),("c4","#c-age",C,6),("votd","#c-vB",C,11)]),
 "tourism-nights":("tn",[("map","#map-sec .panel",None,14),("monthly","#monthly",".panel",8),("slope","#slope",".panel",8),("heat","#heat",".panel",8),("scatter","#scatter",".panel",8),("perres","#perres",None,8)]),
 "ufo-sightings":("uf",[("map","#map",".mapwrap",8),("fun","#cFun",C,8),("rate","#cRate",C,8),("hour","#cHour",C,8),("shape","#cShape",C,8),("dur","#cDur",C,8)]),
 "world-population":("wp",[("c0","#c0",C,12),("c1","#c1",C,12),("c2b","#c2b",C,10),("c3a","#c3a",C,10),("c4","#c4",C,10)]),
}
def key(d,i): return "vm-%s-%s"%(PAGES[d][0],i)
