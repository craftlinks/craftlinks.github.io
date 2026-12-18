# Round 6 Architecture Selection Memo (`R6_DESIGN_OPTIONS.md`)

**Goal:** Identify ONE strictly local, microscopically reversible 3D BFM (`B_108`) physical mechanism that survives Stage-0 adversarial bypass checks (`C03`, `C04`, `C05`, `C13`, `C14a`) BEFORE freezing `N0_PLAN.md` and writing Zig code.

## Retained Verified Foundations (from `H0` and `M0` Audits)
1. **Exact `B_108` 3D BFM geometry** (`bfm.zig`, `0` crossing/overlap/inverse errors over `10^6` proposals + Astra's `P(3,1,0)` piercing case).
2. **Material leaving group `F` & symmetric catalyst-agnostic inline $S_N2$ exchange** (`A-F + B <-> A-B + F` at `d²(F,A)=4, d²(A,B)=4, d²(F,B)=16`, exact `ΔU = ±16`).
3. **Prepared unpinned `strong` 3D BFM bilayers** (`H0.3`: `9/9` `L=18` cargo retained, `0/24` parasites entered, `37/37` internal monomers out, `4/48` external monomers in over `64,000` MCS).

## Exact Structural Traps We Must Never Repeat
1. **Lattice Pinning (`M0_ASTRA_AUDIT.md §2`):** Any hard hop-constraining H-bond with `d² <= 6` freezes axial translation along the magnitude-2 axis (`d² == 4` freezes all 3 axes).
2. **Static Substrate Repulsion Backfire (`M0 §3.3, §7.2`):** Short-range `A-B` repulsion rewards scaffold deformation (`e^{+E_rep}`) and imposes a kinetic barrier on separate unbind+stretch moves.
3. **Two-Body Bridging Dominance:** For simple 2-bead swap `(A-F) + B -> (A-B) + F`, a 2-state clamp requiring `min(E_dA, E_dF) > ΔE_RT > E_dB` always satisfies `E_dB < min(E_dA, E_dF)`, so a static trimer already releases `B` faster than `A` or `F`.
4. **Active-Site Packing Law (`M0 §4.1–4.4`):** Any single-site `L=20` catalyst scored solely on per-bead yield of a generic 2-monomer dimer `A-B` faces `2×–3×` higher site-density bypasses from `L=7–10` oligomers and `60`-bead periodic 2-chain slabs (`6` sites vs `3`).
5. **Unlimited Pairwise Folding Stickiness (`H0.2`):** Causes `3.23×` crowded diffusion slowdown and inter-chain clumping.

---

## Three Candidate Round 6 Mechanisms to Stress-Test

### Candidate A — Non-Pinning Valency-1 Folding + 4-Site Oligomer-Specific Ligation (`N0-Preorg`)
- **Fix for Lattice Pinning:** Valency-1 reversible structural H-bonds (`S_k ↔ T_k`, 4 orthogonal pairs) are **soft-ranged across `B_108` (`4 <= d² <= 10`)** with distance-dependent energy `E_H(d²) = -6` for `4 <= d² <= 6` and `-4` for `9 <= d² <= 10` (so `2 -> 3 -> 2` axial stepping is legal at `e^-2 = 13.5%` without breaking the H-bond!). Docking H-bonds also allow `4 <= d² <= 6` (`-5` at `d²=4`, `-3` at `d²=5,6`) with **`E_rep = 0`** (zero static repulsion backfire, fast thermal release in `~150–300` MCS!).
- **Fix for Buried Misfolds:** Active docking residues (`X, Y, Z`) repel structural core beads mildly (`+2` at `4 <= d² <= 6`), making surface-exposed active sites strictly lower energy than buried misfolds.
- **Fix for 7-Bead & Periodic-Slab Bypass:** Instead of generic 2-monomer `A-B` dimerization, require **sequence-specific oligomer ligation** (`A1-A2-F + B1-B2 -> A1-A2-B1-B2 + F` in a soup containing competing decoys `A1-A3-F`, `B3-B2`, OR discriminating a specific 4-letter target sequence using 4 collinear/curved surface sites!).
- **Open Audit Questions for Candidate A:**
  1. Does `4 <= d² <= 10` soft-ranged H-bonding genuinely restore polynomial Rouse-like diffusion in `B_108` without losing 3D rigidity?
  2. Can a 60-bead periodic 2-chain slab STILL pack more 4-site cradles per bead than three `L=20` single-chain folds, OR does periodic homopolymer-rail cross-linking (`S1^10 / T1^10`) cause gelation/insolubility under `200`-chain crowding (`M0.4`)?
  3. Does a bare `L=4` linear template (`A1'-A2'-B1'-B2'`) bypass an `L=20` folded scaffold, or does `L=4` suffer floppy `108^-3` entropy loss + `4`-bond duplex poisoning?

### Candidate B — 3D BFM Selective Transmembrane Porin / Channel in the Verified `H0.3` Bilayer (`N0-Pore`)
- **Physical Premise (`C13` Transport):** Our `H0.3` strong unpinned bilayer (`e_hh=-5, e_hp=+3, kappa=2`) already retains `9/9` `L=18` cargo and excludes `24/24` `L=3` parasites over `64,000` MCS, while starving the lumen of external monomers (`4/48` imported vs `39/48` free).
- **Mechanism:** An extended amphipathic folded polymer (`L = 18–24`, outer hydrophobic `H` jacket + inner polar/neutral `P/N` core lining, folded via non-pinning valency-1 structural H-bonds) spans the `6`-voxel hydrophobic bilayer thickness (`R_out - R_in = 6`) and forms a stable `2×2`-wide hydrophilic channel (`P`-lined tunnel). External monomers (`A`, slightly attracted to `P` or neutral to `P` while repelled by `H` core!) diffuse through the channel `5–10×` faster (`4/48 -> 25+/48`), while `L=18` cargo remains `>= 90%` retained and `L=3` parasites remain excluded.
- **Why Short Oligomers & Periodic Detergents Might Fail:**
  - `L=3` trimers (`H-H-P` or `H-P-H`) are too short (`<= 6` voxels) to span both leaflets simultaneously and cannot present an `H`-outside / `P`-inside 3D barrel topology on isotropic `2×2×2` beads.
  - Periodic `(H-P)_10` detergents either float on the surface or disrupt/lyse the bilayer indiscriminately (leaking cargo and admitting parasites!).
- **Open Audit Questions for Candidate B:**
  1. Can 3–4 short `L=4–6` amphipathic rods (`P-H-H-P` or `H-P-H-P`) self-assemble inside the membrane into a multimeric barrel pore (like gramicidin/alamethicin) at equal material and beat a single `L=20` folded porin?
  2. In an isotropic `2×2×2` BFM lattice, what is the minimum ring/barrel bead count needed to leave an open `2×2`-bead-passable channel (`4×4` inner hole? Wait: a `2×2×2` monomer needs a `2×2` anchor channel = `2`-voxel clear opening, bordered by `2`-voxel-thick `P` beads -> inner diameter `2` voxels + `4` voxels of `P` wall + `4` voxels of `H` jacket = `10` voxels diameter = huge? Or can a single `2×2` vertical column of `P` beads embedded in an `H` core ALREADY act as a low-energy monomer highway if monomers pass *along* `P` via exchange/fluctuation?)?
  3. Does a transmembrane pore actually require sequence heterogeneity (`C07`/`C13`), or is a periodic `H/P` block copolymer sufficient?

### Candidate C — Cooperative Allosteric Conformational Switch Using Genuine Non-Local Strain (Mechanical Lever / Multi-Step Reaction Coupling)
- **Physical Premise:** Address Astra's closing challenge directly: *"make productive alignment and subsequent release favorable consequences of the extended structure's physical state."*
- **Question for Astra:** Given exact `B_108` lattice physics (`2×2×2` isotropic beads, linear `deg <= 2` chains, `C03/C04/C05/C12/C13/C14a`), **is there ANY local, strictly reversible 3D BFM interaction law** (e.g., discrete bead orientation `o_i ∈ {±x,±y,±z}` coupled to backbone bend + directional saturable patches, or soft-range `4..10` elastic bonds, or multi-bead cooperative strain) that provably gives a single-chain `L=16–24` heterogeneous fold a genuine constructive & release advantage over ALL `L<=10` oligomers, periodic repeats, and 2-chain slabs — **OR** does `C13` on a single 2-monomer reaction face a fundamental active-site-packing ceiling that can ONLY be broken by (i) multi-step/multi-target sequence-specific catalysis (Candidate A), (ii) bilayer-spanning selective transport (Candidate B), or (iii) adding an explicit discrete 3D directional-patch orientation primitive?

---

## Audit Request
Critically dissect Candidates A, B, and C with exact `B_108` geometry and statistical mechanics. Kill any candidate that has an immediate `L <= 10` or periodic-slab bypass, and recommend the **single strongest, cleanest, most falsifiable Round 6 `N0` design** (with exact primitives, geometry, and kill criteria) to freeze next.
