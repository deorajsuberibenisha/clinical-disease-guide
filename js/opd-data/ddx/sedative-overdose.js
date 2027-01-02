OPD_DATA.add("ddx", {
 "sedative-overdose": {
  "name": "Benzodiazepine or other sedative overdose",
  "page": "benzodiazepine-overdose",
  "ask": [
   "Which, how many, when? With alcohol, an opioid or amitriptyline? The mixture kills.",
   "A regular user? Stopping suddenly brings seizures.",
   "Alone and kindly: was it meant? Any thoughts of ending life?"
  ],
  "exam": ["general", "resp-look", "eyes", "cns"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "ecg", "supports": "Wide QRS: amitriptyline too", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "By mask, 10 to 15 L a minute; bag and mask when the breathing is slow or shallow", "calc": null},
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
  "noFirstLineVerdict": "On the side, airway open, SpO₂ and breathing every 15 minutes until awake. Alone it rarely kills. Slow breathing or GCS 8 or less: bag and mask, refer.",
  "sources": ["stg2024", "guide"],
  "short": "Sedative overdose",
  "weights": {"poison": 1.9, "consciousness": 0.9},
  "signs": [],
  "look": [
   {"sys": "cns", "text": "GCS, breathing rate, pupils"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "ecg", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Sedative overdose: airway open, on the side, SpO₂ and breathing rate every 15 minutes. Slow breathing: bag and mask, refer. Ask about alcohol, an opioid and other tablets",
   "words": [
    "diazepam",
    "nitrazepam",
    "alprazolam",
    "lorazepam",
    "clonazepam",
    "clobazam",
    "midazolam",
    "zolpidem",
    "benzodiazepine",
    "benzodiazepines",
    "sleeping tablet",
    "sleeping tablets",
    "sleeping pill",
    "sleeping pills",
    "sedative",
    "sedatives",
    "n10",
    "phenobarbitone",
    "phenobarbital"
   ],
   "only": {
    "complaints": ["poison"]
   },
   "more": [
    {
     "text": "Drowsy with sleeping tablets or empty strips: airway, on the side, SpO₂, RBS, ECG. Ask what else was taken, and about self-harm; refer now",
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
       "sleeping tablet",
       "sleeping tablets",
       "diazepam",
       "nitrazepam",
       "n10",
       "alprazolam",
       "lorazepam",
       "clonazepam",
       "phenobarbital",
       "phenobarbitone",
       "gabapentin",
       "pregabalin",
       "pillstaken",
       "overdose",
       "empty strips",
       "empty strip"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["slurred", 3],
   ["drowsy", 3],
   ["unsteady", 2],
   ["shallow", 1]
  ]
 }
});
