# Proposal H — Independent H0 audit

**Decision: Uphold KILL H as written. Retain the 3D BFM substrate. Reject the claim that all five experimental verdicts are scientifically airtight.**

The most consequential findings are a microscopic reversibility bug in the chemistry, a misleading immobilization metric, and substantially better long-duration bilayer performance than the original report establishes.

The frozen [§6 decision rule](proposals/g3_allosteric_lattice/ASTRA_R30_AUTO_AUDIT.md#L150) still supports stopping H. Spontaneous compartment formation remains unsuccessful, and constructive leverage remains undemonstrated.

## 1. Revised scorecard

| Gate | Reported | Independent verdict |
|---|---|---|
| H0.1 Geometry | PASS | **PASS.** Strong evidence for the geometric kernel. |
| H0.2 Mobility | FAIL | **Inconclusive as an arrest test.** Sticky slowdown is real. The reported immobilization interpretation is unsound. |
| H0.3 Compartments | FAIL | **FAIL overall.** Spontaneous assembly fails. Prepared-shell retention performs considerably better over a longer observation window. |
| H0.4 Constructive bypass | FAIL | **FAIL to demonstrate advantage.** Chemistry violates detailed balance, and the published rankings are underpowered. |
| H0.5 Scale | PASS | **Provisional throughput pass.** Ecological feasibility and Section V compliance remain unverified. |

## 2. Reproduction

I audited commit `cf9b0c3` using Zig `0.17.1`.

The workspace is read-only. `zig build test`, the ReleaseFast rebuild and the complete `h0` command encountered filesystem errors. Automatic approval rejected requests for the necessary write access and debugger access. Consequently, I cannot certify a clean rebuild or independently confirm the native wall-clock measurements.

I completed the following alternative verification.

| Check | Result |
|---|---|
| Latest cached Zig test executables | **65/65 passed**, across 17 executables |
| Native `h0_1` | Exact match, including 275,537 legal hops |
| Native `h0_4` | All 12 reported arm rows matched |
| Independent in-memory implementation of H0.2 | All 12 mobility rows matched to reported precision |
| Independent H0.3 implementation | All assembly, permeability and coalescence rows matched |
| Independent Section V replay | `9db8954cf083b498` matched |
| Independent unpowered controls | `−768 → −1069` and `−576 → −576` matched |
| Wall-clock projection arithmetic | 3.58 and 27.14 hours confirmed |

The independent implementation used the repository's PRNG algorithm, seeding order, energy law and measurement definitions. I also used it for the additional experiments below. Those extensions are independent computational checks, not fresh Zig executions.

## 3. Geometry, thermodynamics and conservation

### Geometry is the strongest result

[bfm.zig](proposals/h_voxel_fold/bfm.zig#L19) correctly constructs the 108-vector set. The integer segment and swept-triangle predicates are sound for the coordinate ranges used.

I independently enumerated the local bond geometry, including all symmetry-distinct legal axial hop configurations. I found no legal swept-bond crossing or penetration into a nonincident bead's open interior.

I also identified a second useful ligation regression case beyond P3.

- Existing bond `(0,0,0) → (3,1,0)`
- Proposed bond `(2,−1,0) → (1,2,0)`
- Intersection `(1.5,0.5,0)`

These are legal `P(3,1,0)` vectors with nonoverlapping endpoints. The existing general piercing guard should reject this case.

The periodic leading-face checks, coarse-grid indexing and minimum-image reconstruction in [world.zig](proposals/h_voxel_fold/world.zig#L191) are consistent for the supported box sizes.

Remaining caveats:

- The million-proposal oracle exercises hops, with one explicit adversarial ligation fixture. It does not independently audit a million ligation proposals.
- `verifyInvariants()` does not check existing bond intersections.
- `addBead()` can collide with the `u16` sentinel at 65,535 existing beads. This matters for future scale-out.
- `localPairEnergy()` includes covalently bonded neighbors despite its nonbonded documentation. The implemented Hamiltonian is internally consistent, but bonded complementary pairs gain additional attractions that influence folding.

### Critical bug — the chemistry violates detailed balance

The defect is in [h0.zig:1493–1588](proposals/h_voxel_fold/h0.zig#L1493), outside the ordinary Metropolis hop kernel.

Consider this legal configuration:

```text
A = (0,0,0)
F = (3,0,0), bonded to A
B = (0,2,0), free
```

The forward exchange can form A–B because B lies within the allowed reaction contact range. The reverse exchange cannot select F because its squared distance from A is nine, exceeding the permitted six.

The forward transition therefore has positive probability while its immediate microscopic reverse has zero probability.

**This occurs frequently in the actual experiment.** My independent replay identified 69 of 123 forward reactions across the eight catalytic arms with this reverse-legality defect.

The minimal repair requires both the incoming and departing partners to satisfy the same contact restriction before proposing exchange.

The ordinary hop kernel otherwise implements consistent local Metropolis differences. I found no evidence of matter creation, disappearing F beads, or energy drift in the tested configurations. Exact potential accounting alone does not establish microscopic reversibility.

## 4. H0.2 — Sticky slowdown is real, immobilization is mismeasured

The critical line is [h0.zig:587](proposals/h_voxel_fold/h0.zig#L587).

```zig
if (dr2 < 4.0) immob += 1;
```

This counts chains ending within one bead diameter of their initial center of mass. A chain can travel several diameters and return.

I repeated the measurement while recording whether each chain had **ever** exceeded that displacement, sampled every 50 sweeps.

| Original regime | Reported immobilized | Never exceeded one diameter |
|---|---:|---:|
| Dilute L20 | 1/24 | 0/24 |
| Folded −3 | 2/24 | 0/24 |
| Deep fold −4 | 5/24 | 0/24 |
| Crowded 24% | 1/50 | 0/50 |
| Melt 39% | 6/80 | 0/80 |
| Crowded 24% + fold −3 | **12/50** | **0/50** |

An additional four-seed paired comparison at 24% crowding produced:

| Measurement | Athermal | Sticky −3 |
|---|---:|---:|
| Mean \(D\) | 0.000956 | 0.000296 |
| Endpoint immobilization | 8/200 | 41/200 |
| Never exceeded one diameter | 0/200 | 1/200 |

The matched slowdown is approximately **3.23×**. Complementary interchain contacts also increased substantially, supporting the aggregation interpretation.

The remaining scientific weaknesses are single-origin MSD estimation, insufficient equilibration, relaxation estimates extending beyond the observation window, and the absence of a folded/crowded length series.

The gate implementation also excludes the combined crowded-folded arm from its actual maximum-immobilization decision at [lines 691–695](proposals/h_voxel_fold/h0.zig#L691).

**Conclusion:** Preserve the dilute Rouse-like mobility result and the sticky slowdown finding. Withdraw the assertion that 24% of chains were physically immobilized. The frozen mobility question remains open for functional folded structures.

## 5. H0.3 — The most important positive surprise

### Spontaneous assembly still fails

I reproduced zero qualifying cavities across all five original architectures. Additional sampling every 400 sweeps also found none.

However, the prepared vesicle is a mixture of **215 P–H–H trimers and 111 P–H dimers**, whereas the spontaneous experiments use separate pure architectures.

I therefore tested that exact 867-bead mixture at the strong-shell parameters in a random `64³` soup, across three independent seeds, for 64,000 sweeps.

**Zero qualifying cavities in all three runs**, sampled every 2,000 sweeps.

That considerably strengthens the negative assembly result while leaving other lipid architectures and concentrations unresolved.

### Prepared bilayers deserve a revised verdict

I extended the original strong-shell trajectory to 64,000 sweeps and repeated it with two additional seed pairs. I also ran corresponding free-diffusion controls using the same initial cargo and tracer coordinates with the shell removed.

| Measurement at 64,000 MCS | Strong prepared shells | Matched free controls |
|---|---:|---:|
| L18 cargo retained | **9/9** | 0/9 |
| Internal monomers exited | 37/37 | 37/37 |
| Dimers leaked | **14/17** | 17/17 |
| External monomers entered | 4/48 | 39/48 |
| Parasites entered | 0/24 | 13/24 |

All three prepared shells survived the implemented radial integrity criterion. No cargo bead crossed the outer radius threshold in the sampled observations.

This is encouraging evidence for genuine differential transport. The original observation of zero dimer leakage was predominantly a consequence of the short window.

Important limitations remain:

- Nine retained chains cannot establish a population retention probability above 90% with high confidence.
- The bead-accessible continuous seal criterion remains zero. The radial integrity measurement cannot distinguish a perforated shell from several other connected morphologies.
- The claimed 81-fold inward transport slowdown was inferred from volume, without a measured inward rate ratio.
- The coalescence test uses different parameters and begins with a 1,494-bead connected cluster, already larger than either individual shell. Its cluster-count reduction cannot establish membrane fusion.

**Revised conclusion:** Prepared shells survive the ten-transit-time test in these exploratory runs and show useful size discrimination. Spontaneous formation still fails the frozen foundation gate.

## 6. H0.4 — Constructive bypass remains unresolved mechanistically

Three weaknesses compound the detailed-balance defect.

1. The hinge merely detects a bent contact geometry. There is no implemented fuel-dependent conformational switching cycle.
2. The cleft counts nearby catalyst beads from arbitrary disconnected chains. Four contacts can arise from ordinary aggregation.
3. [Lines 1695–1703](proposals/h_voxel_fold/h0.zig#L1695) count intact products unbound at the final instant. This misses products released earlier and subsequently rebound.

I independently repeated both modes over **12 seeds**, imposing symmetric reaction contact eligibility. I counted distinct product pairs observed catalyst-free every ten sweeps.

| Catalyst, 60 beads | Hinge releases | Four-contact releases |
|---|---:|---:|
| Trimers | 34 | 4 |
| Unfolded L20 | **51** | 17 |
| Periodic L20 | 36 | **23** |
| Heterogeneous L20 | 32 | 16 |

These are aggregate counts across 12 runs per arm.

The heterogeneous structures still show no reproducible constructive advantage. The original claim that trimers consistently beat the heterogeneous four-contact cleft is considerably weaker after correcting the chemistry.

The structural C13 objection remains decisive. A local hinge is available to a trimer by construction, and raw contact density is available to disconnected aggregates.

**Reject both mechanisms as demonstrated solutions to C13.** Avoid claiming that these experiments exclude all sequence-dependent mechanical clefts.

## 7. H0.5 and mandatory Section V

The throughput result is useful, but [H0_RESULTS.md](proposals/h_voxel_fold/H0_RESULTS.md) overstates its scope.

### The 128³ benchmark contains no qualifying sealed compartments

I reconstructed the benchmark's smaller `R_in=8, R_out=13` shells and applied the existing cavity detector.

| Measurement | Initial | After 120 MCS |
|---|---:|---:|
| Amphiphile clusters | 60 | 74 |
| Qualifying bead cavities | **0** | **0** |
| Largest bead cavity | 1 | 8 |

Thirty calls to the shell constructor do not establish thirty functioning compartments. The cargo chains are also placed throughout the box without requiring encapsulation.

Further issues:

- The advertised 10–12 million hops/s are **attempted** hops. Independently reproduced acceptance rates were 17.0% and 27.6% for the two benchmark populations.
- The timings cover just 600 and 120 sweeps, excluding chemistry.
- The projection caps the diffusion contribution at 50,000 sweeps and uses dilute relaxation.
- Using the measured crowded-folded diffusion instead gives approximately 156,035 sweeps for the same 16-voxel diffusion estimate, or **109 hours per 1,000 hypothetical generations** at the reported `128³` speed.
- The actual pass expression checks only the `64³` projected time.

### Section V compliance

| Requirement | Audit |
|---|---|
| Observer independence | Partial. Hash reproduced, but the replay fixture experienced **zero chemical exchanges**. |
| Hot and cold ledgers | Partial. Zero-temperature quench works. Cold control receives endpoint verification only. |
| Unseeded turnover | Inadequate. Finite activated feed with practically absent reversal cannot establish sustained turnover. |
| Silent control | Fails the same-initial-state requirement. Free A, B and F replace the activated preparation. |
| Free-feed replication | No replication demonstrated or legitimately countable. |
| Heritable information | Untested. |
| Common regime | Failed. Mobility, shell, chemistry and throughput use different populations and parameters. |

The PPM images are useful diagnostics. They are not Section V.5, which actually requires a common regime.

## 8. Single highest-value Round 6 experiment

**Fund a 3D BFM cooperative mechanical-clamp pre-screen with saturating, directional reversible contacts.**

The central unresolved question is whether an extended heterogeneous structure can produce a constructive advantage while remaining mobile under realistic crowding.

The experiment should reuse the verified BFM geometry and replace unlimited complementary attraction with one saturable directional binding site per relevant bead. Local, reversible conformational strain should physically couple substrate binding, alignment and product release across an extended structure.

Freeze four acceptance conditions before collecting data:

1. **Mobility:** Demonstrate diffusion and relaxation across the full length series under crowding, measuring first passage, persistent trapping and interchain aggregation.
2. **Constructive leverage:** Demonstrate a statistically reproducible advantage in distinct, persistently released products per material per sweep against trimers, unfolded chains, periodic repeats, disconnected clusters and membrane interfaces.
3. **Thermodynamics:** Require symmetric exchange eligibility, exact energy accounting, active replay fixtures and genuine Section V controls.
4. **Common regime:** Repeat the successful chemistry under the same crowded conditions at 200-chain scale.

Do not encode chain length, sequence identity, connectivity or a prescribed pocket into the catalytic eligibility rule. The extended structure must earn its advantage through the physical interaction law.

Keep the strong prepared bilayer as a subsequent transport fixture. Defer vesicle growth and fission until productive structural leverage survives this screen.

---

**Bottom line:** H has produced a valuable reusable polymer engine and surprisingly promising passive compartment physics. Its strongest remaining failure is the absence of demonstrated constructive leverage in a common mobile regime. That should determine Round 6.

No repository files were modified. The read-only environment prevented saving this audit into the existing empty `ASTRA_H0_AUDIT.md` file.