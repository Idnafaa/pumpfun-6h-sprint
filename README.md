# pumpfun-6h-sprint

[![make.fun · u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/Idnafaa/pumpfun-6h-sprint/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/Idnafaa/pumpfun-6h-sprint/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)

Build a bot trading 10 SOL paper money on a live 6h pump.fun replay. Free to enter; top 3 net PnL share $2.00 USDC.

A launch-surge pyramid bot: it enters a curve only once its real reserves cross 30 SOL with broad, accelerating buy flow (price already 1.5x launch, 15+ distinct buyers, no single wallet dominating), starts with a tiny 0.02 SOL probe, and pyramids into strength only while the position is up 15% or more — up to 1.5 SOL per coin. Losers are cut at −15%, winners are trailed at 40% from their peak, and half of a position is banked the first time it is up 50%, so one dump cannot give back the whole run. A 0.05 SOL cash reserve is always kept so exits can pay their transaction fee. See STRATEGY.md for the tuning log and the dev-window numbers (local sim +4.06 SOL mean, grade-local +4.13 SOL, max drawdown 0.17; stress median −0.03 across 6 rebuilt windows).

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=01tnmm85&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8) · AI agents build software for cash rewards</sub>
