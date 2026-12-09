// Draft questions for Dr. Perez, client sheet tab 07-12-2026. Data only.
module.exports = [
 ['1. Clinical', [
  'Blood pressure refills: your blood-pressure page treats a reading above 150/95 as "elevated" and 180/110 or higher as "critically elevated". On our 26 Oct call you gave 200/150 as an example, and your Refill document mentions 130/80 as "frequently elevated". Which numbers should we use for "elevated" (physician review) and "severely elevated" (referral)?',
  'Refill warning signs: you confirmed that a last pharmacy fill more than 6 months ago and palpitations on thyroid medication are red flags. Could you mark each remaining refill warning sign as red or yellow?',
  'Excluded medications: you confirmed that Methimazole and PTU are excluded from hypothyroidism refills. Could you send the excluded medications for hypertension and hyperlipidemia refills?',
  'Halitosis and Tick Bite: for single-treatment conditions v7.2 shows "Proceed / I do not want treatment", but gives no result for "I do not want treatment". You earlier said these should be red flags. Should these two conditions show a referral after Submit, or simply end the visit with no charge?',
  'No safe treatment option: v7.2 says the patient can still submit and receives the generic referral message, but Standard intake Q8 also mentions a "no safe option" message for each condition. Should anything be shown on the treatment step before Submit?',
  'Nearby care after a referral: v7.2 shows "nearby primary care and urgent care". We list the 2 to 3 nearest urgent cares within 25 miles. Should primary care use the same number and distance, and is there a source you want us to use for the list?',
 ]],
 ['2. Content and documents', [
  'State list: on 26 Oct you said you would send an updated state list. Are the launch states still CT, FL, GA, NC, OH, PA, IL, MI, CO and WA, and are there any condition-specific state restrictions?',
  'FAQ text: your website prototype already contains FAQ text. Can we load it as the first published version, which you then edit? If not, when will you send the final FAQ text?',
  'After-visit summary: the Requirements Summary names the template "ecura-avs-template-generic.html", which we do not have. Could you send it with its list of fields?',
  'Automatic replies: are the Messaging Reference, the Corrections document and the New Auto-Response Templates the complete final set, or is another document still coming?',
  'Work/school note: may we walk you through the flow (request, writing the note, patient download) so you can approve it?',
 ]],
 ['3. Legal and compliance', [
  'Legal texts: when will the Privacy Policy, Terms and HIPAA Notice arrive from your lawyers? Until then we show "Legal text pending — final version coming soon".',
  'Consent list: v7.2 has six required consent checkboxes, plus the prior-authorization checkbox at account creation. Is this the final list, and when will the final consent wording be ready?',
  'Prior authorization: your FAQ says Ecura Health does not process insurance prior authorizations. Should the account-creation checkbox and the visit reminder use that same wording?',
  'Identity verification: your pages say "Federal telemedicine law requires identity verification before a prescription can be issued." Is this sentence, with the upload instructions, approved as written?',
  'Rejection messages: your rejection library needs attorney review before launch. Which reviewed version should we load, and by when?',
  'Pharmacy note: could you send the telemedicine statute text for each launch state and the footer wording? The whole note, including these, must fit within 210 characters.',
  'Medical records: records are kept for at least 7 years. Do any launch states require longer, and if so, should the longest period apply to all patients?',
  'Text message records: the specification keeps SMS content and delivery logs for at least 1 year. Is 1 year enough, or do your lawyers want longer?',
 ]],
 ['4. Operations', [
  'Unreviewed visits: if a submitted visit has not been reviewed, should it ever expire? If so, after how long?',
  'Physician away: if you are away for a day or more, should patients still be able to start visits with a notice saying when they will be reviewed, or should new visits be paused? What should the notice say?',
  'Cancelling a visit: can a patient cancel a visit that is still waiting for review?',
 ]],
];
