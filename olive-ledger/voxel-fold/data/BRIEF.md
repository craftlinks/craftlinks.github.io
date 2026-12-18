# Proposal H — 3D Bond-Fluctuation Allosteric Origami (Voxel-Fold)

**Round:** 3  
**A-Priori Novelty Score:** 6.5 / 10  
**A-Priori Verdict:** Killed as written *(retained for empirical verification & learning)*  
**Status:** Tested & Killed at `H0` pre-screen ([H0_RESULTS.md](H0_RESULTS.md), [FINDINGS.md](FINDINGS.md))

---

## 1. Core Idea
Bitpacked 3D integer cubic lattice running the Carmesin-Kremer 3D Bond-Fluctuation Model (2x2x2 excluded-volume beads, 108 bond vectors l^2 in {4,5,6,9,10}). Amphiphilic dimers form 3D vesicles while leaving-group activated monomers X* switch local 3-bead bending angles (Astumian ratchet) to align and ligate substrates.

## 2. Minimal Viable Implementation Spec (Zig `0.17.1`)
- **Grid:** Bitpacked `64^3` 3D lattice (`2^3` cube occupancy, exact 108 BFM bond-vector table). 4–6 immutable species (`A, B, C, D, H, P`) + leaving-group `F`.
- **Dynamics:** Local 1-voxel Metropolis hops with discrete 3-bead bending energy `E_bend(b1, b2)` + leaving-group condensation. Include exact bond-crossing detection test on `P(2,2,1)` ligation!
- **Diagnostics:** Measure Rouse relaxation `tau_R(L=20)`, vesicle assembly/diameter for `H-P` vs. `H-P-P-P`, 3-bead hinge vs. L=20 catalytic rate, and sweeps/sec in Zig.

## 3. Falsifiable Predictions to Test Empirically
Before investing in scale-out or optimizations, the MVP must directly measure whether our
*a-priori* audit predictions actually hold—or whether the simulation surprises us:

| Prediction | Constraint(s) | What to Measure | Empirical Result |
| :--- | :--- | :--- | :--- |
| **P1 (3-Vesicle Volume Limit & H-P Non-Vesiculation)** | `C06/C14` | 2-bead `H-P` dimers form micelles/slabs rather than hollow dividing vesicles; vesicles large enough for L=20 chains leave room for <= 5 vesicles in `64^3` and coalesce without division. | **Held** (`0/5` amphiphiles form hollow cavities spontaneously; 2 vesicles in `64^3` coalesce within `3k` MCS) |
| **P2 (3-Bead Hinge Trimer & 2-Bead Dimer Bypass)** | `C13` | A 3-bead hinge trimer captures 100% of the local `E_bend` Astumian cycle and outperforms L=20 folded chains per bead. | **Held** (3-bead hinges tie hetero `L20` `5.0 vs 5.0`; unfolded `5.7` & periodic `7.0` beat hetero; hetero finishes last `2.3` even under 4-contact cleft rule) |
| **P3 (Ligation Bond-Piercing Bug on `P(2,2,1)`)** | `C03` | Unit test confirming that ligating `(2,0,0)-(0,1,2)` cleanly pierces existing bond `(0,0,0)-(2,1,2)` at `(1.5,1.0,1.5)` unless restricted to face-contact `l^2=4` or checked explicitly. | **Held** (exact crossing at `(1, 0.5, 1)`; unguarded pierces, 64-bit guard blocks; `0/10^6` oracle errors) |
| **P4 (3D BFM Generation Budget)** | `C14a` | Measure actual Zig MCS/sec at `64^3` and `128^3` and project wall-clock time for `10^3` generations. | **Refuted / Fast** (`3,023 MCS/s` on `64^3` -> `3.58 hr/1kG`; `399 MCS/s` on `128^3` -> `27.14 hr/1kG` on 1 CPU core) |

## 4. Mandatory Section V (`D05`) Controls
Use the shared `olive` core harness (`@import("core")`):
1. **Zero-Interference Replay Hash (`core.StateHasher` + `core.Rng`):** Bit-identical state + PRNG hash across repeated runs and with observers on vs. off (`C01`, `C11`).
2. **Unpowered Equilibrium Control (`core.EnergyLedger`):** Turn all energy sources off from both hot and cold initial states; verify strict matter conservation (`C04`) and monotonic energy decay (`C05`).
3. **Unseeded Soup Control (`core.TurnoverCounter`):** Measure genuine unique-edge/bond turnover vs. recrossing flicker under nominal drive (`C05`).
4. **Free-Feed Only:** Never count pre-assembled daughter structures as replication; measure newly assembled, separated descendants from free monomer feed.
5. **Visual Sanity Dump (`core.ppm`):** Output at least one 2D slice / contact-sheet `.ppm` frame per key experiment for visual inspection without coupling any UI code into `sim.zig`.

## 5. Notes & Learning Goals
Highest-novelty Round 3 proposal (6.5/10). Building the bitpacked 3D BFM engine in Zig is also super reusable across future 3D lattice experiments!

Record all measured numbers, command invocations, confirmed failures, and unexpected behaviors in
[FINDINGS.md](FINDINGS.md).
