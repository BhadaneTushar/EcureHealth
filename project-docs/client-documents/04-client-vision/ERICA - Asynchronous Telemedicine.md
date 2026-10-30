My idea is to build an asynchronous urgent care service that gives patients a quick, convenient way to manage acute conditions without having to wait on video, phone calls or text messages. I am at the concept stage. 

Here’s how it works in short:

* Patients complete a streamlined questionnaire about their symptoms, which they select from a list of conditions that are listed on the webpage.  
* They can select from a curated list of safe, appropriate medications for their condition.  
* A licensed provider then reviews the questionnaire, confirms safety, and if appropriate, sends the prescription to the patient’s pharmacy of choice. At this time, I am the only provider.   
* The goal is to provide a “quick fix” bridge, something that helps patients feel better and stay functional while they wait to see their in-person provider if needed.

I am positioning it as a cash-pay, no-insurance model focused on convenience, speed, and access. Patients get treatment within hours, and conditions that require in-person evaluation are directed appropriately.

At its core, this model is designed for urgent but low-complexity needs such as UTIs, mild respiratory issues, travel-related concerns, medication refills, etc., where patients often just need quick relief without a long wait.

It would need to be HIPAA compliant, cloud-based, built-in APIs to allow e-prescribing capabilities, cash-pay workflow;  user-friendly UI/UX , which minimize click and design for speed, reporting/analytics. If possible a mobile-first design so patients and I can use it on our phones or tablets. Also, the EHR should have capabilities to verify patient identity i.e. uploading ID/taking selfie 

The questionnaire can be a form or AI, which allows for hard stop for red flag symptoms, so I want it to be dynamic if possible. Each questionnaire is condition specific. Ideally, the questionnaire should minimize free text when possible (checkboxes, multiple choice, sliders)

One of the most important features I want built into the EHR is a streamlined prescription workflow for asynchronous visits.

Here’s the idea:

* When a patient completes the questionnaire, they will also select a medication from a pre-approved list (curated for safety and appropriateness) and choose their pharmacy.  
* The system should then auto-populate the prescription details (drug, dose, frequency, duration) along with the patient’s preferred pharmacy into the provider’s workflow.  
* On the provider side, the prescription request should show up as a pre-filled order. The provider’s only role is to review the information and then click “Approve” (or  "Edit" if something needs to change or "Decline" to cancel visit/refund patients due to contraindication).  
* Once approved, the prescription is electronically sent to the pharmacy without any extra steps.

 This setup eliminates the need for me, the provider, to manually type in prescriptions or look up pharmacies, while still ensuring that the provider is the final checkpoint for clinical safety and compliance.  

I’ve spoken with other vendors who provide pre-built EHR solutions, and their quotes have been in the range of about \$8,000-\$10,000 per year. I had a budget in that range. I understand that a fully custom-built EHR from scratch is a much larger project and may carry a different cost structure. At this stage, I’m looking for a solution that’s cost-effective, scalable, and compliant, so I’d love to hear more about your pricing model, whether that’s a flat build fee, subscription, or hybrid approach.

Ideally, I would like an EHR that streamline care for both patient and provider. 

I had set a timeline to start my telemedicine business in January 2026\. 

That is essentially the general vision for the EHR that I would like for my telemedicine business. There are nuances but these general features are important to have. 

I have included the workflow below. Let me know if you have any questions. 

Thanks, 

Erica Perez

# Must-Haves for My Telemedicine Business

### 1\. Core Model

* Asynchronous urgent care: Patients complete a structured questionnaire instead of live video.  
* Cash-pay only: No insurance billing, patients pay upfront.  
* Quick turnaround: Provider reviews within hours; designed as a “quick fix” bridge until in-person care if needed.

---

### 2\. Patient Experience

* Streamlined questionnaires: Short, mobile-friendly, plain language with red-flag detection.  
* Medication selection: Patients choose from a curated list of safe medications.  
* Transparency: Disclaimers (not for emergencies, follow up if symptoms worsen).  
* Convenience: Quick approvals, prescription sent to pharmacy on file.

---

### 3\. Provider Workflow

* Auto-populated prescriptions: Patient’s chosen medication and pharmacy flow into provider dashboard as a pre-filled order.  
* One-click approval: Provider simply reviews and clicks “Approve” (or edits if needed), then eRx API sends directly to pharmacy.  
* Efficiency: Minimal clicks, fast review, audit trail of all actions.

---

### 4\. Technology & Compliance

* HIPAA-compliant (U.S. privacy/security standards).  
* Interoperable via FHIR/HL7 APIs for future lab/pharmacy/EMR integrations.  
* Audit trails: Tracks patient input, system auto-population, and provider approval.  
* Cloud-based, mobile-first architecture with scalable design.

