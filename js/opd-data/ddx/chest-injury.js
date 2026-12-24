OPD_DATA.add("ddx", {
 "chest-injury": {
  "name": "Broken rib or chest injury",
  "page": "rib-fractures",
  "ask": [
   "How, how hard, and when? A fall, a wheel, a rock, a horn, a handlebar?",
   "Breathless, coughing blood, faint? Air or blood round the lung.",
   "How many ribs are sore? Does a piece of the chest move the wrong way? Admit with 3 or more ribs, or from 65.",
   "Low ribs: the spleen on the left, the liver on the right.",
   "Hit on the breastbone (steering wheel): ECG for a bruised heart.",
   "Only a cough or a small knock? Weak bones, TB or a tumour in the rib."
  ],
  "exam": ["general", "chest-wall", "chest", "heart", "abdomen", "back"],
  "tests": [
   {
    "test": "cxr",
    "supports": "Air, blood, a wide middle",
    "against": "Misses many broken ribs: treat the pain all the same"
   },
   {"test": "ultrasound-chest", "supports": "Blood, air, blood round the heart", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Low ribs: blood in the belly", "against": ""},
   {"test": "ecg", "supports": "Bruised heart", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "Every 6 hours by the clock, not only when needed: enough to cough and breathe deeply. Never strap the chest: it brings pneumonia. A pillow held to the ribs for coughing.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food", "calc": null},
    "note": "Not in the first hours if bleeding is possible. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "formulary": "TRAMADOL HYDROCHLORIDE",
    "formulation": "Tramadol 50mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "50 to 100 mg (1 to 2 mL) IM, or IV over 2 to 3 minutes, every 6 hours when needed", "calc": null},
    "note": "When they still cannot cough. Not with epilepsy or a head injury. At most 400 mg a day. Stocked from DH.",
    "link": "#/drug/tramadol",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Tramadol: NEMF pregnancy category C."},
     "breastfeeding": {"action": "warn", "text": "Tramadol: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": 12
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: avoid tramadol, or give less, in kidney impairment."}
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "By mask, to keep the SpO₂ over 94%", "calc": null},
    "note": "In COPD aim for 88 to 92%.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Several ribs, or a loose piece of chest: with oxygen, and watch the breathing.",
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
  "noFirstLineVerdict": "Never strap the chest. Deep breaths and coughing every hour with a pillow held to the ribs. Refer with breathlessness, 3 or more ribs, or from 65.",
  "sources": ["guide", "stg2024", "murtagh-ch30"],
  "short": "Broken rib or chest injury",
  "weights": {"chest-pain": 0.5, "breathlessness": 0.1},
  "signs": [
   "flail",
   "flail chest",
   "rib fracture",
   "rib fractures",
   "fractured rib",
   "fractured ribs",
   "broken rib",
   "broken ribs"
  ],
  "look": [
   {"sys": "msk", "text": "Sore ribs: how many? A loose piece? Crackling skin"},
   {"sys": "resp", "text": "Quiet or dull side"},
   {"sys": "abdomen", "text": "Tender over the spleen or liver"}
  ],
  "first": [
   {"test": "cxr", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Serious chest injury: oxygen, IV line, look for air and blood round the lung (needle first if the BP falls), feel the belly, refer now",
   "words": ["flail", "flail chest", "stab wound", "gunshot", "stabbed"],
   "all": [
    [
     "fall",
     "fell",
     "injury",
     "injured",
     "accident",
     "rta",
     "trauma",
     "twisted",
     "crushed",
     "hit by",
     "kicked",
     "landslide",
     "sprain",
     "blunt",
     "hit in",
     "hit on",
     "rib fracture",
     "broken ribs",
     "broken rib",
     "gored",
     "arrow"
    ],
    [
     "breathless",
     "breathlessness",
     "shortness of breath",
     "short of breath",
     "sob",
     "difficulty breathing",
     "difficulty in breathing",
     "dyspnoea",
     "dyspnea",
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
     "coughing blood",
     "coughed blood",
     "haemoptysis",
     "hemoptysis",
     "crepitus",
     "surgical emphysema",
     "absent breath sounds",
     "breath sounds absent",
     "reduced breath sounds",
     "reduced air entry",
     "fainted",
     "collapsed"
    ]
   ],
   "sites": ["injury"],
   "only": {
    "complaints": ["chest-pain", "breathlessness"]
   }
  },
  "finds": [
   ["rib-fracture", 3],
   ["crackling", 3],
   ["flail", 3],
   ["wall-bruise", 2],
   ["less-one", 2],
   ["stony", 2],
   ["hyper", 2],
   ["organ-tender", 2]
  ]
 }
});
