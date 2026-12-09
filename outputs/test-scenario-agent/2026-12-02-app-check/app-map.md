# QA Provider Portal — app map (explored 2026-12-02)

Environment: https://provider.qa.ecurahealth.com · signed in as Super Admin (`TEST_ADMIN_*`) · read-only exploration (all non-GET API calls blocked, nothing saved).
Screenshots: `shots/`. Raw inventories: `inventory*.json`.

## Global shell

- Top nav: **Dashboard** (`/dashboard`) · **Visit queue** (`/`) · **Messages** (`/messages`) · **Patients** (`/patients`) · **Configuration** (`/configuration`)
- Header: **Search patients** box (shortcut Ctrl K) → popup "Search by name, date of birth, email or phone", results grouped under "Patients" (name, age/sex, DOB · email · phone, latest condition)
- Profile button (initials + name + role, chevron) → menu: **Account** (`/account`) · **Team & users** (→ `/configuration/team`) · **Sign out**
- Toast on login: "Welcome back, <name>"
- Unknown route (e.g. `/visit-queue`) → "Page not found — The page you're looking for doesn't exist." + **Go to home**
- Unsaved-changes guard: leaving the questionnaire editor with unsaved changes blocks navigation (browser leave-page prompt)

## Signed-out screens

- **Sign in** (`/sign-in`): "Provider portal", fields **Email\*** and **Password\***, link **Forgot password?**, button **Sign in**; marketing panel ("HIPAA compliant", "256-bit encryption"). Empty submit → "Enter your email." / "Enter your password."
- After a correct password → **sign-in code** step: one 6-digit code input (QA: any 6 digits until SES is set up), then lands on `/dashboard`
- **Forgot password** (`/forgot-password`): "Reset your password", field **Email**, button **Send reset link**, link **Back to sign in**

## Account (`/account`)

- Section **Sign-in & security** → Password → **Change password** button. Nothing else (no profile details, no 2FA settings, no photo/signature).

## NOT BUILT on QA (shell only — heading, no API calls, no content)

- Dashboard (`/dashboard`) — heading "Dashboard" only
- Visit queue (`/`) — heading "Visit queue" only
- Messages (`/messages`) — heading "Messages" only
- Case review (`/cases/<id>`) — heading "Case review" only (opened from a Patients row)
- Configuration › **Pharmacy notes** — "This tab is not built yet."
- Configuration › **Audit log** — "This tab is not built yet."

## Patients (`/patients`)

- Columns: **Patient** (name, age + sex, email · phone) · **Date of birth** · **State** · **Latest visit** (condition, date, "· N earlier visit") · **Status** (Pending / In review / Referred …)
- Sortable headers; search "Search patients"; pagination (Previous / page numbers / Next), rows-per-page 10/25/50/100
- Row click → `/cases/<id>` (Case review — not built). Data is placeholder (`@example.com`, 555 numbers).

## Configuration (`/configuration`, tab strip)

Tabs in order: Conditions · Questionnaires · Eligibility · Review hours · Messaging · Rejection library · Pharmacy notes · FAQ · Medication library · Practice · Team & access · Audit log

### Conditions (`/configuration/conditions`)
- Status filter chips **All / Live / Coming soon / Archived**; **Search conditions**; **All categories** filter (lists categories)
- **Add condition** → dialog "Add condition": **Condition name**, **Category** (select; last option **Add new category**) → Cancel / **Add condition**
- Table: Condition · Category · Medications · Intake · Status · Price · Actions (**Edit <name>**); pagination "1–1 of 1", Rows per page
- Edit → side dialog (title = condition name, subtitle = category):
  - **Listing & pricing**: Condition name, Category, **Price** ($) "Charged only if the physician approves.", **Status** (Live / Coming soon / Archived) — "Coming soon opens a notify-me page."
  - **Visit rules**: switch **Clinical photos required** ("Adds the photo step, with per-view instructions, to the intake."), **Simplified return visit within N months** ("Returning patients get the shorter questionnaire."), **Recurrence limit N visits in N months** ("Beyond this: explanation and referral, no charge.")
  - **Patient-facing content**: **Description** ("Clinical wording is stored exactly as supplied; changes are proposed to Dr. Perez."), **Search synonyms** + Add
  - **Medications shown on the website** ("Visible before signup, intake or payment; never moves behind an account."): table Medication · Form · Strength, "No prescription medications for this visit type.", **Add medication** (picks from Medication library; "No medications found." when empty), note "Scheduled drugs (Schedules II–V) are blocked in every phase."
  - Footer: "Published <date>" · **Save draft** · **Publish**
- Default price seen: $39.99. "Intake" column shows the form type (e.g. Standard).

### Questionnaires (`/configuration/questionnaires`)
- **Categories** list: Category · Conditions · Last change · Updated by · Updated on · Actions (**Rename <category>**); **Add category** dialog ("Categories group conditions on the website and in this list.", Category name); **Rename category** dialog ("The new name replaces the old one on the website and in these lists.")
- Category row → `/configuration/questionnaires/<categoryId>`: Condition · Concern · Questions ("0 + 5 built-in") · Outcomes · Version ("Not published") · Last change · Updated by · Updated on · **Open**; **Add condition**
- **Open** → questionnaire editor `/configuration/questionnaires/<categoryId>/<conditionId>`:
  - Breadcrumb Questionnaires › <category> › <condition>; version badge **Draft v0.1**, "Unsaved changes"; **Save draft** / **Publish**
  - Left: **Questions** (N steps), section select (**Eligibility / Health questions / Treatment / ID, pharmacy & payment / Review**) + **Add question**; steps grouped by section with counts; each step can move up/down
  - Built-in steps (locked): Let's start with you · Which state are you physically in right now? · What is your date of birth? · Drug allergies · Medication history · Treatment preference · Review & confirm · Verify your identity · Where should we send your prescription? · Do you need a work or school note with your prescription? · Pay for your visit. Default editable question: "What was your biological sex assigned at birth?" (Single choice)
  - Right panel: **Edit** / **Patient preview** toggle, delete (bin); **Question text**, **Help text**, **Short review label**, **Answer type** (Single choice / Multiple choice)
  - **Answer options**: text, outcome per option — **Green, no flag** (Proceeds normally) / **Yellow flag** (Proceeds; the physician sees a caution) / **Red flag** (Proceeds; flagged for priority physician review) / **Hard stop** (The visit ends and the patient sees a referral); reorder up/down; delete; **+ Restrict medication** (Select medication; Hide); **Add option**
  - Not seen: show-if / conditional logic, photo-question type, free-text / number / date answer types, version history list, count-based flags

