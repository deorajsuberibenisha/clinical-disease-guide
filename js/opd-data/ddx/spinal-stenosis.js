OPD_DATA.add("ddx", {
 "spinal-stenosis": {
  "name": "Lumbar spinal stenosis",
  "page": "lumbar-spinal-stenosis",
  "ask": [
   "Over 50, with legs that turn heavy, numb or sore on walking or standing?",
   "Better on sitting or bending forward; easier uphill or behind a cart?",
   "Calf cramp that goes on just standing still, in a smoker? Blocked leg arteries: feel the foot pulses.",
   "Weak legs or trouble passing urine? Refer now."
  ],
  "exam": ["general", "back", "leg-nerves", "calves"],
  "tests": [
   {"test": "xray-spine", "supports": "Wear, or a slip of one vertebra", "against": ""},
   {"test": "mri-spine", "supports": "When an operation is considered", "against": ""},
   {"test": "rbs", "supports": "Diabetic nerves can feel the same", "against": ""}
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
    "note": "With exercises that bend forward, and walking with rests.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks", "calc": null},
    "note": "Short courses only at this age. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
   }
  ],
  "noFirstLineVerdict": "Exercises that bend forward, a stick, walking with rests. Refer if no better after 3 months, or the legs are weak.",
  "sources": ["guide", "murtagh-ch27"],
  "short": "Spinal stenosis",
  "weights": {"back-pain": 1.2, "fever": -2, "limb-weakness": 0.8},
  "signs": [],
  "look": [
   {"sys": "cvs", "text": "Foot pulses"}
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
  "fromAge": 50,
  "finds": [
   ["extension", 3],
   ["no-foot-pulses", 1]
  ]
 }
});
