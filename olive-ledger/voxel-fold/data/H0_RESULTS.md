# Proposal H (`Voxel-Fold`) — Headless 3D BFM Pre-Screen Results (`H0.1`–`H0.5`)

**Status:** Complete — **KILL H (Foundation Gates `H0.2` and `H0.3` Failed; `H0.4` Bypass Confirmed)**  
**Engine:** Bitpacked 3D Carmesin–Kremer Bond-Fluctuation Model (`B_108`, `2×2×2` coarse anchor grid, 64-bit exact integer piercing/crossing oracle) in Zig `0.17.1`  
**Reproduction:**
```bash
cd /home/craft/lab/olive
zig build test
zig build -Doptimize=ReleaseFast
./zig-out/bin/olive run h_voxel_fold h0
```

---

## 1. Executive Gate Scorecard (Frozen Astra §6 Criteria)

| Gate | Requirement (Frozen in `ASTRA_R30_AUTO_AUDIT.md §6`) | Measured Outcome | Verdict |
| :--- | :--- | :--- | :---: |
| **H0.1 — Geometry (`C03`, `P3`)** | Exact `B_108` table; `0` crossing, piercing, or inverse-legality discrepancies over `10^6` adversarial + randomized proposals. | `108` exact vectors (`P(2,2,0)` excluded); `P3` `(2,0,0)-(0,1,2)` pierces `(0,0,0)-(2,1,2)` at `(1, 0.5, 1)` when unguarded and is blocked when guarded; `1,000,000` proposals (`275,537` legal hops verified against brute-force 64-bit `triIntersectsSeg3D` + cube overlap + inverse legality): **`0` discrepancies**. | **PASS** |
| **H0.2 — Mobility (`C14a`)** | Measure `D(L)` and relaxation for `L ∈ {4,8,12,16,20,32}`, folded & crowded controls; no exponential arrest and `< 5%` immobilized `L=20` chains. | Dilute coils show clean Rouse scaling (`D(L) ~ L^-1.185`, `tau_R(20) = 3,895` MCS, `0–4.2%` immob) and gentle folds (`e=-2`, `0%`) / athermal 24% crowding (`2.0%`) pass. **Fails under sticky folding & crowding:** `folded-L20 (e=-3)` hits **`8.3%`** immob, `deep-fold (e=-4)` hits **`20.8%`**, and `crowd-24% + fold(e=-3)` cuts `D` by `5.2×` (`0.00140 -> 0.00027`) with **`24.0%`** immobilized. | **FAIL** |
| **H0.3 — Compartments (`C06`, `P1`)** | Compare `H-P` vs `H-P-P-P` (plus bilayer lipids); spontaneous hollow enclosure formation; monomer transit before structural decay; `>= 90%` `L=15–20` cargo retention over `10` median monomer-transit times; measure dimer leak & parasite entry. | **Spontaneous self-assembly (`Part A`): `0` hollow cavities** across all 5 architectures (`H-P`, `H-P-P-P`, `H-H-P`, `H-H-P-P`, `P-H-H-P`; all form solid micelles/blobs). **Pre-assembled unpinned vesicle (`Part B`):** `strong (e_hh=-5,+3,k=2)` stays visually hollow for `20,000` MCS (`R=12.6, core=0`), holds `3/3 (100%)` `L=18` cargo, `0%` dimer leak, `0%` parasite entry, and passes `12/12` internal monomers (`med=6,400` MCS) through transient 1-bead pores—**but** `0/16` external monomers enter, `10 * med_tmon = 64,000 > 20,000` MCS, and `Part C` shows colliding vesicles **coalesce (`bead_cav 2 -> 0`)**. | **FAIL** |
| **H0.4 — Constructive Bypass (`C13`, `P2`)** | Equal-material (`60` cat beads) + equal-drive (`A-F + B <-> A-B + F`) comparison of 3-bead hinges, unfolded `L20`, periodic `(CD)_10`, and folded hetero `L20`. | Identical zero-confound Hamiltonian (`e_ab=0, e_cd=-3, e_cat_sub=-1, p_base=2^-15`, `0.0/60` zero-fuel, `0.3/60` background). **Mode A (H literal bent hinge):** `20× hinges (5.0)` tie `hetero L20 (5.0)`, while `unfolded (5.7)` and `periodic (7.0)` beat hetero (**`P2` confirmed**). **Mode B (`>=4`-contact 3D cleft):** `hetero L20 (2.3)` finishes **last** behind `hinges (2.7)`, `unfolded (3.3)`, and `periodic (4.7)`. | **FAIL** |
| **H0.5 — Scale & Sec V (`C14a`, `P4`)** | Benchmark `64^3` (`200` `L20` composites) & `128^3` (`30` vesicles + cargo/feed); verify Section V controls. | **`3,022.7 MCS/s` (`12.1M` hops/s)** on `64^3` (`4,000` beads -> **`3.58 hr`** for `10^3` gens on 1 CPU core); **`398.7 MCS/s` (`9.6M` hops/s)** on `128^3` (`24,000` beads -> **`27.14 hr`** on 1 core). All Section V checks (`ON == OFF == REPEAT`, monotonic unpowered decay, `0%` recrossing) pass. | **PASS** |

