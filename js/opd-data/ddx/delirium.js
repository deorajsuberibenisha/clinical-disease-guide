OPD_DATA.add("ddx", {
 "delirium": {
  "name": "Delirium (toxic, metabolic or septic encephalopathy)",
  "page": "delirium-adult",
  "ask": [
   "Came on over hours or days, better and worse through the day?",
   "Fever, cough, burning urine, a wound?",
   "New tablet, more tablets, alcohol, or one of them stopped?",
   "Passed urine and stool? Ate, drank, fell, in pain?"
  ],
  "exam": ["general", "hydration", "cns", "neck-stiff", "resp-look", "abdomen", "head-scalp", "skin"],
  "tests": [
   {"test": "rbs", "supports": "", "against": "Normal: go on looking"},
   {"test": "urine-re", "supports": "Infection, ketones", "against": ""},
   {"test": "rft", "supports": "Low or high sodium, renal failure", "against": ""},
   {"test": "cbc", "supports": "Infection", "against": ""},
   {"test": "malaria-rdt", "supports": "From the south, or with fever", "against": ""},
   {"test": "cxr", "supports": "Pneumonia", "against": ""},
   {"test": "ecg", "supports": "", "against": ""},
   {"test": "ct-head", "supports": "A fall, an anticoagulant, one-sided signs, or no cause found", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 25% solution for injection (100mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "RBS under 70 mg/dL: 50 mL IV, and check again after 10 minutes", "calc": null},
    "note": "Glucose never waits; thiamine goes in beside it when they drink, vomit or eat poorly.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 100mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "100 mg (1 ampoule) IV once, when they drink, vomit or eat poorly", "calc": null},
    "note": "Then 75 mg orally 2 or 3 times a day (STG 2024).",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "HALOPERIDOL",
    "formulation": "Haloperidol 5mg/mL injection (1mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Only when they are a danger to themselves or others: 0.5 to 1 mg IM, again after 1 hour if needed, at most 5 mg a day",
     "calc": null
    },
    "note": "Not after alcohol or a sleeping tablet was stopped, not in Parkinson disease, a long QT, or a coma from medicines. ECG when you can. Stocked from DH.",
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
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No diazepam for the confusion", "calc": null},
    "note": "It makes delirium worse, except when alcohol or a sleeping tablet was stopped.",
    "link": "#/drug/diazepam",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "No medicine treats delirium: find the cause and treat that. RBS, SpO₂, temperature, bladder, bowel, medicines, pain. A relative stays, a lit room, glasses and hearing aid on, water to drink, no tie and no catheter unless needed. Admit; refer when the cause is not found or not treatable here.",
  "sources": ["stg2024", "guide", "neml2025"],
  "short": "Delirium (toxic, metabolic or septic)",
  "weights": {"consciousness": 3},
  "signs": ["delirium", "toxic encephalopathy", "metabolic encephalopathy", "septic encephalopathy"],
  "look": [
   {"sys": "cns", "text": "GCS; day, place; months backwards: attention slips"},
   {"sys": "general", "text": "Temperature, SpO₂, hydration, pain"},
   {"sys": "abdomen", "text": "Distended bladder, hard stool"},
   {"sys": "resp", "text": "Pneumonia"},
   {"sys": "head", "text": "Scalp wound"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "urine-re", "when": null},
   {"test": "rft", "when": null},
   {"test": "cbc", "when": null},
   {"test": "malaria-rdt", "when": null},
   {"test": "ct-head", "when": "a fall, an anticoagulant, one-sided signs, or no cause"}
  ],
  "avoid": "Diazepam for a confused patient, unless alcohol or a sleeping tablet was stopped",
  "act": {
   "text": "New confusion or drowsiness: airway, RBS now, then SpO₂, temperature, BP, GCS, pupils, neck stiffness, a look for a head wound, and every medicine and drink. Not clear and awake once the sugar is right, or no cause found: refer now",
   "words": [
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
    "hallucinations",
    "hallucinating",
    "seeing things",
    "agitated",
    "abnormal behaviour",
    "staring"
   ],
   "only": {
    "complaints": ["consciousness"]
   },
   "unless": [
    "for months",
    "since months",
    "for years",
    "since years",
    "gradual",
    "gradually",
    "slowly",
    "since childhood",
    "since birth",
    "long standing",
    "for many years",
    "known dementia"
   ],
   "sameAs": [
    "acute-psychosis",
    "adrenal-crisis",
    "alcohol-withdrawal",
    "carbon-monoxide",
    "datura-poisoning",
    "dka",
    "epileptic-fit",
    "hace",
    "head-injury",
    "heat-illness",
    "hepatic-encephalopathy",
    "high-bp",
    "high-calcium",
    "hypercapnia",
    "hypothermia",
    "kidney-failure",
    "low-sodium",
    "low-sugar",
    "meningitis-encephalitis",
    "methanol-poisoning",
    "nonconvulsive-status",
    "opioid-overdose",
    "pesticide-poisoning",
    "sedative-overdose",
    "space-occupying-lesion",
    "stroke",
    "subarachnoid-haemorrhage",
    "thiamine-deficiency"
   ],
   "more": [
    {
     "text": "New confusion or drowsiness: airway, RBS now, then SpO₂, temperature, BP, GCS, pupils, neck stiffness, a look for a head wound, and every medicine and drink. Not clear and awake once the sugar is right, or no cause found: refer now",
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
       "hallucinations",
       "hallucinating",
       "seeing things",
       "agitated",
       "abnormal behaviour",
       "staring"
      ],
      [
       "since morning",
       "since today",
       "since yesterday",
       "since last night",
       "today",
       "yesterday",
       "this morning",
       "this evening",
       "tonight",
       "suddenly",
       "sudden",
       "now",
       "newtoday",
       "since 1 day",
       "since 2 days",
       "since 3 days",
       "1 day",
       "2 days",
       "3 days",
       "worse since",
       "just now"
      ]
     ],
     "sameAs": [
      "acute-psychosis",
      "adrenal-crisis",
      "alcohol-withdrawal",
      "carbon-monoxide",
      "datura-poisoning",
      "dka",
      "epileptic-fit",
      "hace",
      "head-injury",
      "heat-illness",
      "hepatic-encephalopathy",
      "high-bp",
      "high-calcium",
      "hypercapnia",
      "hypothermia",
      "kidney-failure",
      "low-sodium",
      "low-sugar",
      "meningitis-encephalitis",
      "methanol-poisoning",
      "nonconvulsive-status",
      "opioid-overdose",
      "pesticide-poisoning",
      "sedative-overdose",
      "space-occupying-lesion",
      "stroke",
      "subarachnoid-haemorrhage",
      "thiamine-deficiency"
     ]
    }
   ],
   "under": {"consciousness": 45}
  },
  "avoidOnly": {
   "complaints": ["consciousness"]
  },
  "finds": [
   ["confused", 3],
   ["disorientated", 3],
   ["odd", 2],
   ["drowsy", 2],
   ["bladder", 2],
   ["hard-stool", 1],
   ["restless", 1],
   ["crackles-one", 1]
  ]
 }
});
