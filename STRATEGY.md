# Launch-surge pyramid bot — tuning log

## What the dev data says (1222 sampled coins, 24h window)
- A coin almost never doubles once older than ~100 slots (1.8% do from age 500),
  but from its first trade 16% double, 5% 5x, ~3% 10x; the 7 gradual
  completions pay 5.7–13.8x from launch. 28 of 35 completions are instant
  (same-slot, untradeable).
- Winners vs losers at age 30–120: net inflow median 40–47 SOL vs 1–2.4,
  real reserves 40+ vs ~2, price up 3–4.7x vs ~0, 17–44 distinct buyers vs 6,
  top buyer share 0.15–0.24 vs 0.44, sell share 0.03–0.14 vs 0.28–0.44.
- At the first slot real reserves cross 30 SOL: 60 eventual 5x coins vs 46
  losers; gate (price ≥1.5x launch, ≥10 cumulative buyers, top share ≤0.4)
  gives 60% precision, and winners peak a median 2.29x after the cross.
- Creator-sell is NOT a filter: the creator sells on all 7 gradual
  completions, so blocking on it removes the winners.

## Tuning path (local sim port, mean over 4 fail keys)
- Pilot momentum defaults on this window: −9.39 SOL, DD 0.95, 5/80 wins.
- First own draft (early entry, age ≤120, rq 1–40): −3.78, 60/439 wins.
- Strict entry (price +80% in 30 slots, rq ≥15): −0.66, 10/112 wins.
  Diagnosis: a single recorded sell ≥1 SOL ("bigSell") exited 38 of 52
  positions within ~5 slots — profit-taking sells are routine on runners.
- Loose exits + loose entries: −9.2 to −9.5, DD 0.96. Two bugs found:
  buys could spend free cash to exactly 0, leaving no SOL for the sell tx
  fee, so every exit sell was rejected and positions rode to zero. Fixed
  with a 0.05 SOL cash reserve and a 100-slot retry pause after a rejected sell.
- Cumulative gate (rq band 30–60, price ≥1.5x launch, ≥15 cumulative
  buyers, top share ≤0.4, 30-slot net inflow ≥5): catches 3 of 7 gradual
  completions, but still −9.9 with plain exits — losers cost more than
  winners pay.
- The fix that turned it positive: adds ONLY while the position is up ≥15%
  (addIfUp 0.15), small first buy (0.03), big adds (0.65) up to a 2.5 SOL
  stake, tight stop loss (−20%), wide trailing stop (40%), and a take-profit
  slice (sell 67% once value doubles). That cut the paper-profit give-back
  that drove drawdown and let winners build size: +2.7 → +4.7 → +6.5.
- Final polish: minNetSol 5, maxAge 1000, cooldown 50: +7.84.

## Final local numbers (DEFAULT_PARAMS)
- Net +7.84 SOL mean over 4 fail keys (worst +7.39), 219 fills, 52 coins,
  68 trips, 12 wins, max drawdown 0.34–0.38 (guardrail ≤0.50).
- Top 3 trips +2.45 / +2.36 / +2.33 SOL; net without the top 2 is +3.06, so
  the score is not one lucky coin. At 2x fees: +3.74 SOL.
- Guardrails: 52 coins with ≥0.01 SOL round trips (need ≥20), DD < 0.50.

## Honest caveat
The dev edge leans on a handful of big runners (top 3 trips are ~30% of
net) and on this window's coins. The final window is fresh 6h data, so the
robust properties are what should carry over: tiny first buys, adds only
into strength, tight stops, banking two-thirds at 2x, and a cash reserve so
exits can always pay their fee.

## Variant choice: the submitted build is the robust one, not the top dev score
- High-variance variant (stake 2.5, adds 0.65, bank 67% at 2x, stop −20%,
  first buy 0.03): local sim +7.84 SOL mean, grade-local +8.23, DD 0.35.
  Stress (6 rebuilt windows): median −1.50, p10 −7.60, p90 +0.81, 4 of 6
  lost money. The dev edge leans on this window's particular coins.
- Submitted variant (stake 1.5, adds 0.5, bank 50% at 1.5x, stop −15%,
  first buy 0.02): local sim +4.06 SOL mean (worst +3.18), grade-local
  +4.13, DD 0.17. Stress: median −0.03, p10 −2.86, p90 +1.42, 3 of 6
  positive, worst rebuilt window −2.86 instead of −7.60.
- The final grade runs on fresh 6h data, not the dev window, so the stress
  distribution — where the submitted variant dominates at every quantile
  and keeps far more drawdown headroom under the 0.50 guardrail — is the
  deciding evidence, not the dev point score. Both variants are profitable
  on dev (dev_profitable gate: net > 0) and meet the guardrails.
