from lib import *
def arma():
    r=R(1); c=r.c
    yelkenli(r,560,640,.88); r.su(120,1000,704); r.suisaret(170,704); r.e(560,30,560,880)
    # ayrıntı 1: liftin uskuru
    r.t('translate(1240 250) rotate(-90)')
    r.k(-8,-240,16,90,2,3.4); 
    for i in range(9): c(f'M-8 {-232+i*9}L8 {-227+i*9}',1.8)
    r.k(-8,150,16,90,2,3.4)
    for i in range(9): c(f'M-8 {158+i*9}L8 {163+i*9}',1.8)
    r.k(-26,-156,52,312,10); r.k(-13,-104,26,208,13,3); r.c('M-26-120H26M-26 120H26',2.4,r.I); r.k(-7,-100,14,70,2,2.6); r.k(-7,30,14,70,2,2.6)
    for i in range(6): c(f'M-7 {-92+i*10}L7 {-88+i*10}M-7 {40+i*10}L7 {44+i*10}',1.6)
    r.g('M-22 240H22V268H-22ZM-22 268V320A22 22 0 0 0 22 320V268H9V316A9 9 0 0 1-9 316V268Z',3.4); r.o_(0,316,10,3)
    r.g('M-22-240H22V-268H-22ZM-14-268L-10-330H10L14-268Z',3.4); r.x(); r.e(850,250,1590,250)
    # ayrıntı 2: makara (iki görünüş)
    r.t('translate(1090 620)'); r.o_(0,0,104); r.o_(0,0,84,3,r.I); r.o_(0,0,34,3); r.o_(0,0,12,3); 
    for i in range(12): r.o_(*pol(0,0,23,i*30),4,2)
    r.c('M-84 6V190M84 6V190',9,r.G); r.c('M-84 6A84 84 0 0 1 84 6',9,r.G); r.g('M-30-96L-22-150H22L30-96Z',3.4); r.o_(0,-166,24); r.o_(0,-166,12,3); r.eks(0,0,132); r.x()
    r.t('translate(1400 620)'); r.k(-46,-110,18,220,6); r.k(28,-110,18,220,6); r.tara(rr(-46,-110,18,220,6)+rr(28,-110,18,220,6),10); r.g('M-26-84H26L12-70V-34H-12V-70ZM-26 84H26L12 70V34H-12V70Z',3.4); r.tara('M-26-84H26L12-70V-34H-12V-70ZM-26 84H26L12 70V34H-12V70Z',9,True); r.k(-58,-10,116,20,3); r.o_(0,-92,11,3,r.G); r.o_(0,92,11,3,r.G); r.g('M-46-110L-16-150H16L46-110Z',3.4); r.k(-14,-190,28,42,8,3.4); r.e(0,-215,0,150); r.e(-90,0,90,0); r.x()
    return r
def guverte():
    r=R(1); c=r.c
    # yandan görünüş
    r.d('M1560 300H620L400 270C440 350 500 400 580 430H1560Z',r.B); c('M1560 300H620L400 270C440 350 500 400 580 430H1560'); r.c('M1560 324H626L416 296',2.4,r.I); c('M1560 284H620L404 254',3)
    c('M560 262L520 128H1560M760 284V128M1000 284V128M1240 284V128M1480 284V128',3.4); r.ince('M538 196H1560')
    r.g('M620 284L400 252L380 268L396 292L620 306Z',3.6); r.o_(396,268,22); r.o_(396,268,7,3)
    zincir(r,[(396+i*2,244+i*.06) for i in range(0,196)],26,3)
    r.k(764,260,180,22,3); r.k(866,190,110,72,12); r.o_(812,222,48); r.o_(812,222,36,2.6,r.I); r.o_(812,222,10,3)
    for i in range(6): c(f'M{f(pol(812,222,18,i*60)[0])} {f(pol(812,222,18,i*60)[1])}L{f(pol(812,222,34,i*60)[0])} {f(pol(812,222,34,i*60)[1])}',2.6)
    r.eks(812,222,66)
    r.t('translate(368 282) rotate(20)'); r.o_(0,0,14,3.4,r.G); r.g('M-9 12H9V190H-9Z',4,r.G); r.g('M0 150L-92 220L-60 262L0 226L60 262L92 220Z',4,r.G); c('M0 150V226',2.4,r.G); r.x()
    r.k(1110,264,70,20,3,3.4); r.k(1080,244,130,16,8,3.6)
    # izdüşüm çizgileri
    for x in (396,812,1145): r.ince(f'M{x} 340V500' if x>400 else f'M{x} 310V500',2,'6 8')
    # üstten görünüş
    r.g('M1560 520H900C700 540 520 600 400 668C520 736 700 796 900 816H1560',4.5); r.c('M1560 540H904C716 560 550 612 452 668C550 724 716 776 904 796H1560',2.4,r.I); r.e(340,668,1590,668)
    r.g('M640 650H384V686H640Z',3.6); r.k(388,650,18,36,3,3); zincir(r,[(400+i*2,668) for i in range(0,196)],26,3)
    r.k(764,600,180,136,8); r.k(794,640,36,56,4); c('M806 640V696M818 640V696',2); r.k(842,626,84,84,10); r.k(782,612,24,24,4,2.6)
    r.k(1040,600,200,136,18); r.k(1056,616,168,104,12,2.6,r.I); c('M1040 640h-14v56h14',3)
    for y in (574,762): r.k(1100,y-8,90,16,8,3.4); r.o_(1130,y,4,2.4); r.o_(1160,y,4,2.4)
    c('M1190 574C1260 590 1300 566 1360 576S1500 600 1560 590',6,r.G); 
    for x in (560,760,1000,1240,1480): r.n_(x,{560:588,760:548,1000:530}.get(x,530),6,r.I); r.n_(x,{560:748,760:788,1000:806}.get(x,806),6,r.I)
    return r
