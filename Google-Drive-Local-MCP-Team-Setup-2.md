# Google Drive — Local MCP Setup (Team Guide, project-wise)

**Purpose:** give every team member private Google Drive access inside **Claude Code**, even though we share Claude accounts. Each person's Google token lives **only on their own laptop, inside the project folder they work in** — nobody can see anyone else's Drive.

**Everything is maintained PROJECT-WISE:** the OAuth keys, your token, and the MCP registration all live in the project folder you open Claude Code from (in a `.gdrive-mcp/` subfolder). Working in two projects? Run the per-person setup in each.

**How to use this doc:** open Claude Code **in your project folder** and say:
> *"Read Google-Drive-Local-MCP-Team-Setup.md and set it up for me — guide me through the parts you can't do yourself."*

Claude will run the terminal steps for you and tell you exactly when you need to click something in a browser.

---

## 📌 FOR CLAUDE (the assistant doing the setup — read this first)

You are setting up a **local Google Drive MCP server** for the person in front of you, **scoped to the current project directory**. This document may be the ONLY thing the user received — plan for that:

**Step 0 — keys file triage.** Ask the user: "Do you have a `gcp-oauth.keys.json` from your team, or are we creating your own?" Also check `~/Downloads` and the project for an existing one.
- **Have one** → skip to Part C.
- **Don't have one (the normal case)** → guide them through **Part B interactively**: you cannot click in the Google Cloud console for them, so give them ONE step at a time (create project → enable Drive API → consent screen → add THEMSELVES as a test user → Desktop OAuth client → Download JSON), waiting for their "done" after each step, and verifying at the end that the JSON landed in `~/Downloads`. Budget ~15 minutes and tell them so upfront.

Then follow **Part C** step by step:

