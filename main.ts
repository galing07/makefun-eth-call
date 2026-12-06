// Target, mechanism, invalidation: nothing else.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const call = "ETH closes tomorrow at $1,475. After the capitulation low, buyers reclaimed $1,430 and the short-liquidation shelf near $1,463 is the magnet; with BTC's relief rally lifting beta, shorts covering into that shelf should extend the squeeze. Invalidation: an hourly close below $1,405.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${call}\n`, 'utf8');
