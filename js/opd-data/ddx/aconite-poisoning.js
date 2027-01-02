OPD_DATA.add("ddx", {
 "aconite-poisoning": {
  "name": "Aconite (tshendu) poisoning",
  "page": "aconite-poisoning",
  "ask": [
   "A wild root, or a medicine made from one?",
   "Tingling mouth and tongue, then hands?",
   "Vomiting, weak, fluttering heart, faint?"
  ],
  "exam": ["pulse", "heart", "arms-bp", "general", "sensory"],
  "tests": [
   {
    "test": "ecg",
    "supports": "Any rhythm: slow, extra beats, VT. On a monitor for 24 hours",
    "against": "Normal once is not enough"
   },
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "rft", "supports": "Potassium", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CHARCOAL",
    "formulation": "Charcoal activated powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "50 g mixed in a glass of water, orally, once, and only within 1 hour of swallowing", "calc": null},
    "note": "Awake, sitting up and swallowing well. Never into a drowsy or fitting patient.",
    "link": "#/drug/activated_charcoal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Bradycardia with hypotension: 0.5 mg (about 0.8 mL) IV, again every 3 to 5 minutes, up to 2 mg in all",
     "calc": null
    },
    "note": "The rhythm can turn fast at any time.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "AMIODARONE",
    "formulation": "Amiodarone 50mg/mL injection (3mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "VT with a pulse: 300 mg (two 3 mL ampoules) IV over 20 to 60 minutes", "calc": null},
    "note": "Watch the BP. Lignocaine rarely works.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Amiodarone: NEMF pregnancy category D; a shock is safer."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Hypotension: 500 mL at a time", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   }
  ],
  "noFirstLineVerdict": "ECG now and on a monitor for 24 hours; refer with any irregular beat. Unstable VT: shock. Cardiac arrest: long CPR, the heart can recover.",
  "sources": ["stg2024", "guide"],
  "short": "Aconite poisoning",
  "weights": {"poison": 1.5, "limb-weakness": 0.2},
  "signs": ["aconite", "tshendu"],
  "look": [
   {"sys": "cvs", "text": "Irregular pulse, hypotension"},
   {"sys": "cns", "text": "Numb mouth and hands"}
  ],
  "first": [
   {"test": "ecg", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Aconite or a wild root: ECG now and a monitor for 24 hours; the rhythm can turn deadly within hours. Bradycardia with hypotension, or VT: treat now (see Treatment). Refer",
   "words": [
    "aconite",
    "tshendu",
    "aconite",
    "aconitum",
    "tshendu",
    "tsendu",
    "monkshood",
    "wild root",
    "wild roots",
    "medicinal root"
   ],
   "only": {
    "complaints": ["poison"]
   }
  },
  "finds": [
   ["irregular", 3],
   ["slow", 2],
   ["clammy", 2]
  ]
 }
});