**Decision under Astra §6 Rule:** **STOP Proposal H.** Do not advance to heredity-coupled membrane growth and fission. Retain the verified 3D BFM engine (`bfm.zig`, `world.zig`) as a fast, reusable 3D non-crossing polymer substrate (`10–12M` hops/s on 1 core) for future Round 6 designs.

---

## 2. Detailed Measurements

### 2.1 `H0.1` — Exact 108-Vector Geometry & `P3` Piercing Guard
- Exact table size: **`108`** valid BFM vectors (`l^2 ∈ {4, 5, 6, 9, 10}`, `P(2,2,0)` excluded).
- **`P3` Ligation Piercing (`(0,0,0)–(2,1,2)` vs `(2,0,0)–(0,1,2)`):**
  - Exact rational intersection verified at **`(1, 0.5, 1)`** (confirming Astra's coordinate correction over `BRIEF.md`'s `(1.5, 1.0, 1.5)`).
  - Unguarded `addBond` (`check_ligation_piercing = false`): **pierces silently (`true`)**.
  - Guarded `addBond` (`check_ligation_piercing = true`): **blocked (`error.BondPiercing`, `ligation_piercing_blocked = 1`)**.
- **`1,000,000`-Proposal Stress Oracle (`16^3`, `N = 128` beads = `16 × L8`, volume fraction `25%`):**
  - Phase A (`500,000` athermal dense melt proposals, `beta = 0.0`) + Phase B (`500,000` sticky folded proposals, `beta = 0.5, e_ab = e_cd = -3, kappa = 1`).
  - `275,537` geometrically legal hops checked against brute-force 64-bit swept-triangle intersection (`triIntersectsSeg3D`), brute-force `2×2×2` overlap, immediate inverse-direction hop legality, and periodic full-system `verifyInvariants()`.
  - Discrepancies: `crossing_err = 0`, `overlap_err = 0`, `inv_dir_err = 0`, `inv_fail = 0`.

### 2.2 `H0.2` — 3D Polymer Mobility (`C14a`)
Measured over `8,000` MCS following `1,500–2,000` MCS equilibration (exact continuous unwrapped coordinates verified by unit test):

