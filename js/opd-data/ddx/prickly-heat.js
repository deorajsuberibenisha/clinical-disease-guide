OPD_DATA.add("ddx", {
 "prickly-heat": {
  "name": "Miliaria (prickly heat)",
  "page": "miliaria",
  "ask": [
   "Tiny prickling bumps in the folds, on the back or under tight clothes?",
   "Hot humid days in the south, heavy work, fever, or a thick quilt?",
   "Yellow heads or pus? Infected."
  ],
  "exam": ["rash", "general"],
  "tests": [],
  "treatment": [
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Twice a day for 3 to 5 days, only where it itches badly", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Lotion made up by the pharmacy, dabbed on 3 to 4 times a day", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day for a few days", "calc": null},
    "note": "",
    "link": "#/drug/cetirizine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Cetirizine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Cetirizine: half the dose (5 mg) when CrCl is under 30 (this guide's cetirizine card)."
     }
    ],
    "sources": ["guide"]
   },
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No thick ointment or oil", "calc": null},
    "note": "It blocks the sweat ducts more.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Cool and dry: fan, shade, cool baths, loose cotton, change wet clothes. It goes within days once the sweating stops.",
  "sources": ["guide", "murtagh-ch112"],
  "short": "Miliaria",
  "weights": {"rash-itch": 1.1},
  "signs": ["prickly heat", "miliaria", "heat rash", "sweat rash"],
  "look": [
   {"sys": "skin", "text": "Tiny clear or red bumps in the folds, neck and back"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["tiny-bumps", 3],
   ["covered", 2]
  ]
 }
});
