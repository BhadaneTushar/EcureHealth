# Findings — Part C (CIF pp. 162–250)

Conditions: flu, intertrigo, jock-itch, kp, lice, hair, melasma, cramps, motion, toenail, nausea. Pregnancy = RED_FLAG vs CIF stop is covered once in CIF-GLB-003.

| ID | Module / Screen | Condition | Check | CIF requirement (quote + page) | App actual (quote + source) | Discrepancy | Severity | Status | Recommendation / clarification needed |
|---|---|---|---|---|---|---|---|---|---|
| CIF-C-001 | Condition page | All 11 | 6. Seek care | e.g. "These symptoms require in-person evaluation" (p.173, p.222, p.244) | No "When to get in-person care" section (only UTI has one) | CIF seek-care guidance not shown | Medium | Needs Clarification | Confirm whether each page should have it |
| CIF-C-002 | INTAKE /visit/flu | flu | 7. Missing intake | Not close contact → stop; "More than 5 days ago → stop" (p.163–164); "currently experiencing flu-like symptoms? If a → stop" (p.164); kidney/liver → stop; antiviral allergy → stop; "Less than 40 kg → stop" (p.165); 7 questions | Generic skeleton | 6 stops and 7 questions absent | Critical | Fail | Build |
| CIF-C-003 | Condition page / treatment | flu | 3. Medications | "40 to 79 kg → Xofluza 40 mg … 80 kg or more → Xofluza 80 mg … If weight is unknown. Do not show Xofluza" (p.166–167) | Single "Xofluza"; no weight question | No weight rule or strength split | High | Fail | Add the weight question and rule |
| CIF-C-004 | Condition page | flu | 2. Intro | "This form is for prevention only and does not treat patients who are currently experiencing flu symptoms…" (p.162) | Sentence absent | Prevention-only exclusion dropped (and not asked in the intake) | High | Fail | Restore |
| CIF-C-005 | Condition page | flu | 8. Naming | "Baloxavir marboxil (Xofluza)" (p.169) | "Xofluza" | Generic name missing | Low | Fail | Rename |
| CIF-C-006 | CIF document | flu | CIF internal | "Oseltamivir (Tamiflu). Take1 tablet by mouth once a day for days. Dispense 7 tablets." (p.167) | — | Sig incomplete | High | Needs Clarification | Get the full sig |
| CIF-C-007 | CIF document | flu | CIF internal | "f) NeuroClinical Logic condition…"; h both flagged and Continue; 79–80 kg gap (p.165–166) | — | Corrupted/ambiguous | Medium | Needs Clarification | Confirm |
| CIF-C-008 | CIF document | flu | CIF internal | Index #22 "Influenza Exposure" and "POSSIBLE FUTURE CONDITIONS: COVID-19, influenza, gout" (p.2) | Live | Listed twice | Low | Needs Clarification | Confirm scope |
| CIF-C-009 | Condition page | flu | Pass | Name; oseltamivir first line; no photo | Matches | Matches | — | Pass | — |
| CIF-C-010 | INTAKE /visit/intertrigo | intertrigo | 7. Missing intake | Location/symptoms "None → stop" (p.172); "Severe pain / Open sores / Spreading rapidly / Fever → stop" (p.173); 8 questions | Generic skeleton | 3 stops and 8 questions absent | Critical | Fail | Build |
| CIF-C-011 | Condition page | intertrigo | 2. Intro | "…topical antifungals… combined with topical steroids…" (p.171) | "…topical antifungals or anti inflammatory treatments…" | "combined with" became "or" (meaning changed) | Medium | Fail | Use the CIF text |
| CIF-C-012 | Condition page | intertrigo | 3. Order | Ketoconazole/Hydrocortisone first line; Clotrimazole/Betamethasone alternative (p.176) | Alternative listed first | Order | Low | Fail | Reorder |
| CIF-C-013 | Page text | intertrigo, jock-itch, cramps | 8. Spelling | "anti-inflammatory" | "anti inflammatory" | Missing hyphen | Low | Fail | Fix |
| CIF-C-014 | CIF document | intertrigo vs jock-itch | CIF internal | Lotrisone "once a day… No more than one week for armpit or groin… 45 grams" (p.174–175) vs "twice daily… No more than 2 weeks. 15 gram" (p.181–182) | Both list it | Conflicting regimens for the same product | High | Needs Clarification | Get one regimen |
| CIF-C-015 | Condition page | intertrigo | Pass | Photo required; 2 meds | Matches | Matches | — | Pass | — |
| CIF-C-016 | INTAKE /visit/jock-itch | jock-itch | 7. Missing intake | "None → stop" (p.179); "pain, drainage, open sores, or swelling → stop" (p.180); 7 questions | Generic skeleton | 2 stops and 7 questions absent | Critical | Fail | Build |
| CIF-C-017 | Condition page (hero + About) | jock-itch | 2. Intro | "Jock itch is a common fungal skin infection that affects the groin and inner thigh area…" (p.178) | Summary: "Intertrigo is a skin condition that occurs in areas where skin rubs together…"; details: "we treat mild to moderate intertrigo…" (verified in `app-catalog.json`) | Jock Itch page shows the Intertrigo text | High | Fail | Replace with the CIF p.178 text |
| CIF-C-018 | Condition page / photos | jock-itch | 5. Photo | No upload row (p.181–182) | `photoRequired:true` | Groin photos required that the CIF doesn't ask for | Medium | Fail | Set false or confirm |
| CIF-C-019 | CIF document | jock-itch | CIF internal | Orphan follow-up (p.181); pregnancy asked twice (p.179, p.180) | — | Flow defects | Low | Needs Clarification | Confirm |
| CIF-C-020 | Condition page | jock-itch | Pass | 4 meds in order; name | Matches | Matches | — | Pass | — |
| CIF-C-021 | INTAKE /visit/kp | kp | 7. Missing intake | "painful, draining, or forming sores? If a → stop" (p.186); 6 questions | Generic skeleton | 1 stop and 6 questions absent | Critical | Fail | Build |
| CIF-C-022 | Condition page | kp | 3. Medications | "d. Tazarotene 0.1%…" (p.190); "Alternative therapy (stronger option)" (p.193) | Ammonium lactate, Urea, Salicylic acid, Tretinoin | Tazarotene missing | High | Fail | Add it |
| CIF-C-023 | Condition page | kp | 2. Intro | "…harmless… arms, thighs, cheeks, or buttocks… lactic acid, urea, salicylic acid…" (p.185) | Rewritten | Details dropped | Medium | Fail | Use the CIF text |
| CIF-C-024 | CIF document | kp | CIF internal | Tretinoin 0.01/0.04/0.08% (p.188–189) vs guidance 0.025/0.05/0.1% (p.193) | — | Copied guidance | Medium | Needs Clarification | Confirm |
| CIF-C-025 | Condition page | kp | Pass | Photo required; 4 meds in order | Matches | Matches | — | Pass | — |
| CIF-C-026 | INTAKE /visit/lice | lice | 7. Missing intake | No lice/nits → stop; "Eyelashes or eyebrows / Other area → stop" (p.196); scalp sores → stop; severe scalp condition → stop (p.197); 7 questions | Generic skeleton | 5 stops and 7 questions absent | Critical | Fail | Build |
| CIF-C-027 | Condition page | lice | 3. Form | "a) Permethrin 1% lotion" (p.198, p.200) | "Permethrin cream" (form Cream) | Wrong form (cream is the 5% scabies product) | High | Fail | Rename to "Permethrin 1% lotion" |
| CIF-C-028 | Condition page | lice | 2. Intro | "uncomplicated cases of head lice… permethrin 1% lotion, pyrethrin shampoo, and ivermectin lotion" (p.195) | "mild to moderate lice infestations… topical antiparasitic" | Scope and drugs dropped | Medium | Fail | Use the CIF text |
| CIF-C-029 | CIF document | lice | CIF internal | Retreat "Day 9-10" (p.198) vs "7 to 10 days" (p.200); no quantities | — | Conflict | Medium | Needs Clarification | Confirm |
| CIF-C-030 | CIF document | lice | CIF internal | "Avoid use if you have an allergy to ragweed or chrysanthemums." (p.200); not screened | — | Unscreened contraindication | Medium | Needs Clarification | Confirm |
| CIF-C-031 | Condition page | lice | Pass | Pyrethrin, Ivermectin; summary matches p.195 | Matches | Matches | — | Pass | — |
| CIF-C-032 | INTAKE sex step / page | hair | 4. Sex | "If b (female) → stop. This treatment is intended for patients assigned male at birth." (p.204) | No hair sex gate; "Adults 18 and older" | No male-only gate (women can complete a finasteride visit) | Critical | Fail | Add the male gate |
| CIF-C-033 | INTAKE /visit/hair | hair | 7. Missing intake | Patchy/sudden loss → stop; scalp symptoms → stop (p.204); liver disease / hormonal disorders → stop (p.205); 7 questions | Generic skeleton | 3 stops and 7 questions absent | Critical | Fail | Build |
| CIF-C-034 | Condition page / photos | hair | 5. Photo | "Please upload photos of your hairline and crown… File upload Required" (p.206) | `photoRequired:false` | Required photos absent | Medium | Fail | Add them |
| CIF-C-035 | Condition page | hair | 2. Intro | "…sensitivity to a hormone called dihydrotestosterone… oral finasteride and topical minoxidil…" (p.203) | "influenced by genetics and hormones" | Rewritten | Medium | Fail | Use the CIF text |
| CIF-C-036 | CIF document | hair | CIF internal | "Multi select" treatment (p.206); prostate cancer has no logic (p.205) | — | Ambiguous | Medium | Needs Clarification | Confirm |
| CIF-C-037 | Condition page | hair | Pass | Finasteride, Minoxidil | Matches | Matches | — | Pass | — |
| CIF-C-038 | INTAKE /visit/melasma | melasma | 7. Missing intake | Red rash / none → stop; other area → stop (p.211); open sores / skin cancer / severe skin condition → stop (p.212); 7 questions | Generic skeleton | 3 stops and 7 questions absent | Critical | Fail | Build |
| CIF-C-039 | Condition page | melasma | 2. Intro | "…Daily sun protection is an essential part of treatment." (p.210) | Rewritten; "genetics" added | Sun-protection sentence dropped | Medium | Fail | Use the CIF text |
| CIF-C-040 | Condition page | melasma | 3. Order | Hydroquinone first line (p.216) | Tretinoin listed first | Order/casing | Low | Fail | Reorder |
| CIF-C-041 | CIF document | melasma | CIF internal | No "clinician choose" option (p.213–215); duplicate pregnancy question | — | Defects | Low | Needs Clarification | Confirm |
| CIF-C-042 | Condition page | melasma | Pass | Photo required; 3 meds | Matches | Matches | — | Pass | — |
| CIF-C-043 | INTAKE sex step / page | cramps | 4. Sex | "This condition is only treated on Ecura for patients assigned female at birth." (p.220) | No cramps sex gate; "Adults 18 and older" | No female-only gate | Critical | Fail | Add the female gate |
| CIF-C-044 | INTAKE /visit/cramps | cramps | 7. Missing intake | Not cycle-related / severe → stop (p.220); chronic pelvic pain → stop (p.221); fever/heavy bleeding → stop; "stomach ulcers, gastrointestinal bleeding, or kidney disease → stop" (p.222); "blood thinners, aspirin → Stop" (p.223); 9 questions | Generic skeleton | 6 stops incl. NSAID safety screens absent | Critical | Fail | Build |
| CIF-C-045 | Condition page | cramps | 2. Intro | "…Severe or unusual symptoms may require in person evaluation." (p.219) | Dropped | Seek-care sentence dropped | Medium | Fail | Restore |
| CIF-C-046 | CIF document | cramps | CIF internal | Ibuprofen info "relieve physical symptoms of PMS… luteal phase" (p.226) | — | Copied from a PMS form | High | Needs Clarification | Ask for dysmenorrhea text |
| CIF-C-047 | CIF document | cramps | CIF internal | Duplicate "e" makes "None" a stop answer (p.222); rule conflicts (p.221 vs p.222) | — | Logic defects | Medium | Needs Clarification | Confirm |
| CIF-C-048 | CIF document | cramps | 1. Name | "Menstrual cramp" / "Menstrual Cramp" / "Menstrual Cramps (Dysmenorrhea)" | "Menstrual Cramps" | 3 names in the CIF | Low | Needs Clarification | Confirm |
| CIF-C-049 | Condition page | cramps | Pass | Ibuprofen, Naproxen; no photo | Matches | Matches | — | Pass | — |
| CIF-C-050 | INTAKE /visit/motion | motion | 7. Missing intake | None → stop (p.229); "Glaucoma / Urinary retention or prostate issues / Gastrointestinal obstruction → stop" (p.230); 8 questions | Generic skeleton | 2 stops incl. contraindication screen absent | Critical | Fail | Build |
| CIF-C-051 | Condition page | motion | 2. Intro | "…mismatch between what your eyes see and what your body senses… scopolamine patches and meclizine… taken before travel begins." (p.228) | Rewritten | Details dropped | Medium | Fail | Use the CIF text |
| CIF-C-052 | Condition page | motion | 8. Spelling | — | "right for you.." | Double full stop | Low | Fail | Fix |
| CIF-C-053 | CIF document | motion | CIF internal | A flag with stop wording (p.230); duplicate pregnancy question (p.231) | — | Defects | Low | Needs Clarification | Confirm |
| CIF-C-054 | Condition page | motion | Pass | Scopolamine, Meclizine | Matches | Matches | — | Pass | — |
| CIF-C-055 | INTAKE /visit/toenail | toenail | 7. Missing intake | No nail symptoms → Hard Stop (p.237); "Severe pain / Pus / Rapidly worsening → Hard Stop" (p.238); soft flags; 9 questions | Generic skeleton | 2 stops and 9 questions absent | Critical | Fail | Build |
| CIF-C-056 | Condition page / photos | toenail | 5. Photo | No upload row (p.238–239) | `photoRequired:true` | Photos required that the CIF doesn't ask for | Medium | Fail | Set false or update the CIF |
| CIF-C-057 | Condition page | toenail | 2. Intro | "…dermatophytes… ciclopirox 8% nail lacquer or efinaconazole 10% solution… months of consistent use…" (p.236) | Rewritten | Details dropped | Medium | Fail | Use the CIF text |
| CIF-C-058 | Condition page | toenail | 8. Naming | "Ciclopirox 8% nail lacquer" | "Ciclopirox solution" | Form name differs | Low | Fail | Rename |
| CIF-C-059 | CIF document | toenail | CIF internal | "Hard Stop"/"Soft flag" in plain text, undefined; preferred drug ambiguous (p.240) | — | Undefined terms | Medium | Needs Clarification | Confirm |
| CIF-C-060 | Condition page | toenail | Pass | Name; Efinaconazole | Matches | Matches | — | Pass | — |
| CIF-C-061 | INTAKE /visit/nausea | nausea | 7. Missing intake | >3 days → stop (p.243); red-flag symptoms → stop (p.244); "Irregular heartbeat / prolonged QT… → stop"; "Apomorphine → stop"; SSRI/SNRI/tramadol/fentanyl serotonin warning (p.245); 7 questions | Generic skeleton | 6 stops incl. QT/apomorphine screens and the serotonin warning absent | Critical | Fail | Build |
| CIF-C-062 | Condition page | nausea | 2. Intro | "…typically used short term." (p.242) | Rewritten; "motion" added | Details dropped | Medium | Fail | Use the CIF text |
| CIF-C-063 | CIF document | nausea | CIF internal | Duplicate "e" makes "None" a stop answer (p.244); type mismatch (p.245) | — | Logic defects | Medium | Needs Clarification | Confirm |
| CIF-C-064 | CIF document | nausea | CIF internal | EoV "Your clinician will send your prescription…" (p.249) | — | Implies a guaranteed Rx | Medium | Needs Clarification | Confirm the wording |
| CIF-C-065 | Condition page | nausea | Pass | Ondansetron ODT and tablet | Matches | Matches | — | Pass | — |

## Not verified / limitations
- Colour per digest. Intake read from the bundle, not run. Strengths/sigs not compared. End-of-visit summaries not compared (no app capture). pp.218 and 248 blank.
