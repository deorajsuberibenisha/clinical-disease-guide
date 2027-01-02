OPD_DATA.add("ddx", {
 "mad-honey-poisoning": {
  "name": "Grayanotoxin poisoning (mad honey)",
  "page": "mad-honey-poisoning",
  "ask": [
   "Wild or cliff honey in the last hours? How much?",
   "Dizzy, sweating, syncope, blurred vision, vomiting?",
   "Others who ate it?",
   "Beta-blocker, digoxin or diltiazem? Think of those too."
  ],
  "exam": ["pulse", "arms-bp", "heart", "general"],
  "tests": [
   {"test": "ecg", "supports": "Slow, any block", "against": ""},
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "500 mL fast, then by the BP", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Bradycardia with hypotension or syncope: 0.5 mg (about 0.8 mL) IV, again every 3 to 5 minutes, up to 2 mg in all",
     "calc": null
    },
    "note": "Works almost always.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Lie flat, ECG, IV fluids. Watch 24 hours. Almost everyone is well the next day. Pulse stays slow after treatment: refer for pacing.",
  "sources": ["guide"],
  "short": "Mad honey (grayanotoxin) poisoning",
  "weights": {"poison": 1.5, "dizziness": 0.4, "diarrhoea-vomiting": 0.1},
  "signs": [],
  "look": [
   {"sys": "cvs", "text": "Bradycardia, hypotension"}
  ],
  "first": [
   {"test": "ecg", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Wild honey, then dizzy, syncope, vomiting or bradycardia: mad honey poisoning. Lie flat, BP, ECG, IV fluids; bradycardia with hypotension: treat now (see Treatment). Watch 24 hours",
   "words": ["honey", "wild honey", "mad honey", "cliff honey"],
   "only": {
    "complaints": ["poison"]
   },
   "more": [
    {
     "text": "Wild honey, then dizzy, syncope, vomiting or bradycardia: mad honey poisoning. Lie flat, BP, ECG, IV fluids; bradycardia with hypotension: treat now (see Treatment). Watch 24 hours",
     "only": {
      "complaints": ["dizziness", "diarrhoea-vomiting", "fits"]
     },
     "all": [
      ["honey", "wild honey", "mad honey", "cliff honey"],
      [
       "dizzy",
       "dizziness",
       "giddiness",
       "giddy",
       "faint",
       "fainted",
       "syncope",
       "collapsed",
       "vomiting",
       "vomited",
       "sweating",
       "blurred vision",
       "weakness",
       "slow pulse",
       "bradycardia",
       "low bp",
       "hypotension",
       "low pulse",
       "pulse 28",
       "pulse 29",
       "pulse 30",
       "pulse 31",
       "pulse 32",
       "pulse 33",
       "pulse 34",
       "pulse 35",
       "pulse 36",
       "pulse 37",
       "pulse 38",
       "pulse 39",
       "pulse 40",
       "pulse 41",
       "pulse 42",
       "pulse 43",
       "pulse 44",
       "pulse 45",
       "pulse 46",
       "pulse 47",
       "pulse 48",
       "pulse 49"
      ]
     ],
     "unless": ["allergy to honey"]
    }
   ]
  },
  "finds": [
   ["very-slow", 3],
   ["slow", 3],
   ["clammy", 2]
  ]
 }
});
