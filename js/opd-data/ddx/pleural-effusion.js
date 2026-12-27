OPD_DATA.add("ddx", {
 "pleural-effusion": {
  "name": "Pleural effusion (TB, empyema, other)",
  "page": "pleural-effusion-adult",
  "ask": [
   "Sharp pain on breathing in, which eased as the breathlessness grew?",
   "Evening fever, sweats, weight loss, TB at home? One side in a young adult is TB until shown otherwise.",
   "Pneumonia lately, and the fever is back? That is pus.",
   "Pedal oedema, liver or renal disease? Then usually both sides: treat the cause, no tap first.",
   "Over 40, a smoker, or cancer before?"
  ],
  "exam": ["general", "chest", "nodes", "heart", "jvp-legs"],
  "tests": [
   {"test": "cxr", "supports": "White base with a curved upper edge", "against": "Needs about 200 mL to show"},
   {"test": "ultrasound-chest", "supports": "Fluid; loculated in pus", "against": ""},
   {
    "test": "pleural-fluid",
    "supports": "Mostly lymphocytes, ADA over 40: TB. Pus or pH 7.2 or less: drain",
    "against": ""
   },
   {
    "test": "xpert",
    "supports": "TB in the sputum too",
    "against": "Negative does not exclude TB round the lung"
   },
   {"test": "hiv-rapid", "supports": "", "against": ""},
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
    "note": "For the pain (STG 2024).",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food", "calc": null},
    "note": "STG 2024. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "Pus, or fluid with pneumonia: with metronidazole, and a chest drain. For 3 to 6 weeks in all, orally later. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily", "calc": null},
    "note": "Where only 250 mg vials are stocked: pus, or fluid with pneumonia. Give the first dose, then refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "500 mg (one 100 mL bottle) IV over 20 minutes, 8-hourly", "calc": null},
    "note": "With ceftriaxone, for pus.",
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
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Chest X-ray, then a tap guided by ultrasound, before any TB treatment. No more than 1.5 L at a time. Refer: TB through the TB programme, pus for a chest drain.",
  "sources": ["stg2024", "guide", "tb2024", "murtagh-ch30"],
  "short": "Pleural effusion or empyema",
  "weights": {"chest-pain": 1.3, "breathlessness": 1},
  "signs": [
   "stony dull",
   "pleural effusion",
   "empyema",
   "dull base",
   "dull at the right base",
   "dull at the left base",
   "dull at right base",
   "dull at left base",
   "dull over the right base",
   "dull over the left base",
   "dull right base",
   "dull left base"
  ],
  "look": [
   {"sys": "resp", "text": "One base stony dull, no breath sounds"},
   {"sys": "nodes", "text": "Neck nodes"}
  ],
  "first": [
   {"test": "cxr", "when": null},
   {"test": "ultrasound-chest", "when": "fluid"},
   {"test": "xpert", "when": null},
   {"test": "hiv-rapid", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["stony", 3],
   ["none-base", 3],
   ["vr-down", 2],
   ["trachea-away", 2],
   ["exp-less", 2],
   ["matted", 1]
  ]
 }
});
