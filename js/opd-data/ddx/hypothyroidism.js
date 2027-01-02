OPD_DATA.add("ddx", {
 "hypothyroidism": {
  "name": "Hypothyroidism",
  "page": "thyroid-adult",
  "ask": [
   "Cold, tired, constipated, dry skin, weight up?",
   "A goitre, or thyroid treatment before?",
   "Slow, or low in mood?",
   "Lithium or amiodarone?",
   "Trying for a baby, or pregnant? Then treat soon."
  ],
  "exam": ["general", "neck", "skin", "heart"],
  "tests": [
   {
    "test": "tsh",
    "supports": "High TSH gives the answer",
    "against": "Not needed for heavy regular periods without signs"
   },
   {"test": "hb", "supports": "Often anaemic too", "against": ""},
   {"test": "pregnancy-test", "supports": "Changes the dose and the hurry", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "THYROXINE",
    "formulation": "Thyroxine 50μg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once the TSH shows it: 50 micrograms (1 tablet) once a day, 30 minutes before breakfast",
     "calc": null
    },
    "note": "Over 50 or with heart disease: 25 micrograms. TSH again after 6 to 8 weeks, then raise by 25 micrograms.",
    "link": "#/drug/thyroxine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "nice-ng88"],
  "short": "Hypothyroidism",
  "weights": {"heavy-irregular-periods": 0.5, "limb-weakness": 0.4, "consciousness": 0.3},
  "signs": ["hypothyroid", "hypothyroidism", "cold intolerance", "tsh high", "high tsh", "tsh raised"],
  "look": [
   {"sys": "nodes", "text": "Goitre"},
   {"sys": "skin", "text": "Dry, cold"},
   {"sys": "cvs", "text": "Bradycardia"}
  ],
  "first": [
   {"test": "tsh", "when": "few periods, goitre or cold"}
  ],
  "avoid": null,
  "finds": [
   ["goitre", 2],
   ["dry-cold", 3],
   ["slow", 2],
   ["puffy", 1],
   ["no-voice", 1]
  ]
 }
});
