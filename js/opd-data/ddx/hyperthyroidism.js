OPD_DATA.add("ddx", {
 "hyperthyroidism": {
  "name": "Hyperthyroidism (thyrotoxicosis)",
  "page": "thyroid-adult",
  "ask": [
   "Weight loss in spite of eating well, feeling hot, sweating, shaking hands, palpitations?",
   "Frequent soft stools rather than watery ones?",
   "A swelling in the neck, or staring eyes?"
  ],
  "exam": ["general", "heart", "nodes", "eyes"],
  "tests": [
   {"test": "tsh", "supports": "Low TSH with a high T4", "against": "A normal TSH makes it very unlikely"},
   {"test": "ecg", "supports": "Atrial fibrillation", "against": ""},
   {"test": "cbc", "supports": "Before starting treatment", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CARBIMAZOLE",
    "formulation": "Carbimazole 5mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once the blood test shows it: 20 to 40 mg (4 to 8 tablets) daily in divided doses, then 5 to 15 mg daily",
     "calc": null
    },
    "note": "Sore throat, mouth ulcers or fever: stop it and get a blood count the same day.",
    "link": "#/drug/carbimazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Carbimazole: avoid in the first trimester (this guide's thyroid chapter; NEMF category C). Refer."
     },
     "breastfeeding": {"action": "warn", "text": "Carbimazole: the NEMF advises the lowest effective dose in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "PROPRANOLOL",
    "formulation": "Propranolol 40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 to 40 mg (half to 1 tablet) 3 times a day, for palpitations and tremor", "calc": null},
    "note": "Never in asthma, bradycardia or untreated heart failure.",
    "link": "#/drug/propranolol",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Propranolol: only with a specialist in pregnancy."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Send the TSH and refer if it is low.",
  "sources": ["stg2024", "guide", "murtagh-ch34"],
  "short": "Hyperthyroidism",
  "weights": {
   "diarrhoea-vomiting": 0.3,
   "abdominal-pain": 0.1,
   "fever": 0.1,
   "breathlessness": 0.3,
   "dizziness": 0.3,
   "rash-itch": 0.2,
   "heavy-irregular-periods": 0.2,
   "limb-weakness": 0.5
  },
  "signs": [],
  "look": [
   {"sys": "cvs", "text": "Fast or irregular pulse"},
   {"sys": "nodes", "text": "Goitre"},
   {"sys": "eyes", "text": "Staring eyes"},
   {"sys": "cns", "text": "Fine tremor"}
  ],
  "first": [
   {"test": "tsh", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["goitre", 3],
   ["stare", 3],
   ["fine-tremor", 2],
   ["warm-sweaty", 2],
   ["irregular", 2],
   ["fast", 1],
   ["proximal", 1]
  ]
 }
});
