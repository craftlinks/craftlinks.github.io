# Round 6 — Stage-0 adversarial verdict

**Reject Candidates A and B as written. Reject the independent-patch and local-switch implementations of C. Fund one revised experiment combining cooperative, sequence-specific oligomer ligation with physically reversible weakening of product contacts.**

The most important new result is that **even the full \(B_{108}\) bond set admits completely immobile, intact six-bead loops**. Extending the structural H-bond range repairs the isolated-pair pinning proof from M0, but it does not establish mobility of folded structures.

I evaluated [R6_DESIGN_OPTIONS.md](proposals/r6_design/R6_DESIGN_OPTIONS.md) against [CONSTRAINTS.md](CONSTRAINTS.md), [M0_ASTRA_AUDIT.md](proposals/m_steric_clamp/M0_ASTRA_AUDIT.md), [ASTRA_H0_AUDIT.md](proposals/h_voxel_fold/ASTRA_H0_AUDIT.md), and the actual H0 geometry and interaction code. I performed additional finite lattice enumerations and equilibrium calculations. No new dynamical simulation results are claimed.

The workspace's automatic approval review rejected my attempt to save the report into `proposals/r6_design/R6_ASTRA_VERDICT.md`, returning `approval request failed`. That file remains empty. The full audit follows here.

## Executive scorecard

| Question | Verdict | Decisive finding |
|---|---|---|
| A — isolated structural H-bond mobility | **PASS** | All 108 relative vectors belong to one connected hop graph. |
| A — folded-domain mobility | **Unproven** | An exact L6 closed structure has zero legal intact hops. |
| A — structural rigidity | **FAIL as argued** | The M0 register slip survives the proposed exposure penalty. |
| A — four-site specificity | **FAIL** | A four-bead template presents all four contacts and inline F simultaneously. |
| B — geometric feasibility | **Conditional** | A complete six-voxel-high P-lined square tunnel costs 24 beads. Adding a complete H jacket costs 72. |
| B — parasite exclusion | **FAIL as a geometric claim** | Any sufficiently long straight monomer track also permits exact trimer reptation. |
| B — heterogeneous structural necessity | **FAIL** | Short rods reproduce the proposed tunnel surfaces. |
| C — independent directional patches | **FAIL** | A correctly oriented trimer removes the need for the steric cup. |
| C — genuinely cooperative mechanics | **Open** | No general impossibility theorem follows from M0, but no concrete mechanism has been supplied. |
| Generic dimer ligase packing ceiling | **Conditional** | Site density is an exact disadvantage, not an absolute kinetic bound. |
| Recommended N0 | **Conditional GO for pre-screen** | Test a 16-site cooperative reader against competitive oligomer ligation, including explicit product-contact weakening. |

---

# 1. Candidate A — Soft structural bonds and oligomer ligation

## 1.1 The extended range genuinely fixes isolated-pair pinning

First, the implementation must use

\[
\mathbf r\in B_{108},
\]

rather than the literal interval \(4\leq d^2\leq10\).

The latter expression admits the forbidden twelve signed permutations of \((2,2,0)\), with \(d^2=8\).

I enumerated every allowed relative vector and connected two vectors when their difference was a single signed Cartesian unit step.

The exact results are:

| Maximum \(d^2\) | Allowed vectors | Connected components |
|---:|---:|---|
| 6 | 54 | Six components of nine vectors |
| 9 | 84 | One component of 84 vectors |
| 10 | 108 | One component of 108 vectors |

This establishes something slightly stronger than the design memo suggests.

**Extending the structural range to the legal \(d^2=9\) vectors already suffices to eliminate the isolated-pair orientation invariant.**

For example, the following intact path changes the structural bond's principal axis.

```text
(2,0,0)
(2,1,0)
(2,1,1)
(2,2,1)
(1,2,1)
(0,2,1)
(0,2,0)
```

The successive squared distances are

```text
4 → 5 → 6 → 9 → 6 → 5 → 4
```

An isolated axial pair can also translate directly.

```text
S=(0,0,0), T=(2,0,0)
S=(0,0,0), T=(3,0,0)
S=(1,0,0), T=(3,0,0)
```

The maximum additional energy is two units.

At \(\beta=1\),

\[
P_{\mathrm{uphill}}=e^{-2}=0.135335.
\]

That is the acceptance probability conditional on the relevant proposal, absent all other interactions and obstacles.

It is not the diffusion coefficient.

The proposed docking range \(d^2\in\{4,5,6\}\) retains exactly the M0 axial pinning invariant. A substrate-bound catalyst must therefore lose contacts, or otherwise reorganize, before it can translate freely in all directions.

## 1.2 The extended range does not establish Rouse-like mobility

Here is a new exact counterexample.

### An entirely immobile six-bead closed structure

Use the following six anchors in backbone order.

```text
b0 = ( 0, 0, 0)
b1 = ( 2, 2, 1)
b2 = ( 1, 4,-1)
b3 = (-2, 4,-2)
b4 = (-4, 2,-3)
b5 = (-3, 0,-1)
```

Add five ordinary backbone edges and one structural H-bond between `b5` and `b0`.

The cyclic edge vectors are

```text
( 2, 2, 1)
(-1, 2,-2)
(-3, 0,-1)
(-2,-2,-1)
( 1,-2, 2)
( 3, 0, 1)
```

Their squared lengths are

```text
9, 9, 10, 9, 9, 10
```

All belong to \(B_{108}\).

I verified the following properties.

- All anchor cubes are disjoint.
- Opposite edges are parallel on distinct lines.
- Every other nonincident edge pair is skew, with absolute scalar triple product 12.
- No edges intersect.

For every vertex \(i\), enumerate the six possible axial displacements \(u\) and count those satisfying

\[
p_i+u-p_{i-1}\in B_{108}
\]

and

\[
p_i+u-p_{i+1}\in B_{108}.
\]

The counts are

```text
b0: 0
b1: 0
b2: 0
b3: 0
b4: 0
b5: 0
```

This result holds before testing any additional excluded-volume obstruction.

**The entire structure has zero legal single-bead hops while the closing H-bond remains intact.**

The closing H-bond has energy −4 under Candidate A. It can eventually rupture at finite temperature. This structure is consequently a break-limited trap rather than a permanently absorbing state.

Nevertheless, it establishes that connectivity of the isolated relative-vector graph does not imply connectivity of the folded configuration graph.

This witness should become a mandatory C03/C14a regression fixture.

A must measure whether such traps occur rarely, or whether folded structures accumulate mutually reinforcing versions of them.

## 1.3 There is insufficient evidence for rigidity

For an isolated structural contact under A's proposed energies, the partition function is

\[
Z_H=54e^6+54e^4.
\]

Consequently,

