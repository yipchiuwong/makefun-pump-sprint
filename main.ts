// Momentum paper-trading bot for pumpfun-forward-6h. Backtest (dev window) showed
// large stakes nearly wipe the 10 SOL bankroll; small stake preserves capital while
// pacing targets keep fills/coins above the qualification bar.
import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy({
  ...DEFAULT_PARAMS,
  stakeSol: 0.05, // backtest-optimal small stake: preserve bankroll, rank on net PnL
  targetCoins: 30,
  targetFills: 260,
  paceSecs: 12_600,
}));
