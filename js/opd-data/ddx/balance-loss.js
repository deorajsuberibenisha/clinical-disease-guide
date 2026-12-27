OPD_DATA.add("ddx", {
 "balance-loss": {
  "name": "Chronic imbalance (parkinsonism, cerebellar ataxia, peripheral neuropathy)",
  "page": "parkinsons-adult",
  "ask": [
   "Over months or years? Falls?",
   "Slow, stiff, small steps, a tremor at rest, small handwriting: Parkinson.",
   "Ataxic gait, clumsy hands, dysarthria: the cerebellum. Ara, phenytoin, thyroid, or in the family?",
   "Worse in the dark, peripheral neuropathy: diabetes, B12, ara, leprosy, syphilis.",
   "Forgetful, and wet by urine as well? Refer for a CT.",
   "Metoclopramide, haloperidol or cinnarizine for long? They cause it too."
  ],
  "exam": ["general", "cns", "balance", "leg-nerves", "standing-bp", "fundi"],
  "tests": [
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "cbc", "supports": "Large cells: B12, ara", "against": ""},
   {"test": "tsh", "supports": "Hypothyroidism", "against": ""},
   {"test": "syphilis", "supports": "Late syphilis", "against": ""},
   {"test": "ct-head", "supports": "Subdural bleed, hydrocephalus, old strokes", "against": ""},
   {"test": "mri-brain", "supports": "Cerebellum, MS", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 75mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "75 mg 2 to 3 times a day, for anyone who drinks or eats poorly", "calc": null},
    "note": "",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 10mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No metoclopramide, haloperidol or cinnarizine", "calc": null},
    "note": "They make Parkinson disease worse, and can cause the same picture.",
    "link": "#/drug/metoclopramide",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer for the diagnosis; within days if it is getting worse in weeks. Until then: review every medicine, a stick, light at night, no loose mats, a rail in the toilet, and exercises for balance.",
  "sources": ["guide", "neml2025", "murtagh-ch35", "murtagh-ch43"],
  "short": "Parkinsonism, ataxia or neuropathy",
  "weights": {"dizziness": 0.7},
  "signs": [
   "shuffling gait",
   "parkinson",
   "parkinsons",
   "parkinsonism",
   "tremor at rest",
   "resting tremor",
   "rest tremor",
   "broad based gait",
   "wide based gait"
  ],
  "look": [
   {
    "sys": "cns",
    "text": "Small steps, tremor at rest, stiff; wide steps; feeling in the feet; stands with eyes shut"
   }
  ],
  "first": [
   {"test": "tsh", "when": "thyroid"},
   {"test": "syphilis", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["shuffling", 3],
   ["cogwheel", 3],
   ["unsteady", 2],
   ["romberg", 2],
   ["glove", 2]
  ]
 }
});
