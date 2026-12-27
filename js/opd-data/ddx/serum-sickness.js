OPD_DATA.add("ddx", {
 "serum-sickness": {
  "name": "Serum sickness after antivenom",
  "page": "snakebite-adult",
  "ask": [
   "Antivenom in the last 2 weeks? On which day?",
   "Fever, arthralgia, an itchy rash, lymphadenopathy?",
   "Urine less, or red?"
  ],
  "exam": ["general", "skin", "msk", "nodes"],
  "tests": [
   {"test": "urine-re", "supports": "Blood or protein: kidneys too", "against": ""},
   {"test": "cbc", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PROMETHAZINE",
    "formulation": "Promethazine hydrochloride 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "25 mg (2½ tablets of 10 mg) twice a day for 3 days", "calc": null},
    "note": "Drowsy: no driving.",
    "link": null,
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Promethazine: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["snakebite-bt2024", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg every 6 hours for 5 to 7 days", "calc": null},
    "note": "When it is no better after 3 days of promethazine. Stocked from DH.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; give the lowest dose that works."},
     "breastfeeding": {"action": "warn", "text": "Prednisolone passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["snakebite-bt2024", "neml2025"]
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
    "note": "For the fever and the joints.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "It settles. Refer if the urine falls, or it is no better in a week.",
  "sources": ["snakebite-bt2024", "who-snake2016"],
  "short": "Serum sickness",
  "weights": {"snake-bite": 0.3},
  "signs": ["serum sickness"],
  "look": [
   {"sys": "skin", "text": "Itchy rash or urticaria"},
   {"sys": "msk", "text": "Sore, swollen joints"},
   {"sys": "nodes", "text": "Lymphadenopathy"}
  ],
  "first": [
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["swollen-many", 2],
   ["wheals", 2],
   ["hives", 2],
   ["all-nodes", 2]
  ]
 }
});