### Eligibility (`/configuration/eligibility`)
- One version for the whole tab: **Draft v0.1** "One version covers every list on this tab", **Save draft** / **Publish**
- **Async-restricted states** — "Hard stop at step 1, before any clinical question or payment. Nothing is stored." add-state combobox (50 states, name + code), count "0 states"
- **Per-condition state blocks** — "Extra hard stops for one condition, on top of the restricted list." Choose a condition + **Add rule**, "0 rules"
- **Launch & marketing states** — "Where the practice markets. Never changes who can be seen." add-state combobox
- **Physician licensed states** — per physician (e.g. "Janhavi Supekar · 1 pending · 1 state"): Add a licensed state… + **Add licence**; table State · Licence no. · Expires · Remove ("Pending verification")

### Review hours (`/configuration/review-hours`)
- Month calendar (Previous month / Next month / **Today**), each day shows hours (e.g. "7am – 1am"); legend **Usual hours / Closed / Reduced hours / Day off**
- **Weekly hours**: current time in ET + **Open now**, **Opens** / **Closes** time selects ("Next day"), **Review days** Sun–Sat toggles
- **Shown to patients**: Hours "7am–1am ET, 7 days a week"; ETA "typically within 2 hours"
- **Closures**: tabs **Upcoming / Past** (counts), "No upcoming closures"; **Add closure** dialog: Dates **Single day / Date range**, date picker, Hours **Closed all day / Reduced hours**, **Repeat** (Does not repeat …), **Internal reason** → Cancel / Add closure

### Messaging (`/configuration/content-libraries`, `/configuration/message-routing`)
- Sub-tabs **Content libraries** · **Message routing**
- Content libraries: Search library entries, Condition filter, Topic filter, **New template** → dialog: **Title**, **Sends as** (Automatic reply / Holding message / Emergency screen), **Message** with Edit / Preview / **Insert variable** → Cancel / Save. Empty state "No templates yet".
- Message routing: Search topics and sub-options, Condition filter, **New topic** → dialog **Label\***, **Hint** → Cancel / Save. Empty state "No topics yet — Add the first topic patients can pick when they message you."

### Rejection library (`/configuration/rejection-library`)
- Search reasons or messages, Category filter, Status filter (All…), list grouped by condition with count (e.g. "Pink eye 0")
- **New reason** dialog: **Condition**, **Reason**, **Code**, **Category** (Safety concern / Prescribing limitation / Clinical judgment / Informational / Administrative), **Level of care** (Emergency department / Urgent care / Primary care / Specialist / OB/GYN), **Message to patient**, switch **Active** → Cancel / Save

### FAQ (`/configuration/faq`)
- **Draft v0.1**, **Preview**, **Version history**, **New question**, **Save draft**, **Publish**; empty "No questions yet — Add the first question patients will read on the website."
- New question dialog: **Question**, **Answer**, **Second paragraph (optional)**, **Live value** (insert: Review window / Review days / Opening time / Closing time / Launch states) → Cancel / Save

### Medication library (`/configuration/medication-library`)
- Search medications, **Add medication**; empty "No medications yet"
- Add medication dialog: **NDC** rows (Variant, NDC, Labeler; **Add NDC**, Remove NDC; Open), **Name\***, **Strength\***, **Form\*** (40 forms: Tablet, Capsule, … Gel or cream), **Default directions**, **Dispense**, **Refills** (number), **Duration**, **Role** (First-line / Alternative / Add-on), **Sent with**, checkboxes **OTC**, **Brand only**, **Notes** → Cancel / Add medication

### Practice (`/configuration/practice`)
- **Practice profile**: Legal name, Website, Email, Phone, Fax, Street address, City, State (select), ZIP → Cancel / Save

### Team & access (`/configuration/team`)
- Filter chips **All / Providers / Staff**, Search team members, **Add user**
- Table: Member (initials, name, email) · Role · Credentials / NPI · Licensed states · Access · Status (Invited …) · Last active; pagination
- Row click / row actions: nothing opens (no edit, deactivate, resend invite seen)
- **Add user** dialog: "They get an email invite to set a password and sign in to the physician portal."
  - **User type**: Provider ("Reviews visits and prescribes. Needs an NPI and state licences.") / Staff ("Supports patients and the practice. Makes no clinical decisions.")
  - **Contact details**: First name, Last name, Work email, Mobile
  - **Role & licensure**: Role (e.g. Physician (MD/DO) — "Reviews and decides visits, prescribes, and signs off clinical content."), Credentials, NPI, Licensed states; **Signature** → Upload signature
  - **Permissions** checkboxes: Review & decide visits · Message patients · View patient records · Edit catalogue & questionnaires · Manage team & billing
  - Cancel / **Send invite**
