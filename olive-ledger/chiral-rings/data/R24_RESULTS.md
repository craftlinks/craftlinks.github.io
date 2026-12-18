# Tightened `G2-A` Verification (`R2.0+`–`R2.3+`) & Standalone `R2.4` Adversarial Bypass Results

**Code:** `proposals/g_ext_chiral_rings/{geom.zig,world.zig,sim.zig,rev2.zig,r24.zig}`  
**Build & Hardware:** Zig `0.17.1`, `-Doptimize=ReleaseFast`, 13th Gen Intel Core i5-13600K (single thread)  
**Reproduce:**
```sh
zig build test
zig build -Doptimize=ReleaseFast
./zig-out/bin/olive run g_ext_chiral_rings g2a_tight
./zig-out/bin/olive run g_ext_chiral_rings r2_4
```

---

## Part 1 — Tightened `G2-A` Results (`g2a_tight`)

### 1.1 `R2.0+` Brute-Force Bucket-Independent Oracle — **PASS**
- **Explicit bond-creation & bond-deletion third-party docking occlusion** across the periodic seam: **PASS** (exact discount flip `16 → 0 → 16`, exact energy match with bucket-independent `bruteForceEnergy`).
- **100,000 hop transitions (`85,206` accepted, `14,794` rejected) + 100,000 mixed draws** across 200 crowded periodic-seam worlds (`num_modes ∈ {1, 4}`, `strain_k ∈ {0, 1, 2}`, strand + structural cubes) compared against a completely bucket-independent brute-force reference evaluator (`bruteForceEnergy`, `bruteForceHopGeometryLegal`, inverse-hop check): **`0` mismatches**.
- Code hygiene closed: `allow_legacy_bond_overlap_on_add` added to `stateHash()`, observer allocation failures tracked explicitly (`obs.alloc_failed` fails `verifyInvariants`).

### 1.2 `R2.2+` Calibration (`r = 4` vs `r = 8`, 4,096 trials/point, mobile bath, single-exc 16-q tips, edge-specific reversal)
| `mix` (`r`) | `sink` | Bath `P(q>0)` Cold / Hot (600 sw) | Tail `q≥16` / `q≥24` | Mismatch Dep (`≥90%`) | Single-Exc 16-q Tip Ret (`≥90%`) | Product-Edge Rev (`<5%`) | Gate |
|---:|---:|:---|:---|---:|---:|---:|:---|
| 4 | 192 | 55.4% / 85.2% | 0.08% / 0.00% | 99.9% | **95.5%** | 8.37% | FAIL |
| 4 | 256 | 60.1% / 86.1% | 0.20% / 0.04% | 100.0% | **92.2%** | 10.25% | FAIL |
| 8 | 192 | 59.3% / 85.1% | 0.08% / 0.02% | 99.9% | **94.0%** | **7.23%** | FAIL |
| 8 | 256 | 63.3% / 85.6% | 0.15% / 0.02% | 100.0% | 86.2% | 9.11% | FAIL |