---

### 5\. Business Needs

* Low overhead: Simple, efficient system without unnecessary insurance workflows.  
* Scalable: Start with acute/urgent care and travel medicine, but keep room for expansion.  
* Patient trust: Disclaimers, clear communication, and education embedded into workflow.

---

Summary:  
My telemedicine business must provide a fast, convenient, and compliant asynchronous care model where patients can complete a simple questionnaire, select medications, and receive timely prescriptions. Providers act as final gatekeepers, approving pre-populated orders for safety. The system must be HIPAA/GDPR compliant, FHIR-capable, cloud-based, and scalable, with cash-pay workflows at its core.

# Asynchronous Telemedicine Workflow

### 1\. Patient Entry

* Patient visits website/app.  
* Sees disclaimer: *“Not for emergencies. If severe symptoms, seek in-person care.”*  
* Patient creates an account (basic demographics, contact info, consent to telemedicine).

---

### 2\. Questionnaire Intake

* Patient completes condition-specific questionnaire (UTI, respiratory infection, travel medicine, etc.).  
* Questionnaire features:  
  * Plain language questions.  
  * Red flag detection (e.g., chest pain, confusion, high fever → automatic referral).  
  * Dynamic logic (skip irrelevant questions).  
* Patient reviews answers and confirms.

---

### 3\. Medication Selection

* Patient is shown a curated list of appropriate medications for their condition.  
* Patient selects preferred medication (and dose if options exist).  
* Patient confirms preferred pharmacy (via eRx directory).  
* Patient pays (cash-pay model).

---

### 4\. EMR Auto-Population

* System generates a structured prescription object:  
  * Medication, dosage, SIG, duration.  
  * Pharmacy information.  
  * Patient demographics and questionnaire data.  
* Prescription is placed in queue, pending provider review.

---

### 5\. Provider Review

* Provider logs into dashboard.  
* Sees a queue of pending cases with:  
  * Patient summary.  
  * Questionnaire responses.  
  * Pre-filled prescription order.  
* Provider actions:  
  * Approve → prescription sent directly to pharmacy via eRx API.  
  * Edit → provider adjusts before approving.  
  * Reject/Refer → patient notified to seek in-person care.

---

### 6\. Patient Notification

* Patient receives secure message/email/text update:  
  * Approved: Prescription sent to pharmacy.  
  * Modified: Details of prescription.  
  * Rejected/Referral: Clear explanation and recommendation for next steps.

---

### 7\. Documentation & Compliance

* EMR auto-generates visit note (summary of questionnaire, provider review, action taken).  
* All steps logged in audit trail:  
  * Patient input.  
  * System auto-population.  
  * Provider approval/changes.  
* Data stored securely (HIPAA compliant, GDPR-ready).

---

### 8.Follow-Up & Support

* Patient receives brief after-visit instructions.  
* Built-in reminder: *“If symptoms worsen, please see an in-person provider.”*  
* Optional: automated follow-up message in 48–72 hours asking if symptoms improved.

---

## Key Features of This Workflow

* Patient convenience: Simple, fast, mobile-friendly.  
* Provider efficiency: Pre-populated prescriptions, one-click approval.  
* Safety: Red flag screening \+ provider oversight.  
* Compliance: HIPAA \+ audit trails.  
* Cash-pay streamlined model: No insurance workflows.

**\>\>** Patient will come from the Website \- Log in to the Patient portal 

**\>\>** Urgent Care Specialty 

**\>\>** Asynchronous Telemed (No real-time)

- On the website, it will show the time to expect a response from the provider

**\>\>** SureScript \- For Medication/ ePrescription

**\>\>** Patient Queue- select patient \- select patient charting- visit conducted

**\>\>** Mobile friendly 

Workflow\>\> [Link](https://app.diagrams.net/#G1oTLr4yIZAkM9hh0u0J9DiGs9OKAMuRsq#%7B%22pageId%22%3A%22i05ZNGWrSbFE50J3R1mj%22%7D)  
Messages-

I am looking to start an asynchronous cash base telemedicine company. Patients fill out an intake questionnaire based on their condition , select medication kit and then pay for visits. Provider receives a questionnaire and submit medication if appropriate. At this time, the business will consist of only me.

[https\://drive.google.com/drive/folders/19tY4n6XT9aAuKWRNOKh\_HEtSgJZN3q26?usp=sharing](https://drive.google.com/drive/folders/19tY4n6XT9aAuKWRNOKh_HEtSgJZN3q26?usp=sharing)