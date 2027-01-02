OPD_DATA.add("ddx", {
 "fast-heartbeat": {
  "name": "Tachyarrhythmia (SVT, AF, VT)",
  "page": "arrhythmia-adult",
  "ask": [
   "Starts and stops like a switch? How fast, and regular or not? Let them tap it out.",
   "Syncope, hypotension, breathless or chest pain now? That is unstable: a shock, not tablets.",
   "Heart or valve disease, thyroid, alcohol, salbutamol, strong tea or coffee?",
   "A sudden death under 40 in the family, or syncope on effort? Refer now."
  ],
  "exam": ["general", "heart", "chest", "jvp-legs", "neck"],
  "tests": [
   {
    "test": "ecg",
    "supports": "Narrow or broad, regular or not: record it during the attack",
    "against": "Normal between attacks"
   },
   {"test": "rft", "supports": "Low or high potassium", "against": ""},
   {"test": "tsh", "supports": "Thyroid", "against": ""},
   {"test": "cbc", "supports": "Anaemia", "against": ""},
   {"test": "echo", "supports": "Valve or muscle disease", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ADENOSINE",
    "formulation": "Adenosine 3mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "6 mg (2 mL) as a very fast IV push at the elbow with a 20 mL saline flush; if no change after 1 to 2 minutes, 12 mg (4 mL), once more if needed",
     "calc": null
    },
    "note": "Only for a regular, narrow rhythm, with the ECG running and after the blowing test: blow hard into a syringe for 15 seconds, then lie flat with the legs up. Warn of a short, awful tightness. Not with asthma, COPD or heart block (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Adenosine: NEMF pregnancy category C."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "METOPROLOL SUCCINATE",
    "formulation": "Metoprolol succinate 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "25 to 50 mg (1 to 2 tablets) once a day", "calc": null},
    "note": "To slow AF or prevent attacks, once stable and after the ECG. Not with asthma, a pulse under 50, heart block or a wet, failing heart (NEMF).",
    "link": "#/drug/metoprolol",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Metoprolol: NEMF pregnancy category C; ask the specialist."},
     "breastfeeding": {"action": "warn", "text": "Metoprolol passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "AMIODARONE",
    "formulation": "Amiodarone 50mg/mL injection (3mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "300 mg (two 3 mL ampoules) IV over 20 to 60 minutes", "calc": null},
    "note": "A regular, broad rhythm (treat it as VT), or after a shock has failed. Watch the BP and the ECG.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Amiodarone: NEMF pregnancy category D; a shock is preferred."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Lying back, blow hard into a syringe for 15 seconds, then flat with the legs up. Record an ECG and refer. With syncope or hypotension: a synchronised shock, now.",
  "sources": ["guide", "neml2025"],
  "short": "Tachyarrhythmia (SVT, AF, VT)",
  "weights": {"chest-pain": 0.6, "breathlessness": 0.6, "dizziness": 0.8, "fits": 0.5},
  "signs": ["svt", "supraventricular tachycardia", "atrial fibrillation", "sudden palpitations"],
  "look": [
   {"sys": "cvs", "text": "Rate, and regular or not"}
  ],
  "first": [
   {"test": "rft", "when": "potassium"},
   {"test": "tsh", "when": "if the pulse stays fast"}
  ],
  "avoid": null,
  "act": {
   "text": "Tachycardia with syncope, hypotension or pulmonary oedema: ECG running, synchronised shock now, refer",
   "words": ["ventricular tachycardia"],
   "all": [
    ["palpitation", "palpitations", "racing heart", "heart racing", "fast heart", "svt", "atrial fibrillation"],
    [
     "fainted",
     "fainting",
     "syncope",
     "collapsed",
     "collapse",
     "passed out",
     "hypotension",
     "hypotensive",
     "low bp",
     "bp low",
     "bp falling",
     "in shock",
     "bp 50",
     "bp 60",
     "bp 70",
     "bp 80"
    ]
   ],
   "only": {
    "complaints": ["chest-pain", "breathlessness", "dizziness", "fits"]
   }
  },
  "finds": [
   ["regular-150", 3],
   ["irregular", 3],
   ["cannon", 2],
   ["murmur-ms", 1]
  ]
 }
});
