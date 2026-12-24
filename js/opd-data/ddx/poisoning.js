OPD_DATA.add("ddx", {
 "poisoning": {
  "name": "Poisoning (mushrooms, pesticide, plants, lead)",
  "page": "poisoning-adult",
  "ask": [
   "Wild mushrooms in the last day or two? Late vomiting (6 hours or more after) means the liver is at risk.",
   "Handled, sprayed or drank a pesticide? Ask kindly, and alone, about self-harm.",
   "Work in mining, smelting or battery recycling, or traditional medicines, with colic, constipation and pallor? Think of lead.",
   "Wild roots, wild honey or a traditional medicine? A tingling mouth with an irregular pulse suggests aconite (Tshendu); a slow pulse with a low BP, mad honey.",
   "Others who ate or worked together also ill?"
  ],
  "exam": ["general", "cns", "heart", "chest", "eyes", "abdomen"],
  "tests": [
   {
    "test": "ecg",
    "supports": "Aconite, mad honey or pesticide: slow or irregular rhythm; watch it for 24 hours after aconite",
    "against": ""
   },
   {
    "test": "lft",
    "supports": "Rises in the days after a deadly mushroom",
    "against": "Normal on the first day does not exclude it"
   },
   {"test": "rft", "supports": "Kidney injury", "against": ""},
   {"test": "inr", "supports": "Liver failure", "against": ""},
   {"test": "cbc", "supports": "Anaemia in lead poisoning", "against": ""},
   {"test": "rbs", "supports": "Low glucose", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Pesticide with a wet chest, small pupils or a slow pulse: 2 to 5 mg IV (4 to 8 ampoules), repeated every 5 minutes, doubling, until the chest is dry",
     "calc": null
    },
    "note": "STG 2024. Judge by the chest, not the pupils. Take off the clothes, wash the skin, wear gloves.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Aconite or mad honey with a slow pulse and a low BP: 0.5 mg (about 0.8 mL) IV, repeated up to 2 mg in all",
     "calc": null
    },
    "note": "With 0.9% saline, on a monitor. Aconite can turn into a fast, irregular rhythm: refer.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Replace what is lost by vomiting and diarrhoea; 500 mL at a time, fast, if in shock", "calc": null},
    "note": "Mushrooms: refer everyone who fell ill 6 hours or more after eating them. Keep a piece of the mushroom, or the bottle.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide"],
  "short": "Poisoning",
  "weights": {"abdominal-pain": 0.6, "diarrhoea-vomiting": 1.4, "breathlessness": 0.2, "dizziness": 0.4, "snake-bite": 0.1},
  "signs": [
   "aconite",
   "tshendu",
   "wild honey",
   "mad honey",
   "organophosphate",
   "mushroom",
   "mushrooms",
   "pesticide",
   "insecticide",
   "battery recycling",
   "lead smelting",
   "took poison",
   "drank poison"
  ],
  "look": [
   {"sys": "general", "text": "Sweating, drooling, small pupils (pesticide)"},
   {"sys": "cvs", "text": "Slow or irregular pulse (aconite, mad honey)"},
   {"sys": "cns", "text": "Drowsy; wrist drop (lead)"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Possible poisoning: airway, breathing and pulse first; ECG; keep a sample of what was taken; refer",
   "words": [
    "mushroom",
    "mushrooms",
    "pesticide",
    "insecticide",
    "organophosphate",
    "aconite",
    "tshendu",
    "mad honey",
    "wild honey",
    "took poison",
    "drank poison"
   ],
   "only": {
    "complaints": ["diarrhoea-vomiting", "breathlessness", "dizziness"]
   }
  },
  "finds": [
   ["tiny-pupils", 2],
   ["pupils-wide", 1],
   ["sweat-drool", 3],
   ["pupils-pin", 3],
   ["garlic", 3],
   ["slow", 2],
   ["irregular", 2],
   ["wrist-drop", 2],
   ["drowsy", 1],
   ["fasciculation", 2],
   ["gum-black", 1]
  ]
 }
});
