import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from pathlib import Path

OUT = Path(__file__).parent / "results"
OUT.mkdir(exist_ok=True)

Lx, Ly, Lz = 20.0, 20.0, 5.0
nx, ny, nz = 20, 20, 10
dx, dy, dz = Lx/nx, Ly/ny, Lz/nz

dt = 0.5
hours = 8.0
nsteps = int(hours*3600/dt)

O2_sat = 8.0
O2_init = 6.5
consumption_rate = 0.3  # mg/L/h
k_surface = 0.5  # 1/h

# Eddy diffusivity (m2/s). The unit's jets are represented by an elevated
# eddy diffusivity; the jet velocity is stated separately.
K = {"none": 0.001, "farm": 0.05, "reserve": 0.10}
# Jet velocity from nozzle flow: 26 or 34 m3/h over 4 nozzles of 25 mm dia.
JET_VEL = {"none": 0.0, "farm": 3.7, "reserve": 4.9}

def run_case(name):
    Kc = K[name]
    C = np.full((nx, ny, nz), O2_init)
    snap = {}
    frac_series = []
    for step in range(nsteps+1):
        t_h = step*dt/3600.0
        if step in (0, int(4*3600/dt), nsteps):
            snap[t_h] = C.copy()
        frac_series.append(float(np.mean(C > 4.0)))
        if step == nsteps:
            break
        C = C - consumption_rate*dt/3600.0
        C[:,:,0] = C[:,:,0] + k_surface*dt/3600.0*(O2_sat - C[:,:,0])
        Cn = C.copy()
        Cn[1:-1,:,:] += Kc*dt/dx**2*(C[2:,:,:] - 2*C[1:-1,:,:] + C[:-2,:,:])
        Cn[:,1:-1,:] += Kc*dt/dy**2*(C[:,2:,:] - 2*C[:,1:-1,:] + C[:,:-2,:])
        Cn[:,:,1:-1] += Kc*dt/dz**2*(C[:,:,2:] - 2*C[:,:,1:-1] + C[:,:,:-2])
        # no-flux boundaries
        Cn[0,:,:] = Cn[1,:,:]
        Cn[-1,:,:] = Cn[-2,:,:]
        Cn[:,0,:] = Cn[:,1,:]
        Cn[:,-1,:] = Cn[:,-2,:]
        Cn[:,:,-1] = Cn[:,:,-2]
        C = np.clip(Cn, 0.0, O2_sat+2)
    return C, snap, frac_series

results = {}
for case in ["none", "farm", "reserve"]:
    C, snap, frac = run_case(case)
    results[case] = (C, snap, frac)
    profile = C.mean(axis=(0,1))
    print(case, "dawn O2 at 1m,3m,4.5m:",
          round(float(profile[1]),2), round(float(profile[5]),2), round(float(profile[8]),2))
    print("  final frac>4:", round(float(frac[-1]),3), "avg frac>4:", round(float(np.mean(frac)),3))

import csv
with open(OUT/"dawn_oxygen.csv","w",newline="") as f:
    wr = csv.writer(f)
    wr.writerow(["case","depth_m","oxygen_mg_L"])
    for case in ["none","farm","reserve"]:
        C,_,_ = results[case]
        profile = C.mean(axis=(0,1))
        for k in range(nz):
            wr.writerow([case, round((k+0.5)*dz,2), round(float(profile[k]),3)])

# One table per file, so a reader can parse each one on its own.
with open(OUT/"dawn_summary.csv","w",newline="") as f:
    wr = csv.writer(f)
    wr.writerow(["case","O2_1m","O2_3m","O2_4.5m","final_frac_above_4","avg_frac_above_4","jet_velocity_m_s"])
    for case in ["none", "farm", "reserve"]:
        C,snap,frac = results[case]
        profile = C.mean(axis=(0,1))
        wr.writerow([case, round(float(profile[1]),2), round(float(profile[5]),2), round(float(profile[8]),2),
                    round(float(frac[-1]),3), round(float(np.mean(frac)),3), JET_VEL[case]])

fig, ax = plt.subplots(figsize=(6,5))
for case in ["none","farm","reserve"]:
    C,_,_ = results[case]
    profile = C.mean(axis=(0,1))
    depths = [(k+0.5)*dz for k in range(nz)]
    ax.plot(profile, depths, marker="o", label=case)
ax.invert_yaxis()
ax.set_xlabel("Oxygen (mg/L)")
ax.set_ylabel("Depth (m)")
ax.axvline(4.0, color="r", linestyle="--", label="4 mg/L stress line")
ax.set_title("Dawn oxygen profile (model)")
ax.legend()
fig.tight_layout()
fig.savefig(OUT/"dawn_profile.png", dpi=120)
plt.close(fig)

for case in ["none","farm","reserve"]:
    C, snap, _ = results[case]
    for t_h in [0.0,4.0,8.0]:
        arr = snap[t_h][:,:,5]
        fig, ax = plt.subplots(figsize=(5,4))
        im = ax.imshow(arr, origin="lower", vmin=3, vmax=8, cmap="viridis", extent=[0,Lx,0,Ly])
        ax.set_title(f"{case} - 3 m depth - {int((t_h+22)%24):02d}:00")
        ax.set_xlabel("x (m)")
        ax.set_ylabel("y (m)")
        fig.colorbar(im, ax=ax, label="mg/L")
        fig.tight_layout()
        fig.savefig(OUT/f"map_{case}_{int(t_h)}h.png", dpi=120)
        plt.close(fig)

print("done ->", OUT)
