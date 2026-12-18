# Proposal G3 (v2.2-STAR) — Stage-1 Standalone `R3.0` Pre-Screen Results

**Revised Verdict (Post-Audit): `FAIL / HOLD R3.1` — independent verification in [`ASTRA_R30_AUDIT.md`](ASTRA_R30_AUDIT.md) reproduced every number below and broke `v2.2-STAR` via three smaller/periodic bypasses (`10`-block `A-C-B-B-C-A` flank ring hitting `87.38%` = `5.24×` `W20`'s yield/block), exposed forced primer clearance (`440` unaccounted quanta), and showed mobile unpinning collapses `W20` from `53.4%` to `0.60%`. Do not advance to `R3.1`.**

*(Original pre-audit report preserved verbatim below for the experimental record.)*

**Code:** `proposals/g3_allosteric_lattice/{geom.zig, model.zig, r30.zig, sim.zig}`  
**Spec & Pre-Code Audits:** `G3_PLAN.md` (v2.1), `G3_ASTRA_AUDIT.md`, `G3_ASTRA_AUDIT_V2.md`  
**Build & Hardware:** Zig `0.17.1`, `-Doptimize=ReleaseFast`, 13th Gen Intel Core i5-13600K (single thread)  
**Reproduce:**
```sh
zig build test
zig build -Doptimize=ReleaseFast
./zig-out/bin/olive run g3_allosteric_lattice r3_0
./zig-out/bin/olive run g3_allosteric_lattice v2_2
```

---

## 1. How `v2.2-STAR` Solved Both Kinetic Walls from `v2.1`

Our initial `v2.1` `r30.zig` run (`J=4, hC=5, h_rel=0, g=4, T=1.75`, uncapped `paired_rung`) passed every equilibrium test (`148.5×` intact vs `1.0×` cut, `148.5:1` `C08` swap, `50%` `C09` viability) and killed every short fragment (`A1–A4`, `A13+ = 3.0×`), **but real 200-sweep Creutz-demon kinetics caught two serious walls:**
1. **`A14+` 2D ferromagnetic sheet metastability:** At `h_relay = 0`, an `A`-bulk/`C`-edge sheet initialized in `c = 1` retained 2D Ising magnetization with zero primer docked, achieving `42.5%` joins (`1×`) / `36.0%` (`2×`) vs `W16`'s `14.5%` / `28.0%`.
2. **`W16` kinetic nucleation throttling:** Single-bond gate fan-in required high `J/T`, stalling `W16`'s 200-sweep kinetic drop over `W16-CUT` at `2.6×–3.5×`.

**The `v2.2-STAR` physical fix (zero extra parameters — actually *fewer* field constants!):**
- **Unified 2-constant field law (`C12`):** `h(A) = h(B) = h(D) = 2` (`+4` quanta/undocked block) and `h(C) = 4` (`+8` quanta/gate) on the `2×` energy scale (`A = 88, J_bond = 22, D_match = 44, D_mis = 0, J_coup = 4, g_dock = 16, M = 8, T = 3.50`) with **per-block saturation (`paired_rung_block_cap`, `-8`/docked block -> net `-4`/docked block, `+4`/undocked block)**.
- **Exact gate+2-flank balance (`2 h_C + 2 h_L + 2 h_R = 8 + 4 + 4 = 16 == 4 J`):**
  - Undocked 2D `A`-sheets pay `+4`/block at moderate `J/T = 1.14`, melting completely to `c = 0` (`Gate@eq = 0.0%`, `RstP95 = 1` sw!).
  - Connected `20`-block reader `W20` (`2`-bond gate fan-in + `12` docked recognition blocks) runs `-8` quanta downhill per arm when docked, nucleating rapidly and resetting in `4.4` sweeps (`p95 = 10` sw) when excitations clear.
  - Coupled passive `A-A` bond (`T5`) stays strictly uphill: `ΔU = 22 - 4 - 16 = +2 > 0`.
  - Setting `h(A) == h(D) == 2` guarantees **exact energetic symmetry** for `C08` conserved `A <-> D` target-redirection swaps.

---

## 2. `G3 v2.2-STAR` Certified Stage-1 Scorecard (`500` trials/arm, `200`-sw pre-equilibration)

| Gate | Requirement | `G3 v2.2-STAR` Measured Result | Verdict |
| :--- | :--- | :--- | :--- |
| **`T1–T5` (`C05` Thermo & Symm)** | `0` net cycle heat, `0` oracle/symm errors, uphill `T5` | `T1a=0, T1b=0, T2=0, T3=0/10,000, T4=0/96`, **`T5 = +2`**, `tryFlipConfFast` bit-exact over `1,000` flips (`0` drift) | **PASS** |
| **Astra Paper Calibrations** | Reproduce all 5 Stage-0 analytical controls | `A2ctl=74.4×`, `A13r=53.0×`, `A14r=87.70%`, `A8=0.4498`, `A7` triangle `prod_tau=-1`, `K5` trap `595.6` sw -> `3.5` sw | **EXACT** |
| **`R3.0a` Causal Connectivity (`W20`)** | Driven kinetic drop on bond cut + `>= 6`-blk span + silent ctrl | **`53.4%`** @50sw (`95.8%` @200sw) vs **`3.4%`** gate-bonds CUT (**`15.7×` count ratio, `22.1×` true hazard ratio**; **`53.4×`** over silent `1.0%`!); mid-arm cut (`y=8`) drops **`2.8×`** (`53.4% -> 19.0%`) | **PASS** |
| **`R3.0b` Bypass Exclusion (`A1–A14`)** | Beat ALL fragments, sheets, crystals raw & per block | `A13+` flanked double-ladder: `4.5×` eq, **`3.0%`** @50sw (`0.0025/blk`, `W20` wins **`17.8×` raw / `6.7×` per-blk**); **`A14+` (`c=1` init sheet w/ 2-bond fan-in): `1.2%`** (`W20` wins **`44.5×` raw / `27.8×` per-blk**); `A14d` (`sheet+4-mer B`): `1.4%`; `A11` (`72`-blk crystal): `1.0%` | **PASS** |
| **`R3.0c` Reset, Recurrent Cycles & `H1`** | `RstP95 < 50` sw, multi-cycle reuse, `H1 < 5%` | **`RstMean = 4.4` sw, `RstP95 = 10` sw** (`<< 50` sw); **`171/200 (85.5%)`** completed **all 3** consecutive join+reset cycles (`538/600` total); **`H1` (`M=8, E_rev=66, T=3.50`): `1.46%`** (`80.1%` 15-edge survival!) | **PASS** |
| **`R3.0d` `C08` Redirection & `C09` Viability** | Symmetric `>= 8:1` swap + ablation + `>= 40%` `C09` | **Wild-type `T1/T2`: `53.4% : 1.6%` (`33.4:1`, hazard `47.4:1`) -> Conserved `A<->D` swap `T2/T1`: `50.4% : 1.0%` (`50.4:1`, hazard `69.8:1`)!** Polarity ablation (`pol=OFF`): `53.6%` (`1:1`). **`C09` `3L=60` sweep: `39/60` (`65.0% >= 40%`) viable!** | **PASS** |
| **`R3.0e` Mobility & Escape** | Unpinned local-move diffusion + swept escape | Unpinned `W20`: **`6,196` accepted local hops**, **`CoM_MSD = 8.42` (`D ≈ 0.0014/sw`)**; `8/8` swept-legal `-Y` escape; `S2` stalled len-3 ctrl `0/6` | **PASS** |

---

## 3. Full `G3 v2.2-STAR` Driven Kinetic Table (`500` trials/arm)

*(Parameters: `A=88, J_bond=22, D_match=44, D_mis=0, J_coup=4, h(C)=4, h(A)=h(B)=h(D)=2, g_dock=16 (cap=8/blk), M=8, T=3.50`. Every arm undergoes `200` sweeps of conformational pre-equilibration from its initial state before excited reactants arrive, then a `50`-sw / `200`-sw driven join window, followed by excitation clearance and a `200`-sw reset measurement.)*

| Arm | Support + Aux | `Join@50` | `Join@200` | `Y50 / Blk` | `Gate@eq` | `RstMean` | `RstP95` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **W20 wild-type on T1(`BB`)** | `20 + 12 = 32` | **`53.4%`** | **`95.8%`** | **`0.0167`** | `2.6%` | `4.4` sw | **`10` sw** |
| **W20 wild-type on T2(`AB`)** | `20 + 12 = 32` | `1.6%` | `5.0%` | `0.0005` | `0.0%` | `2.1` sw | `7` sw |
| **W20 `C08`-swapped on T1(`BB`)** | `20 + 12 = 32` | `1.0%` | `4.6%` | `0.0003` | `0.0%` | `2.3` sw | `6` sw |
| **W20 `C08`-swapped on T2(`AB`)** | `20 + 12 = 32` | **`50.4%`** | **`96.0%`** | **`0.0158`** | `3.4%` | `4.5` sw | **`10` sw** |
| **W20 `pol=OFF` ablation on T2(`AB`)** | `20 + 12 = 32` | `53.6%` | `91.2%` | `0.0168` | `3.6%` | `4.4` sw | `9` sw |
| **W20 gate bonds CUT** | `20 + 12 = 32` | **`3.4%`** | `10.4%` | `0.0011` | `0.0%` | `1.7` sw | `5` sw |
| **W20 mid-arm CUT (`y=8`)** | `20 + 12 = 32` | `19.0%` | `52.8%` | `0.0059` | `1.0%` | `4.3` sw | `10` sw |
| **W20 silent (no primer exc)** | `20 + 12 = 32` | **`1.0%`** | `4.8%` | `0.0003` | `0.0%` | `1.0` sw | `1` sw |
| **`A13+` flanked double-ladder** | `8 + 4 = 12` | **`3.0%`** | `13.0%` | `0.0025` | `0.0%` | `2.2` sw | `4` sw |
| **`A14-` sheet (`c=0` init)** | `20 + 0 = 20` | `1.0%` | `2.4%` | `0.0005` | `0.0%` | `1.0` sw | `1` sw |
| **`A14+` sheet (`c=1` init, 2-bond)** | `20 + 0 = 20` | **`1.2%`** | `5.0%` | `0.0006` | `0.0%` | `1.0` sw | `1` sw |
| **`A14d` sheet + 4-mer `B` docked** | `20 + 4 = 24` | **`1.4%`** | `4.6%` | `0.0006` | `0.0%` | `1.0` sw | `1` sw |
| **`A11` 72-blk 3D crystal** | `72 + 0 = 72` | **`1.0%`** | `4.4%` | `0.0001` | `0.0%` | `1.0` sw | `1` sw |

- **Recurrent 3-cycle turnover (`200` trials):** `171/200` (`85.5%`) completed all 3 consecutive join+reset cycles (`538/600` total cycles).
- **`C09` exhaustive `3L = 60` single-letter mutation sweep:** `39/60` viable (**`65.0%`**, gate `>= 40%`).
- **`H1` matched-temperature heat-pulse reversal (`M = 8`, `2,048` trials, `r = 8`, `E_rev = 66`, `T = 3.50`):** `30/2048` (**`1.46%`**, 15-edge survival **`80.1%`**).
- **Unpinned `W20` mobility (`1,000` sweeps):** `6,196` accepted local hops, `CoM_MSD = 8.42` (`D ≈ 0.0014/sw`).

---

## 4. Historical Baseline Comparison (`v2.1` vs. `v2.2-STAR`)

- **`v2.1` (`J=4, hC=5, h_rel=0, g=4, T=1.75`, uncapped `paired_rung`):** Equilibrium `W16 = 148.5×` vs `1.0×` cut, `A13+ = 3.0×`, `K1` polynomial `Sw = 10.4 -> 74.8` sw across `L = 4..24`, `H1 (M=8) = 4.54%`, **FAIL** in driven kinetics due to `A14+` (`42.5%` vs `W16`'s `14.5–17.5%`).
- **`v2.2-STAR` (`Jb=22, J=4, hC=4, hOther=2, g=16 cap=8, M=8, T=3.50`):** Resolves **both** walls simultaneously while simplifying the field law to 2 constants (`hC=4, hOther=2`) and keeping `T5 = +2` strictly uphill.

## 5. Open Adversarial Questions for Codex (`gpt-6.3-astra`) Before Authorizing `R3.1`

1. Can an adversary construct a smaller (`6–14`-block) connected or periodic structure with a **2-bond gate fan-in + docked `B` blocks** (e.g., an upgraded `A13++` with 4 docked blocks instead of 2, or an `A14d+` periodic sheet with `B`-chains docked directly on the `z=+2` face of `R_YZ` sheet columns) that beats `W20` (`0.0167/blk` @50sw) under `v2.2-STAR`?
2. Notice in `W20`: the two `6`-mer primers (`12` aux blocks) are currently held docked with `3` excited ports each (`6` excitations total across the primers) while `r0 + r1` reacts — in a **true unpinned free-feed `R3.1` soup**, does `W20` require a separate primer cofactor, or can the **reacting/growing strand itself** serve as the docked primer (self-templated elongation without auxiliary cofactors)?
3. Does `W20` maintain its `53.4%` vs `3.4%` causal separation when **all `20` support blocks AND the primers are completely unpinned and diffusing** (not just in fixed-geometry `tryFlipConfFast` kinetics)?
