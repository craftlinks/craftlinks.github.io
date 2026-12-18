# G-Ext technical review and Revision 2 proposal

**Verdict — retain the thermodynamic machinery, redesign the catalytic mechanism and compartment architecture.** The first-round MVP establishes a credible physical release mechanism. It also exposes a substantial measurement error in the interpretation of Helix5, a genuine initialization geometry bug, and a more interesting picture of peeling than the findings suggest.

The original rejection under `CONSTRAINTS.md` stands. I would authorize a second experimental round, with explicit early rejection criteria before investing in ecological scale-out.

I reviewed all five requested Markdown documents and the three Zig files, plus the shared PRNG and energy ledger. I reproduced Exp 1 and Exp 3 using the existing executable. Sandbox approval failures prevented recompiling instrumented Zig code, so I independently reconstructed selected Exp 2 trajectories in memory. Those additional measurements are identified below and should be confirmed by Zig instrumentation.

## 1. Code and methodology audit

### 1.1 Physical kernel

| Severity | Finding | Assessment |
|---|---|---|
| **Critical** | `world.zig:250–265`, `sim.zig:77–111` | `addCube` checks cube overlap but ignores existing bond segments. Random feed can be initialized through a seeded bond. Violates C03/C04. |
| **High** | `world.zig:829–837, 972–1009, 1187–1189` | `pushUnique` silently drops entries when fixed-size affected-energy buffers fill. The scanned regions can span more bins than the allocated capacity. Prove a packing bound or eliminate truncation. |
| **High** | `world.zig:1383–1393` | `verifyInvariants` checks energy, total cube count, nonnegative heat and bin membership. It does not independently verify species inventories, steric exclusion, reciprocal ports, bond geometry, nonintersection or bucket consistency. |
| **Medium** | `world.zig:1028–1036` | Free structural cubes treat rotation as a no-op even when their individual face excitations differ. Rotating a physical six-port cube should permute its port states. |
| **Medium** | `world.zig:597–616` | Replay hash excludes `pinned`, which affects evolution. Include all physical flags and a configuration fingerprint. |
| **Medium** | `world.zig:582–593, 1374–1378` | The cumulative ledger uses checked arithmetic, but several energy and run-length calculations rely on ordinary integer arithmetic in `ReleaseFast`. Establish explicit horizon bounds or use checked operations. |

**The initialization bug affects actual reported trials.** I independently reconstructed these placements using the specified PRNG.

- Canonical gap trial 6004, soup seed 7004, places cube 1371 at `(42,40,61)` through the existing upper bond `(41,44,61) → (46,39,61)`.
- Dense P trial 9002, soup seed 9502, places cube 1417 at `(56,56,36)` through `(57,52,36) → (52,57,36)`.

Both examples pass cube exclusion. Both segments penetrate the additional cube's interior. My reconstruction found such intersections in **4/16 canonical gap starts**. These can artificially immobilize or alter the seed until the obstructed bond breaks.

Fix `addCube` with the stationary-segment versus proposed open-box test already used in `hopSweptClear`. Reject the placement before insertion. Rerun affected experiments.

### 1.2 Detailed balance and geometry

The core implementation is stronger than the empirical interpretation.

- `geom.zig` implements the intended rotation group, angular quantization, signed turns, rational segment predicates and swept-triangle separating-axis tests. I found no definite algebraic error in those predicates.
- The excited-exchange threshold is correct, including its normalization by \(2^{29}\).
- Outgoing-only strand initiation agrees with the rebuttal's event schedule. Geometric partner selection is independent of chemical occupancy.
- Uniform heat repartition is reversible even when neighbors have different coordination numbers. The spatial neighborhood is unchanged by the heat event.
- Charging the moving cube for changed discounts above it is valid microcanonical accounting.
- The passive barriers depend on outer ports unaffected by the proposed exchange, as required.

**I found no demonstrated detailed-balance sign error in the intended internal channels.** The energy ledger alone cannot prove detailed balance, however. In particular, test third-party docking occlusion by moving, creating and deleting nearby bonds. Verify the complete forward/reverse proposal probabilities and energy differences using an independent exhaustive local oracle.

