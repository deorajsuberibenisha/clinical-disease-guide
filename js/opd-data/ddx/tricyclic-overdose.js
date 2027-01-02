OPD_DATA.add("ddx", {
 "tricyclic-overdose": {
  "name": "Amitriptyline (tricyclic) overdose",
  "page": "tricyclic-overdose",
  "ask": [
   "How many? Over 10 mg/kg is dangerous (50 kg: 20 tablets of 25 mg).",
   "When? Most deaths fall in the first 6 hours.",
   "Drowsy, seizures, dry mouth, tachycardia?",
   "Alone and kindly: was it meant? Any thoughts of ending life?"
  ],
  "exam": ["general", "heart", "eyes", "cns", "abdomen"],
  "tests": [
   {
    "test": "ecg",
    "supports": "QRS over 100 ms: danger. Repeat every hour",
    "against": "Normal for 6 hours: safer"
   },
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM BICARBONATE",
    "formulation": "Sodium bicarbonate 7.5 % injection (25mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "QRS over 100 ms, a seizure or hypotension: 1 to 2 mEq/kg IV; the sum is for 1",
     "calc": {"mgPerKg": 1, "per": "dose", "roundTo": 5, "unit": "mEq", "perMl": 0.9}
    },
    "note": "Then 0.5 to 1 mEq/kg an hour, and refer.",
    "link": "#/drug/sodium_bicarbonate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Seizures: 10 mg (2 mL) IV over 2 minutes, once more after 10 minutes if still fitting",
     "calc": null
    },
    "note": "Watch the breathing, bag and mask ready.",
    "link": "#/drug/diazepam",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diazepam: NEMF pregnancy category D, but a seizure that does not stop is more dangerous."
     },
     "breastfeeding": {"action": "warn", "text": "Diazepam: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CHARCOAL",
    "formulation": "Charcoal activated powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "50 g mixed in a glass of water, orally, once, and only within 1 hour of swallowing",
     "calc": null
    },
    "note": "Awake, sitting up and swallowing well. Never into a drowsy or fitting patient.",
    "link": "#/drug/activated_charcoal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "By mask, 10 to 15 L a minute; bag and mask when the breathing is slow or shallow",
     "calc": null
    },
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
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
    "formulary": "FLUMAZENIL",
    "formulation": "Flumazenil 0.1mg/mL injection (5mL) ampoule",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No flumazenil", "calc": null},
    "note": "It brings on seizures after a mixed overdose or in a regular user. Only for a sedative given in the hospital itself.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "ECG now and every hour, on a monitor for 24 hours. Awake now can mean coma in an hour: do not leave alone. Refer when drowsy, or with any ECG change.",
  "sources": ["stg2024", "guide"],
  "short": "Tricyclic overdose",
  "weights": {"poison": 1.7, "consciousness": 0.3, "fits": 0.2},
  "signs": ["wide qrs", "qrs wide"],
  "look": [
   {"sys": "cvs", "text": "Tachycardia, hypotension"},
   {"sys": "cns", "text": "Drowsy, seizures, wide pupils"}
  ],
  "first": [
   {"test": "ecg", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Amitriptyline overdose: ECG now and every hour. Awake now can mean coma, a seizure or VT within 6 hours. QRS over 100 ms or a seizure: treat at once (see Treatment). Never alone; refer",
   "words": [
    "wide qrs",
    "qrs wide",
    "amitriptyline",
    "amitryptiline",
    "amitriptylline",
    "imipramine",
    "nortriptyline",
    "tricyclic",
    "tca"
   ],
   "only": {
    "complaints": ["poison"]
   }
  },
  "finds": [
   ["pupils-wide", 3],
   ["fast", 2],
   ["mouth-dry", 2],
   ["drowsy", 2],
   ["hot-dry", 1]
  ]
 }
});
