"""Teknik resim / blueprint çizim yardımcıları. Hizmetler: lacivert zemin, yazılar: kâğıt zemin."""
import math
W,H=1600,900
def f(v): return ('%.1f'%v).rstrip('0').rstrip('.') if isinstance(v,float) else str(v)
def P(*p,kapa=True): return 'M'+'L'.join(f'{f(x)} {f(y)}' for x,y in p)+('Z' if kapa else '')
def rr(x,y,w,h,q=0):
    if not q: return f'M{f(x)} {f(y)}h{f(w)}v{f(h)}h{f(-w)}z'
    return f'M{f(x+q)} {f(y)}h{f(w-2*q)}a{f(q)} {f(q)} 0 0 1 {f(q)} {f(q)}v{f(h-2*q)}a{f(q)} {f(q)} 0 0 1 {f(-q)} {f(q)}h{f(-(w-2*q))}a{f(q)} {f(q)} 0 0 1 {f(-q)} {f(-q)}v{f(-(h-2*q))}a{f(q)} {f(q)} 0 0 1 {f(q)} {f(-q)}z'
class R:
    def __init__(s,koyu):
        s.o=[]; s.n=0; s.des={}
        if koyu: s.B,s.L,s.I,s.G,s.Z='#0a2c52','#eef4f9','#84a5c4','#e3b95f','#113a67'
        else: s.B,s.L,s.I,s.G,s.Z='#fbfaf5','#0b2f57','#7a90a6','#b5842a',None
        s.koyu=koyu
        if koyu: s.o.append(f'<path stroke="{s.Z}" stroke-width="1.6" d="'+''.join(f'M{x} 0V900' for x in range(0,1601,80))+''.join(f'M0 {y}H1600' for y in range(50,900,80))+'"/>')
    def a(s,x): s.o.append(x); return s
    def c(s,d,k=4,c=None,dash=None,dol=None,cap='butt'):
        return s.a(f'<path d="{d}" fill="{dol or "none"}" stroke="{c or s.L}" stroke-width="{f(k)}"'+(f' stroke-linecap="{cap}"' if cap!='butt' else '')+' stroke-linejoin="round"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>')
    def g(s,d,k=4,c=None): return s.c(d,k,c,None,s.B)             # zemini örten kapalı şekil
    def d(s,d,c=None): return s.a(f'<path d="{d}" fill="{c or s.L}"/>')
    def k(s,x,y,w,h,q=0,k=4,c=None): return s.g(rr(x,y,w,h,q),k,c)
    def o_(s,x,y,q,k=4,c=None,dol=True): return s.a(f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(q)}" fill="{s.B if dol else "none"}" stroke="{c or s.L}" stroke-width="{f(k)}"/>')
    def n_(s,x,y,q=6,c=None): return s.a(f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(q)}" fill="{c or s.L}"/>')
    def e(s,x0,y0,x1,y1): return s.c(f'M{f(x0)} {f(y0)}L{f(x1)} {f(y1)}',2.2,s.G,'44 9 8 9')
    def eks(s,x,y,q): return s.e(x-q,y,x+q,y).e(x,y-q,x,y+q)
    def ince(s,d,k=2.4,dash=None): return s.c(d,k,s.I,dash)
    def tara(s,d,adim=15,ters=False,c=None,k=1.7):
        """kesit taraması: 45 derece çizgi deseni"""
        c=c or s.I; b=adim*.7071; ad=f"h{f(adim).replace('.','_')}{'t' if ters else 'd'}{c[1:]}"
        if ad not in s.des: s.des[ad]=f'<pattern id="{ad}" width="{b:.2f}" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate({-45 if ters else 45})"><path d="M{b/2:.2f} 0V20" stroke="{c}" stroke-width="{k}"/></pattern>'
        return s.a(f'<path d="{d}" fill="url(#{ad})"/>')
    def t(s,tr): return s.a(f'<g transform="{tr}">')
    def x(s): return s.a('</g>')
    def kes(s,d): s.n+=1; return s.a(f'<clipPath id="c{s.n}"><path d="{d}"/></clipPath><g clip-path="url(#c{s.n})">')
    def ok(s,x,y,a,b=15,c=None): return s.a(f'<path d="M{-b} {f(-b*.42)}L{b*.6:.1f} 0L{-b} {f(b*.42)}Z" fill="{c or s.L}" transform="translate({f(x)} {f(y)}) rotate({f(a)})"/>')
    def yol(s,p,q=22):
        d=f'M{f(p[0][0])} {f(p[0][1])}'
        for i in range(1,len(p)-1):
            (x0,y0),(x1,y1),(x2,y2)=p[i-1],p[i],p[i+1]; l1=math.hypot(x1-x0,y1-y0) or 1; l2=math.hypot(x2-x1,y2-y1) or 1; k=min(q,l1/2,l2/2)
            d+=f'L{f(float(x1-(x1-x0)/l1*k))} {f(float(y1-(y1-y0)/l1*k))}Q{f(x1)} {f(y1)} {f(float(x1+(x2-x1)/l2*k))} {f(float(y1+(y2-y1)/l2*k))}'
        return d+f'L{f(p[-1][0])} {f(p[-1][1])}'
    def boru(s,p,w=18,q=26,c=None,k=3.6,eks=False):
        d=s.yol(p,q); s.c(d,w,c or s.L); s.c(d,w-2*k,s.B)
        return s.c(d,1.8,s.G,'30 8 6 8') if eks else s
    def su(s,x0,x1,y):
        s.ince(f'M{x0} {y}H{x1}',2.6,'46 9 9 9'); return s
    def suisaret(s,x,y): return s.c(f'M{x-17} {y-28}h34l-17 28z',3,s.I).ince(f'M{x-24} {y+9}h48M{x-14} {y+18}h28')
    def zemin(s,x0,x1,y): s.c(f'M{x0} {y}H{x1}',4); return s.a(f'<path stroke="{s.I}" stroke-width="2.2" d="'+''.join(f'M{x} {y}l-20 20' for x in range(x0+24,x1+1,24))+'"/>')
    def vida(s,x,y,q=7): return s.o_(x,y,q,2.6).c(f'M{f(x-q*.6)} {f(y+q*.6)}L{f(x+q*.6)} {f(y-q*.6)}',2)
    def yazi(s,x,y,m,b=30,c=None): return s.a(f'<text x="{f(x)}" y="{f(y)}" font-family="Arial,Helvetica,sans-serif" font-size="{b}" font-weight="700" fill="{c or s.L}" text-anchor="middle" dominant-baseline="central">{m}</text>')
    def svg(s):
        s.o=[z for z in s.o if not ('fill="none"' in z and 'stroke-width="0' in z and 'stroke-width="0.' not in z.replace('0.1','')) and 'r="0.1"' not in z]
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><defs>{"".join(s.des.values())}</defs><path fill="{s.B}" d="M0 0h{W}v{H}H0z"/>'+''.join(s.o)+'</svg>'
# ---------- parçalar ----------
def pol(x,y,q,a): a=math.radians(a); return x+q*math.cos(a),y+q*math.sin(a)
def yay(x,y,q,a0,a1):
    (x0,y0),(x1,y1)=pol(x,y,q,a0),pol(x,y,q,a1); return f'M{f(x0)} {f(y0)}A{f(q)} {f(q)} 0 {1 if abs(a1-a0)>180 else 0} {1 if a1>a0 else 0} {f(x1)} {f(y1)}'
