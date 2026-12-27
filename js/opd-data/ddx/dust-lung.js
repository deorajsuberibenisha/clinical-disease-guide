OPD_DATA.add("ddx", {
 "dust-lung": {
  "name": "Silicosis (pneumoconiosis), often with TB",
  "page": "occupational-health",
  "ask": [
   "Which work, and for how many years: mine, quarry, tunnel, crusher, stone cutting or carving, sandblasting?",
   "A mask? Water on the dust? Others at work with the same?",
   "Fever, sweats, weight loss or haemoptysis: TB on top.",
   "A smoker as well?"
  ],
  "exam": ["general", "chest", "hands", "nodes"],
  "tests": [
   {"test": "cxr", "supports": "Small round shadows in the upper lungs", "against": "Can be normal early"},
   {"test": "xpert", "supports": "TB: test every time", "against": "One negative does not exclude it"},
   {"test": "sputum-afb", "supports": "Where there is no Xpert", "against": ""},
   {"test": "hiv-rapid", "supports": "Makes TB more likely still", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol 100µg inhaler (200 actuations)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2 puffs when needed", "calc": null},
    "note": "Only if there is a wheeze or COPD with it.",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid without a specialist", "calc": null},
    "note": "It does not clear the scars, and TB can break out.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "No medicine removes the scars. Stop the dust, test for TB now and once a year, and refer: for the X-ray report and for treatment of sleeping TB. Stop smoking; flu and pneumonia vaccines. Write down the job and the years, and report it as a work disease.",
  "sources": ["guide", "hss2019", "murtagh-ch38"],
  "short": "Silicosis (pneumoconiosis)",
  "weights": {"breathlessness": 0.3},
  "signs": ["silicosis", "egg shell calcification"],
  "look": [
   {"sys": "resp", "text": "Clear chest, or a wheeze"},
   {"sys": "nodes", "text": "Cervical nodes (TB)"}
  ],
  "first": [
   {"test": "cxr", "when": null},
   {"test": "xpert", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["clear-breathless", 1],
   ["wheeze", 1],
   ["matted", 1],
   ["crackles-upper", 1]
  ]
 }
});
