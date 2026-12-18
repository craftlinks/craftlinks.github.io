# Verdict — ITERATE R3.0 FIRST

**G3 v2.2-STAR fails independent Stage-1 verification. Do not authorize R3.1 yet.**

I reproduced the published results, constructed three stronger bypasses, independently replicated the conformational kinetics, and tested fully mobile variants. The underlying Hamiltonian remains promising, but the claimed five-gate pass is untenable.

The decisive finding is a **12-block, two-B-dimer reader achieving 63.16% joins at 50 sweeps, versus W20’s 53.4%, with over three times its yield per block.**

No files were edited. All additional simulations were performed in memory.

## 1. Reproduction

The existing binary ran successfully.

```sh
./zig-out/bin/olive run g3_allosteric_lattice v2_2
```

| Measurement | Published | Reproduced |
|---|---:|---:|
| W20 Join@50 | 53.4% | 53.4% |
| W20 Join@200 | 95.8% | 95.8% |
| Gate cut | 3.4% | 3.4% |
| Mid-arm cut | 19.0% | 19.0% |
| Silent | 1.0% | 1.0% |
| Reset mean / p95 | 4.4 / 10 | 4.4 / 10 |
| Three-cycle completion | 171/200 | 171/200 |
| C09 | 39/60 | 39/60 |
| H1 | 30/2048 | 30/2048 |
| Accepted mobility hops | 6,196 | 6,196 |

The independent implementation also reproduced W20’s exact 267/500 and 479/500 join counts, reset mean of 4.39248, and 6,196 mobility hops using the original random stream.

The numbers are reproducible. Their interpretation is the problem.

## 2. Constructive falsification of R3.0b

I searched for ways to make the polarity flanks themselves participate in recognition. This eliminates much of W20’s structural overhead.

### Results

All competitors use STAR parameters, 200-sweep preparation, the same fixed-geometry kinetic protocol, and count auxiliary matter in their denominators.

| Structure | Support + aux | Exact equilibrium \(P_{11}\) | Join@50 | Yield/block |
|---|---:|---:|---:|---:|
| W20 published | 20+12 | 3.23% | 53.40% | 0.01669 |
| W20 independent, 5,000 trials | 20+12 | 3.23% | 54.84% | 0.01714 |
| **Two B dimers** | **8+4** | **9.93%** | **63.16%** | **0.05263** |
| **Complementary flank dimers** | **6+4** | **36.41%** | **87.38%** | **0.08738** |
| **Direct-docking A sheet** | **14+8** | **19.67%** | **88.46%** | **0.04021** |

Each competitor was tested over 5,000 trials with explicit geometry and recognition reconstruction. Their respective 95% Wilson intervals are 61.81–64.49%, 86.43–88.27%, and 87.54–89.32%.

These are decisive failures of the published join-based comparison. Full-cycle competitive superiority remains to be measured for every structure, including W20.

### Counterexample A — 12 blocks, exclusively B-dimer cofactors

For each \(x\in\{0,2\}\), construct the following.

| Block | Position | Orientation |
|---|---|---|
| Reactant B | `(x,0,0)` | `R_XY` |
| Gate C | `(x,2,0)` | `R_ZY` |
| Negative flank A | `(x,2,-2)` | `R_XZ` |
| Positive flank D | `(x,2,2)` | `R_XZ` |
| Rear support A | `(x,4,0)` | `R_XY` |
| Lower auxiliary B | `(x,2,-4)` | `R_XZ` |
| Rear auxiliary B | `(x,6,0)` | `R_XY` |

Bond each C to its A and D backbone flanks and its rear A through `+Y`. Bond the two negative flanks together along X, the two rear A blocks along X, and each auxiliary row into a B-B dimer.

Excite the free `-X` backbone port of the first B in each dimer.

All covalent edges have \(d^2=4\). Both gates have positive polarity. Each gate receives two directly driven neighbors. Both B dimers qualify for saturated paired-rung docking.

**Result — 3,158/5,000 joins, using just two cofactor excitations.**

This beats W20 by 1.18× raw and 3.15× per block against the published baseline.

### Counterexample B — 10-block six-membered support ring

Take the preceding geometry, remove the rear A row and rear primer, replace the D flanks with B, connect those B flanks along X, and dock an A-A dimer at `z=+4`.

