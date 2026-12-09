# Provider Portal — changed scenarios (2026-12-02)

Scenarios changed in the Provider Portal Test Scenario workbook after checking them against the QA Provider Portal. Totals: 135 updated, 31 new. Text below is as it now reads in the sheet.

## 09 Settings — 21 updated, 11 new

#### Updated

### TS-SET-004 — My Profile

**Scenario:** Verify that the NPI is required, must be 10 digits and must be unique

**Test Steps:**

1. Fill First name, Last name, Work email, Mobile, Credentials and a Licensed state  
2. Leave NPI empty and select "Send invite"  
3. Enter a 9-digit NPI and select "Send invite"  
4. Enter letters in NPI and select "Send invite"  
5. Enter the NPI another Physician holds and select "Send invite"  
6. Enter a new 10-digit NPI and select "Send invite"

### TS-SET-036 — Practice Profile

**Scenario:** Verify that practice profile editing follows the agreed role permissions for Super Admin, Physician and Staff

**Test Steps:**

1. As each role, open Configuration › Practice, change Phone and select "Save"  
2. Send the save request directly as each role

### TS-SET-037 — Team & Access

**Scenario:** Verify that the Super Admin sees the team list with each member's role and status, filtered by All, Providers or Staff and searchable

**Test Steps:**

1. Open Configuration › Team & access  
2. Read the Role and Status columns for each member  
3. Select the "All" chip, then "Providers", then "Staff"  
4. Type a member's last name in "Search name or email"

### TS-SET-038 — Team & Access

**Scenario:** Verify that only the Super Admin can open Team & access, including by direct link or request

**Test Steps:**

1. As the Super Admin, open profile menu › Team & users and then Configuration › Team & access  
2. As the Physician, look for Team & users in the profile menu and Team & access in Configuration, then open the Team & access link directly  
3. Repeat as Staff  
4. Send the team-list request directly as Staff

### TS-SET-007 — Team & Access

**Scenario:** Verify that the Super Admin can invite a Physician and a Staff user and each invite emails a link to set a password

**Test Steps:**

1. Select "Add user" and choose User type "Provider"  
2. Fill First name, Last name, Work email, Mobile, Credentials, NPI and Licensed states  
3. Select "Send invite"  
4. Select "Add user", choose User type "Staff", fill Contact details and select "Send invite"  
5. Open each invite email and set a password  
6. Sign in as each new user

### TS-SET-039 — Team & Access

**Scenario:** Verify that a Physician invite cannot be sent without an NPI or without licensed states, while a Staff invite needs neither

**Test Steps:**

1. Choose User type "Provider", fill Contact details and Credentials, leave NPI empty and select "Send invite"  
2. Enter the NPI, leave Licensed states empty and select "Send invite"  
3. Add a licensed state and select "Send invite"  
4. Choose User type "Staff", fill Contact details only and select "Send invite"

### TS-SET-040 — Team & Access

**Scenario:** Verify how the invite form handles missing fields, a malformed email and an email already in use

**Test Steps:**

1. Leave First name empty and select "Send invite"  
2. Enter Work email "marcus.bell@" and select "Send invite"  
3. Enter the existing Work email and select "Send invite"  
4. Check whether the form can be sent without a User type or Role

### TS-SET-041 — Team & Access

**Scenario:** Verify that the invite role choice offers only Physician and Staff, matching the Phase 1 roles

**Test Steps:**

1. Read the User type options  
2. Select "Provider" and open the Role select under Role & licensure  
3. Read the Role options

### TS-SET-010 — Team & Access

**Scenario:** Verify that a Physician or Staff user cannot change their own role or status

**Test Steps:**

1. Sign in as the Physician and open profile menu › Account; look for role and status controls  
2. Send a role-change request for their own account directly  
3. Repeat as Staff

### TS-SET-043 — Team & Access

**Scenario:** Verify that script or HTML typed into invite name fields is shown as plain text in the team list and invite email

**Test Steps:**

1. Choose User type "Staff", enter the script-shaped First name and select "Send invite"  
2. Read the Member column in Team & access  
3. Open the invite email

### TS-SET-012 — Role Permissions

**Scenario:** Verify that only the Super Admin can change questionnaires and the Physician has no Dashboard or ledger

**Test Steps:**

1. As Super Admin, open Configuration › Questionnaires › a category › Open, then Dashboard; look for a ledger  
2. As the Physician, try each from the menu and by direct link  
3. As the Physician, send a questionnaire save request directly

### TS-SET-016 — Closed Days

**Scenario:** Verify that a closure with start date, end date and internal reason sends the "Closed day or physician away" reply (A3) with the reopen time

**Test Steps:**

1. Open Configuration › Review hours and select "Add closure"  
2. Select Dates "Date range", pick 24–26 Dec, keep Hours "Closed all day", enter the Internal reason and select "Add closure"  
3. Submit a visit as a patient on 25 Dec  
4. Read the confirmation shown and emailed

### TS-SET-048 — Closed Days

**Scenario:** Verify that removing a closure restores the normal in-hours replies

**Test Steps:**

1. In Configuration › Review hours › Closures › Upcoming, remove the 24–26 Dec closure  
2. Submit a visit in review hours on 25 Dec  
3. Read the confirmation

### TS-SET-049 — Closed Days

**Scenario:** Verify how a closure with an end date before its start date is handled

**Test Steps:**

1. Select Dates "Date range"  
2. Pick 26 Dec first, then 24 Dec  
3. Select "Add closure"

### TS-SET-017 — Review Hours

**Scenario:** Verify that a review-hours change takes effect without a release and changes the after-hours confirmation (A2) with {review_eta}

**Test Steps:**

1. Submit a visit at 8:00pm ET and read the confirmation  
2. Open Configuration › Review hours and set Closes to "6pm"  
3. Submit another visit at 8:00pm ET  
4. Compare the confirmations

### TS-SET-052 — Review Hours

**Scenario:** Verify that {review_hours} in patient templates is filled from the settings and changes when the hours change

**Test Steps:**

1. Trigger the template and read the hours shown  
2. Open Configuration › Review hours and set Opens "8am" and Closes "11pm"  
3. Trigger it again

### TS-SET-022 — Licences

**Scenario:** Verify that licences close to expiry show an expiring badge with days left and the list shows how many are expiring

**Test Steps:**

1. Open Configuration › Eligibility › Physician licensed states  
2. Read the Expires value and badge on each licence  
3. Read the counts in the card header

### TS-SET-023 — Licences

**Scenario:** Verify that a licence change applies to new eligibility checks and the public credentials page without a release

**Test Steps:**

1. Start eligibility from Oregon and note the result  
2. In Configuration › Eligibility › Physician licensed states add Oregon with "Add licence" and select "Publish"  
3. Read the public credentials page  
4. Start a new eligibility check from Oregon  
5. Remove the licence with the bin, select "Publish" and repeat

### TS-SET-064 — Team & Access

**Scenario:** Verify that inviting the same person twice does not create two accounts for them

**Test Steps:**

1. Select "Add user", fill the form with a new Work email and select "Send invite"  
2. Select "Add user" again with the same Work email and select "Send invite"  
3. Read the message shown and count the members in Team & access  
4. Activate from the first invitation and check whether the second still works

### TS-SET-066 — Review Hours

**Scenario:** Verify that review hours behave correctly at a zero-length window and a window crossing midnight

**Test Steps:**

1. In Weekly hours set Opens and Closes to the same time  
2. Note what is shown on the calendar and in "Shown to patients"  
3. Set Opens "10pm" and Closes "6am" (Next day)  
4. Submit a visit at 2:00 am and check how it is handled

### TS-SET-067 — Review Hours

**Scenario:** Verify that review hours and closed days are applied in the practice time zone and survive the daylight saving change

**Test Steps:**

1. In Configuration › Review hours set Opens "9am" and Closes "5pm"  
2. Submit visits at 8:55 am and 9:05 am practice time and note how each is handled  
3. Repeat on the March daylight saving change date  
4. Repeat on a day added under Add closure

#### New

### TS-SET-077 (new) — Practice Profile

**Scenario:** Verify that the practice profile Save stays disabled until a field changes and Cancel restores the saved values

**Pre-Conditions:**

Signed in as Super Admin; practice profile saved

**Test Steps:**

1. Open Configuration › Practice  
2. Read the state of "Save"  
3. Change Legal name  
4. Select "Cancel"  
5. Read Legal name and "Save"

**Test Data:**

Legal name: Riverbend Telehealth PLLC → Riverbend Virtual Care PLLC (not saved)

**Expected Result:**

1. "Save" is disabled with no changes  
2. "Save" becomes enabled after the edit  
3. "Cancel" restores the saved Legal name  
4. "Save" is disabled again

**Priority:** P3 · **Milestone:** M1

### TS-SET-078 (new) — Practice Profile

**Scenario:** Verify that the practice profile refuses a malformed Email, Phone, Fax, Website or ZIP

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Practice open

**Test Steps:**

1. Enter an Email without a domain and select "Save"  
2. Enter a Phone with letters and select "Save"  
3. Enter a Fax with 7 digits and select "Save"  
4. Enter a Website without a domain and select "Save"  
5. Enter a 4-digit ZIP and select "Save"

**Test Data:**

