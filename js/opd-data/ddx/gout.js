OPD_DATA.add("ddx", {
 "gout": {
  "name": "Crystal arthritis (gout or pseudogout)",
  "page": "gout-adult",
  "ask": [
   "Began in hours, often at night, red and so sore that a sheet hurts?",
   "Big toe, ankle, knee, wrist? The same before, and it settled in 1 to 2 weeks?",
   "Ara or beer, meat, a diuretic (hydrochlorothiazide, furosemide), renal disease?",
   "Lumps (tophi) on the ears, elbows or fingers; renal calculi?",
   "Over 65, knee or wrist, after an illness or operation? Pseudogout: treat the attack the same way, no allopurinol.",
   "Fever, or never had gout before? Take synovial fluid: it may be infected."
  ],
  "exam": ["general", "joint", "skin", "msk"],
  "tests": [
   {
    "test": "joint-fluid",
    "supports": "Crystals, and no organisms",
    "against": "Organisms or over 50,000 cells: infected, even with crystals"
   },
   {
    "test": "uric-acid",
    "supports": "Over 6.8 mg/dL supports it",
    "against": "Normal in up to 4 in 10 attacks: repeat after 2 to 4 weeks"
   },
   {"test": "rft", "supports": "Before an NSAID or allopurinol", "against": ""},
   {"test": "rbs", "supports": "Diabetes travels with gout", "against": ""},
   {
    "test": "xray-joint",
    "supports": "Old gout: punched-out holes; pseudogout: a white line in the cartilage",
    "against": "Normal early"
   }
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 to 800 mg (1 to 2 tablets) every 8 hours with food, for 3 to 5 days", "calc": null},
    "note": "Start within 24 hours. Rest the joint and put ice on it. Colchicine is not on the NEML 2025. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "40 mg (2 tablets of 20 mg) each morning for 5 days; 30 mg if small or older", "calc": null},
    "note": "When an NSAID does not suit: renal disease, heart failure, an ulcer, an anticoagulant. Only once infection is excluded. Watch the sugar in diabetes.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; give the lowest dose that works."},
     "breastfeeding": {"action": "warn", "text": "Prednisolone passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "INDOMETHACIN",
    "formulation": "Indomethacin 25mg capsule",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "50 mg (2 capsules) 3 times a day with food until the pain eases, then less over a few days",
     "calc": null
    },
    "note": "Not together with ibuprofen. Not in older people: confusion, falls, bleeding. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Indomethacin: NEMF pregnancy category C, and NSAIDs are avoided in pregnancy, above all from 20 weeks."
     },
     "breastfeeding": {"action": "warn", "text": "Indomethacin: passes into milk; the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: the lowest dose of indomethacin for the shortest time in renal impairment."
     },
     {"belowCrcl": 30, "action": "hide", "text": "NEMF: avoid indomethacin in severe renal impairment."}
    ],
    "sources": ["neml2025"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once daily, while on the NSAID", "calc": null},
    "note": "Over 65, or on aspirin or a steroid.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ALLOPURINOL",
    "formulation": "Allopurinol 100mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "100 mg once daily after food, up by 100 mg every 2 to 4 weeks until the uric acid is under 6 mg/dL",
     "calc": null
    },
    "note": "To prevent, not for the attack. For 2 or more attacks a year, tophi, joint damage or urate stones; then for life. It can bring attacks at first: low-dose ibuprofen or prednisolone 5 mg for 3 to 6 months. Carry on during an attack. Stop at once for a rash, and do not start again. Not with azathioprine.",
    "link": "#/drug/allopurinol",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Allopurinol: NEMF pregnancy category C."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Allopurinol: start with 50 to 100 mg and go up by 50 mg. The NEMF keeps to 100 mg a day in renal impairment unless that is not enough."
     },
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Allopurinol: start with 50 mg (half a tablet) a day and go up slowly, with the specialist (this guide's allopurinol card; the NEMF keeps to 100 mg or less)."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Rest and ice for the attack. Less ara and beer, fewer sweet drinks and less meat, more water, less weight. Change a diuretic for another BP medicine if possible.",
  "sources": ["stg2024", "guide", "neml2025", "murtagh-ch25"],
  "short": "Gout or pseudogout",
  "weights": {"joint-pain": 1.6, "fever": 0.3, "rash-itch": 0.1},
  "signs": ["podagra", "tophi", "tophus", "known gout", "gout before", "gouty"],
  "look": [
   {"sys": "msk", "text": "Red, shiny, too sore to touch"},
   {"sys": "skin", "text": "Tophi: ears, elbows, fingers"}
  ],
  "first": [
   {"test": "joint-fluid", "when": "the first attack, a fever, or any doubt"},
   {"test": "uric-acid", "when": null},
   {"test": "rft", "when": null}
  ],
  "avoid": "Stopping allopurinol because of an attack",
  "fromAge": 18,
  "avoidOnly": {
   "sites": ["toe", "hot", "foot"]
  },
  "finds": [
   ["red-shiny", 3],
   ["very-tender", 3],
   ["tophi", 3],
   ["hot-joint", 1],
   ["swollen-one", 1]
  ]
 }
});
