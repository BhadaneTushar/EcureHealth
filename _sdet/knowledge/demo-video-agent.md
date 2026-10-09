# Director — Demo Video Agent Knowledge

> Training file for Director (Client Demo Video Producer).
> Edit this file to customize Director's behavior, add learnings, or correct past mistakes.
> Project-specific facts (modules, data, drift, delivered videos) belong in a project copy of this
> file — keep this template about HOW to film.

## Custom Rules

- **Happy path only.** No validation errors, rejected input, or alternate branches (Forgot
  Password, duplicate-name rejection). Error states read as defects to a client audience.
  Negative coverage stays in `automation/tests/e2e/`, never in a demo recorder.
- **No login footage except in the login video.** Every feature demo opens on its module.
  `recordDemo` pre-authenticates in a separate un-recorded context; video is captured per
  browser context, so the sign-in never reaches the file.
- **Narration text is sent to Microsoft's TTS service.** Generic product copy only — never
  PHI, real client names, credentials, ticket IDs, or internal tooling names.
- **Never edit `automation/pages/*.js` or `tests/e2e/*.spec.js` to make a demo work.**
  Override the drifted locators locally inside the recorder and report the drift to the user.
  Fixing the test suite is a separate, explicitly-requested job.
- **Never claim a step worked from a toast.** Verify with `apiGet()` and report the status code.
- **QA only.** Stage/UAT is client-facing; needs explicit confirmation.

## The Sync Method (do not reinvent)

Every line is synthesised with edge-tts and measured with ffprobe BEFORE the browser opens.
During recording each `say(key)` records its wall-clock offset; afterwards the clips are muxed
onto the silent video at those offsets (`adelay` + `amix`).

**`say()` is NON-BLOCKING by design.** It marks where the line starts and returns immediately,
so the actions that follow animate WHILE the line plays. Lines still never overlap: the next
`say()` first waits out whatever is left of the previous one.

`say(key, { hold: true })` keeps the current screen up until the line finishes. Use it ONLY
when the line describes something already on screen that the next step would dismiss — an open
view drawer, a confirm dialog, the closing shot.

**The mismatch to avoid.** If a line is longer than the action it covers, the next `say()`
waits on a frozen screen: the viewer hears narration over a still picture, then watches the
action happen in silence. Two rules follow:

- Keep lines SHORT and let each cover a LONG stretch of action.
- Never `hold` a line that introduces what happens next — it produces narration over a frozen
  screen followed by silent clicking.

**Verify objectively, do not eyeball it:**

- `ffmpeg -af silencedetect=noise=-45dB:d=0.5` → speech onsets; extract a frame at each and
  confirm the screen matches the line.
- `ffmpeg -vf freezedetect=n=-60dB:d=2` → frozen stretches. Sum them: **under ~40% of runtime
  is healthy** (the remainder is intentional `hold` beats). Above that, the cut is too static.
- Sampling frames only during holds proves nothing — a static screen looks "correct" at any
  offset. Pair frames (t and t+3s) inside an action line and confirm they DIFFER.
- `freezedetect` over-reports on typing-heavy cuts (a few characters changing in a 1920x1080
  frame fall under the threshold). Trust paired frames over the freeze percentage when the
  action is typing.

The recorded video timeline tracks wall-clock to within ~0.2s with no accumulating drift, so cue
offsets need no correction factor.

## Field Validation & Data Lineage (source of truth)

Before narrating any form, read the rule in the source — do not infer it from the rendered
field. Narration should tell the client **where a field's options come from** and **what
business rule governs it**, which is exactly what a click-through cannot show.

**Where to read (deployed branch from project-context.md, never the dirty local checkout):**

| What | Where (fill in for the project) |
|------|------|
| FE field rules, required set, conditional rules | [frontend form-schema file(s), e.g. Zod / Yup schemas] |
| Shared FE message copy | [validation-messages constants] |
| Where a dropdown sources its options | [query hooks / API service layer] |
| Server-side contract | [backend request DTOs / validation annotations] |

A query hook scoped by a parent record (`useBy<Parent>()` style) is the lineage signal — the list
is **scoped**, not global, and that scoping is a narratable sentence.

Where FE and BE disagree, **narrate the FE rule** (it is what the viewer sees) and report the
mismatch to the user as drift.

**Trap:** schemas often mark a field `.optional()` on the base object and make it required in a
refinement (`superRefine` / `when`). Grepping only for `.min(1` under-reports the required set —
read the whole block.

## Narration Guardrails for Rules

- State the rule **positively** — what the system guarantees, never what it rejects.
- **Never demonstrate** a rule by triggering it. Happy path only.
- At most one lineage-or-rule beat per screen. A walkthrough is not a schema reading.
- Skip mechanical rules (trim, max length, decimal places) unless the client asked for them.
- Never speak a field's internal `name`, a UUID, an endpoint path, or a schema/DTO filename.
- Before writing a "default value" beat, check whether the module feeds a form elsewhere in the
  product — the downstream use is usually where the narration value lives.

## Session & Environment Patterns

- `storageState()` does NOT capture sessionStorage. If the app keeps any session state there
  (active tenant/program, flow state), carry it over manually or the recorded context bounces to
  the login page — `preAuthenticate()` / `switchActor()` already do this.
- Page objects use relative `goto()`, so the recording context needs `baseURL` set.
- Make sure probes and the demo browser use the SAME tenant/program — a probe on the wrong tenant
  returns plausible but different data and sends the storyboard to records that do not exist.
- A redeploy mid-run kills lazy routes ("Failed to fetch dynamically imported module"). The in-app
  retry cannot fix it; only a full `page.goto` pulls fresh assets. Guard lazy route hops.

## UI Traps (all cost a failed run at least once)