Email: frontdesk@; Phone: (614) 555-ABCD; Fax: 555-0199; Website: riverbend; ZIP: 4321

**Expected Result:**

1. Each malformed value is refused with a field message  
2. Nothing is saved while any field is invalid  
3. The previously saved values are unchanged after a refresh

**Priority:** P2 · **Milestone:** M1

### TS-SET-084 (new) — Closed Days

**Scenario:** Verify that a single-day closure with Reduced hours shows as Reduced hours on the calendar and under Closures › Upcoming

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Review hours open; no upcoming closures

**Test Steps:**

1. Select "Add closure"  
2. Keep Dates "Single day" and pick 31 Dec  
3. Select Hours "Reduced hours" and set the reduced hours  
4. Enter Internal reason and select "Add closure"  
5. Read 31 Dec on the calendar and Closures › Upcoming

**Test Data:**

31 Dec 2026, reduced hours 7am – 3pm, Internal reason "New Year's Eve early close"

**Expected Result:**

1. The dialog asks for the reduced hours when Reduced hours is selected  
2. The closure is added  
3. 31 Dec shows the reduced hours in the Reduced hours style  
4. Upcoming count becomes 1 and the closure is listed

**Priority:** P2 · **Milestone:** M1

### TS-SET-085 (new) — Closed Days

**Scenario:** Verify that a repeating closure is shown on every repeated date and Upcoming / Past list closures by date

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Review hours open

**Test Steps:**

1. Select "Add closure", pick a single day and choose a Repeat option other than "Does not repeat"  
2. Select "Add closure"  
3. Move through the next months on the calendar  
4. Read Closures › Upcoming and Closures › Past

**Test Data:**

25 Dec 2026, Closed all day, repeats yearly

**Expected Result:**

1. The repeat options are listed under Repeat  
2. The closure shows as Closed on each repeated date  
3. Upcoming lists the future closures with the correct count; Past lists only closures already ended

**Priority:** P3 · **Milestone:** M1

### TS-SET-086 (new) — Closed Days

**Scenario:** Verify that Add closure is refused without a date and Cancel adds no closure

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Review hours › Add closure dialog open

**Test Steps:**

1. Leave Date as "Pick a date" and select "Add closure"  
2. Select Dates "Date range" and pick only a start date, then select "Add closure"  
3. Select "Cancel"  
4. Read Closures › Upcoming

**Test Data:**

Start date 24 Dec 2026, no end date

**Expected Result:**

1. A closure without a date is refused with a message  
2. A range without an end date is refused  
3. "Cancel" closes the dialog  
4. No closure is added; the Upcoming count is unchanged

**Priority:** P3 · **Milestone:** M1

### TS-SET-079 (new) — Team & Access

**Scenario:** Verify that the Add user dialog asks for Role, Credentials, NPI, Licensed states and Signature only when User type is Provider

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Team & access open

**Test Steps:**

1. Select "Add user"  
2. Select User type "Provider" and read the Role & licensure section  
3. Select User type "Staff" and read the form  
4. Select "Cancel"

**Test Data:**

—

**Expected Result:**

1. Provider shows Role "Physician (MD/DO)" (fixed), Credentials ("MD or DO"), NPI ("10 digits"), Licensed states and Signature › Upload signature  
2. Staff does not ask for NPI, Licensed states or a signature  
3. "Cancel" closes the dialog and no member is added

**Priority:** P2 · **Milestone:** M1

### TS-SET-080 (new) — Team & Access

**Scenario:** Verify that the Add user Permissions checkboxes can be set per user and the invited member's Access column shows them

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Team & access › Add user dialog open

**Test Steps:**

1. Choose User type "Staff" and fill Contact details  
2. Under Permissions tick "Message patients" and "View patient records" only  
3. Select "Send invite"  
4. Read the new member's Access column

**Test Data:**

Staff: Priya Raman, priya.raman@example.com, (614) 555-0142

**Expected Result:**

1. The five permissions are listed: Review & decide visits, Message patients, View patient records, Edit catalogue & questionnaires, Manage team & billing  
2. Only the ticked permissions are saved  
3. The Access column shows the granted permissions instead of "—"

**Priority:** P2 · **Milestone:** M1

### TS-SET-081 (new) — Team & Access

**Scenario:** Verify that the profile menu offers Account, Team & users and Sign out and each opens the right screen

**Pre-Conditions:**

Signed in as Super Admin

**Test Steps:**

1. Select the profile button (initials, name, role) in the header  
2. Select "Account"  
3. Open the profile menu and select "Team & users"  
4. Open the profile menu and select "Sign out"

**Test Data:**

—

**Expected Result:**

1. The menu shows Account, Team & users and Sign out  
2. Account opens with "Sign-in & security" and "Change password"  
3. Team & users opens Configuration › Team & access  
4. Sign out returns to the Sign in screen

**Priority:** P3 · **Milestone:** M1

### TS-SET-082 (new) — Review Hours

**Scenario:** Verify that the review hours calendar moves between months, returns with Today and shows the legend

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Review hours open

**Test Steps:**

1. Select "Next month"  
2. Select "Previous month" twice  
3. Select "Today"  
4. Read the legend under the calendar

**Test Data:**

—

**Expected Result:**

1. The calendar shows the next month with hours on each review day  
2. The calendar shows the previous month  
3. Today returns to the current month with today highlighted  
4. The legend shows Usual hours, Closed, Reduced hours and Day off

**Priority:** P3 · **Milestone:** M1

### TS-SET-083 (new) — Review Hours

**Scenario:** Verify that changing Opens, Closes or Review days updates the calendar and the "Shown to patients" hours

**Pre-Conditions:**

Signed in as Super Admin; review hours 7am–1am, 7 days a week

**Test Steps:**

1. In Weekly hours set Closes to "11pm"  
2. Read the calendar days and "Shown to patients" Hours  
3. Turn the "Sun" review day off  
4. Read the Sundays on the calendar and "Shown to patients" Hours  
5. Restore Closes "1am" and "Sun"

**Test Data:**

Hours 7am–1am → 7am–11pm; Sunday off

**Expected Result:**

1. Each review day on the calendar shows 7am – 11pm  
2. "Shown to patients" Hours reads 7am–11pm ET  
3. Sundays show as Day off  
4. "Shown to patients" no longer says 7 days a week  
5. The restored values show 7am–1am ET, 7 days a week

**Priority:** P2 · **Milestone:** M1

### TS-SET-087 (new) — Licences

**Scenario:** Verify that a licensed state added for a physician shows as Pending verification and updates the card counts until removed

**Pre-Conditions:**

Signed in as Super Admin; a physician with 1 licensed state exists

**Test Steps:**

1. Open Configuration › Eligibility › Physician licensed states  
2. Choose Ohio in "Add a licensed state…" and select "Add licence"  
3. Read the new row and the counts in the card header  
4. Select the bin on the Ohio row  
5. Read the counts again

**Test Data:**

State: Ohio (OH)

**Expected Result:**

1. "Add licence" stays unavailable until a state is chosen  
2. The Ohio row shows Licence no. "—" and Expires "Pending verification"  
3. The header shows 2 pending · 2 states  
4. After removal the row is gone and the counts return to 1 pending · 1 state

**Priority:** P2 · **Milestone:** M1

## 10 Intake Form Builder — 19 updated, 4 new

#### Updated

### TS-FRM-001 — Build Questionnaire

**Scenario:** Verify that the Super Admin can add, edit, reorder and remove questions grouped in steps

**Test Steps:**

1. In the Questions panel, choose "Health questions" in the section select and select "Add question"  
2. In the Edit panel, change its "Question text"  
3. Use move up on the new question so it sits above "What was your biological sex assigned at birth?"  
4. Delete a different editable question with the bin icon  
5. Select "Save draft", leave the editor and select Open again

### TS-FRM-002 — Build Questionnaire

**Scenario:** Verify that a question has text, optional helper text, a review label and a single- or multiple-choice answer type with options that can be added and removed

**Test Steps:**

1. Select "Add question" and fill "Question text", "Help text" and "Short review label"  
2. Set "Answer type" to "Single choice" and use "Add option" to add three options  
3. Change "Answer type" to "Multiple choice" and delete one option  
4. Select "Save draft" and reopen the questionnaire

### TS-FRM-015 — Build Questionnaire

**Scenario:** Verify that built-in shared steps (e.g. eligibility, allergies, pharmacy, payment) are shown in the step list but cannot be edited

**Test Steps:**

1. Read the steps listed under each section in the Questions panel  
2. Select a built-in step (e.g. "Drug allergies") and try to edit its text, move it or delete it

### TS-FRM-018 — Answer Outcomes

**Scenario:** Verify that a questionnaire with no red or yellow flags can be saved and published

**Test Steps:**

1. Set every answer option of every editable question to "Green, no flag"  
2. Select "Save draft", then "Publish"  
3. Check the condition's Status in Configuration › Conditions

### TS-FRM-008 — Access

**Scenario:** Verify that only the Super Admin can edit questionnaires

**Test Steps:**

1. Sign in as Super Admin and open Configuration › Questionnaires › a category › Open  
2. Sign in as the physician and try to open or edit the same questionnaire  
3. Sign in as staff and try the same

### TS-FRM-019 — Access

**Scenario:** Verify that a physician or staff user cannot change a questionnaire by direct link or request

