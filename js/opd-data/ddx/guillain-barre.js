OPD_DATA.add("ddx", {
 "guillain-barre": {
  "name": "Guillain-Barré syndrome",
  "page": "gbs-adult",
  "ask": [
   "Both legs first, then climbing, over hours to 4 weeks?",
   "Knee and ankle reflexes lost?",
   "Diarrhoea, a viral URTI or a fever in the last 6 weeks?",
   "Counts to 15 in one breath? Swallows, closes the eyes?"
  ],
  "exam": ["general", "motor", "sensory", "leg-nerves", "cranial", "gait", "chest"],
  "tests": [
   {"test": "rft", "supports": "Normal potassium", "against": "Low potassium: that is the cause"},
   {
    "test": "csf",
    "supports": "High protein, few cells (after the first week)",
    "against": "Many cells: infection, HIV"
   },
   {"test": "hiv-rapid", "supports": "", "against": ""},
   {"test": "nerve-conduction", "supports": "", "against": ""},
   {"test": "mri-spine", "supports": "", "against": "A level, or brisk reflexes: the cord"}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid", "calc": null},
    "note": "It does not help in this illness.",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer now to JDWNRH, with an escort, a bag and a mask, before the breathing fails: about 1 in 5 needs a ventilator. Immunoglobulin is not on NEML 2025; plasma exchange or immunoglobulin is for the hospital to decide when they cannot walk 10 m. Nil by mouth when swallowing is weak. Count in one breath, pulse and BP every 2 to 4 hours. Under 15 years: report as acute flaccid paralysis today.",
  "sources": ["guide", "murtagh-ch22"],
  "short": "Guillain-Barré syndrome",
  "weights": {"limb-weakness": 1.3},
  "signs": [
   "guillain barre",
   "gbs",
   "areflexia",
   "areflexic",
   "reflexes absent",
   "absent reflexes",
   "no reflexes",
   "ascending paralysis",
   "ascending weakness",
   "albuminocytologic dissociation"
  ],
  "look": [
   {"sys": "cns", "text": "Knee and ankle reflexes lost; face, eye closure, neck, swallowing"},
   {"sys": "resp", "text": "Counts to 15 in one breath?"},
   {"sys": "cvs", "text": "Pulse and BP that swing"}
  ],
  "first": [
   {"test": "rft", "when": null},
   {"test": "csf", "when": "at the hospital"}
  ],
  "avoid": "Steroids for Guillain-Barré syndrome",
  "act": {
   "text": "Both legs weak: RBS, potassium and ECG now; knee and ankle reflexes, sensation up to the trunk, bladder. Reflexes lost: Guillain-Barré syndrome. Count to 15 in one breath, watch the swallowing, pulse and BP; refer now with a bag and a mask, before the breathing fails",
   "words": [
    "guillain barre",
    "gbs",
    "areflexia",
    "areflexic",
    "reflexes absent",
    "absent reflexes",
    "no reflexes",
    "ascending paralysis",
    "ascending weakness",
    "albuminocytologic dissociation"
   ],
   "all": [
    [
     "acuteweak",
     "numb below waist",
     "weak",
     "weakness",
     "weaker",
     "paralysed",
     "paralyzed",
     "paralysis",
     "paraplegia",
     "paraparesis",
     "quadriplegia",
     "quadriparesis",
     "floppy",
     "limp",
     "not moving",
     "cannot move",
     "stopped moving",
     "does not move",
     "do not move",
     "no power",
     "heavy",
     "heaviness",
     "gives way",
     "numb",
     "numbness",
     "tingling",
     "pins and needles",
     "pins needles",
     "ascending",
     "going up",
     "stopped walking",
     "suddenly cannot walk",
     "suddenly stopped walking",
     "dead feeling",
     "loss of power",
     "no feeling"
    ]
   ],
   "sites": ["legs"],
   "only": {
    "complaints": ["limb-weakness"]
   },
   "unless": [
    "gradual",
    "gradually",
    "slowly",
    "for months",
    "since months",
    "for years",
    "since years",
    "for weeks",
    "since weeks",
    "long standing",
    "old stroke with weakness"
   ],
   "more": [
    {
     "text": "Under 15 with sudden limp weakness: acute flaccid paralysis. Report it today (NEWARS), collect 2 stools at least 24 hours apart, no IM injection. Count in one breath, swallowing, bladder; refer now",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "toAge": 14,
     "unless": [
      "gradual",
      "gradually",
      "slowly",
      "for months",
      "since months",
      "for years",
      "since years",
      "for weeks",
      "since weeks",
      "long standing",
      "old stroke with weakness"
     ],
     "sites": ["legs", "limb"],
     "all": [
      [
       "acuteweak",
       "numb below waist",
       "weak",
       "weakness",
       "weaker",
       "paralysed",
       "paralyzed",
       "paralysis",
       "paraplegia",
       "paraparesis",
       "quadriplegia",
       "quadriparesis",
       "floppy",
       "limp",
       "not moving",
       "cannot move",
       "stopped moving",
       "does not move",
       "do not move",
       "no power",
       "heavy",
       "heaviness",
       "gives way",
       "numb",
       "numbness",
       "tingling",
       "pins and needles",
       "pins needles",
       "ascending",
       "going up",
       "stopped walking",
       "suddenly cannot walk",
       "suddenly stopped walking",
       "dead feeling",
       "loss of power",
       "no feeling"
      ]
     ],
     "under": {"limb-weakness": 60}
    },
    {
     "text": "Both legs weak: RBS, potassium and ECG now; knee and ankle reflexes, sensation up to the trunk, bladder. Reflexes lost: Guillain-Barré syndrome. Count to 15 in one breath, watch the swallowing, pulse and BP; refer now with a bag and a mask, before the breathing fails",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "unless": [
      "gradual",
      "gradually",
      "slowly",
      "for months",
      "since months",
      "for years",
      "since years",
      "for weeks",
      "since weeks",
      "long standing",
      "old stroke with weakness"
     ],
     "sites": ["legs"],
     "all": [
      [
       "acuteweak",
       "numb below waist",
       "weak",
       "weakness",
       "weaker",
       "paralysed",
       "paralyzed",
       "paralysis",
       "paraplegia",
       "paraparesis",
       "quadriplegia",
       "quadriparesis",
       "floppy",
       "limp",
       "not moving",
       "cannot move",
       "stopped moving",
       "does not move",
       "do not move",
       "no power",
       "heavy",
       "heaviness",
       "gives way",
       "numb",
       "numbness",
       "tingling",
       "pins and needles",
       "pins needles",
       "ascending",
       "going up",
       "stopped walking",
       "suddenly cannot walk",
       "suddenly stopped walking",
       "dead feeling",
       "loss of power",
       "no feeling"
      ]
     ],
     "under": {"limb-weakness": 60}
    },
    {
     "text": "Both legs weak: RBS, potassium and ECG now; knee and ankle reflexes, sensation up to the trunk, bladder. Reflexes lost: Guillain-Barré syndrome. Count to 15 in one breath, watch the swallowing, pulse and BP; refer now with a bag and a mask, before the breathing fails",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "unless": [
      "gradual",
      "gradually",
      "slowly",
      "for months",
      "since months",
      "for years",
      "since years",
      "for weeks",
      "since weeks",
      "long standing",
      "old stroke with weakness"
     ],
     "sites": ["feet", "proximal"],
     "all": [
      ["acuteweak"]
     ],
     "under": {"limb-weakness": 60}
    },
    {
     "text": "Both legs weak: RBS, potassium and ECG now; knee and ankle reflexes, sensation up to the trunk, bladder. Reflexes lost: Guillain-Barré syndrome. Count to 15 in one breath, watch the swallowing, pulse and BP; refer now with a bag and a mask, before the breathing fails",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "unless": [
      "gradual",
      "gradually",
      "slowly",
      "for months",
      "since months",
      "for years",
      "since years",
      "for weeks",
      "since weeks",
      "long standing",
      "old stroke with weakness",
      "pain",
      "painful",
      "because of pain",
      "due to pain",
      "swollen",
      "swelling",
      "fall",
      "fell",
      "fallen",
      "injury",
      "accident",
      "sprain",
      "sprained",
      "twisted",
      "bite",
      "bitten",
      "wound",
      "ulcer",
      "fever",
      "breathless",
      "breathlessness",
      "limping",
      "limp",
      "gout"
     ],
     "sites": ["legs"],
     "all": [
      [
       "cannot walk",
       "can not walk",
       "can t walk",
       "cant walk",
       "unable to walk",
       "not able to walk",
       "could not walk",
       "suddenly cannot walk",
       "difficulty walking",
       "difficulty in walking",
       "trouble walking",
       "stopped walking",
       "cannot stand",
       "unable to stand",
       "not able to stand",
       "cannot stand up",
       "unable to stand up",
       "cannot stand or walk",
       "cannot walk or stand",
       "cannot stand on legs"
      ]
     ],
     "under": {"limb-weakness": 60}
    }
   ],
   "fromAge": 15,
   "under": {"limb-weakness": 60}
  },
  "avoidOnly": {
   "complaints": ["limb-weakness"]
  },
  "finds": [
   ["reflex-lost", 3],
   ["legs-weak", 3],
   ["face-lmn", 3],
   ["bulbar", 2],
   ["shallow", 2],
   ["weak-neck", 2],
   ["glove", 1],
   ["both-weak", 2],
   ["fast", 1],
   ["no-stand", 1],
   ["ankle-jerk", 1]
  ]
 }
});
