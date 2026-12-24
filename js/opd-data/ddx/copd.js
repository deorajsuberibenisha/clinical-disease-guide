OPD_DATA.add("ddx", {
 "copd": {
  "name": "COPD or chronic bronchitis",
  "page": "copd-adult",
  "ask": [
   "Smoker, or years of smoke from a bukhari, wood stove or open fire?",
   "Cough with sputum most days, worse in winter?",
   "Breathless on exertion, slowly worse over the years?",
   "Now more breathless, with more sputum, or sputum turned yellow or green? That is an exacerbation."
  ],
  "exam": ["general", "hands", "chest", "jvp-legs"],
  "tests": [
   {
    "test": "cxr",
    "supports": "Over-inflated lungs. In an exacerbation it looks for pneumonia, a pneumothorax or heart failure",
    "against": ""
   },
   {"test": "ecg", "supports": "Right heart strain or an arrhythmia", "against": ""},
   {
    "test": "cbc",
    "supports": "Raised haemoglobin from long-standing low oxygen; raised white cells with infection",
    "against": ""
   }
  ],
  "treatment": [
   {
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol 100µg inhaler (200 actuations)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 to 2 puffs when needed; in an exacerbation, 4 to 8 puffs through a spacer", "calc": null},
    "note": "",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "TIOTROPIUM",
    "formulation": "Tiotropium 2.5µg Metered-dose inhaler (120 actuations)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Maintenance: 2 puffs (2.5 µg each) once daily", "calc": null},
    "note": "Tiotropium is a once-daily medicine (this guide's COPD chapter); STG 2024 writes 2 puffs twice daily. Stopping smoking and cooking smoke does the most good.",
    "link": "#/drug/tiotropium",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl under 60, watch closely for anticholinergic effects (dry mouth, urinary retention)."
     }
    ],
    "sources": ["guide", "stg2024", "neml2025"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "Exacerbation with more purulent sputum plus more breathlessness or sputum: 500 mg (2 capsules) three times daily for 5 days",
     "calc": null
    },
    "note": "",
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
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "Exacerbation: 200 mg on the first day, then 100 mg once daily (5 days in all)", "calc": null},
    "note": "",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": 12
    },
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 400mg+Trimethoprim 80mg) tablet",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {"text": "Exacerbation: 960 mg (2 tablets) twice daily for 5 days", "calc": null},
    "note": "",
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
    "sources": ["stg2024"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Exacerbation: 40 mg once daily for 5 days", "calc": null},
    "note": "",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol respiratory 5mg/mL solution (15mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Exacerbation: 2.5 to 5 mg nebulised every 4 to 6 hours (more often at first); controlled oxygen to SpO₂ 88 to 92%",
     "calc": null
    },
    "note": "",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "formulary": "IPRATROPIUM",
    "formulation": "Ipratropium respiratory 0.25mg/mL solution (15mL) bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Exacerbation: 500 µg (2 mL) nebulised with the salbutamol every 4 to 6 hours", "calc": null},
    "note": "",
    "link": "#/drug/ipratropium",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch32"],
  "short": "COPD or chronic bronchitis",
  "weights": {"cough": 2, "chest-pain": 0.5, "breathlessness": 1.7},
  "signs": [],
  "look": [
   {"sys": "resp", "text": "Wheeze, poor air entry"},
   {"sys": "cvs", "text": "Raised JVP, ankle oedema"},
   {"sys": "general", "text": "Nicotine stains, cyanosis"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["barrel", 3],
   ["pursed", 3],
   ["wheeze", 2],
   ["poor-entry", 2],
   ["hyper-both", 2],
   ["raised", 1],
   ["oedema", 1],
   ["tar", 2],
   ["blue-lips", 1]
  ]
 }
});
