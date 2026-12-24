OPD_DATA.add("ddx", {
 "vestibular-neuritis": {
  "name": "Vestibular neuritis or labyrinthitis (inflamed balance nerve)",
  "page": "vestibular-neuritis",
  "ask": [
   "Came over hours, and spins all the time for a day or more, worse on any movement?",
   "Vomiting; a cold or a fever before it?",
   "Hearing as before? Lost with it: labyrinthitis, ENT within 24 hours.",
   "Can they stand and walk, even if swaying? If not, think of a stroke.",
   "Over 60, high BP, diabetes, smoking, or a new headache? Think of a stroke."
  ],
  "exam": ["general", "balance", "ears", "cns", "standing-bp"],
  "tests": [
   {"test": "rbs", "supports": "", "against": "Low or high: another cause"},
   {"test": "ecg", "supports": "", "against": "An uneven pulse: a clot to the brain"},
   {"test": "audiogram", "supports": "Hearing lost: labyrinthitis", "against": ""},
   {
    "test": "ct-head",
    "supports": "",
    "against": "Often normal in a stroke at the back of the brain: trust the eyes and the walking"
   }
  ],
  "treatment": [
   {
    "formulary": "PROMETHAZINE",
    "formulation": "Promethazine hydrochloride 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "20 mg (2 tablets) up to 3 times a day, for 3 days at most", "calc": null},
    "note": "Causes drowsiness: no driving, no alcohol; falls in older people. Care with asthma, epilepsy, glaucoma or prostate trouble (NEMF). Longer use slows recovery and causes falls.",
    "link": "#/drug/promethazine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Promethazine: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PROMETHAZINE",
    "formulation": "Promethazine hydrochloride 25mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "25 mg (1 mL) deep IM once, if they cannot keep tablets down", "calc": null},
    "note": "Then saline if they are dry.",
    "link": "#/drug/promethazine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Promethazine: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg up to 3 times a day, for the vomiting", "calc": null},
    "note": "Not together with promethazine. Up to 5 days; under 20 years, spasms of the face and neck are more common (NEMF).",
    "link": "#/drug/metoclopramide",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Metoclopramide: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe kidney impairment avoid metoclopramide or use small doses (more abnormal movements)."
     }
    ],
    "sources": ["neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Only with sudden deafness: 1 mg/kg (60 mg at most) once a day for 7 to 14 days, started today, while ENT is reached",
     "calc": {"mgPerKg": 1, "maxMg": 60, "per": "day", "roundTo": 5}
    },
    "note": "Not with a discharging ear, a fever or possible TB. Check the sugar.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; ask ENT first."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "murtagh-ch35"],
  "short": "Vestibular neuritis",
  "weights": {"dizziness": 1.5},
  "signs": [],
  "look": [
   {"sys": "cns", "text": "Eyes jerk always to the same side; can stand; head turned fast: the eyes lag"},
   {"sys": "ent", "text": "Whisper heard on both sides; no blisters on the ear"}
  ],
  "first": [],
  "avoid": null,
  "against": [
   "weakness of one side",
   "weakness on one side",
   "one sided weakness",
   "one side weak",
   "hemiplegia",
   "hemiparesis",
   "right sided weakness",
   "right side weakness",
   "right side weak",
   "right arm weak",
   "right arm weakness",
   "right leg weak",
   "right leg weakness",
   "right hand weak",
   "right hand weakness",
   "left sided weakness",
   "left side weakness",
   "left side weak",
   "left arm weak",
   "left arm weakness",
   "left leg weak",
   "left leg weakness",
   "left hand weak",
   "left hand weakness",
   "weakness of right side",
   "weakness of right arm",
   "weakness of right leg",
   "weakness of right hand",
   "weakness of left side",
   "weakness of left arm",
   "weakness of left leg",
   "weakness of left hand",
   "weakness of the right side",
   "weakness of the right arm",
   "weakness of the right leg",
   "weakness of the right hand",
   "weakness of the left side",
   "weakness of the left arm",
   "weakness of the left leg",
   "weakness of the left hand",
   "weakness in right side",
   "weakness in right arm",
   "weakness in right leg",
   "weakness in right hand",
   "weakness in left side",
   "weakness in left arm",
   "weakness in left leg",
   "weakness in left hand",
   "weakness in the right side",
   "weakness in the right arm",
   "weakness in the right leg",
   "weakness in the right hand",
   "weakness in the left side",
   "weakness in the left arm",
   "weakness in the left leg",
   "weakness in the left hand",
   "facial deviation",
   "deviation of mouth",
   "deviation of the mouth",
   "deviation of face",
   "mouth deviation",
   "mouth deviated",
   "facial droop",
   "facial drooping",
   "face drooping",
   "face drooped",
   "drooping face",
   "slurred speech",
   "slurring of speech",
   "speech slurred",
   "slurred",
   "cannot speak",
   "unable to speak",
   "aphasia",
   "dysarthria",
   "double vision",
   "diplopia",
   "vertical nystagmus",
   "direction changing nystagmus",
   "nystagmus changes direction",
   "skew deviation",
   "numbness of one side",
   "numb on one side",
   "one sided numbness",
   "crossed numbness",
   "past pointing",
   "cannot stand without help",
   "cannot stand without support",
   "unable to stand",
   "not able to stand",
   "cannot sit without support",
   "cannot sit up",
   "seconds",
   "few seconds",
   "comes in attacks",
   "attacks",
   "episodes"
  ],
  "act": {
   "text": "Sudden loss of hearing in an ear: ENT within 24 hours; a stroke can do this too",
   "words": [
    "sudden hearing loss",
    "sudden loss of hearing",
    "sudden deafness",
    "suddenly deaf",
    "hearing lost suddenly",
    "suddenly lost hearing"
   ]
  },
  "finds": [
   ["nyst-one", 3],
   ["head-thrust", 3],
   ["ear-normal", 1],
   ["ear-blisters", 2]
  ]
 }
});
