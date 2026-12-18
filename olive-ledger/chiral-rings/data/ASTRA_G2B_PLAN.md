# G2-A audit and G2-B implementation recommendation

**Decision: Advance to the standalone R2.4 falsification experiment. Hold the full G2-B engine.**

G2-A establishes enough of the thermodynamic mechanism to justify investigating a replacement architecture. However, R2.0 needs stronger verification, R2.2 and R2.3 formally fail their original gates, and **the proposed additive polarization law admits a concrete C13 bypass** under the geometry specified below.

I read all five requested files, reran R2.0–R2.3 using the existing executable, and ran all 12 cached G-Ext unit tests successfully. The sandbox rejected approval for a fresh `zig build test`, so this is a source audit and existing-binary reproduction. I independently checked the proposed bypass coordinates, polarization scores, sterics, bond intersections and access paths with a small mathematical enumeration.

## 1. Audit of R2.0–R2.3

| Gate | Verdict | Finding |
|---|---|---|
| R2.0 | **Partial pass** | Substantial correctness improvements. Independent transition oracle remains incomplete. |
| R2.1 | **Pass, with attribution caveats** | Exact bond-count reconciliation and Helix5 repair diagnosis reproduced. |
| R2.2 | **Near-pass** | Excellent energy hierarchy improvement. Reversal remains above threshold. |
| R2.3 | **Mechanism supported, gate failed** | Prepared-arc closure and release are promising. Arrival-conditioned and sustained-release claims need correction. |
| R2.4 | **Proceed immediately** | Implement a small enumerator with explicit rejection fixtures before substrate development. |

### R2.0 — Correctness and throughput

The following fixes are implemented correctly in `world.zig`.

- `318–368` — insertion checks existing bond segments.
- `936–1010` — dynamic affected-energy storage eliminates silent truncation.
- `1140–1153` — structural rotation physically permutes face excitations.
- `680–747` — checked energy aggregation and substantially improved replay fingerprint.
- `1626–1749` — species inventories, reciprocal ports, bond geometry, sterics and bucket consistency.
- `1177–1278` — reversible local heat redistribution and distinct-mode intracube mixing.

My throughput reproduction was very close to the report.

| N | MVP sweeps/s | G2-A sweeps/s | Speedup |
|---:|---:|---:|---:|
| 2,048 | 401.4 | 800.1 | 1.99× |
| 8,000 | 32.0 | 130.9 | 4.09× |

This is a meaningful improvement. C14b remains open because the serial sampler and wide mechanical dependencies remain.

**Three outstanding correctness issues:**

1. `rev2.zig:177–249` performs **600 invariant checks across 10 million draws**, rather than 10 million independent oracle comparisons. `verifyInvariantsExhaustive` also reuses production visibility, geometry and bucket routines. It cannot detect every correlated error or erroneous rejection.
2. The dedicated occlusion fixture tests hopping into and out of occlusion. It does not actually exercise the advertised bond-creation and bond-deletion cases.
3. `world.zig:169,180,1260,1273,1593` still contains silent observer allocation failures or unchecked arithmetic. The replay fingerprint also omits the legacy insertion flag.

**Required before transferring the engine:** add a brute-force, bucket-independent reference evaluator for proposed moves, including rejected moves, inverse proposals, both exchange channels and third-party discount changes. Run the originally requested \(10^5\) local configurations. Establish explicit arithmetic horizon bounds and make observer allocation failure invalidate the experiment.

These checks can proceed alongside R2.4.

### R2.1 — Attribution

I reproduced all 32 runs with `recon_err=0`, including Helix5's **2,104/2,242 original-edge repairs**.

The principal correction stands. Helix5's apparent catalytic dominance was predominantly recrossing.

Two reporting details remain:

- `rev2.zig:418–422` classifies every non-original join involving a seed cube as tip extension. Separate genuine original-tip extension, seed–feed repair and seed–seed rewiring.
- `rev2.zig:425–431` includes unbraced excited joins in the distinct-pair set and counts passive reassembly as unbraced. Publish distinct braced, unbraced and passive pairs separately, with support identities.

The existing edge-event structure is sufficient for most of this correction.

### R2.2 — Thermal window

The revised energy hierarchy is sound at zero strain:

\[
E_{\rm mismatch}=2,\qquad
E_{\rm tip}=16,\qquad
E_{\rm reverse}=24,\qquad
E_{\rm double}=32.
\]

I reproduced the combined configuration's results.