| Regime | `L` | `M` chains | Box | `D(L)` (`vox^2/MCS`) | `MSD(8k)` | `Rg^2` | `tau_R` (MCS) | Accept % | Immob % (`ΔR < 2`) |
| :--- | ---: | ---: | :---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Dilute coil (`e=0`) | 4 | 24 | `64^3` | `0.01324` | `635.6` | `5.2` | `97.6` | `38.9%` | `0.0%` |
| Dilute coil (`e=0`) | 8 | 24 | `64^3` | `0.00515` | `247.3` | `12.8` | `389.0` | `32.0%` | `0.0%` |
| Dilute coil (`e=0`) | 12 | 24 | `64^3` | `0.00385` | `185.0` | `21.8` | `1,205.8` | `29.9%` | `0.0%` |
| Dilute coil (`e=0`) | 16 | 24 | `64^3` | `0.00241` | `115.7` | `31.3` | `2,555.5` | `28.7%` | `0.0%` |
| Dilute coil (`e=0`) | 20 | 24 | `64^3` | `0.00140` | `67.4` | `39.5` | `3,895.3` | `28.1%` | `4.2%` |
| Dilute coil (`e=0`) | 32 | 16 | `64^3` | `0.00128` | `61.5` | `73.2` | `16,258.4` | `27.1%` | `0.0%` |
| Folded `L20` (`e=-2`) | 20 | 24 | `64^3` | `0.00106` | `50.8` | `32.9` | `2,593.9` | `24.7%` | `0.0%` |
| Folded `L20` (`e=-3`) | 20 | 24 | `64^3` | `0.00118` | `56.5` | `27.8` | `3,398.5` | `20.9%` | **`8.3%`** |
| Deep-fold `L20` (`e=-4`) | 20 | 24 | `64^3` | `0.00041` | `19.8` | `20.5` | `5,174.2` | `15.1%` | **`20.8%`** |
| Crowded 24% (`e=0`) | 20 | 50 | `32^3` | `0.00087` | `41.9` | `35.4` | `9,111.4` | `24.7%` | `2.0%` |
| Melt 39% (`e=0`) | 20 | 80 | `32^3` | `0.00040` | `19.4` | `31.1` | `12,667.1` | `20.4%` | `7.5%` |
| **Crowded 24% + Fold (`e=-3`)** | 20 | 50 | `32^3` | **`0.00027`** | **`13.1`** | `31.6` | `13,088.8` | `13.1%` | **`24.0%`** |

- **Power-law fit (dilute coils):** $D(L) \propto L^{-1.185}$ (close to ideal Rouse $\alpha = 1.0$, with $\tau_R \propto L^{2.3}$ matching self-avoiding 3D Rouse scaling $\tau_R \propto L^{1+2\nu}$).
- **Physical lesson:** 3D BFM completely avoids geometric cage arrest for athermal coils and gentle folds (`e=-2`, `0%` immob; 24% crowded coil, `2%` immob), **but** once intramolecular folding (`e=-3` or `-4`) is turned on strong enough to compact chains (`Rg^2: 39.5 -> 20.5–27.8`) with identical complementary letters exposed on chain surfaces, **inter-chain sticky clumping** cuts mobility `5×` and immobilizes `21–24%` of `L=20` chains. (Future 3D folding models need hydrophobic-core shielding / saturating valency so folded chains do not glue to each other in crowded soups!)

### 2.3 `H0.3` — Deformable Compartments & Differential Permeability (`C06`, `P1`)

#### Part A: Unseeded Spontaneous Self-Assembly (`32^3`, `~640` amphiphile beads, `phi = 15.6%`, `20,000` MCS)
| Architecture | Parameters | Molecules | Clusters (max beads) | `2×2×2` Hollow Cavities (max vol) | 1-Vox Cavities | Visual Inspection (`out/h03_self_*.ppm`) |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| `H-P` dimer | `e_hh=-4, e_hp=+2, k=0` | 320 | 29 (`276b`) | **`0`** (`10`) | `0` (`1`) | Solid amber `H` micelles ringed by blue `P` |
| `H-P-P-P` tetramer | `e_hh=-4, e_hp=+2, k=0` | 160 | 16 (`564b`) | **`0`** (`2`) | `0` (`2`) | Large solid core-shell aggregate |
| `H-H-P` trimer | `e_hh=-4, e_hp=+2, k=1` | 213 | 10 (`255b`) | **`0`** (`0`) | `0` (`4`) | Solid micelles |
| `H-H-P-P` diblock | `e_hh=-4, e_hp=+2, k=1` | 160 | 2 (`608b`) | **`0`** (`1`) | `0` (`1`) | Dense solid cylindrical/slab aggregates |
| `P-H-H-P` bolalipid | `e_hh=-5, e_hp=+3, k=2` | 160 | 10 (`476b`) | **`0`** (`3`) | `0` (`2`) | Solid clumps, no closed lumen |

#### Part B: Unpinned 100% Mobile Bilayer Vesicle vs. Free-Diffusion Control (`64^3`, `R_in=9`, `R_out=15`, `20,000` MCS)
Each run places `3` mobile `L=18` heteropolymers, `11–16` free `A` monomers, and `6–8` `A-A` dimers inside `r < 7.5`, plus `16` free `C` monomers and `8` `D-D-D` parasite trimers outside (`19 <= r <= 27`).

