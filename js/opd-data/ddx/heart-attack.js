OPD_DATA.add("ddx", {
 "heart-attack": {
  "name": "Heart attack",
  "page": "acs-adult",
  "ask": [
   "Tight or heavy upper pain with sweating, breathlessness or vomiting?",
   "Brought on by effort; going to the arm, jaw or back?",
   "Over 40, diabetes, high BP, smoking, or a family history?",
   "Diabetic, older or a woman? The pain may be only in the stomach."
  ],
  "exam": ["general", "heart", "chest", "jvp-legs"],
  "tests": [
   {
    "test": "ecg",
    "supports": "ST elevation or new changes; within 10 minutes, and repeat",
    "against": "One normal ECG does not exclude it"
   },
   {"test": "troponin", "supports": "Raised", "against": "One early normal result does not exclude it"}
  ],
  "treatment": [
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 300mg (Effervescent) tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "300 mg (1 tablet) at once, dissolved or chewed", "calc": null},
    "note": "Then bed rest and refer now (STG 2024).",
    "link": "#/drug/aspirin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 16},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 75mg enteric coated tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "300 mg (4 tablets of 75 mg) at once, chewed", "calc": null},
    "note": "Where the 300 mg tablet is not stocked. Then bed rest and refer now.",
    "link": "#/drug/aspirin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 16},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "If the pain goes on (STG 2024 gives 5 to 10 mg).",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor kidney function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "ISOSORBIDE DINITRATE",
    "formulation": "Isosorbide dinitrate 5mg sublingual tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg under the tongue; repeat after 5 to 10 minutes, up to 3 times", "calc": null},
    "note": "Only if the systolic BP is over 90. Not within 1 to 2 days of sildenafil or tadalafil.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Heart attack",
  "weights": {"abdominal-pain": 0.8, "diarrhoea-vomiting": 0.4, "back-pain": 0.1, "joint-pain": 0.1},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Sweating, grey, BP"},
   {"sys": "resp", "text": "Crackles at the bases"}
  ],
  "first": [],
  "avoid": null,
  "fromAge": 40,
  "ageUp": {"from": 40, "add": 0.6}
 }
});
