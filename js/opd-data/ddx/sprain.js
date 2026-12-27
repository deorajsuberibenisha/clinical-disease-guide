OPD_DATA.add("ddx", {
 "sprain": {
  "name": "Ligament sprain or tear",
  "page": "sprain-adult",
  "ask": [
   "Twisted, wrenched or landed badly? Could they walk on it at once?",
   "A pop, swelling within 2 hours (blood in the joint), or the knee gives way? A torn ligament.",
   "Knee locks, or swells the next day? A torn cartilage (meniscus).",
   "Pain on the bone itself, or cannot take 4 steps? X-ray for a break.",
   "Patella or shoulder slipped out and back?"
  ],
  "exam": ["general", "joint", "limb", "msk"],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "",
    "against": "A break. Only when the ankle or knee rules say so (see the card)"
   },
   {"test": "mri-joint", "supports": "Torn ligament or cartilage, when surgery is planned", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 3 to 5 days", "calc": null},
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
    "note": "With ibuprofen, or alone when an NSAID does not suit.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "stg2024"]
   }
  ],
  "noFirstLineVerdict": "Rest it for 2 days, ice 15 minutes at a time, a firm bandage, keep it raised. Then move and load it early, with balance exercises. See it again after a week.",
  "sources": ["stg2024", "guide", "murtagh-ch55", "murtagh-ch56"],
  "short": "Ligament sprain or tear",
  "weights": {"joint-pain": 1.4, "fever": -2, "injury": 1.3},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "Where exactly it is sore: ligament or bone; is it loose?"}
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
   ["ligament", 3],
   ["locks", 2],
   ["swollen-one", 1]
  ]
 }
});
