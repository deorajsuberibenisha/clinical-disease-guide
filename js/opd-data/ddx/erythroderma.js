OPD_DATA.add("ddx", {
 "erythroderma": {
  "name": "Red skin all over (erythroderma)",
  "page": "erythroderma",
  "ask": [
   "Nine tenths of the skin red and scaling?",
   "Psoriasis or eczema before? Steroid tablets just stopped?",
   "A new medicine in the last 8 weeks?",
   "Shivering, swollen legs, weak, little urine?"
  ],
  "exam": ["general", "rash", "nodes", "hydration", "heart"],
  "tests": [
   {"test": "cbc", "supports": "Infection, eosinophils, odd white cells", "against": ""},
   {"test": "rft", "supports": "Water and salt loss", "against": ""},
   {"test": "lft", "supports": "Medicine, albumin", "against": ""},
   {"test": "skin-biopsy", "supports": "The cause", "against": ""},
   {"test": "blood-culture", "supports": "With a fever", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Thick, all over, every 4 to 6 hours", "calc": null},
    "note": "",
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
    "dose": {"text": "Twice a day on the worst parts", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg at night", "calc": null},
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
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "1 L over 4 to 6 hours, then by the urine and legs", "calc": null},
    "note": "Slower in heart failure.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid tablets until the cause is known", "calc": null},
    "note": "If it is psoriasis, pus spots can follow.",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Admit. Warm room, blankets, fluids, food, grease, stop every new medicine, watch the pulse, BP and urine. Then dermatology.",
  "sources": ["guide", "murtagh-ch113"],
  "short": "Red skin all over",
  "weights": {"rash-itch": 0.3, "fever": 0.2},
  "signs": [
   "erythroderma",
   "erythrodermic",
   "exfoliative dermatitis",
   "whole body red",
   "whole body is red",
   "red all over",
   "skin red all over",
   "red and scaling all over",
   "red and scaly all over",
   "entire body red",
   "red from head to toe"
  ],
  "look": [
   {"sys": "general", "text": "Temperature (can be low), pulse, BP, swollen legs"},
   {"sys": "skin", "text": "How much is red? Scales, pus spots"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "rft", "when": null},
   {"test": "lft", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Nearly all the skin red and scaling: admit today. Keep them warm, watch the BP and urine, stop every new medicine",
   "words": [
    "erythroderma",
    "erythrodermic",
    "exfoliative dermatitis",
    "whole body red",
    "whole body is red",
    "red all over",
    "skin red all over",
    "red and scaling all over",
    "red and scaly all over",
    "entire body red",
    "red from head to toe"
   ],
   "only": {
    "complaints": ["rash-itch"]
   },
   "unless": ["hives", "urticaria", "wheals", "welts", "sunburn"]
  },
  "finds": [
   ["all-red", 3],
   ["low-temp", 2],
   ["oedema", 1],
   ["weak-fast", 1]
  ]
 }
});