| Sink | \(T_{\rm eff}\) | Mismatch departure | Tip retention | Reversal |
|---:|---:|---:|---:|---:|
| 64 | 1.05 | 99.1% | 95.0% | 5.9% |
| 128 | 1.54 | 100% | 94.5% | 6.8% |
| 192 | 1.74 | 100% | 93.3% | 7.4% |
| 256 | 1.91 | 100% | 93.1% | 6.3% |
| 384 | 1.86 | 100% | 94.2% | 8.1% |

**The \(1/17\) calculation is correct for the restricted two-event race.** With \(M=4\) modes and \(r\) intracube mixes per sweep,

\[
P_{\rm race}
=\frac{1/(2M)}{1/(2M)+2r/M}
=\frac1{1+4r}.
\]

Thus \(r=4\) gives 5.88%, and \(r=8\) gives 3.03%.

It is not an exact prediction of 100-sweep reversal. Redistribution can leave an affordable mode, other heat channels compete, and subsequent thermal fluctuations can restore affordability.

There are three important experimental qualifications.

- `rev2.zig:493–527` estimates temperature from eight snapshots after 400 sweeps of burn-in. At \(p=0.592\), a geometric distribution predicts mean \(q=1.45\), versus the measured 1.55. The measured \(P(q\ge8)=2.3\%\) also exceeds \(0.592^8=1.51\%\).
- `rev2.zig:551–666` disables vents in the pair trials and initializes geometric heat around pinned supports and predominantly pinned bath cubes. These measure controlled transients.
- Test E uses a **doubly excited** cube, giving 32 quanta of adhesion. A genuine growing tip with one remaining excitation has only 16. Test R counts any strand excited unjoin, including the support edge.

**Next calibration:** run \(r=4,8\) at sinks 192 and 256, with 4,096 trials per point. Include actual single-excitation tips, continuous residence tracking, edge-specific reversal times, and mobile bounded-vent baths. Measure reactive-site heat tails at \(2,8,16,24,32\), spatial gradients, and convergence from hot and cold starts.

Retain the original `<5%` reversal requirement. Eight mixes is a promising candidate awaiting measurement.

### R2.3 — Closure and release

The underlying mechanism is credible. Conditioning on the published counts gives:

| K | Arrival | Closure | Closure/arrival* | Detachment/closure |
|---:|---:|---:|---:|---:|
| 0 | 16/256 | 12/256 | 75.0% | 100% |
| 1 | 22/256 | 12/256 | 54.5% | 91.7% |
| 2 | 17/256 | 10/256 | 58.8% | 80.0% |

\*The implementation does not establish that the numerator is a subset of the denominator.

The remaining observer problems are consequential:

- `rev2.zig:870–888` records arrival by position and frame, without requiring actual docking, excitation, accessibility or subsequent recruitment of that cube.
- `rev2.zig:40–58` checks return to one starting cube after 16 links. It does not explicitly require 16 distinct members or preservation of all 15 original arc members.
- `rev2.zig:911–922` terminates at the first detached snapshot. Reattachment and later destruction are unobserved.
- Tip-loss statistics still exclude successful trials. Interior lift can first be observed on the closure sweep.
- The fully supplied open-arc control requested in the original gate is missing.

Even accepting the reported nesting, the 95% Wilson intervals for 12/16 closure and 12/12 release are approximately **50.5–89.8%** and **75.8–100%**.

**Recommendation:** retain \(K=0\) as the reference. Implement an event-based observer requiring the original ordered arc plus one identified recruit, both gap joins, exact tip registration, and uninterrupted intact separation for 100 sweeps. Record first detachment, reattachment and integrity at +500 separately.

Run a supplied-gap control to distinguish encounter dilution from capture and closure failure. The \(1/384\) explanation is plausible, but its exclusive causal role has not been demonstrated.

Do not spend substantial effort optimizing free-feed replication in G2-A. Its fixed parallel-copy law already fails C08.

---

## 2. Exact R2.4 candidate specification

The following is my proposed concrete completion of the underspecified law in `ASTRA_REVIEW.md`. Freeze these choices for the first falsification run.

### 2.1 Material and geometry

Use integer cube centers \(p_i\in\mathbb Z^3\), with excluded interiors

\[
C_i=p_i+(-1,1)^3.
\]

Two blocks are legal iff their minimum-image displacement satisfies \(\|d\|_\infty\ge2\).

Each conserved block contains:

```zig
const Block = struct {
    pos: Vec3,
    rot: u8,          // 24 proper cubic rotations
    sigma: i8,        // immutable +1 or -1
    ports: [4]Port,
    q: [4]i64,
};
```

