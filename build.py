"""Build a self-contained page and an offline ZIP using only Python 3."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from io import BytesIO
import base64
import json
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parent
out = root / "dist"
out.mkdir(exist_ok=True)
name = "Pip-and-Pixel"
icons = json.loads((root / "src/catalog.json").read_text())
motion = json.loads((root / "src/motion.json").read_text())
files = {}
for item in icons:
    path = item[2]
    item[2] = (root / path).read_text()
    files[path] = item[2]
for key, item in motion.items():
    path = f"Motion/{key.lower()}.svg"
    item[:0] = [next(svg for n, category, svg in icons if n == key), (root / path).read_text()]
    files[path] = item[1]
for path, svg in files.items():
    assert ET.fromstring(svg).attrib["viewBox"] == "0 0 24 24", path
for path in sorted((root / "Interactions").glob("*.html")):
    files["Interactions/" + path.name] = path.read_text()
files["README.md"] = (root / "README.md").read_text()

def archive(contents):
    data = BytesIO()
    with ZipFile(data, "w", ZIP_DEFLATED) as bundle:
        for path, text in contents.items():
            bundle.writestr(name + "/" + path, text)
    return data.getvalue()

page = (root / "src/index.html").read_text()
examples = {}
for key, title in [("like", "Like"), ("save", "Save"), ("copy", "Copy SVG")]:
    example = files[f"Interactions/{key}.html"].split("</title>", 1)[1]
    examples[key] = [title, example]
    page = page.replace("__DEMO__", example, 1)
page = page.replace("__SOURCES__", json.dumps(examples).replace("</", "<\\/"))
page = page.replace("__MEADOW__", (root / "src/meadow.svg").read_text())
page = page.replace("__WORKSHOP_CSS__", (root / "src/workshop.css").read_text())
page = page.replace("__PIECES__", json.dumps(motion)).replace("__ICON_DATA__", json.dumps(icons))
page = page.replace("__BUNDLE__", base64.b64encode(archive(files)).decode())
(out / "index.html").write_text(page)
files["index.html"] = page
(out / (name + ".zip")).write_bytes(archive(files))
print(f"Built {len(icons)} icons, {len(motion)} animations and {len(files)-len(icons)-len(motion)-2} controls")