The current implementation also retains the serial sampler, radius-eight visibility searches, wide swept-bond dependencies and large affected-energy scans. It fails C14b as designed.

---

## 2. Diagnosis of the experimental results

### 2.1 Exp 2C — Helix5's apparent tenfold advantage is predominantly seed repair

This is the most consequential correction.

`sim.zig:753–759` accumulates **every braced excited join in the world**. Helix5 begins with a second turn of already bonded, perfectly registered material. Its original upper edges are excellent substrates for reverse excited cleavage followed by immediate braced reassembly.

An isolated ring starts with no equivalent second turn.

My independent reconstruction of the four hot Helix5 trials reproduced the published aggregate of 560.5 braced joins and +0.25 net bonds per trial.

| Hot seed | Braced joins | Original seed edges rejoined | Other braced joins | Net bonds |
|---|---:|---:|---:|---:|
| 9200 | 357 | 312 | 45 | +3 |
| 9201 | 512 | 461 | 51 | 0 |
| 9202 | 498 | 482 | 16 | −1 |
| 9203 | 875 | 849 | 26 | −1 |
| **Total** | **2,242** | **2,104** | **138** | **+1** |

Of the 138 remaining events, 98 repeatedly extended the original tip and 40 joined two feed cubes.

**93.84% of Helix5's advertised catalytic activity remade original seed edges.** Only seven distinct non-original directed pairs accounted for the other 138 events.

The reconstructed R16 trials reproduced the published 220 total braced joins, all between feed cubes, involving six distinct pairs.

The independent P reconstruction did not reproduce its aggregate, so I exclude it from the quantitative comparison. Confirm all attribution figures using a native Zig event log.

The scientific conclusion changes materially. Helix5 is an excellent **recrossing substrate**. Its geometric self-extrusion pathway remains a serious C10/C13 threat, but the experiment provides no evidence of a tenfold productive advantage.

Similarly, the claimed 99.5% recrossing fraction cannot be calculated from gross braced joins and whole-world net bond change. Passive cuts, background assembly, seed destruction and excited reversal require separate accounting.

### 2.2 Exp 2C — the inverted energy hierarchy is real

For perfectly registered reacting ends,

\[
E_{\rm reverse}=2(A-B)-J=8.
\]

For a doubly excited adjacent mismatch,

\[
E_{\rm escape}=2D_1=10.
\]

Thus a thermal bath capable of efficiently clearing mismatches can even more readily reverse a correct join. Under a geometric equilibrium heat distribution,

\[
P(q\ge d)=e^{-d/T}.
\]

At \(T=3.2\), the respective affordability probabilities are approximately 8.2% and 4.4%. Moreover, immediately after joining, the accountant has just received eight quanta. Recrossing is enhanced even in an otherwise cold bath.

The sink sweep therefore has a coherent interpretation.

| Sink divisor | Observed behavior | Physical diagnosis |
|---|---|---|
| 1 | Almost entirely cold | Adsorption becomes kinetically irreversible, including mismatches. |
| 32 | More mobile, limited improvement | The mismatch barrier remains expensive and local heat is heterogeneous. |
| 128 | High apparent purity, intense flicker | Mismatches become mobile while braced product bonds become repeatedly reversible. |

Three qualifications matter.

1. \(P(q>0)\) is not a temperature measurement unless the heat distribution is demonstrably geometric.
2. The 15/1024 theorem applies to long-run canonical cooling. It does not apply unchanged to thinned sinks. For divisor \(d\), the corresponding bound is \(\min(1,15d/1024)\).
3. The dense experiments use everywhere vents, initially aligned feed and 80% initial excitation per end. Free particles subsequently rotate normally. These are transient initial-alignment experiments, not permanent one-frame systems or admissible nominal C05 driving regimes.

The reported mismatch counts are final geometric contacts. They do not measure excitation state, residence time, rejection probability or incorporation fidelity.