def motor(r,x,y,s=1):
    """Dört silindirli deniz dizeli, yandan. (x,y): krank ekseni, şanzıman çıkış flanşı solda."""
    r.t(f'translate({x} {y}) scale({s})')
    r.g(P((100,34),(160,34),(174,96),(196,96),(196,112),(72,112),(72,96),(86,96)),3.2); r.g(P((356,34),(416,34),(430,96),(452,96),(452,112),(328,112),(328,96),(342,96)),3.2)
    r.g('M-128-34H-98L-84-58L0-72V64H-62L-98 34H-128Z'); r.c('M-84-58V48M-42-65V64',2.4,r.I); r.k(-150,-46,22,92,3); r.c('M-156-34h34M-156 34h34',5)
    r.k(-70,-86,40,16,4,3)
    r.g('M0-84L70-104V84L0 70Z'); r.c('M22-90V74',2.4,r.I)
    for yy in (-70,-30,14,54): r.vida(56,yy,5)
    r.g('M92 70H424L410 118L262 134L118 118Z'); r.c('M106 84H418',2.4,r.I); r.k(244,132,24,10,2,3)
    r.k(70,-104,362,176,6); r.c('M70 58H432',2.4,r.I)
    r.k(82,-148,340,44,4); r.k(94,-200,316,52,14); r.c('M108-184H396',2.4,r.I)
    for i in range(4): r.k(118+i*78,-214,22,14,3,3); r.c(f'M{129+i*78}-148v44',2.4,r.I)
    r.k(236,-226,32,12,4,3)
    # eşanjör ve egzoz manifoldu
    for i in range(4): r.k(116+i*76,-84,30,26,3,2.8)
    r.k(96,-62,316,46,22); r.c('M130-62v46M378-62v46',2.6); r.c('M140-39H368',2,r.G,'30 7 6 7')
    for yy in (-52,-26): r.vida(112,yy,4)
    # marş, yağ filtresi, kapaklar
    r.k(84,8,96,38,10,3.2); r.c('M112 8v38',2.4,r.I); r.k(296,-4,46,14,4,3.2); r.k(299,10,40,62,8,3.2); r.c('M308 18v46M319 18v46M330 18v46',2,r.I)
    for i in range(2): r.o_(214+i*52,26,16,2.8)
    # turbo
    r.o_(40,-150,38); r.o_(40,-150,15,3); r.c('M40-112V-96M66-178L94-178',3); r.g('M8-172L-30-190V-140L4-132',3.4)
    # kasnaklar ve kayış
    r.k(432,-112,14,176,2,3.2); r.c('M491 22A42 42 0 0 1 411 32M491 18L489-108M413-112L408 16',.01)
    r.c('M497 16L492-106A32 32 0 0 0 428-108L413 14A42 42 0 0 0 497 16Z',3.2,None,None,r.B); r.o_(455,16,34,3.2); r.o_(455,16,11,3); r.o_(460,-106,24,3.2); r.o_(460,-106,8,3); r.o_(456,-48,18,3); r.o_(456,-48,6,2.6)
    r.x()
