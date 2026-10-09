/* Narration support for the client-facing demo videos.
 *
 * Two-pass, so the audio and the picture cannot drift apart:
 *
 *   Pass 1 (before recording) — synthesise every narration line and measure its duration.
 *   Pass 2 (during recording) — each `say()` cue records its timestamp and then holds the
 *                               screen for exactly the length of that line.
 *
 * Because the visual dwell is driven by the measured audio length, a line can never run past
 * the step it describes, and lines can never overlap each other.
 *
 * Voice: Microsoft Edge neural TTS via the `edge-tts` Python package (pip install edge-tts).
 * Synthesis sends the narration TEXT to Microsoft's TTS endpoint — keep narration to generic
 * product copy, never PHI, client names or credentials.
 */
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');

const VOICE = process.env.DEMO_VOICE || 'en-US-JennyNeural';
// Breathing room after each line before the demo moves on.
const TAIL_MS = 450;

/** Duration of a media file in milliseconds, via ffprobe. */
function durationMs(file) {
  const out = execFileSync('ffprobe', [
    '-v',
    'error',
    '-show_entries',
    'format=duration',
    '-of',
    'default=nw=1:nk=1',
    file,
  ])
    .toString()
    .trim();
  return Math.round(Number(out) * 1000);
}

/**
 * Synthesise ONE line, retrying the transient failures of the TTS service.
 *
 * edge-tts talks to Microsoft's public endpoint, which intermittently closes the stream early:
 * the command exits non-zero (or worse, exits 0) having written a ZERO-BYTE mp3. Both happened
 * on the passwords shoot — the sixth of twelve lines died while the same text synthesised fine
 * moments later. Synthesis is pass 1, so a failure here costs the whole run before the browser
 * has even opened.
 *
 * Retrying rather than failing: the input is identical each time, so a success on attempt two
 * is the same clip attempt one should have produced. An empty file counts as a failure.
 */
function synthesizeLine(text, file, attempts = 3) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      fs.rmSync(file, { force: true });
      execFileSync(
        'python',
        ['-m', 'edge_tts', '--voice', VOICE, '--text', text, '--write-media', file],
        { stdio: 'ignore' }
      );
      if (fs.existsSync(file) && fs.statSync(file).size > 0) return;
      throw new Error('empty clip');
    } catch (err) {
      if (attempt === attempts) {
        throw new Error(`edge-tts failed ${attempts}x for "${text.slice(0, 60)}…": ${err.message}`);
      }
      console.log(`… narration: retrying a line (attempt ${attempt + 1}/${attempts})`);
    }
  }
}

/**
 * Synthesise every narration line up front.
 * @param {Record<string,string>} lines  key -> spoken text
 * @param {string} dir                   scratch directory for the .mp3 clips
 * @returns {Record<string,{file: string, ms: number}>}
 */
function synthesizeAll(lines, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const out = {};
  for (const [key, text] of Object.entries(lines)) {
    const file = path.join(dir, `${key}.mp3`);
    synthesizeLine(text, file);
    out[key] = { file, ms: durationMs(file) };
  }
  const total = Object.values(out).reduce((n, c) => n + c.ms, 0);
  console.log(
    `… narration: ${Object.keys(out).length} lines, ${(total / 1000).toFixed(1)}s of speech (${VOICE})`
  );
  return out;
}

/**
 * Mux the narration clips onto the silent video at their recorded offsets.
 * @param {string} videoIn
 * @param {Array<{atMs: number, file: string}>} cues
 * @param {string} videoOut
 */
function muxNarration(videoIn, cues, videoOut) {
  if (!cues.length) throw new Error('no narration cues recorded');

  const videoMs = durationMs(videoIn);
  const inputs = cues.flatMap((c) => ['-i', c.file]);

  // Delay each clip to its cue offset, mix them, then pad so the audio track spans the
  // whole video (amix alone ends at the last clip, which some players dislike).
  const delays = cues.map((c, i) => `[${i + 1}:a]adelay=${c.atMs}|${c.atMs}[d${i}]`).join(';');
  const mixIn = cues.map((_, i) => `[d${i}]`).join('');
  const filter = `${delays};${mixIn}amix=inputs=${cues.length}:normalize=0:dropout_transition=0,apad[a]`;

  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      videoIn,
      ...inputs,
      '-filter_complex',
      filter,
      '-map',
      '0:v',
      '-map',
      '[a]',
      '-c:v',
      'copy',
      '-c:a',
      'aac',
      '-b:a',
      '160k',
      '-t',
      (videoMs / 1000).toFixed(3),
      videoOut,
    ],
    { stdio: 'ignore' }
  );
}

module.exports = { synthesizeAll, muxNarration, durationMs, VOICE, TAIL_MS };
