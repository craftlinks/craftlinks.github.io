# Photon-Loom under load

**Keep the optical mechanism. Keep the artificial-life proposal on hold.** A compact eight-atom arrangement delivered more photon pairs to a consuming detector than either large dichroic box. A three-atom arrangement already delivered the same kind of service. In mobile matter, storing absorbed energy on individual atoms supported ongoing bond formation. No sequence showed convincing transmission beyond the controls, and the port chemistry rarely assembled even an eight-atom chain.

## What the first simulations established

I rebuilt the original J implementation, ran controls and P1–P4, and reproduced the simulation counts and matched all six PPM files byte for byte. Throughput varies with the machine. This replay measured 292 steps/s at 64³ in a 40-step timing window. The [archived logs](results/harvest/) preserve the original labels, including the errors below. The SHA-256 of the reviewed sim.zig was `5392c7e0b4fa522641c40bb9b128d13b918e911cbeb9155effb7b37e679c409a`.

- P1 supports attenuation in the tested passive cavity. The D/T version converts blue energy into red emission and heat. A higher red occupancy under that drive is compatible with passive optical bounds. Equal photon injection probabilities gave blue twice the energy budget of red.
- The P2 passive comparison turned on **14 versus 13** focal coincidences in 3,000 scored steps. That small sample cannot justify a strict ranking in absolute rate. The seven-atom dish also outperformed the single reflector in absolute occupancy. Cost per atom is a separate question. The D/T open and boxed comparisons changed converter count as well as geometry.
- P3B ran 2,500 steps despite the 4,000-step label. The R/T copy variable stayed at its initialized value. Only A and B have complements, and the boosted count aggregates aligned ligations anywhere in the world. The reported zero did not measure complete optical-strand copying. P3A's displacements are specific geometry tests.
- P4B started without a free-feed population and displayed a literal zero in the daughter column. It tested wall survival. Neither those zeros nor the throughput benchmark measures generations.

## A load separates stored light from useful arrivals

The bench repeats P2 in a nonperiodic 64² world with a +x beam, per-photon loss 1/64 and an empty focal cell at (32,32). Each of 32 seeds (7100–7131) runs each geometry twice. After 500 warm-up ticks, 3,000 ticks score at most one hit per tick when at least two red channels are present. The unloaded sensor leaves them there. The loaded sensor consumes two uniformly sampled red photons and records four units as removed heat, including during warm-up. It measures extractable energy at a specified site. It produces no matter, bonds or stored credit.

An isolated emitter RNG couples the source draws across geometries. Within each source band and probability, actual input matched exactly by seed. The regular drive probability is 1/8. The power comparison increases red to 1/4 to match blue **in expectation**. The measured mean scored inputs were 95,971 and 96,049 energy units respectively. This controls average power while changing spectrum and photon count. The strongest comparison stays within blue.

| Geometry | Atoms | Unloaded hits/tick | Loaded hits/tick | Loaded per atom |
|---|---:|---:|---:|---:|
| Red retroreflector | 1 | .005615 | .004865 | .004865 |
| Red pinhole | 35 | .005510 | .005135 | .000147 |
| Red retroreflector at matched power | 1 | .022156 | .019219 | .019219 |
| Red pinhole at matched power | 35 | .020021 | .018010 | .000515 |
| Blue T and D flanking focus | 2 | .000323 | .000354 | .000177 |
| Blue D–T–focus–D | 3 | .105698 | .010750 | .003583 |
| Blue four T | 4 | .001031 | .001010 | .000253 |
| Blue four T backed by four D | 8 | .391250 | .037375 | .004672 |
| Blue D pinhole with four T | 39 | .094344 | .020167 | .000517 |
| Blue D sealed with four T | 40 | .201813 | .032656 | .000816 |
| Pinhole, pump off | 39 | 0 | 0 | 0 |

The red pinhole minus one reflector gave −0.000104 unloaded [−0.000778, +0.000570] and +0.000271 loaded [−0.000360, +0.000902]. The one-atom material advantage survives. The strict absolute ordering does not.

