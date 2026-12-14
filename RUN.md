# Run the ShaBot site on your computer

No install is needed. You need Python 3, or Node.js.

1. Windows: double-click `run.bat`.
   Mac or Linux: run `sh run.sh`.
2. Open http://127.0.0.1:8000/ in your browser.
3. Open http://127.0.0.1:8000/viewer/ for the 3D viewer.

The script joins the files in `parts/` into `index.html`, then starts a small web server. GitHub Pages does the same join.

Stop the server with Ctrl+C.

## What is in the folder

- `parts/` — the page, in ten files that join in name order.
- `assets/` — the style sheet, the script and the images.
- `viewer/` — the 3D viewer, with its models and libraries.
- `sim/` — the night oxygen simulation.
- `drawings/` — the A3 drawing set (DXF and PDF).

## Do it by hand

    cat parts/*.html > index.html
    python -m http.server 8000
