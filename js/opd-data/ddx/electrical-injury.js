OPD_DATA.add("ddx", {
 "electrical-injury": {
  "name": "Electrical injury",
  "page": "electrical-injury",
  "ask": [
   "House current or high tension? Lightning?",
   "Knocked out, thrown, chest pain, palpitation?",
   "Entry and exit marks? The muscle between them is burned under whole skin.",
   "Dark urine, compartment syndrome?",
   "Pregnant, or heart disease?"
  ],
  "exam": ["general", "burn", "heart", "limb", "cns"],
  "tests": [
   {"test": "ecg", "supports": "Every one", "against": ""},
   {"test": "urine-re", "supports": "Blood on the strip without red cells: muscle death", "against": ""},
   {"test": "ck", "supports": "High tension", "against": ""},
   {"test": "rft", "supports": "High tension", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Enough for 0.5 to 1 mL/kg of urine an hour, more when it is dark", "calc": null},
    "note": "Not by the area of the burn. Lightning: little fluid, unless in shock.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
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
    "note": "The STG gives it every 8 hours.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Severe pain. Watch the breathing and the BP.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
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
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "stg2024"],
  "short": "Electrical injury",
  "weights": {"injury": 0.3},
  "signs": [
   "electrocution",
   "electrocuted",
   "electric shock",
   "electrical injury",
   "electric burn",
   "electrical burn",
   "lightning strike",
   "struck by lightning"
  ],
  "look": [
   {"sys": "skin", "text": "Entry and exit marks"},
   {"sys": "msk", "text": "Compartment syndrome, a shoulder out of joint"}
  ],
  "first": [
   {"test": "ecg", "when": null},
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "High tension or lightning, or a shock with syncope, chest pain, a burn or dark urine: ECG, monitor, saline by the urine (see Treatment), look for compartment syndrome, refer now",
   "words": [
    "high tension",
    "high tension wire",
    "high voltage",
    "transformer",
    "electric pole",
    "lightning",
    "lightning strike",
    "struck by lightning",
    "lightning injury",
    "electric burn",
    "electrical burn",
    "electrical burns"
   ],
   "all": [
    [
     "electric shock",
     "electrical shock",
     "electric burn",
     "electrical burn",
     "electrical burns",
     "electric injury",
     "electrical injury",
     "electrocution",
     "electrocuted",
     "shock from wire",
     "current shock",
     "got current",
     "electric current",
     "live wire",
     "high tension",
     "high tension wire",
     "high voltage",
     "electric fence",
     "transformer",
     "electric pole",
     "lightning",
     "lightning strike",
     "struck by lightning",
     "lightning injury"
    ],
    [
     "loss of consciousness",
     "lost consciousness",
     "loc",
     "unconscious",
     "became unconscious",
     "knocked out",
     "passed out",
     "blacked out",
     "fainted",
     "chest pain",
     "palpitation",
     "palpitations",
     "thrown",
     "pregnant",
     "seizure",
     "dark urine",
     "urine dark",
     "cola coloured urine",
     "tea coloured urine",
     "red urine",
     "brown urine",
     "no urine",
     "less urine",
     "not passed urine",
     "passing less urine",
     "burn",
     "burns",
     "tight"
    ]
   ],
   "only": {
    "complaints": ["injury"]
   },
   "unless": ["years ago", "last year", "months ago", "old scar", "scar", "old burn", "old fracture", "healed"]
  },
  "finds": [
   ["burn-entry", 3],
   ["irregular", 1],
   ["tense-limb", 1]
  ]
 }
});
