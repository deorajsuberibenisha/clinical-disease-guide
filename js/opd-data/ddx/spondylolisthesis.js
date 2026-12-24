OPD_DATA.add("ddx", {
 "spondylolisthesis": {
  "name": "Slipped vertebra (spondylolisthesis)",
  "page": "spondylolisthesis",
  "ask": [
   "Worse on standing, walking or bending back; better on sitting?",
   "A teenager in sport or with heavy loads, or a woman over 50?",
   "A step felt between two vertebrae? Tight hamstrings?",
   "Pain, numbness or weakness in the legs?"
  ],
  "exam": ["general", "back", "leg-nerves"],
  "tests": [
   {"test": "xray-spine", "supports": "The side view shows the slip and its grade", "against": ""},
   {"test": "mri-spine", "supports": "If the legs are weak or numb", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks", "calc": null},
    "note": "Rest from the sport or the loads that bring it on; physiotherapy for the trunk muscles. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["guide", "neml2025"]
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
    "note": "When an NSAID does not suit.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Rest from the sport or the loads that bring it on, and physiotherapy. Refer with weak legs, or a slip of more than half the vertebra.",
  "sources": ["guide", "murtagh-ch27"],
  "short": "Slipped vertebra",
  "weights": {"back-pain": 0.7, "fever": -2},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "A step in the low spine, tight hamstrings"}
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
   ["step", 3],
   ["extension", 1]
  ]
 }
});
