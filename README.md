# Pip & Pixel

A small design workshop for learning in public. Explore 50 SVG icons, 13 motion studies and three interactions. Try the ribbon on Save, then reload and compare it with Like.

**Public preview.** Reuse terms are undecided. No reuse license has been granted yet.

## Run locally

From the repository root, with Python 3.10 or newer, run

```sh
python3 build.py
python3 -m http.server 8000 --directory dist
```

Open [the local gallery](http://localhost:8000). Run the build again after changing source files. No third-party Python packages are required.

## Deploy from GitHub

In [Cloudflare Workers & Pages](https://dash.cloudflare.com/), create an application and connect the GitHub repository. Choose the following settings.

| Setting | Value |
| --- | --- |
| Worker name | `pip-and-pixel` |
| Production branch | `main` |
| Root | Repository root |
| Build command | `python3 build.py` |
| Deploy command | `npx wrangler deploy` |
| Static assets | `./dist`, configured in wrangler.jsonc |

Enable previews for other branches to review changes before merging. [Cloudflare Git integration](https://developers.cloudflare.com/workers/ci-cd/builds/)

## Inside the workshop

- **Icons** contains static drawings by category. Add an entry in `src/catalog.json` for each new file.
- **Motion** contains standalone SVGs that play once and respect reduced motion. Their colors and notes live in `src/motion.json`.
- **Interactions** contains standalone HTML studies. Like resets on reload, Save uses local storage and Copy SVG writes a camera drawing to the clipboard.
- **src** contains the site template and catalog. The build creates a standalone page with an embedded ZIP for offline use.

## Design notes

Use a 24 × 24 grid, round caps and joins, and a 1.75-unit stroke. Tilt a horizontal edge slightly where it helps the silhouette. Check the shape at 16, 20 and 24 px before adding movement.

[Suggest an icon or report a problem](https://github.com/nawazish2/pip-and-pixel/issues). Include the size, what you expected and what you saw.
