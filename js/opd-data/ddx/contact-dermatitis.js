OPD_DATA.add("ddx", {
 "contact-dermatitis": {
  "name": "Contact dermatitis",
  "page": "hand-foot-dermatitis",
  "ask": [
   "Does the shape fit something: watch, ring, belt buckle, shoe, glove, necklace?",
   "Work: cement, detergent, pesticide, plants, wood, resin, oil? Better on days off?",
   "Hair dye, new cream, soap, balm or traditional medicine on the skin?",
   "Lines of blisters after farm or forest? A plant."
  ],
  "exam": ["rash", "general"],
  "tests": [
   {"test": "patch-test", "supports": "Keeps coming back and the cause is not clear", "against": ""},
   {"test": "skin-scraping", "supports": "One hand or one foot only", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Body and hands: twice a day for up to 2 weeks", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Face and folds: twice a day for up to 2 weeks", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "After every wash and at night", "calc": null},
    "note": "",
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
    "dose": {"text": "10 mg once a day, at night if it makes them sleepy", "calc": null},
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
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "POTASSIUM PERMANGANATE",
    "formulation": "Potassium permanganate crystals (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Soaks in very pale pink water (1 in 10,000) for 10 to 15 minutes, up to 3 times a day",
     "calc": null
    },
    "note": "While it blisters or oozes. A few crystals in a basin: dark water burns. It stains.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {"text": "30 mg (one and a half 20 mg tablets) once each morning for 5 to 7 days, then stop", "calc": null},
    "note": "Only when it is wide, or the face and eyes are swollen. STG 2024 gives the same 30 mg as 10 mg three times a day. Not with an infection, chickenpox, possible TB or psoriasis. Check the sugar.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; give the lowest dose that works."},
     "breastfeeding": {"action": "warn", "text": "Prednisolone passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Find the cause and stop it: nothing else keeps it away. Wash it off, cotton gloves under rubber gloves, barrier and grease at work. If the work causes it, write that in the notes and ask who else at work has it.",
  "sources": ["stg2024", "guide", "murtagh-ch112"],
  "short": "Contact dermatitis",
  "weights": {"rash-itch": 2.2, "vaginal-discharge": 0.6},
  "signs": [
   "contact dermatitis",
   "contact allergy",
   "nickel allergy",
   "under the watch",
   "under the strap",
   "after hair dye"
  ],
  "look": [
   {"sys": "skin", "text": "The shape of what touched it: strap, ring, shoe, glove, streaks"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["shape", 3],
   ["vesicles-group", 1],
   ["weepy", 2]
  ]
 }
});
