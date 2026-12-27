OPD_DATA.add("ddx", {
 "corneal-foreign-body": {
  "name": "Corneal or conjunctival foreign body",
  "page": "eye-injury",
  "ask": [
   "What, when, and how fast did it hit? Hammer and grinder: think inside the eye.",
   "Rust or welding slag?",
   "Goggles worn?",
   "Vision in that eye?"
  ],
  "exam": ["eyes"],
  "tests": [
   {"test": "fluorescein", "supports": "Lines on the upper cornea: something under the upper lid", "against": ""},
   {"test": "xray-orbit", "supports": "Metal at speed", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "LIGNOCAINE",
    "formulation": "Lignocaine 4% preservative free solution (5mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Into the eye once, before you look, wash or remove", "calc": null},
    "note": "It also lets them open the eye for the examination. Stocked from DH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 1% eye ointment (250mg) soft gelatin capsule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Inside the lower lid twice a day for 5 days", "calc": null},
    "note": "After it is out.",
    "link": "#/drug/chloramphenicol_eye",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 0.3% eye drop (5mL)",
    "classes": ["fluoroquinolone"],
    "role": "alternative",
    "dose": {"text": "1 drop 4 times a day for 5 days", "calc": null},
    "note": "In place of the ointment.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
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
    "formulary": "LIGNOCAINE",
    "formulation": "Lignocaine 4% preservative free solution (5mL) vial",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No anaesthetic drops to take home", "calc": null},
    "note": "They stop the cornea healing and hide an ulcer.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Wash it out, or wipe it off with a wet cotton tip, and turn the upper lid. Not out in one gentle try, on the pupil, or a rust ring: refer. See again the next day.",
  "sources": ["stg2024", "guide", "murtagh-ch40"],
  "short": "Corneal foreign body",
  "weights": {"eye": 1.4},
  "signs": ["corneal foreign body", "corneal fb", "conjunctival foreign body", "rust ring"],
  "look": [
   {"sys": "eyes", "text": "Cornea with a torch from the side; under the upper lid"}
  ],
  "first": [
   {
    "test": "xray-orbit",
    "when": "metal at speed",
    "needs": [
     "while hammering",
     "hammering",
     "hammer",
     "chisel",
     "chiselling",
     "metal on metal",
     "high speed",
     "blast",
     "explosion",
     "pellet",
     "bullet",
     "arrow",
     "dart",
     "stab",
     "stabbed",
     "knife",
     "scissors",
     "needle prick",
     "with needle",
     "wire",
     "sharp stick",
     "piece of glass",
     "glass piece",
     "broken glass",
     "sharp object",
     "iofb",
     "drilling"
    ]
   }
  ],
  "avoid": null,
  "finds": [
   ["speck", 3],
   ["red-one", 2],
   ["scratch-stain", 1]
  ]
 }
});