**Test Steps:**

1. As the physician, open the editor by direct link /configuration/questionnaires/<categoryId>/<conditionId>  
2. Send a questionnaire update through the request (API, endpoint TBD)  
3. Repeat as staff

### TS-FRM-020 — Content

**Scenario:** Verify that clinical wording is stored exactly as entered, including punctuation, symbols and accented characters

**Test Steps:**

1. Select "Add question" and enter the text in "Question text"  
2. Select "Save draft" and reopen the questionnaire  
3. Switch to "Patient preview" and read the question

### TS-FRM-021 — Content

**Scenario:** Verify that script or HTML typed in question text is shown as plain text in the builder and to patients

**Test Steps:**

1. Select "Add question" and enter the script-shaped text in "Question text"  
2. Select "Save draft"  
3. Switch to "Patient preview" and read the question

### TS-FRM-009 — Preview & Publish

**Scenario:** Verify that the Super Admin can preview the draft questionnaire as patients see it

**Test Steps:**

1. Switch the right panel from "Edit" to "Patient preview"  
2. Select each step in the Questions panel and read the preview

### TS-FRM-010 — Preview & Publish

**Scenario:** Verify that a preview does not create a visit or store answers

**Test Steps:**

1. In the editor, switch to "Patient preview" and answer every question  
2. Check the physician Visit queue  
3. Check stored visits and answers (DB/API)

### TS-FRM-022 — Preview & Publish

**Scenario:** Verify that saving a draft does not change what patients see

**Test Steps:**

1. In Configuration › Questionnaires › "Infections & Allergies" › Pink eye › Open, change a question and select "Save draft"  
2. As a patient, start a new visit for that condition

### TS-FRM-011 — Preview & Publish

**Scenario:** Verify that publishing creates a new version number and new visits use the new version

**Test Steps:**

1. Note the version badge in the editor and the "Version" column in Configuration › Questionnaires › category  
2. Select "Publish"  
3. Re-read the "Version" column  
4. As a patient, start a new visit

### TS-FRM-024 — Preview & Publish

**Scenario:** Verify that a double click on Publish creates only one new version

**Test Steps:**

1. In Configuration › Questionnaires › "Infections & Allergies" › Pink eye › Open, select "Publish" twice quickly  
2. Read the "Version" column in Configuration › Questionnaires › category (version history once built)

### TS-FRM-025 — Build Questionnaire

**Scenario:** Verify that a form with no questions cannot be published and a form at the maximum number of questions works

**Test Steps:**

1. Delete every editable question with the bin icon (built-in steps remain) and select "Publish"  
2. Read the message shown  
3. Select "Add question", complete one question and select "Publish"  
4. Add questions up to the maximum allowed and select "Publish"  
5. Try to add one question beyond the maximum

### TS-FRM-026 — Content

**Scenario:** Verify that question text at the longest allowed length is stored and shown to the patient in full

**Test Steps:**

1. Enter "Question text" of exactly the maximum allowed length and select "Save draft"  
2. Switch to "Patient preview" and read the question  
3. Select "Publish" and open it as a patient  
4. Enter "Question text" one character over the maximum

### TS-FRM-027 — Answer Outcomes

**Scenario:** Verify that a multiple-choice question enforces its minimum and maximum number of answer options

**Test Steps:**

1. Select "Add question", set "Answer type" to "Multiple choice", keep one answer option and select "Save draft"  
2. Select "Add option" for a second option and select "Save draft"  
3. Add options up to the maximum allowed and select "Save draft"  
4. Try "Add option" one beyond the maximum

### TS-FRM-028 — Build Questionnaire

**Scenario:** Verify that a part-built form is held as a draft and can be continued later

**Test Steps:**

1. Add several questions with answer outcomes (show-if rules once built)  
2. Select "Save draft" and sign out via Profile menu › Sign out without publishing  
3. Sign in again and open the same questionnaire  
4. Note whether the questions and outcomes are held, then finish and select "Publish"

### TS-FRM-029 — Build Questionnaire

**Scenario:** Verify that adding the same question twice is prevented or clearly flagged

**Test Steps:**

1. Select "Add question" and note its "Question text"  
2. Select "Add question" again and enter identical "Question text"  
3. Note whether a duplicate is flagged  
4. Select "Publish" and open the questionnaire as a patient

### TS-FRM-030 — Preview & Publish

**Scenario:** Verify that a form cannot be published while a required setting is missing

**Test Steps:**

1. Complete the questionnaire but leave one answer option's text blank  
2. Select "Publish" and read the message  
3. Note whether the blank field is named  
4. Fill it in and select "Publish"

#### New

### TS-FRM-038 (new) — Answer Outcomes

**Scenario:** Verify that an answer option can restrict a medication chosen from the Medication library and nothing can be chosen while the library is empty

**Pre-Conditions:**

Signed in as Super Admin; questionnaire editor open via Configuration › Questionnaires › "Infections & Allergies" › Pink eye › Open; Configuration › Medication library holds Ofloxacin 0.3% ophthalmic solution

**Test Steps:**

1. Select an editable question and, on an answer option, select "+ Restrict medication"  
2. Open "Select medication" and choose Ofloxacin 0.3% ophthalmic solution  
3. Select "Hide" and read the option  
4. With an empty Medication library, repeat step 1 and open "Select medication"

**Test Data:**

Medication: Ofloxacin 0.3% ophthalmic solution; option "Yes, I wear contact lenses"

**Expected Result:**

1. A medication restriction is added to the option  
2. Only Medication library entries are offered  
3. The restriction is collapsed or removed and the option keeps its outcome  
4. No medication can be chosen and an empty message is shown

**Priority:** P2 · **Milestone:** M1

### TS-FRM-036 (new) — Build Questionnaire

**Scenario:** Verify that Add question places the new question in the section chosen in the section select and the section and step counts update

**Pre-Conditions:**

Signed in as Super Admin; questionnaire editor open via Configuration › Questionnaires › "Infections & Allergies" › Pink eye › Open

**Test Steps:**

1. Read the step count in the Questions heading and under each section  
2. Choose "Treatment" in the section select and select "Add question"  
3. Read where the new question appears and the counts  
4. Move the new question up until it reaches the top of the section

**Test Data:**

Condition: Pink eye (Infections & Allergies); question "Which eye is affected?"

**Expected Result:**

1. Counts match the steps listed  
2. The new question is added under "Treatment"  
3. The Treatment count and the total step count each increase by one  
4. The question cannot move above a locked built-in step or out of its section

**Priority:** P2 · **Milestone:** M1

### TS-FRM-037 (new) — Build Questionnaire

**Scenario:** Verify that the questionnaire editor shows Unsaved changes after an edit and warns before leaving without saving

**Pre-Conditions:**

Signed in as Super Admin; questionnaire editor open via Configuration › Questionnaires › "Infections & Allergies" › Pink eye › Open

**Test Steps:**

1. Change the "Question text" of an editable question  
2. Read the header next to the version badge  
3. Select the "Questionnaires" breadcrumb  
4. Cancel the leave-page prompt  
5. Select "Save draft" and select the breadcrumb again

**Test Data:**

Condition: Pink eye; new text "How long has your eye been red?"

**Expected Result:**

1. The edit is shown in the editor  
2. "Unsaved changes" is shown  
3. A leave-page prompt blocks navigation  
4. The editor stays open with the edit intact  
5. After saving, navigation happens with no prompt

**Priority:** P2 · **Milestone:** M1

### TS-FRM-039 (new) — Build Questionnaire

**Scenario:** Verify that a category's questionnaire list shows each condition's question count, outcomes and version correctly and Open leads to its editor

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Questionnaires open

**Test Steps:**

1. Select the "Infections & Allergies" category row  
2. Read the Pink eye row: Concern, Questions, Outcomes, Version, Last change, Updated by, Updated on  
3. Select "Open"  
4. Count the editable questions and locked built-in steps in the Questions panel  
5. Select the category in the breadcrumb

**Test Data:**

Category: Infections & Allergies; condition: Pink eye (never published)

**Expected Result:**

1. The category's conditions are listed with Add condition available  
2. Version shows "Not published" for a never-published questionnaire  
3. The editor opens with breadcrumb Questionnaires › Infections & Allergies › Pink eye  
4. The Questions count on the list matches the editable questions and built-in steps in the editor  
5. The breadcrumb returns to the category list

**Priority:** P2 · **Milestone:** M1

## 11 Condition Catalogue — 52 updated, 6 new

#### Updated

### TS-CAT-001 — Manage Conditions

**Scenario:** Verify that the user can add a condition with a name and category, saved as a draft that appears on the website only when published

**Test Steps:**

1. Open Configuration › Conditions and select "Add condition"  
2. Enter "Condition name" and choose "Category", then select "Add condition"  
3. In the condition editor select "Save draft"  
4. Check the website  
5. Select "Publish" and check the website again

### TS-CAT-002 — Manage Conditions

**Scenario:** Verify that the user can edit an existing condition and the published change appears on the website without a release

**Test Steps:**

1. Open Configuration › Conditions › "Edit Yeast infection"  
2. Under "Listing & pricing" change "Condition name"  
3. Select "Save draft" and check the website  
4. Select "Publish" and check the website

### TS-CAT-026 — Conditions List

