# Mismatch scenarios — proposed rewrites (2026-12-03)

The 57 M1 scenarios where the QA app differs from the scenario. **REWRITE** rows will be updated to match the app once you approve. **KEEP** rows stay as they are, with the reason given.

## 09 Settings — 8 rewrite, 4 keep

### TS-SET-001 — REWRITE
_No self-service profile is built: profile menu › Account shows only Sign-in & security › Change password, and name, credentials and NPI are held on the Team & access list set by the Super Admin; no client decision requires physician self-editing._

**Test Scenario**

Old:
```
Verify that the physician can open their own profile from the header menu, edit name and credentials, and see the NPI read-only
```
New:
```
Verify that the physician can open their own Account page from the profile menu, that it offers only Sign-in & security › Change password, and that their name, credentials and NPI cannot be edited by the physician
```

**Pre-Conditions**

Old:
```
Physician account exists and is signed in
```
New:
```
Physician Janhavi Supekar has an account and is signed in
```

**Test Steps**

Old:
```
1. Open the header menu and select Profile & licensure
2. Read the name, credentials and NPI fields
3. Change the name and credentials and select Save changes
4. Try to edit the NPI
5. Refresh the page and read the values back
```
New:
```
1. Select the profile button (initials, name and role) in the header
2. Select "Account"
3. Read the sections and actions on the Account page
4. Look for any field to edit name, credentials or NPI
5. As Super Admin, open Configuration › Team & access and read Janhavi Supekar's Member and Credentials / NPI columns
```

**Test Data**

Old:
```
Physician: Dr. Nadia Okafor, MD → Dr. Nadia Okafor-Reyes, MD, FAAFP; NPI 1234567893
```
New:
```
Physician: Janhavi Supekar (existing QA physician)
```

**Expected Result**

Old:
```
1. Profile & licensure opens from the header menu
2. Name and credentials are editable; the NPI is shown read-only
3. Save changes stores the edits
4. The saved values are still shown after a refresh
```
New:
```
1. The profile menu opens with Account, Team & users and Sign out
2. The Account page (/account) opens
3. Only the section Sign-in & security with Password › "Change password" is shown
4. No editable name, credentials or NPI field is offered to the physician
5. The name, credentials and NPI are shown in the Team & access list
```

### TS-SET-003 — REWRITE
_The signature is uploaded by the Super Admin in Configuration › Team & access › Add user (Role & licensure › Signature › Upload signature), not on a physician profile; replacing it later is not possible because no edit-user screen exists (see TS-SET-008)._

**Test Scenario**

Old:
```
Verify that the uploaded signature image is the one placed in the Physician Signature Image field of work/school notes
```
New:
```
Verify that the signature image uploaded for a physician in Team & access › Add user is the one placed in the Physician Signature Image field of work/school notes
```

**Pre-Conditions**

Old:
```
Physician signed in; a visit with a work note request is ready to approve
```
New:
```
Signed in as Super Admin; a visit with a work note request is ready to approve
```

**Test Steps**

Old:
```
1. Open Profile & licensure and upload a signature image
2. Save the profile
3. Approve the visit with the work note
4. Download the issued note and read the signature area
5. Upload a different signature and issue another note
```
New:
```
1. Open Configuration › Team & access and select "Add user"
2. Select User type "Provider" and fill Contact details and Role & licensure
3. Under Signature select "Upload signature" and choose signature-a.png
4. Select "Send invite"
5. Sign in as the new physician and approve the visit with the work note
6. Download the issued note and read the signature area
```

**Test Data**

Old:
```
Signature images: signature-a.png, signature-b.png (synthetic)
```
New:
```
Provider: Dr. Elena Marsh, elena.marsh@example.com, (617) 555-0142, Physician (MD/DO), MD, NPI 1588667638, licensed state MA
Signature image: signature-a.png (synthetic)
```

**Expected Result**

Old:
```
1. The signature image uploads and is stored on the profile
2. The issued note shows the stored image in the Physician Signature Image field
3. A note issued after replacing the image shows the new image
```
New:
```
1. The Add user dialog opens
2. Provider is selected and the Role & licensure fields accept the values
3. signature-a.png is attached under Signature
4. The invite is sent and the physician is listed in Team & access
5. The visit is approved with the work note
6. The issued note shows signature-a.png in the Physician Signature Image field
```

### TS-SET-031 — REWRITE
_Signature upload exists only in the Add user dialog (Role & licensure › Signature › Upload signature), not on a physician profile; file rules stay TBD (OQ-w5-02)._

**Pre-Conditions**

Old:
```
Physician is editing Profile & licensure
```
New:
```
Signed in as Super Admin; Configuration › Team & access › Add user dialog open with User type "Provider"
```

**Test Steps**

Old:
```
1. Upload a PDF as the signature
2. Upload a very large image
3. Upload a zero-byte file
4. Read the result each time
```
New:
```
1. Under Signature select "Upload signature" and choose signature.pdf
2. Choose signature-25mb.png
3. Choose empty.png
4. Read the result each time
```

**Expected Result**

Old:
```
1. Each result is recorded against the agreed file rules (types and size TBD — OQ-w5-02)
2. A rejected file does not replace the stored signature
3. No note is issued with a broken signature image
```
New:
```
1. Each result is recorded against the agreed file rules (types and size TBD — OQ-w5-02)
2. A rejected file is not attached to the user under Signature
3. The invite cannot be sent with a broken signature image
```

### TS-SET-005 — REWRITE
_Configuration › Practice › Practice profile holds Legal name, Website, Email, Phone, Fax, Street address, City, State, ZIP with Cancel / Save; display name and logo are not in the design and review hours live on the Review hours tab, with no client decision requiring them here._

**Test Scenario**

Old:
```
Verify that an authorised user can open the practice profile and edit its details
```
New:
```
Verify that the Super Admin can open Configuration › Practice and edit and save the Practice profile details
```

**Pre-Conditions**

Old:
```
Super Admin signed in; practice profile exists
```
New:
```
Signed in as Super Admin; Practice profile saved with a phone number
```

**Test Steps**

Old:
```
1. Open the practice profile
2. Read the details shown
3. Change one detail and save
4. Refresh and read it back
```
New:
```
1. Open Configuration › Practice
2. Read the Practice profile fields
3. Change Phone and select "Save"
4. Refresh the page and read Phone
```

**Test Data**

Old:
```
Fields: practice legal name, display name, logo, address, phone, fax, support email, website, business/review hours (7am–1am ET)
Change: practice phone (860) 555-0110 → (860) 555-0175
```
New:
```
Fields: Legal name, Website, Email, Phone, Fax, Street address, City, State, ZIP
Change: Phone (860) 555-0110 → (860) 555-0175
```

**Expected Result**

Old:
```
1. The practice profile opens
2. The detail can be changed and saved
3. The saved value is shown after a refresh
```
New:
```
1. The Practice profile opens
2. Legal name, Website, Email, Phone, Fax, Street address, City, State (select) and ZIP are shown with Cancel and Save
3. The new phone is saved
4. Phone reads (860) 555-0175 after the refresh
```

### TS-SET-015 — REWRITE
_Configuration › Review hours › Weekly hours uses Opens / Closes selects (Closes marked "Next day") and Review days Sun–Sat toggles with time fixed to ET (no timezone setting, no Save button); no client decision requires a timezone setting._

**Test Scenario**

Old:
```
Verify that the user can set review hours (from, to, days, timezone), including hours that end after midnight, and the initial value is 7am to 1am ET
```
New:
```
Verify that the user can set review hours (Opens, Closes, Review days) in ET, including hours that end after midnight, and the initial value is 7am to 1am ET, 7 days a week
```

