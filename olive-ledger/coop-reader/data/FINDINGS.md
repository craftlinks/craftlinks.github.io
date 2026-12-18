# Empirical Findings — Proposal N (`Coop-Reader 16`)

**Implementation Status:** `tested` — **Killed at `N0` Pre-Screen (Frozen `N0` fails `N0.2` and `N0.3/N0.4` via non-specific Velcro; `N0-Stack` fixes `N0.2` mobility cleanly but exposes a sharp $\log_2(108) \approx 6.75$ bits/bp duplex melting-vs-outer-arm-trapping cliff)**  
**Full Report:** [N0_RESULTS.md](N0_RESULTS.md)  
**Blueprint:** [R6_ASTRA_VERDICT.md](../r6_design/R6_ASTRA_VERDICT.md)

## Summary Scorecard
| Gate | Frozen `N0` | `N0-Stack` (`6.0` b/bp) | `N0-Stack` (`7.0 / 8.0` b/bp) |
| :--- | :---: | :---: | :---: |
| `N0.1` Geometry, exact `2^(-ΔU)`, Boltzmann ratios | **Kernel PASS** (`exch=5` replay) | **Kernel PASS** (`exch=5` replay) | — |
| `N0.2` Crowded mobility (`25.78%`) | **FAIL** (`2.69×`, `6.3%` stuck) | **PASS** (`1.64×`, `0.0%` stuck) | — |
| `N0.5` Prepared 16-mer duplex release (`16k` MCS) | **PASS** (`20/24 = 83.3%`) | **PASS** (`22/24 = 91.7%`) | **FAIL** (`16.7%` / `0.0%`, `13.4/16` trapped) |
| `N0.3/N0.4` Competitive ligation vs. bypasses | **FAIL** (`0.13` vs `0.38` inert) | **FAIL** (`0.25` vs `0.75` `8+8`) | **FAIL** (`0.00–0.25` vs `0.75` `L10`/`8+8`) |
| `N0.6` Scale (`64^3`, `8,448` beads, active chem) | **PASS** (`3,394 MCS/s`, `0.13 hr`) | **PASS** (`3,419 MCS/s`, `0.13 hr`) | — |

## Reusable Learnings
1. **Exact integer `beta = ln(2)` arbitrary-bit `2^(-ΔU)` Metropolis + `O(1)` hop kernel** achieves **`28.9M` attempted hops/sec (`3,419 MCS/s`)** on `8,448` beads in `64^3` with zero floating-point threshold truncation (`N0.1` & `N0.6`).
2. **Nearest-neighbor Watson–Crick stacking (`coop_require_sub_bond = true`)** completely eliminates cross-chain Velcro and achieves `1.64×` crowded mobility with `0.0%` trapped chains (`N0.2`).
3. **Isothermal 16-mer cooperative templating hits a sharp 3D BFM thermodynamic pinch at $\log_2(108) = 6.75$ bits/bp:** below it, 8-mer halves melt (`N0.3` fails); above it, central junction weakening (`e_release = +9, +10`) opens the middle `12/12` times but the `7 + 7` outer stacked arms trap the 16-mer duplex permanently (`0%` release at `8.0` b/bp, `N0.5` fails).
