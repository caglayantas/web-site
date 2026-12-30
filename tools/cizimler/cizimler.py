from lib import *
def marin_elektrik():
    c=C(True);t=c.t
    # --- kablolar (once): + altin, - acik mavi-gri
    P,N=t.altin,'#9fb6ca'
    def k(p,r): c.boru(p,r,9,False,22)
    # panel -> MPPT
    k([(236,330),(236,440),(372,440),(372,392)],P); k([(196,330),(196,474),(406,474),(406,392)],N)
    # MPPT -> baralar
    k([(452,392),(452,520),(600,520)],P); k([(486,392),(486,486),(560,486),(560,590),(600,590)],N)
    # invertor -> baralar
    k([(742,400),(742,520)],P); k([(806,400),(806,470),(850,470),(850,590)],N)
    # dagitim panosu -> baralar
    k([(1088,400),(1088,520),(1010,520)],P); k([(1132,400),(1132,590),(1010,590)],N)
    # aku + -> sigorta -> salter -> + bara (ilk akuden)
    k([(330,694),(330,640),(250,640),(250,560),(420,560),(420,540),(600,540)],P)
    # aku - -> sont -> - bara (son akuden: capraz cikis)
    k([(1160,694),(1160,650),(1290,650),(1290,610),(1010,610)],N)
    # paralel kopruler
    k([(330,700),(330,672),(690,672),(690,700)],P); k([(690,672),(1050,672),(1050,700)],P)
    k([(440,700),(440,656),(800,656),(800,700)],N); k([(800,656),(1160,656),(1160,700)],N)
    # ekran veri kablosu
    c.yol('M1392 316 L1392 446 L960 446 L960 400',t.ince,4,dash='2 11')
    # --- gunes paneli
    c.a('<g>'); c.kutu(110,120,210,212,6,'#0a4478')
    for i in range(1,4): c.ciz((110+i*52.5,120),(110+i*52.5,332),w=2.5)
    for i in range(1,4): c.ciz((110,120+i*53),(320,120+i*53),w=2.5)
    c.son()
    # --- MPPT
    c.kutu(346,170,168,222,10)
    for i in range(5): c.ciz((372,196+i*15),(488,196+i*15),w=3)
    c.kutu(372,286,116,46,5,t.dolgu2,k=3); c.daire(392,309,6,t.altin,t.altin,0); c.daire(414,309,6,'none',k=2.5); c.daire(436,309,6,'none',k=2.5)
    for x in(372,406,452,486): c.daire(x,368,8,t.bg,k=3)
    # --- invertor/sarj
    c.kutu(620,96,300,304,14); c.kutu(620,96,300,64,14,t.vurgu)
    for i in range(9): c.ciz((652+i*29.5,114),(652+i*29.5,142),w=4)
    c.kutu(656,190,120,74,6,t.dolgu2,k=3); c.yol('M676 227 q20 -34 40 0 t40 0',t.altin,4)
    for i in range(4): c.daire(812,196+i*21,5,t.altin if i<2 else 'none',t.altin if i<2 else t.ince,2.5); c.ciz((828,196+i*21),(884,196+i*21),w=3)
    c.ciz((620,330),(920,330),w=3)
    for x in(742,806): c.daire(x,366,13,t.bg,k=4)
    c.daire(870,366,9,t.bg,k=3);c.daire(670,366,9,t.bg,k=3)
    # --- dagitim panosu (otomatlar)
    c.kutu(1010,120,270,280,10)
    for r in range(3):
        for q in range(5):
            x=1032+q*46;y=142+r*68; c.kutu(x,y,34,50,4,t.dolgu2,k=3); on=(r*5+q) not in(3,11); c.kutu(x+10,y+(8 if on else 26),14,16,2,t.altin if on else t.ince,t.altin if on else t.ince,0)
    c.daire(1088,372,8,t.bg,k=3);c.daire(1132,372,8,t.bg,k=3); c.ciz((1170,372),(1258,372),w=3)
    # --- izleme ekrani
    c.kutu(1330,150,190,166,12); c.kutu(1348,168,154,112,4,'#0a4478',k=3)
    c.kutu(1360,180,40,30,3,'none',t.altin,3);c.kutu(1450,180,40,30,3,'none',t.ince,3);c.kutu(1405,236,40,30,3,t.altin,t.altin,0)
    c.yol('M1380 210 L1380 251 L1405 251 M1445 251 L1470 251 L1470 210',t.ince,3); c.daire(1425,298,5,t.ince,t.ince,0)
    # --- baralar
    c.kutu(586,503,440,34,5,t.altin,t.cizgi,4); c.kutu(586,583,440,34,5,'#9fb6ca',t.cizgi,4)
    for i in range(8): c.daire(616+i*54,520,8,t.bg,t.cizgi,3); c.daire(616+i*54,600,8,t.bg,t.cizgi,3)
    # --- ana sigorta + ana salter
    c.kutu(200,576,100,46,6,t.dolgu); c.kutu(222,588,56,22,3,t.dolgu2,t.altin,3)
    c.daire(420,556,37,t.dolgu); c.grup('rotate(-45 420 556)').kutu(412,524,16,64,6,'#c8503c',t.cizgi,3).son()
    # --- sont
    c.kutu(1240,586,100,48,5,t.dolgu); 
    for i in range(4): c.ciz((1262+i*19,594),(1262+i*19,626),w=4,c=t.cizgi)
    # --- akuler
    for i in range(3):
        x=286+i*360; c.kutu(x,706,218+0,130,10) ; c.kutu(x,706,218,30,10,t.vurgu)
        c.kutu(x+28,692,32,18,3,t.altin,t.cizgi,3); c.kutu(x+138,692,32,18,3,'#9fb6ca',t.cizgi,3)
        c.kutu(x+26,756,166,58,5,t.dolgu2,k=3)
        for j in range(4): c.kutu(x+36+j*38,766,30,38,2,t.altin if j<3+(i==0) else 'none',t.altin,2.5)
    # sabitleme rafi
    c.yol('M250 846 L1250 846',t.cizgi,8); 
    return c
