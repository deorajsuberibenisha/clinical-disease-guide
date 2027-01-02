OPD_DATA.add("ddx", {
 "nonconvulsive-status": {
  "name": "Non-convulsive status epilepticus",
  "page": "coma-adult",
  "ask": [
   "Known epilepsy, tablets missed, or a seizure earlier today?",
   "Stares, blinks, smacks the lips, picks; comes and goes?",
   "Not awake 30 minutes after a seizure?",
   "Stroke, tumour, meningitis, alcohol before it?"
  ],
  "exam": ["general", "cns", "eyes", "motor", "mouth-ears"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "eeg", "supports": "Settles it: JDWNRH", "against": ""},
   {"test": "ct-head", "supports": "", "against": ""},
   {"test": "rft", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "5 to 10 mg IV slowly over 3 to 5 minutes", "calc": null},
    "note": "As for any seizure of 5 minutes or more. Bag and mask at hand.",
    "link": "#/drug/diazepam",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diazepam: NEMF pregnancy category D; only when the danger is greater, and watch the newborn."
     },
     "breastfeeding": {"action": "warn", "text": "Diazepam: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Suspect it in every seizure that leaves them not awake after 30 minutes. Treat as status epilepticus and refer now for an EEG.",
  "sources": ["stg2024", "guide"],
  "short": "Non-convulsive status epilepticus",
  "weights": {"consciousness": 0.7, "fits": 0.6},
  "signs": ["non convulsive status", "nonconvulsive status", "ncse"],
  "look": [
   {"sys": "eyes", "text": "Blinking, eyes pulled to one side"},
   {"sys": "cns", "text": "Twitch of the face or a finger; comes and goes"},
   {"sys": "ent", "text": "Bitten tongue"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "eeg", "when": "JDWNRH"},
   {"test": "ct-head", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Stares, blinks or does not answer, on and off, or not awake 30 minutes after a seizure: status epilepticus, also without jerking. On the side, oxygen, RBS, treat now (see Treatment), refer now",
   "words": [],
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
     "staring",
     "staring spells",
     "staring spell",
     "blank stare",
     "blank spells",
     "lip smacking",
     "eyelid twitching",
     "fluttering eyelids",
     "non convulsive status"
    ]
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
   ]
  },
  "finds": [
   ["gcs-low", 2],
   ["tongue-bite", 2],
   ["confused", 2],
   ["drowsy", 2]
  ],
  "often": "look for blinking, a twitch of the face or a finger, eyes pulled to one side; comes and goes"
 }
});
