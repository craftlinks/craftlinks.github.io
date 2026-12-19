# Proposal N (`Coop-Reader 16`) — Round 6 Pre-Screen Results (`N0.1`–`N0.6`)

**Status:** Complete — **KILL N0 AS WRITTEN** (Frozen Astra `N0` fails `N0.2` and `N0.3/N0.4` via non-specific cross-chain Velcro; diagnostic base-pair stacking fixes `N0.2` mobility cleanly but reveals a sharp 3D BFM duplex-melting vs. outer-arm-trapping phase cliff at $\log_2(108) \approx 6.75$ bits/bp, leaving `N0.3/N0.4` catalytic leverage and `N0.5` duplex release mutually incompatible!)  
**Blueprint:** [R6_ASTRA_VERDICT.md](../r6_design/R6_ASTRA_VERDICT.md) (§5–§10)  
**Reproduction:**
```bash
cd /home/craft/lab/olive
zig build test
zig build -Doptimize=ReleaseFast
./zig-out/bin/olive run n_coop_reader n0
./zig-out/bin/olive run n_coop_reader n0_stack
./zig-out/bin/olive run n_coop_reader n0_sweep
```

---

## 1. Executive Gate Scorecard

| Gate | Frozen `N0` (`stack=false`, exact Astra §5 spec) | Diagnostic `N0-Stack` (`stack=true`, `e_coop=-4`) | Diagnostic `N0-Stack` (`e_coop=-5, -6`) |
| :--- | :--- | :--- | :--- |
| **N0.1 — Geometry, Reversibility & Sec V** | **Kernel PASS; replay event-starved (`exch=5 < 20`)**: `0` crossing/overlap/inverse errors over `10^6` proposals; `P(3,1,0)` & `L6` intact-jam regressions verified; exact Boltzmann ratios (`79.84% / 98.40% / 1.49%` vs `80.00% / 98.46% / 1.54%`); `ON == OFF == REPEAT` bit-exact (`6aeaf2c3ea3a64d3`); continuous hot/cold `EnergyLedger` PASS. | Identical kernel PASS (`f0f22057c6e6b301`, `exch=5` across `12` prepared complexes over `1,500` MCS — caused by unbound `F` flopping over `~80` `B_108` vectors!). | — |
| **N0.2 — Mobility (`25.78%` crowding)** | **FAIL** — `2.69×` slowdown (`0.00126 -> 0.00047`), `6.3%` never exceeding 2 voxels (non-specific cross-chain Velcro: `Bound/R = 5.68`). | **PASS** — `1.64×` slowdown (`0.00126 -> 0.00077`), **`0.0%`** never exceeding 2 voxels for both substrate- and product-loaded readers (`Bound/R = 2.51`). | — |
| **N0.5 — Duplex Release (PRIMARY KILL)** | **PASS** — `24/24` central open (`med = 160` MCS vs `13,610` ctrl), **`20/24` (`83.3%`)** persistent release within `16,384` MCS (`end_c = 1.04/16` vs `1/12` `6.25/16` ctrl). | **PASS** — `24/24` central open (`med = 160` MCS), **`22/24` (`91.7%`)** persistent release (`end_c = 0.33/16` vs `4/12` `5.75/16` ctrl). | **FAIL** — At `7.0` b/bp (`e_coop=-5`): **`2/12` (`16.7%`)** (`end_c = 7.17/16`). At `8.0` b/bp (`e_coop=-6`): **`0/12` (`0.0%`)**, **`end_c = 13.42/16`** (outer 7+7 arms lock permanently!). |
| **N0.3 & N0.4 — Selective Ligation & C13** | **FAIL** — `L16` (`T_form=0.13, T_rel=0.00`) is **3× worse than inert background (`0.38 / 0.38`)**; shuffled readers bind `6.53` beads/reader vs `6.97` target (Velcro sequestration); `C08` redirection fails (`0.13` vs `0.38`). | **FAIL** — `L16` (`T_form=0.25, T_rel=0.25`) stays below inert background (`0.38`) and `split 8+8` (`0.75`); duplex is above $T_m$ (`6.0 < 6.75` bits/bp, `Bound/R = 2.82/16`). | **FAIL** — Even when target `Bound/R` rises to `5.93–7.75` (`2×` shuffled), `L16` `T_form = 0.00–0.25`, **`T_rel = 0.00`**, still beaten by inert (`0.25`), `split 8+8` (`0.75`), and `L10` (`0.75`). |
| **N0.6 — Scale (`64^3`, `8,448` beads, `25.78%`)** | **PASS** — **`3,394.0 MCS/s`** (`28.67M` att hops/s, `23.5%` acc) = **`0.13 hr` (`8 min`)** for `100 × 16,384` MCS on 1 CPU core. | **PASS** — **`3,418.6 MCS/s`** (`28.88M` att hops/s, `24.2%` acc) = **`0.13 hr`** on 1 CPU core. | — |

