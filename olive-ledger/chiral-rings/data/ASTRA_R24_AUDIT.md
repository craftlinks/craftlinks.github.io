# G2-A verification and R2.4 adversarial audit

**Verdict: Retain the G2-A thermodynamic machinery. Reject Laws 3 and 4 as advancement candidates. Hold the full G2-B engine.**

Both CrossWeave laws admit substantially stronger bypasses than the current harness reports. I also found a connected 24-block Law 4 witness, which establishes that the shell is not completely sterically prohibitive. Its selectivity and activation discounts remain inadequate.

I read all four requested files, checked the relevant `world.zig` and `sim.zig` implementations, reproduced `g2a_tight` and `r2_4` using the existing executable, and ran all 13 cached G-Ext tests successfully. I independently checked the new counterexamples using a JavaScript geometry evaluator. Automatic approval failed for a fresh Zig build and for saving a separate counterexample appendix, so the reproducible constructions are included below.

---

## 1. Tightened G2-A verification

| Gate | Verdict | Finding |
|---|---|---|
| R2.0+ | **Partial pass** | Reproduced zero discrepancies. The oracle remains incomplete for rejected transitions. |
| R2.1 | **Retain with caveats** | Exact edge reconciliation remains useful. No separate tightened R2.1 implementation exists. |
| R2.2+ | **Fail** | Single-excitation retention passes at sink 192. Product reversal remains significantly above 5%. |
| R2.3+ | **Mechanism supported, release gate failed** | Supplied-gap closure is excellent. Sustained separation and the asserted reattachment mechanism remain unverified. |

### 1.1 R2.0+ — What the oracle actually establishes

I reproduced:

- Explicit seam-crossing bond creation and deletion, including discount `16 → 0 → 16`.
- 100,000 attempted hops, comprising 85,206 accepted and 14,794 rejected.
- 100,000 additional mixed draws.
- Zero reported discrepancies.

The independent all-cube and all-bond traversals in `rev2.zig:1078–1196` are a meaningful improvement. The legacy configuration hash and observer allocation tracking are also present.

However, `rev2.zig:1366–1399` still has four important gaps.

1. **False rejections are invisible.** A rejected hop is checked for energy conservation. The oracle never independently determines whether the proposed configuration was geometrically legal and energetically affordable.
2. **The inverse check tests geometry only.** It does not execute the reverse transition or verify restoration of physical state and accountant heat.
3. **Mixed draws receive an energy comparison only.** They can include additional hops. Neither exchange channel receives an independent proposal/acceptance comparison.
4. **The reference shares production predicates.** These include strain, bond eligibility, intersection geometry and discount profiles. The initial structural cubes are also unbonded despite the fixture comment.

The 100,000 hops are correlated samples from 200 evolving worlds.

**Correct claim:** zero observed energy-evaluator discrepancies and zero detected accepted-hop geometry violations across the sampled trajectories. A complete independent transition oracle remains outstanding.

For R2.1, the earlier attribution caveat persists at `rev2.zig:418–434`. Any non-original braced join involving a seed cube is classified as tip extension, including potential seed rewiring.

### 1.2 R2.2+ — Thermal calibration

All four reported points reproduced exactly.

| Mix | Sink | Mismatch departure | 16-q retention | Product reversal |
|---:|---:|---:|---:|---:|
| 4 | 192 | 99.9% | 95.5% | 8.37% |
| 4 | 256 | 100.0% | 92.2% | 10.25% |
| 8 | 192 | 99.9% | 94.0% | **7.23%** |
| 8 | 256 | 100.0% | 86.2% | 9.11% |

At the best reversal point, approximately 296/4,096 trials reversed. The 95% Wilson interval is **6.47–8.06%**. Sampling uncertainty cannot plausibly rescue the original `<5%` gate.

Three qualifications matter.

- `rev2.zig:1452–1475` samples the bath at sweeps 700–1,200 following 600 sweeps of burn-in. The cold and hot distributions remain substantially different.
- `rev2.zig:1480–1487` disables vents for the pair trials and initializes geometric heat from the cold-start estimate. The bath cubes are genuinely mobile, but the support remains pinned.
- The single-excitation test is an isolated docked monomer with one excited port. It samples retention every 20 sweeps. It establishes the 16-q adhesion mechanism without establishing uninterrupted residence of an actual bonded growing tip.

The product-edge event filter is correct.

#### Heat-pulse diagnosis

The original one-shot race calculation is valid:

\[
P_{\mathrm{race}}=\frac{1}{1+4r}.
\]

At \(r=8\), this gives 3.03%. Subsequent redistribution permits additional reversal opportunities.