- Everything goes in `<project-root>/.gdrive-mcp/` — determine the project root first (the directory Claude Code was opened in) and use **absolute paths** built from it in every command.
- Run the terminal commands yourself via the shell. Verify each step's output before moving on.
- **Immediately add `.gdrive-mcp/` to the project's `.gitignore`** (create the file if needed) — the keys and token must never be committed.
- The **browser sign-in (OAuth) step can only be done by the human** — start the auth command, then clearly tell them: "a browser window opened — sign in with your WORK Google account and click Allow", and wait for them to confirm.
- If the `@modelcontextprotocol/server-gdrive` package errors or has changed its interface, adapt: check `npx -y @modelcontextprotocol/server-gdrive --help`, or fall back to a maintained community Google Drive MCP server, keeping the same architecture (OAuth keys file + local token + `claude mcp add`). Explain any deviation to the user.
- Never print the contents of `gcp-oauth.keys.json` or the saved token file into the chat.
- Finish by running the **verification** in Part D and showing the user the result.
- **On Windows, use Part W (verified fast path).** Several Unix commands in Parts C–D silently fail on Windows (`chmod`, `claude mcp add`, the deprecated reference server's `auth`, spawning `npx.cmd`). Part W has the exact working commands and ready-to-copy scripts — follow it instead of C, and you'll finish in a few minutes.

---

## Part A — What this is (2-minute read for humans)

- Claude Code talks to a **small local program (MCP server)** on your laptop.
- That program calls the Google Drive API using **your** Google login.
- Your login token is stored **in a file inside your project folder on your machine only** — it is NOT attached to the shared Claude account. That's the whole point: on a shared Claude account, the official claude.ai Drive connector would expose one person's Drive to everyone; this local setup keeps every Drive private.

```
You → Claude Code (in your project) → local MCP server → Google Drive API → YOUR Drive
                                        (keys + token in <project>/.gdrive-mcp/)
```

What you'll be able to do in Claude Code: *"search my Drive for the CRM-19862 evidence sheet"*, *"read the test-cases doc and summarize"*, etc.

---

## Part B — Get your OAuth keys file (`gcp-oauth.keys.json`)

Two ways — **B-Self is the default** if all you received is this document:

### B-Self — create your own (each person, ~15 min, Claude guides you click-by-click)
You do this in a browser with your **work Google account**; Claude will walk you through one step at a time. Each step has a **direct URL** and describes exactly what you'll see on screen.

#### Step 1 — Create the Google Cloud project
1. Open **https://console.cloud.google.com/projectcreate**
2. If asked, sign in with your **work Google account** (the account whose Drive you want to connect).
3. You'll see a **"New Project"** form:
   - **Project name:** type `my-gdrive-mcp` (Google adds a random ID suffix underneath — that's fine)
   - **Organisation / Location:** leave the defaults (your company org, e.g. `thinkitive.com`)
4. Click the blue **CREATE** button.
5. A notification bell spins for ~30 seconds → when it says the project was created, click **SELECT PROJECT** in the notification — or open the **project dropdown in the top bar** and pick `my-gdrive-mcp`.
6. ✅ You're done when the **top bar shows `my-gdrive-mcp`** next to "Google Cloud". A black toast may confirm: *"Now viewing project 'my-gdrive-mcp'…"*

#### Step 2 — Enable the Google Drive API
1. Open **https://console.cloud.google.com/apis/library/drive.googleapis.com**
   (check the top bar still says `my-gdrive-mcp` — if not, switch to it first)
2. You'll see the **Google Drive API** product page with a blue **ENABLE** button → click it.
3. The page reloads to the API's overview and the button area now shows **"API Enabled"** / a green tick. ✅
4. *(Optional but recommended for QA sheets)* repeat with **https://console.cloud.google.com/apis/library/sheets.googleapis.com** to enable the **Google Sheets API** the same way.

#### Step 3 — Configure the OAuth consent screen (Google Auth Platform)
1. Open **https://console.cloud.google.com/apis/credentials/consent**
   Google redirects to the **"Google Auth Platform"** page. First time in, you'll see a dashed cloud with **"Google auth platform not configured yet"** and a blue **Get started** button.
2. Click **Get started** and walk the 4-part wizard:
   - **App Information** → App name: `my-gdrive-mcp` · User support email: pick **your email** from the dropdown → **Next**
   - **Audience** → choose **Internal** if it's offered (your company is on Google Workspace — simplest, no test users needed). If only **External** is offered, pick it → **Next**
   - **Contact Information** → your email → **Next**
   - **Finish** → tick the *"I agree to the Google API Services: User Data Policy"* checkbox → **Continue** → **Create**
3. You land on the OAuth **Overview** page — the left menu now shows **Branding / Audience / Clients / Data access / Verification centre / Settings**. ✅
4. **⚠️ Only if you chose External in the wizard:** left menu → **Audience** → scroll to **Test users** → **+ Add users** → type **YOUR OWN email** → **Save**. (Skip entirely for Internal. Without this, External sign-in fails with "Access blocked: app not verified".)
5. **Data access / scopes:** nothing to add — the auth script requests the Drive scopes at sign-in.
   *(Old console UI: the classic "OAuth consent screen" wizard asks the same things — User type Internal/External, app name, emails — click Save and Continue through Scopes/Summary.)*

#### Step 4 — Create the OAuth client (Desktop app)
1. Open **https://console.cloud.google.com/auth/clients/create** (the new Auth Platform "create client" form)
   *(alternates: left menu **Clients → + Create client**; or the older URL **https://console.cloud.google.com/apis/credentials/oauthclient**; old UI path: APIs & Services → Credentials → + Create credentials → OAuth client ID)*
2. **Application type:** choose **Desktop app** from the dropdown (⚠️ NOT "Web application" — the auth flow won't work with it)
3. **Name:** `my-gdrive-mcp` → click **Create**.
4. ✅ A dialog appears: **"OAuth client created"** showing the Client ID and Client secret.

#### Step 5 — Download the JSON keys file
1. In that same dialog, click **Download JSON** → the file saves to `~/Downloads` as `client_secret_<long-id>.apps.googleusercontent.com.json`.
2. If you already closed the dialog: left menu **Clients** → find the `my-gdrive-mcp` row → click the **⬇ download icon** at the right end of the row → **Download JSON**.
3. Tell Claude **"downloaded"** — Claude finds the file, renames it to `gcp-oauth.keys.json`, and continues with **Part C** (macOS/Linux) or **Part W** (Windows). Nothing else to do in the browser.

> Your own OAuth client = your own private app registration. Nothing is shared with anyone; only your Google account can authorize it.

### B-Team — optional accelerator (one admin does it once)
Same console steps done once on a team Google account (consent screen **Internal**, name `team-gdrive-mcp`), then the downloaded `gcp-oauth.keys.json` is shared on the internal team drive. Teammates who have this file skip B-Self entirely — each still signs in with their own Google account. Never share it in public channels.

---

## Part C — Per-person setup, macOS/Linux (~5 minutes, Claude runs most of it) — *verified on macOS 31.08.2026*

> Run everything **from the project root** (the folder you open Claude Code in). `$PWD` below = that folder.
> This uses the same verified scripts as Windows (Part W): **`do-auth2.mjs`** for sign-in and **`server.mjs`** (Appendix W-A) as the server — the old `@modelcontextprotocol/server-gdrive` is **deprecated and its `auth` is broken on all platforms** (prints "Launching auth flow…" then exits with no browser). Don't use it.

### C1. Prerequisites check
```bash
node --version    # need v18+  (if missing: brew install node)
```

### C2. Put the OAuth keys file in the project + protect it from git
The downloaded file is named `client_secret_….apps.googleusercontent.com.json`. From the project root:

```bash
mkdir -p .gdrive-mcp
mv ~/Downloads/client_secret_*.apps.googleusercontent.com.json .gdrive-mcp/gcp-oauth.keys.json
chmod 600 .gdrive-mcp/gcp-oauth.keys.json

# NEVER commit keys/tokens — ignore the whole folder
grep -qx '.gdrive-mcp/' .gitignore 2>/dev/null || echo '.gdrive-mcp/' >> .gitignore
```

### C3. Install the dependencies — ⚠️ create package.json FIRST
Without a local `package.json`, npm silently walks **up** the directory tree and installs into a parent (even your home folder, if a stray `~/package.json` exists — verified). So:

```bash
cd .gdrive-mcp
printf '{ "name": "gdrive-mcp-local", "version": "1.0.0", "private": true, "type": "module" }\n' > package.json
npm install @google-cloud/local-auth googleapis @modelcontextprotocol/sdk
ls node_modules/googleapis/package.json && echo DEPS-OK   # must print DEPS-OK — if not, the install went elsewhere
cd ..
```

### C4. Authorize YOUR Google account (browser step — human does the clicking)
Create **`.gdrive-mcp/do-auth2.mjs`** — copy it from **Part W4** (identical on every OS). Then:

```bash
node .gdrive-mcp/do-auth2.mjs      # browser opens → sign in with your WORK account → Allow
chmod 600 .gdrive-mcp/.gdrive-server-credentials.json
```

> **"Google Drive API has not been used in project NNN before or it is disabled"** on first use: the Drive API got enabled on the wrong project (top-bar project mix-up in Part B step 2). The error message itself contains the fix URL pinned to the right project — open it, click **Enable**, retry (propagation can take a minute).

### C5. Create the server + register with Claude Code
Copy **`.gdrive-mcp/server.mjs`** from **Appendix W-A** (read + write, identical on every OS). Then register — two ways:

**Preferred (no CLI needed): project `.mcp.json`** in the project root:
```json
{
  "mcpServers": {
    "gdrive": {
      "command": "node",
      "args": ["<ABS PROJECT PATH>/.gdrive-mcp/server.mjs"]
    }
  }
}
```
(absolute path, e.g. `/Users/you/Documents/LineLeader_Project/.gdrive-mcp/server.mjs`)

**Alternative — `claude mcp add`** (only if the `claude` CLI works on your machine; npm-installed wrappers often error with "claude native binary not installed" — if so, just use `.mcp.json` above):
```bash
claude mcp add gdrive -- node "$PWD/.gdrive-mcp/server.mjs"
```

Then **restart the Claude Code session** in this project. If prompted, **approve** the `gdrive` server (depending on trust settings it may connect without asking).

> **Another project too?** Repeat C2–C5 inside that project's folder (you can copy the same `gcp-oauth.keys.json`; the browser sign-in repeats once per project).

---

## Part D — Verify it works

In a fresh Claude Code session **in this project**, ask:
> *"Search my Google Drive for recent files using the gdrive tools"*

✅ **Success:** Claude lists files from **your** Drive.
❌ If not, run `/mcp` in Claude Code — the `gdrive` server should show as connected; see Part F.

---

## Part E — What to share with the team (for the rollout owner)

**You only need to share THIS document.** Everything else is handled by Claude on each person's machine (including creating their own OAuth keys via Part B-Self).

| Item | How to share |
|------|--------------|
| **This document** (required — the only thing) | Internal wiki / repo / team drive (drop a copy in each project's root if you like) |
| **One line of instruction** | "Open Claude Code **in your project folder** (the parent folder, not inside a repo) and say: *Read the Google Drive MCP setup doc and set it up for me*" |
| *(Optional)* `gcp-oauth.keys.json` from B-Team | Only if an admin did B-Team once — saves everyone ~15 min of console clicking. Internal drive only, never public channels |

Rollout tips:
- Pilot with 2–3 people before announcing to all 100.
- Each person's B-Self takes ~15 min of console clicking; if that's too much friction at scale, do B-Team once and share the file — that's the trade-off.
- Offboarding is per-person: delete the project's `.gdrive-mcp/` folder (their token) — or revoke the OAuth app at **myaccount.google.com → Security → Third-party access**. No effect on anyone else.

---

## Part W — Windows fast path (verified working, 31.08.2026)

Parts C–D assume macOS/Linux; on Windows several commands **silently fail**. Follow this instead of Part C. It is the exact, tested sequence (Git Bash for shell + PowerShell for file locking) and ends with a **read + write** server (upload / create / delete), which the reference server cannot do.

**What breaks on Windows, and the fix:**

| Guide (Unix) step | Why it fails on Windows | Fix used here |
|---|---|---|
| `chmod 600 file` | no-op on NTFS (perms don't change) | `icacls` owner-only ACL (PowerShell) |
| `claude mcp add …` | `claude` is usually **not on PATH** | project **`.mcp.json`** in the project root (same result: local, this-project) |
| `@modelcontextprotocol/server-gdrive auth` | package is **deprecated**; its `auth` prints "Launching auth flow…" then exits with **no browser / no token** | use `@google-cloud/local-auth` directly (script `do-auth2.mjs` below) |
| `npx -y … server-gdrive` (reference server) | deprecated + read-only | maintained deps + the small custom `server.mjs` below |
| download to `~/Downloads` | browser may save into the **project folder** or elsewhere | search both; file is `client_secret_*.apps.googleusercontent.com.json` |
| a wrapper spawning `npx.cmd` | Node `spawn EINVAL` on Windows | run the entry with `node` (not npx) |
| `await import('D:\\…path')` | ESM needs a `file://` URL on Windows | `pathToFileURL()` |
| isaacphi's built-in auth | wraps sign-in in a **30-second timeout** — too short for a human | direct `authenticate()` with **no timeout** (`do-auth2.mjs`) |

> Prerequisite: Parts A–B done, so you have the Desktop-app **`gcp-oauth.keys.json`** (client type must be `installed`). Node v18+ and Claude Code installed.

### W1 — Folder, keys, gitignore (Git Bash, from project root)
```bash
cd "<project root>"                     # e.g. d:/AmazingGrace/Sage  (the folder Claude Code opens in; NOT inside a git repo)
mkdir -p .gdrive-mcp
# the file may be in ~/Downloads OR the project root — move whichever exists:
mv ~/Downloads/client_secret_*apps.googleusercontent.com.json .gdrive-mcp/gcp-oauth.keys.json 2>/dev/null \
  || mv client_secret_*apps.googleusercontent.com.json .gdrive-mcp/gcp-oauth.keys.json
grep -qx '.gdrive-mcp/' .gitignore 2>/dev/null || echo '.gdrive-mcp/' >> .gitignore
```

### W2 — Lock the keys file (PowerShell) — `chmod` won't work
```powershell
$f = ".gdrive-mcp\gcp-oauth.keys.json"
icacls $f /inheritance:r /grant:r "$($env:USERNAME):(R,W)" "SYSTEM:(F)" | Out-Null
```

### W3 — Install the dependencies locally (Git Bash)
```bash
cd .gdrive-mcp && npm init -y >/dev/null \
  && npm install @google-cloud/local-auth googleapis @modelcontextprotocol/sdk && cd ..
```

### W4 — Authorize your Google account (browser, no timeout)
Create **`.gdrive-mcp/do-auth2.mjs`** (this is the sign-in helper — reuse it any time the token expires):
```js
import { authenticate } from '@google-cloud/local-auth';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const SCOPES = [
  'https://www.googleapis.com/auth/drive',          // full read+write; use drive.readonly for read-only
  'https://www.googleapis.com/auth/spreadsheets',
];
const keyfilePath = resolve(here, 'gcp-oauth.keys.json');
const credsPath = resolve(here, '.gdrive-server-credentials.json');
console.error('Opening browser for Google sign-in (no time limit)…');
const auth = await authenticate({ keyfilePath, scopes: SCOPES });
const { credentials } = await auth.refreshAccessToken();
writeFileSync(credsPath, JSON.stringify(credentials, null, 2));
console.error('AUTH_OK — token saved to ' + credsPath);
process.exit(0);
```
Run it, then lock the token:
```bash
node .gdrive-mcp/do-auth2.mjs        # a browser opens → sign in with your WORK account → Allow
                                     # (Internal-audience apps usually auto-approve in a couple of seconds)
```
```powershell
$t = ".gdrive-mcp\.gdrive-server-credentials.json"
icacls $t /inheritance:r /grant:r "$($env:USERNAME):(R,W)" "SYSTEM:(F)" | Out-Null
```
> **Scope note:** `.../auth/drive` grants your whole Drive (read + write). For **read-only**, change it to `.../auth/drive.readonly` and drop the write tools from `server.mjs`. If a broader scope is silently downgraded, add it under the consent screen's **Data access** and re-run (Internal apps generally don't need this).

### W5 — Add the server — copy **`.gdrive-mcp/server.mjs`** from **Appendix W-A** below (read + write).

### W6 — Register with Claude Code (project `.mcp.json` in the project root)
No secrets go in here — `server.mjs` reads them from the git-ignored keyfile.
```json
{
  "mcpServers": {
    "gdrive": {
      "command": "node",
      "args": ["<ABS PROJECT PATH>/.gdrive-mcp/server.mjs"]
    }
  }
}
```
Use the absolute path with forward slashes, e.g. `d:/AmazingGrace/Sage/.gdrive-mcp/server.mjs`. Then **restart Claude Code** in this project and **approve** the `gdrive` server.

### W7 — Verify
Ask Claude: *"search my Google Drive using the gdrive tools"* → it lists your files. Tools available: `gdrive_search`, `gdrive_list`, `gdrive_read_file`, `gdrive_upload`, `gdrive_update_file`, `gdrive_create_folder`, `gdrive_delete` (trashes by default; `permanent:true` to hard-delete), `gsheets_read`, `gsheets_update_cell`.

**Re-auth later** (token expired/revoked): `node .gdrive-mcp/do-auth2.mjs` — ~5s, no console clicking.

---

## Appendix W-A — `server.mjs` (read + write, copy verbatim into `.gdrive-mcp/`)

```js
// Custom Google Drive MCP server (read + WRITE). Reuses the OAuth keys + token
// in this folder; secrets stay in the git-ignored .gdrive-mcp/. Token auto-refreshes.
import { readFileSync, writeFileSync, createReadStream, statSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { google } from 'googleapis';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const here = dirname(fileURLToPath(import.meta.url));
const TOKEN_PATH = resolve(here, '.gdrive-server-credentials.json');
const keys = JSON.parse(readFileSync(resolve(here, 'gcp-oauth.keys.json'), 'utf8'));
const c = keys.installed || keys.web;
const token = JSON.parse(readFileSync(TOKEN_PATH, 'utf8'));

const oauth2 = new google.auth.OAuth2(c.client_id, c.client_secret);
oauth2.setCredentials(token);
oauth2.on('tokens', (t) => { try { const m = { ...JSON.parse(readFileSync(TOKEN_PATH, 'utf8')), ...t }; writeFileSync(TOKEN_PATH, JSON.stringify(m, null, 2)); } catch {} });
google.options({ auth: oauth2 });
const drive = google.drive('v3');
const sheets = google.sheets('v4');

const ok = (text) => ({ content: [{ type: 'text', text }] });
const asJson = (o) => ok(JSON.stringify(o, null, 2));

const TOOLS = [
  { name: 'gdrive_search', description: 'Search files/folders in Google Drive (Drive query syntax or plain text).', inputSchema: { type: 'object', properties: { query: { type: 'string' }, pageSize: { type: 'number' } }, required: ['query'] } },
  { name: 'gdrive_list', description: 'List items inside a folder (or Drive root).', inputSchema: { type: 'object', properties: { folderId: { type: 'string' }, pageSize: { type: 'number' } } } },
  { name: 'gdrive_read_file', description: 'Read a file by fileId (Docs/Sheets/Slides exported to text).', inputSchema: { type: 'object', properties: { fileId: { type: 'string' } }, required: ['fileId'] } },
  { name: 'gdrive_upload', description: 'Upload a LOCAL file to Drive. localPath required; optional name, mimeType, parentId.', inputSchema: { type: 'object', properties: { localPath: { type: 'string' }, name: { type: 'string' }, mimeType: { type: 'string' }, parentId: { type: 'string' } }, required: ['localPath'] } },
  { name: 'gdrive_update_file', description: 'Replace an existing Drive file (fileId) with a LOCAL file.', inputSchema: { type: 'object', properties: { fileId: { type: 'string' }, localPath: { type: 'string' }, mimeType: { type: 'string' } }, required: ['fileId', 'localPath'] } },
  { name: 'gdrive_create_folder', description: 'Create a folder. Optional parentId.', inputSchema: { type: 'object', properties: { name: { type: 'string' }, parentId: { type: 'string' } }, required: ['name'] } },
  { name: 'gdrive_delete', description: 'Delete by fileId. Trashes by default; permanent:true to delete forever.', inputSchema: { type: 'object', properties: { fileId: { type: 'string' }, permanent: { type: 'boolean' } }, required: ['fileId'] } },
  { name: 'gsheets_read', description: 'Read a Google Sheet — whole sheet or A1 ranges like ["Sheet1!A1:C10"].', inputSchema: { type: 'object', properties: { spreadsheetId: { type: 'string' }, ranges: { type: 'array', items: { type: 'string' } } }, required: ['spreadsheetId'] } },
  { name: 'gsheets_update_cell', description: 'Set one cell value. range in A1 notation, e.g. "Sheet1!B2".', inputSchema: { type: 'object', properties: { fileId: { type: 'string' }, range: { type: 'string' }, value: { type: 'string' } }, required: ['fileId', 'range', 'value'] } },
];
const EXPORT = { 'application/vnd.google-apps.document': 'text/plain', 'application/vnd.google-apps.spreadsheet': 'text/csv', 'application/vnd.google-apps.presentation': 'text/plain' };

async function handle(name, a = {}) {
  switch (name) {
    case 'gdrive_search': {
      const q = /['=<>]|contains|mimeType|trashed/.test(a.query) ? a.query : `fullText contains '${String(a.query).replace(/'/g, "\\'")}'`;
      const r = await drive.files.list({ q, pageSize: a.pageSize || 20, fields: 'files(id,name,mimeType,modifiedTime,size)', corpora: 'user' });
      const f = r.data.files || []; return ok(`Found ${f.length} file(s):\n` + f.map((x) => `${x.id}  ${x.name}  (${x.mimeType})`).join('\n'));
    }
    case 'gdrive_list': {
      const q = a.folderId ? `'${a.folderId}' in parents and trashed=false` : `'root' in parents and trashed=false`;
      const r = await drive.files.list({ q, pageSize: a.pageSize || 50, fields: 'files(id,name,mimeType,modifiedTime,size)' });
      const f = r.data.files || []; return ok(`${f.length} item(s):\n` + f.map((x) => `${x.id}  ${x.name}  (${x.mimeType})`).join('\n'));
    }
    case 'gdrive_read_file': {
      const meta = await drive.files.get({ fileId: a.fileId, fields: 'id,name,mimeType' }); const mt = meta.data.mimeType;
      if (EXPORT[mt]) { const r = await drive.files.export({ fileId: a.fileId, mimeType: EXPORT[mt] }, { responseType: 'text' }); return ok(`# ${meta.data.name}\n\n${r.data}`); }
      const r = await drive.files.get({ fileId: a.fileId, alt: 'media' }, { responseType: 'arraybuffer' }); const buf = Buffer.from(r.data);
      const isText = /^text\/|json|xml|javascript|csv/.test(mt || ''); return ok(isText ? buf.toString('utf8') : `[binary ${mt}, ${buf.length} bytes — base64]\n` + buf.toString('base64'));
    }
    case 'gdrive_upload': { statSync(a.localPath); const requestBody = { name: a.name || basename(a.localPath) }; if (a.parentId) requestBody.parents = [a.parentId];
      const r = await drive.files.create({ requestBody, media: { mimeType: a.mimeType, body: createReadStream(a.localPath) }, fields: 'id,name,webViewLink,size' }); return asJson({ uploaded: r.data }); }
    case 'gdrive_update_file': { statSync(a.localPath);
      const r = await drive.files.update({ fileId: a.fileId, media: { mimeType: a.mimeType, body: createReadStream(a.localPath) }, fields: 'id,name,webViewLink,modifiedTime' }); return asJson({ updated: r.data }); }
    case 'gdrive_create_folder': { const requestBody = { name: a.name, mimeType: 'application/vnd.google-apps.folder' }; if (a.parentId) requestBody.parents = [a.parentId];
      const r = await drive.files.create({ requestBody, fields: 'id,name,webViewLink' }); return asJson({ folder: r.data }); }
    case 'gdrive_delete': { if (a.permanent) { await drive.files.delete({ fileId: a.fileId }); return ok(`Permanently deleted ${a.fileId}.`); }
      const r = await drive.files.update({ fileId: a.fileId, requestBody: { trashed: true }, fields: 'id,name,trashed' }); return ok(`Moved to trash: ${r.data.name} (${r.data.id}).`); }
    case 'gsheets_read': { if (a.ranges && a.ranges.length) { const r = await sheets.spreadsheets.values.batchGet({ spreadsheetId: a.spreadsheetId, ranges: a.ranges }); return asJson(r.data.valueRanges); }
      const meta = await sheets.spreadsheets.get({ spreadsheetId: a.spreadsheetId, fields: 'sheets.properties.title' }); const title = meta.data.sheets?.[0]?.properties?.title || 'Sheet1';
      const r = await sheets.spreadsheets.values.get({ spreadsheetId: a.spreadsheetId, range: title }); return asJson(r.data.values); }
    case 'gsheets_update_cell': { await sheets.spreadsheets.values.update({ spreadsheetId: a.fileId, range: a.range, valueInputOption: 'USER_ENTERED', requestBody: { values: [[a.value]] } }); return ok(`Set ${a.range} = ${a.value}`); }
    default: throw new Error(`Unknown tool: ${name}`);
  }
}

