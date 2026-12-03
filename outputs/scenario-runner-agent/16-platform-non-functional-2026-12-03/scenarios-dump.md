### TS-NFR-001 (row 3) [Encryption |  |  | P1]
D: Verify that the website, Patient Portal, Provider Portal and API are served only over HTTPS
P: The environments are reachable
S: 1. Open each site and check the connection
2. Request each over plain HTTP
3. Record the result
E: 1. Every site is served over HTTPS
2. No content is served over plain HTTP
3. Redirect vs refuse for plain HTTP: TBD (OQ-w6-24)
T: Sites: public website, Patient Portal, Provider Portal, API

### TS-NFR-021 (row 4) [Encryption |  |  | P1]
D: Verify that TLS 1.2 and higher are accepted and TLS 1.1 or lower are refused
P: A TLS scanning tool is available
S: 1. Connect with TLS 1.0, 1.1, 1.2 and 1.3 to each endpoint
2. Record which handshakes succeed
E: 1. TLS 1.0 and 1.1 are refused
2. TLS 1.2 and 1.3 succeed
T: Endpoints: website, Patient Portal, Provider Portal, API

### TS-NFR-002 (row 5) [Encryption |  |  | P1]
D: Verify that every HTTPS response carries a Strict-Transport-Security header
P: The environments are reachable
S: 1. Request pages and API responses from each site
2. Read the response headers
E: 1. Every HTTPS response has the Strict-Transport-Security header
2. max-age and subdomain coverage: TBD (OQ-w6-24)
T: Sites: website, Patient Portal, Provider Portal, API

### TS-NFR-022 (row 6) [Encryption |  |  | P1]
D: Verify that the application connects to the database over SSL
P: Database connection settings can be reviewed with the development team
S: 1. Review the connection configuration
2. Check an active connection reports SSL
E: 1. The application-to-database connection uses SSL
T: Environment: test

### TS-NFR-003 (row 7) [Encryption |  |  | P1]
D: Verify that PHI in the database and uploaded files are encrypted at rest
P: Storage settings can be reviewed with the development team
S: 1. Review database encryption at rest
2. Review server-side encryption on the file storage
3. Check ID, selfie, clinical, bottle photos and lab documents
E: 1. Database encryption at rest is enabled
2. Every uploaded file has server-side encryption
3. Algorithm and key management: TBD (OQ-w6-25)
T: Patient: synthetic patient with all upload types

### TS-NFR-023 (row 8) [Encryption |  |  | P1]
D: Verify that database backups and the read replica are encrypted
P: Backup and replica settings can be reviewed with the development team
S: 1. Review backup encryption
2. Review read-replica encryption
E: 1. Backups are encrypted
2. The read replica is encrypted
3. HIPAA-eligible hosting with a BAA: TBD (OQ-w6-26)
T: Environment: test

### TS-NFR-024 (row 10) [Document Storage |  |  | P1]
D: Verify that no uploaded document is reachable through a public URL or without a valid signed link
P: A patient has uploaded an ID and a clinical photo
S: 1. Copy the document address from a signed link
2. Remove the signature part and request it
3. Request it signed out
E: 1. A request without a valid signed link is refused
2. No document is reachable by a public URL
T: Uploads: ID front, clinical photo

### TS-NFR-004 (row 11) [Document Storage |  |  | P1]
D: Verify that a signed document link stops working 15 minutes after it is generated
P: A physician can open a patient's uploaded document
S: 1. Open the document and copy its signed link
2. Open the link at 14 minutes
3. Open it again just after 15 minutes
E: 1. At 14:00 the file opens
2. After 15 minutes an access error is returned, not the file
3. Behaviour at exactly 15:00 to confirm (OQ-w6-27)
T: Times after generation: 14:00, 15:00, 15:01

### TS-NFR-025 (row 12) [Document Storage |  |  | P1]
D: Verify that a patient cannot obtain a signed link to another patient's document
P: Two patients have uploaded IDs
S: 1. Sign in as the first patient
2. Request a link for the second patient's document by its ID
E: 1. No link is generated
2. An access error is returned and no file
T: Patients: Lena Whitaker and Marcus Bell (synthetic)

