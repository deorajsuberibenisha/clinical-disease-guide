OPD_DATA.add("ddx", {
 "gord": {
  "name": "Gastro-oesophageal reflux disease (GORD)",
  "page": "gerd-adult",
  "ask": [
   "Heartburn, a sour taste, or food coming back up?",
   "Cough after meals, on lying down or at night?",
   "Hoarse voice in the morning, or frequent throat clearing?",
   "Overweight, alcohol, smoking or late heavy meals?",
   "Dysphagia, haematemesis, melaena or weight loss? Refer for endoscopy."
  ],
  "exam": ["general", "abdomen"],
  "tests": [],
  "treatment": [
   {
    "formulary": "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE",
    "formulation": "Aluminium hydroxide 250mg + Magnesium hydroxide 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2 tablets 1 to 3 hours after meals, 3 to 4 times a day", "calc": null},
    "note": "STG 2024 starts with an antacid and lifestyle advice: lose weight, stop smoking and alcohol, eat smaller meals, nothing within 3 hours of bed, raise the head of the bed.",
    "link": "#/drug/antacid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: avoid in severe renal impairment."}
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "20 mg once daily before breakfast for 8 weeks (STG 2024: 20 mg twice daily for a month if an antacid has not helped)",
     "calc": null
    },
    "note": "For a reflux cough Murtagh suggests an 8 to 12 week trial with diet advice, and only when there are reflux symptoms.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide", "murtagh-ch32"]
   },
   {
    "formulary": "FAMOTIDINE",
    "formulation": "Famotidine 20mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once or twice daily", "calc": null},
    "note": "Stocked from PHC (NEML 2025).",
    "link": "#/drug/famotidine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "Famotidine: CrCl under 50, give half the dose (this guide's famotidine card)."
     }
    ],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch32"],
  "short": "GORD",
  "weights": {"cough": 2, "sore-throat": 1, "abdominal-pain": 1.2, "chest-pain": 2.2, "breathlessness": 0.2},
  "signs": [],
  "look": [],
  "first": [],
  "avoid": null,
  "against": [
   "cold sweat",
   "clammy",
   "swollen calf",
   "st elevation",
   "pleuritic",
   "fever",
   "febrile",
   "fvr",
   "temp",
   "high temp",
   "pyrexia",
   "puo",
   "fuo"
  ],
  "finds": [
   ["epi-tender", 1]
  ],
  "often": "treat on the story; look for alarm features"
 }
});
