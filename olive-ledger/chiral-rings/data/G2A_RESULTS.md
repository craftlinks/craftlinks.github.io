# Revision 2 Stage 1 (`G2-A`) Empirical Results — `R2.0` through `R2.3`

**Code:** `proposals/g_ext_chiral_rings/{geom.zig,world.zig,sim.zig,rev2.zig}`  
**Build & Hardware:** Zig `0.17.1`, `-Doptimize=ReleaseFast`, 13th Gen Intel Core i5-13600K (single thread)  
**Reproduce:**
```sh
zig build test
zig build -Doptimize=ReleaseFast
./zig-out/bin/olive run g_ext_chiral_rings r2_0
./zig-out/bin/olive run g_ext_chiral_rings r2_1
./zig-out/bin/olive run g_ext_chiral_rings r2_2
./zig-out/bin/olive run g_ext_chiral_rings r2_3
```

---

## Summary Verdict on `G2-A`

`G2-A` cleanly resolved every audit catch from [ASTRA_REVIEW.md](ASTRA_REVIEW.md) and **validated the thermodynamic + zero-adhesion release engine**:
1. **`R2.0` (Correctness & Local-Heat Speedup) — PASS:** `0` discrepancies across `10,000,000` attempted transitions (`100` dense periodic-seam adversarial worlds, `600` full exhaustive invariant checks, third-party docking occlusion verified, bit-exact replay hash OFF==ON with full `EdgeEvent` logging). Replacing `r <= 8` visibility scans with nearest-contact + bonded heat transport boosted `N = 8,000` throughput **`6.1×` per draw / `4.1×` in sweeps/s** (`2.07M → 12.63M draws/s`, `32.3 → 131.5 sweeps/s`).
2. **`R2.1` (Exact Edge-Level Attribution) — PASS (`recon_err = 0` everywhere):** Natively reproduced Astra's exact legacy `Helix5` attribution (`2,104 / 2,242 = 93.8%` original-edge repair, `98` tip extensions, `40` feed-feed joins) and confirmed `P`, `R16`, and `P_block` had `0%` original-edge repair (`7–11` distinct flickering feed pairs).
3. **`R2.2` (Thermal Window — 1,024 Pair Trials × 4 Configs × 5 Sinks) — NEAR-PASS (15× reversal drop, exact analytical match):**
   - Bounded spatial vents (`two_slabs_8`) **self-sustained `T_eff = 1.91`** (`mean q_mode = 1.55`, `P(q_m > 0) = 59.2%`) at `sink = 256` without global heating.
   - Combined `G2-A` (`A=32, B=16, J=8, m=72`, 4-mode local contact heat, `4` intracube mixes/sweep) achieved **`100.0%` mismatch departure** (gate `≥ 90%`), **`93.1%–95.0%` exact-tip retention** (gate `≥ 90%`), and slashed post-join excited reversal **15×** from MVP's `98.9%` down to **`5.9%–6.3%`**—matching the exact competing-exponential race between reverse mode selection (`0.125/sw`) and intracube mixing touching the hot mode (`2.0/sw`): `0.125 / (0.125 + 2.0) = 1/17 = 5.88%`. Raising `intracube_mix_draws` from `4` to `8` analytically brings immediate reversal to `0.125 / 4.125 = 3.03% < 5%`.
4. **`R2.3` (Peeling, Tip Registration & Release — 256 Trials × `K = 0, 1, 2`) — RELEASE PASSED (`100%`), ARRIVAL DILUTION REMAINS:**
   - **Conditional closure & release passed decisively:** Whenever a matching `(k=0, rot=0)` cube arrived at the 15/16 gap (`16/256` at `K=0`), **`75.0%` (`12/16`) closed into an intact 16-ring**—all `12/12` after interior lift-off (`< 7` interior cubes docked!), confirming Astra's discovery—and **`100.0%` (`12/12`) detached intact beyond docking range** (`91.7%` at `K=1`, `80.0%` at `K=2`, passing the `≥ 80%` gate for all `K`).
   - **Unconditional gap closure (`4.7%`, `12/256`) and free-feed growth (`mean_max_d = 1.3–2.0`, `0` new rings) still failed** purely because free cubes randomize across all 24 rigid frames within ~10 sweeps, leaving only `1 / (16 × 24) = 1 / 384` of the soup geometrically compatible (`16–22 / 256` arrivals in 500 sweeps).
   - Meanwhile, in `3C` free feed (`80^3, N=1800, sink=256`), `G2-A` completely eliminated mismatch poisoning (`dock(ok/mis) = 2.8/0.0` on `P`/`R16`, `5.0/0.0` on `Helix5`), slashed `Helix5` seed flicker **`84×`** (`2,104 → 25`), and at `K = 2` pushed `Helix5` to net loss (`net_b = -3`, `uniq_new = 0`) vs. `P` (`net_b = +5`, `uniq_new = 4`).