**Scenario:** Verify that the Conditions list can be searched by name or synonym, filtered by category and status, and sorted

**Test Steps:**

1. Open Configuration › Conditions  
2. In "Search conditions" enter a name, then a search synonym  
3. Choose a category in "All categories"  
4. Select each status chip: "All", "Live", "Coming soon", "Archived"  
5. Sort by a column header

### TS-CAT-027 — Condition Status

**Scenario:** Verify that a Live condition is offered on the website and a visit can be started

**Pre-Conditions:**

UTI set to Status "Live" and published (Configuration › Conditions › "Edit UTI")

### TS-CAT-029 — Condition Status

**Scenario:** Verify that an Archived condition is no longer shown to patients in listings, search or by direct link

**Pre-Conditions:**

Cold sores set to Status "Archived" and published (Configuration › Conditions › "Edit Cold sores" › "Listing & pricing")

### TS-CAT-030 — Condition Status

**Scenario:** Verify that a condition with no red or yellow flags can be set Live

**Test Steps:**

1. Open Configuration › Conditions › "Edit <condition>"  
2. Under "Listing & pricing" set "Status" to "Live"  
3. Select "Publish"  
4. Check the website

### TS-CAT-031 — Condition Status

**Scenario:** Verify the status transitions between Live, Coming soon and Archived and which are allowed

**Test Steps:**

1. In Configuration › Conditions › "Edit <condition>" › "Listing & pricing", set "Status" Live → Coming soon → Live, selecting "Publish" each time  
2. Set "Status" Live → Archived and select "Publish"  
3. Set the archived condition to "Coming soon", select "Save draft" then "Publish"  
4. Set it to "Live" and select "Publish"

### TS-CAT-032 — Manage Conditions

**Scenario:** Verify the required fields for saving a condition draft and for publishing it as Live

**Test Steps:**

1. Open Configuration › Conditions › "Add condition", leave "Condition name" empty and select "Add condition"  
2. Enter a name, leave "Category" empty and select "Add condition"  
3. Enter name and category and select "Add condition"; in the editor select "Save draft"  
4. Set "Status" to "Live" and select "Publish" with no Price, no published questionnaire (Configuration › Questionnaires) and no medication under "Medications shown on the website"  
5. Add the price, publish the questionnaire, add a medication, then select "Publish"

### TS-CAT-033 — Manage Conditions

**Scenario:** Verify the condition name field with whitespace, very long text, special characters and a duplicate name

**Test Steps:**

1. Open Configuration › Conditions › "Add condition"  
2. Enter each name in "Condition name", choose a category and select "Add condition": spaces only; 200 characters; "Skin – rash & itch's"; an existing name

### TS-CAT-034 — Manage Conditions

**Scenario:** Verify that two users editing the same condition at once do not silently overwrite each other

**Test Steps:**

1. In both sessions open Configuration › Conditions › "Edit <condition>"  
2. Both change "Description"  
3. Both select "Save draft"

### TS-CAT-004 — Condition Pricing

**Scenario:** Verify that each condition has a new-visit price set in the condition editor, starting at $39.99 for acute conditions

**Test Steps:**

1. Open Configuration › Conditions › "Edit UTI"  
2. Under "Listing & pricing" read "Price"  
3. Change "Price" and select "Save draft"

### TS-CAT-005 — Condition Pricing

**Scenario:** Verify that a visit started before a price change is charged the price shown when it was started

**Test Steps:**

1. Start and submit a visit  
2. In Configuration › Conditions › "Edit UTI" change "Price" to 44.99 and select "Publish"  
3. Approve the visit and read the charge  
4. Start a new visit for the same condition and read the price shown

### TS-CAT-006 — Condition Pricing

**Scenario:** Verify how the price field handles zero, negative, non-numeric and three-decimal values

**Test Steps:**

1. Open Configuration › Conditions › "Edit <condition>"  
2. In "Price" enter 0.00, then -5, then "abc", then 39.999  
3. Select "Save draft" each time

### TS-CAT-036 — Condition Pricing

**Scenario:** Verify that a price change applies on the website without a release

**Test Steps:**

1. In Configuration › Conditions › "Edit Cold sores" change "Price" and select "Publish"  
2. Reload the condition page as a visitor

### TS-CAT-037 — Condition Pricing

**Scenario:** Verify that no tiered or discounted return-visit price can be set or is shown

**Test Steps:**

1. Open Configuration › Conditions › "Edit UTI"  
2. Check "Listing & pricing" and "Visit rules" for any tier or return-visit price field  
3. As the returning patient, start a visit and read the price

### TS-CAT-039 — Map to Form

**Scenario:** Verify that only medications linked to a condition are offered for it

**Pre-Conditions:**

Configuration › Conditions › "Edit UTI" › "Medications shown on the website" lists nitrofurantoin and fosfomycin; published

### TS-CAT-040 — Map to Form

**Scenario:** Verify that only medications from Dr. Perez's per-condition list can be linked and the ScriptSure catalogue is not offered as the list

**Pre-Conditions:**

Signed in as Super Admin; medications exist in Configuration › Medication library

**Test Steps:**

1. Open Configuration › Conditions › "Edit <condition>"  
2. Under "Medications shown on the website" select "Add medication"  
3. Search for a medication not in the library

### TS-CAT-041 — Map to Form

**Scenario:** Verify that a returning patient within the simplified return period gets the return questionnaire and otherwise the full intake

**Pre-Conditions:**

Configuration › Conditions › "Edit UTI" › "Visit rules": "Simplified return visit within" 12 months; published

### TS-CAT-042 — Map to Form

**Scenario:** Verify that a condition cannot be published as Live without a linked, published questionnaire, while Draft and Coming soon conditions may have none

**Test Steps:**

1. In Configuration › Conditions › "Edit Motion sickness" set "Status" to "Live" and select "Publish"  
2. Set "Status" to "Coming soon" and select "Save draft"  
3. Publish its questionnaire in Configuration › Questionnaires, then set "Live" and select "Publish"

### TS-CAT-009 — Patient Content

**Scenario:** Verify that the user can edit a condition's patient-facing description and the published text appears on the condition page exactly as entered, without a release

**Test Steps:**

1. In Configuration › Conditions › "Edit UTI" › "Patient-facing content" edit "Description"  
2. Select "Publish"  
3. Open the condition page as a visitor

### TS-CAT-010 — Patient Content

**Scenario:** Verify that a controlled (Schedule II–V) medication cannot be added to a condition or the medication library

**Test Steps:**

1. In Configuration › Conditions › "Edit <condition>" › "Medications shown on the website" select "Add medication" and pick alprazolam 0.5 mg  
2. In Configuration › Medication library select "Add medication", enter alprazolam 0.5 mg and select "Add medication"

### TS-CAT-043 — Patient Content

**Scenario:** Verify that the user can choose which medications are shown on the website and set their order

**Test Steps:**

1. In Configuration › Conditions › "Edit UTI" › "Medications shown on the website", hide one medication  
2. Reorder the other two  
3. Select "Publish" and open the condition page

### TS-CAT-046 — Patient Content

**Scenario:** Verify that script or HTML in a condition name or description is shown as text on the website

**Test Steps:**

1. In Configuration › Conditions › "Edit <condition>" › "Patient-facing content" enter the text in "Description" and select "Publish"  
2. Open the condition page

### TS-CAT-012 — Visit Rules

**Scenario:** Verify that the user can set the period within which a returning patient gets the shorter return questionnaire

**Test Steps:**

1. Open Configuration › Conditions › "Edit UTI" › "Visit rules"  
2. Enter 12 in "Simplified return visit within … months"  
3. Select "Save draft", then "Publish"

### TS-CAT-013 — Visit Rules

**Scenario:** Verify that the user can set a recurrence limit as a number of visits within a window, or leave it empty

**Test Steps:**

1. In Configuration › Conditions › "Edit UTI" › "Visit rules" set "Recurrence limit" 3 visits in 12 months and select "Save draft"  
2. In Configuration › Conditions › "Edit Acne" clear "Recurrence limit" and select "Save draft"

### TS-CAT-048 — Visit Rules

**Scenario:** Verify that a condition without required photos skips the photo step and one with them shows the configured photos and guidance

**Pre-Conditions:**

Cold sores: "Clinical photos required" on; UTI: off (Configuration › Conditions › Edit › "Visit rules"); both published

### TS-CAT-049 — Visit Rules

**Scenario:** Verify the simplified return period boundary at 12 months

**Pre-Conditions:**

Configuration › Conditions › "Edit UTI" › "Visit rules": "Simplified return visit within" 12 months; published

### TS-CAT-050 — Visit Rules

**Scenario:** Verify that a recurrence threshold set to Red sends the patient to the In-Person Care Recommendation at Submit, is not charged, and shows no system error

**Pre-Conditions:**

Configuration › Conditions › "Edit BV" › "Visit rules": "Recurrence limit" 2 visits in 12 months; published

### TS-CAT-051 — Visit Rules

**Scenario:** Verify that an empty recurrence limit applies no limit

**Pre-Conditions:**

Configuration › Conditions › "Edit Acne" › "Visit rules": "Recurrence limit" left empty; published

### TS-CAT-052 — Visit Rules

**Scenario:** Verify how zero, negative and non-numeric values are handled for photo count, return period and recurrence limit

**Test Steps:**

