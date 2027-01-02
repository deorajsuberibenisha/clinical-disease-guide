OPD_DATA.add("ddx", {
 "meralgia": {
  "name": "Meralgia paraesthetica",
  "page": "meralgia-paresthetica",
  "ask": [
   "Burning or numb patch on the outer thigh only?",
   "Tight kera or belt, tight trousers, pregnancy, weight?",
   "No weakness, no back pain, knee reflex normal? If not, look at the back."
  ],
  "exam": ["sensory", "leg-nerves", "back"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 7 to 10 days", "calc": null},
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
   }
  ],
  "noFirstLineVerdict": "Loosen the kera or belt, lose weight, no long standing. It is harmless and most are better within weeks to months.",
  "sources": ["guide"],
  "short": "Meralgia paraesthetica",
  "weights": {"limb-weakness": 0.7},
  "signs": ["meralgia", "meralgia paraesthetica", "meralgia paresthetica"],
  "look": [
   {"sys": "cns", "text": "Outer thigh only; power and knee reflex normal"},
   {"sys": "abdomen", "text": "Belt, waist, a mass in the groin"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["numb-thigh", 3]
  ]
 }
});
