# Proposal G3 — Stage-1 Autonomous Cofactor & Pivot Test Results (`r30_auto`)

**Final Stage-1 Verdict: `PIVOT TRIGGERED` (Do NOT build `R3.1` around the binary ferromagnetic `C`-gate reader).**

Executing all six items of [`ASTRA_R30_AUDIT.md`](ASTRA_R30_AUDIT.md) §7 directly in Zig (`r30_auto.zig`) confirmed every Astra counterexample and triggered the §7.6 pivot criterion decisively:
- Under **reciprocal uniform sampling** (no manual primer clearing, `1,000` trials), Astra's **6-block `A-C-B-B-C-A` flank ring (`10` blocks total)** achieved **`76.80%`** joins at 50 sweeps (**`0.07680 / blk`**) — beating `W20` (`26.70%`, `0.00834 / blk`) by **`9.2×` per block**, while `W20` without manual clearing stayed permanently stuck ON (`12.57/20` support blocks active, `0.4%` fully relaxed).
- Under **full unpinned mobility** (ALL blocks mobile: hops + quarter-turns + flips + reversible excited joins/unjoins, no manual clearing, `500` trials), **`W20` (`0.80%` join, `0.00%` escaped)** and the **18-block strictly self-consuming reader (`1.20%` join, `0.00%` escaped)** were BOTH beaten by **Astra's 6-block ring (`2.80%` join, `1.00%` escaped, `0.00100 / blk`)**, **Astra's 12-block two-dimer (`2.20%` join, `0.20%` escaped)**, and **Astra's 22-block direct `R_YZ` sheet (`5.60%` join, `1.60%` escaped, `0.00073 / blk`)**.

**Code:** `proposals/g3_allosteric_lattice/{geom.zig, model.zig, r30.zig, r30_auto.zig, sim.zig}`  
**Reproduce:**
```sh
zig build test
zig build -Doptimize=ReleaseFast
./zig-out/bin/olive run g3_allosteric_lattice r30_auto
```

---

## 1. STAR Common-Regime Thermodynamics & Independent Oracle (`T1–T5`)

- `STAR T1a` (`dock -> switch -> undock -> reset`): **`0`** net heat quanta (ledger residual `0`).
- `STAR T1b` (`excite -> switch -> de-excite -> reset`): **`0`** net heat quanta (ledger residual `0`).
- `STAR T3` (completely independent `referencePotentialBruteForce` + independent `referenceRecognitionContacts`, `10,000` random draws): **`0 / 10,000`** mismatches.
- `STAR T5a` (Astra mutually excited `A-A // B-B` passive bond): **`ΔU = -14`** (exact match).
- `STAR T5b` (Astra tie-breaking bare passive bond): **`ΔU = -26`** (exact match).
- Stale `partner_port` cleanup on bond removal/rejection and `A11` crystal gate indices (`27, 39`) fixed and verified under `zig build test`.

---

## 2. Reciprocal Uniform-Sampling Comparison (No Manual Primer Clearing, `1,000` trials)

| Structure | Support + Aux | Exact `P_11` | `Join@50` | `Y50 / Blk` | `SupAct@+50` | `AllOff@50` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **W20 extended** | `20 + 12 = 32` | `3.23%` | `26.70%` | `0.00834` | `12.57 / 20` | `0.4%` |
| **W20 no-crown** | `20 + 12 = 32` | `3.17%` | `29.60%` | `0.00925` | `12.35 / 20` | `0.0%` |
| **W20 gate-cut** | `20 + 12 = 32` | `0.028%` | `1.90%` | `0.00059` | `13.47 / 20` | `0.0%` |
| **Astra-A 2-dimer** | `8 + 4 = 12` | **`9.93%`** | **`42.30%`** | **`0.03525`** (`4.2×` W20) | `2.50 / 8` | `42.8%` |
| **Astra-B 6-ring** | `6 + 4 = 10` | **`36.41%`** | **`76.80%`** | **`0.07680`** (`9.2×` W20) | `3.59 / 6` | `27.3%` |
| **Astra-C `R_YZ`-sheet** | `14 + 8 = 22` | **`19.67%`** | **`69.90%`** | **`0.03177`** (`3.8×` W20) | `8.40 / 14` | `4.9%` |