For the cross, T sites lie one step from the focus on each axis, D sites two steps away. Its loaded advantage over the original blue box was **+0.01721 hits/tick** [0.01637, 0.01805] and over the sealed box +0.00472 [0.00323, 0.00621]. It delivered 4.67 per thousand of incident energy to this single load. Its unloaded rate was 10.5 times the loaded rate. Treating every repeated occupancy as delivered work would substantially overstate performance. The loaded cross also beat the trimer per atom by +0.00109 [0.00085, 0.00133]. The trimer still traps and delivers light, and the cross itself is a symmetric, externally placed pattern with **no bonds**. Neither result establishes the extended, sequence-dependent function required by C13.

## Can this chemistry make its own optical material?

The mobile test allows both optical species to form bonds. It changes the substrate from the original A/B complement system. It asks whether light can drive sustained feed assembly and whether the initial strand changes what gets assembled. The frozen cross is a separate optical diagnostic. A valence-two chain cannot hold that branched layout together by construction here.

Each 24² world contains 64 atoms. Eight occupy the perimeter of a 3×3 square, beginning at its upper-left corner and proceeding clockwise. Seven bonds connect the open path. Another 42 D and 14 T start free at random interior sites. Each seed reuses the same feed coordinates and source schedule. Isotropic blue enters from the four faces at 1/16, photon loss is 1/64, thermal hop probability 1/16 per visit and bond decay 1/512 per tick. The standard hop schedule can visit a moved atom again. Runs last 2,000 ticks.

- **Dispersed** uses DTDDDTDD, a periodic repeat. **Blocks** uses DTTDDDDD, an aperiodic rearrangement with the same composition and bond energy. **Cut** divides the dispersed strand into lengths 3, 3 and 2. **Loose** removes all seven starting bonds. These controls have the same material budget. Their initial bond energies are 21, 21, 15 and 0, explicitly charged to the ledger.
- **Dark** starts with the dispersed strand and no photons. **Hot** starts unpowered with all four red channels occupied in every cell. These test spontaneous work and dissipation of finite initial energy.

Four chemistry arms isolate different explanations. The original indiscriminate reaction consumes two photons on one endpoint. The site arm changes scheduling to four shuffled disjoint cardinal edge groups and samples photons uniformly on one eligible endpoint. Facing uses the same schedule and requires opposing red directions on adjacent endpoints. Port first captures one available directional photon on a free-valence atom. That excitation moves with the atom, can decay with probability 1/8 on each subsequent tick, and can react only with a facing excitation. A newly captured pair may react immediately. All species use the same local rules. No reaction consults an atom ID, strand length or target sequence.

### Energy and observer checks

Each red photon or occupied directional port carries two energy units, each blue photon four, each bond three. The three-bit atom payload (`.excitation` in the integrated model) holds zero or a direction code 1–4. A hop transports it and clears the old site. Capture exchanges one red photon for one occupied port. Fluorescence releases two units of heat. Port decay releases two. Two excited ports or two red photons pay four for a bond of three plus one heat. A cut releases three. The integrated world energy includes occupied ports.

Every mobile tick checks matter, reciprocal bonds, valence, geometry, noncrossing diagonals, and the identity **current energy + heat = starting energy + actual input**. Unpowered runs also enforce monotonic energy. All passed. Bench checks run every 100 ticks, with the scored interval balanced separately. Cold controls had zero ligations. Hot controls produced transient bonds and zero new feed pairs in the second half. Replaying the first seed in each experiment reproduced its rows. Disabling observers on mobile seeds 8100–8103 preserved physical and source RNG hashes across all 96 paired runs.

The observer tracks atom IDs through hops. Unique edges are counted on first appearance at tick boundaries, excluding initial bonds. A cut and immediate rejoin of the same pair cannot score a new edge. A late pair first appears after step 1,000. A product must be an open chain of at least two feed atoms, with the same ordered IDs for 16 consecutive end-of-tick observations and all sites farther than one Chebyshev step from every moving founder atom throughout. Each counter separately excludes reuse of any atom already credited to it. The length-eight and exact sequence counters therefore use independent exclusion sets. Either reading direction qualifies. This detects separated assemblies, including chance fragments and chains assembled far from founders. It does **not** establish contact, parentage, reproductive competence or a second generation.

