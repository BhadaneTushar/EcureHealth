/* Objective verification of a finished demo cut.
 *
 * Director never ships a cut he has not looked at. Eyeballing proves nothing, so this does
 * three things the knowledge file calls for:
 *
 *   1. ffprobe   — codecs, resolution, duration, size.
 *   2. silencedetect — speech ONSETS, and a frame extracted at each one, so every narration
 *                      line can be checked against the screen it describes.
 *   3. paired frames — t and t+3s inside each spoken stretch, to prove the screen is animating
 *                      rather than frozen. (freezedetect over-reports badly on typing.)
 *
 * Usage: node scripts/demo/verify-cut.js 19-session-notes
 */
const path = require('path');
const fs = require('fs');
const { execFileSync, execSync } = require('child_process');

const name = process.argv[2];
if (!name) {
  console.error('usage: node verify-cut.js <basename>   e.g. 19-session-notes');
  process.exit(1);
}

const OUT_DIR = path.resolve(__dirname, '../../../outputs/demo-videos');
const mp4 = path.join(OUT_DIR, `${name}.mp4`);
const framesDir = path.join(OUT_DIR, `_frames-${name}`);

if (!fs.existsSync(mp4)) {
  console.error(`no such cut: ${mp4}`);
  process.exit(1);
}

const run = (bin, args) =>
  execFileSync(bin, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

// ---- 1. container / stream check
const probe = JSON.parse(
  run('ffprobe', ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', mp4])
);
const v = probe.streams.find((s) => s.codec_type === 'video');
const a = probe.streams.find((s) => s.codec_type === 'audio');
const duration = Number(probe.format.duration);
const sizeMb = (Number(probe.format.size) / 1024 / 1024).toFixed(1);

console.log('=== CONTAINER ===');
console.log(
  `video : ${v?.codec_name} ${v?.width}x${v?.height} @ ${eval(v?.r_frame_rate ?? '0')}fps`
);
console.log(
  `audio : ${a ? `${a.codec_name} ${a.sample_rate}Hz ${a.channels}ch` : 'NONE — narration missing!'}`
);
console.log(
  `length: ${Math.floor(duration / 60)}m ${Math.round(duration % 60)}s   size: ${sizeMb} MB`
);

const ok1080 = v?.width === 1920 && v?.height === 1080;
const okCodecs = v?.codec_name === 'h264' && a?.codec_name === 'aac';
console.log(
  `checks: 1920x1080=${ok1080 ? 'PASS' : 'FAIL'}  h264+aac=${okCodecs ? 'PASS' : 'FAIL'}`
);

// ---- 2. speech onsets via silencedetect
// ffmpeg writes silencedetect to STDERR and still exits 0, so execFileSync's stdout is empty.
// Merge the streams through a shell instead, or every cut looks like one unbroken line.
let sd = '';
try {
  sd = execSync(`ffmpeg -hide_banner -nostats -i "${mp4}" -af silencedetect=noise=-50dB:d=0.35 -f null - 2>&1`,
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
} catch (e) {
  sd = (e.stdout || '') + (e.stderr || '');
}
const ends = [...sd.matchAll(/silence_end:\s*([\d.]+)/g)].map((m) => Number(m[1]));
const onsets = [0, ...ends].filter((t, i, arr) => i === 0 || t - arr[i - 1] > 1.0);

console.log(`\n=== SPEECH ONSETS (${onsets.length}) ===`);
console.log(onsets.map((t) => t.toFixed(1)).join('  '));

// ---- 3. extract a frame at each onset, plus a paired frame 3s later
fs.rmSync(framesDir, { recursive: true, force: true });
fs.mkdirSync(framesDir, { recursive: true });

const grab = (t, label) => {
  const out = path.join(framesDir, `${label}.png`);
  try {
    run('ffmpeg', [
      '-hide_banner',
      '-loglevel',
      'error',
      '-ss',
      String(t),
      '-i',
      mp4,
      '-frames:v',
      '1',
      '-q:v',
      '3',
      '-y',
      out,
    ]);
    return out;
  } catch {
    return null;
  }
};

onsets.forEach((t, i) => {
  const idx = String(i).padStart(2, '0');
  grab(t + 0.6, `cue${idx}_t${t.toFixed(1)}`);
  if (t + 3.6 < duration) grab(t + 3.6, `cue${idx}_t${t.toFixed(1)}_plus3`);
});

const files = fs.readdirSync(framesDir);
console.log(`\n=== FRAMES ===\n${files.length} written to ${framesDir}`);

// Paired-frame difference: a byte-identical pair means a genuinely static screen.
const pairs = files.filter((f) => f.endsWith('_plus3.png'));
let identical = 0;
for (const p of pairs) {
  const base = path.join(framesDir, p.replace('_plus3.png', '.png'));
  const later = path.join(framesDir, p);
  if (!fs.existsSync(base)) continue;
  const A = fs.readFileSync(base);
  const B = fs.readFileSync(later);
  if (A.length === B.length && A.equals(B)) identical++;
}
console.log(`static pairs: ${identical}/${pairs.length} (high = too many frozen beats)`);
