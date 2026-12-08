// Launch-surge pyramid bot: enters minutes-old pump.fun curves on broad,
// accelerating buy flow, starts small and pyramids into strength, cuts losers
// with a stop loss and trailing stop, and rides curves that are close to
// completing. See strategy.ts for the full reasoning.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