def uretim():
    """form planı: profil, su hatları, en kesitler"""
    r=R(1); c=r.c
    x0,x1=90,1070; yb=330; n=10
    X=lambda t:x0+(x1-x0)*t
    # profil
    sheer=lambda t:yb-190-30*max(0,t-.3)**1.6*2
    r.g(f'M{x0} {yb-186}C400 {yb-196} 800 {yb-206} {x1+40} {yb-262}C{x1+10} {yb-120} {x1-60} {yb-30} {x1-190} {yb}H{x0+30}C{x0+10} {yb-60} {x0+4} {yb-120} {x0} {yb-186}Z',4.5)
    for i in range(1,5): y=yb-i*34; r.ince(f'M{x0+20} {y}H{x1-40+i*10}',2)
    for i in range(1,n): r.ince(f'M{f(X(i/n))} {yb-246}V{yb+20}',2)
    c(f'M{x0+30} {yb}H{x1-190}',5); c(f'M{x0+6} {yb-96}C400 {yb-86} 800 {yb-92} {x1-22} {yb-130}',3,r.G)
    # su hatları (yarım genişlik)
    ym=640
    for i,k in enumerate((1,.93,.82,.66,.44)):
        b=210*k; c(f'M{x0} {f(ym-b*.86)}C{f(x0+240)} {f(ym-b*1.04)} {f(x0+560)} {f(ym-b*1.02)} {f(x1+40-i*34)} {ym}',4.5 if i==0 else 2.6,None if i==0 else (r.G if i==2 else r.I))
    c(f'M{x0} {ym}V{f(ym-210*.86)}'); r.e(x0-40,ym,x1+80,ym)
    for i in range(1,n): r.ince(f'M{f(X(i/n))} {ym}V{ym-236}',2)
    c(f'M{x0} {ym+40}H{x1+40}',3,r.I); 
    for i in range(n+1): c(f'M{f(X(i/n))} {ym+30}v20',2.4,r.I)
    # en kesitler
    xc,yk=1350,560; r.e(xc,yk-370,xc,yk+50)
    for i in range(1,5): r.ince(f'M{xc-210} {yk-i*46}H{xc+210}',2)
    for i in (-2,-1,1,2): r.ince(f'M{xc+i*70} {yk-300}V{yk}',2)
    for i,(w,h,kk) in enumerate(((196,270,.62),(190,268,.55),(180,266,.46),(168,264,.36))): c(f'M{xc} {yk-i*5}C{f(xc-w*kk)} {yk-10-i*8} {xc-w} {yk-70-i*14} {xc-w} {yk-h}',4.5 if i==0 else 3)
    for i,(w,h,b) in enumerate(((196,272,.72),(180,284,.5),(150,300,.3),(108,318,.16),(56,336,.06))): c(f'M{xc} {yk-i*6}C{f(xc+w*b)} {f(yk-20-i*26)} {f(xc+w*(.95-i*.12))} {f(yk-90-i*34)} {xc+w} {yk-h}',4.5 if i==0 else 3,r.G if i==2 else None)
    c(f'M{xc-196} {yk-270}H{xc}M{xc} {yk-336}V{yk}',2.6); c(f'M{xc-220} {yk}H{xc+220}',4)
    # kalıp sehpası altta
    r.zemin(1130,1570,800); r.k(1160,770,380,14,0,3.4); 
    r.g('M1170 650H1530V664C1500 730 1440 752 1350 752S1200 730 1170 664Z',3.6); r.ince('M1196 664C1220 712 1270 732 1350 732S1480 712 1504 664',2.6); r.c('M1200 650V640H1500V650',3,r.G); c('M1220 736V770M1350 752V770M1480 736V770',3.6)
    return r