def perv_yan(r,x,y,s=1,c=None):
    """pervane yandan; göbek merkezi"""
    c=c or r.G; r.t(f'translate({x} {y}) scale({s})')
    r.g('M22-28C-20-52-30-108-2-146C36-124 46-66 32-28ZM22 28C-20 52-30 108-2 146C36 124 46 66 32 28Z',4.5,c); r.c('M-2-146C16-112 20-66 24-28M-2 146C16 112 20 66 24 28',2.2,c)
    r.g('M44-28H-14C-42-24-58-10-60 0C-58 10-42 24-14 28H44Z',4.5,c); r.c('M-14-28V28',2.2,c); r.x()
def yat_yan(r,x,y,s=1,ic=False):
    """motoryat yandan görünüş; x,y: su hattı, kıç"""
    r.t(f'translate({x} {y}) scale({s})')
    r.g('M-4 26L-18-78L470-86C560-92 650-112 716-136C690-54 634 34 566 40L60 44C30 42 6 36-4 26Z'); r.c('M-8-6H628',2.6,r.I); r.c('M-15-60L470-68C556-74 634-92 694-112',2.4,r.I)
    r.g('M64-79L98-168H386C436-158 484-122 512-88Z'); r.c('M112-94L132-150H378C412-142 440-122 460-102Z',3)
    r.c('M196-150V-94M282-150V-95M360-150V-97',2.6); r.g('M156-168L182-230H336C358-214 372-190 382-168Z'); r.c('M196-180L212-218H330C342-208 350-194 356-180Z',3); r.k(170,-246,196,14,6,3.4)
    r.c('M262-246V-312M240-312H284M236-322h52v12h-52zM300-246L308-296',3)
    r.c('M508-108L650-134L706-150M540-112V-90M588-122V-98M640-132V-110',2.8)
    if not ic:
        for i in range(3): r.k(150+i*98,-52,50,20,10,2.8)
    r.x()
