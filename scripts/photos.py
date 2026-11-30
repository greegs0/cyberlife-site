"""
Archive : télécharge et étalonne les anciennes photographies Burst.

    python3 scripts/photos.py --legacy

Ancienne source : Burst (Shopify). Les auteurs et conditions sont conservés
dans src/assets/photos/archive-burst/README.md. Sortie : cette archive,
en JPEG de 2 400 px. Ces fichiers ne sont plus utilisés par le site actuel.

L'étalonnage est commun à toute la série, pour qu'elle tienne ensemble :
désaturation légère, ombres bleu pétrole, hautes lumières chaudes (la lumière
des fenêtres), courbe de contraste douce, noirs profonds mais pas bouchés.
"""
import io
import sys
import os
import urllib.request

import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src', 'assets', 'photos', 'archive-burst')

# nom du fichier → identifiant de la photo sur Burst
PHOTOS = {
    'trajet': 'night-walk-on-city-street',
    'fenetres': 'apartment-building-windows-glowing',
    'brouillard': 'office-building-with-night-fog',
    'bureau': 'working-at-night',
    'route': 'deserted-foggy-road',
}


def grade(im, width=2400, sat=0.74, exposure=0.96):
    im = im.convert('RGB')
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32) / 255.0
    lum = (a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32))[..., None]
    a = lum + (a - lum) * sat
    a = a + ((1.0 - lum) ** 2.2) * np.array([-0.012, 0.004, 0.022], dtype=np.float32)
    a = a + (lum ** 2.0) * np.array([0.030, 0.012, -0.024], dtype=np.float32)
    a = np.clip(a * exposure, 0, 1)
    s = a * a * (3 - 2 * a)
    a = a * 0.72 + s * 0.28
    a = 0.012 + a * 0.978
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


def main():
    if '--legacy' not in sys.argv:
        raise SystemExit('Ancienne série archivée. Utiliser npm run photos pour les visuels actuels, ou --legacy pour Burst.')
    os.makedirs(OUT, exist_ok=True)
    headers = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'}
    for name, slug in PHOTOS.items():
        url = f'https://burst.shopifycdn.com/photos/{slug}.jpg?width=3600&format=pjpg&exif=0&iptc=0'
        data = urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=60).read()
        out = grade(Image.open(io.BytesIO(data)))
        path = os.path.join(OUT, f'{name}.jpg')
        out.save(path, quality=84, optimize=True, progressive=True)
        print(f'{name:12s} {out.size[0]}×{out.size[1]}  {os.path.getsize(path) // 1024} Ko')


if __name__ == '__main__':
    main()
