import ezdxf
from ezdxf.addons.drawing import matplotlib
import matplotlib.pyplot as plt
from pathlib import Path

OUT = Path(__file__).parent
UNITS = "mm"

def new_doc():
    doc = ezdxf.new("R2010")
    doc.header["$INSUNITS"] = 4  # millimetres
    doc.layers.add("OUTLINE", color=7)
    doc.layers.add("DIM", color=1)
    doc.layers.add("TEXT", color=7)
    doc.layers.add("TITLE", color=7)
    doc.layers.add("CENTER", color=5, linetype="CENTER")
    return doc, doc.modelspace()

def title_block(msp, title, unit, scale, dwg_no, rev):
    x0, y0 = 0, -1100
    w, h = 420, 90
    msp.add_lwpolyline([(x0,y0),(x0+w,y0),(x0+w,y0+h),(x0,y0+h),(x0,y0)], dxfattribs={"layer":"TITLE"})
    lines = [
        ("ShaBot - solar night mixer for Gulf sea cages", 6),
        (f"Sheet: {title}", 5),
        (f"Unit: {unit}    Scale: {scale}    Date: 2026-12-13", 4),
        (f"Drawing: {dwg_no}    Rev: {rev}    Units: mm", 4),
        ("Apache 2.0 - Dev2151", 3),
    ]
    y = y0 + h - 8
    for txt, ht in lines:
        msp.add_text(txt, dxfattribs={"layer":"TEXT","height":ht,"insert":(x0+5, y)})
        y -= ht + 4

def rect(msp, x, y, w, h, layer="OUTLINE"):
    msp.add_lwpolyline([(x,y),(x+w,y),(x+w,y+h),(x,y+h),(x,y)], dxfattribs={"layer":layer})

def dim_h(msp, x1, y, x2, offset=-40):
    d = msp.add_linear_dim(base=(0, y+offset), p1=(x1,y), p2=(x2,y), angle=0)
    d.render()

def dim_v(msp, x, y1, y2, offset=-40):
    d = msp.add_linear_dim(base=(x+offset, 0), p1=(x,y1), p2=(x,y2), angle=90)
    d.render()

def box_views(msp, name, L, W, H, ox, oy):
    # plan
    rect(msp, ox, oy, L, W)
    msp.add_text(f"{name} plan", dxfattribs={"layer":"TEXT","height":8,"insert":(ox, oy+W+10)})
    dim_h(msp, ox, oy, ox+L, offset=-30)
    dim_v(msp, ox, oy, oy+W, offset=-30)
    # side
    sx, sy = ox, oy - H - 200
    rect(msp, sx, sy, L, H)
    msp.add_text(f"{name} side", dxfattribs={"layer":"TEXT","height":8,"insert":(sx, sy+H+10)})
    dim_h(msp, sx, sy, sx+L, offset=-30)
    dim_v(msp, sx, sy, sy+H, offset=-30)
    # end
    ex, ey = ox + L + 200, oy
    rect(msp, ex, ey, W, H)
    msp.add_text(f"{name} end", dxfattribs={"layer":"TEXT","height":8,"insert":(ex, ey+H+10)})
    dim_h(msp, ex, ey, ex+W, offset=-30)
    dim_v(msp, ex, ey, ey+H, offset=-30)

def save(doc, msp, name, title, unit, scale, dwg_no, rev):
    title_block(msp, title, unit, scale, dwg_no, rev)
    dxf_path = OUT / f"{name}.dxf"
    pdf_path = OUT / f"{name}.pdf"
    doc.saveas(dxf_path)
    matplotlib.qsave(msp, str(pdf_path), size_inches=(16.54, 11.69), dpi=150)
    # audit
    auditor = doc.audit()
    print(name, "audit errors:", len(auditor.errors) if hasattr(auditor,'errors') else auditor)

# Dimensions in mm
SCOUT = (1540, 2640, 1040)
FARM = (5240, 2290, 2640)
IND = (6800, 3220, 3700)
RES = (5480, 3260, 3040)
PANEL = (2280, 1130)
PSA = (1600, 900)

# Sheet 1 Farm views
doc, msp = new_doc()
box_views(msp, "Farm raft", *FARM, 0, 0)
save(doc, msp, "01_farm_views", "Farm raft views", "Farm", "1:20", "SB-01", "A")

