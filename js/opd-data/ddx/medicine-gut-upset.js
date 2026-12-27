OPD_DATA.add("ddx", {
 "medicine-gut-upset": {
  "name": "Drug-induced vomiting or diarrhoea, or C. difficile colitis",
  "page": "adverse-drug-reactions",
  "ask": [
   "Any new medicine, or a higher dose? Metformin, antibiotics, NSAIDs, iron, colchicine, laxatives, antacids with magnesium, antidepressants, HIV medicines, herbal medicine.",
   "Vomiting: also opioids, digoxin, theophylline, chemotherapy, and doxycycline or iron on an empty stomach.",
   "An antibiotic or a hospital stay in the last 3 months, with watery stools and a tender abdomen? Think of C. difficile.",
   "On TB medicines with vomiting, dark urine or jaundice? Stop them and check the liver the same day."
  ],
  "exam": ["general", "hydration", "abdomen"],
  "tests": [
   {"test": "c-difficile", "supports": "After an antibiotic, with 3 or more loose stools a day", "against": ""},
   {"test": "lft", "supports": "On TB medicines: liver injury", "against": ""},
   {"test": "rft", "supports": "Digoxin and metformin build up when the kidneys fail", "against": ""},
   {"test": "ecg", "supports": "On digoxin: slow or irregular pulse", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {"text": "200 to 400 mL after each loose stool; if already dry, 75 mL/kg over 4 hours", "calc": null},
    "note": "Stop or change the medicine first, if that is safe. Most settle in a few days.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "C. difficile, not severe, and no oral vancomycin: 400 mg 8-hourly for 10 days", "calc": null},
    "note": "Stop the antibiotic that caused it. Oral vancomycin is the first choice but is not on the NEML as a tablet: refer if severe, older, or no better. No alcohol with it.",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "murtagh-ch34", "murtagh-ch49"],
  "short": "Drug-induced, or C. difficile colitis",
  "weights": {"diarrhoea-vomiting": 1.5, "abdominal-pain": 0.6, "fever": 0},
  "signs": [
   "amoxicillin",
   "augmentin",
   "amoxiclav",
   "co amoxiclav",
   "clindamycin",
   "cefixime",
   "colchicine",
   "digoxin",
   "c difficile",
   "clostridium difficile",
   "after antibiotics"
  ],
  "look": [],
  "first": [],
  "avoid": null,
  "finds": [
   ["no-point", 1]
  ],
  "often": "look at the medicine list"
 }
});