1. Open Configuration › Conditions › "Edit <condition>" › "Visit rules"  
2. Enter 0, -1 and "abc" in "Simplified return visit within … months" and in both "Recurrence limit" fields  
3. Select "Save draft" each time

### TS-CAT-053 — Visit Rules

**Scenario:** Verify that visit-rule changes apply to new visits after publishing without a release

**Test Steps:**

1. In Configuration › Conditions › "Edit Cold sores" › "Visit rules" turn off "Clinical photos required" and select "Publish"  
2. Start a new visit  
3. Continue the visit already in progress

**Test Data:**

Cold sores: "Clinical photos required" on → off

### TS-CAT-014 — Search Terms

**Scenario:** Verify that the user can add a search term to a condition and a website search for it returns the condition

**Test Steps:**

1. In Configuration › Conditions › "Edit UTI" › "Patient-facing content" type the term in "Search synonyms", select "Add", then "Publish"  
2. As a visitor, search the word

### TS-CAT-015 — Search Terms

**Scenario:** Verify that a removed search term no longer returns the condition

**Test Steps:**

1. In Configuration › Conditions › "Edit UTI" › "Search synonyms" remove the term and select "Publish"  
2. Search for it on the website

### TS-CAT-055 — Search Terms

**Scenario:** Verify that a search term change applies only once published and without a release

**Test Steps:**

1. In Configuration › Conditions › "Edit <condition>" › "Search synonyms" add the term and select "Save draft"  
2. Search for it on the website  
3. Select "Publish" and search again

### TS-CAT-056 — Search Terms

**Scenario:** Verify that a duplicate search term on the same condition is blocked and a term shared by two conditions returns both

**Test Steps:**

1. In Configuration › Conditions › "Edit Yeast infection" › "Search synonyms" add "itching"  
2. Add "Itching " (other case, trailing space) again  
3. In Configuration › Conditions › "Edit Eczema" add "itching" and select "Publish"  
4. Search "itching" on the website

### TS-CAT-057 — Search Terms

**Scenario:** Verify that a search term with script-shaped text is stored and searched as text

**Test Steps:**

1. In Configuration › Conditions › "Edit <condition>" › "Search synonyms" add the term and select "Publish"  
2. Search the website for it

### TS-CAT-017 — Medication Library

**Scenario:** Verify that the user can edit a medication and change the order of a condition's medications

**Test Steps:**

1. In Configuration › Medication library open a medication, change "Default directions" and save  
2. In Configuration › Conditions › "Edit <condition>" › "Medications shown on the website" reorder the medications and select "Publish"  
3. Start a visit for the condition

### TS-CAT-018 — Medication Library

**Scenario:** Verify that the user can link a medication to its conditions and it is offered for each linked condition

**Test Steps:**

1. In Configuration › Conditions › "Edit UTI" › "Medications shown on the website" select "Add medication" and pick fosfomycin 3 g; select "Publish"  
2. Repeat for Cystitis  
3. Start a visit for each

### TS-CAT-058 — Medication Library

**Scenario:** Verify that a deactivated medication is no longer offered for new visits

**Test Steps:**

1. In Configuration › Medication library deactivate cephalexin 500 mg  
2. Start a UTI visit

### TS-CAT-059 — Medication Library

**Scenario:** Verify that the library lists each medication's details and can be searched by medication or generic name

**Test Steps:**

1. Open Configuration › Medication library  
2. In "Search medications" search a brand name, then a generic name

### TS-CAT-060 — Medication Library

**Scenario:** Verify what NDC look-up fills in and how a missing or discontinued NDC is handled once confirmed

**Test Steps:**

1. Open Configuration › Medication library › "Add medication"  
2. Enter a valid NDC in the NDC row  
3. Enter an unknown NDC  
4. Enter a discontinued NDC

### TS-CAT-062 — Medication Library

**Scenario:** Verify how quantity, refills and duration handle zero, negative and non-numeric values

**Test Steps:**

1. Open Configuration › Medication library › "Add medication"  
2. Enter 0, -1 and "abc" in "Dispense", "Refills" and "Duration"  
3. Select "Add medication" each time

### TS-CAT-020 — Categories

**Scenario:** Verify that the user can add and rename a category and the list shows each category's condition count and last change by whom and when

**Test Steps:**

1. Open Configuration › Questionnaires and select "Add category"  
2. Enter "Category name" and save  
3. Select "Rename <category>" and save the new name  
4. Read the Categories list

### TS-CAT-064 — Categories

**Scenario:** Verify that moving a condition to another category or subcategory updates website navigation without a release

**Test Steps:**

1. In Configuration › Conditions › "Edit Cold sores" › "Listing & pricing" change "Category" and select "Publish"  
2. Browse both categories on the website

### TS-CAT-023 — Catalogue Access

**Scenario:** Verify that only the confirmed roles can change the condition catalogue, in the screen and by direct request

**Test Steps:**

1. As each role, open Configuration › Conditions  
2. As physician and staff, try to save a change by direct request

### TS-CAT-066 — Catalogue Access

**Scenario:** Verify that a session expiring mid-edit leaves no half-saved or published change

**Test Steps:**

1. In Configuration › Conditions › "Edit <condition>" edit "Description" without saving  
2. Let the session expire  
3. Sign in again and open the condition

### TS-CAT-068 — Condition Pricing

**Scenario:** Verify that a condition price is accepted at its lowest and highest allowed values and refused outside them

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Conditions › "Edit <condition>" open at "Listing & pricing"

**Test Steps:**

1. Set "Price" one cent below the lowest allowed value and select "Save draft"  
2. Set it to exactly the lowest allowed value and save  
3. Set it to exactly the highest allowed value and save  
4. Set it one cent above the highest and save  
5. Set it to zero and to a negative value

### TS-CAT-069 — Manage Conditions

**Scenario:** Verify that a condition name at the longest allowed length is stored and shown to patients in full

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Conditions open

**Test Steps:**

1. Select "Add condition", enter a "Condition name" of exactly the maximum length, choose a category and select "Add condition"  
2. Reopen it with "Edit" and read the saved name  
3. Open the public website and read how the condition appears  
4. Try a name one character over the maximum

### TS-CAT-070 — Conditions List

**Scenario:** Verify that the catalogue reads correctly with no conditions, one condition and a full list

**Pre-Conditions:**

Signed in as Super Admin on a test environment

**Test Steps:**

1. Set every condition's "Status" to "Archived" and publish; open Configuration › Conditions and the public website  
2. Set exactly one condition to "Live" and publish; reload both  
3. Set the full set to "Live" and publish; reload both  
4. Compare the website list with the Conditions list each time

### TS-CAT-071 — Manage Conditions

**Scenario:** Verify that creating a second condition with the same name is prevented or clearly flagged

**Pre-Conditions:**

Signed in as Super Admin; at least one condition exists in Configuration › Conditions

**Test Steps:**

1. Note the name of an existing condition  
2. Select "Add condition", enter the identical "Condition name", choose a category and select "Add condition"  
3. Read the message shown  
4. Repeat with the name in another letter case and with a trailing space

### TS-CAT-074 — Manage Conditions

**Scenario:** Verify that a part-created condition is held as a draft and is not visible to patients

**Pre-Conditions:**

Signed in as Super Admin

**Test Steps:**

1. Open Configuration › Conditions › "Add condition", enter name and category and select "Add condition"  
2. Fill only some editor fields and select "Save draft"; do not publish  
3. Sign out and look for the condition on the website  
4. Sign in, open the condition with "Edit", finish it and select "Publish"

### TS-CAT-076 — Medication Library

**Scenario:** Verify that a condition with no medications mapped and one with the maximum mapped both behave correctly

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Conditions › "Edit <condition>" open at "Medications shown on the website"

#### New

### TS-CAT-083 (new) — Visit Rules

**Scenario:** Verify that a recurrence limit with only one of its two values filled is refused

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Conditions › "Edit UTI" open at "Visit rules"

**Test Steps:**

1. In "Recurrence limit" enter 3 visits and leave months empty; select "Save draft"  
2. Clear visits, enter 12 months; select "Save draft"  
3. Enter 3 visits in 12 months; select "Save draft"

**Test Data:**

UTI: 3 visits; 12 months

**Expected Result:**

1. Visits without months is refused and the empty field is pointed out  
2. Months without visits is refused  
3. A complete limit saves

**Priority:** P2 · **Milestone:** M1

### TS-CAT-081 (new) — Categories

**Scenario:** Verify that a new category can be created from the Add condition dialog and is then available everywhere categories are listed

**Pre-Conditions:**

Signed in as Super Admin

**Test Steps:**

1. Open Configuration › Conditions › "Add condition"  
2. Open "Category" and choose "Add new category"  
3. Enter the category name and confirm  
4. Enter "Condition name" and select "Add condition"  
5. Open the "All categories" filter and Configuration › Questionnaires

**Test Data:**

Category: "Eye & Vision"; condition: "Dry eye"

**Expected Result:**

1. The new category is created and selected for the condition  
2. The condition saves under it  
3. The category appears in the "All categories" filter and in the Questionnaires Categories list with 1 condition

**Priority:** P2 · **Milestone:** M1

### TS-CAT-082 (new) — Categories

**Scenario:** Verify that a category cannot be added or renamed with an empty or duplicate name