def tekne_tamiri():
    c=C(True);t=c.t
    # ustte tekne profili + hasar yeri
    c.grup('translate(120 92) scale(.86)')
    c.yol('M4 158 C200 166 520 160 760 112 C724 176 676 236 600 266 C440 272 220 272 60 262 C26 240 10 204 4 158 Z',f=t.dolgu)
    c.yol('M96 160 L118 86 L420 84 C470 100 520 124 566 146',f=t.dolgu2); c.yol('M140 104 L402 102 C446 112 480 126 508 140 L128 146 Z',t.ince,3,f='#0a4478'); c.ciz((236,103),(232,144)); c.ciz((340,102),(340,142));
    c.yol('M150 85 L170 44 L330 44 L372 84',w=4,f=t.dolgu); c.yol('M120 20 L352 20 M160 44 L150 20 M322 44 L334 20',w=4); c.ciz((12,196),(706,176)); c.yol('M590 142 L590 106 L700 92 L716 112 M646 128 L646 99',t.ince,3); c.yol('M430 232 l14 -10 l8 14 l16 -8 l6 12 l14 -4',t.sicak,5)
    c.son()
    c.daire(515,284,46,'none',t.altin,5)
    c.yol('M480 314 L232 612 M553 312 L1368 612',t.altin,3,dash='3 12')
    # --- kesit: ana laminat, pahli (scarf) bosluk, onarim katlari
    y0=640; kat=22; n=7
    x0,x1=150,1450
    ort=800
    # ana laminat katlari: alttan uste, pah genisleyerek acilir
    for i in range(n):
        y=y0+ (n-1-i)*kat
        g=70+i*62  # bu katta acikligin yarisi
        r=[t.dolgu,t.vurgu][i%2]
        c.a(f'<rect x="{x0}" y="{y}" width="{ort-g-x0}" height="{kat}" fill="{r}"/><rect x="{ort+g}" y="{y}" width="{x1-ort-g}" height="{kat}" fill="{r}"/>')
        c.ciz((x0,y),(ort-g,y),w=2.5);c.ciz((ort+g,y),(x1,y),w=2.5)
        # onarim kati
        c.a(f'<rect x="{ort-g-0}" y="{y}" width="{2*g}" height="{kat}" fill="{t.altin}" opacity="{.95 if i%2 else .72}"/>')
        c.yol(f'M{ort-g} {y+kat} L{ort-g} {y} L{ort+g} {y} L{ort+g} {y+kat}','#06294e',2.5)
        for q in range(int((2*g)//26)): c.yol(f'M{ort-g+14+q*26} {y+kat-6} l10 -10','#7a5a1c',2)
    c.yol(f'M{x0} {y0} L{ort-70-6*62} {y0} M{ort+70+6*62} {y0} L{x1} {y0}',w=5); c.yol(f'M{x0} {y0+n*kat} L{x1} {y0+n*kat}',w=5)
    c.yol(f'M{x0} {y0} l-14 28 l22 34 l-22 34 l14 {n*kat-96} M{x1} {y0} l14 28 l-22 34 l22 34 l-14 {n*kat-96}',w=4)
    # arka destek
    c.kutu(ort-150,y0+n*kat+4,300,20,4,t.dolgu2,k=3.5)
    # --- vakum paketi: soyma kumasi, delikli film, battaniye, vakum torbasi, macun
    c.yol(f'M330 {y0-10} L1270 {y0-10}',t.soguk,5,dash='14 8',cap='butt')
    c.yol(f'M350 {y0-24} L1250 {y0-24}',t.ince,4,dash='4 9',cap='butt')
    d=f'M360 {y0-40} '+' '.join(f'q11 -13 22 0 t22 0' for _ in range(20)); c.yol(d,t.cizgi,4)
    c.yol(f'M226 {y0-8} C250 {y0-14} 268 {y0-66} 330 {y0-70} L690 {y0-70} C704 {y0-70} 706 {y0-92} 720 {y0-92} L760 {y0-92} C774 {y0-92} 776 {y0-70} 790 {y0-70} L1270 {y0-70} C1332 {y0-66} 1350 {y0-14} 1374 {y0-8}',t.soguk,6)
    for x in(200,1352): c.kutu(x,y0-18,48,18,4,t.sicak,t.cizgi,3)
    # vakum baglantisi + hortum + manometre
    c.boru([(1080,y0-104),(1080,470),(1240,470)],t.dolgu2,18); c.kutu(1050,y0-104,60,32,6,t.dolgu); 
    c.daire(1290,470,50,t.dolgu); c.daire(1290,470,38,'none',t.ince,2.5); c.yol('M1290 470 L1266 446',t.sicak,6); c.daire(1290,470,5,t.cizgi,t.cizgi,0)
    for a in range(-220,41,26): 
        A=math.radians(a); c.ciz((1290+30*math.cos(A),470+30*math.sin(A)),(1290+36*math.cos(A),470+36*math.sin(A)),w=2.5)
    for x in(480,620,860,1000,1180) : c.yol(f'M{x} {y0-128} L{x} {y0-92}',t.altin,4); 
    for x in(480,620,860,1000,1180): c.ok(x,y0-90,90,t.altin,10)
    return c
def motor_tahrik():
    c=C(True);t=c.t
    # su hatti
    c.yol('M20 352 q22 -13 44 0 t44 0',t.soguk,4)
    # govde: ayna, dip, guverte
    c.yol('M128 96 L110 405 C300 452 520 522 714 585 C930 655 1180 745 1620 780 L1620 96 Z',t.bg,0,f='#082f58')
    c.yol('M128 96 L110 405 C300 452 520 522 714 585 C930 655 1180 745 1620 780',w=9); c.yol('M128 96 L1620 96',w=6)
    c.yol('M146 114 L131 392 C320 440 530 506 722 568 C940 638 1185 726 1620 762',t.ince,3)
    # motor yatagi (govdeye oturan kiris)
    c.yol('M1040 676 L1450 612 L1450 752 C1300 738 1150 706 1040 672 Z',t.cizgi,4,f=t.dolgu2)
    for x in range(1090,1440,58): c.ciz((x,684-(x-1040)*.156),(x-26,700+(x-1040)*.05),w=2.5)
    # dumen: govdeden gecen mil, yelpaze, hidrolik silindir
    c.kutu(196,300,20,190,3,'#c9d6e1',t.cizgi,4); c.kutu(180,398,52,46,6,t.altin,t.cizgi,4)
    c.yol('M172 482 L252 482 L262 760 C240 782 196 782 176 764 Z',f=t.dolgu); c.ciz((206,482),(206,744)); c.ciz((178,560),(256,560),w=2.5); c.ciz((178,650),(260,650),w=2.5)
    c.kutu(188,286,140,22,8,t.dolgu,t.cizgi,4); c.boru([(318,298),(470,298)],'#c9d6e1',9); c.kutu(400,272,190,50,10,t.dolgu); c.ciz((432,272),(432,322));c.ciz((558,272),(558,322)); c.daire(318,297,11,t.altin,t.cizgi,3)
    c.boru([(442,272),(442,200),(760,200),(760,99)],t.altin,7); c.boru([(548,272),(548,232),(800,232),(800,99)],t.altin,7)
    c.kutu(590,284,26,26,4,t.dolgu,t.cizgi,4); c.ciz((616,297),(660,297),w=5,c=t.cizgi); c.ciz((660,270),(660,324),w=5,c=t.cizgi)
    # braket (P-braket) ayagi
    c.yol('M452 604 L470 500 L520 516 L488 604 Z',f=t.dolgu)
    c.grup('translate(15 118) rotate(-9 1000 420)')
    c.kutu(330,409,620,22,4,'#c9d6e1',t.cizgi,4)
    c.kutu(400,390,96,60,8,t.dolgu)
    c.kutu(520,396,34,48,8,'#c9d6e1',t.cizgi,3.5)
    c.kutu(610,392,170,56,6,t.dolgu); c.kutu(780,398,54,44,6,t.altin,t.cizgi,4)
    for i in range(3): c.ciz((791+i*15,402),(791+i*15,438),w=3,c='#06294e')
    c.kutu(898,378,20,84,3,t.dolgu);c.kutu(920,378,20,84,3,t.dolgu)
    for y in(392,420,448): c.kutu(890,y-5,58,10,2,t.altin,t.cizgi,2.5)
    c.yol('M942 372 L1010 352 L1040 338 L1040 512 L1000 506 L942 470 Z',f=t.dolgu2)
    for x in(966,990,1014): c.ciz((x,372),(x,484))
    c.yol('M1060 510 L1080 560 L1340 560 L1362 510',f=t.dolgu2)
    c.kutu(1040,296,340,214,12); c.kutu(1056,236,300,60,10,t.vurgu)
    for i in range(6): c.kutu(1072+i*46,250,34,32,4,t.dolgu2,k=3)
    for i in range(6): c.daire(1089+i*46,340,13,t.dolgu2,k=3)
    c.yol('M1062 372 L1358 372',t.ince,3); c.kutu(1080,396,120,66,6,t.dolgu2,k=3.5); c.daire(1290,430,34,t.dolgu2,k=4); c.daire(1290,430,12,t.altin,t.cizgi,3)
    c.yol('M1364 482 L1379 322 M1441 460 L1425 338',t.ince,4); c.daire(1402,470,40,t.dolgu,k=5);c.daire(1402,470,10,t.altin,k=3);c.daire(1402,330,24,t.dolgu,k=5)
    for x in(1064,1320): c.kutu(x,560,64,16,3,t.altin,t.cizgi,3)
    # pervane
    c.grup('translate(0 101) scale(1 .76)')
    c.yol('M352 398 C392 350 388 292 344 262 C314 286 308 352 332 394 Z',f=t.altin); c.yol('M352 442 C392 490 388 548 344 578 C314 554 308 488 332 446 Z',f=t.altin)
    c.yol('M350 384 C362 344 358 306 344 280','#7a5a1c',3); c.yol('M350 456 C362 496 358 534 344 560','#7a5a1c',3); c.son()
    c.yol('M322 398 L376 402 L376 438 L322 442 C300 438 288 430 282 420 C288 410 300 402 322 398 Z',f=t.altin)
    c.son()
    return c

# ---------------------------------------------------------------- yazi kapaklari (acik zemin)
def motor_isinma():
    c=C(False);t=c.t; S,I,G=t.soguk,t.sicak,'#9fb0bd'
    # tekne dibi ve bordasi
    c.a(f'<rect x="0" y="806" width="1600" height="94" fill="{t.soguk}" opacity=".16"/>')
    c.yol('M60 806 L1496 806 L1496 120',w=10)
    c.yol('M70 850 q24 -13 48 0 t48 0 t48 0 t48 0',S,4); c.yol('M1524 560 q10 24 0 48 t0 48',S,4)
    # deniz suyu hatti
    c.boru([(214,790),(214,640)],S,22); c.boru([(214,470),(214,392),(376,392)],S,22)
    c.boru([(500,392),(560,392),(560,214),(620,214)],S,22); c.boru([(1010,214),(1190,214),(1190,316)],S,22)
    # tatli su (sicak cikis, soguk donus)
    c.boru([(742,470),(742,268)],I,22); c.boru([(944,268),(944,372),(1096,372),(1096,640),(1040,640)],'#8fb2c9',22)
    # egzoz
    c.boru([(1040,540),(1150,540),(1150,352),(1190,352)],G,34); c.boru([(1226,352),(1330,352),(1330,470),(1520,470)],G,44)
    for i,(x,y) in enumerate([(1546,486),(1560,516),(1542,540),(1572,474)]): c.a(f'<path d="M{x} {y-11} q9 13 0 18 q-9 -5 0 -18" fill="{S}"/>')
    # vana
    c.kutu(184,700,60,56,6,t.altin); c.yol('M214 700 L214 684 L300 684',c=t.sicak,w=14); c.kutu(170,782,88,24,4,t.dolgu)
    # suzgec
    c.kutu(154,470,120,170,16); c.kutu(144,448,140,30,8,t.altin); c.kutu(178,498,72,118,6,t.dolgu2,k=3)
    for i in range(5): c.ciz((178,516+i*20),(250,516+i*20),w=2.5)
    for i in range(3): c.ciz((196+i*18,498),(196+i*18,616),w=2.5)
    # deniz suyu pompasi (impeller)
    c.daire(438,392,72,t.dolgu); c.daire(438,392,54,t.dolgu2,k=3)
    for i in range(6):
        c.grup(f'rotate({i*60} 438 392)'); c.yol('M438 380 C444 366 440 354 452 344',t.sicak if False else t.cizgi,9); c.son()
    c.daire(438,392,17,t.altin,k=4); c.yol('M398 330 A74 74 0 0 1 478 330',t.altin,0)
    # esanjor
    c.kutu(612,160,410,108,54); c.ciz((672,160),(672,268),w=4,c=t.cizgi); c.ciz((962,160),(962,268),w=4,c=t.cizgi)
    for i in range(4): c.yol(f'M682 {182+i*21} L952 {182+i*21}',S,7,cap='butt')
    c.kutu(770,84,96,76,10); c.kutu(790,64,56,24,5,t.altin,k=4); c.ciz((770,124),(866,124),w=3)
    # motor
    c.kutu(630,470,410,250,14); c.kutu(650,430,370,48,8,t.dolgu2); c.yol('M660 720 L690 778 L980 778 L1010 720',f=t.dolgu2)
    for i in range(4):
        x=664+i*91; c.kutu(x,500,66,112,6,t.dolgu2,k=3.5); y=[528,560,540,572][i]; c.kutu(x+5,y,56,30,3,t.altin,k=3); c.ciz((x+33,y+30),(x+33,650),w=5,c=t.cizgi)
    c.yol('M664 668 L1006 668',t.cizgi,10)
    # termostat
    c.kutu(712,398,60,62,8,t.sicak); c.yol('M728 440 l14 -20 l14 20',t.dolgu,5)
    # karisim dirsegi
    c.kutu(1174,308,60,86,10,t.altin)
    # hararet gostergesi
    c.daire(1330,196,92,t.dolgu,k=7); 
    c.yol('M1268 226 A68 68 0 0 1 1330 128',t.soguk,12,cap='butt'); c.yol('M1330 128 A68 68 0 0 1 1383 154',t.altin,12,cap='butt'); c.yol('M1383 154 A68 68 0 0 1 1392 226',t.sicak,12,cap='butt')
    c.yol('M1330 200 L1378 184',t.cizgi,8); c.daire(1330,200,12,t.cizgi,t.cizgi,0)
    # akis oklari
    for x,y,a in((214,668,-90),(300,392,0),(560,300,-90),(1110,214,0),(1430,470,0)): c.ok(x,y,a,t.dolgu,11)
    c.ok(742,340,-90,t.dolgu,11); c.ok(1096,520,90,t.dolgu,11)
    return c
def ekspertiz():
    c=C(False);t=c.t
    c.yol('M60 826 L1540 826',w=8)
    # sehpalar
    def sehpa(x,y,egim):
        c.yol(f'M{x} {y} L{x+egim*.2} 640',t.cizgi,9); c.yol(f'M{x+egim*.2} 640 L{x-70} 826 M{x+egim*.2} 640 L{x+70} 826 M{x+egim*.2} 640 L{x+14} 826',w=6); c.yol(f'M{x-46} 762 L{x+48} 762',t.ince,4)
        c.grup(f'rotate({egim} {x} {y})').kutu(x-44,y-10,88,18,4,t.altin,t.cizgi,4).son()
    # govde
    c.yol('M668 566 L690 778 L640 778 C616 778 604 800 640 806 L900 806 C940 804 944 782 906 776 L868 776 L888 560 Z',f=t.dolgu2)
    c.yol('M1236 520 L1220 690 C1230 704 1282 704 1292 690 L1306 500 Z',f=t.dolgu2); c.kutu(1262,440,16,80,2,'#b9c6d0',t.cizgi,3.5)
    c.yol('M150 300 C420 344 980 344 1430 316 L1452 330 L1420 430 C1290 520 1010 590 800 586 C520 580 280 470 150 300 Z',f=t.dolgu)
    c.yol('M198 356 C480 440 1050 452 1440 372',t.altin,7); c.yol('M214 372 C490 456 1050 468 1434 388',t.ince,3)
    # kamara ve direk
    c.yol('M520 326 C560 276 640 262 720 260 L960 268 L1010 328',f=t.dolgu); 
    for x,w in((600,70),(700,80),(810,80)): c.kutu(x,284,w,24,10,t.dolgu2,k=3.5)
    c.yol('M1060 326 L1076 286 L1210 286 L1226 324',w=4,f=t.dolgu); c.kutu(716,40,18,222,2,t.dolgu2,k=4); c.yol('M734 220 L1080 220',w=12); c.yol('M734 220 L1080 220',t.dolgu2,5)
    c.ciz((725,40),(158,300),w=2.5); c.ciz((725,40),(1440,316),w=2.5); c.yol('M170 300 L170 262 M300 318 L300 280 M430 328 L430 290 M1290 324 L1290 286 M1400 318 L1400 280 M170 262 L300 280 L430 290 M1290 286 L1400 280',t.ince,3)
    # saft/pervane
    c.boru([(1010,556),(1130,590)],'#b9c6d0',8); c.elips(1138,592,9,40,t.altin,t.cizgi,3.5,16); 
    c.kutu(700,806,150,20,3,t.altin,t.cizgi,4)
    sehpa(420,500,24); sehpa(962,580,-6)
    # nem olcum izgarasi (su kesimi alti)
    for i in range(6):
        for j in range(2):
            x=520+i*52;y=476+j*42+i*3
            c.daire(x,y,8,t.altin if (i,j)!=(3,1) and (i,j)!=(2,1) else t.sicak,t.altin if (i,j)!=(3,1) and (i,j)!=(2,1) else t.sicak,0)
    # buyutec: sorunlu bolge
    c.a(f'<circle cx="652" cy="528" r="66" fill="{t.sicak}" opacity=".14"/>'); c.daire(652,528,66,'none',t.cizgi,8); c.yol('M605 575 L540 640',t.cizgi,17); c.yol('M605 575 L540 640',t.altin,8)
    # kontrol halkalari
    for x,y in((1270,480),(778,566),(1138,592),(725,262),(1060,326)): c.daire(x,y,34,'none',t.sicak if False else t.altin,6)
    # rapor
    c.grup('rotate(5 1420 640)'); c.kutu(1352,520,170,236,10); c.kutu(1402,504,70,32,6,t.altin,k=4)
    for i in range(5):
        y=566+i*36; ok=i!=2
        c.yol(f'M1372 {y} l9 9 l16 -20' if ok else f'M1374 {y-9} l18 18 m0 -18 l-18 18',t.soguk if ok else t.sicak,5); c.ciz((1412,y),(1498-(i%2)*20,y),w=5)
    c.son()
    return c
def bakim_takvimi():
    c=C(False);t=c.t; X,Y=800,450
    # dis halka: aylar; ic halka: sezon oncesi (3-4), sezon ici (5-10), sezon sonu (11-12)
    def nokta(r,a): a=math.radians(a-90); return X+r*math.cos(a),Y+r*math.sin(a)
    def yay(r,a0,a1,renk,w):
        x0,y0=nokta(r,a0);x1,y1=nokta(r,a1); d=f'M{x0:.1f} {y0:.1f} A{r} {r} 0 {1 if a1-a0>180 else 0} 1 {x1:.1f} {y1:.1f}'
        c.yol(d,t.cizgi,w+9,cap='butt'); c.yol(d,renk,w,cap='butt')
    c.daire(X,Y,376,'none',t.ince,3)
    yay(268,-13,43,t.dolgu2,46); yay(268,47,103,t.soguk,46); yay(268,107,283,t.altin,46); yay(268,287,343,t.sicak,46)
    c.daire(X,Y,190,t.dolgu,k=6)
    for i in range(12):
        x,y=nokta(376,i*30); c.daire(round(x,1),round(y,1),29,t.dolgu,k=4.5); c.yazi(round(x,1),round(y+1,1),i+1,26)
    x,y=nokta(268,75); c.yol(f'M{x-13:.0f} {y:.0f} l9 11 l18 -22',t.dolgu,7)
    x,y=nokta(268,195); c.a(f'<path d="M{x:.1f} {y-20:.1f} c14 19 15 23 15 28 a15 15 0 0 1 -30 0 c0 -5 1 -9 15 -28" fill="{t.cizgi}"/>')
    x,y=nokta(268,315); c.yol(f'M{x-15:.0f} {y+14:.0f} h30 M{x:.0f} {y+8:.0f} v-24 M{x-9:.0f} {y-7:.0f} l9 -10 l9 10',t.dolgu,6)
    # merkez: tekne
    c.a(f'<clipPath id="m"><circle cx="{X}" cy="{Y}" r="187"/></clipPath><g clip-path="url(#m)"><rect x="600" y="492" width="400" height="160" fill="{t.soguk}" opacity=".18"/></g>')
    c.yol('M690 462 C740 470 850 470 916 452 C908 490 884 516 852 522 L712 522 C698 514 690 492 690 462 Z',f=t.dolgu2); c.kutu(789,326,8,140,1,t.cizgi,t.cizgi,0)
    c.yol('M784 336 C760 380 728 420 706 446 L784 450 Z',w=4,f=t.altin); c.yol('M804 336 C838 372 868 410 886 442 L804 450 Z',w=4,f=t.dolgu)
    c.yol('M650 512 q18 -11 36 0 M876 512 q18 -11 36 0 t36 0 M700 552 q18 -11 36 0 t36 0 t36 0 t36 0',t.soguk,4)
    # yan sutunlar: sezon oncesi / sonrasi el aletleri
    c.grup('translate(120 250)'); c.kutu(0,0,180,400,14); c.kutu(56,-18,68,36,6,t.altin,k=4)
    for i in range(6): c.kutu(26,56+i*54,30,30,4,t.dolgu2,k=3.5); c.yol(f'M32 {70+i*54} l8 9 l15 -19',t.soguk,5) if i<4 else None; c.ciz((74,71+i*54),(150-(i%3)*14,71+i*54),w=5)
    c.son()
    c.grup('translate(1300 250)')
    c.yol('M30 390 L30 170 C30 130 0 120 0 80 C0 40 26 12 56 4 L56 70 L84 86 L112 70 L112 4 C142 12 168 40 168 80 C168 120 138 130 138 170 L138 390 C138 420 30 420 30 390 Z',f=t.dolgu2); c.daire(84,384,14,t.bg,k=4)
    c.son()
    return c
