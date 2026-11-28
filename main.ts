// The World in One Day — a make.fun news-image-20261127 entry (Node 22, standard library only).
//
// The entry image is the entry.png beside this file: a one-page newspaper poster summing up the
// world news of Friday 27 November 2026. This program copies it, byte for byte, to
// $MAKEFUN_OUTPUT_DIR/entry.png (MAKEFUN_OUTPUT_DIR stands in for the grader's /output), so the
// two grading runs always write identical bytes and the judge sees exactly the shipped image.
//
// Run it outside the grader like:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outputDir, 'entry.png'));
