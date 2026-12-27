OPD_DATA.add("ddx", {
 "bartholin": {
  "name": "Bartholin cyst or abscess",
  "page": "bartholin-cyst",
  "ask": [
   "A swelling on one side, low at the opening?",
   "Hot and very painful, cannot sit or walk?",
   "Painless, there for months?",
   "Opened before, and back again?",
   "From 40, or hard and fixed? It needs a biopsy."
  ],
  "exam": ["general", "vulva", "speculum"],
  "tests": [
   {"test": "rbs", "supports": "An abscess", "against": ""},
   {"test": "pus-swab", "supports": "Comes back, or an STI is possible", "against": ""},
   {"test": "cervix-biopsy", "supports": "Hard, fixed, or from 40", "against": ""},
   {"test": "hiv-rapid", "supports": "An STI is possible: with syphilis serology", "against": ""}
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
    "note": "For pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, when needed", "calc": null},
    "note": "For pain. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 400mg+Trimethoprim 80mg) tablet",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {"text": "960 mg (2 tablets) twice daily for 7 days", "calc": null},
    "note": "With metronidazole, only when the redness spreads, with fever, diabetes, or when it comes back. It does not replace opening it.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Co-trimoxazole: the NEMF lists pregnancy at term as a contraindication (category C)."
     },
     "breastfeeding": {"action": "warn", "text": "Co-trimoxazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 15 to 30, give half the dose (480 mg, 1 tablet, twice daily)."
     },
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "400 mg twice daily for 7 days", "calc": null},
    "note": "With the co-trimoxazole. No alcohol during it and for 3 days after (NEMF).",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Painless: leave it. Small and sore: sit in warm water several times a day. An abscess needs an opening that stays open (a small balloon catheter, or the edges stitched back): refer. A simple cut closes, and it comes back.",
  "sources": ["guide"],
  "short": "Bartholin cyst or abscess",
  "weights": {"vaginal-discharge": 0.35},
  "signs": ["bartholin", "bartholins", "bartholin s"],
  "look": [
   {"sys": "abdomen", "text": "One side, low at the opening: soft or hot?"}
  ],
  "first": [],
  "avoid": null,
  "who": "f",
  "finds": [
   ["bartholin-hot", 3],
   ["bartholin-soft", 3]
  ]
 }
});