**Physical diagnosis (confirming Astra's caution):**
- Genuine 16-quantum single-excitation growing tips cleanly pass `≥ 90%` retention (`94.0%–95.5%` at `sink = 192`), alongside `99.9%` mismatch departure.
- However, once bath cubes are **mobile** (unpinned) and diffuse away from the product cube, the `+24` join heat pulse stays trapped inside the product cube's 4 modes for ~100 sweeps (`sink=192` removes only `~0.5` quantum in 100 sweeps). Even with `r = 8` intracube mixes, uniform redistribution of `~28–30` total quanta across 4 modes still regenerates `q_mode ≥ 24` with `~1.5%` probability per draw, yielding `7.23%` 100-sweep reversal instead of the naive `1/33 = 3.03%` one-shot race.
- Note also: hot (`q=6/mode`) vs cold (`q=0`) bath starts had not yet converged after 600 sweeps because `sink = 192–256` has a thermal relaxation time of `~24 × 192 ≈ 4,600` sweeps.

### 1.3 `R2.3+` Event-Based Observer & Supplied-Gap Control (`G2-A K=0, mix=8, sink=256`, 256 trials each)
*(Strict ordered 16-ring verification: all 15 original arc cubes in exact order + 1 distinct recruited `k=0` feed cube.)*

| Arm | Exact Closed | Mean Close | Pre-Lift Closed | 1st Detach | Sustained 100 sw | Intact & Det `@+500` | Reattached |
|:---|---:|---:|---:|---:|---:|---:|---:|
| Free-feed (`64^3 N=512`, 24-frame drift) | 9/256 (3.5%) | 168.9 sw | 9/9 | 9/9 (100.0%) | 2/9 (22.2%) | 3/9 (33.3%) | 9 |
| **Supplied-gap control** (`+1 k=0` at gap) | **255/256 (99.6%)** | **2.9 sw** | 4/255 | **250/255 (98.0%)** | 9/255 (3.5%) | 96/255 (37.6%) | 249 |

**Physical diagnosis:**
1. **`1/384` encounter dilution is proven to be the closure bottleneck:** supplying one matching cube at the gap jumped exact intact 16-ring closure from `3.5%` to **`99.6%` (`255/256`, mean `2.9` sweeps)** with **`98.0%` first detachment**.
2. **Zero-adhesion rings hover and re-contact under slow diffusion:** because a closed 16-ring diffuses slowly (`D ~ 1/L`), a pure random walk immediately after first detachment (`dz = 7`) almost always steps back to `dz = 6` (`reatt = 249/250`) or passes over a soup cube (`sust_100 = 3.5%`, climbing to `37.6%` detached at `+500` sweeps).

---

## Part 2 — Standalone `R2.4` Adversarial Bypass Results (`r24.zig`)

### 2.1 Algebra & All 510 Periodic Binary Words (`R2.4a`, `R2.4d`)
- **`R2.4a`:** All `96` allowed bond vectors (`4 <= d·d <= 9`) verified; **`125` endpoint-swap and 24-rotation checks across all 5 candidate laws → `0` symmetry errors**.
- **`R2.4d` (All `510` periodic binary words, `p = 1..8`, length-16 straight row):**
  - Free-roll max `|S_row| = 14` (period-4 `++--` rectifies completely via 180° half-turn rolls).
  - Roll-locked (`n_a · n_b >= 0`) max **`|S_row| = 2`** (exact telescoping bound `±2` across all 510 words!); bonded-pair max `|S2_row|/2 = 3`.

### 2.2 Candidate Laws Tested
- **Law 0 (`Additive`):** Astra's `ASTRA_G2B_PLAN.md` §2 baseline (`S = floor(sum P_s · E_s / 2)`).
- **Law 1 (`RollLockedPair`):** Roll-constrained backbone (`n_a · n_b >= 0`) + bonded polarized-pair coupling `(s, t)` both inside `H_ij`.
- **Law 2 (`MultipolarCoupled`):** Law 1 + 3D multipolar min-gate `S = 2 * min(S_axial, S_ortho)` requiring both reaction-axis (`u`) and orthogonal (`w`) alignment.
- **Law 3 (`CrossWeave`):** Induced polarization exists **only** on 3D transverse-bonded donor(`+n`)→acceptor(`-n`) crossed-backbone junctions `(s, t)` with both backbones bonded and orthogonal (`b_s × b_t != 0`):
  $$P_{\text{junc}}(s, t) = \frac{\sigma_{s^+} - \sigma_{s^-}}{2} \cdot \frac{\sigma_{t^+} - \sigma_{t^-}}{2} \cdot (b_s \times b_t) \in \{0, \pm\hat x, \pm\hat y, \pm\hat z\}$$
  *(100% SO(3)-equivariant, storage-order invariant via physical donor→acceptor polarity, and immune to half-turn roll rectification because `b_s × b_t` does not depend on `n`!)*
- **Law 4 (`CrossWeaveMultipolar`):** Law 3 + 3D multipolar min-gate `S = 2 * min(S_axial, S_ortho)`.

### 2.3 Full 5-Law Adversarial Bypass Matrix (`esc = true` on all fixtures)
| Adversarial Fixture | `sup` | `comps` | `maxC` | `rollV` | Law 0 `Additive` | Law 1 `RollPair` | Law 2 `Multipolar` | Law 3 `CrossWeave` | Law 4 `CW-Multi` |
|:---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Fixture A** (2 conn. period-4 `++--` sheets) | 20 | 2 | 10 | 8 | **+12 (`p=1`)** | 0 | 0 | **0** | **0** |
| **Fixture A'** (4 disconn. 5-block `++--` rows) | 20 | 4 | 5 | 8 | **+12 (`p=1`)** | 0 | 0 | **0** | **0** |
| **Fixture B** (12 disconn. `(-,+,+)` trimers) | 36 | 12 | 3 | 0 | **+12 (`p=1`)** | 0 | 0 | **0** | **0** |
| **Fixture C** (8 disconn. roll-locked 4-mers) | 32 | 8 | 4 | 0 | **+16 (`p=1`)** | **+8 (`2^-3`)** | 0 | **0** | **0** |
| **Fixture D** (8 disconn. multipolar 4-mers) | 32 | 8 | 4 | 0 | +8 (`2^-3`) | +4 (`2^-12`) | **+8 (`2^-3`)** | **0** | **0** |
| **Fixture E** (6 greedy axial 6-block crosses) | 36 | 6 | 6 | 0 | 0 | 0 | 0 | **+6 (`2^-9`)** | **0** |
| **Fixture E2** (5 greedy multipolar 6-blk crosses: 4 ax + 1 or) | 30 | 5 | 6 | 0 | -2 | -1 | -2 | +4 (`2^-12`) | **+2 (`2^-12`)** |
| **Fixture F1** (woven period-4 `++--` plaid) | 18 | 1 | 18 | 0 | -6 | -6 | -12 | **0** | **0** |
| **Fixture F2** (woven domain-wall `--++` plaid) | 18 | 1 | 18 | 0 | +6 (`2^-9`) | +6 (`2^-9`) | 0 | **0** | **0** |

### 2.4 Preliminary `R2.4g` `CrossWeave` Connected Witness & `C08` Polarity Swap
- Linking Fixture E's 6 crosses via `+12` legal bonds into a **single connected 3D scaffold (`comps = 1, sup = 36, esc = true`)** created a 7th active 3D junction and raised `Law 3` from `S = +6 (p = 2^-9)` to **`S = +7 (p = 2^-6, 64× over background)`**.
- A **conserved `sigma`-swap** (swapping flanking donor ends with `0` net polarity change) cleanly flipped **`S_A = +6 (p = 2^-9) → -6 (p = 2^-12)`**.
- **Open adversarial questions for Codex (`gpt-6.3-astra`):**
  1. Can an adversary break `Law 3 (CrossWeave)` or `Law 4 (CrossWeaveMultipolar)` via a 3D periodic crossed lattice/crystal, a better-ordered 3+3 disconnected 6-block cross packing (with `r^2 <= 9`), or a helical/coaxial weave?
  2. Can a **single connected** `16–28`-block 3D scaffold actually reach `S >= 6..8` (and full activation discount + `C08` two-target `>= 8x` reversal between backbone & transverse targets) under `Law 4 (CrossWeaveMultipolar)`—and if `CrossWeave` needs 6–8 3D junctions inside `r^2 <= 9`, is the steric packing window too cramped for realistic self-assembly & polynomial mobility (`C14a`)?
  3. On `G2-A` thermodynamics (`R2.2+`): since mobile baths trap the `+24` join pulse inside 4 modes (`7.23%` reversal at `r=8`), should we increase per-cube mode heat capacity (e.g. `M = 6–8` modes), reduce join pulse relative to reverse barrier (via a 2-step or slightly cooler `sink` + faster local heat transfer), or accept `~5–7%` post-join reversal as harmless once `1/384` dilution is removed?
