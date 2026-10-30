# Telemedicine Feature list -Erica (Google Sheet 1TaJM0_94G2QwfmmNBkwpSRnWDhBuaVQerAoGF-8pU7I), read 29-Oct-2026
Columns: Sr.No | Module | Description | Required? | Priority | Client Comments

## Patient Portal (Web portal)
1 Account Management (Log-in) | Account Management allows patients to securely log in and out, reset passwords via email, and manage personal information like address, phone, and email—ensuring secure access and up-to-date health records. | Yes | Must Have
2 Identity Verification | Identity Verification ensures secure patient access by allowing ID and selfie uploads for authentication. Patients can track their verification status (pending, approved, or rejected) to confirm eligibility for treatment and prescriptions. | Yes | Must Have | CLIENT: "ID/selfie verification is a nice option to have. However, any form of verification process can be used it does not have to use an ID card, as this may limit some patients who do not have driver licenses."
3 Location & Pharmacy Management | Location & Pharmacy Management lets patients select their state for compliant care, search and view nearby pharmacies, save preferred pharmacies, and change selections before approval—ensuring convenience and accurate prescription delivery. | Yes | Must Have
4 Condition Selection & Assessment | Condition Selection & Assessment enables patients to browse and learn about conditions, complete dynamic questionnaires, select symptoms, and provide medical history. Immediate alerts highlight emergencies, helping ensure accurate, safe, and timely care decisions. | Yes | Must Have
5 Medication Management | Medication Management allows patients to view and update medication history, select pre-approved medications, declare allergies, and add symptom relief options. It provides detailed medication information to support informed and safe treatment choices. | Yes | Must Have
6 Messaging | Enable structured patient-provider communication through predefined issue categories, automated responses, emergency routing, templated provider replies, and locked conversations to efficiently manage patient contact. | Yes | Must Have
7 Consent & Acknowledgments | Consent & Acknowledgments ensures patients review and consent to telemedicine treatment terms and confirm the accuracy of their information, promoting informed and safe healthcare delivery. | Yes | Must Have
8 Payment Processing | Payment Processing enables patients to pay securely via credit or debit card, with card scanning for convenience. Patients receive payment confirmations and automatic refund notifications if requests are declined, ensuring transparency and ease. | Yes | Must Have | CLIENT: "Credit card scanning is optional (this may be an costly add-on). Patient can type in credit card information"
9 Visit Management | Visit Management lets patients track real-time visit status and estimated wait times, view past visits and prescriptions, and receive detailed visit summaries and after-visit care instructions for better understanding and follow-up. | Yes | Must Have
10 Communication & Notifications | Communication & Notifications keep patients informed through SMS and email updates about visit and prescription status. In-app messaging enables direct communication with providers, ensuring timely and clear information throughout care. | Yes | Must Have | CLIENT: "My "should have" option for in-app messaging: I would like in-app mesaaging to have common issues for patient to choose from a dropdown such as change pharmacy, change medicatin, prescription not received, prescription lost, symptom not improving, worsening symptoms, allergic reaction. Provider have option of selecting prepopulated response. "Pharmacy has been changed. Expect medication in 1-2 hours," "Medication has been changed," "Please go to your local urgent care or emegency department for further evaluation.""

## Provider Portal (Web portal)
1 Dashbord | The dashboard enables providers to securely log in using two-factor authentication, ensuring patient data protection. It offers a clear overview of key workflow metrics like pending and completed cases. Real-time notifications alert providers when new patients enter the queue, and secure messaging allows direct communication with patients about their care. | Yes | Must Have
2 Patient Queue Management | …view and filter pending cases by condition and urgency, with wait times and visual indicators… | Yes | Must Have | CLIENT: "Does not need to be filtered by conditions"
3 Patient Chart | …demographics, medical history, and clinical data. It highlights questionnaire responses, visit history, and red flag alerts… | Yes | Must Have
4 Rejection | Manage standardized rejection responses based on condition and rejection reason. Providers can review, edit, and release the message to notify patients when a visit is not approved. | Yes | Must Have
5 Referral Workflow | Manage referrals triggered by red-flag responses through provider review and approval. The system generates referral documents, allows edits and clinical notes, delivers them through portal/email/SMS, and maintains referral history. | Yes | Must Have
6 Visit Actions | …approve, edit, or decline visits, refer to in-person care, and confirm case review. Auto-generated notes, digital signatures, and visit summaries… | Yes | Must Have
7 Clinical Decision Support | …real-time alerts for drug interactions, allergy conflicts, and contraindications. It also offers age- and weight-based dosing guidelines… | Yes | Must Have
8 Prescription Management | …pre-populated medications, editable fields, and support for alternative options… accurate pharmacy routing and enables one-click electronic prescription submission… | Yes | Must Have
9 Messaging | …structured inbox with predefined response templates and clarification requests. Support automated responses for routine queries, emergency 911 guidance, unresolved-message routing, and conversation locking. | Yes | Must Have
10 Settings | …manage personal and practice profiles, update locations, and configure roles and permissions. Admins can add, edit, or disable users… | Yes | Must Have
11 Condition Catalog | Manage the conditions available on the website, including condition status, pricing, intake forms, eligible medications, and patient-facing descriptions. | Yes | Must Have
12 Payments | Manage visit pricing, payment status, refunds, and transaction history for patient visits, including declined visits and referrals. | Yes | Must Have
13 Rules Config | Configure condition-specific hard stops, red flags, yellow flags, and allergy-to-medication mappings to control questionnaire and medication logic. | Yes | Must Have
14 Eligibility Config | Configure additional state-level restrictions for individual conditions… | Yes | Must Have
15 Form/Questionnaire Builder | …create and customize patient intake forms using a drag-and-drop interface. Features include form duplication, previewing as patients see it, and options to update or delete forms… | Yes | Must Have

## Integrations
1 Credit card processor | Stripe | CLIENT: "Any credit card processor"
2 E-prescriptions | Surescript | CLIENT: "Any e-prescription"
3 email | sendgrid | CLIENT: "Any Email"
4 Messaging | Twilio | CLIENT: "Any messaging"