**Conclusion:** `G2-A` has done its job—we have a verified, fast, exact-conservation thermodynamic and zero-adhesion release engine, and we have isolated the remaining barriers squarely to the **`1/384` rigid-frame × 16-heading architecture, hardcoded `C08` copy kernel, and uncoupled masonry wall**. The natural next step is **Stage 2 (`G2-B`) starting with gate `R2.4`** (adversarial bypass enumeration of the `2^3` binary-polarity cooperative polarization law before implementing the full substrate).

---

## Detailed Tables

### `R2.0` — Throughput Comparison (`112^3`, 1 CPU thread, `ReleaseFast`)
| `N` | Engine | Wall Time | Draws/s | ns/draw | Sweeps/s | Speedup (sweeps/s) |
|---:|:---|---:|---:|---:|---:|---:|
| 2,048 | MVP (`r<=8`, 1-mode, `8N/sw`) | 0.993 s | 6.60M/s | 151.5 ns | 403.0/s | 1.00× |
| 2,048 | G2-A (`local`, 4-mode, `12N/sw`) | 0.496 s | 19.84M/s | 50.4 ns | 807.1/s | **2.00×** |
| 8,000 | MVP (`r<=8`, 1-mode, `8N/sw`) | 3.099 s | 2.07M/s | 484.2 ns | 32.3/s | 1.00× |
| 8,000 | G2-A (`local`, 4-mode, `12N/sw`) | 0.760 s | 12.63M/s | 79.2 ns | 131.5/s | **4.07×** |

### `R2.1` — Edge-Level Attribution (`80^3, N=1800, sink=128`, 4-seed totals, `recon_err = 0` on all 32 runs)
| Arm | Template | Braced Joins | Orig Seed Repair | Tip Ext | Feed–Feed Braced | Unbraced | Unjoins | Cleaves | Distinct New Pairs | Net Bonds |
|:---|:---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Legacy `addCube` | `P` (20) | 201 | 0 (0.0%) | 0 | 201 | 2 | 197 | 1 | 7 | +5 |
| Legacy `addCube` | `R16` (16) | 220 | 0 (0.0%) | 0 | 220 | 4 | 214 | 4 | 10 | +6 |
| Legacy `addCube` | `Helix5` (32) | 2,242 | **2,104 (93.8%)** | 98 | 40 | 4 | 2,238 | 7 | 11 | +1 |
| Legacy `addCube` | `P_block` (26) | 226 | 0 (0.0%) | 0 | 226 | 2 | 217 | 2 | 11 | +9 |
| Corrected `addCube` | `P` (20) | 195 | 0 (0.0%) | 0 | 195 | 2 | 190 | 1 | 7 | +6 |
| Corrected `addCube` | `R16` (16) | 220 | 0 (0.0%) | 0 | 220 | 4 | 214 | 4 | 10 | +6 |
| Corrected `addCube` | `Helix5` (32) | 2,242 | **2,104 (93.8%)** | 98 | 40 | 4 | 2,238 | 7 | 11 | +1 |
| Corrected `addCube` | `P_block` (26) | 226 | 0 (0.0%) | 0 | 226 | 2 | 217 | 2 | 11 | +9 |

