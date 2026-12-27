OPD_DATA.add("ddx", {
 "ear-disease": {
  "name": "Otitis media (acute or chronic) or impacted cerumen",
  "page": "otitis-adult",
  "ask": [
   "Blocked, dull hearing: wax? Cotton buds or sticks used?",
   "Pus from the ear, now or for years? Foul-smelling?",
   "Pain after a viral URTI, or after water went in?",
   "Dizzy with a discharging ear, a weak face, a fever, or swelling behind the ear? Refer today.",
   "A blow to the ear, a blast, a flight or a dive?"
  ],
  "exam": ["ears", "general", "balance", "cns", "nodes"],
  "tests": [
   {"test": "audiogram", "supports": "Every ear that has discharged for over 2 weeks", "against": ""},
   {
    "test": "ct-head",
    "supports": "Headache, fever, drowsy or a weak face with a discharging ear",
    "against": ""
   },
   {"test": "rbs", "supports": "Diabetes: bad pain in the canal can reach the bone", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "Acute infection, red bulging drum or new discharge: 500 mg (2 capsules) 3 times a day for 7 days",
     "calc": null
    },
    "note": "Most settle in 3 days with paracetamol alone (this guide). STG 2024 gives 7 to 10 days.",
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
    "dose": {"text": "Allergic to penicillin: 960 mg (2 tablets) twice a day for 7 days", "calc": null},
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
    "sources": ["stg2024", "guide"]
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
    "note": "For the pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "avoid",
    "dose": {"text": "No gentamicin or other aminoglycoside", "calc": null},
    "note": "It harms the balance organ and the hearing.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Wax: warm (not hot) cooking oil, 2 to 3 drops 3 times a day for 5 days, then syringe with water at body warmth. Never syringe an ear that has ever discharged. Discharging ear: dry it with a twist of cotton 3 times a day, keep water out, and refer to ENT; today if they are dizzy.",
  "sources": ["stg2024", "guide", "murtagh-ch35"],
  "short": "Otitis media or impacted cerumen",
  "weights": {"dizziness": 1.2},
  "signs": [
   "ear discharge",
   "ear discharging",
   "discharging ear",
   "discharge from ear",
   "discharge from the ear",
   "discharge from right ear",
   "discharge from left ear",
   "discharge from the right ear",
   "discharge from the left ear",
   "pus from ear",
   "pus from the ear",
   "foul smelling ear",
   "csom",
   "cholesteatoma",
   "wax impaction",
   "impacted wax",
   "perforated ear drum",
   "perforated eardrum"
  ],
  "look": [
   {"sys": "ent", "text": "Wax, a hole, pus, a pearly lump; swelling behind the ear"}
  ],
  "first": [],
  "avoid": "Syringing an ear that has ever discharged",
  "act": {
   "text": "Dizzy with a discharging ear: the infection may be going inward. Dry the ear, no syringing, ENT today",
   "words": [
    "ear discharge",
    "ear discharging",
    "discharging ear",
    "discharge from ear",
    "discharge from the ear",
    "discharge from right ear",
    "discharge from left ear",
    "discharge from the right ear",
    "discharge from the left ear",
    "pus from ear",
    "pus from the ear",
    "foul smelling ear",
    "csom",
    "cholesteatoma"
   ]
  },
  "avoidOnly": {
   "complaints": ["dizziness"]
  },
  "finds": [
   ["wax", 3],
   ["pus-ear", 3],
   ["attic", 3],
   ["mastoid", 3],
   ["drum-red", 2],
   ["hear-less", 2],
   ["canal-sore", 2]
  ]
 }
});
