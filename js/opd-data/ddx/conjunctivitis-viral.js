OPD_DATA.add("ddx", {
 "conjunctivitis-viral": {
  "name": "Viral conjunctivitis",
  "page": "redeye-adult",
  "ask": [
   "Watery, gritty, one eye and then the other?",
   "A viral URTI, sore throat or fever? Others with red eyes?",
   "Pain, photophobia or less vision? The cornea may be involved: refer.",
   "Contact lenses?"
  ],
  "exam": ["eyes", "nodes", "mouth-ears"],
  "tests": [],
  "treatment": [
   {
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 0.4% eye drop (5mL)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 drop every 2 to 3 hours while awake for 2 days, then 4 times a day, 7 days in all", "calc": null},
    "note": "Only once there is pus. The STG gives it to every case, to prevent a second infection; it does nothing to the virus.",
    "link": "#/drug/chloramphenicol_eye",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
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
  "noFirstLineVerdict": "No medicine cures it: cold compresses, wipe with clean water, 1 to 2 weeks. Own towel and pillow, hands washed, no shared cloth; off school or the kitchen while it runs.",
  "sources": ["guide", "stg2024", "murtagh-ch40"],
  "short": "Viral conjunctivitis",
  "weights": {"eye": 2.9},
  "signs": ["viral conjunctivitis", "epidemic keratoconjunctivitis", "apollo", "madras eye"],
  "look": [
   {"sys": "eyes", "text": "Watery, red all over, cornea clear"},
   {"sys": "nodes", "text": "Small node in front of the ear"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["red-both", 3],
   ["back-neck", 1]
  ]
 }
});
