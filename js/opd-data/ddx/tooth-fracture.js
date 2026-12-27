OPD_DATA.add("ddx", {
 "tooth-fracture": {
  "name": "Crown or root fracture of a tooth",
  "page": "dental-trauma",
  "ask": [
   "Pink or red spot in the break? The pulp is open: dentist today.",
   "Where is the piece? Keep it wet; it can be bonded.",
   "Do the teeth still meet?",
   "Lip swollen? A piece may be in it."
  ],
  "exam": ["teeth", "face"],
  "tests": [
   {"test": "xray-jaw", "supports": "", "against": ""}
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
    "dose": {"text": "400 mg every 8 hours with food, for 3 to 5 days", "calc": null},
    "note": "Works best for tooth pain, with paracetamol. Not with dengue, bleeding, an ulcer, heart failure, renal disease, or asthma made worse by NSAIDs.",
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
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "Only with a wound: if the last one was over 5 years ago, or not known.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Rinse, cover a sharp edge, soft food, no hot or cold. Dentist within 1 to 2 days; today when the pulp shows or the tooth is loose.",
  "sources": ["guide", "stg2024"],
  "short": "Tooth fracture",
  "weights": {"mouth": 0.8},
  "signs": ["fractured tooth", "crown fracture", "pulp exposed", "exposed pulp"],
  "look": [
   {"sys": "ent", "text": "Pink or red spot in the break; tooth loose?"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["tooth-broken", 3],
   ["pulp-red", 3]
  ]
 }
});
