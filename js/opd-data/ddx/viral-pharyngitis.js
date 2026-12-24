OPD_DATA.add("ddx", {
 "viral-pharyngitis": {
  "name": "Viral sore throat (pharyngitis)",
  "page": "urti-adult",
  "ask": [
   "Runny or blocked nose, cough, hoarse voice or red eyes with it? These point to a virus.",
   "Only a mild fever, and the throat red or even normal-looking, with no pus on the tonsils?",
   "Others at home or work with a cold or flu?",
   "Not better after 2 to 3 days, or getting worse? Think again of strep or an abscess (STG 2024)."
  ],
  "exam": ["mouth-ears", "nodes", "nose-sinuses", "chest"],
  "tests": [],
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
    "note": "With salt-water gargles (1 teaspoon of salt in a glass of warm water) 2 to 3 times a day and plenty of fluids (STG 2024). No antibiotic: it does not help a viral sore throat. Review in 2 to 3 days if not better.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg (1 tablet) three times daily after food, for a few days", "calc": null},
    "note": "Not with a stomach ulcer or bleeding, heart failure, or asthma made worse by aspirin (this guide's ibuprofen card).",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C). Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate kidney disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["stg2024", "neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch61"],
  "short": "Viral sore throat",
  "weights": {"sore-throat": 3, "cough": 2, "fever": 2},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Red throat without pus on the tonsils"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["throat-red", 3],
   ["clear-nose", 2]
  ]
 }
});
