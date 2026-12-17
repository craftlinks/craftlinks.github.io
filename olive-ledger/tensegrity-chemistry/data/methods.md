# Proposal D · Binding and release

**Decision — retain the energy repair and stop this replication mechanism here.** Reducing attraction after incorporation increased short-product release relative to consistently strong binding. Constant weak binding and simple alternating chains did about as well as the mixed chain. Across 2,816 chambers there was no full complementary copy to test for another generation.

## What was measured

The main chamber held a straight eight-bead AACACCCA chain and 40 free beads, including every structural species. Its complementary sequence is BBDBDDDB, in either reading direction. Beads interact through short-range forces. No reaction checks a sequence, template identity, product label or folding pattern. The scorer sees those only after the simulation.

The single drive profile was a periodic 13.5 × 13.5 slab with confinement 2, spring stiffness 45, angular stiffness 4, local friction 1 and a central vent covering 40% of the width. The bath rises smoothly from 0.30 to 0.50. At most one excitation of energy 6 per bead can be held. Open sites in the vent charge at rate 0.35. Stored charges relax at rate 0.04. Each trial lasts 60 simulation time units. No external timing signal triggers release.

The switch changes the well depth for A–B, C–D and H–H contacts from 1.4 to 0.4 when **both** beads have at least one covalent link. A free monomer still binds strongly to an occupied strand. This rule affects all existing neighbors of the reacting ends. Directly linked beads retain core repulsion and lose their attractive well. Old F dimers remain spectators in historical diagnostics. There is no F in the follow-up.

I chose these as diagnostic rates, without fitting to yields. The joining and cutting prefactors are 2 and 0.15. The respective barriers are 0.80 and 1.35, reduced by 0.035 times external compression or 0.045 times spring tension, each capped at force 6. This deliberately bounds spike amplification. The main arm uses instantaneous external compression after direct pair-force subtraction. It avoids the historical four-slot filter's index-dependent eviction. Reaction proposals use 1 − exp(−rate × 0.02), from one snapshot with randomized contention order. Eligibility and energy are rechecked on commitment. A stretched link beyond 1.65 is cut independently of reaction cadence.

For every arm, seeds 18000–18063 were run with the two supplies and steps 0.005 and 0.0025. The base feed has eight each of A, B, C, D and H. Scarce feed replaces four B and four D with four A and four C. The cadence remains fixed. Seeds are reused across comparisons. The 2,816 chambers are not 2,816 independent seeds.

## Results

Numbers below count released products over 64 worlds per column. The last two columns give the initial supply with fewer complementary beads. A release can be a dimer and does not imply copying.

| Arm | Base | Base, half step | Scarce | Scarce, half step |
|---|---:|---:|---:|---:|
| Mixed AACACCCA, switch | 563 | 565 | 562 | 587 |
| Always strong, 1.4 | 493 | 491 | 532 | 523 |
| Always weak, 0.4 | 574 | 572 | 564 | 591 |
| ACACACAC repeat | 578 | 575 | 569 | 565 |
| AAAACCCC blocks | 576 | 558 | 568 | 560 |
| ACCAACCA, same adjacent-pair counts | 546 | 567 | 581 | 571 |
| Mixed cut into 3 + 3 + 2 | 544 | 541 | 512 | 535 |
| Unlinked, same starting positions | 430 | 467 | 465 | 454 |
| Compression off for joining | 561 | 573 | 584 | 582 |
| Reversed storage | 579 | 551 | 571 | 544 |
| Pump off | 0 | 0 | 0 | 0 |

**The effect depends on the comparator.** At base supply the switch produced 1.09 more releases per world than fixed strong binding (approximate paired 95% interval 0.51 to 1.68), and 1.16 more at half step (0.65 to 1.66). At scarce supply the larger-step interval included zero. Against fixed weak binding, the switch lost 0.17 per world at base supply (−0.64 to +0.30), with no advantage in any column. The mixed-minus-repeat difference was −0.23 (−0.84 to +0.37) at base supply. Shared seeds pair the starting conditions, not every subsequent noise draw. Intervals use ±1.96 standard errors of seed differences, without multiplicity adjustment.

At base supply, 115 of the 563 mixed releases touched an original bead at formation, compared with 49 under fixed strong binding and 141 for the repeat. This subset is consistent with relief of sticking but does not prove catalysis. The intervention changes the entire chamber. The unlinked control leaves more open valences available to trap feed. Its lower count cannot by itself establish a template effect.

**The limiting step is selective assembly.** Of 2,277 mixed releases across the four settings, 2,083 were dimers, 174 trimers, 18 four-bead chains and two five-bead chains. Just 11 of 256 initial mixed backbones retained all seven original links without interruption. Yet 89 newly joined mixed-arm feed chains reached at least eight units, including 43 of exactly eight. None of the 89 consisted entirely of B and D. Across all arms, even an inclusive search through 9,683 distinct eight-site paths found at most five matching positions and zero target sequences. These overlapping paths are deduplicated by bead order up to reversal within each trial. The count includes the initial seed, fragments, reused matter and subpaths in longer open chains. Rings are excluded.

The resulting rate of confirmed, reproductively active exact descendants per initial bead per time was zero for every arm. For scale, the broader short-product proxy at base supply was 563/(64 × 48 × 60) = 0.00305 per bead per unit time. These outcomes do not estimate the probability of evolving arbitrary alternative lineages.