### 2.3 Exp 2B — release is genuine, peeling needs a better definition

The strongest result deserves preservation. When the last two reacting excitations are consumed, a completed ring has zero direct template adhesion under the specified Hamiltonian.

My independent reconstruction of canonical trial 6000 found the following sequence.

| Sweep | Observation |
|---:|---|
| 12 | Only seven original upper cubes remained docked. Both tips were registered. |
| 275 | Three original upper cubes were docked. Both tips remained registered. |
| 279 | Cube 1311 joined the outgoing tip, then immediately reversed. |
| 281 | The same edge reformed. |
| 285 | The other edge closed the 16-ring. |
| 300 | The original observer detected closure. |
| 325 | No daughter cube had a lower docking partner. |
| 500 | Both 16-rings remained intact and detached. |

This is compelling evidence for release from a prepared arc.

It also reveals that **the successful trajectory would have satisfied the proposed peeling criterion as early as sweep 12**. Interior lift-off and reproductive failure are different events. The two remaining anchors can preserve a functional gap despite extensive interior displacement.

The current observer at `sim.zig:615–654` has four weaknesses.

- Closure means any second ring exists.
- Detachment is sampled once, excludes the recruited cube, and does not recheck ring integrity.
- Peeling is recorded only at the end of unsuccessful trials.
- Tip loss is sampled every 50 sweeps and discarded from the successful-trial statistics.

Consequently, 15/16 is an endpoint statistic, not a measured peeling-first failure probability. Likewise, 1/16 closure does not confirm the rebuttal's conditional 15.27% arrival model. It measures a different event, with substantial sampling uncertainty.

**Revision priority should be maintaining productive tip registration and rapid gap capture. Forcing the entire growing arc to remain adsorbed could destroy the successful release mechanism.**

### 2.4 Exp 1A/B and Exp 3

**Exp 1A.** The results reproduce exactly. Left-turn assistance works, and the deposited heat enables reversal. The experiment measures pre-positioned reactants over pinned supports. It does not measure free capture. Zero successes on right turns are consistent with their small nonzero background probability.

**Exp 1B.** The zero-cost strain escape is decisive against the proposed geometrical witness. However, the two competitors run separately. The `163/200` statistic measures final \(y\le17\), not the occurrence, energy or timing of a particular hop. An actual preference experiment requires simultaneous competitors and first-incorporation identities.

**Exp 3.** I reproduced the canonical 0.3914% warm fraction and zero forward events. This supports the inventory argument and demonstrates failure to establish useful turnover on the tested timescale. A 300-sweep burn-in cannot establish stationarity against relaxation and protected-cut clocks extending over thousands to millions of sweeps. The measured stacks also need lifetime and material-fraction distributions.

### 2.5 Exp 4 — the pore fails mechanically before chemistry matters

The proposed zero-energy inward displacement is valid. Weld slack permits an immediate loss of clearance without a bond-breaking energy barrier.

The other comparisons require correction.

- **0.27 sweeps** measures first obstruction across eleven centerline anchors at quarter-sweep resolution. The theoretical 1.5 sweeps concerns one cross-section.
- **11.1 sweeps** measures the first net weld loss anywhere in the entire chamber. I enumerated 1,269 exposed and 5,064 protected welds in the actual initial geometry. Its initial mean first passive cut is

\[
\tau=\frac{3}{1269/4096+5064/1048576}
=9.53\ \text{sweeps}.
\]

This explains the observation without invoking anomalously accelerated wall decay.

- The simulated route is length 48. Its ideal first-loss conditional retention is 76.6%, and unconditional excited delivery is approximately 1.60%.
- The static simulation skips heat exchange and sink events, allowing released heat to re-excite the cargo. It checks exits every sweep, while the mobile experiment checks every ten sweeps, with different censoring horizons.
- **0/40 mobile deliveries is statistically inconclusive.** Even at the observed static success probability of 2.4%, zero successes in 40 trials occurs with probability 37.8%.

The strongest rejection remains the absence of heredity-coupled maintenance and fission. A more durable masonry wall would still fail C06.