### TS-NFR-026 (row 13) [Document Storage |  |  | P1]
D: Verify that each view or download of an ID document or a lab document is recorded in the audit log
P: A patient has an ID and a lab document
S: 1. Open the ID as the physician
2. Download the lab document
3. Open the audit log and find both entries
E: 1. One entry exists for the ID view
2. One entry exists for the lab download
3. Both are in Record access
T: Patient: Lena Whitaker (synthetic)

### TS-NFR-005 (row 14) [Document Storage |  |  | P1]
D: Verify that no Patient Portal or Provider Portal screen offers a delete action for a stored document
P: A patient has a submitted visit with an ID and a condition photo
S: 1. Look for a delete option on stored documents as the patient
2. Repeat as the physician
3. Repeat as staff
E: 1. No delete action is offered for a stored document
2. Removing a photo before submit: TBD (OQ-w6-28)
T: Uploads: ID and condition photo on a submitted visit

### TS-NFR-027 (row 15) [Document Storage |  |  | P2]
D: Verify that file storage keeps earlier versions of a document so an overwritten file can be recovered
P: Storage versioning can be reviewed with the development team
S: 1. Review versioning on the bucket
2. Overwrite a test document
3. Recover the earlier version
E: 1. Versioning is enabled
2. The earlier version can be recovered
3. When an ID or selfie is replaced at re-verification, the earlier image is kept as a prior version
T: Document: synthetic test ID image

### TS-NFR-006 (row 16) [Document Storage |  |  | P1]
D: Verify that stored documents are kept for at least 7 years
P: Retention configuration can be reviewed with the development team
S: 1. Review the retention configuration
2. Confirm no purge removes documents inside 7 years
E: 1. No document inside 7 years can be removed
2. Start point of the period and covered file types: TBD (OQ-w6-30)
T: Retention: at least 7 years

### TS-NFR-040 (row 17) [Document Storage |  |  | P1]
D: Verify the 7-year document retention boundary with seeded documents just inside and at 7 years
P: Test environment where document dates can be seeded and the retention job run on demand (with the development team)
S: 1. Seed an ID image and a clinical photo aged 7 years minus 1 day, and two aged exactly 7 years
2. Run the retention job
3. Request each document through a valid signed link as a permitted user
E: 1. All four documents are still stored and open through a valid signed link
2. The start point of the period and what happens after 7 years are TBD — OQ-w6-30
T: Seeded document ages: 7 years − 1 day; 7 years (synthetic images)

### TS-NFR-008 (row 19) [Card Data |  |  | P1]
D: Verify that card number, expiry and CVC are entered only in the payment processor's secure fields and never sent to Ecura servers
P: A patient is on the card step
S: 1. Inspect the card fields in the browser tools
2. Submit a test card
3. Watch the network requests to Ecura
E: 1. The card fields belong to the processor
2. No request to Ecura contains the card number or CVC
T: Card: test card 4242 4242 4242 4242, 12/30, CVC 123

### TS-NFR-028 (row 20) [Card Data |  |  | P1]
D: Verify that when staff or a provider enters a card for a patient, the processor's secure fields are used
P: Staff can enter a card in the Provider Portal (EPIC-PAY-US-008)
S: 1. Open the card entry in the Provider Portal
2. Inspect the fields
3. Submit a test card and watch the requests
E: 1. The processor fields are used
2. No request to Ecura contains the card number or CVC
T: Card: test card 4242 4242 4242 4242

### TS-NFR-029 (row 21) [Card Data |  |  | P3]
D: Verify that the payment screen states that Ecura Health does not store the card number
P: A patient is on the card step
S: 1. Read the text near the card fields
E: 1. The text reads exactly "Encrypted and processed securely. Ecura Health does not store your card number."
T: Screen: Patient Portal card step

### TS-NFR-007 (row 22) [Card Data |  |  | P1]
D: Verify that screens show a saved card only as brand, last 4 digits and expiry
P: A patient has saved a card
S: 1. Read the card in the Patient Portal
2. Read the card on the physician's case
3. Read the receipt
E: 1. Only "Visa", "4242" and "12/30" are shown
2. The full number and CVC appear nowhere
T: Card: Visa 4242 4242 4242 4242, 12/30

