OPD_DATA.add("ddx", {
 "heat-illness": {
  "name": "Heat exhaustion or heat stroke",
  "page": "heat-illness",
  "ask": [
   "Work or walking in the sun or a hot room: road, field, building site, kitchen, army?",
   "Confused, odd, unsteady or a seizure: heatstroke, even if still sweating.",
   "Cramps, thirst, headache, vomiting: exhaustion.",
   "Fever before the heat? Think of malaria and meningitis."
  ],
  "exam": ["general", "hydration", "cns", "heart", "standing-bp"],
  "tests": [
   {"test": "rbs", "supports": "Low", "against": ""},
   {"test": "rft", "supports": "Kidneys, potassium, sodium", "against": ""},
   {"test": "malaria-rdt", "supports": "", "against": "The south: malaria looks the same"},
   {"test": "ck", "supports": "Muscle breaking down: dark urine", "against": ""},
   {"test": "ecg", "supports": "High potassium", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {
     "text": "Exhaustion: rest in the shade, 1 sachet in 1 L of cool water, sipped over 1 to 2 hours",
     "calc": null
    },
    "note": "Better within 2 hours; if not, treat as heatstroke.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Heatstroke, or vomiting: 500 mL IV, then by the BP and the urine", "calc": null},
    "note": "Cooling comes first: strip them, wet the skin, fan hard, or sit them in cold water up to the neck. Stop at 39 °C.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "A seizure, or shivering that stops the cooling: 5 to 10 mg (1 to 2 mL) IV over 2 to 5 minutes",
     "calc": null
    },
    "note": "Watch the breathing.",
    "link": "#/drug/diazepam",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diazepam: NEMF pregnancy category D, but a seizure that does not stop is more dangerous. Pregnant or just delivered: think of eclampsia, and give the magnesium."
     },
     "breastfeeding": {"action": "warn", "text": "Diazepam: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "avoid",
    "dose": {"text": "No paracetamol or other fever medicine", "calc": null},
    "note": "It does not lower this heat, and the liver is already at risk.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025"],
  "short": "Heat exhaustion or heat stroke",
  "weights": {"dizziness": 0.9, "consciousness": 0.4, "fits": 0.3},
  "signs": [
   "heat stroke",
   "heatstroke",
   "heat exhaustion",
   "working in the sun",
   "worked in the sun",
   "working in the hot sun",
   "walking in the sun"
  ],
  "look": [
   {"sys": "general", "text": "Temperature, hot skin, sweat or none"}
  ],
  "first": [
   {"test": "rft", "when": "potassium, kidneys"}
  ],
  "avoid": null,
  "act": {
   "text": "Possible heatstroke: cool them first, now (strip, wet the skin and fan, or cold water up to the neck), then IV fluids and RBS; refer",
   "words": ["heat stroke", "heatstroke"],
   "all": [
    [
     "working in the field",
     "working in the fields",
     "working in field",
     "worked in the field",
     "worked in the fields",
     "field work",
     "road work",
     "hot day",
     "hot room",
     "hot kitchen",
     "very hot",
     "furnace",
     "in the sun",
     "in the hot sun",
     "under the sun",
     "hot sun",
     "hot weather",
     "heat stroke",
     "heatstroke",
     "heat exhaustion"
    ],
    [
     "confused",
     "confusion",
     "odd behaviour",
     "drowsy",
     "unsteady",
     "temp 40",
     "temp 41",
     "temp 42",
     "temperature 40",
     "temperature 41",
     "temperature 42",
     "t 40",
     "t 41",
     "t 42",
     "seizure",
     "seizures",
     "siezure",
     "siezures",
     "convultion",
     "convultions",
     "fits",
     "a fit",
     "had fit",
     "convulsion",
     "convulsions",
     "convulsed",
     "gtcs",
     "fainted",
     "fainting",
     "syncope",
     "collapsed",
     "collapse",
     "passed out",
     "blackout",
     "blacked out",
     "loss of consciousness",
     "lost consciousness",
     "loc",
     "unconscious"
    ]
   ],
   "more": [
    {
     "text": "Confused or drowsy in the heat or after hard work in the sun: heatstroke. Cool them first, now (strip, wet the skin and fan, or cold water up to the neck), then IV fluid and RBS; refer now",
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
       "hot sun",
       "working in sun",
       "in the sun",
       "heat",
       "heatstroke",
       "heat stroke",
       "very hot body",
       "body very hot",
       "hot day",
       "sun stroke",
       "sunstroke"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["hot-dry", 3],
   ["confused", 2],
   ["fast", 1]
  ]
 }
});
