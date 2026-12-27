OPD_DATA.add("ddx", {
 "infectious-mononucleosis": {
  "name": "Infectious mononucleosis (EBV)",
  "page": "infectious-mononucleosis",
  "ask": [
   "Age 15 to 25, with a sore throat that built up over about a week?",
   "Very tired, feverish and achy, with little appetite?",
   "Lymphadenopathy at the back of the neck or elsewhere, or pain under the left ribs (splenomegaly)?",
   "A rash after amoxicillin or ampicillin? That is typical of infectious mononucleosis, and usually not a true penicillin allergy.",
   "Plays sport (including archery) or does heavy lifting? The swollen spleen can rupture."
  ],
  "exam": ["general", "mouth-ears", "nodes", "abdomen", "skin"],
  "tests": [
   {
    "test": "cbc",
    "supports": "More lymphocytes, with atypical lymphocytes on the film",
    "against": "A normal count makes it less likely"
   },
   {"test": "lft", "supports": "A mildly raised ALT is common", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "Rest, fluids and pain relief. No contact sport, archery or heavy lifting for a month and until the spleen is normal (this guide's glandular fever chapter). Steroids only for a threatened airway, severe thrombocytopenia or haemolysis, on specialist advice. A monospot or EBV test, where a referral laboratory offers one, confirms the diagnosis.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch61", "neml2025"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "avoid",
    "dose": {"text": "Do not give amoxicillin or ampicillin", "calc": null},
    "note": "Most people with infectious mononucleosis get a widespread rash with amoxicillin or ampicillin (Murtagh: about 9 in 10; about half with penicillin). The rash is usually not a true penicillin allergy. Antibiotics do not help.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["murtagh-ch61", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch61"],
  "short": "Infectious mononucleosis",
  "weights": {"sore-throat": 2, "fever": 1, "rash-itch": 0.3},
  "signs": ["rash after amoxicillin", "amoxicillin rash"],
  "look": [
   {"sys": "ent", "text": "Creamy coat over both tonsils"},
   {"sys": "nodes", "text": "Nodes at the back of the neck"},
   {"sys": "abdomen", "text": "Splenomegaly"}
  ],
  "first": [],
  "avoid": "Amoxicillin if infectious mononucleosis is possible (rash)",
  "finds": [
   ["creamy", 3],
   ["back-neck", 3],
   ["spleen", 2],
   ["palate-spots", 2],
   ["jaundice", 1]
  ]
 }
});
