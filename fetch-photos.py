import concurrent.futures
import io
import json
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import quote
from PIL import Image, ImageOps

ROOT = Path(__file__).parent
DEST = ROOT / 'public' / 'images'
DEST.mkdir(parents=True, exist_ok=True)
SPECIES = [
    ('zz-01', 'Zamioculcas'), ('zz-02', 'Aspidistra_elatior'),
    ('zz-03', 'Dracaena_trifasciata'), ('zz-04', 'Aglaonema'),
    ('zz-05', 'Chamaedorea_elegans'), ('zz-06', 'Philodendron_hederaceum'),
    ('br-01', 'Ficus_lyrata'), ('br-02', 'Strelitzia_nicolai'),
    ('br-03', 'Ficus_elastica'), ('br-04', 'Goeppertia_orbifolia'),
    ('br-05', 'Alocasia_×_amazonica'), ('br-06', 'Monstera_deliciosa'),
    ('tr-01', 'Ceropegia_woodii'), ('tr-02', 'Epipremnum_aureum'),
    ('tr-03', 'Curio_rowleyanus'), ('tr-04', 'Nephrolepis_exaltata'),
    ('tr-05', 'Hoya_carnosa'), ('tr-06', 'Dischidia_ruscifolia'),
]

def get(url):
    return urlopen(Request(url, headers={'User-Agent': 'ParadiseNurseryStudentProject/1.0'}), timeout=40).read()

def fetch(pair):
    ident, title = pair
    data = json.loads(get('https://en.wikipedia.org/api/rest_v1/page/summary/' + quote(title)))
    source = data['originalimage']['source'].split('?')[0]
    im = Image.open(io.BytesIO(get(source))).convert('RGB')
    im = ImageOps.fit(im, (640, 640), method=Image.Resampling.LANCZOS)
    im.save(DEST / (ident + '.webp'), 'WEBP', quality=82)
    print(ident, data['title'], flush=True)
    return {'id': ident, 'title': data['title'], 'source': source, 'page': data['content_urls']['desktop']['page']}

results = []
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    futures = {pool.submit(fetch, p): p for p in SPECIES}
    for future, pair in futures.items():
        try:
            results.append(future.result())
        except Exception as exc:
            print('FAILED', pair, str(exc), flush=True)
(ROOT / 'photo-sources.json').write_text(json.dumps(results, indent=2), encoding='utf-8')
hero_url = 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1800&q=85'
hero = Image.open(io.BytesIO(get(hero_url))).convert('RGB')
hero.save(DEST / 'nursery.webp', 'WEBP', quality=84)
print('Hero photo saved', flush=True)
