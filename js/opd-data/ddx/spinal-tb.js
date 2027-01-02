OPD_DATA.add("ddx", {
 "spinal-tb": {
  "name": "Spinal tuberculosis (Pott's disease)",
  "page": "potts-adult",
  "ask": [
   "Weeks or months of pain, worse at night, and stiffness?",
   "Evening fever, night sweats, weight loss? They can be absent.",
   "TB before, or in the family? HIV? Work with silica dust (mine, quarry, tunnel, crusher)?",
   "Weak or numb legs? Refer today."
  ],
  "exam": ["general", "back", "leg-nerves", "nodes", "chest", "abdomen"],
  "tests": [
   {
    "test": "xray-spine",
    "supports": "Two vertebrae and the disc between them eaten away, a hump",
    "against": "Normal early: does not exclude it"
   },
   {"test": "cbc", "supports": "High ESR", "against": "A normal ESR makes it less likely"},
   {"test": "cxr", "supports": "TB in the lungs too", "against": ""},
   {"test": "hiv-rapid", "supports": "Test everyone with possible TB", "against": ""},
   {"test": "mri-spine", "supports": "The best test; shows pus and the cord", "against": ""},
   {"test": "xpert", "supports": "On sputum if there is a cough, or on pus or a biopsy", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For pain, while the tests and the transfer are arranged.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "avoid",
    "dose": {"text": "No ciprofloxacin while TB is possible", "calc": null},
    "note": "It can hide TB and make it resistant.",
    "link": "#/drug/ciprofloxacin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "tb2024"]
   }
  ],
  "noFirstLineVerdict": "Refer for an MRI and a biopsy; the TB programme starts the treatment (12 months for the spine). Weak legs or a hump: a spine surgeon, today.",
  "sources": ["tb2024", "guide", "murtagh-ch27"],
  "short": "Spinal TB (Pott's disease)",
  "weights": {"back-pain": 1.3, "fever": 1.5, "cough": 0.3, "chest-pain": 0.3, "limb-weakness": 0.8},
  "signs": ["gibbus", "hump", "potts", "pott s", "psoas abscess", "cold abscess"],
  "look": [
   {"sys": "msk", "text": "Hump, or one tender vertebra"},
   {"sys": "nodes", "text": "Neck nodes"},
   {"sys": "cns", "text": "Power and reflexes in both legs"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "xray-spine", "when": "TB, cancer, fracture"},
   {"test": "cxr", "when": null},
   {"test": "hiv-rapid", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["gibbus", 3],
   ["one-vertebra", 2],
   ["stiff-back", 1],
   ["matted", 1],
   ["both-weak", 2],
   ["reflex-brisk", 1]
  ]
 }
});
