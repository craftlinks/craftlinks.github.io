# Proposal M — Stage-0 adversarial audit

**Verdict: NO-GO. Reject M0 as frozen. Do not start implementation yet.**

The inline exchange is salvageable. The proposed physical mechanism has several decisive counterexamples, including an exactly energy-degenerate buried Cup20, an intact seven-H-bond deformation that defeats the clamp, and a seven-bead oligomer that reproduces the complete intended steric wall.

I audited [M0_PLAN.md](proposals/m_steric_clamp/M0_PLAN.md) against [CONSTRAINTS.md](CONSTRAINTS.md), [ASTRA_H0_AUDIT.md §8](proposals/h_voxel_fold/ASTRA_H0_AUDIT.md#L226), and the existing BFM geometry. I performed finite lattice enumerations and Boltzmann-weight calculations without implementing M dynamics.

The workspace's automatic approval system rejected both attempts to save the report, returning `approval request failed`. Consequently, `M0_ASTRA_AUDIT.md` remains empty. No repository files were modified.

## 1. Executive scorecard

| Gate | Verdict | Decisive finding |
|---|---|---|
| M0.1 — Mobility | **FAIL as argued** | Every intact structural H-bond pins both endpoints along one Cartesian axis. |
| M0.2 — Microscopic reversibility | **Conditional pass for exchange, fail for specification** | The swap has a valid inverse. H-bond proposal symmetry remains unspecified, and the inherited Metropolis implementation has a numerical reversibility defect. |
| M0.3 — Constructive leverage | **Severely compromised** | A seven-bead linear oligomer reproduces the complete steric mask. A saturated two-chain slab doubles the site density. |
| Cup20 folding | **FAIL as guaranteed mechanism** | Identical backbone, sequence and seven structural contacts admit a completely buried X at identical energy. |
| Sabatier release | **FAIL** | The proposed zero-energy release has a seven-unit activation barrier. |
| Signal and statistics | **Likely underpowered** | The nominal reaction proposal and concentrations imply very few eligible encounters per run. |
| M0.4 — Common regime | **FAIL** | Actual occupancy changes from 5.86% to 30.52%. The ecological bead count is incorrect. |
| C05 / Section V | **FAIL as specified** | The silent control preserves forward reactivity, and a closed precharged batch lacks sustained energy transduction. |

The distinction that matters throughout this audit is that **I can disprove the proposed mechanical guarantees analytically. I cannot honestly claim to have measured released-product yield without a specified dynamical kernel.**

---

# 2. C03/C14a — The structural H-bond creates a lattice pin

The claim in [M0_PLAN.md §1.2](proposals/m_steric_clamp/M0_PLAN.md#L16) is false.

Consider the structural pair

```text
S = (0,0,0)
T = (2,0,0)
```

Try moving either endpoint one voxel along x.

| Resulting relative vector | d² | Status |
|---|---:|---|
| `(1,0,0)` | 1 | Excluded-volume violation |
| `(3,0,0)` | 9 | Structural H-bond violation |
| `(2,1,0)` | 5 | Legal |
| `(2,1,1)` | 6 | Legal |

The transverse moves do not solve the axial problem.

Every allowed structural H-bond vector is a permutation of

\[
(\pm2,a,b),\qquad |a|,|b|\le1.
\]

A single axial hop cannot change the component carrying magnitude 2. The endpoints' absolute coordinates along that axis therefore remain invariant for the entire lifetime of the H-bond.

**This is an exact kinematic invariant.**

Consequences include:

- An intact x-oriented structural bond prohibits translation along x.
- A folded domain containing intact x-, y- and z-oriented H-bonds cannot translate indefinitely in any direction.
- The six structural orientation sectors are disconnected while the bond remains intact.
- A docking H-bond at exactly `d²=4` immobilizes both endpoints in **all three directions**.

The proposed `4 → 5 → 4` mechanism permits transverse sliding only.

At finite temperature the domain might still diffuse through sequential H-bond rupture and reformation. That process needs measurement. There is no basis for predicting the proposed `≤1.5×` slowdown.

Saturability solves excessive valency. It does not solve lattice pinning.

---

# 3. I constructed an explicit Cup20 counterexample

The plan does not actually specify the complete Cup20 backbone path, sequence, contact map or unused structural identities. Consequently, its folding claims cannot be audited for one uniquely defined molecule.

I constructed a valid completion satisfying its stated geometric requirements.

## 3.1 Open native Cup20

Coordinates below are in backbone order, five beads per line.

```text
b0–b4
(2,-2,0)  (4,-2,0)  (6,-2,0)  (6,-2,-2) (4,-2,-2)

b5–b9
(2,-2,-2) (2,0,-2)  (0,0,-2)  (0,0,0)   (2,0,0)

b10–b14
(4,0,0)   (6,0,0)   (6,0,-2)  (4,0,-2)  (4,2,-2)

b15–b19
(4,2,0)   (2,2,0)   (2,2,-2)  (0,2,-2)  (0,2,0)
```

Set `b8=Z`, `b9=X`, `b10=Y`.

Use the following seven structural contacts.

| Pair | Complementary type |
|---|---|
| 11–2 | S1–T1 |
| 0–5 | S2–T2 |
| 19–16 | S3–T3 |
| 7–18 | S4–T4 |
| 6–17 | S1–T1 |
| 13–4 | S3–T3 |
| 12–3 | S2–T2 |

Use neutral beads at indices 1, 14 and 15.

I verified all 19 backbone edges and seven structural edges have squared length 4. Both X and Y have exactly one accessible docking face, `+z`.

The structural energy is −42.

## 3.2 Exactly degenerate misfold with completely buried X

Now take the **same sequence, same backbone graph, same seven H-bond partners**.

```text
b0–b4
(2,0,-2) (2,2,-2) (4,2,-2) (4,0,-2) (4,-2,-2)

b5–b9
(2,-2,-2) (2,-2,0) (0,-2,0) (0,0,0) (2,0,0)

b10–b14
(2,2,0) (4,2,0) (4,0,0) (4,-2,0) (4,-2,2)

b15–b19
(4,0,2) (2,0,2) (2,-2,2) (0,-2,2) (0,0,2)
```

Again:

- All 19 backbone edges have `d²=4`.
- All seven structural H-bonds have `d²=4`.
- No beads overlap.
- No edges cross.
- Structural energy remains −42.

The six immediate axial neighbors of X are now `b8,b12,b6,b10,b0,b16`.

**X is completely buried. A cannot dock.**

The two individual microstates have exactly equal Boltzmann weight.

\[
\frac{w_{\rm buried}}{w_{\rm open}}
=e^{-(-42+42)}=1.
\]

This does not establish equal basin populations. It establishes that even perfect recovery of the designed structural contact map can produce a catalytically dead fold.

A contact-based native-retention metric could report 100% success on this misfold.

## 3.3 Zero-energy register slip with every structural bond intact

Start from the open coordinates in §3.1 without substrates.

Move the following beads one voxel each in `+x`, in this order.

```text
2, 3, 11, 12, 1, 4, 10, 13, 14, 15
```

This moves the x=6 plane first and the x=4 plane second.

Every intermediate configuration satisfies BFM exclusion, backbone legality and the structural H-bond ranges. No structural bond breaks.

The X–Y squared distance becomes **9**.

Next move the following beads one voxel each in `+z`.

```text
9, 8, 11, 10, 10
```

The successive X–Y squared distances are

```text
10 → 10 → 10 → 9 → 10
```

All seven structural contacts survive throughout.

The resulting active residues are

```text
Z = (0,0,1)
X = (2,0,1)
Y = (5,0,2)
```

Now dock

```text
F = (0,0,3)
A = (2,0,3)
B = (5,2,2)
```

These are three legal docking bonds. AF remains covalently valid at squared length 4.

But B occupies the **side face** of Y and

\[
d^2(A,B)=14.
\]

The repulsive penalty disappears entirely.

| Configuration | Structural | AF | Docking | Repulsion | Total U |
|---|---:|---:|---:|---:|---:|
| Native inline | −42 | +12 | −17 | +7 | **−40** |
| Distorted inactive | −42 | +12 | −17 | 0 | **−47** |

Consequently,

\[
\boxed{\frac{w_{\rm inactive}}{w_{\rm inline}}=e^7=1096.63}
\]

per corresponding microstate.

This is the most damaging counterexample in the audit. **The repulsion actively rewards deformation of the supposedly clamped structure.**

Increasing `E_H` does nothing to this particular failure because the deformation preserves every structural contact.

---

# 4. C13 — Explicit structural bypasses

## 4.1 Seven beads suffice to build the complete wall

Consider this linear oligomer.

```text
Z = (0,0,0)
X = (2,0,0)
Y = (4,0,0)
R = (6,1,-1)
P = (3,2,-1)
Q = (3,0,-2)
M = (3,-2,-1)
```

Here R, P, Q and M are neutral scaffold positions.

Its consecutive squared bond lengths are

```text
4, 4, 6, 10, 5, 5
```

All are valid BFM vectors. I checked exclusion and noncrossing.

The crucial observation is that a BFM bead can block **two distinct docking anchors simultaneously**.

| Blocker | Faces obstructed |
|---|---|
| Z | X−x |
| X, Y | Mutual axial faces |
| R | Y+x |
| P | X+y and Y+y |
| Q | X−z and Y−z |
| M | X−y and Y−y |

The remaining accessible faces of X and Y are exactly `{+z}`.

The intended inline coordinates remain completely unchanged.

```text
F = (0,0,2)
A = (2,0,2)
B = (4,0,2)
```

The docking and repulsion energy is identical to Cup20.

\[
\Delta U=-6-7-4+7=-10.
\]

The fully docked inline weight relative to separated undocked AF+B is therefore `exp(10)=22,026.5`.

The seven-bead scaffold has **2.857 times the potential site density** of Cup20.

It needs only **11.67% of Cup20's realized per-site productivity** to trigger the proposed one-third kill rule.

Its conformational persistence remains to be determined. The complete steric capability is already available.

## 4.2 Periodic 0-bit repeat

Repeat the seven-bead unit above with the translation

\[
\mathbf t=(6,-2,0).
\]

The connecting vector from M of one unit to Z of the next is `(3,0,1)`, a valid squared-length-10 backbone edge.

I checked the consecutive units for overlap and crossing.

The repeated unit preserves the intended inline masks. This supplies a direct periodic architecture with one potential functional site per seven beads.

The two periodic controls currently specified in M0 do not cover it.

## 4.3 A fully blocking, cross-braced L=10 mini-cup

Use this chain in order.

```text
(2,0,-2)
(4,0,-2)
Y = (4,0,0)
X = (2,0,0)
Z = (0,0,0)
(2,2,-1)
(4,2,-1)
(6,0,0)
(4,-2,-1)
(2,-2,-1)
```

Its squared backbone lengths are

```text
4, 4, 4, 4, 9, 4, 9, 9, 4
```

Add structural pairs `(0,9)` and `(1,8)`, each at squared distance 5, using two complementary types.

Both X and Y have exactly one open docking face. The structure gains 12 units of structural stabilization and provides twice the potential site density.

The planned ten-bead control is explicitly described as a **partial** mini-cup. Replace it with this complete one.

## 4.4 A saturated two-chain slab containing exactly 60 beads

Construct two 30-bead snakes at `z=0` and `z=-2`.

Within each layer:

1. Follow `y=-2`, x from 18 to 0 in steps of 2.
2. Follow `y=0`, x from 0 to 18.
3. Follow `y=2`, x from 18 to 0.

Use middle-row sequence `(ZXY)³Z`.

The outer rails are `S1¹⁰` and `S2¹⁰` on the upper chain, `T1¹⁰` and `T2¹⁰` on the lower chain.

Form the 20 vertical complementary H-bonds.

| Property | Three Cup20 | Two-chain slab |
|---|---:|---:|
| Material | 60 | 60 |
| Structural contacts | 21 | 20 |
| Structural energy | −126 | −120 |
| Complete active masks | 3 | **6** |
| Saturated structural rail beads | — | 100% |

Every covalent and structural edge has squared length 4.

The two outward-facing surfaces support six complete inline catalytic sites.

This simultaneously attacks C13 and the anti-clumping argument. A structure can be fully saturated **because it aggregated with another chain**.

Test prepared and spontaneously assembled versions.

## 4.5 Disconnected and bilayer-backed controls

Deleting the scaffold bonds from the seven-bead witness preserves its instantaneous obstruction and docking weights. Its persistence will differ, making it a useful disconnected control.

A bilayer-backed version is even simpler. Place an even anchor grid at `z=-2`, then use the native Z,X,Y together with

```text
R = (6,1,0)
P = (3,2,0)
M = (3,-2,0)
```

The plane supplies the two missing back stops. The chain `Z-X-Y-R-P` is BFM-valid, and M can be disconnected.

There is an additional specification defect here. **The stated M Hamiltonian contains no H0 amphiphile attraction.** A stable prepared H0 bilayer cannot be presumed to persist under that Hamiltonian.

The lipid interactions, material accounting and membrane-free controls must be specified.

---

# 5. Quantitative Boltzmann comparison of the bypasses

I performed a restricted finite binding enumeration for each fixed geometry.

The calculation allows zero or one AF and zero or one B, with every present molecule having at least one docking contact. It uses nominal dilute activities `r=60/32768` for B and `r/108` for each AF orientation.

For every open X and Z face, enumerate all 108 possible AF completions, reject overlaps, deduplicate ordered AF positions, and count the individual and simultaneous docking matchings.

The weight of a compatible AF position is

\[
w=\frac r{108}
\left(xe^6+fe^4+xfe^{10}\right),
\]

where \(x,f\) indicate the available X and Z contacts.

Combine these with all accessible B docking faces, including the exact AB repulsion.

The resulting normalized fraction of inline configurations is:

| Fixed geometry | Inline probability | Inline probability per bead ×10⁶ | Relative to Cup20 |
|---|---:|---:|---:|
| Open Cup20 witness | 0.00015719 | 7.86 | 1.00 |
| Straight trimer | 0.00005717 | 19.06 | **2.42** |
| Seven-bead prefix L4 | 0.00007289 | 18.22 | **2.32** |
| Prefix L5 | 0.00009038 | 18.08 | **2.30** |
| Prefix L6 | 0.00011331 | 18.89 | **2.40** |
| Complete L7 | 0.00013839 | 19.77 | **2.52** |
| Braced L10 | 0.00014016 | 14.02 | **1.78** |

These are exact conditional weights in the stated restricted ensemble. They exclude scaffold conformational probabilities, additional substrate occupancy, free nearby reactants, kinetics and product release.

### An important countercheck

I also enumerated the bare Z-X-Y trimer's conformational space.

With X fixed, there are 10,272 legal ordered Z,Y placements after excluding mutual overlap.

**Only six of those conformations support a fully docked inline triple.** Each supports four orientations.

The bare conformational average is therefore

\[
\frac{24}{10272}=0.002336.
\]

This is an important defense of the original proposal. A persistent extended structure could still win through preorganization.

However, the buried and distorted Cup20 examples establish that this preorganization cannot be assumed.

**C13 remains an open kinetic question with several newly identified, substantially stronger adversaries.**

---

# 6. Detailed balance and microscopic reversibility

## 6.1 Inline exchange is basically sound

The new geometry repairs the central H0.4 asymmetry.

At fixed coordinates, with identical proposal multiplicity and correct covalent valence:

\[
\Delta U_{\rm forward}=-16,\qquad
\Delta U_{\rm reverse}=+16.
\]

The Metropolis ratio is correct.

The implementation must explicitly require that the outgoing partner has covalent degree one and the incoming partner zero, with A carrying precisely the exchangeable edge. Otherwise the outgoing partner might remain occupied after deletion, preventing reversal.

Apply the piercing predicate consistently to the graph after removal of the exchanged edge.

**Retain this primitive.**

## 6.2 H-bond toggle proposals remain underdefined

Consider

```text
S  = (0,0,0)
T1 = (2,0,0)
T2 = (-2,0,0)
```

If an unbound S selects uniformly among available partners, forming a specified link has probability `1/2`.

If bound S selects its sole partner for rupture, the reverse proposal probability is `1`.

Ordinary Metropolis then gives the wrong equilibrium ratio by a factor of two.

The correction is straightforward. Draw a bead and a state-independent offset from the appropriate 54 structural or six docking offsets. Attempt to toggle precisely that pair. Invalid attempts become self-loops.

Specify the absolute attempt frequencies. Detailed balance alone does not determine kinetics.

## 6.3 The inherited acceptance table has a genuine reversibility defect

[world.zig](proposals/h_voxel_fold/world.zig#L108) converts uphill probabilities to 53-bit integer thresholds.

Construct

```text
A before = (-1,0,0)
A after  = (0,0,0)
F        = (-3,0,0)

Four B at (1,±2,±2)
Two B at  (2,±2,0)
```

All anchors are disjoint.

The AF bond changes from squared length 4 to 9.

Four AB distances change from 12 to 9, while two change from 13 to 8. Consequently,

\[
\Delta U=6(7)=42.
\]

But

\[
\left\lfloor2^{53}e^{-42}\right\rfloor=0.
\]

The forward move is impossible in the existing threshold representation. Its reverse is accepted.

This directly violates the proposed exact microscopic reversibility requirement. Use a deterministic random-bit acceptance procedure supporting arbitrarily small nonzero probabilities, or explicitly bound numerical deviations and eliminate zeroed finite-temperature transitions.

---

# 7. Entry, exit and Sabatier poisoning

## 7.1 Entry is geometrically possible

The native cup is open from above.

Lower AF from `z=4` to `z=2` by alternating downward hops of the two beads. The AF bond alternates between squared lengths 4 and 5.

Bring B down through `z=5,4,3,2`.

Its squared distances from A are

```text
13 → 8 → 5 → 4
```

The first repulsive encounter requires paying seven energy units **before docking can compensate it**.

The cleft is accessible. Its depletion barrier remains.

## 7.2 Product release is not barrierless

After exchange, hold A fixed and execute the proposed B release.

| Step | B position | AB d² | Relative energy |
|---|---|---:|---:|
| Bound | `(4,0,2)` | 4 | 0 |
| Break Y–B | `(4,0,2)` | 4 | +7 |
| Stretch | `(5,0,2)` | 9 | +7 |
| Stretch | `(5,0,3)` | 10 | 0 |

The endpoint energy difference is indeed zero.

**The activation barrier is seven.**

The permitted elementary moves cannot simultaneously break the contact and stretch the covalent bond.

Assuming one break attempt per bond per MCS:

| Contact | Mean isolated break time |
|---|---:|
| Z–F | 54.6 MCS |
| X–A | 403.4 MCS |
| Y–B | 1,096.6 MCS |

The first of X–A and Y–B breaks after approximately 295 MCS under independent unit-rate Poisson attempts. Rebinding and complete escape add further delays.

Worse, the distorted `XY²=10` configuration constructed earlier allows the AB product to remain doubly docked while avoiding the repulsion entirely.

That product configuration gains the same factor of **1,096.6** over the tight doubly docked product.

The proposed spring can discharge through scaffold deformation while retaining the product.

---

# 8. Signal, concentrations and statistical power

At the proposed M0.3 concentration,

\[
r=\frac{60}{32768}=0.001831.
\]

The ideal dilute free-solution inline probability per AF is approximately

\[
P_{\rm free}\approx\frac6{108}r e^{-7}
=9.28\times10^{-8}.
\]

The plan simultaneously specifies uniform selection of one of six directions and `p_rxn=1/4` per eligible triple.

With `K_rxn=N_A` and one specified signed direction, the actual proposal exposure is `1/24` per eligible triple.

| Estimate | Expected forward opportunities per run |
|---|---:|
| Free solution, `1/24` | 0.00232 |
| Free solution, genuine `1/4` | 0.0139 |
| Three open Cups, restricted equilibrium estimate, `1/24` | 0.196 |
| Three open Cups, restricted equilibrium estimate, `1/4` | 1.18 |

The Cup estimates are scale diagnostics, not kinetic predictions. Additional pathways can change them.

Nevertheless, they expose a major risk. **A very high enhancement ratio can coexist with almost no observed products.**

With 12 seeds and twelve all-zero control runs, six positive experimental runs produce a two-sided exact permutation probability of approximately `0.01373`. Seven positive experimental runs are needed to get below 0.01 in that favorable comparison.

The proposed study needs an explicit event-count and statistical-power budget.

Furthermore, the nominal reverse exchange has acceptance

\[
e^{-16}=1.12535\times10^{-7}.
\]

At `1/24` exposure, that is approximately **213 million continuously eligible sweeps per accepted reverse**.

A random 100,000-proposal reversibility test can pass vacuously. Construct inverse fixtures directly.

---

# 9. The Section V silent control is invalid

The proposed silent control changes AF energy from +12 to −4.

For 60 AF molecules, that changes the initial energy by **−960**.

More fundamentally, forward exchange with `ΔU=0` is still accepted with probability one.

Until the first reaction, the driven and nominally silent arms have identical positional and first-reaction laws under matched proposals.

The prepared reactant-only batch also contains compositional free energy.

For an isolated AB product, 84 BFM vectors pay the repulsion and 24 avoid it. At equal covalent energies, the internal partition ratio is

\[
K=\frac{24+84e^{-7}}{108}=0.22293.
\]

An ideal initially equimolar reactant batch would have equilibrium conversion

\[
x=\frac{\sqrt K}{1+\sqrt K}\approx0.321.
\]

This is an equilibrium calculation, not a 10,000-MCS prediction.

The proposed `≤1/60` silent requirement has no thermodynamic justification. Near-zero product formation could simply indicate inadequate sampling.

There are further C05 issues:

- A finite-temperature Metropolis H-bond rupture increases potential energy by six. The existing [EnergyLedger](src/core/ledger.zig) requires non-increasing energy when sources are off. An explicit thermal-reservoir accounting scheme is needed.
- The static scaffold backbone lacks mandatory passive depolymerization.
- AF and AB exchange preserves a permanently bonded A population.
- The initially activated feed is a one-shot energy supply without sustained local recharge.

M0 can legitimately be a finite-batch mechanism experiment, provided those limitations are acknowledged.

---

# 10. M0.4 is not the common regime

The arithmetic is incorrect.

| Population | Beads | Occupied volume |
|---|---:|---:|
| M0.3, `32³` | 240 | **5.86%** |
| 200 Cup20 alone, `64³` | 4,000 | 12.21% |
| M0.4 with feed, `64³` | **10,000** | **30.52%** |

The ecological population contains

\[
4000+2(2000)+2000=10000
\]

beads, not 8,000.

The feed density increases by 4.17×. Total crowding increases by 5.33×.

The small-box equivalent of the proposed ecological chemistry would be:

- 25 Cup20 chains
- 250 AF dimers
- 250 B monomers
- `32³` box

That gives 1,250 beads and the same 30.52% occupancy.

Two further material-accounting errors need correction.

- Twenty XY dimers plus twenty structural dimers cost **80 beads**.
- Two hundred trimers at scale cost **600 beads**, compared with 4,000 for two hundred Cups.

The unseeded background also has zero catalyst beads, making its nominal per-catalyst-bead denominator undefined.

---

# 11. Required fixes before coding

I would require a replacement `M0_PLAN.md` satisfying the following conditions.

| Priority | Required change |
|---|---|
| **P0** | Publish the complete Cup20 coordinates, sequence, backbone, H-bond map and unused identities. |
| **P0** | Define native function through accessibility, alignment, leakage and residence, independently of contact retention. |
| **P0** | Demonstrate a physical restoring mechanism against the zero-energy register slips and buried embeddings. |
| **P0** | Resolve structural pinning through a revised local contact law or an explicitly budgeted break-limited diffusion mechanism. |
| **P0** | Specify every proposal frequency, contact toggle, exchange multiplicity, numerical acceptance method and reverse-legality condition. |
| **P0** | Resolve product poisoning through a physically reversible release mechanism that survives scaffold deformation. |
| **P0** | Replace the silent-control interpretation and define reservoir, recharge and energy-ledger semantics. |
| **P1** | Add the L7, periodic L7, braced L10, saturated slab and disconnected/interface witnesses from this audit. |
| **P1** | Match concentration, volume fraction, material shares and feed ratios across all gates. |
| **P1** | Establish an event-powered statistical design, including zero counts, multiple comparisons and confidence bounds on effect sizes. |
| **P1** | Measure diffusion tensors, orientation relaxation, interchain contact lifetimes, productive first passage and repeated site reuse. |
| **P1** | Separate mechanism screening from full C13, heredity and evolutionary-generation claims. |

Do not silently relax the one-third kill threshold when these stronger bypasses are introduced.

## Final funding decision

**Kill Proposal M as written. Retain the BFM geometry, the material leaving group and the symmetric inline exchange.**

The central Round 6 requirement was a cooperative mechanical clamp whose extended structure physically earns its constructive advantage.

Proposal M currently provides a steric arrangement that can be reproduced by seven beads, a structural matching that can perfectly stabilize a buried active site, and a repulsion that energetically rewards escape into inactive conformations.

The next proposal needs to address the underlying mechanical problem directly.

**It must make productive alignment and subsequent release favorable consequences of the extended structure's physical state.** Merely increasing structural H-bond strength, adding additional wall beads, or increasing the repulsion will not repair the counterexamples above.