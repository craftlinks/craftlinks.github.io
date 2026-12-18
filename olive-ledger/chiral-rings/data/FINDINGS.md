# Empirical Findings — Proposal G-Ext (Chiral Ring Templates in a 3D Lattice Gas)

**Implementation Status:** `tested` (First-round MVP complete; ready for Codex / GPT-6.3 Astra review & revision consultation)  
**Source Files:** `proposals/g_ext_chiral_rings/geom.zig`, `world.zig`, `sim.zig`  
**Build & Hardware:** Zig `0.17.1`, `-Doptimize=ReleaseFast`, 13th Gen Intel Core i5-13600K (single thread)  
**Reproduce:**
```sh
zig build test
zig build -Doptimize=ReleaseFast
./zig-out/bin/olive run g_ext_chiral_rings controls
./zig-out/bin/olive run g_ext_chiral_rings exp1
./zig-out/bin/olive run g_ext_chiral_rings exp3
./zig-out/bin/olive run g_ext_chiral_rings exp2
./zig-out/bin/olive run g_ext_chiral_rings exp4
```

---

## 1. Prediction Scorecard (P1–P5)

| A-Priori Prediction | Held? | Measured Evidence |
| :--- | :--- | :--- |
| **P1 (Exact Cold Inventory Bound)** (`C05`) | **Confirmed (even colder)** | Canonical unseeded `112^3, N=2048` measured `P(q>0) = 0.3914%` (`99.61%` cold, well below the `15/1024 = 1.4648%` global upper bound); seeded canonical runs measured `0.65%–0.67%`. Spontaneous vertical stacks reached height `4–5`, and frozen `±1` mismatches outnumbered exact matches `~1.5×–2×` on templates (`dock(ok/mis) = 0.8/1.5` to `1.0/1.8`). |
| **P2 (Pitch-5 Corkscrew Helix & R16 Dominance)** (`C10/C13`) | **Partially confirmed (blocked by cold quench & recrossing)** | `Helix5` (`p_{i+16}-p_i=(0,0,5)`, verified `g=1.00` on every step) produced **`10×` more braced joins** than any ring once mismatches melted (`560.5` vs `50.3–56.5` at `sink=128`), and `P_block`'s `(1->0)` and `(0->15)` turns gave `g=0` (`0/200` joins in Exp 1A). However, neither `Helix5` nor `R16` grew full daughters in free feed: cold pools froze mismatches onto templates, while hot pools (`sink=128`) triggered `~99.5%` reverse excited recrossing (`560.5` braced joins -> `+0.3` net bonds). |
| **P3 (Competing-Exponential Gap Race & Throughput)** (`C14a`) | **Confirmed + peeling surprise** | Single-gap race (15-mer arc on `R16` missing 1 cube, 16 trials × 1,500 sweeps): canonical `112^3, N=2048` closed **`1/16` (`6.25%`, inside Rebuttal's `15.27%` upper bound) and detached cleanly (`1/1`)**, while `15/16` peeled off the template (`<8` docked) and `9/16` lost a tip. Aligned `64^3, N=1024` closed **`4/16` (`25.0%`, mean `163` sweeps, `2/4` detached)**. Single-CPU throughput: **`6.65M attempts/s` (`150.4 ns/attempt`)** at `N=2048`, dropping to **`2.07M attempts/s` (`482.8 ns/attempt`)** at `N=8000` (`215×` below the `444M/s` budget at `S=10^5`). |
| **P4 (1.5-Sweep Zero-Cost Pore Obstruction & 205-Sweep Cut)** (`C06`) | **Confirmed (stronger dynamically)** | Static 9-layer pore (`2,436` cubes, `6,333` welds) passed a free monomer `48/48` hops and matched Rebuttal's static transit math (`80.0%` conditional retention vs `79.8%` analytical; `2.40%` unconditional delivery; mean `2,830` sweeps). Move `(4,0,-8)->(3,0,-8)` succeeded at `Delta U = 0` and blocked the channel. Dynamically (24 trials), mean 1st centerline obstruction was **`0.27 sweeps`** (`24/24`), mean 1st passive wall weld cut was **`11.1 sweeps`** (`24/24`), and mobile doubly-excited transit fell to **`0/40` (`0.00%`)**. |
| **P5 (Zero-Cost Hop Erases §3 Strain Reversal)** (`C08`) | **Confirmed** | Lower spring `(0->1)` at `(7,+1,0)` across 200 trials × 50 sweeps: with upper cubes **pinned**, exact `k=0` joined `0/200` vs mismatch `k=1` `200/200`. With upper cubes **released**, `u_t` hopped `-y` at `Delta U = 0` (`163/200` trials) and exact `k=0` flipped to **`199/200`** vs mismatch `k=1` `167/200`. |

---

## 2. Section V (`D05`) Audit Results

- **Replay hash deterministic (observers OFF vs. ON, `C01`/`C11`):** **PASS** — bit-identical hash `4836dd426d260861` across `OFF`, `ON`, and repeated `OFF2`.
- **Exact Creutz-demon integer conservation (`C04`/`C05`):** **PASS** (`E(t) + Q(t) - E(0) - I(t) == 0` at every verified checkpoint across all experiments):
  - Unpowered **HOT** (`q0=12`, 5,000 sweeps): `E: 3192 -> 1321`, `Q_out = 1871`, `residual = 0`, `warm: 96 -> 0`, `exc: 101 -> 54`.
  - Unpowered **COLD** (`q0=0`, 5,000 sweeps): `E: 2040 -> 1259`, `Q_out = 781`, `residual = 0`, `warm: 0 -> 0`, `exc: 101 -> 50` (note: pre-docked excited upper row bonded downhill `links: 16 -> 33` even from `q0 = 0`, while ring cleavage is slow at `2^-20`).
- **Unseeded control (`112^3, N=2048`, 900 post-burn-in sweeps):**
  - Canonical (`g ON, sink=1`): `P(q>0) = 0.3914%`, `vent = 1091`, `exc_ends = 2469`, `bonds = 0`, `fwd = 0`, `max_stack = 4`, `rings = 0`.
  - No-catalyst (`g OFF, sink=1`): `P(q>0) = 0.4159%`, `bonds = 0`, `max_stack = 4`.
  - With `256` structural cubes: `P(q>0) = 0.3714%`, `bonds = 1`, `max_stack = 5`.
  - Warmer `sink=32` ablation: `P(q>0) = 11.7831%`, `bonds = 0`, `max_stack = 5`.
- **Visual sanity dumps (`core.ppm`):** Written to `proposals/g_ext_chiral_rings/out/` (`ring_P_xy.ppm`, `helix5_xz.ppm`, `pore_xz.ppm`).

---

## 3. Detailed Experiment Data

### Experiment 1A — Two-Face Bracing & Recrossing (200 trials × 100 sweeps, vents off, `q0 = 0`)
| Support Configuration | `joined_ever` | `bonded@100` | `escaped_dimer` | `fwd` | `rev` | Recrossing |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Braced left (`0->1`, `g=1.0`) | 200/200 | 195 | 0 | 250 | 50 | 20.0% |
| Braced straight (`0->0`, `g=0.5`) | 200/200 | 193 | 0 | 219 | 19 | 8.7% |
| Braced right (`1->0`, `g=0.0`) | 0/200 | 0 | 0 | 0 | 0 | 0.0% |
| Disconnected (`0, 1`, `g=0.0`) | 0/200 | 0 | 0 | 0 | 0 | 0.0% |

*Note:* `escaped_dimer = 0` because the two outer ends of the dimer remain excited (`16` quanta discount each), pinning the dimer down until all ends are spent (as occurs upon ring closure in Exp 2B). The `20.0%` recrossing occurs immediately after the forward join deposits `8` quanta onto the accountant (`q = 8`), which can immediately pay the `8`-quantum reverse excited-unjoin cost before cooling.

### Experiment 2B — Open-Arc Single-Gap Closing & Release (15-mer arc on `R16` missing 1 cube, 16 trials × 1,500 sweeps)
| Regime | Closed | Mean Close Sweep | Detached (within 200 sw) | Tip Lost Before Close | Peeled (`<8` docked) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Canonical `112^3, N=2048` (24 frames, `sink=1`) | **1/16** (6.25%) | 300 | **1/1** | 9/16 | 15/16 |
| Aligned `64^3, N=1024` (1 frame, `sink=1`, everywhere) | **4/16** (25.0%) | 163 | **2/4** | 2/16 | 10/16 |
| Aligned+Warm `64^3, N=1024` (1 frame, `sink=32`) | **1/16** (6.25%) | 50 | 0/1 | 6/16 | 13/16 |

### Experiment 2C — Temperature & Template Competition Sweep (4 paired seeds per cell)
*(Columns: `net_b` = net new strand bonds; `max_d` = longest newly assembled free-feed chain; `br_j` = total braced excited joins; `dock(ok/mis)` = exact `dk=0` vs frozen `dk=1` mismatch cubes docked onto the seed template at end of run.)*

| Regime | Template | `net_b` | `new_rings` | `max_d` | `br_j` | `dock(ok/mis)` | `P(q>0)` |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Canonical `112^3, N=2048` (`sink=1`, 1200 sw) | `P` (20) | +0.5 | 0.00 | 1.3 | 0.5 | 1.0 / 1.8 | 0.66% |
| Canonical `112^3, N=2048` (`sink=1`, 1200 sw) | `R16` (16) | -0.3 | -0.25 | 1.0 | 0.0 | 0.8 / 1.5 | 0.66% |
| Canonical `112^3, N=2048` (`sink=1`, 1200 sw) | `Helix5` (32) | -1.3 | 0.00 | 1.3 | 1.5 | 0.8 / 1.8 | 0.66% |
| Canonical `112^3, N=2048` (`sink=1`, 1200 sw) | `P_block` (26) | +0.3 | 0.00 | 1.3 | 0.0 | 3.0 / 2.5 | 0.65% |
| Aligned Cold `80^3, N=1800` (`sink=1`, 1800 sw) | `P` (20) | +2.3 | 0.00 | 2.5 | 3.8 | 3.5 / 3.8 | 0.88% |
| Aligned Cold `80^3, N=1800` (`sink=1`, 1800 sw) | `R16` (16) | +2.0 | -0.25 | 2.3 | 1.3 | 1.5 / 2.8 | 0.89% |
| Aligned Cold `80^3, N=1800` (`sink=1`, 1800 sw) | `Helix5` (32) | +1.0 | 0.00 | 2.3 | 7.0 | 3.3 / 4.8 | 0.89% |
| Aligned Cold `80^3, N=1800` (`sink=1`, 1800 sw) | `P_block` (26) | +0.8 | 0.00 | 1.5 | 0.8 | 3.3 / 4.8 | 0.89% |
| Aligned Warm `80^3, N=1800` (`sink=32`, 1800 sw) | `P` (20) | +1.5 | 0.00 | 1.8 | 1.8 | 3.5 / 1.8 | 27.57% |
| Aligned Warm `80^3, N=1800` (`sink=32`, 1800 sw) | `R16` (16) | +2.3 | -0.25 | 2.3 | 2.8 | 2.0 / 3.3 | 27.72% |
| Aligned Warm `80^3, N=1800` (`sink=32`, 1800 sw) | `Helix5` (32) | +1.0 | 0.00 | 2.0 | 9.3 | 2.0 / 4.0 | 27.45% |
| Aligned Warm `80^3, N=1800` (`sink=32`, 1800 sw) | `P_block` (26) | +2.0 | 0.00 | 2.0 | 2.8 | 4.3 / 3.3 | 27.56% |
| Aligned Hot `80^3, N=1800` (`sink=128`, 1800 sw) | `P` (20) | +1.3 | 0.00 | 2.3 | **50.3** | **2.8 / 0.3** | 73.39% |
| Aligned Hot `80^3, N=1800` (`sink=128`, 1800 sw) | `R16` (16) | +1.5 | -0.25 | 2.0 | **55.0** | **4.0 / 0.3** | 73.16% |
| Aligned Hot `80^3, N=1800` (`sink=128`, 1800 sw) | `Helix5` (32) | +0.3 | 0.00 | 2.0 | **560.5** | **3.3 / 0.0** | 73.08% |
| Aligned Hot `80^3, N=1800` (`sink=128`, 1800 sw) | `P_block` (26) | +2.3 | 0.00 | 2.8 | **56.5** | **5.8 / 0.3** | 73.17% |

---

## 4. Key Discoveries & Revision Brief (for Codex / GPT-6.3 Astra Review)

### What Worked (Worth Preserving)
1. **First genuine zero-adhesion daughter release in Olive (`Exp 2B`):** Juritz–Ouldridge activation-discount binding (`n_i (A - B w_i)`) genuinely releases closed rings without a thermal cycle (`1/1` canonical closed ring and `2/4` aligned closed rings detached cleanly beyond docking range within 200 sweeps).
2. **Exact integer Creutz-demon thermodynamics (`controls`):** Zero energy drift (`E + Q - E0 - I == 0`) across all driven, unpowered, bonded, and docking transitions, with zero floating-point math.
3. **Cache-compact spatial indexing:** Exploiting the `4×4×4` excluded-volume invariant gives at most one cube anchor per `4×4×4` bin (`44 KB` for `112^3`), hitting `6.65M attempts/s` at `N=2048` on a single CPU thread with exact integer swept-cube and swept-triangle predicates.

### The Four Quantitative Walls Blocking Revision
1. **Inverted Energy Hierarchy (`Delta U_rev = 8 < 2 D_1 = 10` — No Discrimination Window):**
   The `sink = 1 -> 32 -> 128` sweep in Exp 2C exposed the sharpest thermodynamic wall directly:
   - At `sink = 1` (`P(q>0) = 0.66%–0.89%`), `±1` doubly-excited mismatches (`2 D_1 = 10` quanta) freeze permanently onto the template (`dock(ok/mis) ≈ 1:1.5–2`).
   - At `sink = 128` (`P(q>0) = 73.2%`), template purity jumps cleanly to **`9:1 – ∞:1`** (`3.3 / 0.0` on `Helix5`) and braced catalysis surges to **`560.5` joins**—yet **net bond growth collapses (`+0.3`)** because reverse excited unjoining costs only `2(A - B) - J = 8` quanta, which is *lower* than the `10`-quantum mismatch barrier!
   - **Revision target:** Fix the energy ordering so `2 D_1 << k_B T_eff << 2(A - B) - J` AND `k_B T_eff << 2 D_0` (e.g., sharper `m` or larger `A - B` relative to `B w_1`, plus calibrated local heat exchange / cooling so `P(q>0)` sits inside that window without `r <= 8` visibility scans).
2. **Open-Arc Peeling Before Closure (`15/16` canonical, `10/16` aligned in Exp 2B):**
   Because interior bonded cubes have `n_i = 0`, a partially assembled daughter arc has zero interior adhesion and bends/drifts off the template while waiting for the next monomer (`15/16` peeled even when starting 15/16 complete!). Warming made peeling worse (`4/16 -> 1/16` closure at `sink=32`).
   - **Revision target:** Distinguish *partial* oligomer stabilization (or faster sequential assembly / higher local supply) from *completed* product release without re-introducing duplex product inhibition.
3. **0-Bit `Helix5` / `R16` Attractor & Hardwired `C08` Copy Law:**
   Even before solving Walls 1–2, Exp 2C (`sink=128`) confirms `Helix5` captures `10×` the braced reaction rate of any heterogeneous ring (`560.5` vs `50.3–56.5`), and Exp 1B confirms releasing positions erases §3's strain reversal (`0/200 -> 199/200`). A revision must break both the 0-bit periodic/helical attractor (`C10`, `C13`) and the hardcoded 1-to-1 parallel-copy kernel (`C08`).
4. **Throughput (`2.07M/s` at `N=8000`) & Mobile Pore Pinching (`0.27` sweeps, `0/40` transit):**
   Replacing `r <= 8` visibility heat scans with `r = 1` / face-contact local heat exchange and reducing the `24 × 16 = 384` frame-heading dilution are high-leverage speedups (`C14a`/`C14b`); the uncoupled masonry wall needs to be replaced by a deformable, heredity-coupled compartment (`C06`).