**Pre-Conditions:**

Signed in as Super Admin; category "Infections & Allergies" exists

**Test Steps:**

1. Open Configuration › Questionnaires › "Add category"  
2. Leave "Category name" empty and save  
3. Enter "Infections & Allergies" and save  
4. Enter " infections & allergies " and save  
5. Select "Rename Infections & Allergies", clear the name and save

**Test Data:**

Existing: "Infections & Allergies"

**Expected Result:**

1. An empty name is refused  
2. An exact duplicate is refused  
3. A case or spacing variant is treated as a duplicate  
4. Rename to an empty name is refused and the original name is kept

**Priority:** P3 · **Milestone:** M1

### TS-CAT-084 (new) — Medication Library

**Scenario:** Verify that a medication cannot be saved without Strength or Form

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Medication library

**Test Steps:**

1. Select "Add medication"  
2. Enter "Name", leave "Strength" empty, choose a "Form" and select "Add medication"  
3. Enter "Strength", clear "Form" and select "Add medication"  
4. Fill both and select "Add medication"

**Test Data:**

Name: Fluconazole; Strength: 150 mg; Form: Tablet

**Expected Result:**

1. "Strength*" and "Form*" are marked required  
2. Without Strength the medication is not saved and the field is pointed out  
3. Without Form it is not saved and the field is pointed out  
4. With both it saves and appears in the library

**Priority:** P2 · **Milestone:** M1

### TS-CAT-085 (new) — Medication Library

**Scenario:** Verify that a medication can hold several NDC rows and a row can be removed before saving

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Medication library

**Test Steps:**

1. Select "Add medication"  
2. Fill the first NDC row (Variant, NDC, Labeler)  
3. Select "Add NDC" and fill a second row  
4. Select "Remove NDC" on the second row  
5. Add a second row again, fill Name, Strength and Form, and select "Add medication"  
6. Open the saved medication

**Test Data:**

Variant 1: 30-count bottle, NDC 00000-0001-30, Labeler Northbridge Pharma; Variant 2: 90-count bottle, NDC 00000-0001-90 (synthetic)

**Expected Result:**

1. Each NDC row has Variant, NDC and Labeler  
2. "Add NDC" adds a row and "Remove NDC" removes only that row  
3. Both saved NDC rows are kept on the medication

**Priority:** P2 · **Milestone:** M1

### TS-CAT-086 (new) — Medication Library

**Scenario:** Verify the empty states when the medication library has no medications

**Pre-Conditions:**

Signed in as Super Admin; the Medication library is empty

**Test Steps:**

1. Open Configuration › Medication library  
2. Open Configuration › Conditions › "Edit <condition>"  
3. Read "Medications shown on the website"  
4. Select "Add medication" and search

**Test Data:**

Condition: Pink eye

**Expected Result:**

1. The library shows "No medications yet"  
2. The condition table shows "No prescription medications for this visit type."  
3. The picker shows "No medications found." and nothing can be added

**Priority:** P3 · **Milestone:** M1

## 13 Rules Configurations — 22 updated, 7 new

#### Updated

### TS-RUL-028 — Hard Stops

**Scenario:** Verify that a visitor stopped by a published rule leaves no stored data and no case

**Test Steps:**

1. Complete eligibility on the website as a 16-year-old  
2. Open Patients and search "Lucas Ferreira" in Search patients  
3. Use the header Search patients (Ctrl K) for the email  
4. Check the database for the visitor

### TS-RUL-024 — Rules Access

**Scenario:** Verify that the Super Admin can edit hard-stop and flag rules and a Physician cannot, including by direct request

**Test Steps:**

1. Open Configuration › Questionnaires and select the category that holds UTI  
2. On the UTI row select Open  
3. As Super Admin, set one answer option's outcome to "Hard stop" and another to "Red flag", then Save draft and Publish  
4. Sign in as the Physician and try the same through Configuration › Questionnaires  
5. As the Physician, send the save and publish requests directly  
6. Repeat steps 4–5 as Staff

### TS-RUL-032 — Flag Rules

**Scenario:** Verify that a condition can be published with no red or yellow flag rules

**Test Steps:**

1. Open Configuration › Questionnaires and select the category that holds Seasonal Allergies  
2. On the Seasonal Allergies row select Open  
3. Confirm every answer option outcome is "Green, no flag"  
4. Select Publish  
5. Submit a visit for that condition on the website

### TS-RUL-033 — Flag Rules

**Scenario:** Verify that flag-rule changes stay in draft until published as a new questionnaire version and then apply to visits started after publishing

**Test Steps:**

1. Open Configuration › Questionnaires and select the category that holds UTI  
2. On the UTI row select Open  
3. Set an answer option's outcome to "Yellow flag" and select Save draft  
4. Start and submit a visit choosing that answer  
5. Select Publish  
6. Start and submit a new visit with the same answer

### TS-RUL-012 — State Lists

**Scenario:** Verify that a state added to the restricted list stops visitors at the first eligibility step and removing it lets them pass from the next published version

**Test Steps:**

1. Open Configuration › Eligibility  
2. In Async-restricted states, add "Iowa (IA)" and select Publish  
3. Start eligibility on the website from Iowa  
4. Remove Iowa from Async-restricted states and select Publish  
5. Start eligibility again

### TS-RUL-013 — State Lists

**Scenario:** Verify that a per-condition state block stops that condition only, and can be removed

**Test Steps:**

1. Open Configuration › Eligibility  
2. Under Per-condition state blocks, choose "UTI" in Choose a condition and select Add rule  
3. Add Alabama to the rule and select Publish  
4. Start UTI from Alabama on the website  
5. Start Acne from Alabama  
6. Remove the rule and select Publish

### TS-RUL-014 — State Lists

**Scenario:** Verify that the launch-state list is maintained separately and changing it never changes who can be seen

**Test Steps:**

1. Open Configuration › Eligibility  
2. In Launch & marketing states, add Wisconsin and select Publish  
3. Read Async-restricted states  
4. Remove Ohio from Launch & marketing states and select Publish  
5. Start eligibility on the website from Ohio

### TS-RUL-042 — State Lists

**Scenario:** Verify that all Eligibility-tab lists are saved as one draft and applied together on publish, and the tab shows the published version

**Test Steps:**

1. Open Configuration › Eligibility  
2. Add Iowa to Async-restricted states  
3. Under Per-condition state blocks, choose UTI, select Add rule and add Alabama  
4. Select Save draft  
5. Check the website  
6. Select Publish  
7. Reopen the tab, read the version badge and check the website

### TS-RUL-044 — State Lists

**Scenario:** Verify that state lists can be edited only by the roles the agreed permissions allow

**Test Steps:**

1. As each role, open Configuration › Eligibility, change Async-restricted states and select Publish  
2. As Staff, send the publish request directly

### TS-RUL-045 — Rejection Library

**Scenario:** Verify that rejection messages list with condition, reason, wording and last updated by/when, filtered by condition and searched by wording

**Test Steps:**

1. Open Configuration › Rejection library  
2. Select UTI in the condition list on the left  
3. Type "in-person evaluation" in Search reasons or messages

### TS-RUL-068 — Rejection Library

**Scenario:** Verify that no rejection message invites a free-text reply and each points the patient to portal message topics

**Test Steps:**

1. Open Configuration › Rejection library and type "you may reply" in Search reasons or messages  
2. Read the closing sentence of each message  
3. Reject a visit and read the message in the patient portal

### TS-RUL-050 — Content Libraries

**Scenario:** Verify that a template with an unknown variable cannot be saved

**Test Steps:**

1. Open Configuration › Messaging › Content libraries and select New template  
2. Enter a Title and type {patient_nickname} in Message  
3. Select Save  
4. Replace it with {Patient_Name} and select Save

### TS-RUL-069 — Content Libraries

**Scenario:** Verify that a template has one body and its course details are filled from the visit at send time, with no per-course variants

**Test Steps:**

1. Open Configuration › Messaging › Content libraries and open "Treatment started"  
2. Look for variants  
3. Approve a 3-day course visit and a 7-day course visit  
4. Read the message each patient receives

### TS-RUL-052 — Content Libraries

**Scenario:** Verify that a content change applies to messages created after it and already sent messages are unchanged

**Test Steps:**

1. Open Configuration › Messaging › Content libraries, edit the template and select Save  
2. Trigger it again  
3. Reopen the earlier reply

### TS-RUL-053 — Content Libraries

**Scenario:** Verify that script or HTML in a template body is shown as plain text to the patient

**Test Steps:**

1. Open Configuration › Messaging › Content libraries, select New template and save a Message containing the script-shaped text  
2. Trigger the template  
3. Open the reply in the patient portal and email

### TS-RUL-020 — FAQ

**Scenario:** Verify that the FAQ can be edited and saved as a draft or published, and only the published version shows on the website

**Test Steps:**

1. Open Configuration › FAQ and read the version badge  
2. Edit a question's Answer and select Save draft  
3. Open the website FAQ  
4. Select Publish and reopen the website FAQ

### TS-RUL-054 — FAQ

**Scenario:** Verify that the FAQ can be previewed before publishing and version history lists each published version with who and when

**Test Steps:**

1. Open Configuration › FAQ, edit an answer and select Preview  
2. Select Publish  
3. Select Version history  
4. Restore version 1

