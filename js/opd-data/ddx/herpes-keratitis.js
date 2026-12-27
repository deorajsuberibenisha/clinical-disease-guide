OPD_DATA.add("ddx", {
 "herpes-keratitis": {
  "name": "Herpes simplex keratitis",
  "page": "keratitis",
  "ask": [
   "Herpes labialis, or the same eye red before?",
   "Fever, sun or stress before it?",
   "Watery, gritty, photophobia, one eye?",
   "Steroid drops used?"
  ],
  "exam": ["eyes", "skin"],
  "tests": [
   {"test": "fluorescein", "supports": "A branching green line", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 3% eye ointment (5g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "A 1 cm ribbon inside the lower lid 5 times a day, until at least 3 days after it has healed",
     "calc": null
    },
    "note": "With the eye team's advice. Stocked from DH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["smpc-aciclovir-eye", "neml2025"]
   },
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
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE ACETATE",
    "formulation": "Prednisolone acetate 1% eye drop (5mL)",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid drops without a slit lamp", "calc": null},
    "note": "They make herpes, fungus and bacteria worse, and raise the eye pressure.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer the same day.",
  "sources": ["guide", "neml2025", "murtagh-ch40"],
  "short": "HSV keratitis",
  "weights": {"eye": 0.8},
  "signs": ["dendritic ulcer", "dendrite", "herpes keratitis", "herpes simplex keratitis", "branching ulcer"],
  "look": [
   {"sys": "eyes", "text": "Branching stain; the cornea feels less"},
   {"sys": "skin", "text": "Herpes labialis"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["branching", 3],
   ["red-one", 2],
   ["acuity", 1]
  ]
 }
});
