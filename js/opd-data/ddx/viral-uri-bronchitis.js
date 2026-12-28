OPD_DATA.add("ddx", {
 "viral-uri-bronchitis": {
  "name": "Viral upper respiratory tract infection or acute bronchitis",
  "page": "bronchitis-adult",
  "ask": [
   "Started with a viral URTI: rhinorrhoea, sore throat, sneezing?",
   "Cough for under 2 weeks, and getting better? At 2 weeks, test sputum for TB.",
   "Sputum clear or yellow, with mild or no fever?",
   "Breathless, chest pain on breathing, or high fever? These point to pneumonia instead."
  ],
  "exam": ["mouth-ears", "nodes", "chest"],
  "tests": [
   {
    "test": "cxr",
    "supports": "Normal. Needed only if there are chest signs or the cough is not settling",
    "against": "Consolidation means pneumonia"
   }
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
    "note": "With fluids, steam and honey. Antibiotics do not help acute bronchitis (Murtagh; this guide's bronchitis chapter). The cough can take up to 3 weeks to settle, but test sputum for TB once it has lasted 2 weeks. STG 2024 keeps antibiotics for moderate and severe cases.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide", "murtagh-ch32"]
   },
   {
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol 100µg inhaler (200 actuations)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2 puffs (100 µg each) up to 4 times a day for a few days", "calc": null},
    "note": "Only if wheezing.",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch32"]
   },
   {
    "formulary": "OXYMETAZOLINE",
    "formulation": "Oxymetazoline 0.05% nasal drop (5mL)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Blocked nose: 1 to 2 drops in each nostril twice a day, for 3 days at most", "calc": null},
    "note": "Saline first. Longer use causes rebound congestion. Care with hypertension, heart disease, diabetes, hyperthyroidism and angle-closure glaucoma (NEMF). Stocked from DH.",
    "link": "#/drug/oxymetazoline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Oxymetazoline: NEMF pregnancy category C. Saline first."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "CODEINE PHOSPHATE",
    "formulation": "Codeine phosphate 15mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "Do not give for cough", "calc": null},
    "note": "Codeine and over-the-counter cough medicines have little or no evidence of benefit, and codeine causes dependence. Honey is safe and has some evidence.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch32"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch32"],
  "short": "Viral URTI or acute bronchitis",
  "weights": {
   "cough": 3,
   "fever": 1,
   "sore-throat": 2,
   "chest-pain": 0.6,
   "breathlessness": 0.8,
   "nose": 3.2,
   "headache": 1,
   "ear": 0.3
  },
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Rhinorrhoea, red throat"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["clear-nose", 3],
   ["throat-red", 2]
  ]
 }
});