For \(Q\) quanta uniformly partitioned among \(M\) nonnegative integer modes, the exact marginal probability is

\[
P(q_1\ge24\mid Q,M)
=\frac{\binom{Q-24+M-1}{M-1}}
{\binom{Q+M-1}{M-1}}.
\]

With four modes, this gives 0.78% at \(Q=28\) and 1.54% at \(Q=30\).

The proposed diagnosis is physically plausible. Its causal attribution remains incomplete because `world.zig:1198–1275` also allows heat exchange through persistent bonded partners. The product is never thermally isolated to its four modes merely because neighboring bath cubes diffuse away.

**Recommendation:** retain the 5% gate. Test \(M=4,6,8\) at matched measured thermal conditions, with product-conditioned heat traces, reversal-time distributions and continuous tip residence. Preserve the exact Hamiltonian and symmetric accounting. Reducing the forward heat pulse independently of the reverse energy requirement would violate C05 unless a real additional energetic intermediate is introduced.

Do not invest heavily in thermal optimization before resolving G2-B leverage.

### 1.3 R2.3+ — Closure and release

Again, the reported counts reproduced exactly.

| Observable | Free-feed gap | Supplied gap |
|---|---:|---:|
| Ordered closure | 9/256 | **255/256** |
| Mean closure time | 168.9 sw | 2.9 sw |
| First sampled detachment | 9/9 | **250/255** |
| Sustained 100 sweeps | 2/9 | **9/255** |
| Intact and detached at +500 | 3/9 | 96/255 |
| Reported reattachment | 9 | 249 |

The strict ordered-ring predicate in `rev2.zig:1200–1215` is substantially better. It requires the complete original arc and a distinct heading-zero recruit.

The supplied-gap control convincingly demonstrates that **capture and closure can work extremely well given a correctly positioned, oriented and excited monomer**.

It does not isolate \(1/384\) as the exclusive causal bottleneck. Supply simultaneously changes position, orientation, excitation and immediate accessibility. Furthermore, the free soup initializes with `all_frames=false`, then randomizes dynamically.

#### Important observer errors

**The reported pre-lift column is inverted.** At `rev2.zig:1695`, the counter increments when lift was observed *before* closure. The supplied result therefore means four closures after observed lift and 251 without prior observed lift. All nine free-feed successes occurred after observed lift.

**The reattachment counter conflates several outcomes.** At `rev2.zig:1217–1223,1697–1716`:

```zig
if (ever_det) reatt = true;
```

executes whenever the complete intact-and-detached predicate becomes false. This includes:

- Parent recontact.
- Docking over unrelated soup.
- Ring breakage.
- Loss or replacement of the original recruit.

Consequently, `249/250` cannot presently be interpreted as measured parent recontact. Slow diffusion is a credible hypothesis, but \(D(L)\) and the relevant return trajectories were not measured.

The observer also samples once per sweep despite its event-based label.

**Required correction:** maintain separate intactness, parent-contact, foreign-contact and separation observables. Record first-passage times, uninterrupted isolation, competing breakage events and unwrapped relative center-of-mass displacement.

Under Section V.3, this remains a prepared-arc closure and release experiment. It does not establish free-feed replication.

---

## 2. R2.4 — CrossWeave red-team results

### 2.1 The decisive counterexamples

I used the exact harness reactants at \((0,0,0)\) and \((3,0,0)\), with \(b=X,n=Y\), ports 1 and 0.

Write \(A,W\) for the undoubled axial and orthogonal contributions. Then

\[
S_3=A,\qquad S_4=2\min(A,W).
\]

The following are independently constructed legal configurations.

| New construction | Support | Components | \(A\) | \(W\) | \(S_3\) | \(S_4\) | \(F_i,F_j\) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Eight shared-flank tetramers | 32 | 8 | 8 | 0 | **8** | 0 | 4,4 |
| Single crossed sheet | 20 | 1 | 6 | 0 | **6** | 0 | 4,2 |
| Two independent crossed sheets | 40 | 2 | 12 | 0 | **12** | 0 | **6,6** |
| Eight shared-flank pentamers | 40 | 8 | 4 | 4 | 4 | **8** | 1,2 |
| Connected mixed weave | 24 | 1 | 3 | 3 | 3 | **6** | 2,1 |
| Extended mixed weave | 41 | 1 | 6 | 6 | 6 | **12** | 4,2 |

Every construction passes independent static block exclusion, port geometry, valence, third-body penetration and nonincident segment intersection checks. All preserve an unobstructed axial entry and bonded-product escape route.