### TS-RUL-022 — Non-Controlled Only

**Scenario:** Verify that a DEA Schedule II–V medication cannot be added to the medication library or any condition list, while a non-controlled one can

**Test Steps:**

1. Open Configuration › Medication library and select Add medication  
2. Enter Name, Strength and Form for each Schedule II–V medication and select Add medication  
3. Open Configuration › Conditions, select Edit on a condition, and under Medications shown on the website select Add medication and search each  
4. Add nitrofurantoin through Add medication

### TS-RUL-057 — Hard Stops

**Scenario:** Verify that a minimum-age hard stop is applied exactly on the patient's birthday

**Test Steps:**

1. Open Configuration › Questionnaires, open a questionnaire and select the built-in step "What is your date of birth?" to look for the minimum age  
2. Start a visit as a patient one day short of 18 and note the outcome  
3. Repeat as a patient whose birthday is today  
4. Repeat as a patient one day past the birthday

### TS-RUL-061 — Count-Based Flags

**Scenario:** Verify that a rolling look-back window counts the right visits across the daylight saving changes

**Test Steps:**

1. Open Configuration › Conditions and select Edit on the condition  
2. Under Visit rules, note the Recurrence limit values  
3. Seed visits dated just inside and just outside the window  
4. Submit a new visit and check which prior visits were counted  
5. Repeat with the window spanning both daylight saving change dates

### TS-RUL-064 — Content Libraries

**Scenario:** Verify that a part-configured rule is not live until it is deliberately activated

**Test Steps:**

1. Open Configuration › Questionnaires and select the category that holds UTI  
2. On the UTI row select Open  
3. Set an answer option's outcome to "Red flag" and select Save draft (do not Publish)  
4. Sign out from the Profile menu › Sign out  
5. Submit a visit that would trigger the flag if it were live  
6. Sign in again, reopen the questionnaire and read the saved outcome

### TS-RUL-065 — State Lists

**Scenario:** Verify that a state list leaving no allowed state cannot be published, and one allowing every state stops no one wrongly

**Test Steps:**

1. Open Configuration › Eligibility  
2. Add all 50 states to Async-restricted states and select Publish  
3. Check the published list and an eligibility check from Ohio  
4. Remove every state from Async-restricted states and select Publish  
5. Repeat the eligibility check from several states

#### New

### TS-RUL-076 (new) — State Lists

**Scenario:** Verify that the Async-restricted states picker lists all 50 states by name and code, updates the count and does not add the same state twice

**Pre-Conditions:**

Signed in as Super Admin; Configuration › Eligibility open with 0 restricted states

**Test Steps:**

1. Open the Async-restricted states picker and read the options  
2. Type "Io" and choose Iowa  
3. Read the count badge and Save draft  
4. Try to add Iowa again  
5. Remove Iowa

**Test Data:**

States: Iowa (IA)

**Expected Result:**

1. The picker lists 50 states, each with name and code  
2. Iowa is added to the list  
3. The badge changes from "0 states" to show 1 state and Save draft becomes available  
4. Iowa cannot be added a second time  
5. The badge returns to "0 states"

**Priority:** P3 · **Milestone:** M1

### TS-RUL-070 (new) — Rejection Library

**Scenario:** Verify that the New reason dialog offers the agreed Category and Level of care options and the Code field cannot be typed in

**Pre-Conditions:**

Signed in as Super Admin

**Test Steps:**

1. Open Configuration › Rejection library  
2. Select New reason  
3. Open the Category list  
4. Open the Level of care list  
5. Try to type in Code

**Test Data:**

Condition: Pink eye

**Expected Result:**

1. The New reason dialog opens with Condition, Reason, Code, Category, Level of care, Message to patient and Active  
2. The dialog stays open  
3. Category lists Safety concern, Prescribing limitation, Clinical judgment, Informational and Administrative  
4. Level of care lists Emergency department, Urgent care, Primary care, Specialist and OB/GYN  
5. Code is read-only

**Priority:** P2 · **Milestone:** M1

### TS-RUL-071 (new) — Rejection Library

**Scenario:** Verify that a rejection reason cannot be saved without a Reason or a Message to patient

**Pre-Conditions:**

Signed in as Super Admin; New reason dialog open

**Test Steps:**

1. Leave Reason and Message to patient empty and select Save  
2. Enter Reason only and select Save  
3. Clear Reason, enter Message to patient only and select Save  
4. Select Cancel

**Test Data:**

Reason: "Symptoms need in-person exam"; Message: "Your symptoms need an in-person exam. Please visit an urgent care clinic today."

**Expected Result:**

1. Save is refused and each empty required field is marked  
2. Save is refused while Message to patient is empty  
3. Save is refused while Reason is empty  
4. Cancel closes the dialog and nothing is added (the condition count is unchanged)

**Priority:** P2 · **Milestone:** M1

### TS-RUL-072 (new) — Rejection Library

**Scenario:** Verify that an inactive rejection reason stays in the library, is separated by the Status filter and is not offered when rejecting

**Pre-Conditions:**

Signed in as Super Admin; two Pink eye reasons, one with Active on and one with Active off

**Test Steps:**

1. Open Configuration › Rejection library and select Pink eye  
2. Set the Status filter to each value in turn  
3. Set All categories to Safety concern  
4. As the Physician, reject a Pink eye visit and read the reasons offered

**Test Data:**

Reasons: "Vision change reported" (Active), "Contact lens wearer" (inactive); category Safety concern

**Expected Result:**

1. Both reasons are listed under Pink eye with the count 2  
2. The Status filter shows only the reasons matching its value  
3. The category filter shows only Safety concern reasons  
4. Only the active reason is offered when rejecting

**Priority:** P2 · **Milestone:** M1

### TS-RUL-073 (new) — Content Libraries

**Scenario:** Verify that a new template needs a Title and a Message before Save is available and offers the three Sends as types

**Pre-Conditions:**

Signed in as Super Admin

**Test Steps:**

1. Open Configuration › Messaging › Content libraries and select New template  
2. Check Save with the dialog empty  
3. Open Sends as  
4. Enter a Title only and check Save  
5. Enter a Message and check Save  
6. Select Cancel

**Test Data:**

Title: "Pharmacy delay notice"; Message: "Your prescription is being processed at your pharmacy."

**Expected Result:**

1. The New template dialog opens  
2. Save is unavailable while Title and Message are empty  
3. Sends as lists Automatic reply, Holding message and Emergency screen  
4. Save stays unavailable with only a Title  
5. Save becomes available once both are filled  
6. Cancel closes the dialog and "No templates yet" is still shown

**Priority:** P2 · **Milestone:** M1

### TS-RUL-074 (new) — Content Libraries

**Scenario:** Verify that a message topic needs a Label and appears in Message routing once saved

**Pre-Conditions:**

Signed in as Super Admin; no topics yet

**Test Steps:**

1. Open Configuration › Messaging › Message routing  
2. Select New topic and select Save with Label empty  
3. Enter a Label and a Hint and select Save  
4. Search the label in Search topics and sub-options

**Test Data:**

Label: "Prescription question"; Hint: "Questions about your medication, dose or pharmacy"

**Expected Result:**

1. "No topics yet — Add the first topic patients can pick when they message you." is shown  
2. Save is refused while Label is empty  
3. The topic is saved and listed with its hint  
4. The search finds the topic

**Priority:** P2 · **Milestone:** M1

### TS-RUL-075 (new) — FAQ

**Scenario:** Verify that a Live value inserted in an FAQ answer shows the current setting and updates when the setting changes

**Pre-Conditions:**

Signed in as Super Admin; Review hours Opens 7am and Closes 1am ET

**Test Steps:**

1. Open Configuration › FAQ and select New question  
2. Enter a Question and Answer, then insert Opening time and Closing time from Live value  
3. Select Save, then Preview  
4. Change Opens in Configuration › Review hours › Weekly hours and save  
5. Preview the FAQ again

**Test Data:**

Question: "When are visits reviewed?"; Live values: Opening time, Closing time; new opening time 8am

**Expected Result:**

1. The New question dialog opens  
2. Live value lists Review window, Review days, Opening time, Closing time and Launch states  
3. Preview shows 7am and 1am in place of the live values  
4. The new opening time is saved  
5. Preview shows 8am with no FAQ edit

**Priority:** P2 · **Milestone:** M1

## 14 Provider Onboarding — 21 updated, 3 new

#### Updated

### TS-AUT-022 — Sign In

**Scenario:** Verify that the Provider Portal sign-in page shows Email, Password and a Forgot password link

**Test Steps:**

1. Open the Provider Portal sign-in page (heading "Provider portal")  
2. Read the fields, links and buttons shown  
3. Select "Forgot password?"

### TS-AUT-001 — Sign In

**Scenario:** Verify that an active provider with a correct email and password continues to the second-factor step

**Test Steps:**

1. Open the Provider Portal sign-in page (heading "Provider portal")  
2. Enter the correct email in "Email" and the password in "Password"  
3. Select "Sign in"  
4. Read the next screen (sign-in code step)  
5. Check the address bar

### TS-AUT-003 — Sign In

**Scenario:** Verify that a wrong email or a wrong password does not sign the user in

**Test Steps:**

