OPD_DATA.add("ddx", {
 "eczema": {
  "name": "Eczema (atopic, hand, varicose)",
  "page": "eczema",
  "ask": [
   "Dry itchy patches in the elbow and knee folds, on and off for years?",
   "Asthma, hay fever or eczema in the patient or family?",
   "What makes it worse: soap, wool, sweat, cold, bukhari?",
   "Wet, yellow crusts, suddenly worse? Infected.",
   "Painful punched-out sores, fever? Herpes on eczema: refer today."
  ],
  "exam": ["rash", "general"],
  "tests": [
   {"test": "skin-scraping", "supports": "One-sided, or a scaly edge", "against": ""},
   {"test": "cbc", "supports": "Many flares, or infected", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "All over 2 to 3 times a day, and at once after a short, not hot, bath", "calc": null},
    "note": "Every day, also when the skin is clear. No soap on the patches.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Face and folds: twice a day for up to 2 weeks, then look again", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Body, arms and legs: twice a day for up to 2 weeks, then look again (1 week when severe)",
     "calc": null
    },
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day, twice a day if needed", "calc": null},
    "note": "For the itch and the sleep.",
    "link": "#/drug/cetirizine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Cetirizine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Cetirizine: half the dose (5 mg) when CrCl is under 30 (this guide's cetirizine card)."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "POTASSIUM PERMANGANATE",
    "formulation": "Potassium permanganate crystals (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Soaks in very pale pink water (1 in 10,000) for 10 to 15 minutes, up to 3 times a day",
     "calc": null
    },
    "note": "While it is wet and oozing. A few crystals in a basin: dark water burns. It stains.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 to 7 days", "calc": null},
    "note": "Only with pus or yellow crusts, spreading redness or a fever.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {"text": "30 mg (one and a half 20 mg tablets) once each morning for 5 to 7 days, then stop", "calc": null},
    "note": "Only for a severe flare that keeps them from sleep or work. STG 2024 gives the same 30 mg as 10 mg three times a day. Not with an infection, varicella, possible TB or psoriasis. Check the sugar.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; give the lowest dose that works."},
     "breastfeeding": {"action": "warn", "text": "Prednisolone passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Grease every day, short lukewarm baths, cotton next to the skin, no soap on the patches. Step the steroid cream down as it clears. No better after 2 weeks: is it a fungus, scabies or contact? Then dermatology.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch112"],
  "short": "Eczema",
  "weights": {"rash-itch": 2.8, "vaginal-discharge": 0.15, "ear": 0.8},
  "signs": [
   "eczema",
   "exzema",
   "eczyma",
   "atopic dermatitis",
   "elbow folds",
   "behind the knees",
   "flexural",
   "lichenified"
  ],
  "look": [
   {"sys": "skin", "text": "Elbow and knee folds, hands; dry, thick, or wet; yellow crusts"}
  ],
  "first": [],
  "avoid": "Antibiotics for eczema without pus, crusts or fever",
  "avoidOnly": {
   "complaints": ["rash-itch"],
   "notSites": ["pus", "pale", "dark", "purple", "face", "scalp", "groin", "anus", "sun", "bite", "wheals"]
  },
  "finds": [
   ["flexures", 3],
   ["thick-dry", 2],
   ["weepy", 2],
   ["golden", 1]
  ]
 }
});
