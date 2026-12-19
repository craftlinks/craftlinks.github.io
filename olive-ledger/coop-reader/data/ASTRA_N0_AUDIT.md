# Proposal N — Independent post-run audit

**Verdict: Uphold the kill. Reject the claimed kernel pass. Retain the BFM engine after a topology repair. Do not accept the purported 6.75-bit thermodynamic boundary.**

The most important new finding is that **prepared complexes actually do facilitate ligation, but splitting the reader into two independent eight-mers preserves nearly all of that advantage.** This is a more fundamental problem for N than the reported melting cliff.

I also found a genuine C03 violation, reproduced it in the reported mobility experiment, and independently tested a correction to the F-alignment problem.

I audited commit `e0a2478` against [R6_ASTRA_VERDICT.md](proposals/r6_design/R6_ASTRA_VERDICT.md) and [CONSTRAINTS.md](CONSTRAINTS.md).

## 1. Executive scorecard

| Frozen gate | N0 | N0-Stack | Independent assessment |
|---|---|---|---|
| N0.1 — Geometry and reversibility | **FAIL** | **FAIL** | Contact piercing, incomplete oracle, insufficient active replay |
| N0.2 — Mobility | **FAIL** | **Partial** | The 1.64× result is real. Functional length scaling and aggregate tests remain incomplete |
| N0.3 — Selective ligation | **FAIL** | **FAIL** | No demonstrated productivity advantage, inadequate event power |
| N0.4 — Extended cooperation | **FAIL** | **FAIL** | Independent prepared split-reader experiment exposes a direct bypass |
| N0.5 — Product release and reuse | **Incomplete** | **Incomplete / FAIL at stronger binding** | Prepared release reproduces. Autonomous reuse remains unverified |
| N0.6 — Common-regime feasibility | **Incomplete** | **Incomplete** | Excellent raw throughput, zero exchanges in the timed benchmark |
| **Overall** | **KILL** | **KILL** | Neither qualifies for escalation |

The conclusions in [N0_RESULTS.md](proposals/n_coop_reader/N0_RESULTS.md) and [FINDINGS.md](proposals/n_coop_reader/FINDINGS.md) are directionally useful, but several PASS labels and causal claims need correction.

---

## 2. Kernel audit

### 2.1 `acceptPow2` — PASS within the implemented energy range

