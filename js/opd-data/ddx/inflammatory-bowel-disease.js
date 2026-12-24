OPD_DATA.add("ddx", {
 "inflammatory-bowel-disease": {
  "name": "Inflammatory bowel disease (ulcerative colitis, Crohn disease)",
  "page": "uc-adult",
  "ask": [
   "Bloody or loose stools for more than 4 to 6 weeks, with urgency, also at night?",
   "\"Dysentery\" that keeps coming back in spite of treatment?",
   "Six or more bloody stools a day, with fever or a fast pulse? Admit.",
   "Joint pains, red eyes, mouth ulcers, sore skin lumps, or sores round the anus?"
  ],
  "exam": ["general", "hydration", "abdomen", "rectal", "eyes", "skin"],
  "tests": [
   {"test": "stool-re", "supports": "Send it on 3 days: amoebae must be excluded first", "against": ""},
   {"test": "stool-culture", "supports": "Excludes a bacterial cause", "against": ""},
   {"test": "cbc", "supports": "Anaemia; Hb under 10.5 is severe", "against": ""},
   {"test": "crp", "supports": "Over 30 is severe", "against": ""},
   {"test": "c-difficile", "supports": "Can start a flare", "against": ""},
   {"test": "cxr", "supports": "TB, before any steroid", "against": ""},
   {"test": "colonoscopy", "supports": "With biopsies, makes the diagnosis", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "40 mg (2 tablets) once daily, reduced over 6 to 8 weeks", "calc": null},
    "note": "With a specialist, and only after amoebae, bacteria and TB are excluded.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "NEMF pregnancy category C: only with a specialist, when clearly needed."},
     "breastfeeding": {"action": "warn", "text": "NEMF: steroids pass into breast milk; use with caution."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "HYDROCORTISONE SODIUM SUCCINATE",
    "formulation": "Hydrocortisone sodium succinate 100mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "100 mg (1 mL) IV 6-hourly, in hospital", "calc": null},
    "note": "Acute severe colitis, once infection is excluded. Refer the same day.",
    "link": "#/drug/hydrocortisone_iv",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "NEMF pregnancy category C: only with a specialist, when clearly needed."},
     "breastfeeding": {"action": "warn", "text": "NEMF: steroids pass into breast milk; use with caution."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer for colonoscopy before starting treatment. Exclude amoebae, bacteria and TB first: steroids can kill in amoebic colitis.",
  "sources": ["guide", "murtagh-ch34"],
  "short": "Inflammatory bowel disease",
  "weights": {"diarrhoea-vomiting": 0.3, "abdominal-pain": 0.8, "fever": 0.3},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Pallor, fast pulse"},
   {"sys": "abdomen", "text": "Tender or a mass; sores round the anus"},
   {"sys": "eyes", "text": "Red eyes"},
   {"sys": "skin", "text": "Tender red lumps on the shins"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "crp", "when": null}
  ],
  "avoid": "Steroids before amoebae and TB are excluded",
  "finds": [
   ["anal-sores", 3],
   ["rif-mass", 2],
   ["nodules-shin", 2],
   ["pallor", 1],
   ["lif-tender", 1],
   ["uveitis", 1]
  ]
 }
});
