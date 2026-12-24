OPD_DATA.add("ddx", {
 "muscle-spine": {
  "name": "Mechanical back pain or muscle strain",
  "page": "lbp-adult",
  "ask": [
   "Worse on moving, bending or lifting, and easier lying still?",
   "Heavy work, a load on the back, a long drive, or a hard cough before it?",
   "Goes below the knee, with tingling? Sciatica. In a band round one side? Look for the blisters of shingles.",
   "Fever, weight loss, night pain, weak legs, or cannot pass urine? Then it is not this."
  ],
  "exam": ["general", "back", "leg-nerves", "abdomen", "loin", "skin"],
  "tests": [
   {"test": "urine-re", "supports": "", "against": "Blood or pus cells: a stone or infection"},
   {
    "test": "xray-spine",
    "supports": "Only with a warning sign, or after 6 weeks",
    "against": "Wear on the film is common without pain"
   }
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks at most", "calc": null},
    "note": "Keep moving, and back to normal work as soon as it allows. Heat, or ice in the first days (STG 2024). Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["stg2024", "guide", "neml2025"]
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
    "note": "With ibuprofen, or alone when an NSAID does not suit. Weak on its own for back pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "stg2024"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once daily, while on the NSAID", "calc": null},
    "note": "Over 65, or on aspirin or a steroid.",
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
    "formulary": "DICLOFENAC SODIUM",
    "formulation": "Diclofenac sodium 25mg/mL for both IM and IV injection (3mL) ampoule",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "75 mg deep IM once", "calc": null},
    "note": "Severe pain only, then tablets. Not day after day. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": "#/drug/diclofenac",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diclofenac: avoid in pregnancy, especially from 20 weeks (this guide's diclofenac card; NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: diclofenac is not recommended in moderate kidney impairment."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "NEMF: diclofenac is not recommended in severe kidney impairment."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CODEINE PHOSPHATE",
    "formulation": "Codeine phosphate 15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "30 mg (2 tablets) every 6 hours when needed, for up to 3 days", "calc": null},
    "note": "Only when an NSAID does not suit. No driving. Give senna with it.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Codeine: NEMF pregnancy category C; paracetamol first."},
     "breastfeeding": {"action": "hide", "text": "Codeine: the NEMF lists breastfeeding as a contraindication."},
     "minAgeY": 12
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: avoid codeine, or give less, in kidney impairment."}
    ],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Keep moving, heat, and exercises from the physiotherapist. Most are better in 2 to 6 weeks.",
  "sources": ["stg2024", "guide", "murtagh-ch27"],
  "short": "Mechanical back pain",
  "weights": {"back-pain": 3, "abdominal-pain": 0.7, "fever": -1, "chest-pain": 0.4},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "Spine: tender on one bone? Muscle spasm"},
   {"sys": "skin", "text": "Blisters in a band (shingles)"}
  ],
  "first": [],
  "avoid": null,
  "against": [
   "fever",
   "febrile",
   "fvr",
   "temp",
   "high temp",
   "pyrexia",
   "puo",
   "fuo",
   "rigors",
   "chills",
   "weight loss",
   "lost weight",
   "losing weight",
   "night sweats",
   "night sweat",
   "evening fever",
   "gibbus"
  ],
  "finds": [
   ["wall-pain", 3],
   ["spasm", 2],
   ["one-vertebra", 2],
   ["band-blisters", 3],
   ["vesicles-band", 3]
  ]
 }
});
