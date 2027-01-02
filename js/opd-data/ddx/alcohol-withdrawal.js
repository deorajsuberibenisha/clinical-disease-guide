OPD_DATA.add("ddx", {
 "alcohol-withdrawal": {
  "name": "Alcohol withdrawal and delirium tremens",
  "page": "alcohol-withdrawal",
  "ask": [
   "Last drink 6 hours to 4 days ago?",
   "Shaking, sweating, tachycardia, sees insects or people?",
   "A seizure now, or with an earlier withdrawal?",
   "Fever, a fall, jaundice, melaena, not eating?"
  ],
  "exam": ["general", "pulse", "cns", "gait", "head-scalp", "abdomen", "resp-look"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "rft", "supports": "Low potassium and sodium", "against": ""},
   {"test": "lft", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "ct-head", "supports": "A fall, one-sided signs, or not clearing", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "15 mg (3 tablets) 3 times a day for 2 days, 10 mg 3 times a day for 2 days, 5 mg 3 times a day for 2 days, then 5 mg at night for 2 days",
     "calc": null
    },
    "note": "Less, and watched, in the old, in lung disease and in liver failure. Hold it when they are sleepy.",
    "link": "#/drug/diazepam",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diazepam: NEMF pregnancy category D; only when the danger is greater, and watch the newborn."
     },
     "breastfeeding": {"action": "warn", "text": "Diazepam: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 100mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "100 mg (1 ampoule) IV now, then 75 mg orally 2 to 3 times a day", "calc": null},
    "note": "Confused, unsteady or nystagmus: treat as Wernicke (500 mg IV 3 times a day).",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Delirium tremens: 5 to 10 mg IV slowly over 3 to 5 minutes, again after 30 minutes if needed, at most 40 mg a day",
     "calc": null
    },
    "note": "Bag and mask at hand, SpO₂ on.",
    "link": "#/drug/diazepam",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diazepam: NEMF pregnancy category D; only when the danger is greater, and watch the newborn."
     },
     "breastfeeding": {"action": "warn", "text": "Diazepam: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["stg2024"]
   },
   {
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 25% solution for injection (100mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "RBS under 70 mg/dL: 50 mL IV, and check again after 10 minutes", "calc": null},
    "note": "",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "HALOPERIDOL",
    "formulation": "Haloperidol 5mg/mL injection (1mL) vial",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No haloperidol", "calc": null},
    "note": "It brings on seizures in alcohol withdrawal.",
    "link": "#/drug/haloperidol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Delirium tremens can kill: admit, quiet lit room, a relative, fluids, potassium; refer with a seizure, fever, or when it does not settle. Later: the de-addiction service.",
  "sources": ["stg2024", "guide", "neml2025"],
  "short": "Alcohol withdrawal, delirium tremens",
  "weights": {"consciousness": 1.5, "fits": 1.1},
  "signs": ["delirium tremens", "alcohol withdrawal", "withdrawal seizure"],
  "look": [
   {"sys": "general", "text": "Sweating, coarse tremor, picks at things"},
   {"sys": "cvs", "text": "Tachycardia, hypertension"},
   {"sys": "eyes", "text": "Nystagmus, an eye that does not move out"},
   {"sys": "head", "text": "Wound of a fall"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "rft", "when": null},
   {"test": "lft", "when": null},
   {"test": "cbc", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Stopped drinking, and now shaking, confused or seeing things: delirium tremens. RBS, treat now (see Treatment), admit; refer now with a seizure, a fever or a fall",
   "words": [],
   "all": [
    [
     "confused",
     "confusion",
     "disoriented",
     "disorientation",
     "not oriented",
     "delirium",
     "delirious",
     "altered sensorium",
     "altered mental status",
     "altered behaviour",
     "altered consciousness",
     "encephalopathy",
     "drowsy",
     "drowsiness",
     "lethargic",
     "stupor",
     "obtunded",
     "hard to wake",
     "semi conscious",
     "semiconscious",
     "not fully conscious",
     "low gcs",
     "gcs low",
     "unconscious",
     "unresponsive",
     "coma",
     "comatose",
     "not waking",
     "not waking up",
     "not responding",
     "hallucinations",
     "hallucinating",
     "seeing things",
     "agitated",
     "abnormal behaviour",
     "staring"
    ],
    [
     "stopped drinking",
     "stopped alcohol",
     "left alcohol",
     "quit drinking",
     "last drink",
     "no alcohol since",
     "alcohol withdrawal",
     "withdrawal"
    ]
   ],
   "only": {
    "complaints": ["consciousness"]
   },
   "more": [
    {
     "text": "Alcohol, and confused or drowsy: not \"only drunk\" before RBS, temperature, the head and the eyes are checked. Withdrawal, Wernicke, subdural haematoma, liver failure. Not clear within hours: refer now",
     "only": {
      "complaints": ["consciousness"]
     },
     "all": [
      [
       "confused",
       "confusion",
       "disoriented",
       "disorientation",
       "not oriented",
       "delirium",
       "delirious",
       "altered sensorium",
       "altered mental status",
       "altered behaviour",
       "altered consciousness",
       "encephalopathy",
       "drowsy",
       "drowsiness",
       "lethargic",
       "stupor",
       "obtunded",
       "hard to wake",
       "semi conscious",
       "semiconscious",
       "not fully conscious",
       "low gcs",
       "gcs low",
       "unconscious",
       "unresponsive",
       "coma",
       "comatose",
       "not waking",
       "not waking up",
       "not responding",
       "hallucinations",
       "hallucinating",
       "seeing things",
       "agitated",
       "abnormal behaviour",
       "staring"
      ],
      [
       "alcohol",
       "alcoholic",
       "ara",
       "drinks daily",
       "drinks heavily",
       "heavy drinker",
       "chronic alcoholic",
       "bangchang",
       "chang",
       "home brew"
      ]
     ]
    },
    {
     "text": "A seizure after stopping alcohol: RBS, temperature, look at the head. Admit and watch for at least 24 hours, treat now (see Treatment): delirium tremens can follow. First seizure, fever or a fall: also a CT",
     "only": {
      "complaints": ["fits"]
     },
     "words": [
      "stopped drinking",
      "stopped alcohol",
      "stopped ara",
      "stopping ara",
      "stopping alcohol",
      "left alcohol",
      "quit drinking",
      "last drink",
      "no alcohol since",
      "alcohol withdrawal",
      "alcohol",
      "alcoholic",
      "ara",
      "drinks daily",
      "drinks heavily",
      "heavy drinker",
      "chronic alcoholic",
      "bangchang",
      "home brew"
     ],
     "unless": [
      "occasionally",
      "occasional",
      "sometimes",
      "socially",
      "social drinker",
      "stoppedlongago",
      "no alcohol",
      "does not drink",
      "does not take alcohol",
      "non alcoholic"
     ]
    }
   ]
  },
  "finds": [
   ["odd", 3],
   ["warm-sweaty", 2],
   ["fast", 2],
   ["restless", 2],
   ["confused", 2],
   ["fits-now", 2],
   ["sixth", 1],
   ["spider", 1]
  ]
 }
});
