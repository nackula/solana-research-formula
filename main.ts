// The Daily Solana Research Formula — entry program (program/v1).
// Writes the research formula to /output/entry.txt for the judge.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `DAILY SOLANA RESEARCH LOOP — 07:00 WIB, every morning, same order, no exceptions.
1) PULL: SOL + top-20 SPL price/volume from CoinGecko API and Birdeye; on-chain launches, DEX volume and holder counts from Helius webhooks + Solscan; sentiment from X search + Telegram via LunarCrush; macro context: BTC dominance and funding rates from Coinglass.
2) FILTER: keep only launches with liquidity >$50k, holders >500, mint authority revoked and freeze authority revoked; drop any token with >20% of supply in the top 10 holders, or a dev wallet with a prior rug (Solscan history check).
3) SCORE 0-10: liquidity depth 0-3, 24h holder growth 0-2, dev-wallet cleanliness 0-2, social velocity vs 7-day baseline 0-2, on-chain volume trend 0-1. Act only at >=7; 5-6 goes to watchlist; below 5 is ignored.
4) NOISE RULE: a signal counts only when confirmed by TWO independent sources (e.g. Birdeye volume spike + Helius holder growth) AND beats its own 7-day median by 2x. Single-source spikes, influencer-only mentions, and tokens <24h old with no liquidity lock are noise — log, never alert.
5) ALERT: score >=7 posts once to Telegram #sol-alerts with token, score breakdown, Birdeye + Solscan links, and its kill-switch: the alert dies if liquidity falls below $50k or the score drops under 5. Score >=9 also pages Discord #urgent. Dedup: one alert per mint per 24h, keyed by mint address in a SQLite log; re-alert only if the score rises by >=2.
6) QUIET DAY: if nothing scores >=5, log "no trade" and stop — never lower thresholds to force action. VIOLENT DAY: if SOL moves >10% in 24h or 3+ alerts fire before noon, re-run every 4h, raise the act threshold to >=8, and require a third confirming source.
7) CLOSE 22:00 WIB: log each alert's +24h outcome to the same SQLite log; every Sunday review the 7-day hit rate and adjust thresholds only if it falls below 40%.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${out}`);