**Pre-Conditions**

Old:
```
Authorised user signed in; review hours never changed
```
New:
```
Signed in as Super Admin; review hours never changed
```

**Test Steps**

Old:
```
1. Open review hours and read the initial value
2. Set 7am to 1am (next day) ET on Monday–Friday and save
3. Refresh and read it back
```
New:
```
1. Open Configuration › Review hours and read Weekly hours and "Shown to patients"
2. Set Opens "7am" and Closes "1am" (Next day)
3. Turn Review days Sun and Sat off, leaving Mon–Fri on
4. Refresh the page and read Weekly hours and "Shown to patients" back
```

**Test Data**

Old:
```
Hours 07:00–01:00 (next day) ET, Mon–Fri
```
New:
```
Opens 7am, Closes 1am (Next day), ET; Review days Mon–Fri
```

**Expected Result**

Old:
```
1. The initial review hours read 7am to 1am ET
2. Hours ending after midnight are accepted and shown as next day
3. From, to, days and timezone persist after a refresh
```
New:
```
1. Weekly hours read 7am to 1am with all 7 Review days on, the current time is shown in ET, and "Shown to patients" reads "7am–1am ET, 7 days a week"
2. 1am is accepted as a Closes time and marked "Next day"
3. Sun and Sat show off and Mon–Fri on
4. Opens, Closes and Review days persist after the refresh and "Shown to patients" reflects Mon–Fri
```

### TS-SET-021 — REWRITE
_Licences are per physician in Configuration › Eligibility › Physician licensed states: "Add licence" takes only a state and the row shows Licence no. "—" and Expires "Pending verification" (filled by verification, not typed), with a bin to remove; this matches the per-physician licensed-states decision (unlicensed-state-hard-stop.md)._

**Test Scenario**

Old:
```
Verify that the Super Admin can add a licence with state, licence number, status and expiry date for any physician, and edit, renew or remove it
```
New:
```
Verify that the Super Admin can add a licensed state for a physician in Configuration › Eligibility › Physician licensed states, see it as pending verification, and remove it
```

**Pre-Conditions**

Old:
```
Super Admin signed in; Physician Dr. Nadia Okafor exists
```
New:
```
Signed in as Super Admin; physician Janhavi Supekar exists
```

**Test Steps**

Old:
```
1. Add a licence with state, number, status and expiry
2. Edit its expiry date
3. Remove it
4. Refresh after each step
```
New:
```
1. Open Configuration › Eligibility › Physician licensed states for Janhavi Supekar
2. Choose Michigan in "Add a licensed state…" and select "Add licence"
3. Read the new row's State, Licence no. and Expires
4. Select "Publish" and refresh the page
5. Select the bin on the Michigan row, select "Publish" and refresh the page
```

**Test Data**

Old:
```
Licence: Michigan, 4301098765, Active, expires 2028-06-30
```
New:
```
Physician: Janhavi Supekar; state Michigan (MI)
```

**Expected Result**

Old:
```
1. The licence is added with all four fields
2. The edit is saved
3. The removed licence no longer shows
```
New:
```
1. Janhavi Supekar's licensed states are listed with the pending and state counts
2. A Michigan row is added and the state count goes up by 1
3. The row shows State Michigan, Licence no. "—" and Expires "Pending verification"
4. The Michigan row is still shown after the refresh
5. The Michigan row is removed and stays removed after the refresh
```

### TS-SET-058 — REWRITE
_Add licence takes only a state (Licence no. and Expires are set by verification and show "—" / "Pending verification"), so the missing-number and missing/past-expiry entry cases cannot be entered; the scenario now checks the no-state case and that a pending licence is not treated as licensed._

**Test Scenario**

Old:
```
Verify how a licence with a missing state, number or expiry date, or a past expiry date, is handled on save
```
New:
```
Verify how Add licence handles no state chosen, and that a newly added licence stays pending verification and does not make the state count as licensed
```

**Pre-Conditions**

Old:
```
Physician adding a licence
```
New:
```
Signed in as Super Admin; Configuration › Eligibility › Physician licensed states open for Janhavi Supekar
```

**Test Steps**

Old:
```
1. Save with no state
2. Save with no number
3. Save with no expiry date
4. Save with an expiry date in the past
```
New:
```
1. Select "Add licence" with no state chosen
2. Choose Michigan in "Add a licensed state…" and select "Add licence"
3. Read the row's Licence no. and Expires
4. Read the physician's pending count
```

**Test Data**

Old:
```
Licence: Michigan, 4301098765, Active, 2024-01-31
```
New:
```
Physician: Janhavi Supekar; state Michigan (MI)
```

**Expected Result**

Old:
```
1. Each case is handled per the agreed rule (TBD — OQ-w5-26)
2. An incomplete licence does not make a state count as licensed
```
New:
```
1. No row is added without a state (exact handling per the agreed rule, TBD — OQ-w5-26)
2. A Michigan row is added
3. Licence no. shows "—" and Expires shows "Pending verification"
4. The pending count includes Michigan; a pending licence does not make Michigan count as licensed
```

### TS-SET-068 — REWRITE
_There is no role-permissions page; permissions are set per user in Configuration › Team & access › Add user › Permissions checkboxes, so the all-off / all-on check is done on two users._

**Test Scenario**

Old:
```
Verify that a role with every permission removed and a role with every permission granted both behave correctly
```
New:
```
Verify that a user invited with every Permission unchecked and a user invited with every Permission checked both behave correctly
```

**Pre-Conditions**

Old:
```
Super admin signed in with the role permissions page open
```
New:
```
Signed in as Super Admin; Configuration › Team & access open
```

**Test Steps**

Old:
```
1. Remove every permission from a test role and save
2. Sign in as a user with that role and note what is reachable
3. Grant every permission to the role and save
4. Sign in again and confirm what is reachable
```
New:
```
1. Select "Add user", choose User type "Staff", fill Contact details, uncheck every Permission and select "Send invite"
2. Accept the invite, sign in as that user and note what is reachable
3. Select "Add user", choose User type "Provider", fill Contact details and Role & licensure, check every Permission and select "Send invite"
4. Accept the invite, sign in as that user and note what is reachable
```

**Test Data**

Old:
```
A test role with all permissions off, then all on
```
New:
```
Permissions: Review & decide visits, Message patients, View patient records, Edit catalogue & questionnaires, Manage team & billing
All off: Staff Priya Raman, priya.raman@example.com, (312) 555-0127
All on: Provider Dr. Owen Hart, owen.hart@example.com, (617) 555-0188, Physician (MD/DO), MD, NPI 1497758544, licensed state MA
```

**Expected Result**

Old:
```
1. With no permissions the user can sign in but reaches nothing beyond a clear no-permission message, with no blank or broken screens
2. With every permission the user reaches everything the role allows
3. Neither state leaves the account unusable or over-privileged by accident
```
New:
```
1. The Staff user is invited with no Permissions
2. The user can sign in but reaches nothing beyond a clear no-permission message, with no blank or broken screens
3. The Provider is invited with all five Permissions
4. The user reaches everything the five Permissions allow, and neither user is left unusable or over-privileged by accident
```

## 10 Intake Form Builder — 0 rewrite, 3 keep

## 11 Condition Catalogue — 11 rewrite, 2 keep

### TS-CAT-025 — REWRITE
_The app's Intake column shows the form type ("Standard") and Medications shows "—" when none; no recorded client decision requires a CIF name/version there._

**Test Scenario**

