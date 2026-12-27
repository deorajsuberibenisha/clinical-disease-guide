OPD_DATA.add("ddx", {
 "nutritional-glossitis": {
  "name": "Glossitis or angular cheilitis (iron, folate or B vitamin deficiency)",
  "page": "tongue-disorders",
  "ask": [
   "Smooth, red, sore tongue; cracks at the corners?",
   "Food at home, in the hostel or monastery? Alcohol?",
   "Peripheral neuropathy, unsteady? B12.",
   "Heavy periods, melaena, worms?",
   "Denture, drooling: Candida at the corners?"
  ],
  "exam": ["general", "mouth-ears", "sensory"],
  "tests": [
   {"test": "cbc", "supports": "MCV: low is iron, high is B12 or folate", "against": ""},
   {"test": "ferritin", "supports": "", "against": ""},
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "VITAMIN B COMPLEX",
    "formulation": "Vitamin B complex tablet: containing Vitamin B1 (Thiamine) 1.2 mg ; Vitamin B2 (Riboflavin) 1.4 mg ; Vitamin B3 (Nicotinamide) 16 mg; Vitamin B5 (Calcium D Pantothenate) 6 mg; Vitamin B6 (Pyridoxine HCL) 1.4 mg; Vitamin B12 (Cyanocobalamin) 2.5 mg; Folic acid 200 mcg; Biotin 50 mcg",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 tablet 3 times a day", "calc": null},
    "note": "For a poor diet or alcohol. Look for the cause.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "stg2024"]
   },
   {
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet twice daily for 3 months", "calc": null},
    "note": "When the Hb or the iron is low.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "On the corners of the mouth twice a day for 2 weeks", "calc": null},
    "note": "Red, wet corners, or a denture.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Miconazole: NEMF pregnancy category C; little is absorbed."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "stg2024", "neml2025", "murtagh-ch60"],
  "short": "Glossitis or angular cheilitis",
  "weights": {"mouth": 0.7},
  "signs": ["glossitis", "angular stomatitis", "smooth red tongue"],
  "look": [
   {"sys": "ent", "text": "Smooth red tongue, cracks at the corners"},
   {"sys": "general", "text": "Pallor, spoon nails"}
  ],
  "first": [
   {"test": "cbc", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["smooth-tongue", 3],
   ["corners", 3],
   ["pallor", 2]
  ]
 }
});