The score-8 cases achieve \(p_{\rm ex}=1/8\), **512 times background**. Score 12 saturates at probability one.

The two-sheet Law 3 bypass additionally receives both activation discounts, permitting the intended 24-quantum join heat under the proposed Hamiltonian.

The Law 4 pentamer bypass lacks those discounts. Its barrier bypass is definitive, while equivalent driven productive turnover remains an open kinetic question.

### 2.2 Why the six-block argument fails

The critical implementation is `r24.zig:441–493`.

The two participating centers must each possess two backbone partners, but their partners need not be distinct. Moreover, `addBond` permits arbitrary eligible port combinations, including mixed backbone/transverse bonds.

A single crossed junction can therefore use **four distinct blocks**.

Let \(U,V\) be orthogonal signed axes perpendicular to \(X\). Place

\[
s=p,\quad t=p+2X,\quad
h_\pm=p+X\pm2(U+V).
\]

Assign frames

\[
s:(U,X),\quad t:(V,X),\quad h_\pm:(U,V).
\]

Set \(\sigma(h_\pm)=\pm1\). Create the following five bonds:

```text
s.3  — t.2
h−.1 — s.0
s.1  — h+.0
h−.3 — t.0
t.1  — h+.2
```

The four flanking bonds each have squared length nine. Both gradients equal one. The junction polarization is \(U\times V\).

This directly falsifies the claim at `r24.zig:108–111` that all four- and five-block structures are eliminated.

#### Reproducible eight-tetramer packing

Use \(U=Y\). The following donor positions give eight mutually compatible copies.

| \(V\) | Donor positions \(p\) |
|---|---|
| \(+Z\) | `(-2,-2,0)`, `(-2,0,-2)`, `(-1,-2,2)`, `(-1,2,-2)` |
| \(-Z\) | `(1,0,2)`, `(2,-2,-2)`, `(2,-2,0)`, `(2,2,2)` |

Result: \(S_3=8\), eight components, largest component four.

The packing is extremely rigid. All 32 support blocks have zero legal single-block translations in their initial frames with bonds intact. This is a static leverage bypass and a potential slag structure. Its spontaneous assembly frequency remains unknown.

### 2.3 Law 3 — Full-discount crossed-sheet bypass

This construction is particularly damaging because it uses simple repeating geometry, ordinary backbone chains and two disconnected components.

Each sheet has four columns \(x=x_0+2k\), for \(k=0,1,2,3\), with active centers at \(z=\pm1\).

| Sheet | \(y\) | \(x_0\) | Offset \(\delta\) | Gradients by column |
|---|---:|---:|---:|---|
| Left | −2 | −2 | −1 | `+ + − +` |
| Right | +2 | −1 | 0 | `+ + + −` |

For each sheet:

- Even columns contain two three-block chains, one per \(z=\pm1\), through \((x,2y,z),(x,y,z),(x+\delta,0,2z)\), ordered by increasing \(y\). Frames are \((Y,X)\), polarities \((-g,+,g)\).
- Odd columns contain one four-block chain at \(z=-3,-1,1,3\), with frames \((Z,X)\) and polarities \((-g,-g,g,g)\).
- Weld consecutive active centers in increasing \(x\) order through ports `3 → 2`, separately at each \(z\).

Each sheet contains 20 blocks and six active junctions.

The individual fields are \((4,2)\) and \((2,4)\). Superposition produces

\[
\boxed{S_3=12,\quad F_i=F_j=6,\quad p_{\rm ex}=1.}
\]

The central channel is open. The reactants can enter sequentially from positive \(x\), then escape as a bonded product by alternating unit hops at bond lengths two and three.

**Law 3 fails the disconnected/interface falsification test.** No increase in the current barrier threshold up to saturation resolves this example.

### 2.4 Law 4 — Eight disconnected pentamers

The multipolar gate prevents rank-one sheets but permits independent axial and orthogonal contributors to satisfy its two inputs.

Here is a reproducible construction. Use the same target pair. Unspecified polarities are positive.

**Four axial pentamers.** For \(x=-2,0,2,4\), let \(e=+1\) if \(x<2\), otherwise \(-1\).

| Block | Position | Frame |
|---|---|---|
| \(a\) | \((x,2,0)\) | \((Z,eY)\) |
| \(b\) | \((x,0,2)\) | \((Y,-eZ)\) with backbone **−Y** |
| \(c\) | \((x,2,2)\) | \((Z,-Y)\) |
| \(l\) | \((x,2,-2)\) | \((Z,X)\) |
| \(r\) | \((x,-2,4)\) | \((Y,X)\) |