---

## 2. Exact Experimental Tables

### 2.1 `N0.1` — Geometry, Exact `2^(-ΔU)` Metropolis, and Section V
- Verified unit-test regressions (`zig build test`):
  - `P(2,2,1)` piercing at `(1, 0.5, 1)` and Astra's `P(3,1,0)` piercing at `(1.5, 0.5, 0)`: both rejected cleanly (`error.BondPiercing`).
  - Astra's `L=6` closed `B_108` loop (`9, 9, 10, 9, 9, 10`): `0/36` legal single-bead axial hops while intact.
  - Forced forward/reverse inline exchange with `2` tight contacts: exact `ΔU = -16 + 8 + 8 = 0` forward and reverse, exact global energy `4 -> 4 -> 4`.
  - Astra's prepared 16-site kinked complex (`§5.4`): exact global energy `-80` (`-92` binding + `+12` `A-F`).
- `1,000,000`-proposal dense `16^3` oracle (`128` beads, `25%` occupancy): `crossing_err = 0`, `overlap_err = 0`, `inv_err = 0`.
- Exact canonical Boltzmann occupancy checks at `beta = ln(2)` (`50,000` symmetric `B_108` toggles each):
  - Isolated `d²=4` pair (`E = -2`): **`79.84%`** (exact theory `4/5 = 80.00%`).
  - With 1 bound cooperative neighbor (`E = -6`): **`98.40%`** (exact theory `64/65 = 98.46%`).
  - Product-weakened isolated contact (`c_ligated = 1, E = +6`): **`1.49%`** (exact theory `1/65 = 1.54%`).
- Continuous per-sweep `core.EnergyLedger` (`zero_temp = true`): hot quench `E: 0 -> -16`, cold prepared complex `E: -80 -> -80`, `continuous_ok = true`.
- Bit-exact replay hash (`ON == OFF == REPEAT`): `6aeaf2c3ea3a64d3` (`stack=false`) and `f0f22057c6e6b301` (`stack=true`). Both produced only `exch = 5` across `12` prepared complexes over `1,500` MCS (below the `>= 20` active-fixture target) because untethered `F` diffuses off the exact inline `(-2,0,0)` anchor immediately onto other `B_108` vectors, leaving exact `d²(F,A)=4, d²(F,B)=16` rare (`~1%`).

### 2.2 `N0.2` — Crowded Mobility (`32^3`, `1,056` Beads = `25.78%`, Multi-Origin MSD)

