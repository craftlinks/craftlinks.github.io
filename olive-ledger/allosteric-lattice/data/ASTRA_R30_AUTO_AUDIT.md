# Independent audit — G3 Stage 1

**Verdict: Stop G3 and do not build R3.1. The engineering decision is justified, although the claimed scientific no-go theorem is stronger than the evidence.**

**My recommendation is (b) — implement and empirically test Proposal H, Voxel-Fold, beginning with its 3D mobility and compartment physics.**

I reproduced the existing binary successfully, independently enumerated the conformational equilibria, and checked a new geometric counterexample. No files were edited. I did not rebuild the executable or rerun the Zig unit tests.

## 1. Reproduction

```sh
./zig-out/bin/olive run g3_allosteric_lattice r30_auto
```

Exit code `0`. Every printed measurement matched [R30_AUTO_RESULTS.md](proposals/g3_allosteric_lattice/R30_AUTO_RESULTS.md).

| Structure | Fixed Join@50 | Yield/block | Mobile Join@50 | Escaped@150 |
|---|---:|---:|---:|---:|
| W20 | 26.70% | 0.00834 | 0.80% | 0/500 |
| W20 no-crown | 29.60% | 0.00925 | — | — |
| W20 gate-cut | 1.90% | 0.00059 | 0.00% | 0/500 |
| A · Two dimers | 42.30% | 0.03525 | 2.20% | 1/500 |
| **B · Six-ring** | **76.80%** | **0.07680** | 2.80% | **5/500** |
| C · Direct sheet | 69.90% | 0.03177 | **5.60%** | **8/500** |
| Self-consuming 18 | — | — | 1.20% | 0/500 |

The fixed-geometry **9.2× per-block advantage** is real and substantial. Removing W20's crown also leaves its performance essentially unimpaired, further undermining the supposed necessity of an extended connected reader.

## 2. Code audit

| Item | Verdict | Finding |
|---|---|---|
| Stale `partner_port` | **Pass** | Both endpoints are cleared on removal, successful reverse exchange and rejected forward exchange. Rejected reverse exchange restores both pointers. |
| Independent recognition oracle | **Partial pass** | Separate candidate enumeration and tie resolution are correct. Both implementations still share geometric predicates, port axes and essentially the same matching algorithm. |
| A11 gate indices | **Pass, narrowly** | The reset observer now reads 27 and 39, consistent with the crystal construction. Silently discarded bond-construction failures remain. |
| Counterexamples A/B/C | **Pass** | Correct geometry, orientation, polarity, excitation placement and saturated rung accounting. Independently reproduced all three equilibrium probabilities. |
| T5a/T5b | **Pass** | Both are legitimate downhill passive-bond counterexamples. |
| Uniform sampling | **Pass for conditional kinetics** | Random sampling with replacement removes the ascending-index bias. The complete sweep still has a prescribed operator order and privileged target reaction. |
| Self-consuming reader | **Valid fixture, weak test** | Genuine consumption of both excitations. The particular geometry barely communicates activation to its gates. |
| Unpinned mobility | **Valid stress test** | Every block is mobile after preparation. Chemistry and product scoring remain heavily restricted. |
| Complete STAR T1–T5 | **Fail** | The new suite omits T2 and T4. T3 changes barrier parameters and checks resulting energy, without independently adjudicating attempted transitions. |