def ozel():
    """kumanda konsolu, izometrik"""
    r=R(1); c=r.c
    ox,oy,s=700,424,.86; cs,sn=math.cos(math.radians(30)),.5
    I=lambda x,y,z:(ox+(x-y)*cs*s,oy+(x+y)*sn*s-z*s)
    def yuz(*p,k=4,cc=None): r.g(P(*[I(*q) for q in p]),k,cc)
    def cz(*p,k=2.6,cc=None,dash=None): c(P(*[I(*q) for q in p],kapa=False),k,cc,dash)
    Wx,Dy,Hz=560,300,430
    # gövde: ön yüz y=Dy, yan yüz x=Wx
    yuz((0,Dy,0),(Wx,Dy,0),(Wx,Dy,250),(0,Dy,250)); yuz((Wx,0,0),(Wx,Dy,0),(Wx,Dy,250),(Wx,150,Hz),(Wx,60,Hz),(Wx,0,Hz-20))
    yuz((0,Dy,250),(Wx,Dy,250),(Wx,150,Hz),(0,150,Hz)); yuz((0,150,Hz),(Wx,150,Hz),(Wx,60,Hz),(0,60,Hz)); yuz((0,60,Hz),(Wx,60,Hz),(Wx,0,Hz-20),(0,0,Hz-20),k=3)
    # eğik panel koordinatı: u (x), v 0..1 alttan üste
    E=lambda u,v:(u,Dy-(Dy-150)*v,250+(Hz-250)*v)
    def ep(u0,v0,u1,v1,k=3.4,cc=None): yuz(E(u0,v0),E(u1,v0),E(u1,v1),E(u0,v1),k=k,cc=cc)
    ep(40,.16,270,.88); ep(56,.24,254,.8,2.4,r.I); ep(300,.42,420,.88)
    for i in range(4): ep(300+i*31,.16,322+i*31,.32,2.6)
    def daire(u,v,q,k=3.4,cc=None): r.g(P(*[I(*E(u+q*math.cos(t*math.pi/18),v+q*math.sin(t*math.pi/18)/234)) for t in range(36)]),k,cc)
    daire(492,.62,46); daire(492,.62,34,2.4,r.I); daire(492,.22,20,3)
    # kapak ve menteşe
    yuz((40,Dy,30),(260,Dy,30),(260,Dy,220),(40,Dy,220),k=3.4); yuz((300,Dy,30),(520,Dy,30),(520,Dy,220),(300,Dy,220),k=3.4); cz((236,Dy,140),(236,Dy,110),k=6,cc=r.G); cz((324,Dy,140),(324,Dy,110),k=6,cc=r.G)
    yuz((Wx,90,60),(Wx,230,60),(Wx,230,190),(Wx,90,190),k=3,cc=r.I); 
    for i in range(5): cz((Wx,104,80+i*22),(Wx,216,80+i*22),k=2.4,cc=r.I)
    # patlatılmış ekran
    F=lambda u,v:(u,Dy-(Dy-150)*v+150,250+(Hz-250)*v+190)
    def fp(u0,v0,u1,v1,k,cc=None): yuz(F(u0,v0),F(u1,v0),F(u1,v1),F(u0,v1),k=k,cc=cc)
    for u,v in ((40,.16),(270,.16),(270,.88),(40,.88)): cz(E(u,v),F(u,v),k=2.2,cc=r.G,dash='16 7 5 7')
    fp(40,.16,270,.88,4,r.G); fp(58,.26,252,.8,2.6,r.G); 
    a=[I(*F(72,.4)),I(*F(130,.52)),I(*F(180,.44)),I(*F(240,.68))]; c(P(*a,kapa=False),2.4,r.I)
    # ölçü çizgileri
    r.t('translate(0 0)'); 
    for A,B_ in (((0,Dy+70,0),(Wx,Dy+70,0)),((Wx+70,0,0),(Wx+70,Dy,0))):
        cz(A,B_,k=2.2,cc=r.I); (x0,y0),(x1,y1)=I(*A),I(*B_); a=math.degrees(math.atan2(y1-y0,x1-x0)); r.ok(x1-8,y1-8*math.sin(math.radians(a)),a,13,r.I); r.ok(x0+8,y0+8*math.sin(math.radians(a)),a+180,13,r.I)
    cz((0,Dy+8,0),(0,Dy+84,0),k=2,cc=r.I); cz((Wx,Dy+8,0),(Wx,Dy+84,0),k=2,cc=r.I); cz((Wx+8,0,0),(Wx+84,0,0),k=2,cc=r.I); cz((Wx+8,Dy,0),(Wx+84,Dy,0),k=2,cc=r.I); r.x()
    return r
