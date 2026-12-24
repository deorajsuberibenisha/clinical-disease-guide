OPD_DATA.add("ddx", {
 "coccydynia": {
  "name": "Tailbone pain (coccydynia)",
  "page": "coccydynia",
  "ask": [
   "Hurts on sitting and on getting up, right at the tailbone?",
   "A fall on the buttocks, a birth, or long sitting before it?",
   "A lump, pus or fever? An abscess in the cleft.",
   "Weight loss, night pain or bleeding from the rectum? Look further."
  ],
  "exam": ["general", "back", "rectal", "skin"],
  "tests": [
   {"test": "xray-spine", "supports": "Only if no better after 2 weeks, or after a hard fall", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for a week or two", "calc": null},
    "note": "A cushion with the back cut out, warm baths, soft stools. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
  "noFirstLineVerdict": "A cushion with the back cut out, warm baths, soft stools. Most settle in weeks to months.",
  "sources": ["guide", "murtagh-ch27"],
  "short": "Tailbone pain",
  "weights": {"back-pain": 0.3, "fever": -2},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "Tender tip of the tailbone"},
   {"sys": "skin", "text": "Abscess in the cleft"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["coccyx", 3],
   ["abscess", 1]
  ]
 }
});