Explicitly, \(b\)'s frame is \((-Y,-eZ)\).

Set \(l,r\) negative. Chain \(l,a,c\) through ports `1 → 0`. Connect `c.3—b.0` and `b.1—r.1`. Weld \(b\to a\) for \(e=+1\), otherwise \(a\to b\).

**Four orthogonal pentamers.** Use the following coordinates.

```text
 U   V      s          t          c          l          r
-Z  +X  (-2,-2,0)  (0,-1,-2)  (-2,-2,-2) (-2,-3,2)  (2,-3,-3)
+Z  -X  (4,-2,-2)  (2,-2,0)   (4,-4,0)   (4,-2,-4)  (0,-4,0)
+Z  -X  (4,-2,0)   (2,-2,2)   (4,-2,2)   (6,-3,-2)  (0,-4,2)
-Z  +X  (0,-2,0)   (2,-1,-2)  (0,-3,-2)  (0,-2,2)   (4,0,-3)
```

Frames are \((U,V)\) on \(s,c,l\) and \((V,U)\) on \(t,r\). Set only \(l,r\) negative. Chain \(l,s,c\), connect `c.3—t.0`, `t.1—r.0`, and weld `s.3—t.2`.

Each orthogonal copy contributes \(+Y\).

Together they give

\[
\boxed{A=W=4,\quad S_4=8,\quad p_{\rm ex}=1/8.}
\]

Retaining three copies of each class already yields score six with 30 blocks and six independent five-block components.

The underlying weakness is that the junction polarization can point perpendicular to the actual diagonal transverse weld. The implementation establishes directional port compatibility without requiring a geometrically axial crossing.

---

## 3. Is the shell too cramped for a viable reader?

### 3.1 An explicit connected 24-block Law 4 witness

A compact witness does exist.

1. Chain five blocks at \(x=-2,0,2,4,6\), \(y=0,z=2\), frames \((X,Y)\), signs `++--+`.
2. At \(x=-2,2\), add pairs at \(y=-4,-2,z=1\), frames \((Y,X)\). The outer block is negative only at \(x=-2\). Chain outer to inner and connect the inner port 1 to port 2 of the corresponding five-block chain member.
3. At \(x=0,4\), chain \(z=-1,1,3\) at \(y=-2\), frames \((Z,X)\), signs `--+`. Weld all four centers at \(y=-2,z=1\) along increasing \(x\).
4. At \(x=0,2,4\), chain \(z=0,2,4\) at \(y=2\), frames \((Z,Y)\), signs \((d,d,-d)\), with \(d=+1\) only at \(x=4\). Weld the corresponding centers from \(y=0\) to \(y=2\).

This gives one connected 24-block support with 24 bonds, \(A=W=3\), \(S_4=6\), and \(F=(2,1)\).

It achieves eightfold barrier acceleration, but neither activation discount.

### 3.2 Static mobility and perturbation audit

I enumerated all six unit translations per support block, holding the target pair fixed and preserving all bonds.

| Test | 20-block Law 3 sheet | 24-block Law 4 weave |
|---|---:|---:|
| Geometrically legal hop destinations | 60/120 | 69/144 |
| Destinations retaining \(S\ge6\) | 52 | 59 |
| Single-site polarity flips retaining \(S\ge6\) | 4/20 | 7/24 |
| Active centers | 8 | 10 |
| Maximum centers covered by another simultaneous target | 6 | 8 |

Hop counts are static endpoint checks and consequently upper bounds before swept-motion and energetic acceptance.

The final row is especially informative. I enumerated available second-target center positions and all pairs satisfying \(4\le d^2\le9\), allowing optimistic port eligibility. Neither support can expose all six contributing junctions to a second simultaneously present target.

Both geometries therefore fail the proposed two-target reversal experiment even before evaluating target-specific orientations.

These results establish:

- **C08:** the demonstrated compact witnesses cannot perform the required simultaneous target redirection.
- **C09:** some neutral perturbations exist, but the measured single-site viability fractions are poor.
- **C14a:** local movement exists. Polynomial center-of-mass diffusion remains entirely unestablished.

### 3.3 Why full discount is substantially harder than score six

For the canonical opposing target axes, a single junction contributes at most one unit to either activation field. A junction lying in both individual shells contributes opposite signs to the two fields.

Therefore,

\[
F_i+F_j\ge12
\]

requires at least twelve axial junctions. Law 4 additionally requires at least three orthogonal junctions for score six.

Thus **full discount plus Law 4 activity requires at least 15 contributing transverse junctions** for this target geometry.

