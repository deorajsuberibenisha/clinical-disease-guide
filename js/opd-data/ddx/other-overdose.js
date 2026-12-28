OPD_DATA.add("ddx", {
 "other-overdose": {
  "name": "Other medicine overdose",
  "page": "poisoning-adult",
  "ask": [
   "Names and strips of everything at home, also of others.",
   "Aspirin or wintergreen oil: over 150 mg/kg, ringing ears, tachypnoea?",
   "Isoniazid: seizures that do not stop?",
   "Seizure medicines: unsteady, jerking eyes? Chloroquine: heart and seizures.",
   "Alone and kindly: was it meant? Any thoughts of ending life?"
  ],
  "exam": ["general", "heart", "eyes", "cns", "abdomen"],
  "tests": [
   {"test": "ecg", "supports": "QRS and QT", "against": ""},
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "lft", "supports": "", "against": ""}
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
    "formulary": "SODIUM BICARBONATE",
    "formulation": "Sodium bicarbonate 7.5 % injection (25mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Aspirin with tachypnoea, or a wide QRS: 1 to 2 mEq/kg IV; the sum is for 1",
     "calc": {"mgPerKg": 1, "per": "dose", "roundTo": 5, "unit": "mEq", "perMl": 0.9}
    },
    "note": "Then refer: it needs blood gases.",
    "link": "#/drug/sodium_bicarbonate",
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
  "noFirstLineVerdict": "Watch at least 6 hours, 24 hours with a slow-release tablet. Seizures, wide QRS, hypotension, drowsy, chloroquine or isoniazid: refer now. Always think of paracetamol taken with it.",
  "sources": ["stg2024", "guide"],
  "short": "Other medicine overdose",
  "weights": {"poison": 1.4},
  "signs": [],
  "look": [
   {"sys": "cns", "text": "Jerking eyes, drowsy, seizures"},
   {"sys": "resp", "text": "Tachypnoea (aspirin)"}
  ],
  "first": [
   {"test": "ecg", "when": null},
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["nyst-one", 2],
   ["deep-breathing", 2],
   ["unsteady", 2],
   ["drowsy", 1]
  ]
 }
});
