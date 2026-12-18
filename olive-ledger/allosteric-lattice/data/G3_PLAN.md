# Proposal G3 (v2) — Bond-Conducted Allosteric Lattice Gas (Frozen Pre-Implementation Plan)

**Status:** Frozen Stage-0 Specification (v2.1) *(incorporates `G3_ASTRA_AUDIT.md` AND all 5 surgical fixes from `G3_ASTRA_AUDIT_V2.md`; ready for `r30.zig` implementation)*  
**Lineage:** Successor to `G-Ext` (`G2-A` + `R2.4`), audited against `CONSTRAINTS.md` (`C01`–`C14b` + Section V `D05`), `G3_ASTRA_AUDIT.md`, and `G3_ASTRA_AUDIT_V2.md`  
**Development Order:** Stage 0 frozen & committed -> implement standalone `r30.zig` -> advance to full 3D engine (`R3.1`) **only** if a candidate clears every `R3.0` gate.

---

## 1. Honest Starting Point (Corrected Inherited Evidence)

Three rounds of `G-Ext` experiments established reusable primitives—not solved replication. All performance gates are explicitly **reopened** for G3:

| Observable (Tightened `G2-A` / `R2.4`) | Measured Result | Honest Interpretation for G3 |
| :--- | ---: | :--- |
| Supplied-gap ordered closure (`R2.3+`) | `255/256` (`256/256` in `export_web`) | Proves conditional capture & zero-adhesion mechanism once a compatible monomer arrives. |
| First sampled detachment / intact `@+500` (`R2.3+`) | `250/255` / `96/255` (`9/255` sustained 100 sw) | Zero-adhesion release works, but slow diffusion causes re-contact; sustained separation & free-feed replication remain **open**. |
| Free-feed gap closure (`R2.3+`) | `9/256` (`3.5%`) | Unassisted free-feed assembly is **unsolved**. |
| Best mobile-bath product reversal (`R2.2+`, `M=4, r=8`) | `7.23%` (95% CI `6.47–8.06%`) | Failed `< 5%` gate; heat-pulse trapping & hot/cold bath convergence remain **open**. |
| Exact energy ledger (`R2.0+`) | `0` drift (`10M` draws, `200k` checks) | Energy conservation verified; **full transition correctness** (rejected moves, exact reverse execution, both channels, independent predicates) remains **open**. |
| Static shell-sum catalysis (`R2.4`, Laws `0–4`) | All 5 bypassed (`3–5` block fragments or crossed sheets) | Static spatial snapshots are permanently **retired**; G3 pivots to bond-conducted reversible conformational coupling. |
| Mobile 9-layer masonry pore (`Exp 4`) | `0.27` sw pinch, `0/40` transit | Rigid masonry walls & uncopyable structural species are permanently **retired**. |

---

## 2. Frozen Reference Model & Law-Definition Sheet (`R3.0`)

Every function left open in G3 v1 is frozen explicitly below so `r30.zig` implements one unambiguous physical system. Any variant (e.g., 3-state C2-v2 or Stage-3 shell interactions) is treated as a **separate candidate** that reopens every affected gate.

### 2.1 Geometry, Exclusion & Conservation (`C03`, `C04`, `C07.4`)

- **Lattice & Exclusion:** Integer block centers $p_i \in \mathbb{Z}^3$ on a periodic grid with excluded interiors $C_i = p_i + (-1,1)^3$; two blocks are legal iff $\|p_i - p_j\|_\infty \ge 2$.
- **Conserved Block State (Zero Uncopyable Species, Zero Privileged Active-Site Metadata):**
  ```zig
  const Block = struct {
      pos: Vec3,         // integer center
      rot: u8,           // 24 proper cubic rotations: b = R x, n = R y
      species: u2,       // 4 immutable letters: A=00, B=01, C=10, D=11
      conf: u1,          // reversible conformational bit c_i in {0, 1} (x_i = 2*c_i - 1)
      ports: [4]Port,    // (-b, +b) backbone, (-n, +n) transverse; bond ref + excitation n_ia in {0,1}
      q: [M]i64,         // M in {4, 6, 8}; keep i64 with checked arithmetic (no unproved i32 truncation)
  };
  ```