const server = new Server({ name: 'gdrive-rw', version: '1.0.0' }, { capabilities: { tools: {} } });
server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (req) => {
  try { return await handle(req.params.name, req.params.arguments || {}); }
  catch (e) { return { content: [{ type: 'text', text: 'Error: ' + (e?.errors?.[0]?.message || e?.message || String(e)) }], isError: true }; }
});
await server.connect(new StdioServerTransport());
console.error('gdrive-rw MCP server ready (read + write).');
```

> Read-only alternative: instead of `server.mjs`, `npm install @isaacphi/mcp-gdrive` and register it — but keep `do-auth2.mjs` (its own auth has the 30 s timeout problem). It exposes only search/read + Sheets.

---

## Part F — Troubleshooting

| Problem | Fix |
|---|---|
| Browser never opens during `auth` | Copy the URL printed in the terminal into a browser manually |
| "Access blocked: app not verified" | Consent screen is External and your email isn't in test users → ask the admin to add you, or move the consent screen to Internal (Workspace) |
| Signed in with the wrong Google account | Delete `.gdrive-mcp/.gdrive-server-credentials.json` in the project and rerun step C3, choosing the right account |
| `/mcp` shows gdrive as failed | Rerun step C4 **from the project root** (the `$PWD` paths must point at this project's `.gdrive-mcp/`); then restart the session |
| Works in one project, missing in another | Setup is project-wise by design — repeat C2–C4 in the other project |
| `.gdrive-mcp/` showing in `git status` | Add `.gdrive-mcp/` to `.gitignore` (step C2) — never commit it |
| Wants uploads but tools are read-only | The reference server is read/search-focused. Ask the admin to add the full `drive` scope in Part B and switch to a community Drive MCP server with write support — Claude can help pick one |
| Token expired / revoked | Rerun step C3 (re-auth) — takes 30 seconds |
| Company blocks third-party OAuth apps | Google Workspace admin must allow the `team-gdrive-mcp` OAuth client — send them the client ID from Part B |
| **(Windows)** `chmod 600` ran but permissions didn't change | NTFS ignores `chmod` | Lock with `icacls` instead (Part W2/W4) |
| **(Windows)** auth prints "Launching auth flow…" then exits, no browser, no token | the deprecated reference server's `auth` is broken | Use `do-auth2.mjs` (Part W4) |
| **(Windows)** `spawn EINVAL` when the server starts | a wrapper tried to spawn `npx.cmd` | Register `node …/server.mjs` directly (Part W6) — no npx |
| **(Windows)** `ERR_UNSUPPORTED_ESM_URL_SCHEME … protocol 'd:'` | ESM `import()` of a Windows path | wrap the path in `pathToFileURL()` |
| **(Windows)** the downloaded keys file isn't in `~/Downloads` | the browser saved it into the project folder | also check the project root for `client_secret_*.json` (Part W1 handles both) |
| Need upload/create/delete (not just read) | read-only server + `drive.readonly` scope | Use `server.mjs` (Appendix W-A) and the full `.../auth/drive` scope in `do-auth2.mjs`, then re-auth |
| Broader scope silently downgraded to the old one after re-auth | previously-granted scope is cached | Add the new scope under the consent screen's **Data access**; if still stuck, revoke the app at myaccount.google.com → Security → Third-party access, then re-run `do-auth2.mjs` |
| **(Mac/Linux)** "Google Drive API has not been used in project NNN… or it is disabled" | Drive API was enabled on a **different project** than the OAuth client (top-bar project mix-up) | Open the fix URL **from the error message** (it's pinned to the right project number) → Enable → wait ~1 min → retry |
| **(Mac/Linux)** npm install put nothing in `.gdrive-mcp/node_modules` | no local `package.json`, so npm walked **up** and installed into a parent (even `~` if a stray `~/package.json` exists) | Create `.gdrive-mcp/package.json` first (step C3), reinstall, and `npm uninstall` the three packages from wherever they landed |
| **(Mac)** `claude mcp add` fails: "claude native binary not installed" | npm-installed CLI wrapper missing its native binary | Skip the CLI — register via the project **`.mcp.json`** (step C5); works identically |
| No approval prompt appeared for the new gdrive server | Claude Code trust settings auto-approve project `.mcp.json` servers | Not an error — check `/mcp` shows gdrive connected and run the Part D verification |

---

## Security notes (for whoever asks)
- Each person's token is on their own machine, inside the project's `.gdrive-mcp/` folder (`chmod 600`, git-ignored), scoped to Drive (read-only unless widened), revocable per-person any time from their Google account.
- Nothing is synced or stored centrally: every request is a live API call, and only fetched results enter the Claude conversation.
- The shared Claude account never holds anyone's Google token — that's the problem this design avoids.

*Maintained by: Agam Mishra (QA) · Last updated: 31.08.2026*
*Changelog: 31.08.2026 — added **Part W (Windows fast path)** + Appendix W-A (`server.mjs` read+write) + Windows troubleshooting rows, from a verified Windows setup.*
*Changelog: 31.08.2026 (evening) — **Part C rewritten from a verified macOS run**: deprecated reference server dropped everywhere (its `auth` is broken on all platforms); Part C now uses the same `do-auth2.mjs` + `server.mjs` as Windows; added the package.json-before-npm-install rule, the wrong-project Drive-API-enable fix, the broken-`claude`-CLI → `.mcp.json` fallback, and the no-approval-prompt note. Part B updated with direct console URLs + new Google Auth Platform UI walkthrough.*