def transfer():
    """seyir haritası"""
    r=R(1); c=r.c
    # kıyılar ve derinlik eğrileri
    k1='M0 0H620C600 70 520 90 470 150S420 260 330 280S200 330 150 400S60 470 0 480Z'; k2='M1600 330C1520 350 1470 420 1400 440S1300 520 1320 590S1240 700 1180 740S1120 850 1130 900H1600Z'
    for dx,dy in ((34,30),(72,64),(116,104)): r.t(f'translate({dx} {dy})'); r.ince(k1.replace('M0 0H620','M620 0').replace('S60 470 0 480Z','S60 470-20 484'),2.2,'22 8' if dx>40 else None); r.x()
    for dx,dy in ((-34,-28),(-72,-60),(-116,-98)): r.t(f'translate({dx} {dy})'); r.ince(k2.replace('H1600Z',''),2.2,'22 8' if dx<-40 else None); r.x()
    r.g(k1,4); r.tara(k1,26); r.g(k2,4); r.tara(k2,26)
    ada='M820 190C860 160 930 170 950 210S900 270 850 256S790 220 820 190Z'; r.t('translate(886 216) scale(1.35) translate(-886-216)'); r.ince(ada,2); r.x(); r.g(ada,4); r.tara(ada,20)
    # pusula gülü
    x,y=1330,190; r.o_(x,y,136,3.4); r.o_(x,y,112,2,r.I)
    for i in range(72): (a,b),(d,e_)=pol(x,y,136,i*5),pol(x,y,112 if i%6==0 else 124,i*5); c(f'M{f(a)} {f(b)}L{f(d)} {f(e_)}',2.6 if i%6==0 else 1.6)
    for i in range(8):
        a=i*45; q=104 if i%2==0 else 66; t1,t2,t3=pol(x,y,q,a),pol(x,y,20,a+45),pol(x,y,20,a-45); r.g(P((x,y),t2,t1),2.6,r.G if a==270 else None); r.d(P((x,y),t3,t1),r.G if a==270 else r.L)
    # rota
    W_=[(330,330),(560,420),(800,400),(980,520),(1130,590),(1290,640)]
    c(P(*W_,kapa=False),4.5,r.G,'26 12'); 
    for i,(a,b) in enumerate(W_): r.o_(a,b,15 if i in(0,5) else 11,3.6,r.G); r.n_(a,b,4,r.G)
    for i in range(5): (a,b),(d,e_)=W_[i],W_[i+1]; r.ok((a+d)/2,(b+e_)/2,math.degrees(math.atan2(e_-b,d-a)),13,r.G) if i!=2 else None
    # tekne üstten, rota üzerinde
    a=math.degrees(math.atan2(120,180)); r.t(f'translate(890 460) rotate({f(a)})'); r.g('M-62-22H14C44-20 66-8 76 0C66 8 44 20 14 22H-62C-66 8-66-8-62-22Z',4); r.k(-40,-13,56,26,8,2.8); r.x()
    # ölçek çubuğu
    r.k(150,800,480,16,0,3)
    for i in range(0,6,2): r.d(rr(150+i*80,800,80,16))
    for i in range(7): c(f'M{150+i*80} 790v10',2.4)
    # paralel cetvel / kerteriz
    r.e(560,420,560,120); c(yay(560,420,90,-90,-5),2.4,r.I); r.ok(649,410,86,11,r.I)
    return r
ISLER=[('hizmet/yelken-arma',arma),('hizmet/guverte-ekipmanlari',guverte),('hizmet/uretim-danismanligi',uretim),('hizmet/tekneye-ozel-cozumler',ozel),('hizmet/yat-transferi',transfer)]
