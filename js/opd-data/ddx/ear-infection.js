OPD_DATA.add("ddx", {
 "ear-infection": {
  "name": "Acute otitis media",
  "page": "otitis-adult",
  "ask": [
   "Cold first, then deep throbbing pain, fever, duller hearing?",
   "Pain gone when it began to run? The drum burst: usually heals in 2 weeks.",
   "Swelling behind the ear, bad headache, vertigo, facial palsy? Refer now.",
   "Discharge for over 2 weeks? Then it is chronic."
  ],
  "exam": ["general", "ears", "hearing", "mouth-ears", "nose-sinuses"],
  "tests": [],
  "treatment": [
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 capsules) 3 times a day for 7 days", "calc": null},
    "note": "STG 2024: for everyone, 7 to 10 days. Mild, and they can come back: 2 to 3 days of pain relief first is safe (guide, MSF).",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["stg2024", "guide", "murtagh-ch39"]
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 400mg+Trimethoprim 80mg) tablet",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {"text": "960 mg (2 tablets of 480 mg) twice a day for 7 days", "calc": null},
    "note": "Allergic to penicillin.",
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
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 3 days", "calc": null},
    "note": "With paracetamol for a bad night. Not with dengue, an ulcer, heart failure, renal disease, or asthma made worse by NSAIDs.",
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
   }
  ],
  "noFirstLineVerdict": "Wick a running ear dry 3 times a day. No drops needed. See again in 3 days if no better.",
  "sources": ["stg2024", "guide", "msf-aom", "murtagh-ch39"],
  "short": "Acute otitis media",
  "weights": {"ear": 3, "fever": 0.1},
  "signs": [
   "bulging drum",
   "bulging tm",
   "red tm",
   "red drum",
   "tm red",
   "tm bulging",
   "tm congested",
   "congested tm",
   "aom",
   "asom",
   "acute otitis media"
  ],
  "look": [
   {"sys": "ent", "text": "Drum red, dull, bulging, or a small hole with pus; throat, nose"},
   {"sys": "ent", "text": "Behind the ear: red, sore, swollen?"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["drum-red", 3],
   ["pus-ear", 2],
   ["hear-less", 1],
   ["clear-nose", 1]
  ]
 }
});