Old:
```
Verify that the Conditions list shows each condition with its category, medications, intake version, status and price
```
New:
```
Verify that the Conditions list shows each condition with its category, medications, intake type, status and price
```

**Test Steps**

Old:
```
1. Open Conditions
2. Read each row
```
New:
```
1. Open Configuration › Conditions
2. Read the table headers
3. Read the Pink eye row
```

**Test Data**

Old:
```
UTI, Live, $39.99
```
New:
```
Pink eye · Infections & Allergies · no medications · Coming soon · $39.99
```

**Expected Result**

Old:
```
1. Each row shows category, medications, intake, status and price
2. The intake column shows the condition's own CIF and version, or "None" for a Draft or Coming soon condition; "Standard" is never shown
```
New:
```
1. The Conditions tab opens with the All / Live / Coming soon / Archived chips, "Search conditions" and the "All categories" filter
2. The headers are Condition · Category · Medications · Intake · Status · Price · Actions
3. The row shows Pink eye, Infections & Allergies, "—" for Medications, "Standard" for Intake, Coming soon, $39.99 and "Edit Pink eye"
```

### TS-CAT-028 — REWRITE
_The app's Status help text says "Coming soon opens a notify-me page."; no recorded client decision forbids the notify-me page, so the scenario follows the built behaviour._

**Test Scenario**

Old:
```
Verify that a Coming soon condition is not displayed anywhere on the website and cannot be started, including by direct link or request
```
New:
```
Verify that a Coming soon condition opens a notify-me page on the website and cannot be started by any route
```

**Pre-Conditions**

Old:
```
A condition is Coming soon
```
New:
```
Pink eye set to Status "Coming soon" and published (Configuration › Conditions › "Edit Pink eye" › "Listing & pricing")
```

**Test Steps**

Old:
```
1. As a visitor, look for the condition on the home page, in search, on its category page and in Browse all conditions
2. Open its page link directly
3. Try to start a visit by direct link or request
```
New:
```
1. Open Configuration › Conditions › "Edit Pink eye" › "Listing & pricing" and read the help text under "Status"
2. As a visitor, look for the condition on the home page, in search and on its category page
3. Open its page link directly
4. Try to start a visit by direct link or request
```

**Test Data**

Old:
```
Condition: Hair loss (Coming soon)
```
New:
```
Condition: Pink eye (Infections & Allergies, Coming soon)
```

**Expected Result**

Old:
```
1. The condition is in no tile, listing, search result or category page; there is no Coming soon label and no notify-me page
2. Its direct link shows "This condition is not available." with a link to Browse all conditions
3. No visit can be started by any route
```
New:
```
1. The help text reads "Coming soon opens a notify-me page."
2. Wherever Pink eye is listed, selecting it opens the notify-me page, not a visit start
3. The direct link opens the notify-me page
4. No visit can be started by any route
```

### TS-CAT-007 — REWRITE
_The app gives each condition its own questionnaire automatically under its category, with no link control, and the Conditions list shows the intake type rather than a CIF name/version._

**Test Scenario**

Old:
```
Verify that each condition is linked to one questionnaire and the Conditions list shows the linked intake and its version
```
New:
```
Verify that each condition has exactly one questionnaire of its own under its category and the Conditions list shows its intake type
```

**Pre-Conditions**

Old:
```
Published questionnaires exist
```
New:
```
Condition "Pink eye" exists in category Infections & Allergies
```

**Test Steps**

Old:
```
1. Link a condition to a questionnaire and save
2. Read the Conditions list
```
New:
```
1. Open Configuration › Questionnaires › Infections & Allergies and read the Pink eye row
2. Select "Open" on Pink eye
3. Open Configuration › Conditions › "Edit Pink eye" and look for a control to link a different questionnaire
4. Read the Intake column of the Pink eye row in Configuration › Conditions
```

**Test Data**

Old:
```
UTI → UTI CIF v3
```
New:
```
Pink eye (Infections & Allergies)
```

**Expected Result**

Old:
```
1. Only one questionnaire can be linked
2. The list shows the intake and version
```
New:
```
1. Pink eye is listed once, with its Questions, Outcomes and Version ("Not published" until its first publish)
2. The questionnaire editor opens with breadcrumb Questionnaires › Infections & Allergies › Pink eye and a version badge
3. There is no control to link another questionnaire; the condition keeps its own one
4. The Intake column shows "Standard"
```

### TS-CAT-008 — REWRITE
_The app has no remapping between CIF versions; the per-condition questionnaire is versioned by Publish, so the scenario tests that new visits get the latest published version._

**Test Scenario**

Old:
```
Verify that a patient who starts a condition's visit gets that condition's published questionnaire, and remapping changes it for new visits
```
New:
```
Verify that a patient who starts a condition's visit gets that condition's latest published questionnaire, and publishing a new version changes it for new visits
```

**Pre-Conditions**

Old:
```
UTI linked to CIF v3
```
New:
```
Pink eye is Live and its questionnaire (Configuration › Questionnaires › Infections & Allergies › "Open" Pink eye) is published with the health question "How long have your eye symptoms lasted?"
```

**Test Steps**

Old:
```
1. As a patient, start a UTI visit
2. Remap UTI to CIF v4 and publish
3. Start another UTI visit
```
New:
```
1. As a patient, start a Pink eye visit and read the health question
2. In Configuration › Questionnaires › Infections & Allergies › "Open" Pink eye, change the "Help text" of that question and select "Publish"
3. As another patient, start a Pink eye visit and read the same question
```

**Test Data**

Old:
```
CIF v3 → v4
```
New:
```
New help text "Count from the first day your eye felt gritty or sticky"; patients Maya Thornton and Hannah Kowalski (synthetic)
```

**Expected Result**

Old:
```
1. The first visit gets v3
2. The second visit gets v4
```
New:
```
1. The first visit shows the question without the new help text
2. Publish succeeds and the version badge moves to the next published version
3. The second visit shows the new help text
```

### TS-CAT-078 — REWRITE
_The app has no return questionnaire or mapping screen; the return flow is the per-condition "Simplified return visit within N months" setting ("Returning patients get the shorter questionnaire.")._

**Test Scenario**

Old:
```
Verify that the return questionnaire is one shared return engine with condition-specific variable blocks, not a separate form per condition
```
New:
```
Verify that the "Simplified return visit within N months" setting gives returning patients the shorter questionnaire with only their own condition's questions, and no separate return form exists per condition
```

**Pre-Conditions**

Old:
```
UTI and Yeast infection set for simplified return
```
New:
```
UTI and Yeast infection exist and are Live, each with "Simplified return visit within 6 months" set under "Visit rules" and published
```

**Test Steps**

Old:
```
1. Open the questionnaire mapping for UTI and for Yeast infection
2. Read the return questionnaire each one maps to
3. Start a return visit for each as a returning patient and compare the questions
```
New:
```
1. Open Configuration › Conditions › "Edit UTI" › "Visit rules" and read "Simplified return visit within N months"; repeat for Yeast infection
2. Look in Configuration › Questionnaires for a separate return questionnaire for UTI or Yeast infection
3. As Maya Thornton, start a UTI visit
4. As Hannah Kowalski, start a yeast infection visit
5. As Rosa Delgado, start a UTI visit
```

**Test Data**

Old:
```
Returning patients: Maya Thornton (UTI 3 months ago), Hannah Kowalski (yeast infection 4 months ago)
```
New:
```
Returning patients: Maya Thornton (UTI 3 months ago), Hannah Kowalski (yeast infection 4 months ago), Rosa Delgado (UTI 8 months ago); window 6 months
```