| Regime | Amphiphiles (`326` mol, `867b`) | Continuous Seal Life | Hollow Shell Life (`R_end`, `core`) | Monomer Out (med MCS) | Monomer In | `L=18` Cargo Retained | Dimer Leak | Parasite Entry |
| :--- | :---: | ---: | :--- | :--- | :---: | :---: | ---: | ---: |
| `no-vesicle (control)` | `0` | `0` | `0` (`R=0.0`) | `11/11` (`400`) | `4/16` | `2/3` (`67%`) | `100%` | `13%` |
| `soft (e_hh=-2,+1,k=1)` | `326` | `0` | `0` (`R=30.1`, dissolved) | `16/16` (`1,200`) | `6/16` | `2/3` (`67%`) | `100%` | `0%` |
| `medium (e_hh=-3,+2,k=1)` | `326` | `0` | `14,000` (`R=17.8, core=1`, breaks) | `13/13` (`2,400`) | `0/16` | `3/3` (`100%`) | `100%` | `0%` |
| **`strong (e_hh=-5,+3,k=2)`** | `326` | `0` | **`20,000`** (`R=12.6, core=0`) | `12/12` (`6,400`) | **`0/16`** | **`3/3` (`100%`)** | **`0%`** | **`0%`** |
| `ultra (e_hh=-6,+3,k=2)` | `326` | `0` | `20,000` (`R=12.6, core=0`) | `13/13` (`2,400`) | `0/16` | `3/3` (`100%`) | `67%` | `0%` |

- **Visual confirmation (`proposals/h_voxel_fold/out/h03_vesicle_strong.ppm` at `t = 10,000` MCS):** `strong` genuinely maintains a clean, mobile, unpinned spherical `P–H–H–P` bilayer enclosing all `L=18` cargo while transient 1-bead pores let monomers out (`12/12`, `med = 6,400`) and keep `L=2` dimers (`0%` leak) and `L=3` parasites (`0%` entry) separated.
- **Why `H0.3` still fails:**
  1. **Zero spontaneous hollow assembly** (`0/5` architectures form a hollow cavity from a random soup).
  2. **Asymmetric / too-slow inward monomer flux:** Because the exterior box is `81×` larger than the lumen, `0/16` external monomers found a transient pore within `20,000` MCS, and `10 × med_tmon = 64,000` MCS exceeds the `20,000` MCS retention test window.
  3. **Coalescence without division (`Part C`, `P1` confirmed):** Two `D ~ 30` vesicles placed in `64^3` merge into a single aggregate (`clusters 13 -> 12`, `max_cluster 1,494 -> 1,711`, `bead_cav 2 -> 0`, `coalesced = true`) within `3,000` MCS.

### 2.4 `H0.4` — Constructive Bypass (`C13`, `P2`)
Identical Hamiltonian across all 6 arms (`32^3`, `e_ab = 0`, `e_cd = -3`, `e_cat_sub = -1`, `beta = 0.5`, `p_base = 2^-15`, `p_cat = 2^-2`, physical leaving-group reaction `A-F + B <-> A-B + F` conserving `#A, #B, #F`, 3 seeds × `6,000` MCS, `60` catalytic beads + `60` `A-F` + `60` `B`):

