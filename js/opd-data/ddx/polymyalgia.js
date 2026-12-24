OPD_DATA.add("ddx", {
 "polymyalgia": {
  "name": "Polymyalgia (stiff shoulders and hips)",
  "page": "pmr-gca-adult",
  "ask": [
   "Over 50, both shoulders, often the hips and neck?",
   "Worst in the morning, for over 45 minutes: turning in bed, getting up, combing hair?",
   "New headache, sore scalp, jaw pain on chewing, eye trouble? Giant cell arteritis: treat today.",
   "Weight loss, fever, one very tender bone, or weak muscles? Look for cancer, infection, thyroid or muscle disease."
  ],
  "exam": ["general", "joint", "msk", "head-scalp", "neck"],
  "tests": [
   {"test": "cbc", "supports": "ESR over 40, mild anaemia", "against": "A normal ESR and CRP make it unlikely"},
   {"test": "crp", "supports": "High", "against": ""},
   {"test": "ck", "supports": "", "against": "High: a muscle disease"},
   {"test": "tsh", "supports": "", "against": "Thyroid disease can feel the same"},
   {"test": "calcium", "supports": "", "against": "Abnormal: soft bones or cancer"},
   {"test": "protein-electrophoresis", "supports": "", "against": "Myeloma"}
  ],
  "treatment": [
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 5mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "15 mg (3 tablets of 5 mg) each morning; the dose goes down after 2 to 4 weeks, over 1 to 2 years",
     "calc": null
    },
    "note": "Only after the ESR or CRP is back and infection is excluded. Much better within days: if not, think again. This guide: 15 to 25 mg. Never stop suddenly.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; give the lowest dose that works."},
     "breastfeeding": {"action": "warn", "text": "Prednisolone passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once daily, while on the steroid", "calc": null},
    "note": "Over 65, or with an NSAID or aspirin.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CALCIUM CARBONATE",
    "formulation": "Calcium carbonate 1250mg (elemental calcium 500mg) tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet (500 mg of calcium) twice daily with food", "calc": null},
    "note": "For the bones, while on the steroid. Not with a high calcium or kidney stones (NEMF).",
    "link": "#/drug/calcium_carbonate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "Until the results are back.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Send the ESR and CRP first. Refer if the answer to treatment is slow, or with a headache or eye trouble: today.",
  "sources": ["guide", "murtagh-ch51", "murtagh-ch25"],
  "short": "Polymyalgia",
  "weights": {"joint-pain": 0.5, "fever": 0},
  "signs": ["polymyalgia"],
  "look": [
   {"sys": "msk", "text": "Cannot lift both arms for stiffness, power normal"},
   {"sys": "head", "text": "Sore scalp, thick temple artery"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "crp", "when": null}
  ],
  "avoid": null,
  "fromAge": 50,
  "finds": [
   ["arms-lift", 3],
   ["artery", 2]
  ]
 }
});