**Expected Result**

Old:
```
1. Both conditions map to the same return engine; no separate return form exists per condition
2. Each return visit shows the shared return questions plus its own condition block
3. The UTI block never appears on the yeast return visit, and the reverse
```
New:
```
1. Both show 6 months with the help text "Returning patients get the shorter questionnaire."
2. No separate return questionnaire exists per condition
3. Maya gets the shorter questionnaire with UTI questions only
4. Hannah gets the shorter questionnaire with yeast infection questions only; no UTI question appears
5. Rosa, outside the window, gets the full UTI questionnaire
```

### TS-CAT-047 — REWRITE
_The condition editor has Save draft / Publish with no Preview and shows the fixed help text "changes are proposed to Dr. Perez"; no recorded client decision forbids that text._

**Test Scenario**

Old:
```
Verify that the Super Admin publishes clinical wording edits through draft, preview and publish with no separate approval step
```
New:
```
Verify that the Super Admin edits a condition's clinical wording in "Description" and publishes it through Save draft and Publish with no separate approval step
```

**Pre-Conditions**

Old:
```
Signed in as Super Admin; a condition description edit is saved as a draft
```
New:
```
Signed in as Super Admin; Pink eye is Live
```

**Test Steps**

Old:
```
1. Edit clinical wording in the description and save the draft
2. Preview the condition page
3. Publish
4. Open the condition page on the website
5. As the Physician and as Staff, open the condition editor
```
New:
```
1. Open Configuration › Conditions › "Edit Pink eye" › "Patient-facing content" and read the help text under "Description"
2. Edit the clinical wording in "Description" and select "Save draft"
3. Open the Pink eye page on the website
4. Reopen "Edit Pink eye" and select "Publish"
5. Open the Pink eye page on the website again
6. As the Physician and as Staff, open Configuration › Conditions
```

**Test Data**

Old:
```
Edited clinical sentence
```
New:
```
New description: "Pink eye (conjunctivitis) causes redness, itching and discharge in one or both eyes."
```

**Expected Result**

Old:
```
1. The draft is not shown on the website and the preview shows the edited wording
2. Publish needs no approval step and the website shows the new wording at once
3. No "proposed to Dr. Perez" label or approval request appears
4. The Physician and Staff cannot edit or publish condition content
```
New:
```
1. The help text reads "Clinical wording is stored exactly as supplied; changes are proposed to Dr. Perez."
2. The draft saves
3. The website still shows the old wording
4. Publish completes with no approval request and the footer shows "Published <today's date>"
5. The website shows the new wording
6. The Physician and Staff cannot edit or publish condition content
```

### TS-CAT-011 — REWRITE
_"Visit rules" has only the "Clinical photos required" switch (no minimum count, per-view label, guidance or sample image fields) and no recorded client decision requires those fields._

**Test Scenario**

Old:
```
Verify that the condition editor's Clinical photos section sets photos required on or off, the minimum count, and a label, guidance and optional sample image for each view
```
New:
```
Verify that the "Clinical photos required" switch in the condition editor adds or removes the photo step, with per-view instructions, in the patient intake
```

**Pre-Conditions**

Old:
```
Condition editor open
```
New:
```
Pink eye is Live; condition editor open
```

**Test Steps**

Old:
```
1. Open the Clinical photos section of a new condition and read the starting text
2. Turn on photos required
3. Set a minimum of 2 photos with a label and guidance for each view and attach a sample image to one
4. Save and publish
```
New:
```
1. Open Configuration › Conditions › "Edit Pink eye" › "Visit rules" and read the "Clinical photos required" help text
2. Turn on "Clinical photos required" and select "Publish"
3. As a patient, start a Pink eye visit and go through the intake
4. Turn off "Clinical photos required" and select "Publish"
5. As another patient, start a Pink eye visit
```

**Test Data**

Old:
```
Cold sores: "Close-up of lip", "Side view"
```
New:
```
Pink eye (Infections & Allergies); patients Maya Thornton and Hannah Kowalski (synthetic)
```

**Expected Result**

Old:
```
1. The section starts with the condition's CIF v7 photo text
2. Required, minimum count, labels, guidance and the sample image all save
3. The patient photo step shows the 2 views with their labels, guidance and the sample image
```
New:
```
1. The help text reads "Adds the photo step, with per-view instructions, to the intake."
2. The setting publishes
3. The intake includes the photo step with per-view instructions
4. The setting publishes
5. The intake has no photo step
```

### TS-CAT-054 — REWRITE
_The app models recurrence as one "Recurrence limit" (N visits in N months; beyond it: explanation and referral, no charge) and the CIF cross-visit flag levels are still not physician-approved (cif-gdoc-sync-2026-12-01.md), so no recorded decision contradicts it._

**Test Scenario**

Old:
```
Verify that the CIF v7 recurrence values are loaded as editable flags per condition, not as hard stops
```
New:
```
Verify that each condition's "Recurrence limit" is editable and a patient beyond it gets an explanation and referral with no charge
```

**Pre-Conditions**

Old:
```
Fresh configuration; Super Admin signed in
```
New:
```
Super Admin signed in; Pink eye is Live
```

**Test Steps**

Old:
```
1. Open the recurrence setting of BV, yeast infection, cold sores, gout, menstrual cramps and UTI
2. Change one value and publish
3. Start a visit for a patient above one Yellow threshold
```
New:
```
1. Open Configuration › Conditions › "Edit Pink eye" › "Visit rules" and read "Recurrence limit"
2. Set it to 3 visits in 12 months and select "Publish"
3. Reopen "Edit Pink eye" and read the value
4. As Priya Nair, start a Pink eye visit
5. As Daniel Okafor, start a Pink eye visit
```

**Test Data**

Old:
```
BV 3rd visit/12 mo → Red; yeast ≥2 previous episodes/12 mo → Red (1 → Yellow); cold sores 3rd/12 mo → Yellow; gout 2nd/12 mo → Yellow; menstrual cramps 3rd/6 mo → Yellow; UTI "3 or more UTIs" → Red (CIF v7)
```
New:
```
Limit 3 visits in 12 months; Priya Nair (2 Pink eye visits in the last 12 months); Daniel Okafor (3 Pink eye visits in the last 12 months)
```

**Expected Result**

Old:
```
1. Each condition shows the CIF v7 value and flag level, and each value is editable per condition
2. A Yellow recurrence lets the visit continue and reaches the queue with a yellow flag
3. No recurrence value stops the visit before the questionnaire starts
```
New:
```
1. "Recurrence limit" shows N visits in N months with the help text "Beyond this: explanation and referral, no charge."
2. The change publishes
3. The value shows 3 visits in 12 months
4. Priya's visit continues normally
5. Daniel sees an explanation and a referral and is not charged
```

### TS-CAT-016 — REWRITE
_The Add medication dialog has NDC rows, Name/Strength/Form, Dispense (not Quantity), Role and no condition link or ScriptSure look-up; conditions are linked from the condition editor._

**Test Scenario**

Old:
```
Verify that the user can add a medication by NDC with its strength, form, directions, quantity, refills, duration, first-line role and conditions, linked to the ScriptSure medication
```
New:
```
Verify that the user can add a medication by NDC with its name, strength, form, default directions, dispense, refills, duration and First-line role, and link it to a condition from the condition editor
```

**Pre-Conditions**

Old:
```
Signed in as Super Admin
```
New:
```
Signed in as Super Admin; condition UTI exists
```

**Test Steps**

