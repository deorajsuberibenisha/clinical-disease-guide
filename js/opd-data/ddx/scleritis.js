OPD_DATA.add("ddx", {
 "scleritis": {
  "name": "Episcleritis or scleritis",
  "page": "scleritis",
  "ask": [
   "Boring pain that wakes them, worse on moving the eye? Scleritis.",
   "Only a red, slightly sore patch? Episcleritis.",
   "Rheumatoid arthritis, rash, haematuria?",
   "Vision less?"
  ],
  "exam": ["eyes", "joint", "skin"],
  "tests": [
   {"test": "crp", "supports": "Scleritis", "against": ""},
   {"test": "rheumatoid-factor", "supports": "Scleritis", "against": ""},
   {"test": "urine-re", "supports": "Blood or protein: vasculitis", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "600 mg (1½ tablets) 3 times a day with food, until the eye team has seen it", "calc": null},
    "note": "Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "formulary": "INDOMETHACIN",
    "formulation": "Indomethacin 25mg capsule",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "50 mg (2 capsules) 3 times a day with food", "calc": null},
    "note": "In place of ibuprofen. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Indomethacin: NEMF pregnancy category C, and NSAIDs are avoided in pregnancy, above all from 20 weeks."
     },
     "breastfeeding": {"action": "warn", "text": "Indomethacin: passes into milk; the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: the lowest dose of indomethacin for the shortest time in renal impairment."
     },
     {"belowCrcl": 30, "action": "hide", "text": "NEMF: avoid indomethacin in severe renal impairment."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE ACETATE",
    "formulation": "Prednisolone acetate 1% eye drop (5mL)",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid drops without a slit lamp", "calc": null},
    "note": "They make herpes, fungus and bacteria worse, and raise the eye pressure.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Scleritis: eye team the same day.",
  "sources": ["guide", "murtagh-ch40"],
  "short": "Episcleritis or scleritis",
  "weights": {"eye": 0.8},
  "signs": ["scleritis", "episcleritis"],
  "look": [
   {"sys": "eyes", "text": "Deep red or violet, tender through the lid"},
   {"sys": "msk", "text": "Hands: rheumatoid arthritis"}
  ],
  "first": [
   {"test": "crp", "when": "scleritis"},
   {"test": "urine-re", "when": "scleritis"}
  ],
  "avoid": null,
  "finds": [
   ["violet", 3],
   ["red-one", 2]
  ]
 }
});