### TS-NFR-030 (row 23) [Card Data |  |  | P1]
D: Verify that no database table, log, audit entry or export contains a full card number or CVC
P: Charges and refunds have been made with a test card
S: 1. Search the database, application logs, audit log and exports for the test card number and CVC with the development team
E: 1. No full card number is found
2. No CVC is found
3. Only token, brand, last 4, expiry (and billing ZIP if collected) are stored
T: Card: 4242 4242 4242 4242, CVC 123

### TS-NFR-031 (row 24) [Card Data |  |  | P1]
D: Verify that charges and refunds use the stored token and Ecura keeps the amount and processor payment reference
P: A visit has been charged and refunded
S: 1. Review the charge and refund records
2. Compare with the processor dashboard
E: 1. Charge and refund were made against the token
2. Ecura records the amount and the processor reference for each
3. No authorization hold was placed when the card was saved; the only charge is the one at approval (PCI scope: TBD — OQ-w6-32)
T: Charge: $39.99; refund: $39.99

### TS-NFR-009 (row 26) [Access Control |  |  | P1]
D: Verify that a patient can open only their own visits, messages, documents, prescriptions, payments and account
P: Two patients exist, each with a visit, message, document, prescription and payment
S: 1. Sign in as the first patient
2. Change the record ID in the URL or API request to the second patient's record for each record type
E: 1. Each request returns an access error
2. No data of the second patient is shown
T: Patients: Lena Whitaker and Marcus Bell (synthetic)

### TS-NFR-032 (row 27) [Access Control |  |  | P1]
D: Verify that a patient account cannot call any Provider Portal or admin API
P: A patient session token is available
S: 1. Call a Provider Portal queue request with the patient token
2. Call an admin configuration request with the patient token
E: 1. Each call returns an access error
2. No data is returned
T: Patient: Lena Whitaker (synthetic)

### TS-NFR-033 (row 28) [Access Control |  |  | P1]
D: Verify that an API request without a valid session returns an authentication error and no data
P: API request examples are known
S: 1. Send a request with no session
2. Send it with an expired session
3. Send it with a tampered token
E: 1. Each returns an authentication error
2. No data is returned
T: Requests: patient visit list, provider queue

### TS-NFR-010 (row 29) [Access Control |  |  | P1]
D: Verify that a provider-portal user calling an API outside their role gets an access error, even if the UI hides the action
P: A physician session exists
S: 1. Confirm analytics and the ledger are hidden for the physician
2. Call the analytics and ledger requests directly with the physician session
E: 1. Each request returns an access error and no data
2. Permissions follow the role model: Physician decides, prescribes and messages for assigned patients with no questionnaire editing, analytics, ledger, configuration or team management; Staff see no questionnaire answers, photos, ID images, prescriptions or clinical notes; Super Admin has everything
T: Role: Physician (amelia.hart@example.com)

### TS-NFR-011 (row 30) [Access Control |  |  | P1]
D: Verify that every PHI access and every Super Admin action is recorded in the audit log
P: A Super Admin and a physician account exist
S: 1. Open a visit and a patient record as the physician
2. Open a patient record and change a setting as the Super Admin
3. Find each entry in the audit log
E: 1. Each PHI access is recorded
2. Each Super Admin action is recorded
3. The physician can open only patients assigned to them, and each of those accesses is recorded
T: Patient: Lena Whitaker (synthetic)

### TS-NFR-034 (row 32) [Record Retention |  |  | P1]
D: Verify that a patient's last-contact date is recorded and medical records are kept for at least 7 years from it
P: A patient has visits and messages
S: 1. Review the last-contact date after a new visit and a new message with the development team
2. Review the retention configuration
E: 1. The last-contact date updates with each contact
2. Records are kept at least 7 years from it
3. State-specific longer periods and end-of-period handling: TBD (OQ-w6-34)
T: Patient: Lena Whitaker (synthetic)

### TS-NFR-041 (row 33) [Record Retention |  |  | P1]
D: Verify the 7-year medical-record retention boundary from the last-contact date, and that a new contact moves that date
P: Test environment where last-contact dates can be seeded and the retention job run on demand (with the development team)
S: 1. Seed patient A with last contact 7 years minus 1 day ago and patient B with last contact exactly 7 years ago
2. Run the retention job
3. Open both records as a permitted role
4. Seed patient C with last contact 6 years 11 months ago, submit a new visit for C, and read C's last-contact date
E: 1. The records of A and B (visits, answers, chart notes, prescriptions) are still stored and readable
2. Signed chart notes stay locked
3. C's last-contact date changes to the new visit date, so the period restarts
4. What happens after the period ends is TBD (AC-EPIC-NFR-US-006.1 item 5)
T: Patients: Laura Bennett (A), Marcus Hale (B), Nadia Ortiz (C) — synthetic

