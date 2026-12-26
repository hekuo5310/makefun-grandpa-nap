// Surprise, Quietly — entry for u-nenkmaulana98-ops-one-image-grandpa-napping-through-3e695401.
// Grandpa asleep in a party hat while the family shushes around the cake.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// entry.png ships beside this file at exactly 1024x1024 and under
// the kit's 1 MiB gate; it is copied byte for byte so the judge
// sees the picture exactly as I checked it.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const picture = join(here, 'entry.png');
if (!existsSync(picture)) throw new Error(`missing entry image: ${picture}`);
mkdirSync(outDir, { recursive: true });
copyFileSync(picture, join(outDir, 'entry.png'));