Old:
```
1. Add a medication by NDC
2. Fill every field and link UTI
3. Save
4. Open it in the library
```
New:
```
1. Open Configuration › Medication library › "Add medication"
2. Under NDC enter Variant, NDC and Labeler
3. Fill "Name", "Strength", "Form", "Default directions", "Dispense", "Refills", "Duration" and set "Role" to "First-line"
4. Select "Add medication"
5. In Configuration › Conditions › "Edit UTI" › "Medications shown on the website" select "Add medication", pick it and select "Publish"
6. Open it in the Medication library
```

**Test Data**

Old:
```
NDC 00000-0000-00 (synthetic); nitrofurantoin 100 mg capsule; 1 cap BID; qty 10; refills 0; 5 days; first-line
```
New:
```
Variant 100 mg; NDC 00000-0000-00 (synthetic); Labeler Northfield Pharma (synthetic); Name nitrofurantoin; Strength 100 mg; Form Capsule; Default directions "1 capsule twice daily"; Dispense 10; Refills 0; Duration 5 days; Role First-line
```

**Expected Result**

Old:
```
1. All fields save
2. It is linked to the ScriptSure medication by NDC
```
New:
```
1. The Add medication dialog opens
2. The NDC row accepts Variant, NDC and Labeler
3. Name, Strength and Form (required) and the other fields accept the values
4. The medication is added to the library
5. It shows in UTI's medications table (Medication · Form · Strength) and publishes
6. All entered values are saved
```

### TS-CAT-061 — REWRITE
_Restrictions are set per answer option in the questionnaire editor ("+ Restrict medication", action "Hide"), the Questionnaire-tab design the client approved (config-screens-decisions-2026-11-23.md); no grey-out action or allergy/pregnancy/weight types exist._

**Test Scenario**

Old:
```
Verify that each restriction type applies its rule's action: the medication is greyed out with a reason, or hidden with no reason
```
New:
```
Verify that a medication restricted on a questionnaire answer option is hidden, with no reason, from a patient who picks that answer
```

**Pre-Conditions**

Old:
```
Restrictions configured on a medication
```
New:
```
Configuration › Questionnaires › Infections & Allergies › "Open" Pink eye: health question "Are you allergic to sulfa drugs?" with answer option "Yes" set to "+ Restrict medication" sulfacetamide sodium 10% ophthalmic solution (Hide); the medication is in the Medication library and in Pink eye's "Medications shown on the website"; published
```

**Test Steps**

Old:
```
1. Start visits as patients matching an allergy, pregnancy, breastfeeding, weight and question-answer restriction
2. Read the medication list each time
```
New:
```
1. In the Pink eye questionnaire editor, open "+ Restrict medication" on the "Yes" option and read the action choices
2. As a patient, start a Pink eye visit, answer "Yes" and read the medication list
3. As another patient, start a Pink eye visit, answer "No" and read the medication list
```

**Test Data**

Old:
```
Restricted: nitrofurantoin; patients with each matching answer
```
New:
```
Restricted: sulfacetamide sodium 10% ophthalmic solution; patients Maya Thornton (Yes) and Hannah Kowalski (No)
```

**Expected Result**

Old:
```
1. Each medication is greyed out or hidden as its rule's action says
2. A greyed-out medication shows its reason
3. A hidden medication is not shown and no reason is given
```
New:
```
1. "Select medication" lists library medications and the action is "Hide"
2. The medication is not shown and no reason is given
3. The medication is shown
```

### TS-CAT-075 — REWRITE
_The condition editor has only a "Status" select with no scheduled activation/deactivation time, and no recorded client decision requires scheduling, so the scenario tests that a Status change takes effect on publish._

**Test Scenario**

Old:
```
Verify that a condition becoming active or inactive takes effect at the right moment in practice time
```
New:
```
Verify that a condition's Status change takes effect on the website when it is published, not when the draft is saved
```

**Pre-Conditions**

Old:
```
Condition with a future activation or deactivation time set
```
New:
```
Pink eye is Coming soon and published
```

**Test Steps**

Old:
```
1. Set a condition to activate at a specific future time in practice time
2. Check the public website one minute before that time
3. Check it at the time itself and one minute after
4. Repeat for a deactivation set just before midnight
```
New:
```
1. Open Configuration › Conditions › "Edit Pink eye" › "Listing & pricing" and look for an activation or deactivation date or time
2. Set "Status" to "Live" and select "Save draft"
3. As a visitor, check Pink eye on the website
4. Select "Publish" and check the website again
5. Set "Status" to "Archived", select "Publish" and check the website
6. In Configuration › Conditions select the "Archived" chip
```

**Test Data**

Old:
```
An activation time and a deactivation just before midnight, practice time
```
New:
```
Pink eye (Infections & Allergies): Coming soon → Live → Archived
```

**Expected Result**

Old:
```
1. Before the time the condition is not offered and after it is
2. The change happens at the stated practice-local moment, not an hour either side
3. A change set just before midnight takes effect on the correct day
```
New:
```
1. Only the Status select (Live / Coming soon / Archived) is shown; there is no date or time field
2. The draft saves
3. The website still shows Pink eye as Coming soon
4. Pink eye is offered and a visit can be started
5. Pink eye is no longer offered
6. Pink eye is listed under Archived
```

## 13 Rules Configurations — 10 rewrite, 13 keep

### TS-RUL-001 — REWRITE
_The app keeps state stops in Eligibility, age in a locked built-in step and sex as a "Hard stop" answer outcome instead of a per-condition hard-stop screen, and no client decision requires that screen._

**Test Scenario**

Old:
```
Verify that for each condition the user can see and set which hard stops apply: state, age (18+) and sex assigned at birth
```
New:
```
Verify that the hard stops for a condition are set where the app keeps them: state in Configuration › Eligibility, age in the locked built-in step "What is your date of birth?", and sex through the "Hard stop" outcome on "What was your biological sex assigned at birth?"
```

**Pre-Conditions**

Old:
```
Super Admin signed in
```
New:
```
Super Admin signed in; condition Pink eye exists in category Infections & Allergies
```

**Test Steps**

Old:
```
1. Open hard-stop rules for UTI
2. Read the state, age and sex hard stops
3. Open the same for Acne
4. Save a change and read it back
```
New:
```
1. Open Configuration › Questionnaires, select Infections & Allergies and select Open on the Pink eye row
2. Select the built-in step "What is your date of birth?"
3. Select "What was your biological sex assigned at birth?" and open the outcome list of an answer option
4. Set the outcome of the "Male" option to "Hard stop", select Save draft, leave and reopen the questionnaire
5. Open Configuration › Eligibility and read Async-restricted states and Per-condition state blocks
6. On the website, start a Pink eye visit with a date of birth under 18
```

**Test Data**

Old:
```
Conditions: UTI, Acne
```
New:
```
Condition: Pink eye (Infections & Allergies); answer option: Male; under-18 visitor: Noah Castillo, DOB 2010-04-12
```

**Expected Result**

Old:
```
1. The state hard stop applies to every condition and links to Eligibility lists
2. The age hard stop is 18+
3. UTI shows the sex hard stop (female); Acne shows none
```
New:
```
1. The questionnaire editor opens for Pink eye
2. The step is built-in and locked: it cannot be edited, moved or deleted
3. The outcomes offered are Green, no flag; Yellow flag; Red flag; Hard stop ("The visit ends and the patient sees a referral")
4. The "Male" option still shows "Hard stop" after reopening
5. Async-restricted states reads "Hard stop at step 1, before any clinical question or payment" and applies to every condition; Per-condition state blocks lets a rule be added for Pink eye
6. The visit ends at the date-of-birth step because the patient is under 18
```

