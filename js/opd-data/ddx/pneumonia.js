OPD_DATA.add("ddx", {
 "pneumonia": {
  "name": "Community-acquired pneumonia",
  "page": "pneumonia-adult",
  "ask": [
   "Fever or rigors, with yellow, green or rusty sputum?",
   "Pain on one side of the chest on breathing in?",
   "Breathless, or breathing fast?",
   "Older person: new confusion, falls or not eating? Cough and fever can be slight.",
   "Diabetes, heart, lung, kidney or liver disease, heavy drinking or HIV?"
  ],
  "exam": ["general", "chest", "heart"],
  "tests": [
   {
    "test": "cxr",
    "supports": "Consolidation (one lobe or patchy)",
    "against": "A clear film makes bacterial pneumonia unlikely"
   },
   {
    "test": "cbc",
    "supports": "Raised neutrophils. White cells under 4 or over 20 mark severe pneumonia",
    "against": ""
   },
   {"test": "rft", "supports": "Urea over 7 mmol/L adds a CURB-65 point", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 capsules) three times daily for 7 days", "calc": null},
    "note": "This guide's pneumonia chapter (ATS/IDSA 2019) uses 1 g (4 capsules) three times daily, and 5 days is enough once the patient has been without fever for 2 to 3 days. Review in 48 hours: if not better, add doxycycline for atypical pneumonia and think of TB.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["stg2024", "neml2025", "guide", "murtagh-ch32"]
   },
   {
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 400mg+Trimethoprim 80mg) tablet",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {"text": "960 mg (2 tablets) twice daily for 7 days", "calc": null},
    "note": "STG 2024 alternative, for example with a penicillin allergy.",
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
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "100 mg twice daily for 5 to 7 days", "calc": null},
    "note": "Added to amoxicillin when atypical pneumonia is likely (gradual onset, dry cough, headache, few chest signs) or there is no improvement in 2 days; alone with a penicillin allergy.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": 12
    },
    "renal": [],
    "sources": ["guide", "murtagh-ch32"]
   },
   {
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "1 g (2 vials of 500 mg) IV 6-hourly, with gentamicin", "calc": null},
    "note": "STG 2024, for pneumonia with respiratory distress. Give the first dose and refer if the patient is severely ill.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {"text": "80 mg (one 2 mL vial) IV once daily, with ampicillin", "calc": null},
    "note": "STG 2024 dose. This guide's pneumonia chapter doses gentamicin at 5 to 7 mg/kg once daily. Check renal function.",
    "link": "#/drug/gentamicin",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Gentamicin: NEMF pregnancy category D."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "1 to 2 g IV once daily, with azithromycin or doxycycline", "calc": null},
    "note": "For severe pneumonia this guide's chapter and Murtagh pair ceftriaxone with a macrolide (IV azithromycin, stocked from DH) or doxycycline.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch32"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "1 g (4 vials of 250 mg) IV or IM once daily; or give the first dose and refer", "calc": null},
    "note": "Where only 250 mg vials are stocked.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch32"]
   },
   {
    "formulary": "AZITHROMYCIN",
    "formulation": "Azithromycin 500 mg injection IV",
    "classes": ["macrolide"],
    "role": "severe",
    "dose": {"text": "500 mg IV once daily, with ceftriaxone", "calc": null},
    "note": "This guide's pneumonia chapter pairs ceftriaxone with a macrolide for severe pneumonia; a macrolide is the safe choice in pregnancy, where doxycycline is not. The NEML 2025 lists IV azithromycin for severe scrub typhus or leptospirosis in pregnant women and children, so check local supply. Oral azithromycin is not on the NEML 2025.",
    "link": "#/drug/azithromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch32"],
  "short": "Pneumonia",
  "weights": {
   "fever": 2,
   "cough": 2,
   "abdominal-pain": 0.5,
   "back-pain": 0.4,
   "chest-pain": 1.6,
   "breathlessness": 1.9,
   "consciousness": 0.6
  },
  "signs": [],
  "look": [
   {"sys": "resp", "text": "Crackles, tachypnoea, low SpO₂"},
   {"sys": "general", "text": "New confusion"}
  ],
  "first": [
   {"test": "cxr", "when": "if there are chest signs"}
  ],
  "avoid": null,
  "finds": [
   ["pain-breath", 1],
   ["crackles-one", 3],
   ["bronchial", 3],
   ["dull", 2],
   ["vr-up", 2],
   ["fast-breathing", 2],
   ["pleural-rub", 2],
   ["confused", 1],
   ["neck-muscles", 1]
  ]
 }
});
