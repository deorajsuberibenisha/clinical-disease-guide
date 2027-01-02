OPD_DATA.add("ddx", {
 "datura-poisoning": {
  "name": "Datura (anticholinergic) poisoning",
  "page": "datura-poisoning",
  "ask": [
   "Seeds or flowers, a drink from someone, a herbal cure? 30 to 60 minutes later: confused?",
   "Hot, dry, red, wide pupils, sees things, no urine?",
   "Antihistamine or amitriptyline instead?"
  ],
  "exam": ["general", "eyes", "skin", "cns", "abdomen", "pulse"],
  "tests": [
   {"test": "ecg", "supports": "Fast; wide QRS: amitriptyline", "against": ""},
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "urine-re", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Seizures or wild agitation: 10 mg (2 mL) IV over 2 minutes, once more after 10 minutes",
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
    "dose": {"text": "50 g mixed in a glass of water, orally, once, and only within 1 hour of swallowing", "calc": null},
    "note": "Awake, sitting up and swallowing well. Never into a drowsy or fitting patient.",
    "link": "#/drug/activated_charcoal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Hot and dry: 500 mL over 1 hour", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Quiet dark room, someone beside the bed, cool with wet cloths, catheter when the bladder is full. It lasts 24 to 48 hours. Very hot, or seizures: refer.",
  "sources": ["stg2024", "guide"],
  "short": "Datura (anticholinergic) poisoning",
  "weights": {"poison": 1.3, "consciousness": 0.4},
  "signs": ["datura", "dhatura"],
  "look": [
   {"sys": "general", "text": "Hot, dry, red"},
   {"sys": "eyes", "text": "Wide pupils"},
   {"sys": "abdomen", "text": "Distended bladder"}
  ],
  "first": [
   {"test": "ecg", "when": null},
   {"test": "rbs", "when": null}
  ],
  "avoid": "Haloperidol or an antihistamine to calm them",
  "act": {
   "text": "Datura: hot, dry, confused, wide pupils for 1 to 2 days. Someone beside the bed, quiet room, cool; RBS and ECG. Seizures: treat now (see Treatment). Very hot, or seizures: refer",
   "words": ["datura", "dhatura", "datura", "dhatura", "thorn apple", "jimsonweed"],
   "only": {
    "complaints": ["poison"]
   },
   "more": [
    {
     "text": "Confused with big pupils, a dry mouth and a hot dry skin: datura, or a tablet that dries the mouth. Cool them, distended bladder? ECG, treat (see Treatment), refer",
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
       "datura",
       "dhatura",
       "thorn apple",
       "big pupils",
       "dilated pupils",
       "pupils big",
       "pupils dilated",
       "dry mouth",
       "flushed",
       "picking at clothes",
       "catching things in air"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["pupils-wide", 3],
   ["hot-dry", 3],
   ["mouth-dry", 2],
   ["confused", 2],
   ["fast", 2],
   ["bladder", 2]
  ]
 }
});
