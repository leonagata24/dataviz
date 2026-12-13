import sys,glob
from PIL import Image
d=sys.argv[1];sch=sys.argv[2] if len(sys.argv)>2 else 'light'
fs=sorted(glob.glob(f'/home/claude/dataviz/{d}/visual/*-{sch}.webp'))
ims=[Image.open(f).convert('RGB') for f in fs]
W=420;cols=3
th=[im.resize((W,int(im.height*W/im.width))) for im in ims]
rows=[th[i:i+cols] for i in range(0,len(th),cols)]
H=sum(max(t.height for t in r)+24 for r in rows)
sh=Image.new('RGB',(W*cols,H),'#888');y=0
from PIL import ImageDraw
dr=ImageDraw.Draw(sh)
for ri,r in enumerate(rows):
    for ci,t in enumerate(r):
        sh.paste(t,(ci*W,y+20));dr.text((ci*W+4,y+4),fs[ri*cols+ci].split('/')[-1],fill='white')
    y+=max(t.height for t in r)+24
sh.save(f'/tmp/sheet-{d}.png');print(sh.size)
