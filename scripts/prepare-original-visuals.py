"""Original deterministic decorative art; no input media, fonts, or model weights."""
from hashlib import sha256
from pathlib import Path
import math
import random
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "provenance-visual-candidate"
W, H = 1672, 941

THEMES = {
    "galaxy": ((4,10,26), (25,35,80), (27,163,230), (104,70,200)),
    "ocean": ((3,16,30), (8,72,86), (39,196,180), (35,122,211)),
    "desert": ((20,14,34), (93,49,47), (243,166,86), (190,76,111)),
    "rainbow": ((11,15,40), (41,42,77), (88,223,236), (185,97,228)),
    "candy": ((24,12,42), (73,33,78), (236,118,180), (134,114,245)),
    "hero": ((3,10,23), (12,35,67), (47,224,255), (66,132,242)),
}

def scale(c, k):
    return tuple(round(n*k) for n in c)

def orb(draw, x, y, r, color, bright=1):
    for radius in range(r, 1, -2):
        t = 1 - radius/r
        tone = tuple(min(255,round(a*(.30+.7*t)*bright)) for a in color)
        draw.ellipse((x-radius,y-radius,x+radius,y+radius),fill=tone)
    draw.arc((x-r,y-r,x+r,y+r),200,320,fill=scale(color,.72),width=2)

def art(name, theme, seed):
    sky, deep, accent, alternate = theme
    rng = random.Random(seed)
    raw = Image.new("RGB",(W,H))
    d = ImageDraw.Draw(raw)
    for y in range(H):
        f=y/H
        tone=tuple(round(a*(1-f)+b*f) for a,b in zip(sky,deep))
        d.line((0,y,W,y),fill=tone)
    glow=Image.new("RGB",(W,H)); g=ImageDraw.Draw(glow)
    g.ellipse((W*.46,H*.17,W*.92,H*.99),fill=scale(accent,.24))
    raw=Image.blend(raw,glow.filter(ImageFilter.GaussianBlur(125)),.33)
    d=ImageDraw.Draw(raw)
    for _ in range(145 if name in {"hero","galaxy"} else 62):
        x=rng.randint(10,W-10); y=rng.randint(5,int(H*.7)); r=rng.choices([1,2,3],weights=[10,4,1])[0]
        hue=accent if rng.random()<.58 else (185,208,238)
        d.ellipse((x-r,y-r,x+r,y+r),fill=scale(hue,rng.uniform(.22,.74)))
    if name in {"galaxy","hero"}:
        px,py=int(W*(.75 if name=="hero" else .70)),int(H*.40)
        r=138 if name=="hero" else 115
        orb(d,px,py,r,accent)
        rings=Image.new("RGBA",(W,H))
        dr=ImageDraw.Draw(rings)
        for k in (0,15,33):
            dr.ellipse((px-r*1.72-k,py-r*.36-k*.12,px+r*1.72+k,py+r*.36+k*.12),outline=(*accent,115-k*2),width=2)
        rings=rings.rotate(12,resample=Image.Resampling.BICUBIC,center=(px,py))
        raw.paste(rings,(0,0),rings)
        d=ImageDraw.Draw(raw)
        for i in range(3):
            y=int(H*(.66+i*.095))
            d.line([(0,y+115),(int(W*.46),y),(W,y-48)],fill=scale(alternate,.37+i*.06),width=2)
    elif name=="ocean":
        for i in range(14):
            x=i*141-160
            d.polygon([(x,0),(x+50,0),(x+320,int(H*.65)),(x+230,int(H*.65))],fill=scale(alternate,.13))
        for i in range(29):
            x=rng.randrange(W); y=rng.randrange(200,850); r=rng.randrange(4,22)
            d.ellipse((x-r,y-r,x+r,y+r),outline=scale(accent,.50),width=2)
        for i in range(4):
            y=int(H*(.63+i*.075))
            band=[(x,int(y+42*math.sin(x/170+i))) for x in range(0,W+20,16)]
            d.polygon(band+[(W,H),(0,H)],fill=scale(deep,1.14-i*.18))
    elif name=="desert":
        orb(d,int(W*.75),int(H*.34),112,accent)
        for i in range(5):
            y=int(H*(.54+i*.082))
            band=[(x,int(y+42*math.sin(x/(134+i*23)+i))) for x in range(0,W+20,16)]
            d.polygon(band+[(W,H),(0,H)],fill=scale(alternate,.54-i*.09))
    elif name=="rainbow":
        colors=((249,111,125),(242,169,92),(243,216,114),(133,224,158),(96,199,244),(173,138,238))
        for i,c in enumerate(colors):
            d.arc((int(W*.50)+i*13,int(H*.08)+i*13,int(W*1.16)-i*13,int(H*1.37)-i*13),188,334,fill=scale(c,.73),width=10)
        for y in (int(H*.72),int(H*.86)):
            d.line((0,y,W,y+28),fill=scale(alternate,.34),width=2)
    elif name=="candy":
        for i in range(11):
            x=i*173-30; y=rng.randint(435,740); r=rng.randrange(36,74); c=accent if i%2 else alternate
            d.rounded_rectangle((x-5,y,x+5,H),8,fill=scale(c,.44))
            orb(d,x,y,r,c)
            d.arc((x-r*.72,y-r*.72,x+r*.72,y+r*.72),210,510,fill=scale(c,.73),width=4)
    d.line((0,H-1,W,H-1),fill=scale(deep,.6))
    return raw

def main():
    OUT.mkdir(exist_ok=True)
    records=[]
    montage=Image.new("RGB",(1110,416))
    for index,(name,theme) in enumerate(THEMES.items()):
        image=art(name,theme,range(601,607)[index])
        thumb=image.resize((370,208),Image.Resampling.LANCZOS)
        montage.paste(thumb,((index%3)*370,(index//3)*208))
        for fmt,opts in (("png",{"optimize":True}),("webp",{"quality":88,"method":6})):
            p=OUT/f"{name}.{fmt}"
            with p.open("xb") as output_file:
                image.save(output_file,format=fmt.upper(),**opts)
            with Image.open(p) as saved: assert saved.size==(W,H)
            records.append(f"{sha256(p.read_bytes()).hexdigest()}  {p.name}")
    montage.save(OUT/"review.jpg",quality=90)
    with (OUT/"PROVENANCE.md").open("x",encoding="utf-8") as f:
        f.write("# Original decorative candidates\n\nGenerated from author-written vector geometry, mathematical gradients, and seeded coordinates in scripts/prepare-original-visuals.py. No reference images, third-party media, downloaded models, photographs, fonts or AI assets were used. All six scenes are 1672 x 941. PNG and WEBP are same composition, alternate encodings; do not embed both in one runtime. Review montage is not a runtime asset. This is a staged candidate set, not in any build.\n\n```text\n"+"\n".join(records)+"\n```\n")
    print("verified images",len(records),"total bytes",sum(p.stat().st_size for p in OUT.iterdir()))

if __name__ == "__main__":
    main()

