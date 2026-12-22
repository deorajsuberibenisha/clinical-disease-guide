OPD_DATA.add("ddx", {
 "poisoning": {
  "name": "Poisoning (mushrooms, pesticide, lead)",
  "page": "poisoning-adult",
  "ask": [
   "Wild mushrooms in the last day or two? Late vomiting (6 hours or more after) means the liver is at risk.",
   "Handled, sprayed or drank a pesticide? Ask kindly, and alone, about self-harm.",
   "Work in mining, smelting or battery recycling, or traditional medicines, with colic, constipation and pallor? Think of lead.",
   "Others who ate or worked together also ill?"
  ],
  "exam": ["general", "cns", "chest", "eyes", "abdomen"],
  "tests": [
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
  "weights": {"abdominal-pain": 0.6},
  "signs": [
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
   {"sys": "cns", "text": "Drowsy; wrist drop (lead)"}
  ],
  "first": [],
  "avoid": null
 }
});
