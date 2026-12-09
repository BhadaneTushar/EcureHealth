# App notes — 03 Location & Pharmacy (QA, 2026-12-07)

- After Submit questionnaire: "Your visit has been accepted." → "Continue to ID, pharmacy & payment" (4 steps): 1 Verify your identity (static sample screen) → 2 Where should we send your prescription? (live) → 3 Work or school note (static) → 4 Pay for your visit (static). There is no home address step.
- Pharmacy step: one ZIP code field (digits only, max 5), "Find pharmacies" enabled only at 5 digits, results as a radio list (name + address). No map, no distance, no name/address search, no "Save as my preferred pharmacy" option. "Check my nearest pharmacies" is always disabled (device location not connected).
- Pharmacy data is 6 fixed sample pharmacies (Miami FL 33132/33145/33131/33138, Orlando FL 32803, New York NY 10013); ScriptSure is not connected. No-result text: "No pharmacies found in <ZIP>."
- Choosing a pharmacy and Continue saves it on the visit (one per visit; a second choice replaces the first). Once a pharmacy is saved, reloading /visit leaves the visit flow and opens portal home.
- Observation: after choosing a pharmacy and then searching another ZIP, the earlier choice is still held although nothing is selected in the new list, and Continue stays enabled (the earlier pharmacy is saved).
- The first-visit pharmacy is not saved as the preferred pharmacy.
- Settings > Pharmacy: "Choose"/"Change" opens "Choose your preferred pharmacy" with a search by name or ZIP; Save pharmacy is disabled until the choice changes; Cancel/Close keep the saved one. No-result text: "No pharmacies match. Try a ZIP code or a different name."
- Another patient's visit ID is refused: patient route 404 NOT_FOUND, staff route 403 ACCESS_DENIED.
- Portal home, Visits, Prescriptions, Messages show sample data; New visit is a placeholder.
