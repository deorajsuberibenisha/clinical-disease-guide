OPD_DATA.add("ddx", {
 "postural-hypotension": {
  "name": "Orthostatic hypotension (volume depletion or drugs)",
  "page": "orthostatic-hypotension-pots",
  "ask": [
   "When they get up from bed or from squatting, gone when they sit?",
   "Loose stools, vomiting, fever, heat, not drinking?",
   "BP, water, prostate or sleeping tablets? New, doubled, or taken twice?",
   "Melaena, heavy periods, a late period: bleeding?",
   "Diabetes for years, Parkinson, prednisolone stopped?"
  ],
  "exam": ["standing-bp", "general", "hydration", "heart", "abdomen", "leg-nerves"],
  "tests": [
   {"test": "rbs", "supports": "Hyperglycaemia dries them out; long diabetes harms the nerves", "against": ""},
   {"test": "cbc", "supports": "Bleeding or anaemia", "against": ""},
   {"test": "ecg", "supports": "", "against": "A slow or irregular pulse"},
   {"test": "rft", "supports": "Dry; low sodium from diuretics", "against": ""},
   {"test": "pregnancy-test", "supports": "Early pregnancy lowers the BP", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {
     "text": "Dry: 1 sachet in 1 L of clean water, 200 mL at a time, until the urine is pale",
     "calc": null
    },
    "note": "Then 2 to 3 L of drinks a day, with salt in the food, unless the heart or kidneys are failing.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Cannot drink, or systolic BP under 90: 500 mL IV fast, and again while the BP is low",
     "calc": null
    },
    "note": "Bleeding: two lines, blood group, refer.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "formulary": "HYDROCHLOROTHIAZIDE",
    "formulation": "Hydrochlorothiazide 25mg tablet",
    "classes": ["sulfonamide"],
    "role": "avoid",
    "dose": {"text": "No more BP tablets while it falls on standing", "calc": null},
    "note": "Stop or lower the likely one: water, prostate and BP tablets first. Measure again in 1 to 2 weeks.",
    "link": "#/drug/hydrochlorothiazide",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "stg2024", "murtagh-ch35"],
  "short": "Orthostatic hypotension",
  "weights": {"dizziness": 2.3, "fits": 0.4},
  "signs": [],
  "look": [
   {"sys": "cvs", "text": "A fall of 20/10 or more after 1 or 3 minutes standing"},
   {"sys": "general", "text": "Dry mouth, pallor"},
   {"sys": "abdomen", "text": "Melaena on the glove"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["bp-drop", 3],
   ["dizzy-stand", 2],
   ["pulse-jump", 2],
   ["mouth-dry", 1],
   ["pallor", 1],
   ["black-stool", 1]
  ]
 }
});
