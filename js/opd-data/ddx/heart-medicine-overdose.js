OPD_DATA.add("ddx", {
 "heart-medicine-overdose": {
  "name": "Beta-blocker or calcium-channel blocker overdose",
  "page": "beta-blocker-ccb-overdose",
  "ask": [
   "Amlodipine, nifedipine, atenolol, propranolol, digoxin: how many, when?",
   "Slow-release tablet? Collapse can come hours later: watch a full day.",
   "Dizzy, syncope, bradycardia?",
   "Alone and kindly: was it meant? Any thoughts of ending life?"
  ],
  "exam": ["pulse", "arms-bp", "heart", "chest", "cns"],
  "tests": [
   {"test": "ecg", "supports": "Slow, block", "against": ""},
   {"test": "rbs", "supports": "Low with a beta-blocker, high with a calcium-channel blocker", "against": ""},
   {"test": "rft", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Bradycardia with hypotension: 0.5 mg (about 0.8 mL) IV, again every 3 to 5 minutes, up to 3 mg",
     "calc": null
    },
    "note": "It often does not hold.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CALCIUM GLUCONATE",
    "formulation": "Calcium gluconate 100mg/mL injection (10mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Hypotension: 30 mL (3 ampoules, 3 g) IV slowly, on the ECG, and once more if it helps",
     "calc": null
    },
    "note": "3 g is the most in one dose (NEMF). Not with digoxin.",
    "link": "#/drug/calcium_gluconate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["stg2024", "guide"]
   },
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
   }
  ],
  "noFirstLineVerdict": "Looks well at first. ECG and BP every 30 minutes, IV fluids in, and refer now: the next steps (high-dose insulin, pacing) need an ICU.",
  "sources": ["guide", "neml2025"],
  "short": "Beta-blocker or calcium-channel blocker overdose",
  "weights": {"poison": 1.5},
  "signs": [],
  "look": [
   {"sys": "cvs", "text": "Bradycardia, hypotension"},
   {"sys": "resp", "text": "Crackles"}
  ],
  "first": [
   {"test": "ecg", "when": null},
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Overdose of heart or BP tablets: ECG, BP and RBS now and every 30 minutes; collapse can come hours later. IV fluids in, treat hypotension (see Treatment), refer now",
   "words": [
    "amlodipine",
    "nifedipine",
    "diltiazem",
    "verapamil",
    "atenolol",
    "propranolol",
    "metoprolol",
    "bisoprolol",
    "carvedilol",
    "digoxin",
    "bp tablets",
    "bp tablet",
    "blood pressure tablets",
    "bp medicine",
    "bp medicines",
    "heart tablets",
    "pressure tablets"
   ],
   "only": {
    "complaints": ["poison"]
   }
  },
  "finds": [
   ["very-slow", 3],
   ["slow", 2],
   ["clammy", 2],
   ["crackles-bases", 1]
  ]
 }
});
