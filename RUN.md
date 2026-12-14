<div align="center">

# 🌊 RUN SHABOT ON YOUR COMPUTER

<sub>You need Python 3, or Node.js. No install is needed.</sub>

</div>

> [!NOTE]
> The site is static (HTML/CSS/JS). The script joins the files in `parts/` into `index.html`, then starts a small web server. GitHub Pages does the same join.

## 🪟 Windows

1. Double-click `run.bat`.
2. Open http://127.0.0.1:8000/ in your browser.
3. Open http://127.0.0.1:8000/viewer/ for the 3D viewer.

## 🍎🐧 macOS or Linux

1. Open a terminal in this folder.
2. Run `./run.sh` (or `bash run.sh`).
3. Open http://127.0.0.1:8000/ in your browser.
4. Open http://127.0.0.1:8000/viewer/ for the 3D viewer.

> [!IMPORTANT]
> The main page is made from `parts/`, so the script builds `index.html` first. A double click on a single part file is not enough.

## If Python is not installed

Install Node.js, then run this in the folder and open the address it prints:

```
npx --yes serve .
```

## What is in the folder

| Folder | What is in it |
|---|---|
| `parts/` | The page, in ten files that join in name order. |
| `assets/` | The style sheet, the script and the images. |
| `viewer/` | The 3D viewer, with its models and libraries. |
| `sim/` | The night oxygen simulation. |
| `drawings/` | The A3 drawing set (DXF and PDF). |

## Do it by hand

```
cat parts/*.html > index.html
python -m http.server 8000
```

Then open http://localhost:8000/ and http://localhost:8000/viewer/.

> [!TIP]
> Check the JS syntax with `node --check viewer/models/units.js`. Expected output: no errors (exit code 0).

---

<div align="center">

<sub>**ShaBot** · Track 1 · December 2026 · Apache 2.0<br>Dev2151 &amp; ehenyi-cpu</sub>

</div>
