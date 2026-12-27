OPD_DATA.add("ddx", {
 "oral-lichen-planus": {
  "name": "Oral lichen planus",
  "page": "lichen-planus",
  "ask": [
   "White lace on both cheeks?",
   "Raw and sore, or painless?",
   "Itchy purple bumps on the wrists?",
   "A new medicine: NSAID, BP tablet?",
   "Hepatitis C risk?"
  ],
  "exam": ["mouth-ears", "skin"],
  "tests": [],
  "treatment": [
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% oral paste (5g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "A thin film on the dry ulcer 3 times a day after food and at bedtime, for up to 2 weeks",
     "calc": null
    },
    "note": "Only when sore, and once a dentist or doctor is sure what it is. Stocked from the district hospital up.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Triamcinolone: NEMF pregnancy category C; a little, for a few days."},
     "breastfeeding": {"action": "warn", "text": "Triamcinolone: the NEMF advises care in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["murtagh-ch60", "guide", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Dentist, for a biopsy when raw or one-sided. Look again every 6 to 12 months: a few turn into cancer.",
  "sources": ["guide", "murtagh-ch60"],
  "short": "Oral lichen planus",
  "weights": {"mouth": 0.5},
  "signs": ["oral lichen planus", "lacy white lines", "wickham striae"],
  "look": [
   {"sys": "ent", "text": "White lace on both cheeks"},
   {"sys": "skin", "text": "Flat purple bumps on the wrists"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["lace", 3],
   ["patch-stays", 1]
  ]
 }
});