def yelkenli(r,x,y,s=1,yelken=True):
    """yelkenli profil; x,y: direk dibi, güverte. Baş sağda."""
    r.t(f'translate({x} {y}) scale({s})')
    r.g('M-330-2C-200 10 120 8 372-22C340 34 250 74 60 80H-180C-260 78-316 48-344 16Z'); r.c('M-336 32C-200 42 180 42 330 12',2.2,r.I)
    r.g('M-40 80H72L44 206C40 222 18 228-20 228C-60 228-96 220-98 208C-96 198-60 200-34 200Z'); r.g('M-282 76L-236 80L-246 178H-276Z',3.6)
    r.g('M-150 3L-120-30H84C116-26 140-10 158-1Z',3.6); r.k(-92,-22,60,12,5,2.6); r.k(-10,-22,60,12,5,2.6)
    r.g('M-5-2V-660H5V-2Z',3); r.c('M0-655L368-24M0-655L-332-2',2.6); r.c('M-46-240H46M-34-440H34',4); r.c('M0-650L-34-440L-46-240L-22 0M0-650L34-440L46-240L22 0',2,r.I); r.c('M-8-62H-262',5)
    if yelken:
        r.c('M-10-640C-90-470-200-250-258-76L-10-74',3.2); r.c('M-10-480L-92-466M-10-340L-158-324M-10-200L-212-186',2.2,r.I); r.c('M22-610C70-420 200-190 340-44L30-50C44-240 40-430 22-610',3.2)
        r.c('M26-420L112-370M34-230L212-176',2.2,r.I)
    r.x()
def pompa(r,x,y,q=42,yon=-90):
    r.o_(x,y,q); p=[pol(x,y,q,yon),pol(x,y,q,yon+130),pol(x,y,q,yon-130)]; r.c(P(*p),3.2)
def vana(r,x,y,dik=False,b=26):
    r.t(f'translate({x} {y})'+(' rotate(90)' if dik else '')); r.g(f'M{-b} {f(-b*.6)}V{f(b*.6)}L{b} {f(-b*.6)}V{f(b*.6)}Z',3.6); r.c(f'M0 0V{f(-b*1.15)}M{f(-b*.55)} {f(-b*1.15)}H{f(b*.55)}',3.6); r.x()
def filtre(r,x,y,s=1):
    r.t(f'translate({x} {y}) scale({s})'); r.k(-46,-58,92,116,8); r.k(-56,-74,112,18,4,3.6); r.k(-14,-90,28,16,4,3.4); r.c('M-28-46V42H28V-46',2.6,r.I,'10 6'); r.c('M-28-20H28M-28 0H28M-28 20H28',2,r.I,'6 6'); r.x()
def gosterge(r,x,y,q,a,k=4):
    r.o_(x,y,q,k)
    for i in range(11):
        t=-210+i*24; (x0,y0),(x1,y1)=pol(x,y,q*.84,t),pol(x,y,q*(.62 if i%5==0 else .72),t); r.c(f'M{f(x0)} {f(y0)}L{f(x1)} {f(y1)}',3 if i%5==0 else 2,None if i%5==0 else r.I)
    xx,yy=pol(x,y,q*.6,a); r.c(f'M{x} {y}L{f(xx)} {f(yy)}',4,r.G,cap='round'); r.n_(x,y,q*.09)
def zincir(r,pts,b=24,k=3):
    son=pts[0]; n=0
    for q in pts:
        if math.hypot(q[0]-son[0],q[1]-son[1])>=b:
            mx,my=(q[0]+son[0])/2,(q[1]+son[1])/2; a=math.degrees(math.atan2(q[1]-son[1],q[0]-son[0]))
            r.a(f'<g transform="translate({f(mx)} {f(my)}) rotate({f(a)})">'+(f'<rect x="{f(-b*.72)}" y="{f(-b*.34)}" width="{f(b*1.44)}" height="{f(b*.68)}" rx="{f(b*.34)}" fill="none" stroke="{r.L}" stroke-width="{k}"/>' if n%2 else f'<path d="M{f(-b*.72)} 0H{f(b*.72)}" stroke="{r.L}" stroke-width="{k*1.9:.1f}" stroke-linecap="round"/>')+'</g>'); son=q; n+=1
