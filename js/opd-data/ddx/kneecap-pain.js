OPD_DATA.add("ddx", {
 "kneecap-pain": {
  "name": "Pain behind the kneecap",
  "page": "patellofemoral-pain",
  "ask": [
   "Under 40, front of the knee, worse on stairs, downhill, squatting, or after long sitting?",
   "No swelling, no locking, no giving way?",
   "New training, steep paths with loads?",
   "Teenager, sore lump just below the kneecap? Osgood-Schlatter: it settles when growth ends.",
   "Teenager with a limp, or a hip that hurts on turning? Examine the hip."
  ],
  "exam": ["general", "joint", "msk"],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "Not needed",
    "against": "An injury, swelling, night pain, or no better after 3 months"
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
    "note": "When needed; the exercises do the work.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for a few days", "calc": null},
    "note": "For a bad spell. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["neml2025", "murtagh-ch55"]
   }
  ],
  "noFirstLineVerdict": "Strengthen the hip and thigh for 6 to 12 weeks. Less downhill and squatting for now, not full rest. No lasting harm to the knee.",
  "sources": ["guide", "murtagh-ch55"],
  "short": "Pain behind the kneecap",
  "weights": {"joint-pain": 1, "fever": -2},
  "signs": ["patellofemoral", "osgood"],
  "look": [
   {"sys": "msk", "text": "Squat brings it on; no fluid; then turn the hip"}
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
   "gibbus",
   "hot joint",
   "hot and swollen",
   "hot swollen",
   "hot and red",
   "red hot",
   "red and hot",
   "red and swollen",
   "swollen and red",
   "swollen and hot",
   "hot to touch"
  ],
  "finds": [
   ["kneecap", 3],
   ["hip-in", 1]
  ]
 }
});
