import math
W,H=1600,900
class Tema:
    def __init__(s,koyu):
        s.koyu=koyu
        if koyu: s.bg,s.cizgi,s.ince,s.dolgu,s.dolgu2,s.altin,s.sicak,s.soguk,s.vurgu='#06294e','#e3eaf0','#86a0b9','#0c3c6c','#0a325b','#e0bf7b','#e58f5e','#7fb9e0','#123f70'
        else: s.bg,s.cizgi,s.ince,s.dolgu,s.dolgu2,s.altin,s.sicak,s.soguk,s.vurgu='#efe9dc','#073a6b','#6f8aa3','#fffdf8','#e2dccd','#c08f35','#cc6538','#3b84b6','#dfe6e8'
class C:
    def __init__(s,koyu=True): s.t=Tema(koyu); s.o=[]
    def a(s,x): s.o.append(x); return s
    def yol(s,d,c=None,w=5,f='none',dash=None,cap='round',op=None): return s.a(f'<path d="{d}" fill="{f}" stroke="{c or s.t.cizgi}" stroke-width="{w}" stroke-linecap="{cap}" stroke-linejoin="round"'+(f' stroke-dasharray="{dash}"' if dash else '')+(f' opacity="{op}"' if op else '')+'/>')
    def kutu(s,x,y,w,h,r=8,f=None,c=None,k=5): return s.a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f or s.t.dolgu}" stroke="{c or s.t.cizgi}" stroke-width="{k}" stroke-linejoin="round"/>')
    def daire(s,x,y,r,f='none',c=None,k=5): return s.a(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{c or s.t.cizgi}" stroke-width="{k}"/>')
    def elips(s,x,y,a,b,f='none',c=None,k=5,rot=0): return s.a(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" stroke="{c or s.t.cizgi}" stroke-width="{k}" transform="rotate({rot} {x} {y})"/>')
    def ciz(s,*p,c=None,w=3,dash=None): return s.yol('M'+' L'.join(f'{x} {y}' for x,y in p),c or s.t.ince,w,dash=dash)
    def boru(s,p,c,w=16,kilif=True,r=26):
        # kosesi yuvarlatilmis hat: dista kontur, icte akiskan/iletken
        d=f'M{p[0][0]} {p[0][1]}'
        for i in range(1,len(p)-1):
            (x0,y0),(x1,y1),(x2,y2)=p[i-1],p[i],p[i+1]
            l1=math.hypot(x1-x0,y1-y0);l2=math.hypot(x2-x1,y2-y1);q=min(r,l1/2,l2/2)
            d+=f' L{x1-(x1-x0)/l1*q:.1f} {y1-(y1-y0)/l1*q:.1f} Q{x1} {y1} {x1+(x2-x1)/l2*q:.1f} {y1+(y2-y1)/l2*q:.1f}'
        d+=f' L{p[-1][0]} {p[-1][1]}'
        if kilif: s.yol(d,s.t.cizgi,w+8,cap='butt'); 
        return s.yol(d,c,w,cap='butt' if kilif else 'round')
    def ok(s,x,y,ang,c=None,b=13):
        return s.a(f'<path d="M{-b} {-b*.8} L{b} 0 L{-b} {b*.8} Z" fill="{c or s.t.cizgi}" transform="translate({x} {y}) rotate({ang})"/>')
    def yazi(s,x,y,m,b=30,c=None,k=700,cp='middle'): return s.a(f'<text x="{x}" y="{y}" font-family="Manrope" font-size="{b}" font-weight="{k}" fill="{c or s.t.cizgi}" text-anchor="{cp}" dominant-baseline="central">{m}</text>')
    def no(s,x,y,n,r=25): s.a(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{s.t.altin}"/>'); return s.yazi(x,y+1,n,27,'#06294e',800)
    def grup(s,tr): s.a(f'<g transform="{tr}">'); return s
    def son(s): s.a('</g>'); return s
    def svg(s): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{s.t.bg}"/>'+''.join(s.o)+'</svg>'
def cokgen(p): return 'M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+' Z'
