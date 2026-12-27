OPD_DATA.add("ddx", {
 "medicine-dizziness": {
  "name": "Drug-induced dizziness",
  "page": "vertigo-adult",
  "ask": [
   "Which tablets, tonics, injections and traditional medicines? See the packets.",
   "Started, doubled, or taken together in the last weeks?",
   "Worse 1 to 3 hours after the dose?",
   "TB injections, gentamicin or amikacin: unsteady for good if they go on. Stop today, phone the TB programme.",
   "Phenytoin or carbamazepine: jerking eyes and a drunken walk mean too much."
  ],
  "exam": ["general", "standing-bp", "balance", "ears", "cns"],
  "tests": [
   {"test": "rbs", "supports": "Diabetes tablets", "against": ""},
   {
    "test": "rft",
    "supports": "Kidneys failing: the medicine builds up; low sodium from diuretics",
    "against": ""
   },
   {"test": "ecg", "supports": "A slow or irregular pulse", "against": ""},
   {"test": "audiogram", "supports": "During TB injections", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No sedative or dizziness tablet on top", "calc": null},
    "note": "One more medicine makes the falls worse.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "avoid",
    "dose": {"text": "No gentamicin, amikacin or streptomycin while dizzy", "calc": null},
    "note": "They destroy the balance organ, for good.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Stop or lower the most likely one, one at a time, and see them again in 1 to 2 weeks. Lower slowly, and ask first: antiepileptics, steroids, heart tablets, and sleeping tablets taken for long. Common causes: BP, water and prostate tablets; sleeping, allergy, pain and mood tablets; antiepileptics; heart tablets under the tongue; TB injections.",
  "sources": ["guide", "neml2025", "murtagh-ch35"],
  "short": "Drug-induced dizziness",
  "weights": {"dizziness": 1.5},
  "signs": [
   "streptomycin",
   "amikacin",
   "kanamycin",
   "gentamicin",
   "tb injection",
   "tb injections",
   "phenytoin toxicity",
   "overdose of tablets"
  ],
  "look": [
   {"sys": "cns", "text": "Eyes that jerk, drowsy"},
   {"sys": "cvs", "text": "BP standing, pulse"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Dizzy on an injection that harms the ear (TB, or for sepsis): no more doses until a specialist has been asked; audiometry",
   "words": ["streptomycin", "amikacin", "kanamycin", "gentamicin", "tb injection", "tb injections"]
  },
  "finds": [
   ["bp-drop", 2],
   ["nyst-central", 1],
   ["slow", 1],
   ["drowsy", 1]
  ]
 }
});
