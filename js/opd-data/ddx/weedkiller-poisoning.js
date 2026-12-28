OPD_DATA.add("ddx", {
 "weedkiller-poisoning": {
  "name": "Paraquat or glyphosate poisoning",
  "page": "pesticide-poisoning",
  "ask": [
   "Read the label: paraquat (Gramoxone) or glyphosate (Roundup)?",
   "How much? Paraquat: any amount. Glyphosate: over 200 mL is severe.",
   "Burning mouth and throat, vomiting?",
   "Alone and kindly: was it meant? Any thoughts of ending life?"
  ],
  "exam": ["mouth-ears", "general", "chest", "abdomen", "skin"],
  "tests": [
   {"test": "rft", "supports": "Kidneys fail in the first days", "against": ""},
   {"test": "lft", "supports": "", "against": ""},
   {"test": "cxr", "supports": "Lungs stiffen over days", "against": ""},
   {"test": "ecg", "supports": "Glyphosate: long QT, high potassium", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CHARCOAL",
    "formulation": "Charcoal activated powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "50 g mixed in a glass of water, orally, once, and only within 1 hour of swallowing", "calc": null},
    "note": "Paraquat: at once, even on the way to the hospital. Awake and swallowing well.",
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
    "dose": {"text": "500 mL at a time in shock; then keep the urine flowing", "calc": null},
    "note": "Watch for lung oedema.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Paraquat: only when SpO₂ is below 88%, and just enough to reach 88 to 90%", "calc": null},
    "note": "Oxygen feeds the lung damage of paraquat. Glyphosate: oxygen as usual.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "No antidote. Paraquat: well today, organ failure in days; refer everyone now, even without symptoms. Clothes off, wash skin and eyes 20 minutes.",
  "sources": ["guide", "msd-poisons"],
  "short": "Paraquat or glyphosate poisoning",
  "weights": {"poison": 1.4},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Burns of the mouth and throat"},
   {"sys": "resp", "text": "SpO₂, crackles"}
  ],
  "first": [
   {"test": "rft", "when": null}
  ],
  "avoid": "Oxygen after paraquat while SpO₂ is 88% or more",
  "act": {
   "text": "Weed killer swallowed: paraquat kills days later, also when well today. Act within the hour (see Treatment), oxygen only when SpO₂ is below 88%, wash skin and eyes, refer now",
   "words": [
    "paraquat",
    "gramoxone",
    "glyphosate",
    "roundup",
    "round up",
    "weedicide",
    "weedicides",
    "herbicide",
    "herbicides",
    "weed killer",
    "weedkiller"
   ],
   "only": {
    "complaints": ["poison"]
   }
  },
  "finds": [
   ["mouth-ulcers", 3],
   ["crackles-bases", 2],
   ["fast-breathing", 2],
   ["jaundice", 1]
  ]
 }
});
