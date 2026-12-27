OPD_DATA.add("ddx", {
 "dacryocystitis": {
  "name": "Dacryocystitis or nasolacrimal duct obstruction",
  "page": "dacryocystitis",
  "ask": [
   "Red, tender swelling between the eye and the nose?",
   "Watering of that eye for months before?",
   "Pus from the corner on pressing?",
   "Fever, or the whole lid swollen?"
  ],
  "exam": ["eyes", "nose-sinuses"],
  "tests": [],
  "treatment": [
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 to 7 days", "calc": null},
    "note": "With warm compresses. Stocked from DH.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "CEPHALEXIN",
    "formulation": "Cefalexin 250mg capsule",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 8 hours for 5 to 6 days", "calc": null},
    "note": "In place of cloxacillin. Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV slowly, 6-hourly", "calc": null},
    "note": "Fever, or spread to the lids. Then refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide", "neml2025"]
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
   }
  ],
  "noFirstLineVerdict": "Infected: warm compresses, an antibiotic, no probing. Watering without infection: refer, not urgently, for an operation on the duct.",
  "sources": ["guide", "neml2025", "murtagh-ch40"],
  "short": "Dacryocystitis or duct obstruction",
  "weights": {"eye": 0.4},
  "signs": [
   "dacryocystitis",
   "lacrimal abscess",
   "blocked tear duct",
   "tear duct blocked",
   "nasolacrimal duct obstruction",
   "nldo",
   "tear duct blockage",
   "blocked nasolacrimal duct"
  ],
  "look": [
   {"sys": "eyes", "text": "Press below the inner corner: pus from the punctum"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["sac", 3]
  ]
 }
});
