OPD_DATA.add("ddx", {
 "mushroom-poisoning": {
  "name": "Mushroom poisoning",
  "page": "mushroom-poisoning",
  "ask": [
   "When eaten, when did the vomiting begin? Within 2 hours: mostly mild. 6 hours or more: death cap.",
   "Who else ate? See the whole family, also the well ones.",
   "Better after a day of vomiting? The liver fails next.",
   "Any left? Keep it in paper."
  ],
  "exam": ["general", "abdomen", "hydration", "eyes", "cns"],
  "tests": [
   {"test": "lft", "supports": "Rises on day 2 to 3", "against": "Normal on day 1 does not exclude it"},
   {"test": "inr", "supports": "", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "rbs", "supports": "Low when the liver fails", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CHARCOAL",
    "formulation": "Charcoal activated powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "50 g mixed in a glass of water, orally, once, and only within 1 hour of swallowing", "calc": null},
    "note": "Awake, sitting up and swallowing well. Never into a drowsy or fitting patient.",
    "link": "#/drug/activated_charcoal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Replace what is lost; 500 mL at a time in shock", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Drooling, sweating, bradycardia: 0.5 to 1 mg IV (0.8 to 1.7 mL)", "calc": null},
    "note": "STG 2024.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "ACETYLCYSTEINE",
    "formulation": "Acetylcysteine 200mg/mL injection (2ml) Vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Began 6 hours or more after the meal: in 5% dextrose IV, 150 mg/kg in 200 mL over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours",
     "calc": {
      "parts": [
       {"say": "first bag", "mgPerKg": 150, "maxMg": 16500, "roundTo": 50},
       {"say": "second", "mgPerKg": 50, "maxMg": 5500, "roundTo": 50},
       {"say": "third", "mgPerKg": 100, "maxMg": 11000, "roundTo": 50}
      ]
     }
    },
    "note": "As for paracetamol; weight counted up to 110 kg. Do not wait for the liver tests.",
    "link": "#/drug/acetylcysteine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg IV slowly, up to 3 times a day", "calc": null},
    "note": "Vomiting. Not after a seizure.",
    "link": "#/drug/metoclopramide",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Metoclopramide: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe renal impairment avoid metoclopramide or use small doses (more abnormal movements)."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Vomiting 6 hours or more after the meal: refer today, also when better. Within 2 hours: mostly mild; fluids, watch 6 hours.",
  "sources": ["stg2024", "neml2025", "guide"],
  "short": "Mushroom poisoning",
  "weights": {"poison": 1.9, "diarrhoea-vomiting": 0.1},
  "signs": ["amanita", "death cap"],
  "look": [
   {"sys": "general", "text": "Dehydration, jaundice"},
   {"sys": "eyes", "text": "Miosis"}
  ],
  "first": [
   {"test": "lft", "when": null},
   {"test": "inr", "when": null},
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Wild mushrooms: vomiting that began 6 hours or more after the meal means a death cap. Liver tests, treat now (see Treatment), refer today, also when better. Call in everyone who ate them",
   "words": ["amanita", "death cap", "mushroom", "mushrooms", "shamu", "toadstool", "amanita", "death cap"],
   "only": {
    "complaints": ["poison"]
   }
  },
  "finds": [
   ["jaundice", 3],
   ["sweat-drool", 2],
   ["liver-tender", 2],
   ["pinch-slow", 2],
   ["mouth-dry", 1],
   ["flap", 1]
  ]
 }
});
