OPD_DATA.add("ddx", {
 "muscle-spine": {
  "name": "Muscle strain or pain from the spine",
  "page": "lbp-adult",
  "ask": [
   "Worse on moving, bending or lifting, and easier lying still?",
   "Heavy work, a fall, or a hard cough before it?",
   "Follows a band round one side, or tingles? Look for the blisters of shingles.",
   "Night pain, fever, weight loss or weak legs? Think of spinal TB or cancer."
  ],
  "exam": ["general", "abdomen", "loin", "skin", "cns"],
  "tests": [
   {"test": "urine-re", "supports": "", "against": "Blood or pus cells: a stone or infection"}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for a few days", "calc": null},
    "note": "Stay active; heat and simple exercises. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["stg2024", "guide"]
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
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Muscle or spine pain",
  "weights": {"abdominal-pain": 0.7},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Blisters in a band (shingles)"},
   {"sys": "msk", "text": "Tender spine"}
  ],
  "first": [],
  "avoid": null
 }
});