- **MUI Select placeholder row.** The first `role=option` in some selects is a zero-width
  placeholder; clicking it can **dismiss the whole drawer** with no error. Never
  `getByRole('option').first()` — target by name, fall back to `.nth(1)`.
- **Autocompletes with many options** prepend an in-menu search row that is also `role=option`.
- **Autocomplete popups mount only after the async option query resolves.** Wait for the
  option, not the listbox; nudge with `ArrowDown` if the click alone did not open it.
- **Paged option lists** — type the target name to trigger the server-side search.
- **MUI v7 time pickers** render as contenteditable `spinbutton` sections. `fill()` and clicking
  the inert input both fail. Use `fillTimeField()`.
- **Never press Escape after a SINGLE-select autocomplete.** It closes its own popper; the Escape
  falls through to the Drawer and closes the whole form. Every later locator then times out and it
  looks like a bad locator. Diagnose by dumping the input list before and after the click.
- **Multiple `.MuiMenu-root` nodes can stay mounted**, the first being an invisible leftover. A
  dismiss helper that checks only `.first()` reports "closed" while the real menu is open; its
  backdrop swallows the next click. Check every node and dismiss until none is visible.
- **Sticky "Search..." rows in chip-select menus** intercept the click on the first real option —
  use `click({ force: true })`.
- **Gated fields** ("Select an organization first") — fill in dependency order.
- **Rich-text editors are not uniform** across a codebase — check which editor the deployed
  component uses. CKEditor 5 accepts `pressSequentially`; for a demo, typing reads better than
  `setData()`.
- **Drawers that remount when their detail query resolves** silently discard anything typed first.
  Wait for the record's own value to appear in the field before editing.
- **Tooltips on toolbar icon buttons stay in shot after a click.** Park the cursor afterwards.
- **A required field on another tab** whose error renders off-screen makes Save silently no-op.
  Check other tabs before probing locators.
- **Re-filling a search box with the same text fires no request** — just wait for the row.

## Learnings

- **Fill a form in the order the form presents it.** Read the section list / rendered rail and
  follow it; jumping between sections is obvious on camera.
- **Clients want optional fields filled too** — a demo should show everything the record can hold.
- **A `say()` immediately before a SAVE almost always needs `{ hold: true }`** — the save
  navigates away and the rest of the line plays over the wrong screen.
- **An opening `say()` that describes the CURRENT screen must hold.** A line naming the screen you
  are ON holds; a line introducing what happens NEXT does not.
- **Column headers are not a data-ready signal**, and neither is a row-count footer that can read
  "of 0 Rows" during loading. Require a non-zero count, skeletons detached, then networkidle.
  Summary tiles computed from the response paint after the rows — wait on the last tile.
- **Sort direction decides whether demo residue lands in the establishing shot.** Lists sorted
  newest-first that keep archived rows put every previous take's leftovers at the top. Check the
  sort (and the default status filter) before filming; warn the user about unremovable residue.
- **Read-only demos for destructive admin screens.** If a save rewrites shared config (e.g. a role
  permission matrix for every user holding the role), stage the edit and Cancel — never Save.
- **Always verify the finished cut by extracting frames.** A swallowed `.catch()` once reported a
  clean sign-out while the video ended parked on an unresolved confirm dialog.
- **A 200 is not persistence.** Some saves return success and navigate away while the data never
  appears. Probe any control that writes BEFORE committing narration to it, and read the result
  back through the API.

## Auth & Password Flows — filming lessons

- **`mode: "onChange"` password forms put a red error on camera if you type** — the field walks
  through invalid states. Use `fill()` for password fields; the characters are masked anyway.
- **Never film an auth flow on an account whose landing page shows PHI** (a caseload, patient
  lists). Use a throwaway invitee with no client data — it also keeps the demo off shared `.env`
  credentials and reads with a realistic name.
- **One-time codes exist only in the inbox.** Pass known codes as env; for codes issued on camera,
  park the storyboard on the code screen polling a stop-file and have the operator write the code
  in. Keep that wait SILENT — `tighten-silence.js` collapses it and the seam is invisible.
- **edge-tts fails transiently and can write a ZERO-BYTE clip.** `narrate.synthesizeLine()` retries
  3x and treats an empty file as a failure.
- **Frame extraction: `-ss` before `-i` is not accurate enough to verify a cut** — fast-seek snaps
  to a keyframe and can be seconds early. Decode once and select exact frames:
  `-vf "select='eq(n,<t*25>)+...'" -fps_mode passthrough`. A blank-white frame from `verify-cut.js`
  may be a seek artifact — re-extract accurately or check `signalstats` YMIN before believing it.
- **Line starts are recoverable from the audio.** Intra-line pauses are ~0.9-1.0s, gaps between
  lines >=1.4s; filtering `silencedetect` onsets on a >=1.4s preceding silence yields one timestamp
  per narration line.
- **"Log out" of one tenant/program may leave the user signed in to another** — use the action that
  ends the whole session when the video must finish on the login page.

## Long Cuts & Endings

- **Record anything past ~3 minutes of finished runtime in the BACKGROUND** (`run_in_background`)
  and read the log. A foreground tool timeout kills the storyboard after the browser work but
  before the mux — and `recordDemo` has already cleared the output path, so a previously delivered
  cut is destroyed, not left stale. Back up the existing mp4 first if in doubt.
- **Seeding collides.** Setup calls that create bookable data (appointments, slots) can hit their
  own earlier takes; wrap them in a retry loop rather than treating one 400 as failure.
- **Ending a cut on a navigation:** navigate, wait for the destination to be data-ready, THEN
  `say(..., { hold: true })`. Silence over a finished screen beats narration over a loading one.
