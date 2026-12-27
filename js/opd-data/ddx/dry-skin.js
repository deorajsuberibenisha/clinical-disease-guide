OPD_DATA.add("ddx", {
 "dry-skin": {
  "name": "Xerosis (dry skin)",
  "page": "asteatotic-eczema",
  "ask": [
   "Shins, arms and flanks, worse in winter, by the bukhari, or after a hot bath?",
   "Hot stone baths, much soap?",
   "Older? Diuretics?",
   "Fine cracks like dry mud?"
  ],
  "exam": ["rash", "general"],
  "tests": [],
  "treatment": [
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2 to 3 times a day, and at once after the bath", "calc": null},
    "note": "Short lukewarm baths, soap only in the folds.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Twice a day for 1 to 2 weeks, on red cracked parts", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg at night for a week or two", "calc": null},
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
   }
  ],
  "noFirstLineVerdict": "Short lukewarm baths, soap only in the folds, pat dry, grease within 3 minutes. A pot of water on the bukhari. If grease for 2 weeks does not stop the itch, look for scabies and for a cause inside.",
  "sources": ["guide", "murtagh-ch111"],
  "short": "Xerosis (dry skin)",
  "weights": {"rash-itch": 1.3},
  "signs": ["xerosis", "asteatotic", "dry cracked skin", "like dry mud", "winter itch"],
  "look": [
   {"sys": "skin", "text": "Shins and flanks: fine cracks like dry mud"}
  ],
  "first": [],
  "avoid": null,
  "against": ["burrows", "blisters", "pus"],
  "finds": [
   ["thick-dry", 2]
  ]
 }
});
