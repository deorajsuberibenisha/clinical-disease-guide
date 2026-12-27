OPD_DATA.add("ddx", {
 "contusion": {
  "name": "Contusion or haematoma",
  "page": "trauma-adult",
  "ask": [
   "With what, how hard, when?",
   "Does the bone itself hurt? Can they use the limb, or take 4 steps?",
   "Swelling that grows, tight, very painful? Compartment syndrome.",
   "On an anticoagulant, or bruises without a blow?"
  ],
  "exam": ["limb", "msk", "skin"],
  "tests": [
   {"test": "xray-limb", "supports": "Bone tender, or they cannot use the limb", "against": ""},
   {"test": "inr", "supports": "On warfarin", "against": ""}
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
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Rest, ice for 20 minutes at a time, a firm bandage, keep it raised, for 2 days. No massage. Then move it.",
  "sources": ["murtagh-ch122", "guide"],
  "short": "Contusion or haematoma",
  "weights": {"injury": 2.1},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "Is the bone itself tender? Is it tight?"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["bruise-big", 3]
  ]
 }
});