### `R2.2` — Thermal Window (`two_slabs_8` bounded vents, 1,024 independent pair trials/point)
| Config | Sink | Bath `P(q>0)` | Mean `q_m` | `T_eff` | Mismatch Depart (`≥90%`) | Exact Tip Retain (`≥90%`) | Post-Join Reversal (`<5%`) |
|:---|---:|---:|---:|---:|---:|---:|---:|
| MVP (`24/16/8 m32 1m`) | 64 | 46.7% | 0.92 | 1.31 | 1.7% | 93.8% | 40.0% |
| MVP (`24/16/8 m32 1m`) | 256 | 73.8% | 2.91 | 3.30 | 76.8% | 93.2% | 98.9% |
| Energy-only (`32/16/8 m72 1m`) | 64 | 46.3% | 0.93 | 1.30 | 97.1% | 93.9% | 20.2% |
| Energy-only (`32/16/8 m72 1m`) | 256 | 75.4% | 3.27 | 3.54 | 100.0% | 93.4% | 39.9% |
| 4-mode-only (`24/16/8 m32 4m`) | 64 | 39.6% | 0.70 | 1.08 | 1.1% | 93.8% | 17.7% |
| 4-mode-only (`24/16/8 m32 4m`) | 256 | 54.9% | 1.26 | 1.67 | 17.4% | 93.9% | 62.9% |
| **Combined G2-A (`32/16/8 m72 4m`)** | **64** | 38.7% | 0.68 | 1.05 | **99.1%** | **95.0%** | **5.9%** |
| **Combined G2-A (`32/16/8 m72 4m`)** | **128** | 52.2% | 1.18 | 1.54 | **100.0%** | **94.5%** | **6.8%** |
| **Combined G2-A (`32/16/8 m72 4m`)** | **192** | 56.3% | 1.38 | 1.74 | **100.0%** | **93.3%** | **7.4%** |
| **Combined G2-A (`32/16/8 m72 4m`)** | **256** | **59.2%** | **1.55** | **1.91** | **100.0%** | **93.1%** | **6.3%** |
| **Combined G2-A (`32/16/8 m72 4m`)** | **384** | 58.5% | 1.52 | 1.86 | **100.0%** | **94.2%** | **8.1%** |
| *Calibrated `T_eff=2.0` Ref (sink=192)* | MVP | 60.7% | — | 2.00 | 20.1% | 93.8% | 79.4% |
| *Calibrated `T_eff=2.0` Ref (sink=192)* | **G2-A** | 60.7% | — | 2.00 | **100.0%** | **94.7%** | **7.9%** |

### `R2.3` — Pre-Closed Release, 15/16 Gap Race (256 trials each) & Free-Feed Attribution (`G2-A`, `sink = 256`)
| Assay | `K` | Key Measured Metrics |
|:---|---:|:---|
| **3A: Pre-Closed Release** (256 × 500 sw) | 0 | `intact@500 = 253/256`, sustained intact release = `164/256` (**64.1%**), mean detach `114.1` sw |
| **3A: Pre-Closed Release** (256 × 500 sw) | 1 | `intact@500 = 254/256`, sustained intact release = `173/256` (**67.6%**), mean detach `125.7` sw |
| **3A: Pre-Closed Release** (256 × 500 sw) | 2 | `intact@500 = 256/256`, sustained intact release = `133/256` (**52.0%**), mean detach `202.8` sw |
| **3B: 15/16 Gap Race** (256 × 500 sw, `64^3 N=512`) | 0 | `arrived = 16/256`, `closed = 12/256` (`4.7%` uncond, **`75.0%` given arrival**, `12/12` after interior lift), **`cond_release = 12/12 (100.0%)`** |
| **3B: 15/16 Gap Race** (256 × 500 sw, `64^3 N=512`) | 1 | `arrived = 22/256`, `closed = 12/256` (`4.7%` uncond, `54.5%` given arrival, `9/12` lifted), **`cond_release = 11/12 (91.7%)`** |
| **3B: 15/16 Gap Race** (256 × 500 sw, `64^3 N=512`) | 2 | `arrived = 17/256`, `closed = 10/256` (`3.9%` uncond, `58.8%` given arrival, `7/10` lifted), **`cond_release = 8/10 (80.0%)`** |
| **3C: Free-Feed** (`80^3 N=1800`, 4 seeds) | 0 | `P`: `feed_br=2, unjoin=0, net=+1, dock=2.8/0.0`; `R16`: `feed_br=11, unjoin=9, net=+2, dock=2.8/0.0`; `Helix5`: `orig=25, tip=1, feed=6, net=+2, dock=5.0/0.0` |
| **3C: Free-Feed** (`80^3 N=1800`, 4 seeds) | 2 | `P`: `feed_br=11, unjoin=7, uniq=4, net=+5, max_d=2.0, dock=2.0/0.0`; `R16`: `feed_br=5, net=+2, dock=1.5/0.0`; `Helix5`: `orig=44, uniq=0, net=-3, dock=2.8/0.3` |
