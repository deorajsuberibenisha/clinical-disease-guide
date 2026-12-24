OPD_DATA.add("ddx", {
 "pityriasis-versicolor": {
  "name": "Pityriasis versicolor",
  "page": "fungal-skin",
  "ask": [
   "Pale or brown patches with a fine scale, on the chest, back, neck, upper arms?",
   "Came or grew in the hot, sweaty season?",
   "Feels cotton wool in the patch? If not: leprosy."
  ],
  "exam": ["rash", "skin-nerves"],
  "tests": [
   {"test": "skin-scraping", "supports": "Not sure", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Twice a day for 6 to 8 weeks", "calc": null},
    "note": "For a few patches. Shampoo with ketoconazole or selenium is bought: on the skin 5 to 10 minutes, then wash off. The colour takes months to come back.",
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
    "formulary": "FLUCONAZOLE",
    "formulation": "Fluconazole 100mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "150 mg (one and a half tablets) once a day for 7 days", "calc": null},
    "note": "When it is wide. Not with medicines that disturb the heart rhythm (NEMF).",
    "link": "#/drug/fluconazole",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Fluconazole: NEMF pregnancy category C; use a cream instead."},
     "breastfeeding": {"action": "warn", "text": "Fluconazole: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 50 or under, half the dose when it is given more than once."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "GRISEOFULVIN",
    "formulation": "Griseofulvin 250mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No griseofulvin", "calc": null},
    "note": "It does not work on this yeast.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Harmless and not catching. The colour takes months to come back after the yeast is gone. It often returns in the next hot season.",
  "sources": ["stg2024", "neml2025", "guide"],
  "short": "Pityriasis versicolor",
  "weights": {"rash-itch": 1.1},
  "signs": ["pityriasis versicolor", "tinea versicolor", "versicolor"],
  "look": [
   {"sys": "skin", "text": "Stretch the patch: fine scale; it feels normally"}
  ],
  "first": [],
  "avoid": null,
  "against": ["numb", "no feeling", "loss of sensation"],
  "finds": [
   ["fine-scale", 3],
   ["patch-feels", 2]
  ]
 }
});
