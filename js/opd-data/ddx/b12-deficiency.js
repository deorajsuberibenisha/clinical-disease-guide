OPD_DATA.add("ddx", {
 "b12-deficiency": {
  "name": "Vitamin B12 deficiency",
  "page": "vitamin-b12-deficiency",
  "ask": [
   "Numbness of both feet, unsteady in the dark, sore smooth tongue, forgetful?",
   "No meat, eggs or milk for years? Stomach operation?",
   "Metformin or omeprazole for years?",
   "Pale, high MCV? The nerves can be hurt with a normal Hb."
  ],
  "exam": ["general", "sensory", "leg-nerves", "gait", "mouth-ears", "cns"],
  "tests": [
   {"test": "cbc", "supports": "MCV over 100", "against": "Normal does not exclude it"},
   {"test": "blood-film", "supports": "Neutrophils with many lobes", "against": ""},
   {"test": "vitamin-b12", "supports": "Low", "against": ""},
   {"test": "syphilis", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "FOLIC ACID",
    "formulation": "Folic acid 5mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No folic acid alone before B12 is given", "calc": null},
    "note": "The blood gets better and the cord gets worse.",
    "link": "#/drug/folic_acid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "B12 is not on NEML 2025: ask the hospital pharmacy or JDWNRH for hydroxocobalamin injections, now, because nerve damage that lasts for months stays. Meat, egg, milk or fish every day.",
  "sources": ["guide", "murtagh-ch22"],
  "short": "Vitamin B12 deficiency",
  "weights": {"limb-weakness": 1, "consciousness": 0.3},
  "signs": [
   "b12 deficiency",
   "vitamin b12 deficiency",
   "hypersegmented neutrophils",
   "subacute combined degeneration",
   "macrocytic anaemia",
   "megaloblastic anaemia"
  ],
  "look": [
   {"sys": "cns", "text": "Tuning fork on the big toe; eyes shut, feet together"},
   {"sys": "ent", "text": "Smooth, sore tongue"},
   {"sys": "general", "text": "Pallor"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "vitamin-b12", "when": null}
  ],
  "avoid": "Folic acid alone while B12 deficiency is possible",
  "avoidOnly": {
   "sites": ["feet", "hand", "legs"]
  },
  "finds": [
   ["no-vibration", 3],
   ["smooth-tongue", 3],
   ["romberg", 3],
   ["pallor", 2],
   ["glove", 2],
   ["ankle-jerk", 1],
   ["plantar-up", 1],
   ["unsteady", 2]
  ]
 }
});
