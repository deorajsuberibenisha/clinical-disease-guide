OPD_DATA.add("ddx", {
 "pneumothorax": {
  "name": "Collapsed lung (pneumothorax)",
  "page": "pneumothorax-adult",
  "ask": [
   "Sudden pain on one side and breathless, at rest or after an injury?",
   "Tall, thin, young, a smoker? Or COPD, old TB, asthma?",
   "Happened before?",
   "Very breathless, sweating, BP falling, windpipe pushed over, no breath sounds on one side? Needle now, no X-ray.",
   "Any flight, or a climb to a high pass, planned? Not until the X-ray is clear."
  ],
  "exam": ["general", "chest", "chest-wall", "heart", "jvp-legs"],
  "tests": [
   {
    "test": "cxr",
    "supports": "Upright: the edge of the lung, and no markings beyond it",
    "against": "Small ones are missed lying down"
   },
   {"test": "ultrasound-chest", "supports": "No sliding of the lung", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "By mask, high flow (in COPD aim for 88 to 92%)", "calc": null},
    "note": "STG 2024. It also helps the air to be absorbed.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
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
    "note": "With ibuprofen if needed.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food", "calc": null},
    "note": "Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
      "text": "Ibuprofen: avoid in moderate kidney disease (this guide's ibuprofen card)."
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
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "For severe pain or before the drain. Care in COPD.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor kidney function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Tension: a large cannula in the 4th or 5th space just in front of the mid-armpit line, or the 2nd space in the mid-collarbone line, then a chest drain. All others: oxygen, pain relief, a chest X-ray, and refer for a drain (STG 2024). The hospital may only watch a young person with few symptoms.",
  "sources": ["stg2024", "guide", "murtagh-ch30"],
  "short": "Collapsed lung",
  "weights": {"chest-pain": 0.9, "breathlessness": 0.8},
  "signs": [
   "pneumothorax",
   "absent breath sounds",
   "breath sounds absent",
   "no breath sounds",
   "hyperresonant",
   "hyper resonant",
   "trachea pushed",
   "trachea deviated",
   "tracheal deviation",
   "trachea shifted"
  ],
  "look": [
   {"sys": "resp", "text": "One side quiet and drum-like; windpipe pushed over"}
  ],
  "first": [
   {"test": "cxr", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Tension (air pressing on the heart): needle into that side now, before any X-ray, then a drain and refer",
   "words": [
    "tension pneumothorax",
    "trachea pushed",
    "trachea deviated",
    "trachea shifted",
    "tracheal deviation",
    "tracheal shift",
    "windpipe pushed"
   ],
   "all": [
    [
     "absent breath sounds",
     "breath sounds absent",
     "no breath sounds",
     "air entry absent",
     "absent air entry",
     "no air entry",
     "hyperresonant",
     "pneumothorax"
    ],
    [
     "hypotension",
     "hypotensive",
     "low bp",
     "bp low",
     "bp falling",
     "in shock",
     "bp 50",
     "bp 60",
     "bp 70",
     "bp 80",
     "very breathless",
     "severely breathless",
     "cyanosed",
     "cyanosis",
     "blue lips",
     "raised jvp",
     "jvp raised"
    ]
   ],
   "only": {
    "complaints": ["chest-pain", "breathlessness"]
   }
  },
  "finds": [
   ["hyper", 3],
   ["less-one", 3],
   ["trachea-away", 2],
   ["exp-less", 2],
   ["one-side-less", 1]
  ]
 }
});