### TS-NFR-035 (row 34) [Record Retention |  |  | P1]
D: Verify that a signed chart note stays locked and cannot be edited
P: A visit has a signed chart note
S: 1. Open the signed chart note as the physician
2. Look for an edit action
3. Try an update request to the note
E: 1. No edit action is offered
2. An update request is refused
T: Visit: approved UTI visit with a signed note

### TS-NFR-012 (row 35) [Record Retention |  |  | P1]
D: Verify that no user can permanently delete a patient record and removing a patient only makes it inactive
P: A Super Admin is signed in; a synthetic patient exists
S: 1. Look for a permanent delete action as the Super Admin
2. Remove the patient
3. Open the record as a permitted role
E: 1. No permanent delete action exists
2. The patient becomes inactive
3. The medical record stays stored and readable by permitted roles
4. Sign-in and search for inactive patients: TBD (OQ-w6-35)
T: Patient: Marcus Bell (synthetic)

### TS-NFR-013 (row 36) [Record Retention |  |  | P1]
D: Verify that the exact content and delivery status of every SMS are stored and kept for at least 1 year
P: SMS messages have been sent
S: 1. Send an SMS notification to a test phone
2. Review the stored SMS log with the development team
3. Review the retention configuration
E: 1. The exact content is stored
2. The delivery status is stored
3. Logs are kept at least 1 year (longer under TCPA: TBD — OQ-w6-36)
T: Phone: (614) 555-0142 (test)

### TS-NFR-042 (row 37) [Record Retention |  |  | P2]
D: Verify the 1-year SMS-log retention boundary with seeded log entries just inside and at 1 year
P: Test environment where SMS-log dates can be seeded and the retention job run on demand (with the development team)
S: 1. Seed SMS log entries aged 1 year minus 1 day and exactly 1 year
2. Run the retention job
3. Look up both entries
E: 1. Both entries are still stored with their exact content and delivery status
2. Whether TCPA needs a longer period is TBD (AC-EPIC-NFR-US-006.3 item 3)
T: Seeded SMS ages: 1 year − 1 day; 1 year; content "Your Ecura Health visit has an update. Sign in to view it."

### TS-NFR-036 (row 38) [Record Retention |  |  | P1]
D: Verify that no record is created for a visitor who hits a hard stop
P: The eligibility check is available
S: 1. Complete eligibility as a visitor currently in a restricted state
2. Review the database for any record of the visitor with the development team
E: 1. No patient, visit or contact record exists for the visitor
T: Visitor: Dana Fields, DOB 1990-05-14, currently in New York, dana.fields@example.com

### TS-NFR-014 (row 40) [Responsive Design |  |  | P2]
D: Verify that every website and Patient Portal screen works at 375 px wide and a whole visit can be completed on a phone
P: A 375 px viewport is available
S: 1. Complete eligibility, account, questionnaire, uploads, pharmacy, card and submit at 375 px
2. Open messages and payments
3. Check each screen
E: 1. Every screen renders and every action can be completed
2. No sideways scrolling is needed
3. Minimum width 375 px to confirm (OQ-w6-37)
T: Viewport: 375 px

### TS-NFR-037 (row 41) [Responsive Design |  |  | P3]
D: Verify that the website and Patient Portal render correctly on tablet and desktop widths
P: Tablet and desktop viewports are available
S: 1. Open key screens on a tablet width
2. Open them on a desktop width
E: 1. Every screen renders correctly and every action works
T: Widths: TBD (OQ-w6-37)

### TS-NFR-015 (row 42) [Responsive Design |  |  | P2]
D: Verify that each phone upload offers the camera and camera photos go through the same preview and retake steps
P: A real phone with a camera is available
S: 1. Reach ID front, ID back, selfie, bottle photos and clinical photos
2. Take each with the camera
3. Preview and retake one
E: 1. The camera is offered as well as choosing a file
2. Each camera photo shows preview and retake like an uploaded file
T: Device: real phone