# Sheet 2 Farm deck
doc, msp = new_doc()
ox, oy = 0, 0
L, W = 5200, 2600
rect(msp, ox, oy, L, W)
# panels: 4 x 600W, one row of 4
px = ox + 200
py = oy + 200
for i in range(4):
    rect(msp, px + i*(PANEL[0]+100), py, PANEL[0], PANEL[1])
msp.add_text("4 x 600 W panels, one row", dxfattribs={"layer":"TEXT","height":8,"insert":(px, py+PANEL[1]+20)})
# pump
rect(msp, ox+2500, oy+1000, 600, 400)
msp.add_text("Pump 600 W", dxfattribs={"layer":"TEXT","height":6,"insert":(ox+2520, oy+1020)})
# battery box
rect(msp, ox+100, oy+100, 800, 600)
msp.add_text("Battery 48V 160Ah", dxfattribs={"layer":"TEXT","height":6,"insert":(ox+120, oy+120)})
# manifold line
msp.add_line((ox+2600, oy+1200), (ox+4800, oy+1200), dxfattribs={"layer":"OUTLINE"})
msp.add_text("Jet manifold, 4 jets", dxfattribs={"layer":"TEXT","height":6,"insert":(ox+3000, oy+1220)})
dim_h(msp, ox, oy, ox+L, offset=-40)
dim_v(msp, ox, oy, oy+W, offset=-40)
title_block(msp, "Farm raft deck layout", "Farm", "1:10", "SB-02", "A")
save(doc, msp, "02_farm_deck", "Farm raft deck layout", "Farm", "1:10", "SB-02", "A")

# Sheet 3 Reserve views + panels
doc, msp = new_doc()
box_views(msp, "Reserve unit", *RES, 0, 0)
# panel layout on deck 4.8x3.0
ox, oy = 0, -RES[1]-2600
L, W = 4800, 3000
rect(msp, ox, oy, L, W)
msp.add_text("Reserve deck 4.8 x 3.0 m", dxfattribs={"layer":"TEXT","height":8,"insert":(ox, oy+W+10)})
# four panels 2x2
for i in range(2):
    for j in range(2):
        rect(msp, ox+200+i*(PANEL[0]+150), oy+200+j*(PANEL[1]+150), PANEL[0], PANEL[1])
msp.add_text("4 x 600 W panels, 2 x 2", dxfattribs={"layer":"TEXT","height":8,"insert":(ox+200, oy+200+2*PANEL[1]+320)})
dim_h(msp, ox, oy, ox+L, offset=-40)
dim_v(msp, ox, oy, oy+W, offset=-40)
gap = L - 2*PANEL[0] - 400
msp.add_text(f"Gap between panels: {gap} mm", dxfattribs={"layer":"TEXT","height":6,"insert":(ox+200, oy-60)})
save(doc, msp, "03_reserve_views", "Reserve unit views and panels", "Reserve", "1:20", "SB-03", "A")

# Sheet 4 Industrial
doc, msp = new_doc()
box_views(msp, "Industrial unit", *IND, 0, 0)
# cable entry point
cx, cy = IND[0]+100, 200
msp.add_circle((cx, cy), 50, dxfattribs={"layer":"OUTLINE"})
msp.add_text("Shore cable entry", dxfattribs={"layer":"TEXT","height":6,"insert":(cx+60, cy)})
msp.add_text("5 kW cable, 230 V", dxfattribs={"layer":"TEXT","height":6,"insert":(cx+60, cy-20)})
save(doc, msp, "04_industrial_views", "Industrial unit views", "Industrial", "1:20", "SB-04", "A")

# Sheet 5 Scout
doc, msp = new_doc()
box_views(msp, "Scout", *SCOUT, 0, 0)
save(doc, msp, "05_scout_views", "Scout views", "Scout", "1:10", "SB-05", "A")

# Sheet 6 Jet ring detail
doc, msp = new_doc()
# ring diameter 600 mm, nozzles 4 at 90 deg
R = 300
cx, cy = 2000, 1500
msp.add_circle((cx, cy), R, dxfattribs={"layer":"OUTLINE"})
for i in range(4):
    import math
    a = math.radians(i*90)
    nx = cx + R*math.cos(a)
    ny = cy + R*math.sin(a)
    msp.add_circle((nx, ny), 12, dxfattribs={"layer":"OUTLINE"})
    # jet direction arrow horizontal outward
    msp.add_line((nx, ny), (nx+80*math.cos(a), ny+80*math.sin(a)), dxfattribs={"layer":"OUTLINE"})
