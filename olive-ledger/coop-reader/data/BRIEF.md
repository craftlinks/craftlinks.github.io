# Proposal N — Cooperative 16-Site Competitive Oligomer Ligation (`Coop-Reader 16`)

**Round:** 6  
**Blueprint Source:** [R6_ASTRA_VERDICT.md](../r6_design/R6_ASTRA_VERDICT.md) (§5–§10)  
**Status:** `mvp_wip` — Running `N0.1`–`N0.6` pre-screen

## Core Idea
Exact `B_108` 3D BFM polymers with four-letter complementary recognition (`polarity ∈ {reader, substrate}`, `letter ∈ {0,1,2,3}`), exact `beta = ln(2)` arbitrary-integer `2^(-ΔU)` Metropolis acceptance, reversible valency-1 non-covalent contacts across full `B_108` (`-2` at `d²=4`, `+4` stretched), nearest-neighbor cooperative stabilization along covalent reader edges (`-4`), strictly catalyst-agnostic symmetric inline $S_N2$ oligomer-terminus exchange (`A-F + B <-> A-B + F`), and local reversible product-contact weakening (`+8` per ligated central terminus contact).

## Frozen Pre-Screen Gates (`N0.1`–`N0.6`)
- `N0.1`: Exact `B_108` geometry (`P(2,2,1)`, `P(3,1,0)`, `L6` intact-jam witness), `10^6` oracle, exact canonical Boltzmann ratios, active `ON == OFF == REPEAT` replay hash (`>= 20` exchanges), continuous hot/cold ledgers.
- `N0.2`: Mobility length series `L ∈ {4..32}` + free, substrate-loaded, and product-loaded `L16` readers at exact `25.78%` crowding (`slowdown <= 2×`, `< 2%` never exceeding 2 voxels).
- `N0.5` *(Primary Kill Test)*: Prepared 16-mer duplex release (`>= 80%` persistent release within `16,384` MCS).
- `N0.3` & `N0.4`: Competitive 50/50 target/decoy oligomer ligation (`32^3`, `1,056` beads) vs. equal-material (`512` beads) bypass suite (`L3`, `L4`, `L8`, `8+8` split, `L10`, periodic `p=4`, shuffled, distal-KO, `no_coop`, `no_release`) + `C08` target-redirection test.
- `N0.6`: Full `64^3` `8,448`-bead (`25.78%`) common crowded throughput benchmark with live chemistry.
