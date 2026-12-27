OPD_DATA.add("ddx", {
 "conjunctivitis-allergic": {
  "name": "Allergic conjunctivitis",
  "page": "allergic-conjunctivitis",
  "ask": [
   "Itching first of all, both eyes, watery?",
   "Each spring, in dust, near animals or smoke?",
   "Sneezing, asthma, eczema?",
   "Steroid drops from a shop, for how long?",
   "Pain, photophobia, ropy mucus? Refer."
  ],
  "exam": ["eyes", "nose-sinuses", "chest"],
  "tests": [
   {"test": "iop", "supports": "Steroid drops for weeks", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "10 mg once a day", "calc": null},
    "note": "With cold compresses. Every PHC has it.",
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
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "SODIUM CROMOGLYCATE",
    "formulation": "Sodium cromoglycate 2% eye drop (5mL)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 to 2 drops 4 to 6 times a day, through the whole season", "calc": null},
    "note": "It prevents: it needs days to work. Stocked where there is an ophthalmologist.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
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
  "noFirstLineVerdict": "Cold compresses, no rubbing, away from what sets it off.",
  "sources": ["guide", "neml2025", "murtagh-ch40"],
  "short": "Allergic conjunctivitis",
  "weights": {"eye": 1.9},
  "signs": ["allergic conjunctivitis", "vernal conjunctivitis", "vernal keratoconjunctivitis", "vkc", "cobblestone"],
  "look": [
   {"sys": "eyes", "text": "Upper lid turned: papillae; white strings of mucus"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["papillae", 3],
   ["red-both", 2],
   ["turbinates", 1]
  ]
 }
});
