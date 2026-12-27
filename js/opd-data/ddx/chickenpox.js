OPD_DATA.add("ddx", {
 "chickenpox": {
  "name": "Varicella (chickenpox)",
  "page": "chickenpox-child",
  "ask": [
   "Spots, blisters and crusts all at the same time, trunk and face first?",
   "Contact 10 to 21 days ago? Never had it before?",
   "Cough or short of breath, drowsy, unsteady? Lung or brain: refer.",
   "Pregnant, HIV, steroids, cancer treatment?"
  ],
  "exam": ["general", "rash", "mouth-genitals", "chest"],
  "tests": [
   {"test": "cxr", "supports": "Cough or short of breath", "against": ""},
   {"test": "hiv-rapid", "supports": "Severe, or a second time", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Age 12 and over: 800 mg (2 tablets) 5 times a day for 7 days", "calc": null},
    "note": "Best within 24 hours of the rash. Plenty of water. Home until every spot is crusted, away from pregnant women and newborns. In pregnancy: give it, and speak to the obstetrician the same day (STG 2024).",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 25,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 25, 800 mg every 8 hours; under 10, 800 mg every 12 hours."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Lotion made up by the pharmacy, dabbed on 3 to 4 times a day", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day while it itches", "calc": null},
    "note": "",
    "link": "#/drug/cetirizine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Cetirizine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Cetirizine: half the dose (5 mg) when CrCl is under 30 (this guide's cetirizine card)."
     }
    ],
    "sources": ["stg2024", "neml2025"]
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
    "note": "For fever.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen or aspirin", "calc": null},
    "note": "Deep skin and soft tissue infection is more common with them.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid", "calc": null},
    "note": "Varicella can become severe (NEMF: contraindicated).",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Home until every spot is crusted, about 7 days; away from pregnant women, newborns and the weak. Short nails. Pregnant, breathless, drowsy, HIV or on steroids: refer today.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch113"],
  "short": "Varicella (chickenpox)",
  "weights": {"rash-itch": 0.8, "fever": 1.6},
  "signs": ["chickenpox", "chicken pox", "chiken pox", "varicella"],
  "look": [
   {"sys": "skin", "text": "Spots, blisters and crusts together; scalp"},
   {"sys": "resp", "text": "Breathing rate, SpO₂"}
  ],
  "first": [
   {
    "test": "cxr",
    "when": "short of breath",
    "needs": ["breathless", "breathlessness", "short of breath", "cough"]
   }
  ],
  "avoid": null,
  "finds": [
   ["crops", 3],
   ["fast-breathing", 2],
   ["crackles-one", 2]
  ]
 }
});