Define its body axes

\[
b_i=R_i\hat x,\qquad n_i=R_i\hat y.
\]

Port order is \((-b_i,+b_i,-n_i,+n_i)\). The first pair defines the backbone. The second pair provides transverse connections. All four ports share the same chemistry.

The allowed displacement set is

\[
\mathcal V=\{d\in\mathbb Z^3:4\le d\cdot d\le9\}.
\]

There are exactly **96 vectors**.

| Absolute sorted components | Multiplicity |
|---|---:|
| 200 | 6 |
| 210 | 24 |
| 211 | 24 |
| 220 | 12 |
| 221 | 24 |
| 300 | 6 |

For a candidate pair of outward port axes \(u_i,u_j\), require

\[
u_i\cdot d\ge2,\qquad u_j\cdot d\le-2.
\]

Allow every port combination satisfying these conditions. Reject duplicate edges, occupied ports, third-block penetration and nonincident bond intersections.

Use center-to-center segments, unit axial hops and reversible quarter-turn rotations. Require legal incident bonds after either move. Retain the exact swept-box and swept-triangle predicates, rescaled to width two. Treat rotation as reorientation of the internal port frame within unchanged cubic exclusion.

### 2.2 Induced polarization

Let \(s^-\) and \(s^+\) denote actual partners on the two backbone ports.

\[
P_s=
\begin{cases}
\displaystyle\frac{\sigma_{s^+}-\sigma_{s^-}}2 n_s,
&\text{both backbone ports bonded},\\
0,&\text{otherwise}.
\end{cases}
\]

Consequently \(P_s\in\{0,\pm\hat x,\pm\hat y,\pm\hat z\}\).

Compute this directly from physical pointers. No strand identification, component traversal, sequence recognition or stored catalytic status.

### 2.3 Spectator shell and exact tie-breaking

For the proposed edge \(e=(i,a,j,b)\), evaluate polarization in the graph with \(e\) removed, in either reaction direction.

Use the union shell

\[
H_{ij}=\{s\ne i,j:
\min(\|p_s-p_i\|^2,\|p_s-p_j\|^2)\le9\}.
\]

Count each cube once. Define physical port centers \(c_i=p_i+u_i\), \(c_j=p_j+u_j\).

For each spectator let \(d_i=\|p_s-c_i\|^2\), and similarly \(d_j\). Define the doubled projection axis

\[
E_s=
\begin{cases}
2u_i&d_i<d_j,\\
2u_j&d_j<d_i,\\
u_i+u_j&d_i=d_j.
\end{cases}
\]

Then

\[
S_2=\sum_{s\in H_{ij}}P_s\cdot E_s,\qquad
S=\left\lfloor S_2/2\right\rfloor.
\]

Use signed integer arithmetic and Zig `@divFloor`. This handles ties symmetrically and avoids storage-order dependence.

### 2.4 Barrier law

Keep the proposed law unchanged:

\[
h=\max(0,12-3\max(0,S-5)),\qquad
p_{\rm ex}=2^{-h}.
\]

| S | Exchange probability |
|---:|---:|
| ≤5 | 1/4096 |
| 6 | 1/512 |
| 7 | 1/64 |
| 8 | 1/8 |
| ≥9 | 1 |

```zig
fn barrierShift(score2: i32) u6 {
    const s = @divFloor(score2, 2);
    return @intCast(@max(0, 12 - 3 * @max(0, s - 5)));
}
```

Apply `rng.chancePow2(barrierShift(score2))` identically in both directions.

For the reference proposal sampler, choose a uniform cube, one of four ports, one of its 22 outward-eligible displacement vectors and one of four destination ports. Invalid proposals are self-loops. This supplies a simple symmetric reference probability independent of occupancy.

### 2.5 Activation-discount release

Remove the G2-A heading comparison and prescribed lower docking geometry entirely.

For each port \(a\), define a local polarization projection

\[
F_{ia}=\sum_{\substack{s\ne i\\\|p_s-p_i\|^2\le9}}
P_s\cdot u_{ia}.
\]

For the first experiment use the explicit cooperative discount

\[
D_{ia}=16\,\mathbf1[F_{ia}\ge6].
\]

The Hamiltonian is

\[
U=8N_{\rm bond}
+\sum_{ia}\mathbf1[\text{excited}_{ia}](32-D_{ia}),
\qquad E=U+\sum_{im}q_{im}.
\]