### Results across 128 paired seeds, 8100–8227

All means below use the dispersed start. The last three columns are totals across runs.

| Rule | Ligations | New feed pairs | Late feed pairs | Products | Eight-site paths | DTDDDTDD | DTTDDDDD |
|---|---:|---:|---:|---:|---:|---:|---:|
| Original | 137.15 | 68.06 | 24.16 | 16.09 | 63 | 3 | 0 |
| Site | 137.30 | 68.16 | 24.26 | 16.03 | 52 | 3 | 0 |
| Facing | 53.21 | 33.60 | 14.72 | 11.08 | 1 | 0 | 0 |
| Port | 49.55 | 32.90 | 14.43 | 11.45 | 1 | 0 | 0 |

Under the original chemistry the periodic target appeared **3, 3, 3 and 7** times for dispersed, blocks, cut and loose starts respectively. The aperiodic target appeared **0, 1, 1 and 0** times. The exact matches are compatible with incidental assembly. Across all 512 driven port trials only two separated eight-site paths appeared and neither sequence matched. This constrains assembly before it can meaningfully test sequence fidelity.

Port versus site reduced mean dispersed products by 4.59 [4.20, 4.97] and new feed pairs by 35.26 [34.04, 36.48]. Port retained on average 0.28 of the original seven neighbor links at the endpoint, allowing reclosure. There is real turnover with little persistence. Against the cut control the dispersed port advantage in broad products was +0.172 [−0.165, +0.509]. Against loose it was +0.336 [+0.001, +0.671], a borderline result among many exploratory comparisons.

**Fresh check.** I tested that last contrast again on 128 new seeds, 9100–9227. Dispersed yielded 11.227 products and loose 11.063, difference +0.164 [−0.198, +0.527]. Both formed 32.4375 distinct feed pairs on average. Neither produced an exact match. The repeat leaves a small effect possible and gives no persuasive evidence for strand-dependent output.

Intervals are approximate two-sided 95% Student intervals over independent seed means or within-seed differences, unadjusted for multiple comparisons. Seed 8100 was also used for implementation checks. Use counts for rare outcomes. A zero sample variance for all-zero cells gives no upper bound on the population rate. The holdout saves only the two evaluated port arms.

## Decision against Olive's goals

The experiment salvages a **loaded optical benchmark** and an explicit, conserved local energy carrier, with checks relevant to C04 and C05. It does not establish a thermal discrimination window. C07–C09 remain open because neither optical sequence reliably determines separated products, and there is no generational inheritance test. C13 requires constructive specificity and an advantage over short or periodic structures. Here even three fixed atoms harvest light, and the mobile strand offers no reproducible reproductive advantage. C14a cannot be inferred from raw lattice speed. Cluster scaling, selection and ecological persistence were outside this assay.

Do not scale this design on the basis of brightness. A useful reopening criterion would be an aperiodic seed generating excess released, functional all-feed products over equal-energy sequence rearrangements and short controls on fresh seeds, followed by the same assay with those products as founders. The current mobile chemistry is well short of that threshold.

## Reproduction

Run at repository root using Zig 0.17.1 and Python 3 with its standard library.

```sh
zig build -Doptimize=ReleaseFast
zig test --dep core -Mroot=proposals/j_photon_loom/harvest.zig -Mcore=src/core/root.zig
python3 proposals/j_photon_loom/campaign.py --workers 8
python3 proposals/j_photon_loom/campaign.py --summarize-only
zig-out/bin/olive run j_photon_loom harvest bench 7100
zig-out/bin/olive run j_photon_loom harvest mobile 8100
zig-out/bin/olive run j_photon_loom harvest bench 7100 cross8 loaded
zig-out/bin/olive run j_photon_loom harvest mobile 8100 film port dispersed
```

[Results](results/harvest/) include per-seed CSVs, paired differences, summary tables and P6 contact sheets. The bench sheet shows ticks 500, 510, 520 and 655 before load removal. The mobile sheet shows ticks 0, 100, 500 and 2000, with larger squares for founder IDs. D is teal, T amber, red dots mark red flux on the bench or occupied ports in mobile matter. The last two commands stream numerical frames as newline-delimited JSON.
