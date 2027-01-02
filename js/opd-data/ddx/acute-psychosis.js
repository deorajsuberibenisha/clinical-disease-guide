OPD_DATA.add("ddx", {
 "acute-psychosis": {
  "name": "Acute psychosis or mania",
  "page": "psychosis-adult",
  "ask": [
   "Awake, knows the place and the day, but hears voices or holds false beliefs?",
   "First time, over 40, fever, seizure, headache? Then a body cause first",
   "Cannabis, tramadol, alcohol, a steroid?",
   "A birth in the last 6 weeks? Thoughts of harm to self, the baby or others?"
  ],
  "exam": ["general", "cns", "gait", "neck-stiff", "skin"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "tsh", "supports": "", "against": ""},
   {"test": "hiv-rapid", "supports": "", "against": ""},
   {"test": "syphilis", "supports": "", "against": ""},
   {
    "test": "ct-head",
    "supports": "First episode with one-sided signs, a seizure, a blow, or over 40",
    "against": ""
   }
  ],
  "treatment": [
   {
    "formulary": "RISPERIDONE",
    "formulation": "Risperidone 2mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2 mg once a day; 65 and over, 0.5 mg twice a day; the psychiatrist raises it", "calc": null},
    "note": "Stocked from DH.",
    "link": "#/drug/risperidone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Risperidone: NEMF pregnancy category C; weigh it with the psychiatrist."},
     "breastfeeding": {"action": "warn", "text": "Risperidone: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: halve the doses in renal impairment."}
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "HALOPERIDOL",
    "formulation": "Haloperidol 5mg/mL injection (1mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Dangerous and refuses tablets: 5 to 10 mg IM, again after 1 hour if needed, at most 3 doses a day; 65 and over, 1 to 2.5 mg",
     "calc": null
    },
    "note": "Not when alcohol may be behind it, nor in Parkinson disease or a long QT. Watch the pulse, BP and breathing. Stocked from DH.",
    "link": "#/drug/haloperidol",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Haloperidol: NEMF pregnancy category C; weigh it with the obstetrician and the psychiatrist."
     },
     "breastfeeding": {"action": "warn", "text": "Haloperidol: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with low doses in severe renal impairment."}
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "PROMETHAZINE",
    "formulation": "Promethazine hydrochloride 25mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "25 to 50 mg IM with the haloperidol", "calc": null},
    "note": "Against stiffness; sleepier.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Only once delirium, sugar, fever, head injury, seizure, alcohol and poison are excluded: disoriented, drowsy or changing by the hour is not psychosis. Ask about self-harm in private. First episode, or after a birth: refer today, with the family; the mother is not left alone with the baby.",
  "sources": ["stg2024", "guide", "neml2025"],
  "short": "Acute psychosis or mania",
  "weights": {"consciousness": 1},
  "signs": ["psychosis", "psychotic", "mania", "manic", "schizophrenia", "delusion", "delusions"],
  "look": [
   {"sys": "cns", "text": "Orientated? Attention kept? Then psychosis is possible"},
   {"sys": "nodes", "text": "Thyroid"},
   {"sys": "skin", "text": "Needle marks, self-harm"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "tsh", "when": null},
   {"test": "rft", "when": null},
   {"test": "hiv-rapid", "when": null},
   {"test": "syphilis", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Voices or false beliefs with thoughts of harm, or after a birth: never left alone, and not alone with the baby. RBS and temperature first, family stays, refer now to a psychiatrist",
   "words": [],
   "all": [
    [
     "hearing voices",
     "voices",
     "suspicious",
     "people want to harm",
     "poisoning his food",
     "special powers",
     "talks to himself",
     "talking to himself",
     "talking to herself",
     "laughs alone",
     "schizophrenia",
     "bipolar",
     "past psychosis",
     "hallucinations",
     "hallucinating",
     "delusion",
     "delusions",
     "psychosis",
     "psychotic",
     "mania",
     "manic",
     "abnormal behaviour",
     "altered behaviour"
    ],
    [
     "pregnant",
     "postpartum",
     "delivered",
     "after delivery",
     "after childbirth",
     "gave birth",
     "after birth",
     "kill",
     "harm",
     "suicidal",
     "suicide",
     "harm the baby",
     "harm himself",
     "harm herself",
     "violent",
     "violent behaviour",
     "knife"
    ]
   ],
   "only": {
    "complaints": ["consciousness"]
   }
  },
  "finds": [
   ["odd", 2],
   ["restless", 1]
  ],
  "often": "awake, orientated and attentive, pulse and temperature normal; anything else is a body cause"
 }
});