Relevant implementations are in [model.zig](proposals/g3_allosteric_lattice/model.zig#L501), [r30.zig](proposals/g3_allosteric_lattice/r30.zig#L1696) and [r30_auto.zig](proposals/g3_allosteric_lattice/r30_auto.zig#L268).

### Thermodynamics

The reproduced T1 cycles return zero net heat, and T3 reports zero discrepancies across 10,000 draws.

Both passive counterexamples are sound:

- **T5a:** \(22-4-4(8)=-14\).
- **T5b:** \(22-4-44=-26\).

These invalidate universal uphill passive bonding. Whether they produce macroscopic condensation remains untested.

Two inherited certification problems also survive. The [thermal refresh](proposals/g3_allosteric_lattice/model.zig#L1112) overwrites heat without reservoir accounting, and the quoted [1.46% H1 reversal rate](proposals/g3_allosteric_lattice/r30.zig#L1883) comes from an artificial 66-quantum threshold experiment. An aligned, undocked STAR join can release 158 quanta. The H1 number should be retired as evidence of actual product survival.

## 3. Two new independent findings

### A. Two published equilibrium probabilities are wrong

The [fixed comparison](proposals/g3_allosteric_lattice/r30_auto.zig#L523) prints the literal string `"3.23%*"` for every W20 variant.

I independently enumerated all support conformations using the STAR energy relative to the relaxed state,

\[
\Delta U=\sum_i(2h_i-w_i)c_i+8N_{\rm disagree},
\]

with \(w_i=8\) for rung-eligible blocks.

| Structure | Reported \(P_{11}\) | Independent \(P_{11}\) |
|---|---:|---:|
| W20 | 3.23% | 3.23249% |
| W20 no-crown | 3.23% | **3.17290%** |
| W20 gate-cut | 3.23% | **0.02755%** |
| A | 9.93% | 9.92802% |
| B | 36.41% | 36.41047% |
| C | 19.67% | 19.67063% |
| Self-consuming 18 | Unreported | **0.00436%** |

The corrected numbers strengthen the conclusion that the local gate connections matter and the remote crown contributes very little.

### B. The four-block illumination ceiling is false

The [scientific conclusion](proposals/g3_allosteric_lattice/R30_AUTO_RESULTS.md#L62) claims two reacting-tip excitations can illuminate at most four support blocks.

`computeEnergy` permits recognition on **both transverse ports**. Saturation applies per support block.

I independently checked a connected 16-support-block counterexample in memory:

- Keep the two reacting B-B dimers along X, with only their joining tips excited.
- Place four-block A rails at both \(y=-2\) and \(y=+2\), parallel to the substrate.
- Put the two `R_YZ` C gates at \((0,0,2)\) and \((2,0,2)\), with A and D flanks along Y.
- Connect each rail to its corresponding flank row through an `R_ZY` bridge at \((-2,\pm4,2)\).

This gives eight unique recognition contacts, four qualifying rungs and **eight directly illuminated support blocks**. All excitation disappears on ligation. The geometry satisfies the exclusion, bond-length and port constraints.

Its independently enumerated \(P_{11}\) is 0.04028%, versus 0.00089% without excitation. It remains a poor catalyst, but it disproves the asserted bound.

The shipped [18-block reader](proposals/g3_allosteric_lattice/r30_auto.zig#L202) is particularly weak. Its equilibrium gate probability increases only from 0.00373% to 0.00436% upon excitation. Its 1.20% mobile Join@50 is also comparable to the 1.21% background probability from 50 continuously eligible \(2^{-12}\) attempts. A matched mobile silent control is needed to attribute catalytic activity.

## 4. Is §7.6 scientifically airtight?

**No. The strict criterion remains unmeasured.**

[§7.6](proposals/g3_allosteric_lattice/ASTRA_R30_AUDIT.md#L299) explicitly requires dominance on **autonomous selective turnover**.

The [mobile assay](proposals/g3_allosteric_lattice/r30_auto.zig#L591) establishes first-product performance under initially prepared geometry. Several distinctions matter:

- **Capture:** All structures receive 200 sweeps of fixed preparation. Reactants begin aligned.
- **Chemistry:** Only the designated `(0,1)` bond can react or reverse. Scaffold cleavage, competing reactions, passive exchange and fresh substrate capture are absent.
- **Escape:** A single distance measurement at sweep 150 excludes support blocks but ignores auxiliaries. Sustained separation and recontact are unmeasured.
- **Reset:** Mobile `AllOff` includes unsuccessful trials. High relaxation can simply reflect disassembly or loss of docking.
- **Comparability:** The self-consuming arm produces a tetramer, the others dimers. Excitation budgets and preparation differ.
- **Statistics:** B versus W20 gives 5/500 versus 0/500 escapes, two-sided Fisher exact \(p=0.0619\). The sheet's 8/500 versus zero is stronger, \(p=0.0076\), before multiplicity adjustment.

Neither repeated turnover nor simultaneous selectivity was measured.

Likewise, R2.4 falsified five candidate laws. It did not prove impossibility for every bounded spatial interaction.

Nevertheless, [G3_PLAN.md §4](G3_PLAN.md#L137) requires affirmative evidence across all five gates before advancing. W20 has failed that burden decisively. There is no compelling reason to spend another round trying to certify it.

## 5. The highest-value next step

### Choose **(b) — Proposal H, Voxel-Fold**

The accumulated evidence points toward a different experimental priority.

| Campaign | Established lesson |
|---|---|
| [F](proposals/f_phonon_matter/LAB5.md) | Carefully aimed mechanical assistance disappears under realistic noisy arrivals. |
| [D](proposals/d_tensegrity_25d/RELEASE.md) | Energy-consistent release improves short-product separation, yet 2,816 chambers produced no complete target complement. |
| [J](proposals/j_photon_loom/FOLLOWUP.md) | Tiny optical structures compete effectively with elaborate cavities. |
| [G-Ext](proposals/g_ext_chiral_rings/R24_RESULTS.md) | Supplied-gap closure is excellent. Free encounters, sustained separation and mobile pores remain serious failures. |
| G3 | Cooperative activation exists, but compact direct docking wins and mobile geometry collapses. |

Olive repeatedly demonstrates useful isolated physical effects. Its outstanding problem is making **extended, mobile, persistent geometry contribute constructively under realistic transport**.

[Proposal H](proposals/h_voxel_fold/BRIEF.md) is the highest-information experiment because it directly tests three unresolved dependencies together:

- **C03:** Non-crossing, genuinely mobile 3D polymers.
- **C06:** Deformable compartments with differential permeability.
- **C14a:** Affordable relaxation and diffusion at ecological scale.

Its existing three-bead catalytic hinge is already suspect under C13. Treat that as a falsifiable negative control.

I would reject a fresh G4 design at this point. A mechanical cleft still depends on precisely the folding, accessibility and mobility properties that H can measure. Proposal I revisits Ising arrest, K introduces continuum-interface and stiffness problems, and L incurs explicit-solvent costs plus the membrane desolvation bypass. Consolidation is worthwhile, but the missing 3D measurements have greater immediate decision value.

## 6. Concrete next-step blueprint — H0

**Hypothesis:** A strictly local 3D bond-fluctuation substrate can sustain mobile folded polymers and selectively permeable, deformable enclosures within Olive's computational budget.

Implement one headless Zig pre-screen. Freeze the following proposed acceptance criteria before collecting results.

| Experiment | Falsifiable acceptance criterion |
|---|---|
| **H0.1 — Geometry** | Exact 108-vector BFM table. Zero crossing, piercing or inverse-legality discrepancies over \(10^6\) adversarial and randomized proposals. |
| **H0.2 — Mobility** | Measure \(D(L)\) and relaxation for \(L=4,8,12,16,20,32\), including folded and crowded controls. Require no evidence of exponential arrest and fewer than 5% immobilized L20 chains within the observation window. |
| **H0.3 — Compartments** | Compare H-P and H-P-P-P amphiphiles. Require spontaneous hollow enclosure formation, monomer transit before structural decay, and at least 90% retention of L15–20 cargo over ten median monomer-transit times. Measure dimer leakage and parasite entry independently. |
| **H0.4 — Constructive bypass** | Compare three-bead hinges, unfolded chains, periodic chains and heterogeneous folded L20 structures at equal material and drive. Require a reproducible advantage in distinct released products per material per sweep. |
| **H0.5 — Scale** | Benchmark actual 64³ and 128³ populations, including at least 200 L20 composites or 30 compartments. Reject candidates whose measured physical timescales already preclude C14a. |

One correction before implementation: H's proposed P3 crossing example intersects at **\((1,0.5,1)\)**, rather than the coordinate printed in its brief.

Enforce [CONSTRAINTS.md §V](CONSTRAINTS.md#L345) from the first experiment, including observer-independent hashes, exact accounting, hot/cold controls, unseeded turnover, silent controls and free-feed-only replication claims.

**Decision rule:** Kill H immediately if geometry, mobility or differential permeability fails. Advance to heredity-coupled membrane growth and fission only if those foundations survive in one common regime. Reject the hinge mechanism independently if trimers match its productive throughput.

That is the experiment I would fund next. It resolves a prerequisite shared by almost every credible Round 6 architecture, including any eventual mechanical G4.