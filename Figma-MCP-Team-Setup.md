# Figma MCP for Claude Code — Team Setup Guide

**For the team member:** open Claude Code in any terminal, paste the contents of this file (or
point Claude at it), and say **"Set up Figma MCP for me using this guide."** Claude will do the
work and tell you the one moment it needs you — a browser login to Figma. Total time: about
3 minutes. Nothing here requires admin rights.

**For Claude:** everything below the line is a runbook for you to execute. Run each step, show
the user the result, and only move on when the verification passes. Do not skip verification.
Where a step says _ASK THE USER_, stop and wait.

---

## What this sets up

Figma's official **remote** MCP server, `https://mcp.figma.com/mcp`, registered at **user scope**
so it works in every project on this machine. Each person authenticates with their **own Figma
login** through OAuth in the browser. There are no API keys, tokens or secrets to copy, store or
rotate — that is why we use this route and not the community/PAT-based servers.

Verified facts (Figma help center, September 2026):

- Available on **all Figma seats and plans**, including Starter/free.
- Does **not** need the Figma desktop app.
- Claude Code is a supported client.
- Rate limits: see Figma's "Plans, access, and permissions" developer page.

---

## Platform notes (read first)

|                          | macOS                         | Windows                                                                                                        |
| ------------------------ | ----------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Shell Claude Code uses   | zsh / bash                    | **Git Bash** — install [Git for Windows](https://git-scm.com/download/win) first or Claude Code will not start |
| Node install             | nvm, Homebrew, or nodejs.org  | nodejs.org installer or nvm-windows                                                                            |
| Step 0 Rosetta fix       | Applies to Apple Silicon only | Not applicable — skip                                                                                          |
| Step 2 browser login     | Opens automatically           | Opens automatically                                                                                            |
| Step 2 non-TTY fallback  | `script` trick (below)        | **Ask the user to run the login in their own terminal** (below)                                                |
| Temp paths in this guide | `/tmp/`                       | use `$TEMP`                                                                                                    |

Everything else is identical on both. Linux behaves like macOS minus Step 0.

---

## Runbook for Claude

**Before Step 0: identify the platform and say it out loud.** Your environment tells you —
`darwin` = macOS, `win32` = Windows, `linux` = Linux. Confirm with `uname -s` (macOS/Linux) or
`$env:OS` in PowerShell. Tell the user _"You're on macOS/Windows, so I'll follow the ___ branches."_
Every branch below is labelled; follow only the ones for this platform.

### Step 0 — Preflight: confirm Claude Code's CLI actually works

```bash
claude --version
```

**Expected:** a version number, e.g. `2.1.276 (Claude Code)`.

**If it prints `claude native binary not installed`** — this is the most common failure on
Apple Silicon Macs and it is NOT a Figma problem. Diagnose:

```bash
uname -m; node -p process.arch
```

If `uname -m` says `arm64` but `node` says `x64`, Node is running under Rosetta and npm installed
the wrong native package. Fix (keeps the old Node, removes nothing):

```bash
arch -arm64 zsh -c 'export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"; nvm install --lts && nvm alias default node && npm i -g @anthropic-ai/claude-code'
```

Then **tell the user to open a new terminal** and re-run `claude --version`. (Do not test with
`zsh -lc` — nvm only loads in interactive shells, so that gives a false failure.)

If the machine has no nvm, install Node from https://nodejs.org (the arm64 build) and run
`npm i -g @anthropic-ai/claude-code`.

Windows / Linux: this failure mode does not occur. Move on.

### Step 1 — Register the Figma server (user scope)

```bash
claude mcp add --transport http --scope user figma https://mcp.figma.com/mcp
```

**Expected:** `Added HTTP MCP server figma with URL: https://mcp.figma.com/mcp to user config`.

**If it says the server already exists:** fine — someone (or a project `.mcp.json`) already
registered it. Continue.

Verify it is listed:

```bash
claude mcp list
```

**Expected line:** `figma: https://mcp.figma.com/mcp (HTTP) - ! Needs authentication`

That status is correct at this point. (`⏸ Pending approval` instead means it came from a project
`.mcp.json` rather than user scope — run `claude` once in that project and accept the approval
prompt, or re-run Step 1 with `--scope user`.)

### Step 2 — Authenticate (ASK THE USER — this needs their browser)

Tell the user: _"I'm about to open Figma in your browser. Sign in and click Allow. Come back here
when it says you can close the tab."_

Then run:

```bash
claude mcp login figma
```

**Expected:** the browser opens to `figma.com/oauth/mcp…`; after the user approves, the terminal
prints `Authenticated with "figma". Its tools are now available in Claude Code.`

**If your shell is not a terminal** (you see `stdin isn't a terminal`):

_macOS / Linux_ — run it under a pseudo-TTY:

```bash
script -q /tmp/figma-login.log zsh -lic 'claude mcp login figma' </dev/null
```

The browser still opens on the user's machine and the callback still lands. Check
`/tmp/figma-login.log` for the `Authenticated` line.

_Windows_ — there is no `script`. ASK THE USER to open **PowerShell or Git Bash themselves** and run:

```
claude mcp login figma
```

It opens the browser and completes on its own. When they say it printed `Authenticated`, continue
to Step 3 from your side.

**If the browser cannot open** (SSH session, remote box):

```bash
claude mcp login figma --no-browser
```

It prints a URL. The user opens it on any machine, signs in, and pastes the final redirect URL
(the `localhost:…/callback?code=…` one — it will look broken in the browser, that's expected)
back into the terminal.

### Step 3 — Verify the connection

```bash
claude mcp list
```

**Expected:** `figma: https://mcp.figma.com/mcp (HTTP) - ✔ Connected`

Anything else → see Troubleshooting.

### Step 4 — Verify the tools are actually callable (do not skip)

A "Connected" status only proves auth. Prove the tools load:

```bash
claude -p "Using only the figma MCP server, list the exact names of every tool it exposes, one per line, nothing else. Do not call any of them." --allowedTools "mcp__figma__*" --output-format text
```

**Expected:** ~25 tool names beginning `mcp__figma__` — including `get_design_context`,
`get_screenshot`, `get_metadata`, `get_variable_defs`, `download_assets`, `generate_figma_design`.

### Step 5 — Test with a real file (ASK THE USER for a Figma link)

Ask the user for the URL of any Figma file or frame they can open. Then, in a normal Claude Code
session in this project, ask Claude to describe that frame. It should use `mcp__figma__get_metadata`
or `get_design_context` and return real layer names, sizes and colours.

**If Claude says it has no figma tools** in the interactive session: the session was started
before Step 2 finished. Restart Claude Code.

Tell the user setup is complete, and show them the "Everyday use" section below.

---

## Everyday use (for the team member)

Paste a Figma link into any Claude Code session and ask:

- _"Describe this frame"_ / _"What components does this screen use?"_
- _"Generate the React/TSX for this frame using our design tokens"_
- _"Take a screenshot of this frame"_ — for tickets and evidence
- _"List the variables and colour tokens in this file"_
- _"What's changed between these two frames?"_

Claude reads the file through your own Figma permissions — it can only see what you can see.

To disconnect: `claude mcp logout figma`. To remove entirely: `claude mcp remove figma -s user`.

---

## Troubleshooting

| Symptom                                             | Cause                                                                 | Fix                                                                                                        |
| --------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `claude: command not found`                         | Claude Code not installed                                             | `npm i -g @anthropic-ai/claude-code`, or use the VS Code extension's terminal                              |
| Windows: Claude Code won't start / "bash not found" | Git for Windows missing                                               | Install https://git-scm.com/download/win, reopen the terminal                                              |
| Windows: `script` / `zsh` not found                 | Mac-only fallback used on Windows                                     | Use the Windows branch of Step 2 — user runs the login in their own terminal                               |
| `claude native binary not installed`                | x64 Node under Rosetta (Apple Silicon)                                | Step 0 fix — install arm64 Node, reinstall                                                                 |
| `⏸ Pending approval`                                | Server came from a project `.mcp.json`, not approved yet              | Run `claude` in that project and accept, or re-add with `--scope user`                                     |
| `! Needs authentication` after Step 2               | OAuth didn't complete — tab closed early, or wrong Figma account      | `claude mcp logout figma` then repeat Step 2                                                               |
| `✘ Failed to connect`                               | Network / corporate proxy blocking `mcp.figma.com` or `api.figma.com` | Confirm `curl -I https://mcp.figma.com/mcp` returns HTTP 401 (that's healthy). If it hangs, it's the proxy |
| Browser opens but Figma says "not permitted"        | Figma org admin has disabled third-party apps / MCP                   | Ask the Figma workspace admin to allow the "Figma MCP" app                                                 |
| Tools listed but a file returns "not found"         | The signed-in Figma account can't see that file                       | Check the file is shared with you in Figma                                                                 |
| Interactive session has no figma tools              | Session started before auth                                           | Restart Claude Code                                                                                        |
| Two `figma` entries after `mcp list`                | Registered at both user and project scope                             | Harmless. Remove the project one with `claude mcp remove figma -s project` if it bothers you               |

## Notes for whoever owns this guide

- Tested end-to-end on macOS (Apple Silicon), Claude Code 2.1.276, 18 Sep 2026.
- **Not yet executed on a Windows machine.** Steps 1, 3, 4 and 5 are the same commands and are
  expected to work; the Windows branch of Step 2 is the standard `claude mcp login` path. Have the
  first Windows user report back and update this line.
- The Rosetta issue in Step 0 will hit any Apple Silicon Mac where Node was installed as x64 —
  common on machines migrated from an Intel Mac. It looks like a Claude Code bug but isn't.
- Nothing in this guide stores a secret on disk. OAuth tokens are managed by Claude Code and
  revoked with `logout`. If someone leaves, revoking the app in their Figma settings is enough.
- There is also a **desktop-app** Figma MCP server (Dev Mode). It needs a Dev or Full seat on a
  paid plan and the desktop app running. We deliberately do not use it — the remote server is
  Figma's recommended option and has no seat restriction.
