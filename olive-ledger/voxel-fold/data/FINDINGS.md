# Empirical Findings — Proposal H (3D Bond-Fluctuation Allosteric Origami (Voxel-Fold))

**Implementation Status:** `tested` — **Killed at `H0` Pre-Screen (Independently audited & upheld in [ASTRA_H0_AUDIT.md](ASTRA_H0_AUDIT.md))**  
**Full Report:** [H0_RESULTS.md](H0_RESULTS.md) | **Independent Audit:** [ASTRA_H0_AUDIT.md](ASTRA_H0_AUDIT.md)  
**Repro Command:** `cd /home/craft/lab/olive && zig build test && zig build -Doptimize=ReleaseFast && ./zig-out/bin/olive run h_voxel_fold h0`

## Prediction Scorecard
| A-Priori Prediction | Held? | Measured Evidence |
| :--- | :---: | :--- |
| **P1 (3-Vesicle Volume Limit & H-P Non-Vesiculation)** (`C06/C14`) | **Held** | `0` spontaneous hollow cavities across all 5 amphiphile architectures (`H-P`, `H-P-P-P`, `H-H-P`, `H-H-P-P`, `P-H-H-P`, `20k` MCS in `32^3`; visual PPMs confirm solid micelles). Two `D~30` pre-assembled vesicles in `64^3` coalesce within `3k` MCS (`bead_cav 2->0`). |
| **P2 (3-Bead Hinge Trimer & 2-Bead Dimer Bypass)** (`C13`) | **Held** | Under identical zero-confound Hamiltonian (`e_ab=0, e_cd=-3, e_cat_sub=-1, p_base=2^-15`, `0.0` zero-fuel, `0.3` background): `20×` 3-bead hinges (`5.0/60`) tie folded hetero `L20` (`5.0/60`), while unfolded `L20` (`5.7`) and periodic `(CD)_10` (`7.0`) beat hetero `L20`. Even under a generous `>=4`-contact 3D cleft rule, hetero `L20` (`2.3`) finishes dead last behind hinges (`2.7`), unfolded (`3.3`), and periodic (`4.7`). |
| **P3 (Ligation Bond-Piercing Bug on `P(2,2,1)`)** (`C03`) | **Held** *(coord corrected)* | Exact intersection is at `(1, 0.5, 1)` (Astra's correction). Unguarded `addBond` silently pierces `(0,0,0)-(2,1,2)` with `(2,0,0)-(0,1,2)`; our 64-bit `bondPiercesExisting` guard catches and blocks it (`0` crossing/overlap/inverse discrepancies over `10^6` dense proposals). |
| **P4 (3D BFM Generation Budget)** (`C14a`) | **Refuted (Pleasant Surprise!)** | Bitpacked `2×2×2` coarse-grid Zig BFM achieves **`3,022.7 MCS/s` (`12.1M` hops/s)** on `64^3` (`4,000` beads = `200` `L20` chains -> **`3.58 hr`** for `10^3` gens on 1 core) and **`398.7 MCS/s` (`9.6M` hops/s)** on `128^3` (`24,000` beads = `30` vesicles + cargo/feed -> **`27.14 hr`** on 1 core). 3D BFM is fast enough for `C14a`. |

## Section V (`D05`) Audit Results
- **Replay hash deterministic (observers on vs. off):** **PASS** — `ON == OFF == REPEAT == 9db8954cf083b498` (`500` MCS active amphiphile + chemistry run).
- **Unpowered energy/matter conservation (`C04`/`C05`):** **PASS** — Hot zero-T quench `E: -768 -> -1069` (`monotonic = true`, verified every sweep by `core.EnergyLedger`); cold crystal `E: -576 -> -576`; matter strictly conserved (`240` beads).
- **Unseeded unique-edge turnover vs. recrossing:** **PASS** — `0.0%` recrossing (`uniq == intact`) in `H0.4`; zero-fuel silent control `0.0/60`.
- **Measured throughput (`-Doptimize=ReleaseFast`, 1 CPU core):** `3,022.7 MCS/s` (`12.09M` bead-hops/s) at `64^3` (`N=4,000`); `398.7 MCS/s` (`9.57M` bead-hops/s) at `128^3` (`N=24,000`).
- **Visual sanity dumps (`core.ppm`):** 6 `.ppm` slices generated in `proposals/h_voxel_fold/out/` and visually inspected.

## Unexpected Observations & Reusable Learnings
1. **3D BFM is fast & Rouse-mobile for coils:** `D(L) ~ L^-1.185`, `tau_R(20) = 3,895` MCS, `10–12M` hops/s on 1 core. The Zig `bfm.zig` + `world.zig` core is directly reusable for Round 6 3D designs.
2. **Pre-assembled 3D BFM bilayers DO exhibit real size-selective permeability:** Visually verified in `h03_vesicle_strong.ppm` (`e_hh=-5, e_hp=+3, kappa=2`): stays hollow for `20,000` MCS (`R=12.6, core=0`), retains `100%` of `L=18` cargo and `100%` of `L=2` dimers, excludes `100%` of external `L=3` parasites, and lets `12/12` internal monomers exit through transient 1-bead pores (`med = 6,400` MCS). However, spontaneous assembly (`0/5` hollow cavities), `81×` slower inward monomer entry (`0/16`), and vesicle coalescence (`Part C`) remain unsolved.
3. **Crowded folded chains stick together:** While dilute coils (`0–4.2%` immob) and athermal `24%` crowding (`2.0%` immob) stay mobile, combining `24%` crowding with `e=-3` folding cuts `D(20)` by `5.2×` (`0.00027`) and immobilizes **`24.0%`** of chains via inter-chain clumping.