### TS-RUL-003 — REWRITE
_Questionnaire draft and publish exist but there is no hard-stop message field, so the draft-then-publish check is moved to the Hard stop answer outcome._

**Test Scenario**

Old:
```
Verify that hard-stop changes saved as a draft do not apply until published, then apply to new eligibility checks
```
New:
```
Verify that a hard-stop outcome saved as a draft does not apply on the website until the questionnaire is published, then applies to new eligibility checks
```

**Pre-Conditions**

Old:
```
Super Admin signed in
```
New:
```
Super Admin signed in; Pink eye questionnaire published with the "Male" option of "What was your biological sex assigned at birth?" set to "Green, no flag"
```

**Test Steps**

Old:
```
1. Edit the sex-stop message and save as draft
2. Trigger the stop on the website
3. Publish
4. Trigger it again
```
New:
```
1. Open Configuration › Questionnaires › Infections & Allergies › Pink eye, set the outcome of the "Male" option to "Hard stop" and select Save draft
2. On the website, start a Pink eye visit and answer "Male"
3. In the questionnaire editor select Publish
4. On the website, start a new Pink eye visit and answer "Male"
```

**Test Data**

Old:
```
Edited message: "This service is for patients assigned female at birth."
```
New:
```
Condition: Pink eye; answer: Male; patient: Daniel Okafor, DOB 1988-03-14, daniel.okafor@example.com
```

**Expected Result**

Old:
```
1. Draft: the website still shows the published message
2. After publish: the website shows the new message
```
New:
```
1. The change is saved as a draft and the published version is unchanged
2. The visit continues past the question under the published version
3. The new version is published
4. The visit ends and the patient sees the referral
```

### TS-RUL-067 — REWRITE
_The Rejection library saves reasons directly with an "Active" switch instead of a draft-then-publish flow, and no client decision requires drafts for this library._

**Test Scenario**

Old:
```
Verify that a rejection library edit is used only after the Super Admin publishes it and a physician's per-case edit never changes the library
```
New:
```
Verify that a rejection reason saved in the Rejection library is offered to the Physician at once, an inactive reason is not offered, and a physician's per-case edit never changes the library
```

**Pre-Conditions**

Old:
```
Super Admin and Physician accounts; a UTI rejection message exists
```
New:
```
Super Admin and Physician accounts; an active Pink eye reason exists in Configuration › Rejection library; two Pink eye visits submitted
```

**Test Steps**

Old:
```
1. As the Super Admin, edit the UTI message and save as draft
2. As the Physician, reject a UTI visit with that reason and read the pre-fill
3. Publish the draft
4. Reject another UTI visit, change the pre-filled text and send
5. Reopen the library entry
```
New:
```
1. As the Super Admin, open Configuration › Rejection library, change Message to patient on the Pink eye reason and select Save
2. As the Physician, reject the first Pink eye visit with that reason and read the pre-filled message
3. Change the pre-filled text and send
4. As the Super Admin, reopen the reason in the library
5. Turn Active off, select Save, then as the Physician start rejecting the second Pink eye visit
```

**Expected Result**

Old:
```
1. The draft is not pre-filled before publish
2. After publish the new wording is pre-filled
3. The per-case change reaches the patient but the library entry keeps the published wording
4. No "proposed to Dr. Perez" read-only state is shown
```
New:
```
1. The reason saves directly with the new wording (no draft step)
2. The new wording is pre-filled
3. The per-case text reaches the patient
4. The library entry keeps the saved wording, and no "proposed to Dr. Perez" read-only state is shown
5. The inactive reason is not offered
```

### TS-RUL-047 — REWRITE
_The New reason dialog has no Preview (Message to patient is a plain text box), so the check becomes save versus cancel of the message._

**Test Scenario**

Old:
```
Verify that the user can preview a library message before saving
```
New:
```
Verify that a rejection reason and its Message to patient are stored only when the user selects Save, and Cancel stores nothing
```

**Pre-Conditions**

Old:
```
Super Admin editing a message
```
New:
```
Super Admin signed in; condition Pink eye exists
```

**Test Steps**

Old:
```
1. Change the wording
2. Open preview
3. Close preview without saving
```
New:
```
1. Open Configuration › Rejection library and select New reason
2. Fill every field and select Cancel
3. Select New reason again, fill every field and select Save
4. Find the reason with Search reasons or messages and read its Message to patient
```

**Test Data**

Old:
```
Edited wording (synthetic)
```
New:
```
Condition: Pink eye; Reason: Possible corneal involvement; Code: PE-01; Category: Safety concern; Level of care: Urgent care; Message to patient: "Your symptoms need an in-person eye exam today. Please visit an urgent care clinic."
```

**Expected Result**

Old:
```
1. The preview shows the edited wording
2. Closing without saving keeps the stored wording
```
New:
```
1. The dialog shows Condition, Reason, Code, Category, Level of care, Message to patient and Active
2. Nothing is added and the Pink eye count is unchanged
3. The reason appears under Pink eye and the count rises by 1
4. Message to patient shows the wording exactly as entered
```

### TS-RUL-049 — REWRITE
_Messaging › Content libraries filters by All conditions and All topics with Search library entries and has no library or type filter._

**Test Scenario**

Old:
```
Verify that content libraries list every item with library, type, conditions, updated by and when, filtered by library and condition and searchable
```
New:
```
Verify that Configuration › Messaging › Content libraries lists templates with their Sends as type and can be filtered by condition and topic and searched
```

**Pre-Conditions**

Old:
```
Content libraries loaded
```
New:
```
Super Admin signed in; at least two templates saved in Configuration › Messaging › Content libraries, one for Pink eye
```

**Test Steps**

Old:
```
1. Open content libraries
2. Filter by Auto-response templates, then by UTI
3. Search a phrase
```
New:
```
1. Open Configuration › Messaging › Content libraries
2. Choose Pink eye in All conditions
3. Choose a topic in All topics
4. Type a phrase from one template in Search library entries
5. Clear the filters and the search
```

**Test Data**

Old:
```
Library: Auto-response templates; condition UTI
```
New:
```
Condition: Pink eye; search phrase: "eye drops"
```

**Expected Result**

Old:
```
1. Each item shows library, type, conditions, updated by and when
2. Filters narrow correctly
3. Search returns only matching items
```
New:
```
1. Each template shows its title and Sends as type
2. Only Pink eye templates remain
3. Only templates for that topic remain
4. Only templates containing the phrase remain
5. All templates show again
```

### TS-RUL-018 — REWRITE
_There is no nine-library selector; content lives in Messaging templates (Sends as Automatic reply / Holding message / Emergency screen), Rejection library, Pharmacy notes and FAQ._

**Test Scenario**

Old:
```
Verify that the libraries offered are auto-response templates, rejection messages, referral messages, in-form notices, pharmacy notes, FAQs, legal pages, consents and AVS templates, and an item in each available editor can be edited
```
New:
```
Verify that patient-facing content is maintained in Configuration › Messaging › Content libraries (Sends as Automatic reply, Holding message, Emergency screen), Rejection library, Pharmacy notes and FAQ, and an item in each available editor can be edited and saved
```

**Test Steps**

Old:
```
1. Read the library filter options
2. Edit and save one referral message, one in-form notice and one pharmacy note
3. Check each on the patient or prescription side
```
New:
```
1. Open Configuration › Messaging › Content libraries, select New template and read the Sends as options
2. Save one template of each Sends as type
3. In Configuration › Rejection library, save one Pink eye reason with New reason
4. In Configuration › FAQ, save one question with New question
5. Open Configuration › Pharmacy notes and save one pharmacy note
6. Check each saved item where it is used on the patient or prescription side
```

