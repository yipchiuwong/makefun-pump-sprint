// Momentum paper-trading bot for pumpfun-forward-6h, tuned for the 20-coin minimum bar:
// smaller stakes, tighter stop-loss, faster pacing so round trips spread across more coins.
import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy({
  ...DEFAULT_PARAMS,
  stakeSol: 1,
  initialSol: 0.05,
  addSol: 0.15,
  stopLoss: 0.15,
  trail: 0.25,
  maxHold: 1200,
  cooldown: 90,
  maxEntries: 3,
  targetCoins: 30,
  targetFills: 260,
  paceSecs: 12_600,
  maxExposureSol: 5,
  minBuyers: 4,
  minPriceUp: 0.04,
}));
