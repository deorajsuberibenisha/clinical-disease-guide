OPD_DATA.add("ddx", {
 "jaw-dislocation": {
  "name": "Temporomandibular joint dislocation",
  "page": "dental-trauma",
  "ask": [
   "After a yawn, a bite or a dental visit?",
   "Mouth stuck open, chin forward or to one side?",
   "After a blow? X-ray before you reduce it.",
   "Metoclopramide or an antipsychotic? Dystonia looks alike.",
   "Before?"
  ],
  "exam": ["face", "teeth"],
  "tests": [
   {"test": "xray-jaw", "supports": "After a blow", "against": ""}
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
   }
  ],
  "noFirstLineVerdict": "Sitting, head supported. Thumbs wrapped in gauze on the lower molars: press down and back, then lift the chin. Bandage for a day; no wide yawning, soft food for 2 to 3 weeks.",
  "sources": ["guide"],
  "short": "TMJ dislocation",
  "weights": {"mouth": 0.2},
  "signs": ["jaw dislocation", "tmj dislocation", "dislocated jaw", "jaw dislocated"],
  "look": [
   {"sys": "head", "text": "Hollow in front of the ear, chin forward"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["jaw-out", 3],
   ["bite-off", 1]
  ]
 }
});