Use \(K=0\) initially.

- Excited exchange consumes two port excitations and creates one physical bond.
- Passive exchange connects two bare ports and reverses with the same nonzero barrier. Retain G2-A's opposing-port protection rule provisionally.
- Recompute **all affected discounts**, including third parties whose polarization changes when a backbone edge forms or breaks.
- Charge the complete \(\Delta U\) to one uniformly selected participant/mode. Reject unaffordable moves.
- Retain bounded vents, reversible mixing and exact source/sink ledgers.

A maximally discounted join deposits 24 quanta when other terms remain unchanged. Consumed excitations cease contributing adhesion automatically.

This specification introduces no copy opcode, heading match, product detector or privileged structural species. C08 and C13 nevertheless require empirical falsification.

---

## 3. Immediate R2.4 rejection witness

**The additive field can be saturated by periodic interfaces and disconnected short fragments.**

The following should be your first Zig regression fixture. I independently verified its geometry and scores.

### Fixture A — Two period-four interfaces

Put the reactive blocks at

\[
p_i=(0,0,0),\quad p_j=(3,0,0),\qquad
u_i=+\hat x,\quad u_j=-\hat x.
\]

For each \(x\in\{0,3\}\), \(z\in\{-2,+2\}\), construct a five-block backbone row

\[
p_t=(x,2t,z),\qquad t=-2,-1,0,1,2.
\]

Set \(b_t=+\hat y\), with successive backbone bonds. Choose

\[
\sigma_t=(+,+,-,-)_{t\bmod4}.
\]

Define \(f=+1\) at \(x=0\) and \(f=-1\) at \(x=3\). Orient each row's transverse axis using

\[
n_t=f\frac{\sigma_{t+1}-\sigma_{t-1}}2\hat x.
\]

Use the periodic continuation to assign endpoint orientations.

Optionally connect corresponding rows across \(x=0\) and \(x=3\) using transverse bonds.

Every interior row member now has

\[
P_t=f\hat x.
\]

| Arrangement | Support blocks | S | \(p_{\rm ex}\) |
|---|---:|---:|---:|
| One connected sheet | 10 | 6 | 1/512 |
| Two connected sheets | 20 | 12 | 1 |
| Four disconnected five-block rows | 20 | 12 | 1 |

With two sheets, both reacting ports also obtain \(F=6\), hence the full discount and 24-quanta join pulse.

The channel along \(y=z=0\) is open. Reactants can approach from opposite x-directions. The joined product can escape by alternate single-block hops, oscillating between bond lengths two and three.

This witness achieves the maximum possible catalytic probability, full activation discount and an accessible release path.

### Fixture B — Twelve disconnected trimers

The stronger bypass uses no extended support component.

For each \(x,f\) above and each \(u\in\{-1,+1\}\), create three independent trimers. Their member positions, indexed by \(t=-1,0,1\), are

\[
\begin{aligned}
A_t&=(x,2t,2u(1+|t|)),\\
B_t&=(x,2u(1+|t|),2t),\\
C_t&=(x-2f|t|,2u+2t,2u).
\end{aligned}
\]

Use backbone directions \(+\hat y,+\hat z,+\hat y\), respectively. Assign each trimer polarity sequence \((-,+,+)\) and \(n=f\hat x\).

All backbone displacements are legal. Only the middle member of each trimer polarizes.

The verified result is

\[
\boxed{S=12,\quad F_i=F_j=6,\quad p_{\rm ex}=1.}
\]

The same axial entry and product-escape path remains available.

This is a direct C13 failure for the specified law.

The underlying problem is structural. A period-four sequence produces nonzero induced polarization at every internal site, while a half-turn about the backbone reverses the transverse axis without changing backbone eligibility. Independent local orientations can therefore rectify the alternating induced signs. An additive sum cannot distinguish a coherent heterogeneous reader from separately arranged contributors producing the same field.

Raising the threshold from six to nine does not fix either fixture.

---

## 4. Exact Zig adversarial search suite

Implement this as a standalone `r24.zig` with no dependency on the G2-A world sampler.

### 4.1 Enumeration strategy

1. Fix the first reactant at the origin. Enumerate all 96 displacements and legal port-axis combinations.
2. Canonicalize under the 24 proper cubic rotations and endpoint exchange. Preserve chirality and polarity distinctions.
3. Generate spectator centers in \(H_{ij}\), including every possible supporting neighbor one legal bond beyond that shell.
4. Enumerate legal bonded placements using depth-first search, occupancy masks, port masks, exact segment tests and reversible backtracking.
5. Precompute each placement's signed score contribution. Prune whenever the remaining optimistic score cannot reach six.
6. Retain negative contributors, shared neighbors and off-shell partners when evaluating actual configurations.
7. For every promising configuration run a bounded local-move search for reactant entry, join and intact product escape.

