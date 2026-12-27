OPD_DATA.add("ddx", {
 "lupus": {
  "name": "Systemic lupus erythematosus (SLE)",
  "page": "sle-adult",
  "ask": [
   "Woman of 15 to 45, joints more painful than swollen?",
   "Rash on the cheeks, worse in the sun? Mouth ulcers, hair falling out?",
   "Fingers that turn white, then blue in the cold?",
   "Miscarriages, VTE, seizures, chest pain on breathing?",
   "Pedal oedema, hypertension or foamy urine? The kidneys: refer today."
  ],
  "exam": ["general", "skin", "mouth-ears", "joint", "heart", "chest", "jvp-legs"],
  "tests": [
   {"test": "urine-re", "supports": "Protein or blood: the kidneys", "against": ""},
   {"test": "cbc", "supports": "Low white cells, platelets or haemoglobin", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "ana", "supports": "Positive in nearly all", "against": "A negative ANA makes lupus very unlikely"},
   {"test": "syphilis", "supports": "Can be falsely positive in lupus", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for a few days", "calc": null},
    "note": "Only with normal kidneys and urine. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "Until the specialist sees them.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "HYDROXYCHLOROQUINE",
    "formulation": "Hydroxychloroquine 200mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "200 to 400 mg once daily, 5 mg/kg at most", "calc": null},
    "note": "For everyone with lupus, for life; started by the specialist, with an eye check. Stocked at RRH and NRH.",
    "link": "#/drug/hydroxychloroquine",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Hydroxychloroquine: NEMF pregnancy category C; this guide's card calls it safe, and stopping it can bring a flare."
     },
     "breastfeeding": {
      "action": "warn",
      "text": "Hydroxychloroquine: the NEMF advises avoiding it in breastfeeding; ask the specialist."
     },
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: hydroxychloroquine needs care in renal impairment."}
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer; the same day with protein in the urine, seizures, breathlessness or a low blood count. Hat, long sleeves and shade.",
  "sources": ["guide", "murtagh-ch25"],
  "short": "SLE",
  "weights": {"joint-pain": 0.8, "fever": 0.5, "chest-pain": 0.2, "rash-itch": 0.3},
  "signs": ["malar rash", "butterfly rash", "rash on the cheeks", "rash on cheeks", "discoid"],
  "look": [
   {"sys": "skin", "text": "Rash on the cheeks, hair loss"},
   {"sys": "ent", "text": "Mouth ulcers"},
   {"sys": "general", "text": "BP, pedal oedema"}
  ],
  "first": [
   {"test": "urine-re", "when": null},
   {"test": "cbc", "when": null},
   {"test": "ana", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["butterfly", 3],
   ["mouth-ulcers", 2],
   ["hair-loss", 2],
   ["oedema", 1],
   ["pleural-rub", 1]
  ]
 }
});