1. Open the Provider Portal sign-in page (heading "Provider portal")  
2. Enter the correct email in "Email", a wrong password in "Password" and select "Sign in"  
3. Read the message  
4. Enter an email with no account and any password and select "Sign in"  
5. Read the message  
6. Compare the two messages

### TS-AUT-023 — Sign In

**Scenario:** Verify that sign-in is refused when the email or the password field is left blank or holds only spaces

**Test Steps:**

1. Open the Provider Portal sign-in page (heading "Provider portal")  
2. Leave "Email" and "Password" blank and select "Sign in"  
3. Enter only the email and select "Sign in"  
4. Clear it, enter only the password and select "Sign in"  
5. Enter spaces in both fields and select "Sign in"

### TS-AUT-024 — Sign In

**Scenario:** Verify that script or SQL-shaped text in the email and password fields is not executed and does not sign anyone in

**Test Steps:**

1. Open the Provider Portal sign-in page (heading "Provider portal")  
2. Enter script-shaped text in "Email" and select "Sign in"  
3. Enter SQL-shaped text in "Email" and "Password" and select "Sign in"  
4. Read the page

### TS-AUT-027 — Sign Out

**Scenario:** Verify that Sign out is available from the header menu

**Test Steps:**

1. Select the profile button (initials, name and role) at the top right of the header  
2. Read the menu items  
3. Select "Sign out"

### TS-AUT-005 — Sign Out

**Scenario:** Verify that signing out ends the session and Back does not show patient data

**Test Steps:**

1. Open Patients from the top nav  
2. Select a patient row (opens Case review) and note the address  
3. Open the profile menu and select "Sign out"  
4. Press the browser Back button several times  
5. Paste the Case review address and the Patients address directly  
6. Repeat step 5 in a private browsing window

### TS-AUT-002 — Role Access

**Scenario:** Verify that after sign-in a Physician cannot see analytics or the ledger

**Test Steps:**

1. Sign in as the physician  
2. Read the top nav (Dashboard, Visit queue, Messages, Patients, Configuration) and the profile menu for analytics or ledger entries  
3. Paste the analytics and ledger addresses directly  
4. Sign in as the Super Admin and repeat

### TS-AUT-006 — Forgot Password

**Scenario:** Verify that a provider can request a password reset link by email from the sign-in page

**Test Steps:**

1. Open the sign-in page and select "Forgot password?"  
2. Enter the physician email in "Email" and select "Send reset link"  
3. Read the confirmation  
4. Open the mailbox and read the email

### TS-AUT-007 — Forgot Password

**Scenario:** Verify that the same confirmation shows whether or not the account exists

**Test Steps:**

1. On "Reset your password", enter the existing email and select "Send reset link"; read the confirmation  
2. Select "Back to sign in", then "Forgot password?" again  
3. Enter the email with no account and select "Send reset link"; read the confirmation  
4. Compare the two  
5. Check both mailboxes

### TS-AUT-028 — Forgot Password

**Scenario:** Verify that no reset email is sent to a disabled or invited (not yet active) account

**Test Steps:**

1. On "Reset your password", request a reset for the disabled account with "Send reset link"  
2. Request a reset for the invited account (Status "Invited" in Configuration › Team & access)  
3. Read the confirmation each time  
4. Check both mailboxes

### TS-AUT-009 — Set Password

**Scenario:** Verify that an invited user can set a password from the invitation and the account changes from Invited to Active

**Test Steps:**

1. As the Super Admin, open Configuration › Team & access and select "Add user"  
2. Choose User type "Provider", fill First name, Last name, Work email, Mobile, Role "Physician (MD/DO)", Credentials, NPI and Licensed states, then select "Send invite"  
3. Open the invitation email and select the link  
4. Set and confirm a password, then set up the second factor  
5. Check the Status column for the user in Configuration › Team & access  
6. Sign in with the new password

### TS-AUT-051 — Set Password

**Scenario:** Verify that the second factor is set up during activation, right after the password, and the account becomes Active only after both

**Test Steps:**

1. Open the invitation link and set and confirm a password  
2. Read the next screen  
3. Before finishing, check the Status column for the user in Configuration › Team & access as the Super Admin  
4. Choose email or SMS for codes and enter the code sent  
5. Check the Status column again

### TS-AUT-015 — Change Password

**Scenario:** Verify that a signed-in provider can change the password and then sign in only with the new one

**Test Steps:**

1. Open the profile menu and select "Account"  
2. Under Sign-in & security, select "Change password"  
3. Enter the current password, then enter and confirm a new password  
4. Save  
5. Sign in with the old password  
6. Sign in with the new password

### TS-AUT-052 — Change Password

**Scenario:** Verify that a password change signs out all of the user's sessions, including the current one

**Test Steps:**

1. On browser A, open the profile menu › "Account" › "Change password" and change the password  
2. Check browser A  
3. On browser B, open any portal page  
4. Sign in again with the new password and the code

### TS-AUT-016 — Change Password

**Scenario:** Verify that the current password, and no second-factor code, is required before the password changes

**Test Steps:**

1. Open the profile menu › "Account" and select "Change password"  
2. Note whether the current password is asked for  
3. Note whether a second-factor code is asked for  
4. Try to change without it

### TS-AUT-018 — Two-Factor

**Scenario:** Verify that a second factor is required to complete a provider sign-in and no data is shown before the correct code

**Test Steps:**

1. On the sign-in page enter the correct email and password and select "Sign in"  
2. Note whether the sign-in code step is shown  
3. Paste a portal address (e.g. Patients) before entering the code  
4. Enter the correct 6-digit code

### TS-AUT-038 — Two-Factor

**Scenario:** Verify that no setting turns the second factor off

**Test Steps:**

1. As the Super Admin, open the profile menu › "Account" and read Sign-in & security  
2. Open each Configuration tab (Conditions to Audit log) and look for a second-factor setting  
3. Open Configuration › Team & access › "Add user" and read every section  
4. As the physician, open the profile menu › "Account"  
5. Search for any option to disable the second factor

### TS-AUT-044 — Session Timeout

**Scenario:** Verify that the session ends at exactly the stated idle timeout, not earlier or later

**Test Steps:**

1. Sign in and open Patients, then select a patient row  
2. Leave the browser untouched until one minute before the stated timeout, then select a control  
3. Confirm the session is still active  
4. Leave it untouched past the timeout and select a control  
5. Press Back several times

### TS-AUT-045 — Set Password

**Scenario:** Verify that an invitation cannot be used twice and the same person cannot be onboarded twice

**Test Steps:**

1. Set a password from an invitation and sign in  
2. Open the same invitation link again and attempt to set another password  
3. As the Super Admin, open Configuration › Team & access › "Add user" and invite the same Work email again  
4. Count the rows for that person in Configuration › Team & access

### TS-AUT-049 — Sign In

**Scenario:** Verify that a successful password reset ends the 15-minute lock early and a Super Admin has no manual unlock

**Test Steps:**

1. As the Super Admin, open Configuration › Team & access, find the locked user and look for an unlock action on the row  
2. As the locked provider, select "Forgot password?", request a reset with "Send reset link" and set a new password from the link  
3. Sign in with the new password before the 15 minutes have passed

#### New

### TS-AUT-055 (new) — Two-Factor

**Scenario:** Verify that the sign-in code step accepts only a 6-digit numeric code

**Pre-Conditions:**

A Super Admin has entered the correct email and password and is on the sign-in code step

**Test Steps:**

1. Enter 5 digits and submit  
2. Enter letters and symbols  
3. Enter 7 digits  
4. Enter 6 digits and submit

**Test Data:**

Codes: 48213, ab#12x, 4821305, 482130

**Expected Result:**

1. A 5-digit code is not submitted and sign-in does not complete  
2. Letters and symbols are not accepted in the field  
3. No more than 6 digits are kept  
4. A 6-digit code is submitted

**Priority:** P2 · **Milestone:** M1

### TS-AUT-054 (new) — Forgot Password

**Scenario:** Verify that the Reset your password page refuses a blank email and returns to sign-in from Back to sign in

**Pre-Conditions:**

The Provider Portal is reachable; no one is signed in

**Test Steps:**

1. Open the sign-in page and select "Forgot password?"  
2. Read the heading, field and buttons  
3. Leave "Email" blank and select "Send reset link"  
4. Select "Back to sign in"

**Test Data:**

Email: blank

**Expected Result:**

1. "Reset your password" opens  
2. An "Email" field, a "Send reset link" button and a "Back to sign in" link are shown  
3. No reset is requested and a message asks for the email  
4. The sign-in page is shown

**Priority:** P3 · **Milestone:** M1

### TS-AUT-056 (new) — Sign In

**Scenario:** Verify that completing the sign-in code lands the user on Dashboard with a welcome message

**Pre-Conditions:**

An active Super Admin account exists; no one is signed in

**Test Steps:**

1. Open the sign-in page and enter the email and password  
2. Select "Sign in"  
3. Enter the 6-digit sign-in code  
4. Read the page and the toast

**Test Data:**

Super Admin (project-context Test Credentials)

**Expected Result:**

1. The sign-in code step is shown after the password  
2. Dashboard opens after the code  
3. A toast "Welcome back, <name>" is shown  
4. The top nav shows Dashboard, Visit queue, Messages, Patients and Configuration

**Priority:** P2 · **Milestone:** M1