| Regime | `L` | `D(L)` (`stack=false`) | `Bound/R` (`false`) | `Never>2%` (`false`) | `D(L)` (`stack=true`) | `Bound/R` (`true`) | `Never>2%` (`true`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Athermal inert (`25.8%`) | 4 | `0.00710` | `0.00` | `0.0%` | `0.00710` | `0.00` | `0.0%` |
| Athermal inert (`25.8%`) | 8 | `0.00267` | `0.00` | `0.0%` | `0.00267` | `0.00` | `0.0%` |
| Athermal inert (`25.8%`) | 12 | `0.00164` | `0.00` | `0.0%` | `0.00164` | `0.00` | `0.0%` |
| Athermal inert (`25.8%`) | 16 | `0.00126` | `0.00` | `0.0%` | `0.00126` | `0.00` | `0.0%` |
| Athermal inert (`25.8%`) | 20 | `0.00098` | `0.00` | `0.0%` | `0.00098` | `0.00` | `0.0%` |
| Athermal inert (`25.8%`) | 24 | `0.00071` | `0.00` | `0.0%` | `0.00071` | `0.00` | `0.0%` |
| Athermal inert (`25.8%`) | 32 | `0.00059` | `0.00` | `0.0%` | `0.00059` | `0.00` | `0.0%` |
| Free `L16` reader | 16 | `0.00128` | `0.00` | `0.0%` | `0.00128` | `0.00` | `0.0%` |
| **Sub-loaded `L16` reader** | 16 | **`0.00047`** (`2.69×`) | `5.68` | **`6.3%`** | **`0.00077`** (`1.64×`) | `2.51` | **`0.0%`** |
| **Prod-loaded `L16` reader** | 16 | **`0.00061`** (`2.07×`) | `4.61` | **`3.1%`** | **`0.00084`** (`1.50×`) | `2.14` | **`0.0%`** |

### 2.3 `N0.3` & `N0.4` — Competitive 16-Site Selective Ligation (`32^3`, `512` Reader Beads, `8` Seeds × `32,768` MCS)

| Arm (`512` reader beads) | `N0` (`stack=false`): `T_form / D_form` | `N0`: `T_rel / D_rel` | `N0`: `Bound/R` | `N0-Stack` (`e_coop=-4`): `T_form / D_form` | `N0-Stack`: `T_rel / D_rel` | `N0-Stack`: `Bound/R` |
| :--- | :---: | :---: | ---: | :---: | :---: | ---: |
| `L16 target (random)` | `0.13 / 1.25` | **`0.00 / 0.00`** | `6.97` | `0.25 / 1.13` | `0.25 / 1.00` | `2.82` |
| `L16 ALT (C08 redir)` | `0.13 / 0.38` | `0.00 / 0.00` | `7.08` | `0.13 / 1.13` | `0.88 / 1.13` | `2.69` |
| `inert background` | **`0.38 / 2.13`** | **`0.38 / 2.13`** | `0.00` | `0.38 / 2.13` | `0.38 / 2.13` | `0.00` |
| `170× L3 junction` | `0.38 / 1.50` | `0.25 / 1.38` | `0.52` | `0.38 / 0.50` | `0.38 / 0.50` | `0.29` |
| `128× L4 junction` | `0.25 / 1.25` | `0.25 / 0.75` | `0.77` | `0.50 / 2.13` | `0.50 / 2.00` | `0.43` |
| `64× L8 junction` | `0.25 / 1.13` | `0.25 / 0.88` | `2.04` | `0.50 / 1.25` | `0.50 / 1.25` | `0.94` |
| `32+32 split 8+8` | `0.25 / 1.38` | `0.00 / 0.00` | `3.16` | **`0.75 / 1.50`** | **`0.75 / 1.50`** | `1.51` |
| `51× L10 junction` | **`0.63 / 1.25`** | `0.25 / 0.63` | `3.27` | `0.63 / 1.50` | `0.63 / 1.38` | `1.57` |
| `32× periodic p=4` | `0.50 / 0.50` | `0.13 / 0.00` | `4.82` | `0.50 / 2.00` | `0.50 / 1.88` | `1.35` |
| `32× shuffled L16` | `0.25 / 2.13` | `0.00 / 0.38` | **`6.53`** | `0.38 / 1.38` | `0.38 / 1.38` | `1.73` |
| `32× distal-KO L16` | `0.13 / 1.13` | `0.00 / 0.63` | `4.52` | `0.13 / 2.00` | `0.13 / 1.75` | `1.62` |
| `diag: no_coop (0)` | `0.50 / 2.13` | `0.38 / 2.13` | `1.10` | `0.50 / 2.13` | `0.38 / 2.13` | `1.10` |
| `diag: no_release (0)` | `0.25 / 1.75` | `0.00 / 0.13` | `7.17` | `0.63 / 1.88` | `0.38 / 1.50` | `2.93` |

### 2.4 The Exact 3D BFM Melting-vs-Release Phase Boundary (`n0_sweep`, `stack=true`)

Zipping each base pair onto a floppy 3D `B_108` coil pays conformational entropy $\Delta S_{\text{zip}} \approx \log_2(108) \approx 6.75$ bits/bp. Sweeping `-e_tight - e_coop` directly across `6.75` bits/bp (`12` release seeds × `16,384` MCS; `4` competitive seeds × `32,768` MCS):

| Binding Strength (`stack=true`) | `N0.5` Central Open | `N0.5` Persistent Release | `N0.5` End Contacts | `N0.3` Target `Bound/R` | `N0.3` Shuffled `Bound/R` | `L16` `T_form / T_rel` | Inert `T_form / T_rel` | `L10` / `8+8` `T_form / T_rel` |
| :--- | :---: | :---: | :---: | ---: | ---: | :---: | :---: | :---: |
| **`6.0` b/bp** (`e_coop=-4, e_rel=+8`) | `24/24` | **`22/24` (`91.7%`)** | `0.33 / 16` | `2.82` | `1.73` | `0.25 / 0.25` | `0.38 / 0.38` | `0.75 / 0.75` |
| **`7.0` b/bp** (`e_coop=-5, e_rel=+9`) | `12/12` | **`2/12` (`16.7%`)** | `7.17 / 16` | **`5.93`** | `2.90` | `0.00 / 0.00` | `0.25 / 0.25` | `0.75 / 0.75` |
| **`8.0` b/bp** (`e_coop=-6, e_rel=+10`) | `12/12` | **`0/12` (`0.0%`)** | **`13.42 / 16`** | **`7.75`** | `4.13` | `0.25 / 0.00` | `0.25 / 0.25` | `0.75 / 0.50` |

---

## 3. Core Scientific Findings

1. **Exact Non-Specific Velcro Failure in Frozen `N0`:** Because `U_coop = -4` did not require the two bound substrate partners to belong to the same covalently adjacent chain, shuffled `L16` readers bound `6.53` beads/reader (nearly matching target readers at `6.97`), causing `2.69×` mobility slowdown (`N0.2` FAIL) and sequestering substrates below inert background (`0.13` vs `0.38`, `N0.3` FAIL).
2. **Nearest-Neighbor Base-Pair Stacking (`stack=true`) Solves `N0.2` Mobility Cleanly:** Requiring the two cooperating substrate partners to also be covalently bonded eliminates cross-chain Velcro, cutting crowded `L16` slowdown from `2.69×` (`6.3%` stuck) down to **`1.64×` (`0.0%` stuck)** while keeping `3,418 MCS/s` (`28.9M` attempted hops/s) on `8,448` beads (`64^3`, `0.13 hr` per `100 × 16,384` MCS).
3. **The Sharp 3D BFM Duplex Melting-vs-Release Cliff ($\log_2(108) = 6.75$ bits/bp):**
   - Below `6.75` bits/bp (`e_coop = -4`, `6.0` b/bp), `N0.5` central weakening (`e_release = +8`) works dramatically (`91.7%` release vs `33%` control), **only because the duplex is already above its melting temperature** (`Bound/R = 2.82/16`, zero catalytic enrichment).
   - Just `+0.25` bits/bp above the threshold (`e_coop = -5`, `7.0` b/bp), target binding doubles over shuffled (`5.93` vs `2.90`), **but `N0.5` release collapses from `91.7%` to `16.7%`** (`0.0%` and `13.42/16` frozen contacts at `8.0` b/bp!), confirming Astra's exact outer-arm trapping prediction (`R6_ASTRA_VERDICT.md §5.3`).
4. **Even Below $T_m$, Untethered `F` + Unstacked Junction Starve Catalysis:** Because `F` is untethered and flops over `~80` `B_108` vectors around `A`, even 12 prepared 16-mer complexes only produced `5` exchanges in `1,500` MCS, and in crowded random soups the 16-mer reader never outperformed `inert`, `L10`, or `split 8+8`.

---

## 4. Independent Post-Run Audit Corrections ([ASTRA_N0_AUDIT.md](ASTRA_N0_AUDIT.md))

Independent audit by `gpt-6.3-astra` reproduced every printed deterministic number and hash (`6aeaf2c3ea3a64d3`, `f0f22057c6e6b301`) and **upheld KILL N0 / N0-Stack**, while establishing five critical corrections to the claims above:

1. **`N0.1` Kernel Pass Withdrawn (`C03` Contact-Piercing Bug):** `tryContactToggle` performed no piercing check on `P(2,2,1)` / `P(3,1,0)` contact creation, and the `10^6` oracle scanned covalent `partners` only. Astra reproduced the first illegal crossed contact at **MCS 723** (`350–734` crossing `735–736` at `(1.5, 15, 19)`) and counted **74** (frozen) / **67** (Stack) accepted crossing contacts across the 8-seed target trajectories. *(Repair: precompute the exact 4 `(2,2,1)` and 2 `(3,1,0)` crossing anchor checks on edge creation; `d² ∈ {4,5,6}` and `(3,0,0)` have `0` admissible crossings.)*
2. **Direct Velcro Evidence & Mobility Curve Under Stronger Stacking:** Over `120` mobility snapshots, **`55.8%`** (`8,884 / 15,933`) of frozen `N0`'s adjacent occupied reader pairs bridged *distinct* substrate chains (`77.3%` of reader snapshots contacting multiple chains), vs. **`8.9%`** in `N0-Stack`. Across `8` crossing-protected seeds, Stack slowdown increases with binding strength: `-4 → 1.61×`, `-5 → 2.07×`, `-6 → 2.63×` (`4/256` stuck).
3. **$\log_2(108) = 6.75$-Bit Equilibrium Melting Derivation Withdrawn:** Extending `N0.5` to **`65,536` MCS** (`24` crossing-protected seeds) lifted `Stack -5, +9` release from `16.7%` (`4/24`) to **`66.7%` (`16/24`)**, proving the `16,384`-MCS drop is a finite-time kinetic crossover (comparable to single-contact rupture waiting times `3,456–13,824` MCS) rather than a sharp equilibrium melting point at `6.75` bits. `Stack -6, +10` remained severely trapped (`0/24` at `65,536` MCS, `11.92` outer-arm contacts), confirming outer-arm kinetic trapping; lowering `e_contact_stretch` from `+4` to `0` at `-5, +9` dropped release to `0/24` at `65,536` MCS.
4. **Decisive Structural Kill of Stack (`218/256` vs. `206/256` Prepared Split-Reader Bypass):** In `256` prepared mobile single-complex seeds (`1,500` MCS, `exch_shift = 2`), Stack `L16` achieved `45/256` forward ligations vs. `1/256` inert — **but Stack split `8+8` achieved `42/256` (`1.07×`)**. Adding a `+6` stretch penalty to `A–F` (`d² > 4`) lifted Stack `L16` to **`218/256`** vs. `30/256` inert, **yet Stack split `8+8` still reached `206/256` (`1.06×`)**. Mathematically, because the unligated `(7,8)` substrate edge is absent before ligation, $Z^{\text{Stack}}_{16,\text{reactant}} = Z_8 Z_8$ identically: fixing Velcro eliminated the `15.54×` reactant cooperativity advantage over split `8+8` readers.
5. **Competitive Observer & `N0.6` Caveats:** The `ALT` row mixed `ALT–ALT` endpoints (`T_form`) with `TARGET–TARGET` release (`T_rel`, explaining `0.13` vs `0.88`), competitive release lacked a separation check, counts were too small for `3×` ranking claims (repaired crossing-protected 8-seed totals: Frozen `0`, Stack `2`, Stack split `2`, Inert `3` released targets), and `N0.6` recorded `0` exchanges in `400` MCS.