[world.zig, lines 52–63](proposals/n_coop_reader/world.zig#L52)

The implementation correctly consumes complete 64-bit zero words followed by the required number of low-order zero bits.

Under the usual unbiased-random-bit model,

\[
P(\mathrm{accept})=
2^{-64\lfloor\Delta U/64\rfloor}
2^{-(\Delta U\bmod64)}
=2^{-\Delta U}.
\]

The exact-multiple-of-64 case is handled correctly. There is no floating-point threshold truncation.

I also inspected [src/core/prng.zig](src/core/prng.zig). The integer range reduction and exchange prefactor are appropriate.

One qualification is that the underlying PRNG has finite state. The comments claiming exact probabilities for *arbitrary* positive integers extend beyond what a finite-state generator can literally guarantee. This has no practical consequence for N's present energy differences.

### 2.2 `tryHop` — PASS for the tested BFM geometry

[world.zig, lines 406–473](proposals/n_coop_reader/world.zig#L406)

The leading-face occupancy test, periodic wrapping, covalent validity checks, contact validity checks, and incremental energy update are internally consistent.

I independently enumerated the six symmetry-reduced BFM vector classes, their 22 legal directed axial-hop cases, and potential intersecting stationary BFM edges using a separating-axis calculation.

**Result: zero swept-edge intersections with sterically admissible stationary endpoints.**

The omission of a per-hop neighborhood crossing scan is justified for this particular vector set and move family.

This conclusion depends on starting from a valid, noncrossing configuration. The contact-creation bug below violates that prerequisite.

### 2.3 `tryContactToggle` — Energy PASS, geometry FAIL

[world.zig, lines 475–513](proposals/n_coop_reader/world.zig#L475)

The energetic expression is correct:

\[
\Delta U_{\rm form}
=E_{\rm contact}+kE_{\rm coop}+cE_{\rm release},
\qquad
\Delta U_{\rm break}=-\Delta U_{\rm form}.
\]

The state-independent selection of a bead and one of 108 offsets gives symmetric proposal multiplicities.

**However, contact formation performs no piercing check whatsoever.**

Consider an existing covalent edge

```text
(0,0,0) ── (2,1,2)
```

and complementary, unoccupied recognition beads at

```text
(2,0,0) ── (0,1,2)
```

Every bead pair is sterically legal. The two edges intersect at `(1, 0.5, 1)`.

`tryContactToggle` accepts the new contact with probability \(1/16\) even without cooperative stabilization. A neighboring cooperative contact can make acceptance certain.

The same defect applies to contact–contact piercing.

These contacts are persistent structural constraints. They restrict subsequent hops and store mechanical energy. C03 therefore applies to them.

#### This occurs in the actual experiment

I independently reconstructed the frozen substrate-loaded mobility trajectory, including its initial placement, PRNG, scheduling and energy rules.

The first forbidden contact appears at **MCS 723**.

| Edge | Bead IDs | Coordinates |
|---|---|---|
| Newly formed contact | 350–734 | `(1,16,18)` → `(2,14,20)` |
| Existing covalent edge | 735–736 | `(1,14,18)` → `(2,16,20)` |

Both pass through `(1.5,15,19)`.

Across the original competitive target trajectories, my independent reconstruction detected:

| Eight-seed target arm | Accepted crossing contacts |
|---|---:|
| Frozen N0 | **74** |
| N0-Stack | **67** |

This is an observed implementation defect.

The reason the million-proposal oracle misses it is visible in [n0.zig, lines 198–285](proposals/n_coop_reader/n0.zig#L198). The swept-edge oracle iterates covalent `partners` only. Contact toggles receive no independent crossing test. `verifyInvariants` checks contact reciprocity and length but never checks intersections.

#### Recommended repair

All persistent edge classes must participate in the geometric invariant, including fixture construction.

There is also a cheap implementation available. My independent enumeration found the following numbers of directed, sterically admissible crossing configurations for one representative of each vector class.

| Candidate edge | Crossing configurations |
|---|---:|
| `(2,0,0)` | 0 |
| `(2,1,0)` | 0 |
| `(2,1,1)` | 0 |
| `(2,2,1)` | 4 |
| `(3,0,0)` | 0 |
| `(3,1,0)` | 2 |

Precompute those configurations for all signed permutations and perform a handful of anchor lookups when creating an edge.

There is no need to sacrifice the fast hop kernel.

### 2.4 `tryExchange` and the Stack rung term — PASS

[world.zig, lines 515–610](proposals/n_coop_reader/world.zig#L515)

The forward and reverse proposals select the same signed direction, with the same prefactor and physical triple. Their exchange multiplicities are symmetric on valid reachable states.

F retains its excluded volume. The reaction preserves bead identities and backbone connectivity.

The Stack correction is necessary and correctly signed.

Let \(r=1\) when the two contacted reader beads are covalently adjacent, and zero otherwise.

\[
\Delta U_{\rm forward}
=-16+E_{\rm release}(h_A+h_B)+rE_{\rm coop}.
\]

For two occupied junction contacts:

| Configuration | Adjacent reader partners | Nonadjacent or split partners |
|---|---:|---:|
| Frozen `−4,+8` | 0 | 0 |
| Stack `−4,+8` | −4 | 0 |
| Stack `−5,+9` | −3 | +2 |
| Stack `−6,+10` | −2 | +4 |

The reverse differences are exactly opposite.

The code's `rung_bonus` and `rung_loss` agree with `computeTotalEnergy`. I found no missing cooperative energy term or double counting.

There is a subtle scientific consequence. The correctly aligned Stack exchange receives its first cross-junction stacking energy **at ligation**. Before ligation, the reader has no such energetic advantage over a split reader.

That matters enormously for N0.4.

The exchange piercing guard only scans covalent edges, but the actual replacement edge is always axial with squared length four. My geometric enumeration found no sterically admissible crossing of such an edge. I therefore found no reachable exchange-piercing counterexample under the current strict geometry.

A broadened exchange geometry would require the full structural-edge guard.

### 2.5 Detailed balance and C05 are separate questions

The elementary canonical moves satisfy the expected Metropolis ratios on their implemented state space. That state space currently includes illegal crossed contacts.

The fixed hop → contact → exchange sweep composition preserves the canonical stationary distribution when its component kernels do. A complete ordered sweep need not itself satisfy detailed balance.

The energy ledger claims also need qualification.

[n0.zig, lines 382–431](proposals/n_coop_reader/n0.zig#L382) runs two `zero_temp=true` fixtures with exchange disabled. Both use the default frozen configuration, including when the Stack suite is selected.

Heat removal is computed directly from the observed decrease in potential energy.

Consequently, these tests establish monotonic zero-temperature quenching and some internal accounting consistency. They do not establish closed finite-temperature thermodynamics.

The following remain absent:

- Local thermal reservoirs and reversible redistribution.
- Physical recharge and bounded external work.
- Continuous source-off testing of the actual finite-temperature chemistry.
- Passive backbone decay.
- Driven unique-edge turnover and recycling.

The original §7.2 explicitly allowed a finite-batch canonical screen. That was a reasonable concession. It does not confer C05 compliance.

---

## 3. Reproduction audit

I reran all three requested commands using the existing ReleaseFast executable.

```bash
./zig-out/bin/olive run n_coop_reader n0
./zig-out/bin/olive run n_coop_reader n0_stack
./zig-out/bin/olive run n_coop_reader n0_sweep
```

**All reported deterministic numerical outputs reproduced to the printed precision.**

The six cached Proposal N Zig unit tests also passed.

| Measurement | Reported | Independent rerun |
|---|---:|---:|
| Frozen replay hash | `6aeaf2c3ea3a64d3` | Identical |
| Stack replay hash | `f0f22057c6e6b301` | Identical |
| Exchanges in each replay | 5 | 5 |
| Isolated occupancy | 79.84% | 79.84% |
| Cooperative occupancy | 98.40% | 98.40% |
| Product-weakened occupancy | 1.49% | 1.49% |
| Frozen slowdown | 2.69× | 2.69× |
| Stack slowdown | 1.64× | 1.64× |
| Frozen prepared release | 20/24 | 20/24 |
| Stack prepared release | 22/24 | 22/24 |
| Stronger Stack release | 2/12, 0/12 | 2/12, 0/12 |
| Frozen throughput | 3,394.0 | 3,435.9 MCS/s |
| Stack throughput | 3,418.6 | 3,418.8 MCS/s |

All competitive-arm table values reproduced as well.

For additional independence, I implemented a separate in-memory simulation of the relevant BFM moves, seeding, xoshiro256++ stream and observers. It reproduced both Zig replay hashes bit-for-bit, the original prepared-release counts, and the substrate-loaded mobility values before introducing diagnostic changes.

**Verification limitation:** The workspace was read-only. Automatic approval review rejected the writable build-cache and audit-file requests. I could run the existing executable and cached tests, but could not perform a clean rebuild or save the audit into `ASTRA_N0_AUDIT.md`. The additional experiments below are independent diagnostic runs, not changes committed to the Zig implementation.

### 3.1 The competitive observer has important defects

[n0.zig, lines 1030–1148](proposals/n_coop_reader/n0.zig#L1030)

| Reported quantity | Actual implementation |
|---|---|
| `T_form` | Target junctions still present at the final snapshot |
| `T_rel` | Left oligomers observed contact-free at ten consecutive 20-MCS samples |
| `Bound/R` | Final contact count divided by reader count |
| `Reuse` | Readers assigned two sampled ligation observations |
| ALT `T_form` | ALT–ALT endpoints |
| ALT `T_rel` | Original TARGET–TARGET release |

The release scorer has no geometric separation requirement in competition. It can miss transient rebinding between samples. Its identity bookkeeping is keyed to the left oligomer rather than the physical left–right pair.

The reuse scorer checks only the first contacted reader on the left substrate when it notices ligation. It can misattribute background reactions and recrossings.

The ALT row mixes different target definitions between formation and release. This explains the superficially impossible Stack result of `0.13` formed and `0.88` released.

Additional deviations from the frozen design include:

- Eight seeds × 32,768 MCS instead of 24 confirmatory seeds × 65,536 MCS.
- No 200-distinct-target minimum or simultaneous 99% confidence bounds.
- No measured local-supply normalization.
- No prepared competitive performance comparison.
- No complete mutation or optimized bypass suite.
- L3 and L10 arms contain 510 reader beads instead of 512.
- The C08 comparison changes the feed composition alongside the reader.
- N0.6 observes only 400 MCS and **zero exchanges** in both versions.

The executable itself correctly prints `FAIL` for N0.1. The Markdown description of a kernel pass is too generous.

### 3.2 Does repairing the observer rescue N?

I reran selected competitive arms in the independent implementation with crossing rejection, physical pair identities, uninterrupted contact-free tracking and separation beyond the original contacting readers' interaction range.

Eight seeds per arm, 32,768 MCS, nominal exchange prefactor.

| Arm | Forward exchanges | Reverse exchanges | Target joins | Distinct released targets |
|---|---:|---:|---:|---:|
| Frozen L16 | 13 | 1 | 4 | **0** |
| Frozen split 8+8 | 17 | 0 | 6 | **1** |
| Stack L16 | 9 | 0 | 3 | **2** |
| Stack split 8+8 | 19 | 0 | 3 | **2** |
| Inert | 20 | 0 | 3 | **3** |

The crossing correction changes trajectories, as expected.

These counts remain much too small for quantitative ranking. They provide no evidence that the repair rescues selective productivity.

In particular, the original claim that split readers are exactly three times superior should be withdrawn. The defensible conclusion is that **L16 has failed to demonstrate superiority over split readers or background.**

---

## 4. Physical interpretation

### 4.1 Frozen N0 cross-chain Velcro — Confirmed, with stronger evidence

The original interpretation is substantially correct.

The original report inferred cross-chain aggregation from `Bound/R`, shuffled binding and impaired mobility. I measured the offending cooperative configurations directly in the reconstructed mobility trajectory.

Over the 120 observation snapshots:

| Diagnostic | Frozen | Stack |
|---|---:|---:|
| Adjacent occupied reader pairs | 15,933 | 4,485 |
| Partners from distinct substrate chains | 8,884 | 401 |
| Cross-chain fraction | **55.8%** | **8.9%** |
| Reader snapshots contacting multiple substrate chains | **77.3%** | **39.8%** |

Over half of frozen N0's adjacent occupied reader pairs receive cooperative stabilization across distinct substrate chains.

This is direct evidence of the proposed Velcro mechanism.

Stack eliminates the **energy bonus** for such disconnected pairs. It does not eliminate multi-chain binding, bridging or aggregation generally.

I also reran frozen mobility with forbidden contact crossings rejected. The original seed improved from \(D=0.000467\) to approximately \(0.000517\), with one immobilized reader remaining.

It still fails.

**Conclusion:** Frozen N0's aggregation failure survives the topology repair.

### 4.2 Stack's 1.64× mobility result — Real but incomplete

The reported slowdown is reproducible and meaningful.

I additionally ran eight independent substrate-loaded mobility seeds per configuration with crossing protection, using the same 1,500-MCS equilibration and 6,000-MCS observation protocol.

| Configuration | Mean \(D_{16}\) | Approx. slowdown against reported inert baseline | Stuck | Contacts/reader |
|---|---:|---:|---:|---:|
| Frozen | 0.000541 | 2.33× | 14/256 | 5.70 |
| Stack −4 | 0.000780 | **1.61×** | 1/256 | 2.61 |
| Stack −5 | 0.000610 | **2.07×** | 1/256 | 3.73 |
| Stack −6 | 0.000479 | **2.63×** | 4/256 | 4.98 |

The nominal Stack mobility improvement is robust in these diagnostics.

The important new observation is that **the stronger-binding configurations also lose much of the mobility advantage.**

There are three coupled problems here:

1. Selective capture and alignment.
2. Product release.
3. Functional mobility.

The original experiment establishes the first useful L16 mobility result. It still lacks functional L20 measurements, rotational relaxation, aggregate evolution and functional length-dependent scaling.

The measured chains also carry only 2.51 contacts on average in nominal Stack. This does not establish mobility of a fully loaded productive duplex.

### 4.3 The \(\log_2(108)\) melting cliff — Reject the claimed derivation

This is the largest scientific overstatement in the report.

\[
\log_2(108)=6.7548875
\]

is the information content of a uniformly selected unconstrained BFM bond vector.

It is not the measured conformational entropy loss of duplex formation.

Zipping involves a ratio of configurational partition sums for two interacting, self-avoiding chains, subject to orientational degeneracy, local correlations, excluded volume, register alternatives, concentration and the surrounding soup.

Even the isolated contact has a substantial geometric degeneracy correction.

| Contact state | Number of vectors | Weight per vector | Total weight |
|---|---:|---:|---:|
| Tight | 6 | 4 | 24 |
| Stretched | 102 | 1/16 | 6.375 |

For an isolated complementary pair restricted to those relative positions, the tight fraction conditional on binding is

\[
\frac{24}{24+6.375}=79.01\%.
\]

This calculation alone demonstrates why treating every zipped pair as one specific allowed vector is inadequate.

#### The +6 stretch penalty matters enormously

A contact changing from tight to stretched incurs

\[
\Delta U=+6,\qquad P_{\rm accept}=\frac1{64}.
\]

The reverse compression is downhill.

This affects both alignment and escape kinetics. Tight contacts strongly suppress relative motion, while stretched contacts retain cooperative stabilization.

For a tight outer-arm terminal contact with one cooperative neighbor, direct rupture costs:

| \(E_{\rm coop}\) | Rupture cost | Acceptance | Ideal mean waiting time for direct rupture |
|---|---:|---:|---:|
| −4 | +6 | 1/64 | 3,456 MCS |
| −5 | +7 | 1/128 | 6,912 MCS |
| −6 | +8 | 1/256 | 13,824 MCS |

The waiting-time estimate uses the actual pair proposal frequency \(2/108\) per MCS and assumes a fixed local configuration. Alternative stretch and rearrangement pathways change the realized lifetime.

Nevertheless, the observation window itself is comparable to the single-contact rupture timescale at stronger settings.

That is sufficient reason to suspect a kinetic crossover.

#### Independent extended-time experiment

I repeated the prepared Stack experiment with the same 24 seeds across all three settings, crossing protection, continuous contact monitoring and a fourfold extension.

| \(E_{\rm coop}\) | \(E_{\rm release}\) | Released by 16,384 MCS | Released by 65,536 MCS |
|---|---:|---:|---:|
| −4 | +8 | 22/24 | **24/24** |
| −5 | +9 | 4/24 | **16/24** |
| −6 | +10 | 0/24 | **0/24** |

At the middle setting, increasing the observation time changes measured release from **16.7% to 66.7%**.

The strong-binding case remains severely trapped. I measured approximately 13.25 correctly registered outer-arm contacts at 16,384 MCS and 11.92 at 65,536 MCS in that arm.

The seven-plus-seven trapping mechanism is real.

The claim of a sharp equilibrium phase boundary at 6.75 bits is unsupported.

I also held \(E_{\rm coop}=-5\) and \(E_{\rm release}=+9\) fixed while reducing the stretched-contact energy from +4 to zero. Release fell to **0/24 even at 65,536 MCS**. Reducing the stretch cost also makes the enormous stretched-contact ensemble more favorable. It changes thermodynamics alongside kinetics.

Finally, the original strength sweep simultaneously changes \(E_{\rm coop}\) and \(E_{\rm release}\). It cannot uniquely identify a binding-energy threshold.

**Replace the published interpretation with the following.**

> Under the tested local dynamics, stronger stacking produces a steep finite-time crossover toward long-lived, correctly registered outer-arm trapping. Its equilibrium melting point and the existence of an intermediate operating window remain undetermined.

### 4.4 Untethered F and prepared-complex catalysis — The original explanation is incomplete

F is covalently tethered to A. Its orientation is floppy.

In the exact prepared complex, I enumerated **60** sterically accessible initial F vectors. Only three are axial, and only one produces the intended inline reaction.

Four out of six possible first F hops are geometrically legal.

That makes rapid loss of the initial alignment plausible.

However, the original replay fixture is an especially poor test of whether prepared complexes catalyze.

It uses `exch_shift=0`, giving \(1/6\) signed-direction exposure, four times the nominal rate.

My independent hash-matched reconstruction recovered the five actual forward reactions in both versions.

| Exchange | MCS |
|---|---:|
| 1 | 1 |
| 2 | 2 |
| 3 | 2 |
| 4 | 3 |
| 5 | 13 |

All five were distinct, correctly docked, forward ligations. None reversed during the replay.

**There were no additional exchanges over the remaining 1,487 sweeps.**

The experiment demonstrates an initial prepared reaction burst followed by loss of productive alignment.

#### New prepared-complex experiment

I ran 256 independent seeds per arm at the nominal `exch_shift=2`, for 1,500 MCS, with the same initial kinked geometry and crossing protection.

Each trial contained one prepared, mobile reaction complex. The inert control retained the same material and starting positions. The split control deleted the central reader backbone edge.

| Prepared architecture | Trials with a forward ligation | Intact product at endpoint |
|---|---:|---:|
| Inert | 1/256 | 1/256 |
| Frozen L16 | **47/256** | 40/256 |
| Stack L16 | **45/256** | 45/256 |
| Stack split 8+8 | **42/256** | 36/256 |
| Stack central eight recognition sites, inert outer sites | 31/256 | 31/256 |
| Stack −5,+9 | 46/256 | 46/256 |
| Stack −6,+10 | 47/256 | 46/256 |

Prepared binding strongly facilitates reaction in this controlled experiment.

But the intact Stack reader produces only \(45/42=1.07\times\) the split reader's first-ligation count.

That is devastating for the central C13 hypothesis.

#### A direct F-alignment intervention

I then introduced one diagnostic perturbation in the independent model. An activated A–F bond outside squared length four pays an additional six energy units. The same energy difference participates in hop acceptance. F remains material, mobile and sterically excluded.

The exchange endpoints are still tight, so the reaction's energy difference is unchanged.

| Prepared arm | Original A–F | Tight-preferring A–F |
|---|---:|---:|
| Inert | 1/256 | 30/256 |
| Stack L16 | 45/256 | **218/256** |
| Stack split 8+8 | 42/256 | **206/256** |
| Frozen L16 | 47/256 | 221/256 |

This is strong causal evidence that A–F flexibility is an important kinetic bottleneck.

It also demonstrates precisely why repairing it is insufficient.

The intact-to-split advantage remains approximately **1.06×**.

#### Random soup has a separate capture problem

In the independently reconstructed original Stack target competition, across all eight seeds:

- 34,474 sampled axial A–B pair opportunities occurred before exchange.
- Only 299 involved both termini contacting the same reader.
- Only six same-reader opportunities also had the correct inline F geometry.
- None of the eleven observed forward reactions had both junction termini docked.

The reported Stack target products therefore provide no evidence of the intended doubly docked catalytic pathway.

Better F geometry addresses one bottleneck. Productive registration and substrate colocalization remain unsolved.

---

## 5. The fundamental failure of Stack

The key mathematical observation is that the original frozen reader's conditional **15.54×** binding advantage over split 8+8 readers disappears in the Stack reactant state.

For two aligned, unligated eight-mer substrates:

| Architecture | Tight contacts | Eligible stacking edges | Binding energy |
|---|---:|---:|---:|
| Intact Stack L16 | 16 | 14 | −88 |
| Split Stack 8+8 | 16 | 14 | −88 |

The underlying substrate junction is missing before ligation. Therefore the central reader edge cannot earn its cooperative bonus.

For the restricted contact occupancy ensemble used in the original §5.5 argument,

\[
Z^{\rm Stack}_{16,\mathrm{reactant}}
=
Z_8 Z_8.
\]

The intact and split conditional binding weights are exactly equal.

An intact reader can still enjoy a geometric colocalization advantage. The experiment must demonstrate that advantage dynamically.

Upon ligation, the intact reader gains the junction stacking term. The split reader does not.

That extra stabilization can improve the chemical equilibrium while making the intact reader's product harder to release.

**The change that fixes Velcro also removes the original energetic argument for extended reactant recognition.**

I consider this the decisive Round 6 lesson.

---

## 6. Round 7 — What the seven campaigns collectively say

| Campaign | Genuine achievement | Failure relevant to Round 7 |
|---|---|---|
| [F](proposals/f_phonon_matter/LAB5.md) | Mechanical pulse coupling and repeated prepared reactions | Free arrivals erase the advantage |
| [D](proposals/d_tensegrity_25d/RELEASE.md) | Chemically coupled weakening improves short-product release | Simple alternating chains compete, no complete copies across 2,816 chambers |
| [J](proposals/j_photon_loom/HARVEST.md) | Optical harvesting under load | Compact collectors outperform elaborate cavities |
| [G-Ext](proposals/g_ext_chiral_rings/R24_RESULTS.md) | Reversible local thermal accounting and supplied-gap release | Orientation starvation and disconnected catalytic bypasses |
| [G3](proposals/g3_allosteric_lattice/R30_AUTO_RESULTS.md) | Genuine conformational coupling | Ten-block competitor achieves 9.2× W20's per-block yield in reciprocal trials |
| [H](proposals/h_voxel_fold/H0_RESULTS.md) | Fast 3D polymer mobility and prepared selective permeability | Hinges and periodic structures match or beat folded catalysts |
| N | Cooperative recognition and measurable product weakening | Split readers preserve prepared ligation capability |

Across seven campaigns, the recurring mistake is scoring an elaborate structure on the output of one locally executable event.

The long structure pays for its whole material inventory. The short competitor needs to reproduce only the productive neighborhood.

### Comparison of the four Round 7 directions

| Direction | What it could fix | Do short fragments still win? | Recommendation |
|---|---|---|---|
| Spatial thermal gradient | Duplex melting, material cycling, C05 drive | **Probably.** Short fragments diffuse faster, release more readily and can use the same gradient | Defer |
| Isothermal toehold displacement | Product displacement and autonomous reset | **Probably.** Short invaders can exploit the same branch-migration physics, with substantial fuel and waste-management issues | Defer |
| Revised N geometry | F alignment, capture and chemical event power | **Very likely.** The 218 versus 206 prepared result directly demonstrates the danger | Retain as a diagnostic improvement |
| Distributed, multi-junction constructive synthesis | Makes the useful output depend on multiple spatially separated operations | **Still possible**, but gives an extended heterogeneous structure a plausible advantage | **Fund one bounded pre-screen** |

A hydrothermal gradient is attractive as an eventual source of nonequilibrium work. It currently addresses a downstream problem. N has yet to demonstrate that a long reader is useful even when already prepared.

Toehold displacement has a similar limitation. It could rescue product clearance while helping fragments just as much.

Revising the exchange geometry is worthwhile engineering. The independent F intervention already shows the likely outcome of making it the primary campaign.

---

## 7. My single Round 7 recommendation

### R7.0 — Competitive multi-junction synthesis of a heterogeneous 20-mer from five tetramers

Retain the repaired BFM engine and test whether a mobile heterogeneous support can facilitate the construction and release of a specific 20-mer through **four independent local covalent junctions**.

```text
Feed

    AAAA    BBBB    CCCC    DDDD    EEEE

Desired physical product

    AAAA—BBBB—CCCC—DDDD—EEEE
        1    2    3    4

Reader

    [ twenty heterogeneous recognition positions ]
```

The letters in this diagram denote fragment identities for the observer. The physical rules must never inspect those identities.

The useful capability is complete, selective, released construction from competing material. All reaction steps remain local and individually reversible.

### Why this is worth one experiment

A short reader can catalyze one junction. It may catalyze two.

An intact reader potentially keeps partially constructed intermediates near the remaining correctly ordered reactants, avoiding repeated losses to bulk diffusion and incorrect joining.

The proposed advantage is **retention of a productive intermediate through several spatially separated chemical operations**.

That is an experimentally testable benefit of connectivity.

It comes with a serious danger. Product inhibition may become worse, and several short scaffolds may cooperate in the soup just as effectively. The experiment must attempt to defeat the long reader immediately.

### Frozen adversaries for R7.0

- Inert replacement and no-contact controls.
- Optimized junction readers through L10.
- Four independent junction-specific short readers.
- 10+10, 8+12 and 4+4+4+4+4 splits.
- Overlapping short readers capable of sequential handoff.
- Periodic rails and slabs.
- Disconnected readers prepared in the identical starting configuration.
- Mixed oligomer pools that can build the intended product through alternative reaction orders.
- Sequence-mutated readers redirecting synthesis toward a second target in the same competitive feed.

Every arm receives identical total material, activated end inventory, crowding and time.

Count the final physical product once, with all four newly formed junction identities recorded. Measure release, reader reuse and rates of competing incorrect assemblies.

### Kill before building a full Round 7 substrate

I would require a small prepared, fully mobile adversarial experiment first.

1. Demonstrate enough reaction events for meaningful inference.
2. Require at least 3× complete released-product productivity per support bead over every shortlisted short competitor.
3. Require the advantage to survive removal of privileged preparation.
4. Require distal substitutions and connectivity cuts to damage complete-product selectivity.
5. Demonstrate autonomous reset without forced clearing.
6. Stop immediately if a pool of short readers retains more than one-third of the intact reader's productivity.

Only after that should the project invest in spatial thermal cycling, local recharge, erosion and a common driven ecological regime.

There is no guarantee this works. Short readers may win again through higher encounter rates, intermediate handoff, faster reset and reduced product sequestration. A four-junction assay gives us a much better opportunity to discover whether those advantages can finally be overcome.

## Final funding decision

| Item | Decision |
|---|---|
| Frozen N0 | **KILL** |
| N0-Stack as a standalone solution | **KILL** |
| Exact integer Metropolis and BFM engine | **KEEP, repair contact topology** |
| 6.75-bit equilibrium melting claim | **RETRACT** |
| Outer-arm kinetic trapping | **CONFIRMED** |
| F-alignment intervention | **KEEP as a diagnostic** |
| Hydrothermal pore as Round 7's primary experiment | **DEFER** |
| Toehold displacement as Round 7's primary experiment | **DEFER** |
| Competitive multi-junction construction | **FUND R7.0 ONLY** |

**My blunt assessment:** Olive has now demonstrated several capable local physical mechanisms. It has repeatedly failed to demonstrate why a long, information-bearing assembly deserves its material cost.

N's prepared 218-versus-206 result is the clearest warning yet. Even when the kinetic bottleneck is largely removed, cutting the reader in half barely matters.

Round 7 should make the fitness-relevant physical output depend on successful construction across multiple separated locations, then give short fragments every opportunity to defeat it.