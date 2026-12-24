OPD_DATA.add("ddx", {
 "lung-cancer": {
  "name": "Lung cancer",
  "page": "lung-cancer-adult",
  "ask": [
   "Over 40, with a cough for over 3 weeks, blood, weight loss or a hoarse voice?",
   "Smoker, bukhari smoke, or years in a mine, quarry or tunnel?",
   "Treated for TB with a negative test, and no better?",
   "A dull ache day and night, shoulder pain with a weak hand, or a swollen face and neck?",
   "A neck gland, or fingers that have become clubbed?"
  ],
  "exam": ["general", "chest", "nodes", "hands", "abdomen"],
  "tests": [
   {
    "test": "cxr",
    "supports": "A mass, a collapsed part, fluid on one side",
    "against": "Normal in some: repeat, or CT if the story fits"
   },
   {"test": "xpert", "supports": "TB looks the same", "against": "Negative with a shadow that stays: CT"},
   {"test": "ct-chest", "supports": "At the referral hospital", "against": ""},
   {"test": "calcium", "supports": "High: thirst, confusion", "against": ""},
   {"test": "cbc", "supports": "", "against": ""}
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
    "note": "For the pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CODEINE PHOSPHATE",
    "formulation": "Codeine phosphate 15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "30 mg (2 tablets) every 6 hours when needed, for up to 3 days", "calc": null},
    "note": "For stronger pain or a cough that does not stop. Morphine when it is not enough. No driving. Give senna with it.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Codeine: NEMF pregnancy category C; paracetamol first."},
     "breastfeeding": {"action": "hide", "text": "Codeine: the NEMF lists breastfeeding as a contraindication."},
     "minAgeY": 12
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: avoid codeine, or give less, in kidney impairment."}
    ],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Chest X-ray today, sputum for TB, and refer within 2 weeks. A negative TB test with a shadow that stays needs a CT, not TB treatment. Stop smoking now.",
  "sources": ["stg2024", "guide", "murtagh-ch30"],
  "short": "Lung cancer",
  "weights": {"chest-pain": 0.5, "breathlessness": 0.5},
  "signs": ["hoarse", "hoarseness", "hoarse voice", "lung mass", "clubbing", "finger clubbing"],
  "look": [
   {"sys": "general", "text": "Clubbed fingers, wasting"},
   {"sys": "nodes", "text": "Gland above the collarbone"}
  ],
  "first": [
   {"test": "cxr", "when": null},
   {"test": "xpert", "when": null}
  ],
  "avoid": null,
  "fromAge": 40,
  "finds": [
   ["clubbing", 3],
   ["hard-neck", 3],
   ["virchow", 2],
   ["horner", 2],
   ["wheeze-one", 2],
   ["stony", 1],
   ["wasted", 1]
  ],
  "often": "ask for a chest X-ray"
 }
});
