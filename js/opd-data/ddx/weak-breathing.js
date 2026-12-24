OPD_DATA.add("ddx", {
 "weak-breathing": {
  "name": "Weak breathing muscles (Guillain-Barré, myasthenia)",
  "page": "gbs-adult",
  "ask": [
   "Weak legs, then arms, over days, with tingling feet? Loose stools or a cold in the weeks before?",
   "Drooping eyelids, double vision, a nasal voice, worse by the evening?",
   "Chokes on water, a weak cough, cannot lift the head off the pillow?",
   "How far can they count in one breath? Under 15: in danger. The SpO₂ stays normal until late.",
   "A night on the floor, a snake, a pesticide? See those cards."
  ],
  "exam": ["cns", "general", "chest", "eyes"],
  "tests": [
   {"test": "rft", "supports": "Low or high potassium also makes the muscles weak", "against": ""},
   {"test": "csf", "supports": "Protein high with few cells", "against": "Normal in the first week"},
   {"test": "ecg", "supports": "An uneven or very slow pulse", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MAGNESIUM SULPHATE",
    "formulation": "Magnesium sulphate 50% injection (2mL) ampoule",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No magnesium", "calc": null},
    "note": "It can stop the breathing in myasthenia.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "avoid",
    "dose": {"text": "No gentamicin, ciprofloxacin or azithromycin", "calc": null},
    "note": "They make myasthenia worse.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No diazepam or other sedative", "calc": null},
    "note": "The breathing is failing already.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer now to a hospital with a breathing machine, with a nurse, a bag and a mask. Nothing by mouth if they choke. Have them count in one breath every hour on the way; do not wait for the SpO₂ to fall.",
  "sources": ["guide", "murtagh-ch38"],
  "short": "Weak breathing muscles",
  "weights": {"breathlessness": 0.2, "snake-bite": 0.1, "animal-bite": 0.1},
  "signs": [
   "ascending weakness",
   "weakness going up",
   "weakness of legs going up",
   "leg weakness going up",
   "absent reflexes",
   "no reflexes",
   "reflexes absent",
   "areflexia",
   "guillain barre",
   "myasthenia gravis"
  ],
  "look": [
   {"sys": "cns", "text": "Power, reflexes, eyelids; count in one breath"},
   {"sys": "resp", "text": "Shallow breathing, weak cough"}
  ],
  "first": [
   {"test": "rft", "when": "potassium"}
  ],
  "avoid": null,
  "act": {
   "text": "The breathing muscles may be failing, even with a normal SpO₂: count in one breath, nothing by mouth if they choke, refer now with a nurse, a bag and a mask",
   "words": ["guillain barre", "myasthenic crisis"],
   "all": [
    [
     "legs weak",
     "weak legs",
     "weakness of legs",
     "leg weakness",
     "weakness in legs",
     "limb weakness",
     "arms weak",
     "weakness of arms",
     "weakness going up",
     "ascending weakness",
     "cannot stand",
     "drooping eyelids",
     "ptosis",
     "double vision"
    ],
    [
     "no reflexes",
     "absent reflexes",
     "reflexes absent",
     "areflexia",
     "weakness going up",
     "ascending weakness",
     "weak cough",
     "choking on water",
     "chokes on water",
     "cannot lift the head",
     "cannot lift the arms",
     "nasal voice",
     "trouble swallowing",
     "difficulty swallowing",
     "tingling feet"
    ]
   ],
   "only": {
    "complaints": ["breathlessness"]
   }
  },
  "finds": [
   ["shallow", 3],
   ["ptosis", 2],
   ["climbing", 3],
   ["reflex-lost", 2],
   ["proximal", 1]
  ]
 }
});