\[
P(d^2\geq9)=\frac{1}{1+e^2}=11.92\%.
\]

The probability of an exactly axial tight contact is only

\[
P(d^2=4)=\frac{6e^6}{54e^6+54e^4}
=9.79\%.
\]

For the docking contacts,

\[
Z_D=6e^5+48e^3,
\]

giving

\[
P(d^2=4\mid\text{docked})=48.02\%.
\]

These are isolated-contact distributions. Folded configurations introduce correlations.

However, the energy law itself supplies no strong preference for a unique torsion, register, principal direction or compact embedding.

The proposed structural bond simultaneously allows large fluctuations and admits configurations that cannot move without rupture.

That is exactly the combination that needs to be audited before assuming a useful mechanical scaffold.

## 1.4 The proposed surface-exposure penalty does not repair M0's register slip

I reapplied the deformation from [M0 §3.3](proposals/m_steric_clamp/M0_ASTRA_AUDIT.md) to the exact open Cup20 witness.

Move the following beads one voxel each in \(+x\).

```text
2, 3, 11, 12, 1, 4, 10, 13, 14, 15
```

All seven structural contacts remain in the short-energy shell.

Counting active-residue contacts with S/T structural beads at \(d^2\leq6\), including backbone neighbors, gives:

| State | Active–structural contacts | Exposure penalty |
|---|---:|---:|
| Original | 7 | +14 |
| After moving bead 11 | 6 | +12 |
| After moving bead 10 | 7 | +14 |
| Final | 7 | +14 |

The active X–Y squared distance changes from four to nine.

The complete deformation has:

- Zero structural-energy cost.
- Zero net exposure-energy cost.
- No positive activation barrier from the exposure penalty.

Excluding covalently adjacent structural beads from the penalty also leaves identical endpoint costs.

Moreover, neutral beads remain able to obstruct a docking site without paying the structural-core penalty.

**The proposed +2 interaction may bias average surface exposure. It does not supply the missing restoring mechanism.**

## 1.5 A four-bead oligomer reproduces the intended four-site ligation geometry

There is a subtle problem with the suggested collinear four-letter template.

Suppose all four substrate positions lie on a straight pitch-two row.

```text
A1 — A2 — B1 — B2
```

Inline F must occupy the position immediately behind A2, opposite B1.

That position is already occupied by A1.

The straight template therefore cannot realize the proposed fully occupied inline exchange in that register.

A curved template fixes the problem immediately.

Unfortunately, four beads suffice.

### Explicit U4 bypass

Use these catalyst anchors.

| Bead | Coordinate |
|---|---|
| A1′ | `(0,2,0)` |
| A2′ | `(0,0,0)` |
| B1′ | `(2,0,0)` |
| B2′ | `(2,2,0)` |

Connect them in the listed order.

Dock the substrates directly above.

```text
A1 = ( 0,2,2)
A2 = ( 0,0,2)
B1 = ( 2,0,2)
B2 = ( 2,2,2)
F  = (-2,0,2)
```

Every substrate backbone edge, template backbone edge and docking edge has squared length four.

The reaction geometry satisfies

\[
d^2(F,A2)=4,
\]

\[
d^2(A2,B1)=4,
\]

\[
d^2(F,B1)=16.
\]

The template and substrates are disjoint. No edge intersections occur.

The reactants can enter from above through alternating single-bead steps, keeping internal bond lengths at four or five. After exchange, F can depart upward and the product can lift off by the same kind of path after releasing its docking contacts.

The four docking contacts produce

\[
U_{\rm dock}=-20.
\]

They remain worth −20 immediately after ligation.

This is the complete proposed four-letter recognition capability in a bare L4 oligomer.

A fifth contact for F can also be supplied by an L5 template using the projected path

```text
F′ → A2′ → A1′ → B2′ → B1′
```

with the same substrate geometry.

### Periodic bypass

Repeat the U4 template with translation

\[
\mathbf t=(2,4,0).
\]

The final bead of one template and initial bead of the next are separated by

\[
(0,2,0).
\]

All consecutive units fit simultaneously, including the F positions.

This gives:

| Architecture | Beads per complete four-letter site |
|---|---:|
| One L20 fold | 20 |
| U4 | 4 |
| Periodic U4 | 4 |
| Two-site U8 | 4 |

The periodic template has **five times the potential site density** of an L20 single-site fold.

For the M0 threefold advantage requirement, each site of the L20 catalyst must realize more than fifteen times the released productivity of each periodic U4 site.

## 1.6 A 60-bead two-chain slab still accommodates six complete sites

Construct two 30-bead snakes at \(z=0\) and \(z=-2\).

Each snake occupies

\[
x\in\{0,2,\ldots,18\},\qquad y\in\{0,2,4\}.
\]

At \(y=0\), place the A2′,B1′ pairs at

```text
(2,4), (8,10), (14,16)
```

where each pair denotes the two x coordinates.

At \(y=2\), place their corresponding A1′,B2′ sites.

This produces three U-shaped docking positions per face.

The F anchors lie outward above or below the positions

```text
x = 0, 6, 12
y = 0
```

Use vertical complementary structural pairs at the eighteen remaining column pairs, or replace selected positions with neutral spacers if the exposure penalty is unfavorable.

The complete two-layer construction has:

| Property | Three L20 folds | Two-chain slab |
|---|---:|---:|
| Catalyst material | 60 | 60 |
| Complete four-letter sites | 3 | 6 |
| Tight docking contacts at saturation | 12 | 24 |
| Maximum simultaneous structural pairs in this slab | — | 18 |

The substrate geometry is identical to the U4 witness.

Every backbone edge and every vertical structural edge is legal.

This geometry does not establish that the slab self-assembles or outperforms the fold dynamically. It establishes that four-site specificity fails to remove the slab's structural capability.

Gelation could hurt the slab, stabilize it or generate larger catalytic surfaces. Candidate A cannot assume the favorable outcome without measuring it.

## 1.7 The entropy defense is legitimate, but the stated estimate is wrong

I enumerated the free L4 backbone conformations with one bead fixed, retaining labeled ordering and excluding overlap and edge intersections.

| Quantity | Count |
|---|---:|
| Raw vector triples | 1,259,712 |
| Excluded-volume-valid embeddings | 935,832 |
| Piercing embeddings removed | 144 |
| Legal ordered shapes | **935,688** |
| Rotations of the specified U4 shape | 24 |

Under the uniform bare-shape ensemble,

\[
P(\text{specified U4 shape})
=\frac{24}{935688}
=2.565\times10^{-5}.
\]

The corresponding conformational penalty is approximately

\[
10.57\,k_BT.
\]

Four tight contacts contribute 20 energy units at the proposed temperature.

This comparison makes substrate-induced organization entirely plausible, although it omits translational entropy, substrate concentrations, competing registers and kinetics.

