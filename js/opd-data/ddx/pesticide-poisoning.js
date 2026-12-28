OPD_DATA.add("ddx", {
 "pesticide-poisoning": {
  "name": "Organophosphate or carbamate poisoning",
  "page": "pesticide-poisoning",
  "ask": [
   "What, how much, when? Read the bottle: organophosphate, carbamate?",
   "Drunk, breathed in, or on the skin while spraying?",
   "Vomiting, loose stools, drooling, sweating, breathless?",
   "Alone and kindly: was it meant? Any thoughts of ending life?",
   "Day 1 to 4: weak neck, cannot lift the head? Intermediate syndrome."
  ],
  "exam": ["general", "eyes", "chest", "heart", "motor"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "ecg", "supports": "Bradycardia, long QT", "against": ""},
   {"test": "cxr", "supports": "Vomit in the lungs", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "2 to 5 mg IV (3.3 to 8.3 mL; the higher dose when gravely ill), repeated every 5 minutes, doubling, until the chest is clear, the pulse over 80 and the systolic BP over 80",
     "calc": null
    },
    "note": "The chest is the target, not the pupils. Then 10 to 20% of the total every hour as IV fluids. Hot, dry, confused: too much, stop and restart lower.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "PRALIDOXIME",
    "formulation": "Pralidoxime 25mg/mL injection (20mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Weak or twitching muscles, organophosphate: 30 mg/kg IV over 20 to 30 minutes, then 8 mg/kg an hour",
     "calc": {"mgPerKg": 30, "maxMg": 2000, "per": "first dose", "roundTo": 50, "perMl": 25}
    },
    "note": "Only after atropine. Not for a carbamate. At most 12 g a day. Care in myasthenia. The STG gives 1 to 2 g, then 0.5 to 1 g an hour.",
    "link": "#/drug/pralidoxime",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "stg2024", "guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "By mask, 10 to 15 L a minute; bag and mask when the breathing is slow or shallow", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Seizures: 10 mg (2 mL) IV over 2 minutes, once more after 10 minutes if still fitting",
     "calc": null
    },
    "note": "Watch the breathing, bag and mask ready.",
    "link": "#/drug/diazepam",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diazepam: NEMF pregnancy category D, but a seizure that does not stop is more dangerous."
     },
     "breastfeeding": {"action": "warn", "text": "Diazepam: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CHARCOAL",
    "formulation": "Charcoal activated powder (450g) packet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No charcoal", "calc": null},
    "note": "It does not bind it, and it can be breathed in.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Staff: gloves and apron. Clothes off, wash skin and hair with soap and water. On the left side, suction, oxygen. The antidote until the chest is clear, then refer with the infusion running. Watch at least 72 hours.",
  "sources": ["stg2024", "neml2025", "guide"],
  "short": "Organophosphate or carbamate poisoning",
  "weights": {"poison": 2.4},
  "signs": ["smell of pesticide", "pesticide smell", "garlic smell", "fasciculations"],
  "look": [
   {"sys": "general", "text": "Sweating, drooling, smell"},
   {"sys": "eyes", "text": "Miosis"},
   {"sys": "resp", "text": "Pulmonary oedema, wheeze"},
   {"sys": "cns", "text": "Twitching, weak neck"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "ecg", "when": null}
  ],
  "avoid": "Suxamethonium for intubation",
  "act": {
   "text": "Pesticide: gloves on, clothes off, wash the skin and hair. Airway, suction, oxygen. Pulmonary oedema, drooling or bradycardia: the antidote now, doubled every 5 minutes until the chest is clear (see Treatment). Refer; watch 72 hours",
   "words": [
    "smell of pesticide",
    "pesticide smell",
    "garlic smell",
    "fasciculations",
    "pesticide",
    "pesticides",
    "insecticide",
    "insecticides",
    "organophosphate",
    "organophosphates",
    "organophosphorus",
    "organophosphorous",
    "op poisoning",
    "op compound",
    "op poison",
    "carbamate",
    "carbofuran",
    "furadan",
    "chlorpyrifos",
    "chlorpyriphos",
    "dimethoate",
    "malathion",
    "dichlorvos",
    "profenofos",
    "cypermethrin",
    "pyrethroid"
   ],
   "only": {
    "complaints": ["poison"]
   },
   "unless": ["years ago", "last year", "months ago", "in childhood"]
  },
  "finds": [
   ["sweat-drool", 3],
   ["pupils-pin", 3],
   ["garlic", 3],
   ["fasciculation", 3],
   ["slow", 2],
   ["wheeze", 2],
   ["crackles-coarse", 2],
   ["weak-neck", 2],
   ["drowsy", 1]
  ]
 }
});
