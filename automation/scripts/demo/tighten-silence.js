/* Cut dead air out of a finished demo cut.
 *
 * A storyboard narrates the moments that matter, but the picture also has to WAIT: page loads,
 * search round-trips, drawer remounts, tab switches. Those waits play with nobody speaking, and
 * on a long feature they stack up — the sub-organizations cut opened on 21 seconds of silent
 * navigation before its first line.
 *
 * This collapses every silent stretch longer than --gap down to --keep seconds, cutting the
 * FRONT of the stretch and keeping its tail, so the frame that survives is the settled screen
 * the next line is about. A leading silence keeps its tail for the same reason; a trailing one
 * keeps its head, so the closing line still gets a beat to land on.
 *
 * Natural inter-line beats (demo-lib's BEAT ~1.5s) sit below the default --gap and are left
 * alone — this removes waiting, not rhythm.
 *
 * Usage:
 *   node scripts/demo/tighten-silence.js 21-sub-organizations           # recut in place
 *   node scripts/demo/tighten-silence.js 21-sub-organizations --dry     # print the plan only
 *   node scripts/demo/tighten-silence.js <name> --gap 1.8 --keep 1.2 --noise -45
 *
 * The original is kept alongside as <name>.orig.mp4 until you delete it.
 */
const path = require('path');
const fs = require('fs');
const { execFileSync, spawnSync } = require('child_process');

const argv = process.argv.slice(2);
const name = argv.find((a) => !a.startsWith('-'));
if (!name) {
  console.error('usage: node tighten-silence.js <basename> [--gap 1.8] [--keep 1.2] [--dry]');
  process.exit(1);
}
const flag = (key, fallback) => {
  const i = argv.indexOf(`--${key}`);
  return i === -1 ? fallback : Number(argv[i + 1]);
};
const GAP = flag('gap', 1.8); // silence longer than this is trimmed
const KEEP = flag('keep', 1.2); // what is left of it
const NOISE = flag('noise', -45); // dB floor that counts as silence
const DRY = argv.includes('--dry');

const OUT_DIR = path.resolve(__dirname, '../../../outputs/demo-videos');
const src = path.join(OUT_DIR, `${name}.mp4`);
if (!fs.existsSync(src)) {
  console.error(`no such cut: ${src}`);
  process.exit(1);
}
const backup = path.join(OUT_DIR, `${name}.orig.mp4`);
const tmp = path.join(OUT_DIR, `${name}.tight.mp4`);

const run = (bin, args) =>
  execFileSync(bin, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 26 });

const duration = Number(
  run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', src]).trim()
);

// ---- 1. where is nobody speaking?
// silencedetect reports on STDERR, so this cannot go through execFileSync's stdout.
const probe = spawnSync(
  'ffmpeg',
  ['-hide_banner', '-nostats', '-i', src, '-af', `silencedetect=noise=${NOISE}dB:d=0.4`, '-f', 'null', '-'],
  { encoding: 'utf8', maxBuffer: 1 << 26 }
);
const log = `${probe.stdout ?? ''}${probe.stderr ?? ''}`;
const silences = [];
let open = null;
for (const line of log.split('\n')) {
  const s = line.match(/silence_start:\s*(-?[\d.]+)/);
  if (s) open = Math.max(0, Number(s[1]));
  const e = line.match(/silence_end:\s*([\d.]+)/);
  if (e && open !== null) {
    silences.push({ start: open, end: Number(e[1]) });
    open = null;
  }
}
if (open !== null) silences.push({ start: open, end: duration });

// ---- 2. what do we drop?
const drops = [];
for (const { start, end } of silences) {
  if (end - start <= GAP) continue; // a beat, not a wait
  const isTail = end >= duration - 0.25;
  // Keep the END of a gap (the settled screen the next line describes); for the final gap there
  // is no next line, so keep its head instead and let the closing line breathe.
  const drop = isTail ? { start: start + KEEP, end: duration } : { start, end: end - KEEP };
  if (drop.end - drop.start > 0.25) drops.push(drop);
}

// ---- 3. invert into the segments we keep
const keeps = [];
let cursor = 0;
for (const d of drops) {
  if (d.start - cursor > 0.05) keeps.push({ start: cursor, end: d.start });
  cursor = d.end;
}
if (duration - cursor > 0.05) keeps.push({ start: cursor, end: duration });

const removed = drops.reduce((sum, d) => sum + (d.end - d.start), 0);
const fmt = (t) => `${Math.floor(t / 60)}:${String((t % 60).toFixed(1)).padStart(4, '0')}`;
console.log(`=== ${name} — ${fmt(duration)} , ${silences.length} silent stretches ===`);
for (const d of drops) console.log(`  cut  ${fmt(d.start)} → ${fmt(d.end)}   (${(d.end - d.start).toFixed(1)}s)`);
console.log(`\n${drops.length} cuts, ${removed.toFixed(1)}s removed → ${fmt(duration - removed)}`);
if (DRY || !drops.length) process.exit(0);

// ---- 4. rebuild. trim/atrim + concat, re-encoded once with the house settings.
const parts = keeps
  .map((k, i) =>
    `[0:v]trim=start=${k.start.toFixed(3)}:end=${k.end.toFixed(3)},setpts=PTS-STARTPTS[v${i}];` +
    `[0:a]atrim=start=${k.start.toFixed(3)}:end=${k.end.toFixed(3)},asetpts=PTS-STARTPTS[a${i}]`
  )
  .join(';');
const chain = keeps.map((_, i) => `[v${i}][a${i}]`).join('');
const filter = `${parts};${chain}concat=n=${keeps.length}:v=1:a=1[v][a]`;

execFileSync('ffmpeg', ['-y', '-i', src, '-filter_complex', filter, '-map', '[v]', '-map', '[a]',
  '-fps_mode', 'cfr', '-r', '25', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23',
  '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', tmp],
  { stdio: 'inherit' });

fs.renameSync(src, backup);
fs.renameSync(tmp, src);
console.log(`\nrecut → ${src}\noriginal kept → ${backup}`);