- **Legal Covalent Bonds:** $\mathcal{V} = \{d \in \mathbb{Z}^3 : 4 \le d \cdot d \le 9\}$ (`96` vectors), $u_{ia}\cdot d \ge 2$, $u_{jb}\cdot d \le -2$, reciprocal ports, no duplicate edges, no third-body interior penetration, no nonincident segment intersections, and exact reversible swept-box / swept-triangle predicates on every unit hop, quarter-turn rotation, bond creation, and bond deletion. Rotations leave cubic exclusion unchanged and reject if any incident bond becomes illegal.

### 2.2 Single Unified Scalar Potential & Complete Accounting (`C05` Fix)

All transitions—hops, rotations, conformational flips, and bond exchanges—are governed by **one unified scalar Hamiltonian**:

$$U(X) = J_{\text{bond}}|B| \;+\; \sum_{i,a} n_{ia}\bigl(A - D_{ia}(X)\bigr) \;+\; \sum_{i} h(s_i)\,x_i \;-\; J_{\text{coup}}\sum_{(u,v)\in B}\tau(s_u,s_v)\,x_u x_v \;+\; U_{\text{dc}}(X)$$

$$E(X, q) = U(X) + \sum_{i=1}^{N}\sum_{m=0}^{M-1} q_{i,m}, \qquad U_t + \sum q_t + Q_{\text{out}}(t) = U_0 + \sum q_0 + I_{\text{in}}(t)$$

**Four Mandatory `C05` Fixes Frozen from `G3_ASTRA_AUDIT.md` §3:**
1. **Complete Spectator Delta on Every Move (kills the 2-quantum heat-manufacturing cycle, Fixture `T1`):** Every proposed move $X \to Y$—including conformational flips—computes the **complete** $\Delta U = U(Y) - U(X)$, summing every changed spectator term $-\sum_{ka} n_{ka}\Delta D_{ka}$ and $\Delta U_{\text{dc}}$. One uniformly chosen eligible accountant mode $m$ updates $q'_m = q_m - \Delta U$ and rejects whenever $q'_m < 0$.
2. **Decouple Activation Discount from Conformation (fixes the allosteric sign conflict):** $D_{ia}(X)$ depends **only** on recognition geometry and immutable species—**never** on conformational state $c$. Release is performed strictly by excitation consumption ($n_{ia}: 1 \to 0$). All binding-induced switching energy lives cleanly inside $U_{\text{dc}}(X)$, so docking *always* favors switching (`ΔU_switch = -g_dock < 0`) with exact 0-quantum closed-cycle closure (`T1`).
3. **Full-Delta Passive-Bond Accounting (Fixes `G3_ASTRA_AUDIT_V2.md` §1):** Require $J_{\text{coup}} \le 5 < J_{\text{bond}} = 8$ so isolated unexcited bonds remain strictly uphill ($\Delta U_{\text{isolated}} = J_{\text{bond}} - J_{\text{coup}} \ge +3 > 0$), while explicitly auditing **coupled passive bond formation** (e.g., a bare `A-A` bond completing a paired ladder opposite an excited `B-B` dimer yields $\Delta U = 8 - J_{\text{coup}} - g_{\text{dock}} = -1$ at $J=5, g=4$ — **Fixture `T5`**). Never assume a universal positive passive-bond cost or universal 24-quantum join pulse; charge and log the exact full $\Delta U = U(Y) - U(X)$ on every excitation, bond, hop, rotation, flip, and reservoir event.
4. **Strict Transition-State Symmetry (kills spurious `12 ln 2` cycle affinity, Fixture `T4`):** For any trial bond $e = (i,a,j,b)$, canonicalize $(i,a) \leftrightarrow (j,b)$ and evaluate $p_{\text{ex}}(e; Z)$ strictly on the **bond-removed** state $Z(X,Y) = X \setminus \{e\} = Y \setminus \{e\}$ using **only** port geometry, immutable species, covalent neighbor topology, and spectator conformations—**never** reading excitation bits $n_{ia}, n_{jb}$ inside $p_{\text{ex}}$. Thus $p_{\text{ex}}(X \to Y) \equiv p_{\text{ex}}(Y \to X)$ identically, and mismatched species pairs are kinetically blocked *before* exothermic excitation consumption (`§7.2`). All proposal distributions, accountant selections, and inverse channels must be explicitly reciprocal.

### 2.3 Complete Law-Definition Sheet (`C1-v2` Primary Reference Candidate)

Every entry required by `G3_ASTRA_AUDIT.md` §11.3 is specified algebraically below:

| Quantity | Frozen Definition for `C1-v2` (Primary Reference Candidate) |
| :--- | :--- |
| **4-letter alphabet & complementarity** | `species: u2` $\in \{A=00, B=01, C=10, D=11\}$, with signed physical polarity $\sigma(s) = 2(s \ \& \ 1) - 1 \in \{-1, +1\}$ (`A, C => -1`; `B, D => +1`). Recognition letters are $\{A, B\}$ (complementary pair $A \leftrightarrow B$); catalytic-gate / structural letters are $\{C, D\}$ (non-docking in `C1-v2`). |
| **Recognition contact predicate (symmetric tie rejection)** | For each unoccupied transverse port $(r, a)$, collect all complementary unoccupied transverse ports $(s, b)$ (`A<->B`) with $\|p_r - p_s\|^2 \in [4, 5]$, $u_{ra}\cdot(p_s - p_r) \ge 2$, $u_{sb}\cdot(p_r - p_s) \ge 2$, and unobstructed center-to-center segment. A recognition contact forms **iff** $(s,b)$ is the **unique** minimum-$d^2$ candidate for $(r,a)$ **AND** $(r,a)$ is the **unique** minimum-$d^2$ candidate for $(s,b)$ (equal-$d^2$ ties are rejected symmetrically -> 100% permutation-invariant `C03`, zero double-counting `A1`). |
| **Activation discount $D_{ia}(X)$** | Independent of conformation $c$: $D_{ia}(X) = D_{\text{match}} = 16$ if block $i$ holds at least one valid recognition contact (`A<->B`) and port $a$ is an eligible backbone port (`0` or `1`), and $D_{\text{mis}} \in \{0, 2\}$ (default **`0`**) otherwise. |
| **Bounded paired-rung potential $U_{\text{dc}}(X)$ (exact integer)** | Count each unordered bonded support pair $\{s, s'\}$ (`s < s'`) and unordered bonded substrate pair $\{r, r'\}$ (`{s,s'} ∩ {r,r'} = ∅`) **at most once**. A valid qualifying ladder rung exists iff: (1) $(s, s') \in B$ and $(r, r') \in B$, (2) $r$ has a valid recognition contact with $s$ and $r'$ has a valid recognition contact with $s'$ (or swapped), and (3) **strict 1-bond bounded excitation predicate:** at least one of $\{r, r'\}$ currently holds at least one excited port ($\sum_a n_{ra} + \sum_b n_{r'b} \ge 1$). With **`g_dock ∈ {2, 4}` (even integers only!)**, every rung contributes an exact integer: $$U_{\text{dc}}(X) = -\frac{g_{\text{dock}}}{2} \sum_{\text{unique qualifying rung }\{s,s';\,r,r'\}} (c_s + c_{s'})$$ *(Test both per-face rung sum and 1-rung-per-block saturation against `Fixture A13` / `C1-v2-A`.)* |
| **Species-derived field $h(s)$** | Strictly non-negative (zero autonomous active fragments, zero kernel active-site metadata): $h(A) = h(B) = h_{\text{relay}} \in \{0, 1\}$ (test both `0` and `+1` directly against **Fixture `K5`**'s 336-sweep zero-field reset trap!), $h(C) = +h_{\text{gate}} \in \{4, 5\}$, $h(D) = +h_{\text{soft}} \in \{0, 1\}$. |
| **Coupling sign $\tau(s, t)$** | In `C1-v2`: ferromagnetic $\tau(s,t) = +1$ with $J_{\text{coup}} \in \{2, 3, 4, 5\}$. In `C2-v2` (strictly secondary, separate ternary module): $\tau(s,t) = (-1)^{(s_0 \land t_1) \oplus (s_1 \land t_0)}$ (simplifies to `-1` iff $s, t$ are distinct nonzero letters; homopolymers $+1$; conserved swap `AABC -> ABAC` flips parity `-1 -> +1`). |
| **Unified target-polarity transition-state barrier $p_{\text{ex}}(e; Z)$ (`C08` fix)** | Evaluated strictly on canonical bond-removed $Z(X,Y)$ with zero dependence on excitation bits $n_{ia}, n_{jb}$: for any active `C`-gate spectator $s$ (`species(s) == C`, $c_s = 1$) with both backbone ports (`0 = -b_s, 1 = +b_s`) bonded to neighbors $(s^-, s^+)$, define its 1-bond local **reader polarity** $g_{\text{grad}}(s) = (\sigma(s^+) - \sigma(s^-))/2 \in \{-1, 0, +1\}$. A gate $s$ constructively flanks reactant $k \in \{i, j\}$ iff $s \notin \{i, j\}$ has an unoccupied transverse port pointing at $k$ (`d^2 ∈ [4, 5]`, $u_{s}\cdot(p_k - p_s) \ge 2$, clear segment) **AND** satisfies physical polarity alignment $g_{\text{grad}}(s) \cdot \sigma(k) = +1$ (tested both with polarity coupling ON and ablated OFF for `K3` & `A13` calibration!). Require two distinct gates $(s_i, s_j)$ flanking $(i, j)$ (non-overlapping): $N_{\text{aligned}} = 2 \implies p_{\text{ex}} = 1$; $N_{\text{aligned}} < 2 \implies p_{\text{ex}} = 2^{-12}$ (strict two-gate rule; also test $N_{\text{aligned}} = 1 \implies 2^{-6}$ as sensitivity check). |
| **Passive exchange** | Connects/disconnects two bare ports (`n_ia = n_jb = 0`) with fixed symmetric rate $p_{\text{pass}} = 2^{-16}$ (non-zero thermal cleavage for anti-slag `C05`), paying exact full $\Delta U = U(Y) - U(X)$. |
| **Conformational proposals** | Uniformly sample block $i$, propose $c_i \to 1 - c_i$, uniformly sample mode $m \in \{0,\dots,M-1\}$, compute exact full $\Delta U = U(Y) - U(X)$ (including all changed $U_{\text{dc}}$ ladders), accept iff $q_{i,m} - \Delta U \ge 0$. Symmetric (`P_prop(0->1) = P_prop(1->0)`). |
| **Heat & drive (reciprocal reservoir channels)** | $M \in \{4, 6, 8\}$ modes/block (`i64`), fixed sweep attempt budget (`8N` geometric/reaction + `r*N` intracube mixes + `N` conformational flips + `N` local heat exchanges), bounded spatial vents charging/crediting **full** $\Delta U$ (including $D_{ia}$ and any created/extinguished $U_{\text{dc}}$ ladder terms!), and uniform sink cooling; hot & cold starts must converge to identical $T_{\text{eff}}$. |

### 2.4 Roles of `C2-v2` and `C3` in `R3.0`

- **`C1-v2` (Primary Advancement Candidate):** Binary $c_i \in \{0,1\}$, decoupled $D_{ia}$, paired-rung / spatially separated recognition (`A/B`) vs. catalytic gate (`C`), $h(A)=h(B)=0, h(C)=+h_{\text{gate}}$, $J_{\text{coup}} \in \{3, 4, 5\}$.
- **`C2-v2` (Secondary Candidate — Only After `C1-v2` Clears `R3.0a`–`R3.0c`):** Distinct **3-state** model $z_i \in \{-1, 0, +1\}$ with $U_z = \sum_i g(s_i) z_i^2 - J_{\text{coup}} \sum_{ij} \tau(s_i,s_j) z_i z_j + U_{\text{dc}}(X)$ using the symplectic nonfactorized $\tau(s,t)$ above (avoiding binary C2-A's `45%`-active antiferromagnetic dimer!). Target selectivity derives from a unified physical coupling between $(z_u, z_v)$ and the reacting blocks' physical polarity/port axes—never a hardcoded `"++ -> backbone, +- -> transverse"` catalog (`C08`). Explicitly audited for Astra's §5.3 bulk-vs-chain tradeoff ($m/n \approx 1$ vs. $2$).
- **`C3` (Deliberate Positive Calibration Control Only):** Rejected as an advancement candidate by Astra's **Triangle-or-No-Frustration Theorem** (`G3_ASTRA_AUDIT.md` §6: any symmetric species-only sign law on the inherited `2×2×2` lattice either admits the 3-block frustrated triangle `a=(0,2,0), b=(2,2,0), c=(0,4,0)` or factorizes with zero frustration on every loop). Retained strictly as **Fixture `A7`** to verify that the adversarial enumerator catches small-cycle bypasses automatically.

### 2.5 Initial Analytical Exclusion & Numerical Grid (`R3.0`)

Apply analytical exclusions first (reject any tuple with wrong allosteric sign, downhill passive bulk bonds $J_{\text{coup}} \ge J_{\text{bond}}$, or $P_{\text{dimer}} \ge 10^{-3}$), then test:

| Parameter | Grid Values |
| :--- | :--- |
| $A,\; J_{\text{bond}},\; D_{\text{match}}$ | `32, 8, 16` |
| $D_{\text{mis}}$ | `0` (primary), `2` (sensitivity check) |
| $J_{\text{coup}}$ | `2, 3, 4, 5` (strictly `< J_bond`) |
| $h(C) = h_{\text{gate}}$ (so flip cost $2h_{\text{gate}}$) | `4, 5, 6` (`8, 10, 12` quanta per gate) |
| $h(A), h(B), h(D)$ | `{0, 1}, {0, 1}, {0, 1}` |
| $g_{\text{dock}}$ (even integers only!) | `2, 4` |
| Reference bath $T$ | `1.5, 1.75, 2.0` |
| Heat modes $M$ | `4, 6, 8` (matched-temperature comparison) |

---

## 3. Frozen 26-Fixture Adversarial Inventory (`r30.zig` & `R3.1`/`R3.2`)

Every fixture below is frozen into the test suite **before** judging any candidate (original 22 from `G3_ASTRA_AUDIT.md` + 4 new surgical fixtures `T5`, `A13`, `A14`, `K5` from `G3_ASTRA_AUDIT_V2.md`). Harness capacity is sized to **`N <= 256` blocks** (accommodating `100`-block 3D crystals plus reactants, bath, and feed).

| ID | Category | Fixture | Mandatory Quantitative Observation |
| :--- | :--- | :--- | :--- |
| **T1** | `C05` Thermo | Discount–switch–dock–undock & excite–switch–deexcite–reset closed cycles | Exact `0` net reservoir-free heat; $\prod P_{\text{fwd}}/P_{\text{rev}} = 1$. |
| **T2** | `C05` Thermo | Excited join -> passive cut -> thermal re-excitation cycle | Exact energy & probability reciprocity across full `(X, q)` state. |
| **T3** | `C05` Thermo | Third-party spectator discount or paired rung altered by flip/bond/excite | Exact match against brute-force full-delta evaluator (`0` leaks). |
| **T4** | `C05` Symm | Forward join vs. exact reverse unjoin with altered port occupancy | Identical canonical transition-state multiplier $p_{\text{ex}}(X,Y) = p_{\text{ex}}(Y,X)$. |
| **T5** | `C05` Passive | Bare `A-A` passive bond completing a ladder opposite excited `B-B` dimer | Exact full-delta check ($\Delta U = 8 - J - g$); measures coupled passive bond risk. |
| **A1** | `C13` Bypass | Single shared spectator at `(1,2,0)` (`d^2 = 5` to both reactants) + equal-$d^2$ tie | Symmetric tie rejection; zero double-counting; thermal leakage below threshold. |
| **A2** | `C13` Bypass | Explicit 2-block dimer bridge (`Fixture C1-A`) | Conditional activation & net released-product turnover per support block. |
| **A3** | `C13` Bypass | 4 disconnected support rails (`(0,±2,0), (0,0,±2)`) & `C(A,A,A)` star | Independent capture/activation & ambient-soup star exclusion. |
| **A4** | `C13` Bypass | All legal open & closed `3–5`-block graphs (arbitrary eligible ports, mixed welds, shared flanks, diagonal vectors, all exposed rolls) | Exact enumerated maximum functional bypass rate & released yield. |
| **A5** | `C13` Bypass | Inherited `R2.4` 8 shared-flank tetramers & 8 pentamers | Regression against dense disconnected packing. |
| **A6** | `C13` Bypass | Inherited `R2.4` 1-sheet, 2-sheet & 24-block connected weave | Interface and connected-reference controls. |
| **A7** | `C13` Calib | Legal 3-block frustrated triangle (`Fixture C3-A`) & 4-block square | Positive harness calibration (must detect C3 failure immediately). |
| **A8** | `C08` Bypass | Signed dimers (`Fixture C2-A`), permutation-equivalent sequences & gauge-equivalent trees | Phase leakage (`< 1%`) & non-cancellation of internal mutations. |
| **A9** | `C10` Period | Exhaustive `87,380` raw 4-letter periodic words (`p = 1..8`) | Sequence-period bypass audit (explicitly log completed vs. sampled/censored branches). |
| **A10** | `C10` Period | Rolled chains, helices, closed rings, homopolymers & alternating copolymers | Geometric-period & register-degeneracy bypasses. |
| **A11** | `C13` Crystal | Explicit 4-valent 3D crystal (`N <= 100`), truncated `Y`-surface, terraces & single-link dangling defects (`Fixture C1-C`) | Local surface-patch switching without global flip. |
| **A12** | `C13` Split | Permanently active surface beside relaxed capture surface | Division-of-labor bypass check. |
| **A13** | `C13` Bypass | **Double-sided dimer ladder (`Fixture C1-v2-A`):** `C1-C0-A0-A1` + two excited `B-B` dimers at `z=±2` (plus augmented 6–8 block polarity-flanked variants) | Exact `P_11 = 0.01270` (`53.0×`) uncoupled calibration + `g_grad` & 1-rung-per-block saturation tests + auxiliary-matter normalization. |
| **A14** | `C13` Sheet | **`A`-bulk / `C`-edge periodic sheet (`Fixture C1-v2-B`):** dangling `C-C` edge pairs on an `A` sheet | Exact `87.7%` active-bulk calibration + both initial phases, partial loading & capture rails. |
| **K1** | `C05` Relay | Uniform chains (`L = 4, 8, 12, 16, 24`) across fields & `J_coup` | Separate nucleation wait, propagation given nucleation, collapse rate, and reset distribution. |
| **K2** | `C05` Relay | Branched junctions, loops & actual connected reader folds | Graph-dependent hysteresis & reset arrest check. |
| **K3** | `C08`/`C09` | Simultaneous competing targets `A` & `B` + polarity-coupling ablation + all `3L` single-letter swaps | Conserved-inventory `>= 8:1` redirection with winning-rate floor (`>= 16×` background), `>= 40%` viability & substructure composition. |
| **K4** | `C13` Span | Isolated monomer pair vs. primer-plus-monomer substrate | Isolates whether genuine extended substrate/cleft span is required. |
| **K5** | `C05` Reset | **Zero-field reset ring:** 12-block ring (`11` `A/B` + `1` `C`-gate) | Exact `~336` sw reset trap calibration at `J=5, h_C=4, h_relay=0, T=2` vs. `J=3, h_C=5` & `h_relay=1`. |
| **H1** | `C05` Bath | Matched-temperature hot vs. cold baths at `M = 4, 6, 8` | Convergence, reactive-site tails (`h=2..32`), mobile-bath reversal, and `0.95^15` whole-chain survival. |
| **S1–S2** | `C14b` Step | Isolated boundary double-hop (`S1`) + seam-spanning polymer & length-3 stalled zero-mobility chain (`S2`) | Zero scheduling currents, phase-invariant diffusion tensor, exact zero-mobility control. |
| **P1–P3** | `C06`/`C13` | Single-block aperture end-on reptation (`P1`), empty flat/curved/micellar Deamer interfaces (`P2` — run in `R3.0b` too!), unequal competing closed shells (`P3`) | End-on passage, interface bypass exclusion, `10×` load-range fission without coarsening/fusion/suicide. |

---

## 4. Tightened Stage-Gate Roadmap

### Stage 1 (`R3.0`) — Standalone Bond-Conducted Pre-Screen (`proposals/g3_allosteric_lattice/r30.zig`)

No full soup engine is written until **all five tightened gates** pass in the same parameter regime:

1. **`R3.0a` — Causal Connectivity & 6-Unit Span:**
   - Connected `12–24`-block witness achieves `>= 32×` constructive cycle throughput over background.
   - Three matched interventions (each measured both immediately and after re-equilibration to rule out switch memory): (1) remove remote coupling at fixed geometry, (2) physically cut the bond with full energetic & structural accounting, (3) restore coupling as a rescue control.
   - **Pass:** `>= 16×` rate collapse on bond cut, full recovery on rescue, and demonstrated causal span across `>= 6` distinct support blocks (never inspected by the physics kernel).
2. **`R3.0b` — Full Cycle Bypass Exclusion (Including Early Deamer Controls `P2`):**
   - Measure $R_{\text{capture}},\; R_{\text{join}},\; R_{\text{escape}},\; R_{\text{reset}},\; R_{\text{repeat}}$ separately.
   - Score **only** completed, distinct, intact released products leaving a reusable catalyst, normalized by **all** support/fragment/interface matter, with simultaneous confidence bounds across `A1–A12` and `P2`.
   - **Pass:** Zero prohibited class (`1–5` block fragments, dimers, periodic words/rings/helices, 3D crystal surfaces, split capture/active surfaces, or empty/micellar interfaces) achieves the connected witness's selective constructive capability (`C13`).
3. **`R3.0c` — Relay Kinetics, Reset & `C05` Integrity:**
   - Separately report nucleation wait, conditional propagation time, relay-collapse rate, reset initiation & completion (**95th percentile `< 50` sweeps, including censored failures**), idle false activation, catalyst self-cleavage, and silent-control thermal baseline (statistical upper bound, zero false attribution of driven response).
   - Provide an **analytical barrier derivation** alongside measured `L = 4..24` distributions compared against exponential alternatives (never a 5-point curve fit alone).
   - Pass `T1–T4` with exact `0` cycle heat and exact reciprocity.
4. **`R3.0d` — Simultaneous `C08` Redirection & `C09` Robustness:**
   - Two independently accessible competing targets `A, B` present simultaneously under competing supply.
   - Conserved-inventory sequence swap flips $k_A/k_B \ge 8 \to k'_B/k'_A \ge 8$ with **both winning rates above the functional activity threshold** (preventing `0/0` ratio cheats), confirmed after re-equilibration and not explained by encounter geometry alone.
   - Sweep all `3L` single-letter substitutions (`>= 40%` viable) AND demonstrate functional composition of independently viable substructures (`C09`).
5. **`R3.0e` — Unpinned Functional Mobility & Exterior-to-Exterior Escape:**
   - Unpin the actual activated, bonded `12–24`-block witness under representative crowding (`C03` local moves only).
   - Verify complete swept-legal, energetically affordable exterior-to-exterior entry & product escape paths, measure actual probabilities, diffusion tensors, jamming fraction, recontact, and rupture.

---

### Stage 2 (`R3.1`) — Full 3D Lattice Engine, Complete Oracle & Free-Feed Replication

Triggered **only** after `R3.0` passes.

- **Exact `C14b` Sublattice-Colored Stepper (Fixes `G3_ASTRA_AUDIT.md` §9):**
  1. **Derive Full Read/Write Footprint `(R_e, W_e)` First:** Account for `x+4` hop contact shifts, `x+6` bond-induced spectator discount updates, swept-triangle bond checks, and spatial bucket writes before fixing coarse cell width $W$ (minimum $W \ge 2 r_{\text{footprint}} + 2$, with an **even** number of coarse cells along every periodic axis).
  2. **Slot/Bond Ownership + Reversible Color Ordering:** Anchor every spatial proposal to immutable spatial slots or undirected voxel bonds (never a mutable resident list, killing **Fixture `S1`** boundary double-hops!), include null proposals at empty sites, key the counter PRNG by logical event identity, and use a **palindromic or reversal-symmetric color schedule** (e.g., $K_1 \cdots K_8 K_8 \cdots K_1$) with versioned local halo exchanges.
  3. Verify phase-invariant diffusion tensors across bulk, faces, edges, corners, and periodic seams (`S1–S2`).
- **Mandatory Stage-2 Gates (all in ONE frozen common regime, `Section V.5`):**
  1. **`R3.1a` Complete Independent Transition Oracle:** Independent reference predicates (zero code shared with kernel), audits both **accepted and rejected** moves (catches false rejections), executes the **exact reverse transition** checking bit-identical restoration of physical state AND all `M` heat modes, audits every move/heat/reaction channel across `>= 10^5` crowded periodic-seam draws (`0` discrepancies), and verifies `OFF == ON` and `1-thread == multi-thread` replay hashes (`C01`, `C11`).
  2. **`R3.1b` True Event-Based De-Conflated Observers:** Separate `intact`, `parent_contact`, `foreign_contact`, `unwrapped_com_dz`, `first_passage_detach`, `uninterrupted_100sw_isolation`, exact edge attribution (`orig_seed_repair`, `true_tip_ext`, `seed_feed_repair`, `seed_seed_rewire`, `distinct_new_pairs`), and full ancestry contribution matrices (`Section V.4`).
  3. **`R3.1c` Matched-Temperature Thermal Window (`H1`):** Compare `M = 4, 6, 8` at matched driven $T_{\text{eff}}$ (expected post-pulse return drop `~3.86×` at `M=6`, `~9.85×` at `M=8`, while monitoring the `M`-independent immediate race `a/(a+4r)` and thermal inertia). Verify hot/cold convergence, reactive-site tails at `h = 2, 4, 8, 12, 16, 24, 32`, `>= 90%` mismatch departure, `>= 90%` mobile single-excitation tip retention (continuous 500-sw tracking), **`< 5%` mobile-bath product reversal** (`4,096` trials, confidence-bounded), AND whole-chain survival across `L >= 12–16` edges.
  4. **`R3.1d` Free-Feed Replication & Encounter Decomposition (`Section V.3`):** Measure `r/96` stationary compatibility, rotational sampling `1 - (1 - r/24)^m`, mismatch occupancy `f_w`, and full encounter-to-released-product yield starting from an isolated template/catalyst in unassisted free feed (**no pre-staged arcs**). Require multi-step free-feed elongation (`L >= 12`), clean release, and `gen >= 2` daughter activity.
  5. **`R3.1e` Supply-Conditioned Heritable Information & `C10` Controls (`C07`, `C10`):** Coexistence of `>= 2` distinct lineages with positive supply-conditioned mutual information over shuffled controls, plus matched-resource competition against all 4 homopolymers, period-2/3 alternators, composition-matched shuffles, and short parasites (separating invasion from rarity vs. resource depletion).
  6. **`R3.1f` Ecological Throughput (`C14a`, `C14b`):** Measure sweeps/s $S$ at ecological $N$ and physical sweeps/generation $G$, verifying exact wall time
     $$t_{\text{wall}} = \frac{N_{\text{generations}} \cdot G}{S}$$
     fits `>= 100–1,000` generations in minutes–hours on one machine, plus linear thread scaling across bounded halos.

---

### Stage 3 (`R3.2`) — Soft Lattice Shells & Compartment Ecological Tension (`C06`, `C10`)

Triggered **only** after Stage 2 passes—and **any** new shell-forming interaction added to $U(X)$ must stay within `C12`'s constant budget and **reopen affected Stage 1–2 thermal, catalytic, and Deamer-bypass gates**:

- **Explicit Membrane Mechanism Required (Not Hand-Waved):** Before coding Stage 3, freeze a local amphiphilic/curvature potential on the unified 4-letter alphabet explaining why shell units prefer a finite hollow surface over a flat sheet, thick crystal, or collapsed aggregate.
- **Honest Shell Capacity & Ecological Budget (`G3_ASTRA_AUDIT.md` §10.2):**
  - Tight cubic lattice capacity check: a `5×5×5` block shell (`98` shell blocks) holds only `27` interior sites (too small for two `16`-block composites); a `6×6×6` shell (`152` shell blocks) holds `64` interior sites; a `7×7×7` shell (`218` shell blocks) holds `125` interior sites.
  - Therefore `30–50` non-colliding viable compartments require **`N ≈ 10,000–16,000` blocks** (or explicitly verified open-lattice packing witnesses)—budgeted jointly with `R3.1f` throughput and `C14b` multi-core/GPU parallelism.
- **Mandatory Stage-3 Gates (`P1–P3`):**
  1. **`R3.2a` Selective Permeability & `P1` Reptation Audit:** Verify monomer/fuel import faster than passive shell decay, retention of internal `L >= 12` composites, explicit quantification of end-on axial chain passage through single-block apertures (`P1`), and reproductive suppression of identical-microstate 1-block parasites where passive physical exclusion is impossible.
  2. **`R3.2b` Heredity-Coupled Fission & `10×` Anti-Suicide Range (`P3`):** Beyond area feasibility ($v \le 1/\sqrt{2} \approx 0.7071$), demonstrate actual local-move neck formation, scission, resealing, and viable content partitioning across a **`4×` to `10×`** internal catalyst-load range with unequal competing shells—ruling out flat-sheet escape, Ostwald coarsening, fusion, permanent dumbbells, rupture leakage, empty fission, daughter starvation, and Zwicker host suicide.
  3. **`R3.2c` Ecological Yield (`Section V` / `C10` / `C13`):** In the single frozen common regime, evaluate the final ecological metric:
     $$Y = \frac{\text{newly assembled, released, reproductively active descendants}}{\text{initial material} \times \text{elapsed physical time}}$$
     confirming sequence-heterogeneous compartmentalized lineages persist against or invade naked short mutants, dimers, homopolymers, and periodic repeats—after subtracting all 8 Deamer interface controls (`P2`).

---

## 5. Implementation Entry Point (`Stage 1`)

1. Stage 0 is frozen and committed (`G3_PLAN.md`, `G3_ASTRA_AUDIT.md`, `G3_ASTRA_AUDIT_V2.md`).
2. Implement **`proposals/g3_allosteric_lattice/r30.zig`** covering all 26 frozen fixtures (`T1–T5`, `A1–A14`, `K1–K5`, `H1`, `S1–S2`, `P1–P3`) and gates `R3.0a`–`R3.0e`, wired into the `olive` CLI as `olive run g3_allosteric_lattice r3_0`.
