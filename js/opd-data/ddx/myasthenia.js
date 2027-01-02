OPD_DATA.add("ddx", {
 "myasthenia": {
  "name": "Myasthenia gravis",
  "page": "myasthenia-adult",
  "ask": [
   "Worse with use and in the evening, better after rest?",
   "Eyelids droop, diplopia, jaw tires on chewing?",
   "Dysphagia or dyspnoea? Myasthenic crisis.",
   "New antibiotic, magnesium, beta-blocker, chloroquine?"
  ],
  "exam": ["general", "cranial", "motor", "leg-nerves", "chest", "neck-stiff"],
  "tests": [
   {"test": "ct-chest", "supports": "Thymoma", "against": ""},
   {"test": "tsh", "supports": "", "against": ""},
   {"test": "nerve-conduction", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "avoid",
    "dose": {
     "text": "No gentamicin, ciprofloxacin, azithromycin, IV magnesium, propranolol, chloroquine or quinine",
     "calc": null
    },
    "note": "Each can stop the breathing in this illness.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Sustained upgaze for a minute: ptosis worsens. Ice in a glove on the closed lid for 2 minutes: ptosis improves by 2 mm. Refer to the physician at JDWNRH; pyridostigmine is not on NEML 2025. Dysphagia, dyspnoea, or a count under 15 in one breath: refer now, with a bag and a mask.",
  "sources": ["guide", "murtagh-ch22", "ice-test2010"],
  "short": "Myasthenia gravis",
  "weights": {"limb-weakness": 0.6},
  "signs": ["myasthenia", "myasthenia gravis", "fatigable ptosis", "fatigable weakness", "ice test positive"],
  "look": [
   {"sys": "eyes", "text": "Look up for a minute: the lids sink; eye movements"},
   {"sys": "cns", "text": "Arms out for a minute: they sink; reflexes normal"},
   {"sys": "resp", "text": "Counts to 15 in one breath?"}
  ],
  "first": [
   {"test": "tsh", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Myasthenia gravis with dysphagia or dyspnoea, a fever or a new medicine: crisis. Counts to 15 in one breath? Bag and mask ready, nil by mouth, refer now to a hospital with an ICU",
   "words": [],
   "all": [
    ["myasthenia", "myasthenia gravis"],
    [
     "difficulty swallowing",
     "difficulty in swallowing",
     "trouble swallowing",
     "cannot swallow",
     "unable to swallow",
     "not able to swallow",
     "dysphagia",
     "choking on food",
     "chokes on food",
     "chokes on water",
     "choking on water",
     "nasal regurgitation",
     "food comes out of nose",
     "water comes out of nose",
     "nasal voice",
     "nasal speech",
     "change in voice",
     "voice change",
     "voice weak",
     "weak voice",
     "hoarse voice",
     "hoarseness",
     "difficulty chewing",
     "jaw gets tired",
     "jaw tired",
     "breathless",
     "breathlessness",
     "difficulty breathing",
     "difficulty in breathing",
     "shortness of breath",
     "shallow breathing",
     "breathing weak",
     "weak breathing",
     "sob",
     "cannot breathe",
     "trouble breathing",
     "weak neck",
     "neck weak",
     "neck weakness",
     "weakness of neck",
     "cannot hold head up",
     "cannot lift head",
     "unable to lift head",
     "cannot hold up head",
     "head drops",
     "head dropping",
     "drooping of head",
     "head hanging",
     "neck drop",
     "fever",
     "cough",
     "antibiotic",
     "weak"
    ]
   ],
   "only": {
    "complaints": ["limb-weakness"]
   },
   "sameAs": "krait-bite"
  },
  "finds": [
   ["lids-sink", 3],
   ["sinks", 3],
   ["ptosis", 3],
   ["eyes-limited", 3],
   ["bulbar", 2],
   ["weak-neck", 2],
   ["proximal", 2],
   ["double", 2],
   ["shallow", 1]
  ]
 }
});