Since each center has only two transverse ports, \(J\) active junctions require at least \(J\) distinct contributing centers. These centers also require saturated backbone ports. Counting edges gives

\[
N_{\rm bonds}\ge2J.
\]

A 24-block, fully discounted Law 4 witness consequently requires at least 30 bonds and seven independent graph cycles.

At score eight the corresponding lower bound rises to 32 bonds and nine cycles.

That is a serious architectural warning for locally moving, reversibly assembled blocks. It is not a proof of exponential arrest.

---

## 4. Remaining defects in the standalone harness

The current suite should be described as a **fixture regression harness**, with substantial adversarial enumeration still outstanding.

| Source | Problem |
|---|---|
| `r24.zig:784–825` | The 125 symmetry checks use Fixture E only. The 96-vector construction does not establish full vector/port/trial-edge test coverage. |
| `743–781` | The 510-word calculation assumes constant polarization orientation for the locked case. The actual constraint allows 90° rolls. |
| `914–1010` | F1 and F2 use globally opposite polarity sequences. Their gradient products are identical under CrossWeave. They are effectively the same test for Laws 3–4. |
| `827–912,1012–1098` | Both greedy packers restrict junction geometry and omit shared flanks, arbitrary displacement vectors and many union-shell placements. |
| `521–547` | Eight alternating individual hops establish only four units of translation. The function does not establish complete exterior-to-exterior escape or swept and energetic accessibility. |
| `1100–1157` | The C08 polarity swap is applied to the original disconnected Fixture E. No second legal target is evaluated. |
| `340–396` | Laws 1–2 use a scene-wide roll-violation count. Transferring that rejection mechanism into the physics kernel would violate C03. |

The advertised roll-locked telescoping bound also needs qualification. With a period-four gradient pattern, alternating suitable \(+Y,Z,-Y,Z\) transverse orientations can rectify one projected component while every adjacent roll dot product remains nonnegative.

I have not exhaustively eliminated cubic crystals, helices or coaxial repeats. The explicit disconnected counterexamples already suffice to reject advancement under the current R2.4 decision rule.

---

## 5. Strategic recommendation

### Choose option B — Stop iterating static shell sums

The consistent failure mechanism is now clear.

| Modification | Result |
|---|---|
| Additive polarization | Independent trimers and periodic sheets |
| Bonded polarization pairs | Independent four-mers |
| Multipolar minimum | Independent contributors satisfy separate projections |
| Crossed backbones | Shared-flank tetramers and crossed sheets |
| Crossed multipolar minimum | Shared-flank pentamers and orthogonal superposition |

Each refinement raises the coordination requirement of an intended reader. Disconnected matter can still assemble the required field contributions independently.

There is also a general limitation. A strictly bounded static evaluator cannot distinguish two environments with identical observed local configurations merely because one belongs to a larger information-bearing scaffold and the other is embedded in a periodic or disconnected structure. Increasing the observation radius postpones that ambiguity and worsens C14b.

**I would characterize this as strong evidence of a steric-versus-bypass tradeoff in the tested architecture, without claiming a universal impossibility theorem for every conceivable local law.**

### The scientifically defensible pivot

If another cycle is funded, move from instantaneous shell summation to **reversible, substrate-resident conformational coupling**.

The physical capability should require an actual sequence of locally mediated state changes along assembled matter. Candidate building blocks could carry a reversible energetic conformational degree of freedom coupled through occupied ports, with target binding changing local conformational energy.

The next standalone experiment should measure:

1. Constructive rate enhancement from a connected 12–24-unit assembly.
2. Loss of that enhancement after cutting coupling bonds while preserving positions and local polarity inventory.
3. Matched periodic, helical, disconnected and interface controls.
4. Conservative mutation reversing simultaneous backbone-versus-transverse target preference.
5. Exact forward/reverse energy accounting, reset, passive decay and silent controls.
6. Center-of-mass diffusion and released-product yield on the actual functional topology.

This pivot must confront C05's existing relay-hysteresis and exponential-arrest objections immediately. It should not receive a full engine implementation before passing those small-system tests.

### Recommended stopping point for the visual research report

The current results already support a valuable negative research conclusion:

> Exact energetic accounting and activation-discount release are viable substrate primitives. Constructive information-bearing leverage remains unresolved because compact static polarization laws admit low-information geometric bypasses, while stronger coordination requirements consume the mobility and accessibility needed by functional assemblies.

Illustrate the thermal reversal curve, supplied-gap closure versus sustained release, shared-flank tetramer, full-discount disconnected sheets, and compact 24-block mixed weave.

**That is a stronger scientific outcome than advancing G2-B on the basis of the current nine fixtures.**