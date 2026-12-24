OPD_DATA.add("ddx", {
 "seborrhoeic-dermatitis": {
  "name": "Seborrhoeic dermatitis and dandruff",
  "page": "seb-napkin-dermatitis",
  "ask": [
   "Greasy yellow scales at the eyebrows, beside the nose, behind the ears, scalp, mid-chest?",
   "Dandruff for years, worse in winter or under stress?",
   "Sudden, wide or severe? Test for HIV."
  ],
  "exam": ["rash", "scalp-nails", "nodes"],
  "tests": [
   {"test": "hiv-rapid", "supports": "Severe, wide, or new", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Face and folds: twice a day for 2 to 4 weeks", "calc": null},
    "note": "Together with the hydrocortisone. It comes back: treat the flares. Scalp: ketoconazole or selenium shampoo (bought) twice a week for 2 to 4 weeks, left on for 5 minutes.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Miconazole: NEMF pregnancy category C; on the skin, for a small area only."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Face and folds: twice a day for 1 to 2 weeks", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Chest and back: twice a day for 1 to 2 weeks, with miconazole", "calc": null},
    "note": "Not on the face.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "It comes and goes for life: treat the flares. A medicated shampoo from the shop for the scalp. Test for HIV when it is severe.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch112"],
  "short": "Seborrhoeic dermatitis",
  "weights": {"rash-itch": 1.2},
  "signs": ["seborrhoeic", "seborrheic", "dandruff", "greasy scales", "greasy scale"],
  "look": [
   {"sys": "skin", "text": "Eyebrows, beside the nose, behind the ears, mid-chest: greasy scale"}
  ],
  "first": [
   {
    "test": "hiv-rapid",
    "when": "severe, wide or new",
    "needs": ["severe", "wide", "widespread", "sudden", "weight loss"]
   }
  ],
  "avoid": null,
  "finds": [
   ["greasy", 3],
   ["seb", 3]
  ]
 }
});
