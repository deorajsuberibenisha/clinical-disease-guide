OPD_DATA.add("ddx", {
 "joint-tb": {
  "name": "Tuberculous arthritis",
  "page": "potts-adult",
  "ask": [
   "One joint (hip, knee, ankle, wrist) swollen and stiff for weeks or months, not very hot?",
   "Evening fever, sweats, weight loss? Often absent.",
   "TB before or in the family, HIV, silica dust at work (mine, quarry, tunnel, crusher)?",
   "A limp, thin thigh, a discharging hole, or a painless soft lump?",
   "Steroid tablets or an injection into the joint? They make it worse."
  ],
  "exam": ["general", "joint", "nodes", "chest", "back", "msk"],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "Thin bone, eaten edges, narrow joint space late",
    "against": "Normal early: does not exclude it"
   },
   {
    "test": "joint-fluid",
    "supports": "Many lymphocytes; send for Xpert and TB culture",
    "against": "Negative often: a biopsy is needed"
   },
   {"test": "cbc", "supports": "High ESR", "against": ""},
   {"test": "cxr", "supports": "TB in the lungs too", "against": "Normal in half"},
   {"test": "hiv-rapid", "supports": "Test everyone with possible TB", "against": ""},
   {"test": "xpert", "supports": "On the synovial fluid, a biopsy, or sputum if there is a cough", "against": ""}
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
    "note": "For pain, while the tests are arranged.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid tablets and no steroid injection into the joint", "calc": null},
    "note": "They spread TB and hide it.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; give the lowest dose that works."},
     "breastfeeding": {"action": "warn", "text": "Prednisolone passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "tb2024"]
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
  "noFirstLineVerdict": "Refer for synovial fluid or a biopsy; the TB programme starts the treatment (12 months for a joint). Rest the joint, crutches for a hip or knee.",
  "sources": ["tb2024", "guide", "murtagh-ch25"],
  "short": "Tuberculous arthritis",
  "weights": {"joint-pain": 0.7, "fever": 0.8},
  "signs": ["cold abscess"],
  "look": [
   {"sys": "msk", "text": "Swollen, not very hot, thin muscles, limp"},
   {"sys": "nodes", "text": "Neck nodes"},
   {"sys": "resp", "text": "Chest signs"}
  ],
  "first": [
   {"test": "xray-joint", "when": null},
   {
    "test": "cxr",
    "when": null,
    "needs": [
     "tb",
     "tuberculosis",
     "tb contact",
     "weight loss",
     "lost weight",
     "losing weight",
     "night sweats",
     "night sweat",
     "evening fever",
     "hiv",
     "plhiv",
     "cough",
     "fever"
    ]
   },
   {
    "test": "hiv-rapid",
    "when": null,
    "needs": [
     "tb",
     "tuberculosis",
     "tb contact",
     "weight loss",
     "lost weight",
     "losing weight",
     "night sweats",
     "night sweat",
     "evening fever",
     "hiv",
     "plhiv",
     "cough",
     "fever"
    ]
   },
   {
    "test": "joint-fluid",
    "when": "Xpert and TB culture",
    "needs": [
     "tb",
     "tuberculosis",
     "tb contact",
     "weight loss",
     "lost weight",
     "losing weight",
     "night sweats",
     "night sweat",
     "evening fever",
     "hiv",
     "plhiv",
     "cough",
     "fever"
    ]
   }
  ],
  "avoid": null,
  "finds": [
   ["warm-joint", 3],
   ["wasted-muscle", 3],
   ["swollen-one", 1],
   ["matted", 1],
   ["limp", 1]
  ]
 }
});
