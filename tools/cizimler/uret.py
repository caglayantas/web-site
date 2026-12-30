# Teknik cizimleri client/public/cizimler icine .webp ve .jpg olarak yazar.
# Kullanim: python3 uret.py   (gerekli: playwright, pillow)
import os
from playwright.sync_api import sync_playwright
from PIL import Image
import io,json
def uret(isler,cikis,onizle=False):
    with sync_playwright() as p:
        b=p.chromium.launch(proxy={'server':os.environ['HTTPS_PROXY']} if os.environ.get('HTTPS_PROXY') else None); pg=b.new_page(viewport={'width':1600,'height':900},ignore_https_errors=True)
        for ad,fn in isler:
            svg=fn().svg(); pg.set_content('<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800&display=block" rel="stylesheet"><style>*{margin:0}body{font-family:Manrope}svg{display:block}</style>'+svg); pg.wait_for_timeout(300); pg.evaluate('document.fonts.ready')
            im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB'); os.makedirs(os.path.dirname(f'{cikis}/{ad}'),exist_ok=True)
            im.save(f'{cikis}/{ad}.webp',quality=86,method=6); im.resize((1200,675),Image.LANCZOS).save(f'{cikis}/{ad}.jpg',quality=84,optimize=True); print(ad,os.path.getsize(f'{cikis}/{ad}.webp')//1024,'KB')
        b.close()

if __name__=='__main__':
    import cizimler as z
    CIKIS=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','client','public','cizimler')
    uret([('hizmet/marin-elektrik',z.marin_elektrik),('hizmet/tekne-tamiri',z.tekne_tamiri),('hizmet/motor-tahrik-dumen',z.motor_tahrik),
          ('yazi/tekne-motoru-asiri-isinma-nedenleri',z.motor_isinma),('yazi/tekne-alim-oncesi-ekspertiz',z.ekspertiz),('yazi/tekne-bakimi-ne-zaman-yapilmali',z.bakim_takvimi)],CIKIS)
