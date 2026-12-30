"""Hizmet ve yazı çizimlerini üretir: SVG (sayfada) ve JPG (paylaşım önizlemesi).

Kullanım: pip install playwright pillow && python tools/cizimler/uret.py
"""
import importlib
import io
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

MODULLER = ["hizmet_1", "hizmet_2", "hizmet_3", "yazi_1", "yazi_2"]
CIKIS = Path(__file__).resolve().parents[2] / "client" / "public" / "cizimler"

with sync_playwright() as p:
    tarayici = p.chromium.launch()
    sayfa = tarayici.new_page(viewport={"width": 1600, "height": 900})
    for modul in MODULLER:
        for ad, ciz in importlib.import_module(modul).ISLER:
            svg = ciz().svg()
            hedef = CIKIS / f"{ad}.svg"
            hedef.parent.mkdir(parents=True, exist_ok=True)
            hedef.write_text(svg, encoding="utf-8")
            sayfa.set_content("<style>*{margin:0}svg{display:block}</style>" + svg)
            resim = Image.open(io.BytesIO(sayfa.screenshot())).convert("RGB")
            resim.resize((1200, 675), Image.LANCZOS).save(hedef.with_suffix(".jpg"), quality=84, optimize=True)
            print(ad)
    tarayici.close()
