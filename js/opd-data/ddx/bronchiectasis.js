OPD_DATA.add("ddx", {
 "bronchiectasis": {
  "name": "Lung damaged after TB or infection (bronchiectasis)",
  "page": "bronchiectasis-adult",
  "ask": [
   "Cupfuls of sputum on most days, for months?",
   "TB, measles, whooping cough or a bad pneumonia before?",
   "Blood in the sputum? How much?",
   "More sputum, thicker or green, or a fever: a flare.",
   "Treated for TB again without a positive test?"
  ],
  "exam": ["general", "chest", "hands"],
  "tests": [
   {
    "test": "xpert",
    "supports": "TB again? Test before any TB treatment",
    "against": "Can stay positive for years after a cure: ask the TB programme"
   },
   {"test": "cxr", "supports": "Tram lines, rings, old scars", "against": "Can look normal"},
   {"test": "ct-chest", "supports": "Shows it", "against": ""},
   {"test": "cbc", "supports": "Anaemia; raised white cells in a flare", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "Flare: 500 mg (2 capsules) 3 times a day for 14 days", "calc": null},
    "note": "STG 2024: 7 to 10 days. Send sputum for culture first where you can.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 400mg+Trimethoprim 80mg) tablet",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {"text": "Flare: 960 mg (2 tablets) twice a day for 14 days", "calc": null},
    "note": "STG 2024: 7 to 10 days.",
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
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol 100µg inhaler (200 actuations)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2 puffs before clearing the chest, and every 8 hours when needed", "calc": null},
    "note": "STG 2024 also lists Deriphyllin SR 300 mg once a day. It clashes with ciprofloxacin and erythromycin.",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Twice a day for 10 minutes: lie with the bad side up, cough it out, then breathe slowly and deeply. Refer every new case (STG 2024). A cupful of blood: lie on the bleeding side, refer now.",
  "sources": ["stg2024", "guide", "neml2025"],
  "short": "Lung damaged after TB",
  "weights": {"breathlessness": 0.5},
  "signs": ["clubbing", "finger clubbing", "clubbed fingers", "bronchiectasis", "tram lines", "signet ring"],
  "look": [
   {"sys": "resp", "text": "Coarse crackles over one part"},
   {"sys": "general", "text": "Clubbed fingers, wasting"}
  ],
  "first": [
   {"test": "xpert", "when": null},
   {"test": "cxr", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["crackles-coarse", 3],
   ["clubbing", 3],
   ["wasted", 1]
  ]
 }
});