**Test Data**

Old:
```
One item per library (synthetic edits)
```
New:
```
One synthetic item per editor; condition Pink eye
```

**Expected Result**

Old:
```
1. All nine libraries are listed
2. Each edited item saves and shows where it is used
3. FAQ, legal, consent and AVS editors recorded as design gap (OQ-w5-47)
```
New:
```
1. Sends as offers Automatic reply, Holding message and Emergency screen
2. Each template saves and is listed
3. The reason saves under Pink eye
4. The question saves in the FAQ draft
5. The pharmacy note saves
6. Each item shows where it is used; referral messages, in-form notices, legal pages, consents and AVS templates have no editor and stay recorded as a design gap (OQ-w5-47)
```

### TS-RUL-017 — REWRITE
_The New template dialog has Title, Sends as, Message (Edit / Preview) and Insert variable only, with no trigger reason or conditions field._

**Test Scenario**

Old:
```
Verify that an auto-response template with title, trigger reason, type, conditions, body and variables is sent with every variable filled
```
New:
```
Verify that an "Automatic reply" template with a title, message and inserted variables is sent with every variable filled
```

**Test Steps**

Old:
```
1. Create a template with type "sent automatically", conditions UTI, and variables {patient_name} and {pharmacy_name}
2. Save
3. Trigger it as a UTI patient
4. Read the reply
```
New:
```
1. Open Configuration › Messaging › Content libraries and select New template
2. Enter the Title and choose Sends as "Automatic reply"
3. Type the Message and use Insert variable to add the patient name and the pharmacy name
4. Select Preview, then Save
5. Trigger the reply as a Pink eye patient and read it
```

**Test Data**

Old:
```
Patient: Mei Tanaka; pharmacy Riverside Pharmacy
```
New:
```
Title: Prescription sent; message: "Hi [patient name], your prescription was sent to [pharmacy name]."; patient Mei Tanaka; pharmacy Riverside Pharmacy
```

**Expected Result**

Old:
```
1. The template saves with all fields
2. The reply shows Mei Tanaka and Riverside Pharmacy in place of the variables
3. No placeholder text reaches the patient
```
New:
```
1. The New template dialog shows Title, Sends as and Message
2. The values are accepted
3. Both variables appear in the message
4. Preview shows sample values and the template saves and is listed
5. The reply shows Mei Tanaka and Riverside Pharmacy in place of the variables and no placeholder text reaches the patient
```

### TS-RUL-019 — REWRITE
_Templates have an Edit / Preview toggle but no version history (only FAQ has Version history), and no client decision requires template history._

**Test Scenario**

Old:
```
Verify that the user can preview an item as the patient sees it with sample values, and each save is in version history with earlier versions viewable
```
New:
```
Verify that the user can preview a template as the patient sees it with sample values, and the saved wording is shown when the template is reopened
```

**Pre-Conditions**

Old:
```
Super Admin editing a template
```
New:
```
Super Admin signed in; a template with the patient name variable exists in Configuration › Messaging › Content libraries
```

**Test Steps**

Old:
```
1. Open preview
2. Save the change
3. Open version history
4. Open the earlier version
```
New:
```
1. Open Configuration › Messaging › Content libraries and open the template
2. Change the Message wording and select Preview
3. Select Edit, then Save
4. Reopen the template
```

**Test Data**

Old:
```
Template with {patient_name}
```
New:
```
Template with the patient name variable; edited wording: "Hi [patient name], a physician is reviewing your visit now."
```

**Expected Result**

Old:
```
1. The preview shows sample values in place of variables
2. Version history lists the save with who and when
3. The earlier version can be viewed
```
New:
```
1. The template opens in Edit with its saved message
2. Preview shows the edited wording with a sample value in place of the variable
3. The template saves
4. The edited wording is shown
```

### TS-RUL-060 — REWRITE
_No rule screen offers a future effective time (Publish applies at once) and no client decision requires scheduled rule changes, so the timing check moves to the moment of Publish._

**Test Scenario**

Old:
```
Verify that a rule change takes effect at the right moment in practice time
```
New:
```
Verify that a published hard-stop change applies from the moment of Publish: a visit started before Publish keeps the old rule and a visit started after uses the new rule
```

**Pre-Conditions**

Old:
```
Rule configured to change at a specific future time
```
New:
```
Super Admin signed in; Pink eye questionnaire published with the "Male" option of "What was your biological sex assigned at birth?" set to "Green, no flag"
```

**Test Steps**

Old:
```
1. Set a hard stop to take effect at a specific future time in practice time
2. Submit a visit one minute before that time and note the outcome
3. Submit one at the time itself and one a minute after
4. Repeat for a change set just before midnight
```
New:
```
1. On the website, start a Pink eye visit and stop before the sex question
2. Open Configuration › Questionnaires › Infections & Allergies › Pink eye, set the "Male" option to "Hard stop" and select Publish
3. Continue the visit from step 1 and answer "Male"
4. Start a new Pink eye visit and answer "Male"
5. Look for an effective date or time when publishing
```

**Test Data**

Old:
```
A rule change at a known time and one just before midnight, practice time
```
New:
```
Patients: Lucas Brennan, DOB 1990-07-22 (started before Publish); Amir Haddad, DOB 1986-11-05 (started after)
```

**Expected Result**

Old:
```
1. Before the time the old rule applies and after it the new rule applies
2. The change happens at the stated practice-local moment, not an hour either side
3. A change set just before midnight takes effect on the correct day
```
New:
```
1. The visit is in progress
2. The new version is published at once
3. The visit started before Publish continues under the old rule
4. The new visit ends with the referral
5. No future effective time is offered; Publish applies immediately
```

### TS-RUL-062 — REWRITE
_Each answer option holds exactly one outcome, so a flag and a hard stop cannot share an answer; the check moves to outcomes on different questions._

**Test Scenario**

Old:
```
Verify that two overlapping rules on the same condition resolve predictably rather than fighting each other
```
New:
```
Verify that outcomes on different questions resolve predictably when one visit triggers more than one: Hard stop over Red flag over Yellow flag
```

**Pre-Conditions**

Old:
```
Two rules configured on the same condition and the same answer
```
New:
```
Super Admin signed in; Pink eye questionnaire published with a "Hard stop" answer on one question, a "Red flag" answer on a second and a "Yellow flag" answer on a third
```

**Test Steps**

Old:
```
1. Configure one rule that flags a condition and another that hard-stops it on the same answer
2. Submit a visit that triggers both
3. Note which outcome is applied
4. Repeat with two flag rules whose thresholds overlap
```
New:
```
1. In Configuration › Questionnaires › Infections & Allergies › Pink eye, open an answer option's outcome list
2. Submit a visit that triggers the Hard stop and the Red flag answers
3. Submit a visit that triggers the Red flag and the Yellow flag answers
4. Repeat steps 2 and 3 twice
```

**Test Data**

Old:
```
A flag rule and a hard stop on the same answer, plus two overlapping flag rules
```
New:
```
Condition: Pink eye; Hard stop: "Severe eye pain or vision changes" = Yes; Red flag: "Do you wear contact lenses?" = Yes; Yellow flag: "Symptoms for more than 7 days" = Yes
```

**Expected Result**

Old:
```
1. The outcome is consistent every time and follows the confirmed precedence
2. The stricter rule is never silently ignored
3. Two overlapping flag rules do not raise the same flag twice (precedence to be confirmed with the client)
```
New:
```
1. Each answer option holds exactly one outcome
2. The hard stop applies and the visit ends with the referral
3. The red-flag outcome applies and the flag is raised once, not once per answer
4. The outcome is the same every time and the stricter outcome is never silently ignored
```

