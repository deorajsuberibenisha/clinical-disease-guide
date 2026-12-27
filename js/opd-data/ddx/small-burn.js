OPD_DATA.add("ddx", {
 "small-burn": {
  "name": "Small superficial or partial-thickness burn",
  "page": "burns-adult",
  "ask": [
   "With what, how long, when? Was water put on it?",
   "How large? The patient's palm with the fingers is 1%.",
   "Red, wet, painful: shallow. White, brown or numb: deep.",
   "Does the story fit? Alcohol, a seizure, another person?"
  ],
  "exam": ["burn", "limb"],
  "tests": [],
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
    "note": "The STG gives it every 8 hours.",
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
   },
   {
    "formulary": "NITROFURAZONE",
    "formulation": "Nitrofurazone 0.2% cream (500g) container",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "A thin layer every 6 to 8 hours, for up to 5 days", "calc": null},
    "note": "NEMF, for a superficial burn. Washing and a non-stick dressing are enough for most.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "If the last one was over 5 years ago, or it is not known. Under 3 doses ever: finish the course.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "500 IU (the whole vial) IM once, in another limb than the Td", "calc": null},
    "note": "Under 3 tetanus doses ever, or not known. The NEMF gives 500 IU after a burn. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "avoid",
    "dose": {"text": "No antibiotic for a burn that is not infected", "calc": null},
    "note": "It does not prevent infection and breeds resistance. The STG gives cloxacillin with metronidazole.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "msf-burns"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch122", "msf-burns"],
  "short": "Small partial-thickness burn",
  "weights": {"injury": 1.5},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Area in palms, colour, blisters, does it feel?"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["burn-shallow", 3]
  ]
 }
});