The original \(108^{-3}\) estimate is insufficient grounds for dismissing U4.

The four-contact product also inherits the complete binding energy of the reactants while benefiting from covalent linkage between the two substrate halves. Product inhibition is consequently a serious risk for both the folded design and the short bypass.

A unique tight-contact rupture time of \(e^5\approx148\) MCS assumes one attempt per specific contact per sweep. With symmetric random selection among 54 offsets, one initiating endpoint instead gives approximately \(54e^5\) sweeps.

Neither estimate describes complete four-contact duplex escape.

### Candidate A verdict

**Kill A as written.**

Retain:

- The extended structural range.
- Saturable contacts.
- Competitive oligomer substrates.
- The catalyst-independent inline exchange.

Discard the claims that four reads require an extended scaffold, that the proposed exposure penalty repairs misfolds, and that thermal release occurs within roughly 150–300 MCS.

---

# 2. Candidate B — Selective transmembrane porin

## 2.1 H0.3 is a useful fixture, with important limitations

The positive H0 result deserves preservation.

However, the actual [H0 shell constructor](proposals/h_voxel_fold/h0.zig#L911) places nominal head-group radii at nine and fifteen, with the nominal middle band between 10.5 and 13.5.

The six-voxel radius difference does not establish a uniform six-voxel hydrophobic core.

The shell contains rounded radial placements, incomplete occupancy, dimers, trimers and mobile defects.

The actual strong experiment also uses:

\[
\beta=0.5,\quad E_{HH}=-5,\quad E_{HP}=+3,\quad\kappa=2,
\]

with \(E_{AB}=E_{CD}=-2\).

The [existing interaction law](proposals/h_voxel_fold/world.zig#L262) supplies no explicit monomer–hydrophobic-core transfer penalty.

Its permeability experiments compare:

- Internal A monomers.
- Internal AA dimers.
- External C monomers.
- External DDD parasites.

This is not yet a controlled size-only permeability experiment.

The longer H0 audit also established fourteen leaked dimers out of seventeen, zero continuous bead-accessible seal, and no spontaneous cavity in the matched lipid mixture.

The observed 4/48 versus 39/48 inward passages are cumulative sampled entry counts. They do not determine a steady-state conductance ratio.

Any B experiment must first establish a matched-chemistry permeability baseline.

## 2.2 Exact minimum opening for a BFM monomer

A BFM monomer occupies a \(2\times2\times2\) cube.

Let the transiting anchor follow

\[
p(z)=(0,0,z).
\]

An obstacle at \(q\) prevents a given step exactly when all three coordinate differences have magnitude at most one.

A clear opening of two voxels in each transverse direction therefore suffices for one straight anchor track.

A \(4\times4\) clear opening is unnecessary.

A two-by-two array of accessible anchor tracks would require a three-by-three voxel opening.

These distinctions matter substantially for the bead budget.

## 2.3 Exact minimum bead counts depend on the definition of a pore

For a straight, axis-aligned, continuously lined opening, the following bounds are exact.

| Required cross section | Outer width | Beads per axial course | Beads for six voxels of continuous height |
|---|---:|---:|---:|
| Four complete side faces, open corners | 6 | 4 P | **12** |
| Complete square P annulus | 6 | 8 P | **24** |
| Complete P annulus and H jacket | 10 | 8 P + 16 H | **72** |

### Four-sided minimalist lining

Place P anchors at

```text
( 2, 0,z)
(-2, 0,z)
( 0, 2,z)
( 0,-2,z)
```

The central anchor track remains available.

Each of the four side faces is completely covered.

However, consecutive cardinal wall anchors are separated by vectors of the form \((2,2,0)\), with squared length eight.

They cannot be joined into a planar BFM backbone ring.

### Complete P annulus

Use the pitch-two \(3\times3\) grid with its center removed.

```text
P P P
P . P
P P P
```

The center is the monomer channel.

Eight P beads suffice per course.

The exact lower bound follows from the cross-sectional area:

\[
\frac{6^2-2^2}{2^2}=8.
\]

Three courses give 24 beads.

The same lower bound follows from volume even if the material cubes are staggered.

An eight-bead course admits a circumferential backbone path with one seam. Alternating the path direction between courses allows vertical connections.

### Complete P annulus with H jacket

The cross section becomes:

```text
H H H H H
H P P P H
H P . P H
H P P P H
H H H H H
```

The exact count per course is

\[
\frac{10^2-2^2}{2^2}=24.
\]

Of those 24 beads, eight are P and sixteen are H.

For a continuously clad six-voxel height,

\[
\boxed{N_{\rm full}=72.}
\]

If the requirement is instead to place complete courses centered on both \(z=0\) and \(z=6\), four courses are required, giving 96 beads.

**The advertised L18–24 design cannot provide its own complete P lining and complete H jacket across six voxels.**

It can potentially borrow surrounding lipid H beads as the jacket. That immediately reintroduces the membrane-interface bypass.

## 2.4 An exact minimum bonded loop is smaller

A useful additional result is that a bonded winding loop around a straight monomer track needs only four beads.

Consider:

```text
( 2, 1,0)
(-1, 2,0)
(-2,-1,0)
( 1,-2,0)
```

Every consecutive edge, including closure, has squared length ten.

The central anchor track remains clear.

To prove minimality, let \(p,q\) be the projected centers of two connected wall beads.

Both lie outside the forbidden central \(3\times3\) anchor neighborhood, so

\[
|p|^2,|q|^2\geq4.
\]

If \(p\cdot q<0\), then

\[
|p-q|^2\geq10.
\]

Equality would require two norm-square-four axial vectors with dot product −1, which is impossible on the integer lattice.

Thus a legal edge subtends at most 90° around the opening.

A winding loop requires at least four edges.

The displayed loop attains that bound.

This sparse loop does not supply the complete wall of an eight-bead square annulus. It also has a kinematic weakness: moving one vertex in \(z\) while its neighbors remain fixed stretches its two incident edges from ten to eleven.

The distinction between sparse bonded rings, complete walls and fluctuating corridors is essential.

There is no universal minimum positive count of *added* porin beads when a mobile, imperfect membrane is allowed to supply part of the opening.

## 2.5 Explicit multimeric-rod bypasses

The proposal's claim that trimers cannot span six axial units is geometrically false.

A trimer with anchors

```text
(0,0,0)
(0,0,3)
(0,0,6)
```

has two valid length-three backbone edges.

A more compact L4 spanning rod is

```text
P = (0,0,0)
H = (0,0,2)
H = (0,0,4)
P = (0,0,6)
```

It touches both nominal head planes without gaps.

Four such rods at the cardinal transverse positions provide an unobstructed central shaft for sixteen beads.

Their inner surface is predominantly hydrophobic, so this is not yet the advertised polar conduit. But it defeats the spanning-length argument.

A stronger bypass follows.

### Four L6 amphipathic hairpins

For each signed cardinal transverse unit vector \(e\), construct the path

\[
(2e,0)
\rightarrow(2e,2)
\rightarrow(2e,4)
\rightarrow(4e,4)
\rightarrow(4e,2)
\rightarrow(4e,0).
\]

Assign sequence

```text
P-P-P-H-H-H
```

The first three positions form the inner polar surface. The remaining three form the outer hydrophobic backing.

All backbone edges have squared length four.

Four such hairpins provide:

- Twelve inner polar beads.
- Twelve outer hydrophobic beads.
- An uninterrupted central track.
- Four complete polar side faces.
- Four hydrophobic backing strips.
- Total material cost of 24 beads.

This reproduces the proposed minimalist channel with **four identical short chains**.

Eight additional corner strips or alternative lipid tilings can reproduce more complete walls.

Other necessary controls include eight L3 polar rods forming the complete 24-bead P annulus, two half-shells, cut versions of every proposed porin, and lipid-only defects.

None of these constructions establishes equal channel lifetimes. They establish that the proposed geometry does not uniquely require a sequence-heterogeneous extended chain.

## 2.6 Exact trimer reptation through the monomer channel

This is the most serious B objection.

Consider three connected anchors occupying the same clear axial track.

```text
Front  z=4
Middle z=2
Rear   z=0
```

The bond lengths are initially two and two.

Move them in order.

| Move | Positions | Axial bond lengths |
|---|---|---|
| Initial | 4, 2, 0 | 2, 2 |
| Front moves | 5, 2, 0 | 3, 2 |
| Middle moves | 5, 3, 0 | 2, 3 |
| Rear moves | 5, 3, 1 | 2, 2 |

Every intermediate covalent vector belongs to \(B_{108}\).

Every move is strictly local.

No excluded volume is violated.

No bond crossing is required.

Repeat indefinitely.

This argument generalizes to a straight L18 chain.

**A static straight monomer-passable shaft has no geometric trimer-exclusion property.**

A moving gate, a short-lived opening, entry entropy, chemical partitioning or curvature might produce useful finite-time discrimination.

Those mechanisms require separate demonstrations.

A single occupied polar column also cannot provide a highway through its own occupied sites. It can modify the energetics of an adjacent track only if the surrounding membrane actually leaves that track available.

### Candidate B verdict

**Kill B as the primary Round 6 mechanism.**

Preserve H0.3 as a subsequent transport fixture.

A future transport experiment should measure matched-composition L1, L2, L3 and L18 passage in both directions, complete crossings, pore lifetime, off-pore leakage, membrane integrity and the total host-material cost.

It must establish conductance down an existing gradient without claiming passive pumping.

The 867-bead host, failed spontaneous assembly and C14a scale liability remain material disadvantages.

---

# 3. Candidate C — Directional patches and genuine allostery

## 3.1 Directional patches alone can strengthen the short-chain bypass

Suppose each relevant bead carries

\[
o_i\in\{\pm x,\pm y,\pm z\}.
\]

A simple facing-patch interaction might require

\[
r_{ij}=2o_i=-2o_j.
\]

If this is a hard intact-link constraint, it introduces complete positional pinning and prevents independent rotations while retaining the bond.

If it is an energetic bonus on top of a flexible contact, the bead can leave the preferred alignment by paying the bonus.

For fixed contact geometry, two independent uniformly oriented patches face correctly with probability

\[
\frac1{36}.
\]

One orientable partner gives \(1/6\).

Now return to M0's bare trimer.

```text
Z = (0,0,0)
X = (2,0,0)
Y = (4,0,0)
```

Orient all three patches in \(+z\).

Place

```text
F = (0,0,2)
A = (2,0,2)
B = (4,0,2)
```

with facing patches in \(-z\).

This is already the complete intended inline binding configuration.

The directional interaction supplies the very discrimination that Cup20's steric walls were supposed to provide.

Repeat the trimer at pitch six, or orient both outward surfaces of the M0 slab.

For the oligomer proposal, apply the same orientations to U4 and its periodic and slab versions.

A preference for patch normals perpendicular to the local backbone tangent is also readily satisfied by straight rails.

Even a local bend requirement can be supplied by adding the flanking positions

```text
(0,2,0)
(4,2,0)
```

to the trimer.

**Directional specificity removes unwanted binding modes. It does not establish extended structural necessity.**

## 3.2 The two-state switch argument needs a qualification

Let the relaxed state T have reference energy zero.

Let R cost \(\Delta>0\) in the unbound state.

Let each bound ligand provide an additional binding gain \(g_i\) in R relative to T.

Then

\[
U_R-U_T=\Delta-\sum_i g_i.
\]

If A alone or F alone must favor R, while B alone favors T, then

\[
\min(g_A,g_F)>\Delta>g_B.
\]

This orders the *changes in binding affinity between conformations*.

It establishes an ordering of absolute release rates only under additional assumptions about baseline affinities and kinetic barriers.

The stronger claim in the selection memo therefore needs qualification.

There is nevertheless an important fundamental problem.

Immediately following M0's exchange, A, B and F all remain in the exact same locations. Their docking contacts are unchanged.

If a proposed conformational switch responds only to these contacts and their geometry, its conformational energy difference is also unchanged at that instant.

The chemistry supplies no immediate signal that product formation has occurred.

A genuine switch needs a physical coupling to changing covalent strain, effective valence, local chemical state or another mechanical variable.

A globally detected `product_formed` flag would violate C01/C08.

## 3.3 A local Ising-like cooperative spine is physically possible

For example,

\[
U_s=-J\sum_{\langle i,j\rangle_{\rm backbone}}s_i s_j
-h\sum_i s_i,
\qquad s_i\in\{-1,+1\}.
\]

With zero field, end nucleation of a reversed domain in an open chain costs \(2J\).

Moving a single domain wall through the chain does not necessarily increase that barrier.

A cooperative relay is therefore not universally condemned to an exponential-in-length activation barrier.

However, if a field opposes reversal, a reversed segment of length \(m\) costs

\[
\Delta U(m)=2J+2mh.
\]

That is precisely the arrest problem anticipated by C05.

A viable allosteric proposal needs to provide:

1. The actual folded coordinates and contact graph.
2. The complete mechanical Hamiltonian.
3. An explicit forward transition path.
4. An explicit reset path.
5. The maximum energy along both paths.
6. A reason that two shorter domains cannot supply the same response more cheaply.
7. Evidence that the reaction changes a variable appearing in that Hamiltonian.

Without those specifications, C cannot be evaluated as an actual molecule.

### Candidate C verdict

**Reject independent directional patches and local switch implementations as solutions to C13.**

Keep genuine cooperative allostery open.

I see no theorem proving that a strictly local reversible mechanical law cannot give an extended heteropolymer a turnover advantage.

I also see no reason to spend the next implementation round on an unspecified mechanical lever.

---

# 4. Direct answer to the Active-Site Packing Law

## Can any single-reaction dimer ligase beat periodic slabs per bead?

**Yes, in principle. M0 does not prove a universal impossibility theorem.**

The relevant decomposition is

\[
j=\frac{n_{\rm sites}}{N_{\rm material}}k_{\rm effective},
\]

where \(k_{\rm effective}\) includes:

- The probability that the catalyst adopts the productive conformation.
- Site accessibility.
- Substrate capture.
- Productive alignment.
- Chemical conversion.
- Successful product escape.
- Site reset.
- Interference and competition between sites.

For M0's L20 catalyst against the two-chain slab,

\[
j_{20}=\frac{k_{20}}{20},
\]

\[
j_{\rm slab}=\frac{6k_{\rm slab}}{60}.
\]

Therefore,

\[
j_{20}>j_{\rm slab}
\iff
k_{20}>2k_{\rm slab}.
\]

Against the complete L7 witness,

\[
k_{20}>\frac{20}{7}k_7.
\]

For the original threefold performance requirement:

| Competitor | Required L20 per-site productivity advantage |
|---|---:|
| M0 slab | \(6\times\) |
| L7 complete wall | \(60/7=8.57\times\) |
| U4 template | \(15\times\) |

Those factors are substantial, but finite.

In a release-limited system with equal prefactors, reducing an activation barrier by approximately \(2k_BT\) produces a rate improvement of approximately \(7.4\times\).

That illustrates why density alone cannot establish a universal kinetic bound.

M0's own restricted equilibrium calculations provide the important caveat. The floppy trimer occasionally has excellent binding geometry while spending very little of its free conformational ensemble there.

An extended preorganized catalyst could win by maintaining a productive conformation, avoiding product inhibition and recovering quickly.

The unsuccessful part of M0 was the attempted physical realization of that advantage.

### What can actually be proved

If a repeated structure can reproduce:

1. The same local reaction environment.
2. The same equilibrium distribution of local environments.
3. The same capture and release kinetics.
4. The same interference and resource availability.

Then the structure with greater site density wins.

Strict locality establishes none of conditions 2–4 by itself.

There is another definitional difficulty with demanding superiority over *all* periodic repeats. A sufficiently long periodic unit can contain the entire heterogeneous functional device.

Round 6 should distinguish short-period, low-information competitors from periodic concatenations of an already-functional heterogeneous machine.

### My funding conclusion

**Stop using generic single-reaction dimer yield as the primary Round 6 selection objective.**

A universal impossibility theorem is unnecessary to make that decision.

The previous two rounds have supplied multiple exact geometric bypasses, and the proposed additional mechanical complexity has no demonstrated route to overcoming the realized productivity-density disadvantage.

Move to competitive, information-dependent constructive synthesis.

---

# 5. The ONE N0 experiment I would fund

## N0 — Cooperative 16-site competitive oligomer ligation

The central hypothesis is:

> Can local cooperative binding along a heterogeneous reader give a sustained, sequence-selective ligation advantage over every feasible short reader, while ligation itself physically weakens the central product contacts?

This retains A's improved chemistry objective and introduces one economical form of C's genuine cooperativity.

It does not require independent orientation variables, a hand-designed mechanical cup, a preassembled membrane, a conformational opcode or a prescribed global fold.

The target is a 16-bead heterogeneous reader.

The reactants are two eight-bead oligomers and a material leaving group.

This is a finite catalytic mechanism pre-screen. Successful ligation of supplied oligomers would not count as free-feed replication under Section V.

## 5.1 Minimal physical primitives

Retain:

- Exact three-dimensional \(B_{108}\).
- Single-bead axial hops.
- Linear covalent connectivity with degree at most two.
- Material F with unchanged excluded volume.
- Symmetric inline exchange.
- One reversible noncovalent contact per bead.

Introduce:

1. A four-letter complementary recognition attribute.
2. One nearest-neighbor cooperative binding energy.
3. One local chemical-state-dependent contact penalty.

The recognition attribute consists of a sign and a two-bit letter.

Opposite signs with matching letters are complementary.

No arbitrary pairwise affinity matrix is permitted.

The sign may represent two physical classes of complementary chemical groups. All classes must remain subject to the same conservation, motion, steric and covalent rules. A later C07 experiment must establish heritable coverage of both classes.

The chemical reaction must never inspect the reader, count its contacts, inspect its length or consult its sequence.

## 5.2 Exact nominal Hamiltonian

Use integer energies and choose

\[
\beta=\ln 2.
\]

This gives exact uphill probabilities

\[
P_{\rm accept}(\Delta U>0)=2^{-\Delta U}
\]

in a canonical mechanism calculation.

An arbitrary positive integer energy increment can be sampled exactly through an appropriate number of unbiased random bits, avoiding the M0 53-bit threshold failure.

For the closed-energy implementation described below, use integer local thermal reservoirs instead.

Let \(h_i\) indicate whether bead \(i\) participates in a complementary contact.

Let \(c_i\) indicate whether the corresponding reactive port is occupied by a new ordinary covalent linkage instead of its activated or unligated state.

All variables are local physical states.

Use

\[
U=U_{\rm cov}+U_{\rm contact}+U_{\rm coop}+U_{\rm release}.
\]

### Contact energy

| Contact geometry | Energy |
|---|---:|
| Complementary, \(d^2=4\) | −2 |
| Complementary, \(d^2=5,6,9,10\) | +4 |
| Absent contact | 0 |

All contacts can survive across the full legal \(B_{108}\) range.

The six-unit axial stretching penalty is deliberately finite. It also creates a mobility risk that the experiment must measure.

Positive-energy extended contacts can dissociate without paying an additional energetic barrier.

### Local cooperative stabilization

For covalently adjacent recognition groups of the reader polarity,

\[
U_{\rm coop}=-4\sum_{\langle i,j\rangle_{\rm cov}}h_i h_j.
\]

The sum is local along existing chemical edges.

It does not inspect whether the two partners are consecutive on another chain or whether they belong to the same molecule.

This is important for C08. A reader must be physically able to bind heterogeneous and disconnected targets.

It also creates a genuine aggregation risk. Disconnected substrate competition must be tested rather than prohibited.

### Product-contact weakening

For reactive substrate recognition groups,

\[
U_{\rm release}=8\sum_i c_i h_i.
\]

The local chemical interpretation is that formation of the ordinary covalent linkage consumes or screens part of the exposed docking group.

It is essential that this energy term participates in every transition, including reverse exchange, contact formation and contact rupture.

No automatic undocking operation is allowed.

### Covalent energies

Retain the M0 exchange energies for this first screen.

| Bond | Energy |
|---|---:|
| Activated A–F | +12 |
| New A–B linkage | −4 |

All substrate identities, port states and F beads persist through exchange.

The complete forward exchange energy becomes

\[
\boxed{\Delta U=-16+8h_A+8h_B.}
\]

The corresponding inverse has exactly the opposite energy difference.

| Junction contacts at exchange | Forward \(\Delta U\) |
|---|---:|
| None | −16 |
| One | −8 |
| Two | 0 |

A tightly preorganized reaction spends its available chemical energy weakening the two junction contacts.

An untemplated reaction retains the original exothermicity.

This is intentionally unfavorable to the proposed reader in one respect. It receives no privileged chemical rate enhancement. Its advantage must come from preorganization and selective occupancy.

## 5.3 Why the release mechanism is mechanically meaningful

Consider a reader with all sixteen tight contacts occupied.

Before ligation,

\[
U_{\rm binding}=16(-2)+15(-4)=-92.
\]

Immediately following ligation, the two newly linked central contacts acquire a combined penalty of sixteen.

The new binding contribution is −76.

Now break the first central contact.

- Lose its ordinary attraction, costing two.
- Lose two neighboring cooperative interactions, costing eight.
- Remove its product penalty, gaining eight.

Thus,

\[
\Delta U_{\rm first}=+2.
\]

Break the adjacent central contact next.

- Lose its attraction, costing two.
- Lose the remaining cooperative interaction, costing four.
- Remove its product penalty, gaining eight.

Thus,

\[
\Delta U_{\rm second}=-2.
\]

The path is

```text
Fully docked product
        +2
One central contact open
        −2
Both central contacts open
```

The maximum activation barrier is two integer units.

At \(\beta=\ln2\), the first uphill acceptance is \(1/4\).

This is an actual energetic release pathway under separate elementary contact toggles.

It avoids M0's error of identifying an energetically neutral endpoint with a barrierless transition.

There is an important remaining problem. Two seven-contact arms can still stabilize a product strongly. Central opening alone does not establish complete release.

That is the primary kill test.

## 5.4 Exact target construct

Use the following heterogeneous 16-letter reader recognition word.

```text
2101033233221010
```

Split the complementary substrate sequence into:

```text
Left:  21010332
Right: 33221010
```

The last bead of the left oligomer carries activated F.

The initial bead of the right oligomer carries the compatible reactive port.

The letters denote recognition identity. They do not dispatch reactions.

For a prepared productive fixture, use reader anchors

\[
p_i=
\begin{cases}
(2(i-7)+1,2,-2), & 0\le i<7,\\
(2(i-7),0,-2), & 7\le i<16.
\end{cases}
\]

Explicitly:

```text
(-13,2,-2)
(-11,2,-2)
( -9,2,-2)
( -7,2,-2)
( -5,2,-2)
( -3,2,-2)
( -1,2,-2)
(  0,0,-2)
(  2,0,-2)
(  4,0,-2)
(  6,0,-2)
(  8,0,-2)
( 10,0,-2)
( 12,0,-2)
( 14,0,-2)
( 16,0,-2)
```

Place the matching substrate anchors at

\[
q_i=p_i+(0,0,2).
\]

Use

```text
A = q7 = ( 0,0,0)
B = q8 = ( 2,0,0)
F      = (-2,0,0)
```

All reader and substrate backbone edges have squared length four except the single kink from index six to seven, which has squared length five.

The kink makes room for F without colliding with the preceding substrate bead.

Every matched docking contact has squared length four.

The exchange satisfies exactly:

\[
d^2(A,F)=4,\quad d^2(A,B)=4,\quad d^2(F,B)=16.
\]

The construction has a legal entry and release direction in \(+z\).

This geometry is only an initial fixture and an observer reference. The kernel must never recognize it.

The actual experiment must also begin with randomized, separated coils.

## 5.5 Exact conditional evidence that this construct is worth screening

For a fixed aligned register, restrict the binding enumeration to the intended tight contact at each position.

Each contact can be occupied or absent.

A tight contact contributes Boltzmann weight

\[
2^2=4.
\]

An adjacent occupied pair contributes an additional factor

\[
2^4=16.
\]

Let \(a_i,b_i\) be the partial partition sums ending in an unoccupied or occupied reader site.

Starting with

\[
a_0=1,\quad b_0=0,
\]

the recurrence is

\[
a_{i+1}=a_i+b_i,
\]

\[
b_{i+1}=4m_i(a_i+16b_i),
\]

where \(m_i=1\) for a matching letter and zero for a mismatch.

For product junction contacts, replace the local factor four by

\[
4\cdot2^{-8}.
\]

I evaluated this recurrence over the complete sixteen-site contact occupancy ensemble.

| Conditional comparison | Exact or rounded partition-weight ratio |
|---|---:|
| Full reader versus two independent aligned L8 halves | **15.54×** |
| Full reader versus one terminal mismatch | **64.06×** |
| Full reader versus one second-position mismatch | **820.82×** |
| Full reader versus one central mismatch | **995.25×** |
| Reactant docking partition sum versus chemically weakened product docking sum | **25,880×** |

The full matched occupancy partition sum is

\[
Z_{16}=5181329732427775471594140625.
\]

These calculations demonstrate a real physical distinction from A's four independent contacts.

Splitting the reader destroys a cooperative interaction even when the two shorter readers are placed in precisely the same favorable coordinates.

Changing a distant recognition letter can impose a substantial equilibrium penalty.

Ligation changes the binding landscape without requiring a global conformational controller.

**These are conditional binding weights.** They exclude polymer entropy, alternative registers, multiplication of independent short readers, partial binding, substrate sequestration and release kinetics.

In particular, they are not yield predictions.

Their purpose is to justify funding an adversarial test of the mechanism.

## 5.6 Why this particular target word

I searched balanced four-letter words and selected a word with comparatively poor agreement with short-period sequences.

For the chosen word, the maximum number of matching positions obtainable by any fixed-register periodic word of period \(p\) is:

| Period | Maximum matched positions out of 16 |
|---:|---:|
| 1 | 4 |
| 2 | 4 |
| 3 | 6 |
| 4 | 6 |
| 5 | 6 |
| 6 | 6 |
| 7 | 8 |
| 8 | 8 |
| 9 | 11 |
| 10 | 11 |

These values follow by taking the most frequent letter in each residue class modulo \(p\).

This removes an obvious accidental advantage for a low-period reader in the intended register.

It does not exclude alternative registers, folded periodic structures, multimeric readers or disconnected assemblies.

Those are mandatory adversaries.

---

# 6. Frozen N0 bypass suite

Use exactly matched total reader material, activated substrate inventory, box size, drive, thermal conditions and observation time.

Every class should have both prepared and randomly initialized versions where meaningful.

| Class | Required controls |
|---|---|
| Background | No functional contacts, material-matched inert replacement, no reader |
| Monomers and trimers | Free recognition beads, complete enumeration of recognition trimers, junction-specific trimers |
| L4–10 | All contiguous reader fragments, U4, L5 with F position, optimized L6–10 junction readers |
| Structural controls | M0 L7 complete wall, braced L10, their recognition-functionalized versions |
| Split readers | 8+8, 7+9, 6+10, 4+4+4+4, prepared opposite substrate halves |
| Periodic repeats | Best-matching periods 1–10, repeated U4, homopolymer rails and periodic junction motifs |
| Slabs | Two-chain M0 slab, four-site slab above, two parallel L8 or L10 readers, repeated half-readers |
| Disconnected aggregates | Contact-equivalent initial positions with scaffold edges deleted |
| Interface | Neutral backing plane, lipid-backed reader fragments, explicitly material-accounted H0 membrane fixture |
| Reader sequence | Shuffles preserving composition, reversal, all 48 single-letter substitutions |
| Long competitors | Full-reader concatemers and two-chain arrangements using the same recognition inventory |

Exhaustively comparing all four-letter strings through length ten requires

\[
\sum_{L=1}^{10}4^L=1,398,100
\]

sequences.

That is reasonable for a static recognition and upper-bound screen.

It is not a reasonable demand for 1.4 million full crowded simulations.

Use exact or bounded static screening to identify strong adversaries, then freeze the dynamically tested shortlist before collecting confirmatory measurements.

The adversarial search should optimize bypass performance, not merely resemblance to the intended reader.

**Kill immediately if a short or periodic architecture reproduces the intended complete cooperative recognition environment at equal or lower material cost without paying the expected cooperative penalty.**

---

# 7. Exact dynamics and thermodynamic requirements

## 7.1 Local proposals

Use random sequential local proposals with material-independent scheduling.

A nominal MCS contains:

| Proposal | Frequency |
|---|---|
| Axial hop | One attempt per bead |
| Contact toggle | One attempt per bead |
| Exchange | One attempt per reactive A |
| Thermal redistribution | One attempt per bead |

For contact toggles, select a bead and a state-independent offset from the same 108-vector set in both directions.

A specified eligible pair can form or break. Invalid proposals are self-loops.

Do not sample uniformly from currently available partners.

For exchange, draw one signed direction and test the unique corresponding inline triple, with the same multiplicity and proposal prefactor in both directions.

Use nominal exchange prefactor \(1/4\), giving actual single-signed-direction exposure \(1/24\) per continuously eligible A.

The exchange now concerns oligomer termini.

The M0 monomer requirement `deg(B)==0` must therefore be replaced by local reactive-port availability. In the intended forward state:

- A has its preceding backbone edge and F.
- B has its following backbone edge and a free reactive port.
- F has exactly its bond to A.

In the reverse state:

- A and B retain their other backbone edges.
- F is free.
- The A–B reactive edge is precisely the edge eligible for replacement.

Reject piercing against all surviving covalent and structural links after removing the exchanged edge.

## 7.2 Closed-energy dynamics

A canonical Metropolis calculation is useful for the equilibrium pre-screen. It does not by itself satisfy the existing [EnergyLedger](src/core/ledger.zig) source-off requirement.

For the actual driven laboratory screen I would require:

- One nonnegative integer thermal reservoir per bead.
- Local reversible transfer of integer thermal energy between interacting beads.
- A proposed physical transition with positive \(\Delta U\) must draw that amount from its local reservoir.
- A downhill transition credits the reservoir.
- The initial reservoir distribution for the nominal thermal condition is geometric with \(P(q)\propto2^{-q}\).
- A spatially bounded activation region supplies work only through actual A–F activation.
- A spatially bounded sink removes local thermal quanta.
- Ordinary backbone chemistry possesses a reversible, nonzero passive decay channel.

The exact invariant is

\[
U(t)+\sum_iq_i(t)+Q(t)
=
U(0)+\sum_iq_i(0)+I(t).
\]

It must hold at every audited event.

The source-off trajectory must have nonincreasing physical-plus-reservoir energy.

The thermal change of the active region, passive bond stability, activation availability and sink strength must be established before claiming a common driven regime.

For the **first finite-batch N0 mechanism screen**, I would keep the supplied activated oligomer inventory explicit and avoid claiming sustained C05 compliance. A recharge and erosion implementation becomes mandatory before escalation beyond this experiment.

That distinction prevents another nominally powered experiment from concealing a one-shot initial free-energy supply.

## 7.3 Required controls

1. Hot and cold unpowered ledgers.
2. Exact same-initial-state zero-drive controls.
3. Active observer-disabled and observer-enabled replay fixtures.
4. Forced microscopic inverses, including product-contact weakening.
5. The \(P(2,2,1)\) and \(P(3,1,0)\) piercing regressions.
6. The L6 intact-jam witness.
7. Isolated-pair reversal and occupancy tests.
8. Unseeded turnover measurements distinguishing new chemical identities from recrossings.

For the zero-drive experiment, preserve the complete initial microscopic state and turn off subsequent energy injection.

Do not impose a fictitious near-zero product requirement on an initially activated batch.

Its initial chemical free energy can still produce reactions.

---

# 8. Common-regime experimental design

## Nominal material budget

Use:

| Material | Count | Beads |
|---|---:|---:|
| L16 readers | 256 | 4,096 |
| Eight-bead activated left substrates with F | 256 | 2,304 |
| Eight-bead right substrates | 256 | 2,048 |
| **Total** | | **8,448** |

In a \(64^3\) box, the occupied fraction is

\[
\phi=\frac{8(8448)}{64^3}=25.78125\%.
\]

The matched \(32^3\) pilot therefore contains:

- 32 L16 readers.
- 32 left substrates with F.
- 32 right substrates.
- 1,056 total beads.

It has exactly the same material shares and occupied fraction.

The competitive feed should contain equal total amounts of target and decoy material.

For each substrate half:

- 50% exact target.
- 50% distributed across single-letter substitution competitors.
- Include both junction-proximal and distal mutations.

Additional challenge runs should use composition-preserving sequence scramble decoys and alternative matched target-reader pairs.

The inactive background must receive material-matched inert replacement chains.

The effective reader denominator remains the same material budget in all arms.

## Event-power warning

At the \(64^3\) nominal concentration,

\[
r=\frac{256}{64^3}=0.0009765625.
\]

An idealized dilute independent-orientation calculation gives

\[
P_{\rm inline}\approx\frac6{108}r
=5.43\times10^{-5}
\]

per activated A.

At \(1/24\) exposure, 256 A substrates and 65,536 sweeps give approximately 38 background forward opportunities before accounting for depletion, orientation correlations, steric accessibility, crowding and decoy splitting.

This is only an order-of-magnitude planning diagnostic.

It means a 10,000-sweep experiment with a handful of target products is likely inadequate.

I would preregister:

- 24 independent confirmatory seeds per arm.
- 65,536 MCS initial observation window.
- At most one predetermined extension to 262,144 MCS for insufficient signal.
- At least 200 distinct persistently released target products across the primary arm's confirmatory seeds.
- Family-wise 99% confidence bounds across tested bypass classes.

A screen that remains event-starved at the extension limit fails practical feasibility. It should not be declared successful merely because most controls return zero.

---

# 9. Frozen kill criteria

## N0.1 — Exact geometry and microscopic reversibility

Require:

- Zero overlap, crossing or invalid-bond discrepancies over at least \(10^6\) proposals.
- Independent adversarial edge-creation fixtures for all persistent edge classes.
- Zero missing inverses across explicit transition fixtures.
- Exact local versus recomputed global energy differences.
- Observer-on, observer-off and repeated-run hashes identical on fixtures containing at least twenty actual exchanges.
- Correct finite-contact Boltzmann ratios in isolated canonical tests.

Any failure kills the implementation.

## N0.2 — Mobility

At the same nominal crowding and interaction parameters, measure functional and control structures of lengths

\[
L\in\{4,8,12,16,20,24,32\}.
\]

Require:

- Crowded functional L16/L20 diffusion slowdown no worse than \(2\times\) matched athermal coils.
- Fewer than 2% of functional chains failing ever to displace their center of mass by two voxels during the observation window.
- No expanding population of persistent interchain aggregates.
- Multi-origin center-of-mass MSD and rotational relaxation compatible with polynomial scaling over the measured length range.
- Separate measurements for free, substrate-loaded and product-loaded readers.

A finite length series cannot mathematically prove asymptotic polynomial scaling. It can expose the relevant arrest behavior before an ecological-scale commitment.

## N0.3 — Productive selective ligation

Count a product only when:

1. The intended new covalent junction formed during the experiment.
2. Both oligomer identities are recorded.
3. The product remains intact.
4. All reader docking contacts are absent for at least 200 consecutive MCS.
5. The product has separated from its original reader and is no longer confined in its immediate contact volume.
6. The same physical product identity has not already been counted.

Report target and decoy products separately.

Define

\[
J_T=\frac{N_{\rm distinct,released,target}}
{N_{\rm initial\ reader\ material}\,t}.
\]

Also report target enrichment relative to the measured local supply of competing left-right pairs.

Require simultaneously:

- At least **3×** the released target productivity per bead of every bypass class.
- Supply-normalized target enrichment of at least **8×** over the background.
- A lower simultaneous confidence bound exceeding the preregistered advantage threshold.
- Randomized initial readers retain at least two-thirds of the prepared-reader performance.
- Altering the reader sequence redirects which target wins under identical physical laws.

The last condition is essential for C08.

A generic sticky reader that accelerates all junctions equally fails.

## N0.4 — Genuine extended cooperation

Require the measured advantage to depend on contacts distributed across the reader.

Perform:

- Every single-position reader mutation.
- Distal recognition-site knockouts.
- 8+8 and 6+10 reader splits.
- Removal of the cooperative interaction in diagnostic control runs.
- Removal of the product-contact weakening term in diagnostic control runs.
- Periodic, folded, disconnected and interface-backed competitor optimization.

Kill if a junction-local L10-or-shorter construction recovers more than one-third of the reader's released target productivity.

Kill if distal sequence identity contributes no meaningful selectivity.

Kill if full-reader success is explained entirely by nonspecific aggregation.

## N0.5 — Product inhibition and reuse

In prepared-product fixtures and independently assembled products, measure:

- First central-contact rupture.
- First complete undocking.
- Persistent product escape.
- Product rebinding frequency.
- Reuse of the same reader for chemically distinct feed.

Require:

- At least 80% of newly formed target products to reach persistent release within 16,384 MCS.
- At least 20% of readers that form a first target junction to participate in a second distinct productive ligation when sufficient fresh substrate is available.
- No accumulation of long-lived duplexes that progressively extinguishes turnover.

The two-unit central opening proof does not guarantee these conditions.

Failure here kills the proposed mechanism.

## N0.6 — Common crowded regime and C14a feasibility

Repeat the successful competitive chemistry at the complete 8,448-bead scale.

Measure actual:

- Attempted and accepted moves per second.
- Chemical proposal throughput.
- Contact maintenance cost.
- Diffusion and escape times.
- Released products per wall-clock hour.
- Thermal energy and aggregate distributions.
- Full observer overhead.

Use one common parameter regime across mobility, synthesis, competition and throughput.

Require a measured laboratory-scale budget consistent with at least 100 productive turnover intervals within 48 hours.

Do not call those intervals evolutionary generations before free-feed replication and ancestry have actually been demonstrated.

A later full C14a pass must include the real measured generation time, ecological population and heredity requirements.

---

# 10. Final funding decision

| Proposal | Decision |
|---|---|
| A — proposed soft structural H-bonds | Retain as a physical option, subject to the L6 jam test |
| A — four-site oligomer ligase | **KILL** |
| B — L18–24 amphipathic porin | **KILL as the primary experiment** |
| B — prepared H0.3 transport fixture | Retain for later integration |
| C — independently oriented docking patches | **KILL as a standalone solution** |
| C — genuine reversible nonlocal mechanical coupling | Open research direction |
| **N0 — cooperative competitive 16-site ligation** | **FUND the bounded pre-screen** |

The recommended N0 has three advantages that the original candidates lack.

First, the proposed physical capability depends on information distributed across more than ten recognition positions. A single isolated L10 molecule cannot simultaneously supply all sixteen recognition contacts.

Second, splitting the reader produces an explicit local energetic disadvantage, even when the fragments are placed in the intended fully aligned geometry.

Third, the chemical linkage directly weakens the product's central binding contacts through an energy-accounted reversible coupling. There is an explicit low-barrier central opening pathway.

The remaining dangers are substantial. Short readers might capture the useful junction chemistry without reading the full sequence. Multiple shorter readers might cooperate effectively. The long product might remain trapped by its two distal arms. The substrate-loaded reader might become immobile. The cooperative energy might favor interchain aggregation.

Those are precisely the uncertainties the proposed experiment is designed to resolve.

**I would fund that experiment because it has a concrete physical hypothesis that survives the immediate geometric objections, identifiable energetic advantages, and several cheap ways to falsify it. I would not yet fund a full Round 6 substrate implementation or claim that C13 has been solved.**