Use the following initial finite search domains. These are engineering bounds. A negative result establishes exclusion only within the enumerated domain.

| Suite | Required enumeration |
|---|---|
| **R2.4a — Algebra** | All rotations, vectors, port pairs, endpoint swaps, ties, polarity combinations and trial-edge insertion/removal. |
| **R2.4b — Minimal supports** | All legal isolated monomers, dimers, open/closed trimers and four- to five-block chains. Establish analytic and enumerated maxima. |
| **R2.4c — Disconnected fragments** | Pack legal trimers first, then fragments of lengths 2–5, up to 12 components. Include mixed polarities, independent rolls and shared spatial neighborhoods. Run Fixture B first. |
| **R2.4d — Periodic sequences** | All \(\sum_{p=1}^{8}2^p=510\) raw binary words. Enumerate phases, reversals, backbone directions, independent rolls, periodic geometric repeats and finite truncations. Include `++--` explicitly. |
| **R2.4e — Rings and helices** | Closed polygons through length 24, periodic backbone motifs through eight steps, screw rotations \(0,\pm90^\circ,180^\circ\), both handednesses and axial pitches 1–8. Include adjacent turns and coaxial multi-strand arrangements. |
| **R2.4f — Interfaces** | Single and double layers, parallel and crossed rows, spacings 2 and 3, staggered registries, edges, corners, pores, terraces and curved local patches. Enumerate periodic polarity/orientation cells up to eight sites. Run Fixture A first. |
| **R2.4g — Heterogeneous witness** | Connected 8–24-block supports. Search for constructive backbone and transverse targets, then enumerate single-polarity substitutions and legal local orientation mutations. |

Use exact branch-and-bound where feasible. Report incomplete branches and search budgets explicitly. Randomized searches can discover counterexamples but cannot certify their absence.

### 4.2 Accessibility and selectivity

For each candidate, record:

```zig
const Witness = struct {
    support_blocks: u16,
    components: u16,
    largest_component: u16,
    score2: i32,
    barrier_shift: u6,
    discount_i: i32,
    discount_j: i32,
    delta_u: i64,
    entry_steps: u16,
    escape_steps: u16,
    support_hash: u64,
};
```

Component information belongs exclusively to the search observer.

Require an explicit legal path beginning with free reactants outside the support shell and ending with the bonded product outside it. Use unit hops, quarter-turns, swept checks and exact energy affordability. Start with a depth-64 search and report censored cases.

For C08, place two simultaneously available, geometrically distinct targets \(A,B\). Require a reader mutation to reverse their relative constructive rates. My suggested engineering threshold is

\[
\frac{k_A}{k_B}\ge8
\quad\longrightarrow\quad
\frac{k'_B}{k'_A}\ge8.
\]

Include backbone-versus-transverse competition and identical-state silent controls. Preserve total polarity inventory by exchanging the mutated variant with a remote reservoir block.

### 4.3 Decision rule

Reject the law immediately if any prohibited bypass achieves the heterogeneous witness's constructive rate, accessibility and release capability.

A surviving law must demonstrate:

- A realizable cooperative effect spanning at least six contributing units.
- Selective mutation-dependent redirection between heterogeneous targets.
- No equivalent short-fragment, periodic, helical or interface bypass within the tested domain.
- Exact forward/reverse barrier symmetry and energy accounting.

Passing R2.4 would authorize kinetic experiments. C13's reproductive advantage and C10's ecological competition still require R2.5.

## 5. Recommended development order

1. **Implement Fixtures A and B first.** Expect rejection of the additive polarization candidate.
2. Complete the independent R2.0 oracle and corrected R2.2/R2.3 observers.
3. Test the eight-mix thermal schedule.
4. Redesign the polarization mechanism around physically coupled, orientation-constrained multi-site interactions that cannot be independently rectified by disconnected fragments. Subject every replacement to the same bypass fixtures.
5. Build the full G2-B substrate only after a candidate survives R2.4.

**Preserve G2-A's thermodynamic machinery and activation-discount release. Withdraw the claim that every engineering gate passed. The immediate scientific priority is finding a genuinely cooperative catalytic law that survives the explicit periodic and disconnected counterexamples above.**