| Catalytic Rule | Arm (`60` cat beads) | Intact `A-B` | Released `A-B` | Unique Pairs | Recrossing | Released / bead / 1k MCS |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| **Mode A: Literal 3-Bead Bent Hinge (`P2`)** | `20× 3-bead hinges (CDC)` | `5.7 / 60` | **`5.0 / 60`** | `5.7` | `0.0%` | `0.0139` |
| | `3× unfolded L20 (C_20)` | `7.3 / 60` | **`5.7 / 60`** | `7.3` | `0.0%` | `0.0157` |
| | `3× periodic (CD)_10` | `7.7 / 60` | **`7.0 / 60`** | `7.7` | `0.0%` | **`0.0194`** |
| | `3× folded hetero L20` | `5.3 / 60` | `5.0 / 60` | `5.3` | `0.0%` | `0.0139` |
| | `unseeded background` (`0` cat) | `0.3 / 60` | `0.3 / 60` | `0.3` | `0.0%` | — |
| | `zero-fuel silent` (`0 A-F`) | **`0.0 / 60`** | **`0.0 / 60`** | `0.0` | `0.0%` | — |
| **Mode B: Multi-Contact 3D Cleft (`>=4` cat beads)** | `20× 3-bead hinges (CDC)` | `3.0 / 60` | `2.7 / 60` | `3.0` | `0.0%` | `0.0074` |
| | `3× unfolded L20 (C_20)` | `3.7 / 60` | `3.3 / 60` | `3.7` | `0.0%` | `0.0093` |
| | `3× periodic (CD)_10` | `5.3 / 60` | **`4.7 / 60`** | `5.3` | `0.0%` | **`0.0130`** |
| | `3× folded hetero L20` | `3.0 / 60` | **`2.3 / 60`** | `3.0` | `0.0%` | `0.0065` |
| | `unseeded background` (`0` cat) | `0.3 / 60` | `0.3 / 60` | `0.3` | `0.0%` | — |
| | `zero-fuel silent` (`0 A-F`) | **`0.0 / 60`** | **`0.0 / 60`** | `0.0` | `0.0%` | — |

- **`P2` confirmed:** Under Proposal H's literal bent-hinge rule, `20×` 3-bead hinges tie folded `L=20` heteropolymers (`5.0` vs `5.0`), while simple unfolded homopolymers (`5.7`) and periodic `(CD)_10` chains (`7.0`) beat folded heteropolymers because compact folding buries catalyst surface area.
- **Even a generous 4-contact 3D cleft rule fails `C13`:** Folded heteropolymers (`2.3`) finish **last**, beaten by colliding trimers (`2.7`), unfolded coils (`3.3`), and periodic chains (`4.7`).

### 2.5 `H0.5` — Ecological Scale (`C14a`, `P4`) & Mandatory Section V Controls
- **Section V.1 (Bit-Exact Replay & Observer Non-Interference):**
  `ON = 9db8954cf083b498`, `OFF = 9db8954cf083b498`, `REPEAT = 9db8954cf083b498` (`match = true`).
- **Section V.2 (Unpowered Equilibrium & Strict Conservation):**
  Hot zero-T quench `E: -768 -> -1069` (`monotonic = true`, verified every sweep by `core.EnergyLedger`); cold compact crystal `E: -576 -> -576`; matter strictly conserved (`240` beads).
- **Section V.3 (Unique-Edge Turnover vs. Recrossing):** `0.0%` recrossing in `H0.4` (`uniq == intact`).
- **Section V.5 (Visual Sanity Dumps):** 6 `.ppm` cross-sections written to `proposals/h_voxel_fold/out/` and visually verified (`h02_folded_l20.ppm`, `h03_self_hp.ppm`, `h03_self_hppp.ppm`, `h03_self_hhpp.ppm`, `h03_vesicle_med.ppm`, `h03_vesicle_strong.ppm`).
- **Throughput (`ReleaseFast`, single CPU core):**
  - **`64^3` (`200` `L=20` chains, `4,000` beads):** **`3,022.7 MCS/s`** (`12.09M` bead-hops/s). Using `G_est = 10 × tau_R(20) = 38,953` MCS/gen (comparable to `diff(16 vox) = 36,258` MCS), `10^3` generations take **`3.58 hours`** on 1 core.
  - **`128^3` (`30` vesicles + `30` `L=20` cargo + feed, `24,000` beads):** **`398.7 MCS/s`** (`9.57M` bead-hops/s) -> **`27.14 hours`** for `10^3` generations on 1 core.

---

## 3. Synthesis & Reusable Lessons for Round 6