## What counts as a release

The standalone Python observer records every step ending in a topology change plus frames at 0.1-unit intervals. It follows open covalent paths. The original eight identities are reserved even when unlinked. Feed that has been in an open chain with an original bead is excluded. A new component needs a previously unseen joining edge. Fragmentation or simple repair cannot earn a release. The product must stay unchanged and outside every original bead's 1.8 contact radius for at least one time unit at all observations. It can touch other feed, and a brief return between samples could be missed. Feed beads count once, so early small products can preempt subsequent longer releases. The independent sequence search deliberately ignores those restrictions. The contact subset uses proximity at assembly to any original bead, including fragments of a broken seed.

The records include composition, original-bead contact masks and bead IDs for candidates. No descendant cohort exists from which to estimate parent–offspring information, a causal ancestry matrix or generation depth. Those quantities are undefined, not measured zeros. A future positive result requires actual descendant challenges, including variants and local supply shuffles.

## Energy and verification

For each candidate the kernel evaluates the changed spring, both endpoint bends and all affected pair wells. A joining endpoint pays from its own excitation. If the work exceeds that credit the proposal rolls back. The excess goes to heat. Cuts have no excitation budget and are downhill under this law. Spontaneous discharge also goes to heat. The thermostat's velocity changes independently measure bath input and heat removal.

The ledger checks Δ(mechanical + stored) + heat out − bath input − pump work. It recomputes the full conservative force field after accepted topology changes, returns the refreshed potential and uses the new forces for the next kick. The maximum absolute residual for a reaction batch was 6.04 × 10⁻¹⁴. Continuous integration is approximate. Worst absolute drift was 0.068469 at the larger step and 0.016047 at the smaller. 69,188 attempts failed the energy budget. No forced overstretch cut occurred in these chambers.

- Hot and cold, pump and thermostat off, initially charged stress tests used zero activation barriers to exercise both directions. They produced 68 and 59 joins respectively and equally many cuts. No total-energy increase was observed. Peak independent balance drift was 0.02573 and 0.01445. These are stress tests, separate from nominal kinetics.
- Species counts were checked each step. The small chambers bound both drift substeps and certify disjoint nonincident link segments by subdivision before and after topology changes. Unsafe runs abort. All completed. The observer-disabled runs and recorded replays for the first base seed of five arms had identical physical and PRNG hashes.
- Storage reversal yielded broadly similar counts. At scarce supply and half step the mixed-minus-reversed difference was +0.67 ± 0.55. This warrants caution among many comparisons. Random arbitration addresses first-claim bias, but no proof of permutation invariance or cross-machine determinism follows.
- Of 67,878 joins, 64,764 were first formations of the bead pair within their run. There were 19,063 cuts. The unlinked arm still formed 890 fresh pairs in the final quarter across settings. The short trials demonstrate turnover, not an asymptotic steady state. No pump-off chamber joined beads.

## Decision against Olive's constraints

C03–C05 and C11 have stronger empirical checks. The dissipative, directly driven law has no claim of general equilibrium detailed balance. The thermal window, long-run condensation, and arbitrary-regime conservation remain open. No special copying instruction was introduced, but C07–C10 and C13 require heritable variation and a constructive advantage over simple competitors. Neither was observed. C06 fission and differential permeability remain unresolved. The 10,000-bead diagnostic now starts 200 L20 chains on nonoverlapping rows. It ran about 366 steps/s for 120 steps with the release rates, without the small-chamber sweep audit. A grid overlap in the previous benchmark triggered the new balance guard and was corrected. A generation budget cannot be inferred. The reference local-energy scan and global validation passes also preclude claiming C14b scale-out.

**Stop before scaling.** The useful result is a short-product release effect versus a sticky control. Weak binding already matches the yield. The next design would need a demonstrated way to select the right neighboring units and preserve the template before spending compute on larger worlds.

## Reproduce

From the Olive root with Zig 0.17.1 and Python 3.10+ on Linux, using the Python standard library only.

```sh
zig build test --summary all
zig build -Doptimize=ReleaseFast
zig-out/bin/olive run d_tensegrity_25d controls
zig-out/bin/olive run d_tensegrity_25d release mixed 18000 1 base
python3 proposals/d_tensegrity_25d/campaign.py --workers 8
python3 proposals/d_tensegrity_25d/replay_release.py
```

The campaign writes about 625 MiB to ignored `out/release/`. Use `--score-only` to rescore existing traces. Compare `worlds.csv`, `summary.csv` and `products.jsonl` with the snapshots under `results/`. In the CSVs, scale 2 halves the timestep, `near` counts releases after source contact, `any4` counts releases of length at least four, `unique` counts distinct pairs formed, and differences are mixed minus comparator per world. Each JSONL row gives arm, seed, scale, supply, releases and long candidates. Release entries contain formation step, confirmation step, sequence, bead IDs, contact bitmasks and proximity flag. Candidate entries contain formation step, sequence, bead IDs and masks. Bit i marks contact with original bead i. The new website consumes `release.js`, `summary.csv`, `worlds.csv` and this file as `data/methods.md`. Original P1–P4 recordings are archived separately.
