OPD_DATA.add("ddx", {
 "ear-furuncle": {
  "name": "Furuncle of the ear canal",
  "page": "otitis-adult",
  "ask": [
   "Very painful spot at the opening, worse on chewing?",
   "Comes back? RBS, HIV.",
   "Redness spreading, fever, swelling behind the ear?"
  ],
  "exam": ["ears", "nodes"],
  "tests": [
   {"test": "rbs", "supports": "Every one", "against": ""}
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 3 days", "calc": null},
    "note": "With paracetamol for a bad night. Not with dengue, an ulcer, heart failure, renal disease, or asthma made worse by NSAIDs.",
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
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 to 7 days", "calc": null},
    "note": "Fever, spreading redness, diabetes. Stocked from the district hospital up.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Warm wet cloth 10 minutes, 4 times a day. Pointing: open it with a needle or small blade. Do not squeeze.",
  "sources": ["guide", "murtagh-ch39", "neml2025"],
  "short": "Furuncle of the ear canal",
  "weights": {"ear": 1.3},
  "signs": ["furuncle in canal", "furuncle", "boil in canal"],
  "look": [
   {"sys": "ent", "text": "One red, sore lump just inside the opening"}
  ],
  "first": [
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["canal-boil", 3],
   ["canal-sore", 2]
  ]
 }
});