1. **Good news — 3D BFM solves `C03` and `C14a` throughput:** Non-crossing 3D topology (`B_108` + local 64-bit piercing guard) is airtight (`0/10^6` errors), dilute/mildly folded 3D chains obey clean Rouse diffusion ($D \propto L^{-1.185}$), and a bitpacked Zig BFM engine runs at **`10–12M` hops/s on a single core** (`3.6h` for `10^3` gens on `64^3`), refuting our pessimistic Round 3 speed fear (`P4`).
2. **Good news — pre-assembled 3D BFM bilayers CAN be hollow and size-selective:** Visually verified at `e_hh=-5, e_hp=+3, kappa=2`: an unpinned 3D bilayer stayed hollow for `20,000` MCS, retained `100%` of `L=18` cargo and `100%` of `L=2` dimers, excluded `100%` of external `L=3` parasites, and allowed internal monomers to exit through transient 1-bead pores.
3. **Three remaining structural blockers that killed H (and must be solved by any Round 6 3D design):**
   - **Sticky inter-chain aggregation (`H0.2`):** Pairwise `A–B`/`C–D` folding attraction without saturation or hydrophilic outer shielding glues folded polymers to each other in crowded environments (`24%` immobilized).
   - **Spontaneous vesiculation & coalescence (`H0.3`):** Simple short amphiphiles collapse into solid micelles from random soups (`0/5` hollow cavities) and merge on contact without a fission/repulsion mechanism; inward monomer capture across sparse transient pores is `81×` slower than outward exit.
   - **Constructive bypass (`H0.4`):** Both local bent-hinge catalysis (`P2`) and raw multi-contact cleft density (`>= 4` contacts) are tied or beaten by 3-bead trimers, unfolded coils, and periodic `(CD)_10` chains. Complex heteropolymers only win if catalysis requires **sequence-specific spatial geometry** that periodic chains and trimer clusters cannot imitate without folding into a complementary 3D pocket.

---

## 4. Independent Audit Corrections ([ASTRA_H0_AUDIT.md](ASTRA_H0_AUDIT.md))

Independent audit by `gpt-6.3-astra` upheld **KILL H as written** and verified the `B_108` geometric kernel (including independent enumeration of all symmetry-distinct axial hops), while establishing four critical empirical corrections to the tables above:

1. **`H0.4` Detailed-Balance Defect (69/123 forward exchanges):** `stepLeavingGroupChemistry` checked `d^2(A, B) <= 6` without symmetrically requiring `d^2(A, F) <= 6`, blocking immediate microscopic reversal whenever `A-F` was stretched (`d^2 ∈ {9, 10}`). In Astra's corrected 12-seed symmetric replay (`10`-sweep release tracking), totals were:
   - *Hinge mode:* Trimers `34`, Unfolded `L20` `51`, Periodic `L20` `36`, Hetero `L20` `32`.
   - *4-Contact cleft:* Trimers `4`, Unfolded `L20` `17`, Periodic `L20` `23`, Hetero `L20` `16`.
   Heterogeneous `L=20` structures still show zero constructive advantage, so `H0.4` remains **FAIL**.
2. **`H0.2` Immobilization Metric Withdrawn:** Checking `dr2 < 4.0` at the final endpoint alone misclassified chains that moved away and returned. Tracking whether chains *ever* exceeded one diameter (`50`-sweep stride) gave **`0/50`** permanently frozen chains in the crowded+folded run (`1/200` across 4 paired seeds). The real physical effect is a **`3.23×` sticky diffusion slowdown** (`0.000956 -> 0.000296`) from interchain aggregation, not physical kinetic arrest.
3. **`H0.3` Long-Window (`64,000` MCS) Prepared Bilayers Perform Strongly, While Spontaneous Assembly Still Fails:**
   - Spontaneous assembly of the exact `215 P-H-H + 111 P-H` shell mixture in `64^3` for `64,000` MCS produced **`0` cavities in `3/3` seeds** (confirming spontaneous assembly failure).
   - Extending the `strong` prepared bilayer to `64,000` MCS across `3` seeds vs. matched free-diffusion controls yielded **`9/9` (`100%`) `L=18` cargo retained** (vs. `0/9` free), `37/37` internal monomers exited, `4/48` external monomers entered (vs. `39/48` free), **`0/24` parasites entered** (vs. `13/24` free), and `14/17` dimers leaked (showing our `0%` dimer leak at `20k` MCS was a short-window artifact).
4. **`H0.5` Scope Caveats:** Reported `10–12M hops/s` are *attempted* hops (`17.0%–27.6%` accepted); the `128^3` benchmark's smaller `R_in=8, R_out=13` shells had `0` initial qualifying cavities; using crowded-folded diffusion gives `~109 hr` per `10^3` generations on `128^3`; and the Section V replay fixture experienced `0` chemical exchanges.

