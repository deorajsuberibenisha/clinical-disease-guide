OPD_DATA.add("ddx", {
 "adrenal-crisis": {
  "name": "Adrenal crisis",
  "page": "adrenal-insufficiency",
  "ask": [
   "Prednisolone or another steroid for weeks or more, and now stopped, missed or vomited?",
   "Dizzy on standing, very weak, craving salt?",
   "Darker skin, in the creases of the hands and the mouth?",
   "TB, now or before? It can destroy the adrenals."
  ],
  "exam": ["general", "hydration", "skin", "abdomen"],
  "tests": [
   {"test": "rbs", "supports": "Low glucose", "against": ""},
   {"test": "rft", "supports": "Low sodium, high potassium", "against": ""},
   {"test": "cxr", "supports": "TB", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "HYDROCORTISONE SODIUM SUCCINATE",
    "formulation": "Hydrocortisone sodium succinate 100mg/mL injection (2mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "100 mg (1 mL) IV or IM at once, then 50 mg 6-hourly", "calc": null},
    "note": "Do not wait for a blood test. In pregnancy too: it saves the mother.",
    "link": "#/drug/hydrocortisone_iv",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "1 L in the first hour, then as needed", "calc": null},
    "note": "Smaller amounts, looked at again each time, in heart or renal failure.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 25% solution for injection (100mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "RBS low: 50 mL IV, and check again in 10 minutes", "calc": null},
    "note": "",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Saline fast, glucose if the RBS is low, and transfer now to a hospital that has the steroid injection.",
  "sources": ["guide", "murtagh-ch49"],
  "short": "Adrenal crisis",
  "weights": {
   "diarrhoea-vomiting": 0.7,
   "abdominal-pain": 0.4,
   "fever": 0.2,
   "dizziness": 0.3,
   "consciousness": 0.5,
   "fits": 0.3
  },
  "signs": [
   "stopped steroids",
   "stopped steroid",
   "stopped prednisolone",
   "stopped taking prednisolone",
   "steroids stopped",
   "prednisolone stopped",
   "missed prednisolone",
   "missed steroids",
   "addison",
   "addisons",
   "adrenal insufficiency"
  ],
  "look": [
   {"sys": "general", "text": "BP falls on standing"},
   {"sys": "skin", "text": "Dark creases and gums"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "rft", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Possible adrenal crisis: steroid injection now (see Treatment), saline fast, check the RBS, refer",
   "words": [
    "stopped steroids",
    "stopped steroid",
    "stopped prednisolone",
    "stopped taking prednisolone",
    "steroids stopped",
    "prednisolone stopped",
    "missed prednisolone",
    "missed steroids",
    "addison",
    "addisons",
    "adrenal insufficiency"
   ],
   "more": [
    {
     "text": "Possible adrenal crisis: steroid injection now (see Treatment), saline fast, check the RBS, refer",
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
       "prednisolone",
       "steroid",
       "steroids",
       "addison",
       "addisons",
       "stopped prednisolone",
       "stopped steroids",
       "stopped steroid"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["flat", 1],
   ["bp-drop", 3],
   ["dark-folds", 3],
   ["gum-black", 3],
   ["wasted", 1],
   ["weak-fast", 1]
  ]
 }
});