---

## 3. Fully Unpinned Mobile Autonomous Benchmark (`500` trials, ALL blocks mobile)

*(200-sweep fixed conformational pre-eq -> release ALL blocks: 1 uniform hop + 1 quarter-turn + 1 flip per block per sweep + reversible excited join/unjoin + 4 intracube mixes/sw, ZERO manual clearing. Escaped product requires bond `(0,1)` intact at sweep 150 AND `min_dist(product, support) >= 5` voxels.)*

| Arm (ALL blocks unpinned) | `Join@50` | `Intact@150` | `Esc@150` | `EscY / Blk` | `AllOff@150` |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **W20 mobile (`20+12`)** | `0.80%` | `0.80%` | **`0.00%`** | `0.00000` | `88.2%` |
| **W20 cut mobile (`20+12`)** | `0.00%` | `0.00%` | `0.00%` | `0.00000` | `58.6%` |
| **Self-consuming `18`-blk (`0` aux)** | `1.20%` | `2.00%` | **`0.00%`** | `0.00000` | `86.6%` |
| **Astra-A mobile (`8+4`)** | `2.20%` | `2.20%` | **`0.20%`** | `0.00017` | `92.2%` |
| **Astra-B 6-ring (`6+4`)** | **`2.80%`** | **`3.00%`** | **`1.00%`** | **`0.00100`** | `95.8%` |
| **Astra-C `R_YZ`-sheet (`14+8`)** | **`5.60%`** | **`5.60%`** | **`1.60%`** | **`0.00073`** | `87.8%` |

---

## 4. Scientific Conclusion: Two Paired No-Go Results on Local Catalysis

Together, `R2.4` and `R3.0` establish a clean structural boundary for bottom-up ALife catalysis (`C13`):
1. **Static spatial snapshots (`R2.4`):** Any bounded local field sum around a reaction can be matched by disconnected `3–5`-block fragments or woven sheets.
2. **Binary ferromagnetic bond-conduction feeding a local 1-hop catalytic gate (`R3.0`):** Because a local gate reads only its immediate `1`-hop covalently bonded neighbors, docking an excited trigger *directly onto those 1-hop flanks* (`Astra-B`: 6-block `A-C-B-B-C-A` ring) decisively outperforms `W20` (`9.2×` per block fixed) and produces more first-product mobile escapes (`5/500` vs `0/500`; sheet `8/500` vs `0/500`). *(Correction per [`ASTRA_R30_AUTO_AUDIT.md`](ASTRA_R30_AUTO_AUDIT.md) §3B: dual transverse faces allow up to `8` directly illuminated support blocks from `2` reacting-tip excitations—still only `P_11 = 0.040%`, confirming the mechanism fails the affirmative `R3.0` burden without claiming an impossibility theorem.)*

**What survives into future Olive substrates:**
- Exact integer Creutz-demon thermodynamics with `M = 8` local vibrational modes (`1.46%` isolated-product reversal, `0` drift against independent brute-force oracles).
- Activation-discount isothermal release (`n_i (A - D_i)`).
- Pre-screen-first discipline (`r24.zig`, `r30.zig`, `r30_auto.zig`): falsifying broken catalytic architectures in hours rather than months.

**Pivot direction:** Any substrate seeking genuine `>= 6–10`-unit constructive structural leverage (`C13`) cannot rely on either static local snapshots OR 1-hop-fed binary Ising gates. The leverage must come from **physical 3D steric/mechanical structure itself** (e.g., an extended folded 3D binding cleft, mechanical clamping/strain-release cycle, or dynamic compartment confinement) — making empirical testing of **H (`Voxel-Fold` — 3D BFM folding & vesicles)** or a **mechanical/geometric cleft redesign** the natural next step.