## 14 Provider Onboarding — 0 rewrite, 6 keep

## Kept unchanged

| ID | Why | Reason |
|---|---|---|
| TS-SET-008 | DEFECT | Team & access rows open nothing and there is no edit-user or change-role action, so a user's access cannot be modified after the invite; access modification is a must-have HIPAA access-control rule (45 CFR 164.308(a)(4)), so this is a defect, not a scenario change. |
| TS-SET-009 | DEFECT | No disable/deactivate action exists on Team & access (Status shows only "Invited"), so a leaving user's access cannot be terminated; access termination is a must-have HIPAA security rule (45 CFR 164.308(a)(3)(ii)(C)). |
| TS-SET-072 | DEFECT | Depends on the missing disable action (TS-SET-009, must-have HIPAA access termination) and the Visit queue is only a shell; keep the scenario and log the defect. |
| TS-SET-042 | DEFECT | Depends on the missing disable action (TS-SET-009, must-have HIPAA access termination); Messages and Audit log are not built yet; keep the scenario. |
| TS-FRM-004 | DEFECT | The editor offers Red flag without a referral urgency (ER / Urgent Care / PCP / Redirect) and Red flag "Proceeds" instead of sending the patient to referral, contradicting cif-gdoc-sync-2026-12-01.md (CIF v7 urgency levels) and config-screens-decisions-2026-11-23.md (any red goes to the referral screen); the Green-as-default vs no-outcome difference is design-only and can be reworded once the defect is settled. |
| TS-FRM-016 | DEFECT | No referral urgency can be set on any outcome, so highest-urgency ranking cannot be configured, contradicting the CIF v7 ER / Urgent Care / PCP / Redirect levels recorded in cif-gdoc-sync-2026-12-01.md. |
| TS-FRM-033 | DEFECT | Red flag has no referral urgency choice and the only level list (Rejection library "Level of care") includes Specialist and OB/GYN and lacks Redirect, contradicting the CIF v7 four levels in cif-gdoc-sync-2026-12-01.md and the red-flag-to-referral decision in config-screens-decisions-2026-11-23.md. |
| TS-CAT-077 | DEFECT | App's "Red flag" outcome proceeds to priority physician review with no referral, but the client decided any red flag sends the patient straight to the referral screen on Submit, uncharged (config-screens-decisions-2026-11-23.md). |
| TS-CAT-065 | DATA | Only seed data is missing: QA has one category (Infections & Allergies) while the client set seven (config-screens-decisions-2026-11-23.md, questions-sheet-triage-2026-12-01.md); seed the seven named categories on QA before running. |
| TS-RUL-002 | DEFECT | The app has no editable message per hard stop (a Hard stop outcome only ends the visit with a referral), so the CIF v7 verbatim age-stop text cannot be configured or shown; CIF v7 is the governing client source (cif-gdoc-sync-2026-12-01.md) and stop messages are still being defined by the client (unlicensed-state-hard-stop.md). |
| TS-RUL-030 | DEFECT | Depends on the per-stop hard-stop message that the app lacks (see TS-RUL-002, cif-gdoc-sync-2026-12-01.md); keep it for when that field is built. |
| TS-RUL-004 | DEFECT | A red-flag answer has no urgency, physician note or linked referral message, yet the client requires red flags to send the patient to a referral screen (config-screens-decisions-2026-11-23.md) with CIF urgency levels ER / Urgent Care / PCP / Redirect (cif-gdoc-sync-2026-12-01.md); the scenario's Urgent Care / Emergency list should also be aligned to those four levels. |
| TS-RUL-006 | DEFECT | The app defines Red flag as "Proceeds; flagged for priority physician review", which contradicts Dr. Perez's decision that any red flag sends the patient to the referral screen on Submit, uncharged, with the visit saved and flagged for the provider (config-screens-decisions-2026-11-23.md). |
| TS-RUL-009 | DEFECT | Only "+ Restrict medication" with "Hide" exists, with no allergy-group restriction or greyed-with-reason display, contradicting the approved Questionnaire-tab restriction design and the shared allergy question ask (config-screens-decisions-2026-11-23.md; restriction types confirmed by Dr. Perez email E-1106-02). |
| TS-RUL-010 | DEFECT | No restriction types (Allergy, Breastfeeding, Pregnant, Weight range, Answer) exist, contradicting the approved restriction design and the pregnancy/breastfeeding and medication-level restriction asks (config-screens-decisions-2026-11-23.md). |
| TS-RUL-066 | DEFECT | Grey-out with a reason is not available (only "Hide"), so hide-over-grey precedence from the approved restriction design cannot be set up (config-screens-decisions-2026-11-23.md). |
| TS-RUL-038 | DEFECT | There is no weight or BMI restriction and no number answer type, so the CIF v7 Birth Control safety rule (weight ≥198 lb or BMI ≥30 → hide patch) cannot be configured (cif-gdoc-sync-2026-12-01.md; config-screens-decisions-2026-11-23.md). |
| TS-RUL-040 | DEFECT | An allergy restriction cannot be added and greyed-with-reason is not an available action, contradicting the approved restriction design (config-screens-decisions-2026-11-23.md); draft and publish of restrictions do exist. |
| TS-RUL-041 | DATA | Async-restricted states shows "0 states" on QA; the 15 starting states (AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV) need to be seeded and published in Configuration › Eligibility. |
| TS-RUL-056 | DATA | The Eligibility tab on QA has never been published ("Draft v0.1"), so the precondition "at its published version" is not met; publish a version first, then recheck Publish and Add rule enablement. |
| TS-RUL-046 | DATA | The QA Rejection library holds only Pink eye with 0 reasons; the Rejection Response Library (46 sections, 271 rows) must be loaded. |
| TS-RUL-055 | DATA | The QA Medication library is empty and only Pink eye exists; Flight Anxiety, the condition medication lists and the Rejection Response Library must be loaded before the controlled-substance check can run. |
| TS-AUT-004 | DEFECT | Disabling a provider account is approved AC (outputs/acceptance-criteria-agent/AC-ECURA-25-2026-11-17.md: "The Super Admin can disable a user; a disabled user can no longer sign in") and a HIPAA access-termination must-have, but Configuration › Team & access rows have no disable action, so this is a defect, not a scenario change. |
| TS-AUT-032 | DEFECT | Resending an invitation is approved AC (outputs/acceptance-criteria-agent/AC-ECURA-25-2026-11-17.md: "The Super Admin can resend an invitation"), but Configuration › Team & access has no Resend invite action, so an expired invitee cannot onboard; defect, not a scenario change. |
| TS-AUT-019 | ENV | QA accepts any 6-digit sign-in code until SES is set up, so the wrong-code check cannot be exercised on QA; keep the scenario and run it once SES is live. |
| TS-AUT-039 | ENV | Code expiry cannot be tested while QA accepts any 6-digit sign-in code (SES stub); keep the scenario and confirm the expired message and a request-new-code control once SES is live (none seen on the sign-in code step today). |
| TS-AUT-042 | ENV | The wrong-code lock (5 attempts / 15-minute lock, memory/no-rate-limiting-scope.md) cannot apply while QA accepts any 6-digit code (SES stub); keep the scenario and run it once SES is live. |
| TS-AUT-043 | ENV | Code expiry boundary cannot be tested while QA accepts any 6-digit sign-in code (SES stub); keep the scenario and run it once SES is live. |