The resulting support is a six-membered `A-C-B-B-C-A` ring. Both gate neighbors are now directly driven.

The exact conformational energy relative to the all-relaxed state is

\[
\Delta U
=8\sum_C c_i-4\sum_{\rm docked}c_i
+8N_{\rm disagree}.
\]

The all-active and all-relaxed states have equal energy. The exact joint gate activation probability is 36.41%.

**Result — 4,369/5,000 joins, 5.24× W20’s published yield per block.**

### Counterexample C — direct `R_YZ` sheet docking

Retain the negative-flank A rail and B dimer of Counterexample A. Replace the rear support row with two three-block A columns at `y=4,6,8`, `z=0`, oriented `R_YZ`. Connect their ends using two `R_XY` A blocks at `y=10`.

Dock complementary B trimers directly at `z=+2`, exciting the outward transverse port of each middle B.

**Result — 4,423/5,000 joins.**

This exposes the weakness of the published A14d fixture. Its B chain docks at the remote edge of a sheet whose interior transverse ports are occupied ([r30.zig:1638–1649](proposals/g3_allosteric_lattice/r30.zig#L1638)). That geometry substantially handicaps the adversary.

### Update-order sensitivity

I also changed the conformational proposal schedule.

| Schedule | W20 | 12-block | 10-block |
|---|---:|---:|---:|
| Random permutation per sweep | 45.06% | 54.24% | 82.56% |
| Uniform sampling with replacement | 29.83% | 41.12% | 73.72% |

These independent 10,000-trial controls preserve the bypass ordering. The absolute kinetic rates depend strongly on scheduling.

## 3. C05 and implementation audit

### What appears correct

| Function | Finding |
|---|---|
| `tryFlipConfFast` | Correct conditional energy difference for fixed rung weights. |
| `computeRecognitionContacts` | Mutual unique-nearest matching and symmetric tie rejection are correct for STAR's `D_mis=0`. |
| `paired_rung_block_cap` | Correct Boolean saturation at eight quanta per eligible support block. |
| `barrierShift` | Symmetric under endpoint exchange and independent of excitation bits. |
| `tryBondExchange` | Charges the full recomputed potential difference in both directions. |
| `tryToggleExcitation` | Internal and external energy bookkeeping is algebraically consistent. |

For the fast flip, the required expression is

\[
\Delta U=-2h_ix_i+2Jx_i\sum_j\tau_{ij}x_j-w_i\Delta c_i,
\]

which agrees with [model.zig:830–850](proposals/g3_allosteric_lattice/model.zig#L830).

I found **no intrinsic perpetual-motion cycle** in these elementary transition functions under their stated preconditions.

There are nevertheless several serious problems.

### Critical — T5 does not establish universally uphill passive bonding

The published reasoning assumes the largest possible docking benefit of a passive bond is 16. The saturation is per block, so that assumption fails.

**Counterexample 1.** Put two active A blocks opposite an active, bonded B dimer. Give both sides at least one excitation on a port other than the proposed bare bond.

Completing A-A activates the rung in both support/substrate directions. Four blocks gain eight quanta each.

\[
\Delta U=22-4-32=\boxed{-14}.
\]

**Counterexample 2.** Even completely unexcited bonding endpoints can generate a downhill passive bond.

Use `R_XY` throughout, with equal conformations.

- A at `(0,0,0)`
- A at `(2,0,0)`
- Excited B at `(1,2,0)`
- A at `(0,2,2)`

Initially B has a symmetric recognition tie between the first two A blocks. Form a passive diagonal bond from the first A’s `+Y` port to the fourth A’s `-Y` port.

The tie disappears. B acquires its 44-quantum backbone discount.

\[
\Delta U=22-4-44=\boxed{-26}.
\]

The full energy evaluator should account for both transitions correctly. The defect is the proposed safety argument. These cases reopen the passive-condensation audit.

### High — incomplete thermodynamic certification

- `runG3V22Certified` runs the STAR T5 example but does not execute T1–T4.
- `runTSuite` uses earlier parameter configurations and predominantly uncapped rungs ([r30.zig:47–271](proposals/g3_allosteric_lattice/r30.zig#L47)).
- The fast-flip unit test uses `h_gate=6`, whereas STAR uses 4.
- The supposedly independent oracle shares `computeRecognitionContacts` with production code.
- T2 forces both barrier shifts to zero and uses external re-excitation. It demonstrates ledger closure for that sequence, without proving the full reciprocal probability cycle.
- `refreshThermalBath` replaces a randomly selected heat mode without recording the energy change in the reservoir ledger ([model.zig:1022–1032](proposals/g3_allosteric_lattice/model.zig#L1022)).
- Rejected forward bonds and removed bonds can leave stale `partner_port` values. They are currently ignored when `partners == NONE`, but prevent canonical bit-exact restoration of raw block state.

The thermal refresh is a legitimate controlled-bath approximation for a conditional experiment. It cannot certify the closed-loop driven system.

### High — proposal and observer bias

The certified benchmark visits support blocks in ascending storage order and omits the reactants from conformational updates. It then proposes exactly the desired reaction once per sweep.

This differs from the frozen uniform-proposal law. Fixed-order composition also lacks general sweep-level reversal symmetry.

The reported `Gate@eq` counts `barrierShift == 0`, which conflates gate activation with polarity compatibility. Consequently, the mismatched target's reported zero does not establish that its gates were inactive.

## 4. W20’s reset is externally imposed

This is the most serious observer defect.

W20 has two six-block primers with six excitations ([r30.zig:947–966](proposals/g3_allosteric_lattice/r30.zig#L947)).

The actual reaction consumes neither primer. After a successful join, the benchmark directly writes every auxiliary excitation to false ([r30.zig:1686–1695](proposals/g3_allosteric_lattice/r30.zig#L1686)).

It then measures the first sweep on which the two C gates are both relaxed.

I replayed the same 479 successful trials with and without that intervention.

| Reset measurement | Forced clearance | Primers retained |
|---|---:|---:|
| First two-gate-off mean | 4.39 sw | 5.03 sw |
| First two-gate-off p95 | 10 sw | 13 sw |
| Active recognition blocks at first crossing | 0.19/12 | **9.20/12** |
| Active recognition blocks after 50 sw | 0.08/12 | **9.59/12** |
| All 20 support blocks ever relaxed within 50 sw | 479/479 | **7/479** |

The retained-primer experiment demonstrates why the two-gate observer is inadequate. A transient gate fluctuation can satisfy it while the recognition machinery remains heavily activated.

### Missing energy

The six primer excitations contain two discounted backbone excitations and four undiscounted transverse excitations.

\[
E_{\rm primer}=2(88-44)+4(88)=440.
\]

For \(K\) active recognition blocks, manually clearing the primers changes the potential by

\[
\Delta U_{\rm clear}=-440+8K.
\]

That removes **344–440 quanta** without an accountant or reservoir transaction.

The recurrent benchmark additionally calls `removeBond(0,1)` and reinstates the same reactants and primer excitations manually ([r30.zig:1737–1763](proposals/g3_allosteric_lattice/r30.zig#L1737)).

Therefore, the 171/200 three-cycle result measures repeatability under external reconstruction. It establishes no autonomous product turnover.

**W20 currently requires a separate excited cofactor system.** The reacting B-B pair occupies a different location and cannot directly supply the existing paired-rung excitation pattern. A self-templated elongation geometry would require a new constructive demonstration.

## 5. What happens when everything is unpinned?

The shipped mobility experiment calls `buildW20(..., false)`, moves the reactants away, pins them, and samples support hops alone ([r30.zig:1847–1879](proposals/g3_allosteric_lattice/r30.zig#L1847)).

Its single final squared displacement is insufficient to estimate a diffusion coefficient reliably.

I independently implemented local hops, rotations, excluded volume, swept geometry, recognition recomputation, docking energies, and conformational dynamics. After the same fixed preparation, I released all 34 blocks and attempted one hop and one quarter-turn per block per sweep, followed by flips and the target reaction.

| Experiment | Join@50 |
|---|---:|
| Fixed replay | 267/500 — 53.4% |
| All mobile, hops only | 12/500 — 2.4% |
| **All mobile, hops and rotations** | **12/2,000 — 0.60%** |
| All mobile, gate cut | 0/2,000 |
| Mobile throughout preparation | 0/500 |

In the 2,000-trial intact experiment, nine of twelve successes occurred in the first sweep. The mean number of rung-eligible support blocks fell from 12 to 0.465 by sweep 50 in continued trajectories.

The mobile 12-block, 10-block and sheet competitors achieved 0.60%, 1.05% and 1.50%, respectively, under the same schedule.

These are independent finite-system stress tests. They omit crowding, free-feed replenishment, competing bond reactions and the complete driven reservoir. They do not predict equilibrium soup throughput or establish a precise mobile intact/cut ratio.

They do establish that the published separation cannot safely be extrapolated to mobile operation.

## 6. Remaining certification defects

| Gate | Independent verdict | Reason |
|---|---|---|
| R3.0a | **FAIL** | No demonstrated remote causal span, coupling-only intervention or rescue. |
| R3.0b | **FAIL** | Three constructive bypasses and no released-product accounting. |
| R3.0c | **FAIL** | Forced primer clearance, inadequate reset observer, incomplete STAR thermodynamics. |
| R3.0d | **INCOMPLETE** | Separate target assays, favorable mutant target selection, no modular composition test. |
| R3.0e | **FAIL** | Functional mobile witness never tested by the shipped benchmark. |

Additional findings:

- **Connectivity:** In 5,000 matched-seed trials, disconnecting the crown alone reduced W20 from 54.84% to 53.46%. Two disconnected arms retain approximately 97.5% of its join performance.
- **Hazards:** The published 22.1× is a ratio of cumulative hazards inferred from endpoint probabilities. It does not establish a constant instantaneous hazard ratio or constructive cycle throughput.
- **A4/A9:** The former samples selected ladders. The latter enumerates words and counts polarity patterns. Neither exhaustively evaluates corresponding physical bypass performance.
- **A11:** The reset observer reads blocks 2 and 3. The actual crystal gates are blocks **27 and 39**. Several failed bond constructions are silently discarded.
- **C09:** The implementation uses 40 trials and a 30% hit threshold after selecting a compatible target. The adjacent heading claims 50 trials and 35%.
- **H1:** The assay adds 66 quanta to a bare B-B pair and tests heat-mode thresholds without executing reverse chemistry. W20’s actual undocked, aligned, relaxed-reactant join releases \(176-18=158\) quanta. The reported 80.1% chain survival is an independence extrapolation.
- **Escape:** The advertised eight-step escape belongs to the W16 test, not the certified W20 run.

These violate the evidence requirements in [G3_PLAN.md §4](G3_PLAN.md#L137), especially the requirement to score distinct released products from a reusable catalyst.

## 7. Decisive next experiments

Proceed in this order.

1. **Freeze the three counterexamples as permanent fixtures.** Include both passive-bond counterexamples, crown disconnection, shared-flank variants, periodic extensions, and matched excitation-budget comparisons.

2. **Eliminate externally reconstructed cycles.** Route every excitation, cleavage, thermal exchange and reservoir transaction through exact accounting. Prohibit manual primer clearing during scored operation. Require genuine product escape and a subsequent independently captured reaction.

3. **Run an autonomous cofactor test before building R3.1.** Compare retained primers, physically consumed primers, and a growing strand supplying its own docking excitations. Track primer occupancy, recognition-state relaxation, return to baseline responsiveness, and censoring.

4. **Replace the current observer.** Score distinct intact escaped products per total material per sweep. Measure simultaneous target competition, catalyst self-cleavage, background, capture, escape, repeat and reset separately.

5. **Reopen the common STAR parameter regime.** Run independent T1–T5 verification, actual reverse events, hot/cold convergence, reciprocal randomized scheduling, mobile controls and representative crowding. Require simultaneous confidence bounds against every adversarial fixture.

6. **Apply a strict pivot criterion.** If the small directly docked flank ring continues to equal or outperform extended readers on autonomous selective turnover, abandon the present binary ferromagnetic reader architecture. Its local gate law has then failed to establish the required extended structural leverage.

---

**Bottom line:** G3’s elementary energy accounting is substantially better than the Stage-1 evidence suggests, but the architecture currently rewards compact directly activated readers, and W20 depends on externally maintained geometry and cofactor clearance. Those are fundamental C05/C13 problems. Repair and falsify them at R3.0 before investing in R3.1.