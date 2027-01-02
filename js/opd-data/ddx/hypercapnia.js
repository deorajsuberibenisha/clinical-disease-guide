OPD_DATA.add("ddx", {
 "hypercapnia": {
  "name": "Respiratory failure (hypoxia or hypercapnia)",
  "page": "acute-respiratory-failure",
  "ask": [
   "COPD, dust lung, asthma, sleep apnoea, a bent chest?",
   "Oxygen given at a high flow before they became sleepy?",
   "Morning headache, warm hands, a flap?",
   "Opioid, sedative, weak muscles?"
  ],
  "exam": ["general", "resp-look", "resp-feel", "chest", "hands", "cns", "jvp"],
  "tests": [
   {"test": "cxr", "supports": "", "against": ""},
   {"test": "ecg", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "SpO₂ under 88%: give oxygen and aim for 88 to 92% in COPD, 94 to 98% in others", "calc": null},
    "note": "Never take it away: turn it down step by step.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol respiratory 5mg/mL solution (15mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "5 mg by nebuliser when they wheeze, driven by air in COPD, again every 20 minutes at first",
     "calc": null
    },
    "note": "Oxygen by nose prongs meanwhile.",
    "link": "#/drug/salbutamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No diazepam or other sedative", "calc": null},
    "note": "It hides the cause and can stop the breathing.",
    "link": "#/drug/diazepam",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Sit up, bag and mask ready. Drowsy from hypercapnia means the breathing is failing: refer now to a hospital with non-invasive ventilation or an ICU, and treat the lung disease behind it.",
  "sources": ["guide", "neml2025"],
  "short": "Hypoxia or hypercapnia",
  "weights": {"consciousness": 1.3},
  "signs": ["hypercapnia", "co2 retention", "co2 narcosis", "respiratory failure"],
  "look": [
   {"sys": "resp", "text": "Rate, neck muscles, quiet chest, wheeze"},
   {"sys": "general", "text": "Central cyanosis, warm hands, flap, bounding pulse"}
  ],
  "first": [
   {"test": "cxr", "when": null},
   {"test": "ecg", "when": null}
  ],
  "avoid": "High-flow oxygen without a target in COPD",
  "act": {
   "text": "Lung disease or breathless, and now sleepy or confused: the breathing is failing. Sit up, SpO₂, oxygen with a target (88 to 92% in COPD) and never stopped, no sedative, bag and mask ready, refer now",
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
     "copd",
     "asthma",
     "on oxygen",
     "home oxygen",
     "chronic bronchitis",
     "smoker",
     "breathless",
     "breathlessness",
     "shortness of breath",
     "blue lips",
     "lips blue",
     "cyanosis",
     "low spo2",
     "dust lung",
     "silicosis",
     "snores",
     "co2 retention",
     "hypercapnia"
    ]
   ],
   "only": {
    "complaints": ["consciousness"]
   }
  },
  "avoidOnly": {
   "complaints": ["consciousness"]
  },
  "finds": [
   ["blue-lips", 3],
   ["flap", 2],
   ["shallow", 2],
   ["quiet-chest", 3],
   ["wheeze", 2],
   ["poor-entry", 2],
   ["pursed", 1],
   ["neck-muscles", 2],
   ["drowsy", 2],
   ["barrel", 1]
  ]
 }
});
