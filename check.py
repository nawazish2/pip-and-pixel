"""Check the generated downloads and live gallery inputs after building."""
from pathlib import Path
from zipfile import ZipFile
import base64
import io
import re

out = Path(__file__).resolve().parent / 'dist'
page = (out / 'index.html').read_text()
assert not re.search(r'__[A-Z_]+__', page)
assert 'localhost' not in page and '/Users/' not in page
encoded = re.search(r'base64,([a-zA-Z0-9+/=]+)', page)[1]
for source in (out/'Pip-and-Pixel.zip', io.BytesIO(base64.b64decode(encoded))):
    with ZipFile(source) as z:
        assert not z.testzip()
        names = z.namelist()
        for folder, count in [('Icons',50), ('Motion',13), ('Interactions',3)]:
            assert sum(f'/{folder}/' in name for name in names)==count
        for name in names:
            if '/Interactions/' in name:
                assert z.read(name).decode().split('</title>')[1] in page
print('Verified both downloads and all three live examples.')