### TS-NFR-016 (row 43) [Responsive Design |  |  | P2]
D: Verify that a provider can sign in to the Provider Portal on a phone
P: A real phone is available
S: 1. Open the Provider Portal on a phone
2. Sign in with the second factor
3. Open the queue
E: 1. Sign-in completes on the phone
2. Which review screens must work on a phone: TBD (OQ-w6-38)
T: Device: real phone; Physician: amelia.hart@example.com

### TS-NFR-018 (row 45) [Accessibility |  |  | P2]
D: Verify that website and Patient Portal screens meet WCAG 2.1 Level A and AA
P: An accessibility checker is available
S: 1. Run the checker on each screen
2. Check contrast and labels by hand on key screens
E: 1. No A or AA failures are found
T: Standard: WCAG 2.1 AA (to confirm — OQ-w6-39)

### TS-NFR-017 (row 46) [Accessibility |  |  | P2]
D: Verify that every patient flow can be completed with a keyboard only
P: The website and Patient Portal are reachable
S: 1. Complete eligibility, account, questionnaire, uploads, pharmacy, payment and messages with the keyboard only
E: 1. Every flow can be completed
2. Focus is always visible
T: Input: keyboard only

### TS-NFR-038 (row 47) [Accessibility |  |  | P2]
D: Verify that every patient flow can be completed with a screen reader
P: A screen reader (NVDA or VoiceOver) is available
S: 1. Complete each patient flow with the screen reader
E: 1. Every flow can be completed
2. Each control is announced with its name
T: Screen readers: NVDA (Windows), VoiceOver (iOS)

### TS-NFR-039 (row 48) [Accessibility |  |  | P2]
D: Verify that form fields have labels, errors are announced in text, and meaningful images have text alternatives
P: The eligibility form and upload steps are reachable
S: 1. Submit the eligibility form with errors
2. Inspect labels and announcements
3. Inspect images
E: 1. Each field has a label
2. Each error is shown and announced in text
3. Meaningful images have text alternatives
T: Form: eligibility with a missing DOB

### TS-NFR-019 (row 49) [Browsers |  |  | P2]
D: Verify that the website and portals work on the latest two versions of Chrome, Safari, Edge and Firefox on desktop
P: The browsers are installed at two versions
S: 1. Complete eligibility, a patient visit and a physician review in each browser and version
E: 1. Every flow completes in each
2. No layout breaks
3. Unsupported-browser behaviour: TBD (OQ-w6-40)
T: Browsers: Chrome, Safari, Edge, Firefox — latest and previous

### TS-NFR-020 (row 50) [Browsers |  |  | P2]
D: Verify that the website and Patient Portal work on iOS Safari and Android Chrome
P: A real iPhone and Android phone are available
S: 1. Complete eligibility and a full visit with camera uploads on each
E: 1. Every flow completes on both
2. No layout breaks
T: Devices: iPhone (iOS Safari), Android (Chrome) — versions TBD (OQ-w6-40)

### TS-NFR-043 (row 52) [Document Storage |  |  | P1]
D: Verify that a document link stops working at exactly its stated expiry moment
P: A patient-uploaded document available to the Physician
S: 1. Open an uploaded document as the Physician and copy its address
2. Open the address one minute before the stated expiry and confirm it works
3. Open it at exactly the stated expiry
4. Open it one minute after and read what is shown
E: 1. The address works before expiry
2. From the expiry moment onward it is refused rather than serving the document
3. A link copied and kept cannot be used later to reach patient data (exact expiry to be confirmed with the client)
T: A copied document address used before, at and after the stated expiry

### TS-NFR-044 (row 53) [Document Storage |  |  | P1]
D: Verify that file type and size limits are enforced by the service and not only hidden on the screen
P: Provider signed in with the browser developer tools available
S: 1. Attempt to upload a disallowed file type and confirm the screen refuses it
2. Inspect the upload request in the browser developer tools
3. Repeat the request directly with the disallowed file
4. Repeat with a file above the size limit
E: 1. The service refuses the disallowed file type even when the screen is bypassed
2. The oversized file is refused by the service as well
3. The limits cannot be defeated by sending the request directly
T: A disallowed file type and an oversized file, sent directly to the service

