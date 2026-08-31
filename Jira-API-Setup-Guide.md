# Jira API Setup Guide (works for any client)

Set up Jira API access for any client's Atlassian site (e.g. `clientname.atlassian.net`) so you can fetch tickets from the terminal.

**Time needed:** ~5 minutes per client
**You need:** the Atlassian account (email) you use to log in to that client's Jira.

> **Scope:** this guide covers **Jira Cloud** (`*.atlassian.net`), which authenticates with *email + API token*.
> Self-hosted **Jira Server / Data Center** is different — it uses a Personal Access Token sent as
> `Authorization: Bearer <token>`, with no email. See [Jira Server / Data Center](#appendix--jira-server--data-center) below.

---

## How we connect to Jira

There are two ways to connect tools (like Claude) to Jira:

| Method | What it is | Do we use it? |
|---|---|---|
| **Atlassian Rovo MCP connector** (`https://mcp.atlassian.com/v1/mcp`) | OAuth-based connector added via claude.ai → Settings → Connectors | ❌ Not used — if your account has access to multiple Atlassian sites, it can bind to the wrong one, and the login flow is unreliable |
| **Jira REST API + personal API token** (this guide) | Direct HTTPS calls to `<client>.atlassian.net/rest/api/3/...` authenticated with your email + API token | ✅ **This is what we use** — simple, reliable, works from any terminal/script |

This guide sets up the **REST API method**. No MCP/Rovo connector is needed.

---

## Step 1 — Create your Jira API token

> One token works for **all** Atlassian sites your account can access — you don't need a separate token per client.

1. Open: **https://id.atlassian.com/manage-profile/security/api-tokens**
   (log in with the Atlassian account you use for the client's Jira)
2. Click **Create API token**.
3. Give it a label, e.g. `qa-cli`, and set an expiry (1 year is the maximum).
4. Click **Create**, then **Copy** the token immediately — it is shown only once.

> ⚠️ Treat the token like a password. Never paste it in chat, commits, or tickets. If it leaks, revoke it on the same page and create a new one.

> ℹ️ If a client gave you a **separate Atlassian account** (different email), create the token while logged in as **that** account, and use that email in Step 2.

---

## Step 2 — Save a credentials file per client

We use these three variable names because they are the de-facto convention across Jira CLIs, CI
integrations, and MCP servers — so most tools pick them up with no extra mapping:

| Variable | Meaning |
|---|---|
| `JIRA_URL` | The client's Jira base URL, e.g. `https://clientname.atlassian.net` |
| `JIRA_EMAIL` | The Atlassian account email you log in to **that** site with |
| `JIRA_API_TOKEN` | The token from Step 1 |

> If a particular tool expects different names, alias them in the same file
> (e.g. `export JIRA_BASE="$JIRA_URL"`) rather than renaming the originals.

### macOS / Linux / Git Bash

```bash
mkdir -p ~/.jira
```

Create one env file **per client** — e.g. `~/.jira/clientname.env` — in any editor, containing:

```bash
export JIRA_URL="https://clientname.atlassian.net"
export JIRA_EMAIL="your.email@company.com"
export JIRA_API_TOKEN="paste-your-api-token-here"
# Optional — handy default for scripts that query one project
export JIRA_PROJECT_KEY="ABC"
```

Then lock it down so only you can read it:

```bash
chmod 600 ~/.jira/clientname.env
```

### Windows (PowerShell)

`chmod` has no effect on NTFS, so restrict the file with `icacls` instead:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.jira" | Out-Null
# create $env:USERPROFILE\.jira\clientname.ps1 with the lines below, then:
icacls "$env:USERPROFILE\.jira\clientname.ps1" /inheritance:r /grant:r "$($env:USERNAME):(R,W)"
```

`clientname.ps1` contents:

```powershell
$env:JIRA_URL       = "https://clientname.atlassian.net"
$env:JIRA_EMAIL     = "your.email@company.com"
$env:JIRA_API_TOKEN = "paste-your-api-token-here"
```

For another client, repeat with a new file (e.g. `~/.jira/otherclient.env`) — same token if the same Atlassian account, different `JIRA_URL`.

---

## Step 3 — Test it works

Load the client's credentials, then call the API.

### bash / zsh

Define a small wrapper that passes credentials to curl on **stdin**. This keeps the token out of
`ps` output and your shell history — `curl -u "$USER:$TOKEN"` exposes it to every process on the box.

```bash
source ~/.jira/clientname.env

jira_curl() {
  printf 'user = "%s:%s"\n' "$JIRA_EMAIL" "$JIRA_API_TOKEN" |
    curl -s -K - -H "Accept: application/json" "$@"
}

jira_curl "$JIRA_URL/rest/api/3/myself" | head -c 300
```

### PowerShell

```powershell
. $env:USERPROFILE\.jira\clientname.ps1

$auth = [Convert]::ToBase64String(
  [Text.Encoding]::UTF8.GetBytes("$($env:JIRA_EMAIL):$($env:JIRA_API_TOKEN)"))
Invoke-RestMethod -Uri "$($env:JIRA_URL)/rest/api/3/myself" `
  -Headers @{ Authorization = "Basic $auth"; Accept = "application/json" }
```

✅ **Success:** you see JSON with your `displayName` / `accountId`.
❌ **401/403:** email or token is wrong for this site — recheck Step 2 (no spaces, full token, correct email for this client).

To work with a different client, just load that client's file instead.

---

## Quick reference — fetch a ticket

```bash
source ~/.jira/clientname.env
TICKET=ABC-123
jira_curl "$JIRA_URL/rest/api/3/issue/$TICKET?fields=summary,status" \
  | jq -r '"\(.key): \(.fields.summary) [\(.fields.status.name)]"'
```

`jq` is optional — drop the pipe to see the raw JSON.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `401 Unauthorized` | Wrong email/token for this site, or token expired → create a new token (Step 1) |
| `403 Forbidden` | Token is valid but your account lacks permission for that project/action |
| `404 Not Found` | Wrong ticket key or base URL — **or** the issue exists but your account can't see it (Jira returns 404, not 403, to hide it) |
| `429 Too Many Requests` | Rate limited — back off and retry using the `Retry-After` response header |
| Works for one client, 401 for another | That client uses a **different Atlassian account** — create a token under that account and use its email in that client's env file |
| `jq: command not found` | `brew install jq` (Mac) / `sudo apt install jq` (Linux) / `winget install jqlang.jq` (Windows) |
| `source: command not found` | You're in `cmd.exe`/PowerShell — use the PowerShell steps, or run the bash steps in Git Bash / WSL |
| Token pasted somewhere public | **Revoke it immediately** at the API tokens page and create a new one |

---

## Appendix — Jira Server / Data Center

Self-hosted Jira does **not** accept email + API token. Create a Personal Access Token from your
profile (**Profile → Personal Access Tokens**) and send it as a bearer token:

```bash
export JIRA_URL="https://jira.clientname.com"
export JIRA_PAT="paste-your-personal-access-token"

printf 'header = "Authorization: Bearer %s"\n' "$JIRA_PAT" |
  curl -s -K - -H "Accept: application/json" "$JIRA_URL/rest/api/2/myself"
```

Note the API path is `/rest/api/2/` on Server/DC — `/rest/api/3/` is Cloud-only.
