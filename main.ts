// Entry for the make.fun bounty "Bitcoin Closing Price on 7 December".
// One exact price call for the Dec 7 Binance BTC/USDT daily close, plus one
// sentence of reasoning grounded in the Dec 5 flush to $40,800.
// Dec 6 spot check: BTC trading near $44,000, so $44,200 sits just above spot.
const entry = `$44,200. Bitcoin reclaimed $43,000 after flushing to $40,800 on Dec 5, and buyers defending that level plus weekend short-covering carry the Dec 7 Binance BTC/USDT daily close to $44,200.`;

const outDir = Deno.env.get("MAKEFUN_OUTPUT_DIR") ?? "/output";
await Deno.mkdir(outDir, { recursive: true });
await Deno.writeTextFile(`${outDir}/entry.txt`, entry + "\n");
