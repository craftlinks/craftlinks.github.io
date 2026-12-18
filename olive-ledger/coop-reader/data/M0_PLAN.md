# Proposal M (`Steric-Clamp 3D`) — Round 6 Pre-Screen Specification (`M0_PLAN.md`)

**Round:** 6 (Stage-0 Pre-Code Spec — Frozen for Adversarial Audit Before Implementation)  
**Substrate:** Verified Exact `B_108` 3D Bond-Fluctuation Model (`proposals/h_voxel_fold/bfm.zig`)  
**Origin:** Directly addresses the open Round 6 question defined in [ASTRA_H0_AUDIT.md §8](../h_voxel_fold/ASTRA_H0_AUDIT.md#L226):
> *Can an extended heterogeneous 3D polymer with saturable directional/valency-1 contacts earn a reproducible constructive catalytic advantage (solving `C13`) while remaining freely mobile under realistic crowding (solving `H0.2` sticky aggregation), using ONLY local, strictly reversible, catalyst-agnostic physics in ONE common crowded regime?*

---

## 1. Core Physical Mechanism (Zero Catalyst Flags in Reaction Law)

Every prior Olive campaign (`F`, `D`, `J`, `G-Ext`, `G3`, `H0`) failed `C13` because catalytic speedup depended on either a local 2–3 bead motif (bypassed by trimers/6-block rings) or raw surrounding bead density (bypassed by periodic blobs). Proposal M removes **all** catalyst-dependent terms from the chemical reaction rule and instead exploits **3D steric confinement against short-range substrate repulsion**:

1. **Bare Polymers Are Intrinsically Floppy (`kappa_bend = 0`, linear chains `deg <= 2`):**
   Just like unfolded peptides or RNA, bare `B_108` chains have zero intrinsic bending stiffness. Short oligomers (`L = 3`, `L = 6`) have no cross-braced 3D shape.
2. **Saturable Valency-1 Reversible H-Bonds (Eliminates `H0.2` Sticky Clumping):**
   Each bead `i` carries at most **one** reversible non-covalent bond `h_partner[i]` (`NONE` or bead `j`).
   - **Structural H-bonds** (`S1 ↔ T1`, `S2 ↔ T2`, `S3 ↔ T3`, `S4 ↔ T4` — 4 orthogonal complementary pairs, analogous to Watson–Crick / specific salt bridges): form/break reversibly within `4 <= d^2 <= 6` with binding energy `-E_H` (`E_H = 6`). Once paired internally inside a folded chain, structural beads are **saturated** (`h_partner != NONE`) and exert **zero attraction** on other chains.
   - **Substrate docking H-bonds** (`X ↔ A`, `Y ↔ B`, `Z ↔ F`): form/break reversibly ONLY at tight face-contact `d^2 == 4` with binding energies `-E_dA`, `-E_dB`, `-E_dF`. Because every bead has `valency = 1`, catalytic residues `X, Y, Z` cannot simultaneously form structural H-bonds; bracing must come from surrounding structural residues.
   - **Exact Detailed Balance on H-Bonds & Hops:** A bead hop is geometrically legal only if every existing covalent bond remains in `B_108` AND any existing `h_partner` remains inside its valid range (`4 <= d^2 <= 6` for structural H-bonds, `d^2 == 4` for docking H-bonds). Because `4 <= d^2 <= 6` allows 1-voxel shear/translation steps (`4 -> 5 -> 4`), an entire H-bonded folded domain translates freely without breaking structural H-bonds. Reversible `h_partner` make/break moves are proposed symmetrically on eligible free-valency pairs inside the exact same distance set (`4 <= d^2 <= 6` or `d^2 == 4`).
3. **Short-Range Substrate Repulsion (`U_rep(A, B) = +E_rep` for `4 <= d^2 <= 9`, `0` for `d^2 >= 10`):**
   Modeled after electrostatic repulsion between activated phosphate/nucleotide monomers (`A-F` and `B`):
   - **Purely coordinate-dependent** (applies identically whether `A` and `B` are bonded or non-bonded — zero special-casing!).
   - **Suppresses uncatalyzed free collisions** naturally by `exp(-beta * E_rep)`.
   - **Forces opposite-face escape on exposed trimers, coils, and flat ribbons:** On any exposed `X-Y` dimer or `Z-X-Y` trimer, `X` and `Y` have `4–5` open `d^2 == 4` faces AND `108` flexible bond vectors. When `A` docks on one face of `X`, `B` overwhelmingly docks on a far/opposite face of `Y` (or `X-Y` stretches to `d^2 = 10`) where `d^2(A, B) >= 10` and `U_rep = 0` — bypassing the `+E_rep` barrier and leaving the trimer trapped in an inactive stretched/opposite-face complex!
   - **Spring-loaded product release (solves Sabatier poisoning):** Immediately after covalent ligation `A-F + B -> A-B + F` at `d^2(A, B) = 4`, the newly formed `A-B` dimer still pays `+E_rep`. Unbinding one end (`+E_dB`) and stretching its valid `B_108` bond to `d^2 = 10` (`P(3,1,0)`) recovers `-E_rep`, making half-release nearly barrierless (`ΔE = E_dB - E_rep ≈ 0`)!
4. **100% Catalyst-Agnostic, Strictly Symmetric Inline $S_N2$ Reaction Rule:**
   ```text
   A-F + B  <-->  A-B + F      (conserves #A, #B, #F strictly — C04)
   ```
   - **Symmetric geometric eligibility (fixes Astra's H0.4 defect permanently!):**
     Both forward (`A-F + B -> A-B + F`) and reverse (`A-B + F -> A-F + B`) require the **exact same** microscopic geometry:
     1. `d^2(A, B) == 4` (face contact)
     2. `d^2(A, F) == 4` (face contact)
     3. Inline backside alignment: `dot(pos(F) - pos(A), pos(B) - pos(A)) == -4` (equivalently `d^2(F, B) == 16`)
     4. Non-piercing (`!bondPiercesExisting`) and free valency (`deg(B) == 0` forward, `deg(F) == 0` reverse)
   - **Zero mention of `X, Y, Z`, chain length, connectivity, or pockets** in the reaction rule!
   - **Exact energy change:** `dU = e_cov_bond(A-B) - e_act_bond(A-F) = (-4) - (+12) = -16` (forward), `+16` (reverse). Because `A`, `B`, `F` do not move during the bond swap, `dU_rep = 0` and `dU_H = 0` identically.
   - **Uniform proposal rate:** On every sweep, `K_rxn` uniform random `A` beads pick one of the 6 axial directions `u ∈ {±x, ±y, ±z}` uniformly: check `B` at `pos(A) + 2u` and `F` at `pos(A) - 2u` (or vice versa — exact 1-to-1 bijection between forward and reverse states!). Attempt probability `p_rxn = 2^-shift` (identical forward and reverse) followed by exact Metropolis `min(1, exp(-beta * dU))`.

---

## 2. Exact Integer Hamiltonian & Nominal Common Regime

Total system energy (exact `i64`, verified by brute-force `computeTotalEnergy()` oracle):
$$U = \sum_{\substack{i < j \\ \{s_i, s_j\} = \{A, B\} \\ 4 \le d^2(i,j) \le 9}} E_{\text{rep}} \;+\; \sum_{\text{covalent } (i,j)} E_{\text{bond}}(s_i, s_j) \;-\; \sum_{\text{H-bond } (i,j)} E_H(s_i, s_j)$$

### Nominal Parameter Set (Single Common Regime for `M0.1`–`M0.4`)
- **Inverse temperature:** `beta = 1.0` (`T = 1.0`)
- **Substrate repulsion:** `E_rep = 7` for `4 <= d^2(A, B) <= 9`, `0` for `d^2 >= 10`
- **Covalent bond energies:** `e_act_bond(A-F) = +12`, `e_cov_bond(A-B) = -4`, structural backbone `0`
- **Structural H-bond energy (`S_k ↔ T_k`, `4 <= d^2 <= 6`):** `E_H = 6` (`6 k_B T` — rigid intramolecular fold, zero inter-chain clumping once saturated)
- **Docking H-bond energies (`d^2 == 4` only):** `E_dA(X ↔ A) = 6`, `E_dB(Y ↔ B) = 7`, `E_dF(Z ↔ F) = 4`
  - Check Sabatier release: `A-B` docked on `X-Y` at `d^2 = 4` has `U_dock = -6 - 7 + 7 = -6`. Unbinding `B` (`+7`) and stretching `A-B` to `d^2 = 10` (`-7`) has **`ΔU = 0`** (barrierless!), leaving single-site `A-X` (`E_dA = 6`, mean thermal off-time `~400` MCS). `F` unbinds from `Z` (`E_dF = 4`) in `~55` MCS.
- **Reaction proposal prefactor:** `p_rxn = 1/4` (`shift = 2`) per eligible aligned `(F, A, B)` triple (symmetric forward & reverse).
- **Default box & crowding:** `32^3` for `M0.3` equal-material catalysis; `64^3` (`200` `L=20` chains = `4,000` beads + substrates) and `32^3` (`24%` crowding) for `M0.1` & `M0.4`.

---

## 3. Target Extended Heteropolymer (`L = 20` Steric Cup) & Explicit Bypass Controls

### 3.1 Target `L = 20` Steric Cup (`Cup20`)
A single linear `deg <= 2` `B_108` chain (`b0..b19`, all backbone bonds `l^2 = 4` in its native folded state) forming a 2-layer `z ∈ {-2, 0}` 3D steric wall blocking **all 5 non-cleft `d^2 == 4` faces** of `X = (2,0,0)` and `Y = (4,0,0)` while placing `Z = (0,0,0)` at the `-x` flank of `X`:
- Active cleft at `z = +2`: `F` docks on `Z` at `(0,0,2)`, `A` docks on `X` at `(2,0,2)`, `B` docks on `Y` at `(4,0,2)` -> exact inline `F-A-B` (`d^2(F,A)=4, d^2(A,B)=4, d^2(F,B)=16`).
- Back layer (`z = -2`, 10 beads) + wall/cleft layer (`z = 0`, 10 beads) locked by **7 orthogonal `d^2 = 4` structural H-bonds** (`S1–T1`..`S4–T4`, non-repeating assignment along the cup rim so sliding/register-slip is energetically penalized!).
- **Both folding modes will be tested:**
  1. `Cup20-folded`: initialized in native folded state, **100% unpinned and mobile** (tests fold persistence, thermal breathing, and catalytic turnover).
  2. `Cup20-random`: initialized from **random self-avoiding coils** with zero pre-folding (tests whether `Cup20` actually folds into an active steric cup spontaneously in finite time!).

### 3.2 Mandatory Adversarial Bypass Controls (Equal Catalyst Material = `60` Beads, Identical Hamiltonian!)
Every arm receives `60` catalytic beads + `60` free `A-F` dimers + `60` free `B` monomers in `32^3` (no templates, free feed only):
1. **`20×` 3-bead `Z-X-Y` trimers** (`60` beads) — floppy local active triad.
2. **`10×` 6-bead `S1-Z-X-Y-T1-S2` hairpins** (`60` beads) — smallest cross-braced oligomer (`Astra-B` class).
3. **`6×` 10-bead partial mini-cups** (`60` beads) — blocks 4–5 of 8 steric wall faces (`2×` more active sites per bead than `Cup20`).
4. **`3×` unfolded `L = 20` chains** (`N_8 - Z - X - Y - N_9`, `60` beads, neutral non-H-bonding structural beads `N`) — same length, zero folding.
5. **`3×` periodic `L = 20` repeats** (`(S1-T1-Z-X-Y)_4` and `(S1-Z-X-Y-T1)_4`, `60` beads) — tests whether periodic ladders/slabs beat aperiodic `Cup20`!
6. **`60` disconnected monomers / `20` free `X-Y` dimers + `20` structural `S1-T1` dimers** (`60` beads) — tests disconnected cluster bypass!
7. **Amphiphile bilayer interface control** (prepared strong `H-H-P` bilayer from `H0.3` + `Z-X-Y` trimers, `60` catalytic beads) — tests whether a passive membrane interface provides the missing steric backing wall!
8. **Unseeded background (`0` catalyst beads)** + **True Same-Initial-State Silent Control** (exact same initial coordinates & `A-F + B` preparation, with `E_act_bond = E_cov_bond = -4` so thermodynamic drive `ΔU_bond = 0` — fixes Astra's Section V silent-control critique!).

---

## 4. Frozen Pre-Code Acceptance Criteria (`M0.1`–`M0.4`) & Kill Rule

Freeze all four criteria **before** writing simulation code:

| Gate | Falsifiable Acceptance Criterion |
| :--- | :--- |
| **M0.1 — Mobility & Anti-Clumping (`C14a`)** | Measure multi-origin MSD, `D(L)`, `tau_R(L)`, first-passage displacement (`max_t |ΔR| >= 2`), persistent trapping (`< 2%`), and inter-chain H-bond fraction across `L ∈ {4, 8, 12, 16, 20, 32}` and crowded `24%` `Cup20` vs athermal `L=20` coils. **Require:** crowded `Cup20` slowdown `<= 1.5×` relative to athermal `24%` `L=20` coils (eliminating `H0.2`'s `3.23×` sticky clumping), `< 2%` persistent trapping, and `>= 80%` native fold retention over `10,000` MCS. |
| **M0.2 — Exact Thermodynamics & Section V (`C01`, `C04`, `C05`)** | (1) `0` geometric/crossing discrepancies including Astra's `P(3,1,0)` `(0,0,0)->(3,1,0)` vs `(2,-1,0)->(1,2,0)` regression case; (2) `0` asymmetric/reverse-unavailable reaction transitions verified over `100,000` proposals; (3) bit-exact `ON == OFF == REPEAT` replay hash on a fixture with **>= 20 actual chemical exchanges**; (4) continuous per-sweep `EnergyLedger` verification on BOTH hot and cold unpowered runs; (5) genuine same-initial-state zero-drive (`ΔU_bond = 0`) silent control yields near-zero net excess products (`<= 1/60`). |
| **M0.3 — Constructive Leverage (`C13`)** | Across `>= 12` independent seeds (`10,000` MCS each), measure **distinct, persistently released `A-B` products** (observed catalyst-free for `>= 200` consecutive MCS AND separated `d^2 > 6` from all catalysts) per catalyst bead per `1k` MCS. **Require:** `Cup20` achieves **`>= 3.0×` higher distinct persistently released product yield per bead** than EVERY single bypass control (trimers, 6-bead hairpins, 10-bead mini-cups, unfolded `L=20`, periodic repeats, disconnected clusters, membrane interface, and unseeded background) with two-sided Mann–Whitney / permutation `p < 0.01`, AND `Cup20-random` (spontaneous folding) achieves `>= 2.0×` over all bypasses. |
| **M0.4 — Common Regime at Ecological Scale (`C14a`)** | Run the **exact same Hamiltonian and chemistry parameters** from `M0.3` in a `64^3` population of **`200` `L=20` chains (`4,000` catalyst beads) + `2,000` `A-F` + `2,000` `B` (`8,000` total beads)** for `2,000` MCS. Measure real single-core `ReleaseFast` MCS/s (including active chemistry + H-bond moves!), accepted hops/s, crowded fold persistence, and live product turnover per chain. **Require:** active `Cup20` maintains `>= 3.0×` advantage over matched `200`-chain periodic/trimer populations at scale with projected `10^3`-generation wall-clock time `<= 48` hours on 1 core (using measured crowded diffusion, no artificial caps). |

### Hard Pre-Registered Kill Rule
- **Kill `Steric-Clamp 3D`** immediately if:
  1. Any bypass control (including 6-bead hairpins, 10-bead mini-cups, periodic repeats, disconnected clusters, or membrane-backed trimers) reaches `> 1/3` of `Cup20`'s per-bead released product yield (`M0.3`), OR
  2. `Cup20` fails to fold / stay open-faced without burying `(Z, X, Y)` (`M0.3`), OR
  3. Saturable H-bonds still cause `> 2×` inter-chain clumping slowdown or fold-glass arrest (`M0.1`), OR
  4. Any detailed-balance / Section V check fails (`M0.2`).
- **Advance to template-copying / vesicle integration** ONLY if all four gates (`M0.1`–`M0.4`) pass in one common parameter regime.