---

## 3. Revision 2 design

I recommend separating a controlled thermodynamic revision, **G2-A**, from a substantially redesigned substrate, **G2-B**. G2-A should establish which physical mechanisms are worth transferring. It cannot itself satisfy C08 or C13.

### 3.1 G2-A — recover a genuine kinetic window

Start with the following concrete parameter point.

| Parameter | MVP | G2-A |
|---|---:|---:|
| Excitation \(A\) | 24 | 32 |
| Maximum discount \(B\) | 16 | 16 |
| Link energy \(J\) | 8 | 8 |
| Angular exponent \(m\) | 32 | 72 |
| Quantized overlaps | 256, 74, 2 | 256, 16, 0 |
| Discounts | 16, 5, 0 | 16, 1, 0 |
| Double mismatch escape | 10 | 2 |
| Exact reverse exchange | 8 | 24 |
| Exact double adsorption | 32 | 32 |

The target is \(T_{\rm eff}\approx2\) quanta at reactive sites.

Under the geometric reference distribution, the probabilities of affording a double mismatch escape, exact single-tip escape and exact reversal become approximately **36.8%, 0.034% and 0.00061%**, respectively.

This restores the required ordering,

\[
2D_1\lesssim T\ll D_0<2(A-B)-J<2D_0.
\]

Increasing \(A\) also increases the immediate join heat pulse. Address that separately.

#### Local heat transport

Give each cube four nonnegative integer thermal modes. Replace \(q_i\) with \(\sum_{\alpha=1}^4q_{i\alpha}\) in the ledger.

- Choose the reacting accountant uniformly from the two participants and their four modes in either direction.
- Include independent, reversible uniform repartitions between randomly selected intracube modes and between modes on physically contacting neighbors.
- Use nearest physical face contacts and existing short bonds for transport.
- Sample one uniformly chosen mode per sink proposal.
- Start with four intracube repartition attempts per cube per sweep and sweep sink divisors \(64,128,192,256,384\).

The probability that the next reverse draw selects the exact mode receiving the join deposit falls from \(1/2\) to \(1/8\), before redistribution. This is a legitimate change in thermal state multiplicity with symmetric proposal rules.

Keep the vent as a bounded spatial source. Measure whether its actual free-port turnover sustains the desired thermal distribution. Reject this parameterization if achieving the target temperature requires global heating.

#### Arc stabilization

Add a small nonnegative local elastic energy,

\[
U_{\rm strain}
=K\sum_{i\to j}\|\delta_{ij}\|^2,\qquad
\delta_{ij}=R_i^T(p_j-p_i)-v(k_i).
\]

Test \(K=0,1,2\). Include its exact change in every hop, join and cleavage.

This favors centered local bonds and penalizes the five axial offsets per Helix5 turn. At \(K=2\), a pitch-five turn pays at least ten extra quanta relative to its planar counterpart. The worst allowed three-coordinate strain still leaves an exact reverse cost of 18 quanta.

The penalty also risks suppressing diffusion and legitimate mutation. Retain it only if tip registration improves while mobile closed rings remain viable.

**Do not introduce a permanent interior template attraction, a ring-closure detector, or an irreversible post-join cooling rule.** All three compromise the premise of G-Ext.

### 3.2 G2-B — replace the catalytic mechanism

The current \(w^{32}g_{ij}\) law is structurally incapable of passing amended C08/C13. Changing its left/right preference or rewarding straights simply changes which low-information repeat is optimal.

I would prototype the following alternative physical law.

**Material.** Use a single family of compact, conserved polar building blocks with two backbone ports, two saturable transverse ports and a permanent binary surface polarity \(\sigma_i=\pm1\). All ports use the same excitation, bond and passive-decay chemistry. Structural assembly must use these same accessible variants.

**Geometry.** Prototype \(2^3\) excluded-volume blocks with short bond displacements satisfying \(4\le\|d\|^2\le9\), excluding overlap and retaining exact swept-intersection checks. Determine port eligibility from local outward-facing directions, without demanding identical complete frames or a permanent 16-way heading match. Allow individual rotations whenever all incident constraints remain valid.

