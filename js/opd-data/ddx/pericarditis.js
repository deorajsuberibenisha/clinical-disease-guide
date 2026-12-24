OPD_DATA.add("ddx", {
 "pericarditis": {
  "name": "Pericarditis (or myocarditis)",
  "page": "pericarditis-adult",
  "ask": [
   "Sharp, worse lying flat or breathing in, better sitting up and leaning forward?",
   "A cold or fever in the weeks before? Evening fever, weight loss or a TB contact: TB is a main cause here.",
   "Breathless, faint, full neck veins? Fluid may be pressing on the heart.",
   "Kidney failure, lupus, cancer, or a heart attack in the last weeks?",
   "Breathless, weak or a fast heart after a virus: the muscle is inflamed too. Rest and refer."
  ],
  "exam": ["general", "heart", "chest", "jvp-legs"],
  "tests": [
   {
    "test": "ecg",
    "supports": "ST raised in most leads, PR dipped",
    "against": "ST raised in one area: a heart attack"
   },
   {"test": "troponin", "supports": "Raised: the muscle is inflamed too", "against": ""},
   {"test": "echo", "supports": "Fluid round the heart", "against": "No fluid does not exclude it"},
   {"test": "cxr", "supports": "Large round heart: fluid; TB", "against": "Often normal"},
   {"test": "cbc", "supports": "Raised ESR", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {
     "text": "800 mg (2 tablets) every 8 hours with food until the pain is gone (1 to 2 weeks), then less each week",
     "calc": null
    },
    "note": "Only once the ECG, and the troponin where there is one, do not show a heart attack. Colchicine, used elsewhere to prevent a second attack, is not on the NEML 2025. Not with an ulcer or bleeding, heart failure, a past heart attack or stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "20 mg once daily, while on the ibuprofen", "calc": null},
    "note": "Protects the stomach.",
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
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "When ibuprofen does not suit, until seen.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 5mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid at the start", "calc": null},
    "note": "It brings the pain back later, and it is dangerous while TB or pus is possible. The specialist decides.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Rest from hard work, and refer for an echocardiogram this week; today with a fever, breathlessness, a faint, full neck veins or a blood thinner.",
  "sources": ["guide", "neml2025", "murtagh-ch30"],
  "short": "Pericarditis",
  "weights": {"chest-pain": 0.8, "breathlessness": 0.3},
  "signs": ["pericardial rub", "friction rub", "rub", "pericardial effusion", "muffled heart sounds"],
  "look": [
   {"sys": "cvs", "text": "Rub (sitting forward), full neck veins, quiet heart sounds"}
  ],
  "first": [
   {"test": "echo", "when": null},
   {"test": "cxr", "when": null},
   {"test": "cbc", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Full neck veins with a low BP: fluid may be pressing on the heart (tamponade). IV fluids, ECG, refer now to have it drained",
   "words": ["tamponade", "muffled heart sounds", "pulsus paradoxus"],
   "all": [
    [
     "raised jvp",
     "jvp raised",
     "full neck veins",
     "distended neck veins",
     "neck veins distended",
     "neck veins full"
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
     "quiet heart sounds",
     "heart sounds quiet"
    ]
   ],
   "only": {
    "complaints": ["chest-pain", "breathlessness"]
   }
  },
  "finds": [
   ["rub", 3],
   ["kussmaul", 2],
   ["muffled", 2],
   ["paradox", 2],
   ["raised", 1]
  ]
 }
});
