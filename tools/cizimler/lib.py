"""Düz renkli vektör çizimler için küçük SVG yardımcıları. Metin/yazı tipi kullanmaz."""
import math
W,H=1600,900
# palet
D='#071f3d';N='#0b2f57';N1='#123f70';N2='#1b5490';M='#3f7fb5';M2='#2c6496';A='#a9cbe6';A2='#7fb0d6'
K='#f7f3e9';K2='#ddd5c3';K3='#c3b9a3';G='#e0b04f';G2='#bd8c33';R='#e2714a';R2='#bd5432';S='#ccd6de';S2='#9eadba';S3='#6d7f90'
KZ='#efe9dc';KZ2='#e2d9c5';KZ3='#d3c8af';Y='#5f9b7c';Y2='#477d62'
def f(v): return ('%.1f'%v).rstrip('0').rstrip('.') if isinstance(v,float) else str(v)
class V:
    def __init__(s,bg): s.bg=bg; s.o=[]; s.n=0
    def a(s,x): s.o.append(x); return s
    def r(s,x,y,w,h,q,c,op=None): return s.a(f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}"'+(f' rx="{f(q)}"' if q else '')+f' fill="{c}"'+(f' opacity="{op}"' if op else '')+'/>')
    def c(s,x,y,q,c,op=None): return s.a(f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(q)}" fill="{c}"'+(f' opacity="{op}"' if op else '')+'/>')
    def h(s,x,y,q,c,w,dash=None,op=None): return s.a(f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(q)}" fill="none" stroke="{c}" stroke-width="{f(w)}"'+(f' stroke-dasharray="{dash}"' if dash else '')+(f' opacity="{op}"' if op else '')+'/>')
    def e(s,x,y,p,q,c,rot=0,op=None): return s.a(f'<ellipse cx="{f(x)}" cy="{f(y)}" rx="{f(p)}" ry="{f(q)}" fill="{c}"'+(f' transform="rotate({f(rot)} {f(x)} {f(y)})"' if rot else '')+(f' opacity="{op}"' if op else '')+'/>')
    def p(s,d,c,op=None,kural=None): return s.a(f'<path d="{d}" fill="{c}"'+(f' opacity="{op}"' if op else '')+(f' fill-rule="{kural}"' if kural else '')+'/>')
    def g(s,pts,c,op=None): return s.p('M'+' '.join(f'{f(x)} {f(y)}' for x,y in pts)+'Z',c,op)
    def l(s,d,c,w,cap='round',dash=None,op=None): return s.a(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{f(w)}" stroke-linecap="{cap}" stroke-linejoin="round"'+(f' stroke-dasharray="{dash}"' if dash else '')+(f' opacity="{op}"' if op else '')+'/>')
    def t(s,tr): return s.a(f'<g transform="{tr}">')
    def x(s): return s.a('</g>')
    def kes(s,d):
        s.n+=1; return s.a(f'<clipPath id="k{s.n}"><path d="{d}"/></clipPath><g clip-path="url(#k{s.n})">')
    # yuvarlak köşeli hat
    def yol(s,p,q=34):
        d=f'M{f(p[0][0])} {f(p[0][1])}'
        for i in range(1,len(p)-1):
            (x0,y0),(x1,y1),(x2,y2)=p[i-1],p[i],p[i+1]; l1=math.hypot(x1-x0,y1-y0) or 1;l2=math.hypot(x2-x1,y2-y1) or 1;k=min(q,l1/2,l2/2)
            d+=f'L{f(float(x1-(x1-x0)/l1*k))} {f(float(y1-(y1-y0)/l1*k))}Q{f(x1)} {f(y1)} {f(float(x1+(x2-x1)/l2*k))} {f(float(y1+(y2-y1)/l2*k))}'
        return d+f'L{f(p[-1][0])} {f(p[-1][1])}'
    def hat(s,p,c,w=20,isik=None,q=34,cap='butt'):
        d=s.yol(p,q); s.l(d,c,w,cap)
        if isik: s.l(d,isik,w*.28,cap)
        return s
    def ok(s,x,y,a,c,b=20): return s.a(f'<path d="M{-b} {f(-b*.9)}L{b} 0L{-b} {f(b*.9)}Z" fill="{c}" stroke="{c}" stroke-width="{f(b*.35)}" stroke-linejoin="round" transform="translate({f(x)} {f(y)}) rotate({f(a)})"/>')
    def arti(s,x,y,b,c,w=9): return s.l(f'M{f(x-b)} {f(y)}H{f(x+b)}M{f(x)} {f(y-b)}V{f(y+b)}',c,w)
    def eksi(s,x,y,b,c,w=9): return s.l(f'M{f(x-b)} {f(y)}H{f(x+b)}',c,w)
    def svg(s): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><path fill="{s.bg}" d="M0 0h{W}v{H}H0z"/>'+''.join(s.o)+'</svg>'
def rr(x,y,w,h,q): return f'M{f(x+q)} {f(y)}h{f(w-2*q)}a{q} {q} 0 0 1 {q} {q}v{f(h-2*q)}a{q} {q} 0 0 1 {-q} {q}h{f(-(w-2*q))}a{q} {q} 0 0 1 {-q} {-q}v{f(-(h-2*q))}a{q} {q} 0 0 1 {q} {-q}z'
def dalga(y,b,g,x0=-40,x1=1640):
    d=f'M{x0} {y}'; x=x0; k=1
    while x<x1: d+=f'q{f(g/4)} {f(-b)} {f(g/2)} 0t{f(g/2)} 0'; x+=g
    return d+f'V{H}H{x0}Z'
# ---- nesneler ----
def kutu(v,x,y,w,h,q,c,g,alt=.5,yan=False):
    """gölge şeritli kutu"""
    v.kes(rr(x,y,w,h,q)); v.r(x,y,w,h,0,c)
    if yan: v.r(x+w*(1-alt),y,w*alt+1,h,0,g)
    else: v.r(x,y+h*(1-alt),w,h*alt+1,0,g)
    return v.x()
def gosterge(v,x,y,q,aci=-40,c=K,ib=R,cer=D,yay=None):
    v.c(x,y,q,cer); v.c(x,y,q*.82,c)
    if yay:
        for a0,a1,cc in yay:
            f0,f1=math.radians(a0-90),math.radians(a1-90); rr_=q*.64
            v.l(f'M{f(x+rr_*math.cos(f0))} {f(y+rr_*math.sin(f0))}A{f(rr_)} {f(rr_)} 0 {1 if a1-a0>180 else 0} 1 {f(x+rr_*math.cos(f1))} {f(y+rr_*math.sin(f1))}',cc,q*.17,'butt')
    a=math.radians(aci-90); v.l(f'M{f(x)} {f(y)}L{f(x+q*.55*math.cos(a))} {f(y+q*.55*math.sin(a))}',ib,q*.1); v.c(x,y,q*.13,cer)
def aku(v,x,y,w=240,h=190,c=K,g=K2,bant=M,tip='li',seviye=3):
    v.r(x+w*.14,y-22,w*.14,26,4,R2); v.r(x+w*.72,y-22,w*.14,26,4,S3)
    kutu(v,x,y,w,h,16,c,g,.32); 
    v.kes(rr(x,y,w,h,16)); v.r(x,y+h*.0,w,h*.17,0,bant); v.x()
    v.arti(x+w*.21,y+h*.33,11,R,7); v.eksi(x+w*.79,y+h*.33,11,S3,7)
    for i in range(4): v.r(x+w*.21+i*w*.15,y+h*.52,w*.1,h*.26,5,Y if i<seviye else K3)
def motor(v,x,y,s=1,ayna=False,c=M,g=M2,kapak=G,kg=G2,sicak=None):
    """x,y: krank ekseninin şanzıman ucundaki noktası. Şanzıman solda."""
    v.t(f'translate({f(x)} {f(y)}) scale({"-" if ayna else ""}{s} {s})')
    v.p('M40 70h110v44H26z',D); v.p('M330 70h110v44H316z',D)                 # ayaklar
    v.p('M120 62H440L408 130H152Z',S3); v.r(120,62,320,18,0,D,.25)           # karter
    v.p('M0-46h26v-14h84v124H40L26 50H0z',S2); v.p('M0 4h26v0h84v60H40L26 50H0z',S3); v.r(-16,-52,20,104,5,S) # şanzıman + flanş
    kutu(v,104,-84,350,156,12,c,g,.42)                                       # blok
    for i in range(4): v.r(136+i*76,-22,46,62,8,D,.16)
    kutu(v,120,-134,318,56,8,A2 if not sicak else R,M if not sicak else R2,.35)                               # kafa
    kutu(v,134,-184,290,56,18,kapak,kg,.36)                                  # külbütör kapağı
    for i in range(3): v.r(196+i*76,-196,22,20,5,D)
    v.c(480,10,46,D); v.c(480,10,20,S); v.c(486,-96,34,D); v.c(486,-96,14,S) # kasnaklar
    v.l('M526 10L519-90M434 10L453-100M455-110Q486-136 512-116',D,10)
    v.x()
def pervane(v,x,y,s=1,c=G,g=G2):
    """yandan pervane; x,y göbek merkezi"""
    v.t(f'translate({f(x)} {f(y)}) scale({s})')
    v.p('M6-14C-34-46-44-112-8-150C30-128 40-60 22-14Z',c); v.p('M6-14C6-60 0-110-8-150C30-128 40-60 22-14Z',g)
    v.p('M6 14C-34 46-44 112-8 150C30 128 40 60 22 14Z',g); v.p('M6 14C-34 46-44 112-8 150C-6 108-4 60 10 14Z',c)
    v.p('M34-26H-10C-40-24-58-10-62 0C-58 10-40 24-10 26H34Z',c); v.p('M34 2H-62C-58 10-40 24-10 26H34Z',g)
    v.e(2,0,18,40,c,8); v.x()
def buyutec(v,x,y,q,ic=None,aci=45,sap=D,cer=G):
    a=math.radians(aci); x1,y1=x+math.cos(a)*(q+8),y+math.sin(a)*(q+8); x2,y2=x+math.cos(a)*(q*2.05),y+math.sin(a)*(q*2.05)
    v.l(f'M{f(x1)} {f(y1)}L{f(x2)} {f(y2)}',S2,q*.16,'butt'); xm,ym=x+math.cos(a)*(q*1.32),y+math.sin(a)*(q*1.32)
    v.l(f'M{f(xm)} {f(ym)}L{f(x2)} {f(y2)}',sap,q*.27)
    if ic: v.kes(f'M{f(x-q)} {f(y)}a{f(q)} {f(q)} 0 1 0 {f(2*q)} 0a{f(q)} {f(q)} 0 1 0 {f(-2*q)} 0z'); ic(); v.x()
    v.h(x,y,q,cer,q*.13)
def kagit(v,x,y,w,h,satir=4,rot=0,tik=True,kopca=True):
    v.t(f'translate({f(x)} {f(y)}) rotate({f(rot)})'); v.r(0,0,w,h,14,M2); v.r(w*.07,h*.07,w*.86,h*.87,6,'#fffdf8')
    if kopca: v.r(w*.32,-h*.03,w*.36,h*.1,8,G)
    for i in range(satir):
        yy=h*(.24+i*.68/satir)
        v.c(w*.21,yy,w*.055,Y if tik and i<satir-1 else K3)
        if tik and i<satir-1: v.l(f'M{f(w*.185)} {f(yy)}l{f(w*.018)} {f(w*.02)}l{f(w*.034)} {f(-w*.04)}','#fff',w*.016)
        v.r(w*.34,yy-w*.022,w*(.46 if i%2==0 else .34),w*.044,w*.02,S2)
    v.x()
def filtre(v,x,y,s=1,c=A,ic=M):
    """deniz suyu filtresi: şeffaf gövde, sepet; x,y üst orta"""
    v.t(f'translate({f(x)} {f(y)}) scale({s})'); kutu(v,-52,30,104,150,14,c,A2,.5,True)
    for i in range(4): v.r(-32,60+i*26,64,10,5,ic,.75)
    v.r(-64,0,128,38,10,D); v.r(-18,-20,36,24,6,G); v.r(-60,172,120,20,8,D); v.x()
def pompa(v,x,y,s=1,c=R,g=R2):
    """x,y: çark merkezi, motor sağda"""
    v.t(f'translate({f(x)} {f(y)}) scale({s})'); kutu(v,40,-46,170,92,16,S,S2,.45); 
    for i in range(4): v.r(84+i*28,-46,10,92,0,S3,.45)
    v.r(206,-26,18,52,5,D); v.p('M20 60h170l14 26H6z',D); v.c(0,0,70,g); v.c(0,0,56,c)
    for i in range(6): a=math.radians(i*60+15); v.l(f'M0 0L{f(40*math.cos(a))} {f(40*math.sin(a))}',K,13)
    v.c(0,0,15,D); v.x()
def vana(v,x,y,s=1,rot=0,kol=R):
    v.t(f'translate({f(x)} {f(y)}) rotate({rot}) scale({s})'); v.r(-46,-24,92,48,8,G); v.r(-46,2,92,22,0,G2); v.r(-58,-32,18,64,5,G2); v.r(40,-32,18,64,5,G2); v.r(-8,-52,16,34,3,S3); v.r(-14,-66,92,20,9,kol); v.x()
def yat(v,x,y,s=1):
    """motoryat; x,y: su hattında kıç"""
    v.t(f'translate({f(x)} {f(y)}) scale({s})')
    v.p('M0 40L-16-74H470C560-78 640-100 700-126C684-44 620 40 560 40Z',K); v.p('M0 40L-6-6H610C594 18 576 40 560 40Z',N); v.p('M-6-6H610L616-18H-8Z',G)
    v.p('M60-74L92-160H380C430-150 474-116 500-76Z',K2); v.p('M108-90L128-142H372C404-134 430-114 446-90Z',N1)
    v.p('M150-160L176-222H330C352-206 366-184 376-160Z',K); v.p('M190-172L206-210H322C334-200 342-186 348-172Z',N1); v.r(196,-240,150,16,8,K2); v.l('M252-240V-296',S2,7); v.p('M226-300h52v14h-52z',R); 
    for i in range(3): v.r(150+i*96,-60,50,22,11,N1)
    v.l('M500-104H640M530-78V-104M580-84V-104M640-104L664-112',S2,6); v.x()