**Cooperative transition-state polarization.** For a support unit \(s\) with occupied opposing backbone ports, define the local induced polar vector

\[
\mathbf P_s=
\frac{\sigma_{\rm next}-\sigma_{\rm prev}}{2}\,\hat n_s.
\]

An unsupported end has zero induced polarization. The neighbors are its actual locally bonded partners. For every candidate reaction, including transverse assembly, compute a signed projection of nearby spectator polarizations onto the reacting port axes,

\[
S_{ij}=\sum_s \mathbf P_s\cdot\hat e_{ij,s}.
\]

Count each spectator once, use an explicitly bounded contact shell and derive \(\hat e_{ij,s}\) from the nearer reacting port's physical direction, with symmetric handling of ties. Exclude contributions dependent on the trial edge itself.

A first integer barrier law could be

\[
p_{\rm ex}=2^{-\max(0,12-3\max(0,S_{ij}-5))}.
\]

Apply the identical barrier in both directions. Each spectator contributes at most one unit, so enhanced synthesis requires at least six contributing units. The same field can favor a different target when an assembled reader's polarities or orientations change. The rule contains no product identity or copying direction.

This is a **falsifiable candidate**, with important unresolved risks.

- An isolated dimer or trimer cannot provide the required enhancement.
- Uniform and simple alternating polarity strands have zero induced polarization under this law.
- Repeating `++--` patterns, independently arranged short fragments and polarized interfaces are obvious adversarial bypass candidates.
- Six favorable contributors may be geometrically incompatible with reactant access or product escape.

Enumerate these cases before implementing the full substrate. A six-contributor threshold establishes a local support-count bound. It does not establish genuine heterogeneous structural leverage. If periodic or disconnected assemblies attain the same constructive rate, reject this law under C13.

The intended advantage over R16 and Helix5 should come from **selective, cooperative catalysis of multiple useful reactions**, including boundary construction, combined with released reproductive output. There should be no special penalty for recognizing an R16 or a helix.

### 3.3 Compartments and parallelism

**Redesign the wall from scratch.** Invest in a thin, flexible, valence-limited network assembled from the same polar material. Let the generic cooperative field accelerate transverse ligation as well as backbone ligation. This provides a possible route from heritable catalytic variation to differential surface growth.

The first compartment experiment should establish a mobile selective patch before attempting a closed shell. Require monomer transport, intact oligomer exclusion, long-chain retention and productive repair. Then test catalyst-dependent excess-area growth, neck formation and fission under C06's load variation. There is currently no demonstrated solution to that part.

For C14b, replace serial reference replay with deterministic spatially scheduled local updates, counter-based randomness keyed by spatial proposal and sweep, and symmetric conflict resolution over disjoint bounded neighborhoods. Verify reversibility for the resulting update law and identical hashes under different domain partitions. Preserve local-only motion.

Shortening thermal exchange alone cannot solve the current sweep and conflict footprint.

---

## 4. Exact next Zig experiments

Run these in order, stopping when a prerequisite fails. The numerical acceptance thresholds below are proposed engineering gates, additional to the constitutional requirements.

