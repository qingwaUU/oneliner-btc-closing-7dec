// Entry for the make.fun bounty "Bitcoin Closing Price on 7 December".
// One exact price call for the Dec 7 Binance BTC/USDT daily close, plus one
// sentence of reasoning grounded in the Dec 5 flush to $40,800 and the
// reclaim of $46,000 by Dec 6.
// Dec 6 spot check (21:07 CST, CoinGecko + Coinbase agree near $46,700),
// so $47,000 sits just above spot: the next round level buyers are testing.
import { mkdir, writeFile } from "node:fs/promises";

const entry = `$47,000. Bitcoin reclaimed $46,000 after flushing to $40,800 on Dec 5, and buyers defending that level plus weekend short-covering carry the Dec 7 Binance BTC/USDT daily close to $47,000.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outDir, { recursive: true });
await writeFile(`${outDir}/entry.txt`, entry + "\n");