### TS-NFR-045 (row 54) [Access Control |  |  | P1]
D: Verify that repeating the same request does not cause the action to take effect twice
P: Provider signed in with the browser developer tools available
S: 1. Approve a visit and inspect the request in the browser developer tools
2. Repeat the identical request directly
3. Check the visit history, the charge and the prescription transmission
4. Repeat the test with a refund request
E: 1. The repeated approval does not create a second decision, charge or prescription
2. The repeated refund does not pay the patient twice
3. The service recognises the repeat rather than processing it again
T: The same approval and refund requests each sent twice

### TS-NFR-046 (row 55) [Responsive Design |  |  | P1]
D: Verify that the Provider Portal is usable at the narrowest supported screen width
P: A browser that can be set to an exact width
S: 1. Set the browser to one pixel narrower than the stated minimum supported width and work through the queue and a case review
2. Note any cut-off text or unreachable control
3. Set it to exactly the minimum supported width and repeat
4. Repeat on a real phone
E: 1. At the minimum supported width every screen is usable and every control reachable
2. No text is cut off and no sideways scrolling is needed to complete a decision
3. Below the minimum the behaviour is acceptable or a clear message is shown
T: Widths one pixel below and exactly at the stated minimum; a real phone

### TS-NFR-047 (row 56) [Record Retention |  |  | P1]
D: Verify that retention periods are measured in real elapsed time rather than on a local clock
P: Records with known creation dates close to a retention boundary
S: 1. Identify a record dated just inside its retention period
2. Confirm it is still retrievable
3. Identify one dated just past the period and note how it is handled
4. Ask the team to confirm the stored dates are held in a single unambiguous time zone
E: 1. Records inside the period are retrievable
2. Records past the period are handled per the confirmed rule rather than removed early
3. Stored dates are unambiguous, so a record is never aged out a day early because of a time zone difference
T: Records just inside and just past the configured retention period

### TS-NFR-048 (row 57) [Responsive Design |  |  | P1]
D: Verify that displayed times follow real time zone rules rather than a fixed offset
P: Provider device able to change time zone
S: 1. Set the device to Eastern time and note several displayed times across the portal
2. Set it to Arizona time, which does not observe daylight saving, and compare
3. Set it to India time and compare
4. Repeat the comparison on a date after the daylight saving change
E: 1. Each time zone is converted using real time zone rules
2. Arizona is correct on both sides of the daylight saving change, proving no fixed offset is assumed
3. Every screen in the portal agrees on the same real moment
T: Device set to Eastern, Arizona and India time, before and after the change

### TS-NFR-049 (row 58) [Access Control |  |  | P1]
D: Verify that a permission removed while the user is signed in takes effect without waiting for them to sign out
P: A Staff user signed in with a permission currently granted
S: 1. Sign in as Staff and confirm a permitted screen opens
2. As the super admin, remove that permission from the role
3. Without signing the Staff user out, reload the screen
4. Attempt the same request directly through the browser developer tools
E: 1. The screen is no longer reachable after the permission is removed
2. The service refuses the request even when sent directly
3. A removed permission is not left active until the next sign-in
T: A permission removed during an active session

### TS-NFR-050 (row 59) [Browsers |  |  | P1]
D: Verify that the portal works on the oldest browser version the client supports
P: The oldest and newest supported versions of each browser available
S: 1. Open the portal on the oldest supported version of Chrome and complete a case review
2. Repeat on the oldest supported Safari, Edge and Firefox
3. Repeat each on the newest version
4. Note any flow that works on one version but not the other
E: 1. A full case review completes on the oldest supported version of each browser
2. No layout breaks and no control is unusable
3. Nothing works only on the newest version, so a provider on an older browser is never blocked
T: Oldest and newest supported versions of Chrome, Safari, Edge and Firefox

### TS-NFR-051 (row 60) [Document Storage |  |  | P1]
D: Verify that a brief network drop during a review does not lose the Physician's work or half-record a decision
P: Physician mid-review with notes entered
S: 1. Open a case, enter a chart note and tick the acknowledgment
2. Disconnect the network for twenty seconds
3. Restore it and attempt to continue, then attempt to approve
4. Check the visit history, the charge and the prescription transmission
E: 1. The Physician is told clearly that the connection dropped rather than seeing a silent failure
2. The note is not lost
3. No partial decision, charge or prescription is recorded from the interrupted attempt
T: A twenty-second network drop during an active review