| Experiment | Protocol | Acceptance or rejection criterion |
|---|---|---|
| **R2.0 — correctness** | Fix insertion. Generate \(10^5\) adversarial local configurations and \(10^7\) attempted transitions. Compare incremental energy and geometry against exhaustive independent scans. Exercise periodic seams, third-party occlusion and inverse transitions. | Zero discrepancies, zero overlaps, reciprocal bonds, matching forward/reverse probabilities and observer hashes. |
| **R2.1 — attribution** | Replay the original four hot seeds for P, R16, Helix5 and P_block with edge-level logging, first retaining legacy initialization for comparison. Repeat with corrected insertion. | Reconcile every bond-count change exactly. Report original-edge repair, seed extension, feed–feed assembly, support identity and distinct pairs separately. |
| **R2.2 — thermal window** | Compare MVP, energy-only, four-mode-only and combined G2-A. Use 1,024 independent pair trials per point at the five sink divisors. Measure residence, reversal time, accountant heat and local heat tails. | Require at least 90% mismatch departure within 100 sweeps, at least 90% exact-tip retention over 500 sweeps, and less than 5% excited reversal within 100 sweeps of a correct join. |
| **R2.3 — peeling and release** | 256 independent 15/16 gap trials per surviving point for \(K=0,1,2\). Use identical density, drive and inventory across comparisons. Separately test fully supplied open arcs and preclosed release. | Record first correct arrival, both joins, tip loss, loss of interior registry, reattachment, intact closure and sustained separation. Require at least 50% gap closure and 80% conditional intact release within 500 sweeps. |
| **R2.4 — cooperative bypass** | Enumerate legal local spectator arrangements for G2-B. Challenge with monomers, trimers, disconnected fragments, uniform and periodic sequences through period eight, helical arrangements and membrane patches. | Establish a realizable accessible six-unit cooperative witness and demonstrate target-preference reversal under mutation. Reject on an equivalent periodic or interface bypass. |
| **R2.5 — free feed** | At least 32 seeds per competitor, equal initial support material and total conserved variant inventories, spatially bounded vents, matched exposure followed by shared-pool competition. Include no-catalyst, unseeded and identical-state zero-input controls. | Require independently separated free-feed descendants that themselves generate separated descendants. Measure supply-conditioned information, ancestry matrices and released active output per initial support cube per sweep. |
| **R2.6 — mobile boundaries** | At least 2,000 entry trials per cargo class and comparable time horizons. Include monomers, dimers, trimers and 15–20-unit chains, static and mobile controls, straight aperture, sealed wall and missing wall. | Measure first-passage flux, reopening, leakage, repair and resource consumption. Advance only if functional permeability survives long enough to support growth and fission. |
| **R2.7 — ecological audit** | Measure isolated and crowded diffusion for \(L=5,10,20,40\). Benchmark at least 200 actual composites or 30–50 compartments, including mandatory observers and full physical population. | Demonstrate polynomial mobility, reproducible partitioned execution, competition across material shares and 100–1,000 generations on one machine in the common regime. |

For the observer, the minimum additional event record is

```zig
const EdgeEvent = struct {
    draw: u64,
    i: u32,
    j: u32,
    support_i: u32,
    support_j: u32,
    channel: Channel,
    delta_u: i64,
    q_before: i64,
    q_after: i64,
    g_num: u32,
};
```

Classify ancestry, original edges, recrossings and reproductive descendants offline. Preserve zero observer interference. Report confidence intervals, censored trials and per-seed results.

A useful immediate throughput gate follows from the existing benchmark. At 2.07 million attempts/s and \(N=8,000\), four hours permit approximately **466 sweeps per generation for 1,000 generations**, or 4,658 for 100 generations. This is already optimistic because Exp 2A contains only one seed ring, omits the replication observer and changes density with \(N\).

## Final recommendation

| Component | Decision |
|---|---|
| Activation-discount release | **Preserve** |
| Integer Creutz accounting and reversible channels | **Preserve and strengthen verification** |
| Exact geometry predicates | **Preserve, fix initialization and reduce reach** |
| Current thermal schedule | **Replace** |
| Interior-free growing arcs | **Retain provisionally and measure tip registration** |
| Chiral parallel-copy kernel | **Redesign from scratch** |
| Six-port masonry compartment | **Redesign from scratch** |
| Claimed Helix5 productive dominance | **Withdraw pending corrected attribution** |

The most promising discovery is that a substantially lifted daughter arc can retain its two productive anchors, recruit the missing cube, close and release. That mechanism could resolve a genuine product-inhibition problem.

The decisive next question is whether substrate-resident heterogeneous machinery can exploit that release mechanism more productively than its periodic competitors. Until that is demonstrated alongside turnover, permeability and practical kinetics in one common regime, G-Ext remains an interesting experimental substrate with an unsuccessful evolutionary architecture.