msp.add_text("Jet ring, 4 nozzles, 12 mm dia", dxfattribs={"layer":"TEXT","height":8,"insert":(cx-R, cy+R+60)})
msp.add_text("Spacing 90 deg, jets horizontal", dxfattribs={"layer":"TEXT","height":6,"insert":(cx-R, cy+R+40)})
dim_h(msp, cx-R, cy, cx+R, offset=-R-40)
msp.add_text("Ring dia 600 mm", dxfattribs={"layer":"TEXT","height":6,"insert":(cx-R, cy-R-60)})
save(doc, msp, "06_jet_ring", "Jet ring detail", "Farm", "1:5", "SB-06", "A")

# Sheet 7 Schematic
doc, msp = new_doc()
# simple process flow left to right
y = 1000
# solar array
rect(msp, 0, y, 600, 300)
msp.add_text("Solar array\n4 x 600 W", dxfattribs={"layer":"TEXT","height":6,"insert":(20,y+120)})
# charge controller
rect(msp, 900, y, 300, 300)
msp.add_text("MPPT\ncharge ctrl", dxfattribs={"layer":"TEXT","height":6,"insert":(920,y+120)})
# battery
rect(msp, 1400, y, 400, 300)
msp.add_text("Battery\n48 V", dxfattribs={"layer":"TEXT","height":6,"insert":(1420,y+120)})
# breaker
rect(msp, 2000, y, 200, 300)
msp.add_text("Breaker", dxfattribs={"layer":"TEXT","height":6,"insert":(2010,y+130)})
# controller
rect(msp, 2400, y, 400, 300)
msp.add_text("Controller", dxfattribs={"layer":"TEXT","height":6,"insert":(2420,y+130)})
# pump
rect(msp, 3000, y, 400, 300)
msp.add_text("Pump\n600 W", dxfattribs={"layer":"TEXT","height":6,"insert":(3020,y+120)})
# manifold/jets
rect(msp, 3600, y, 500, 300)
msp.add_text("Manifold +\n4 jets", dxfattribs={"layer":"TEXT","height":6,"insert":(3620,y+120)})
# arrows
for x in [600,1200,1800,2200,2800,3400]:
    msp.add_line((x,y+150),(x+200,y+150), dxfattribs={"layer":"OUTLINE"})
# NRV labels
msp.add_text("NRV", dxfattribs={"layer":"TEXT","height":5,"insert":(1250,y+170)})
# industrial shore cable note
msp.add_text("Industrial: shore cable 230 V -> hybrid inverter -> changeover", dxfattribs={"layer":"TEXT","height":6,"insert":(0,y-120)})
msp.add_text("PSA (industrial only): on walkway, not on raft", dxfattribs={"layer":"TEXT","height":6,"insert":(0,y-160)})
save(doc, msp, "07_schematic", "System schematic", "All units", "NTS", "SB-07", "A")

# Sheet 8 Assembly
doc, msp = new_doc()
# four cages
for i in range(2):
    for j in range(2):
        x = i*2200
        y = j*2200
        rect(msp, x, y, 2000, 2000)
        msp.add_text(f"Cage {i*2+j+1}", dxfattribs={"layer":"TEXT","height":6,"insert":(x+20,y+20)})
# unit beside
ux, uy = 4600, 1000
rect(msp, ux, uy, FARM[0], FARM[1])
msp.add_text("Farm raft", dxfattribs={"layer":"TEXT","height":8,"insert":(ux+20,uy+20)})
# nozzle reach circle
msp.add_circle((ux+FARM[0]//2, uy+FARM[1]//2), 1200, dxfattribs={"layer":"CENTER"})
msp.add_text("Nozzle reach 12 m", dxfattribs={"layer":"TEXT","height":6,"insert":(ux+20,uy-40)})
save(doc, msp, "08_assembly", "Assembly: one unit, four cages", "Farm", "1:50", "SB-08", "A")

print("done")
