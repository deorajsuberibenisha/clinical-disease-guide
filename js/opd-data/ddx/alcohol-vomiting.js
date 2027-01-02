OPD_DATA.add("ddx", {
 "alcohol-vomiting": {
  "name": "Alcohol-related illness (gastritis, withdrawal, Wernicke encephalopathy)",
  "page": "alcohol-adult",
  "ask": [
   "How much, how often, and when was the last drink?",
   "Vomiting in the morning, shaking or sweating that eases with a drink?",
   "Seizures or hallucinations on stopping before? Admit.",
   "Upper pain through to the back, melaena or haematemesis, jaundice?",
   "Unsteady walking, eyes that jerk, confusion? Wernicke: thiamine now."
  ],
  "exam": ["general", "hydration", "cns", "abdomen", "eyes"],
  "tests": [
   {"test": "rbs", "supports": "Low glucose is common", "against": ""},
   {"test": "lft", "supports": "Alcohol hepatitis", "against": ""},
   {"test": "amylase-lipase", "supports": "Pancreatitis, with upper pain", "against": ""},
   {"test": "rft", "supports": "Low potassium", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 75mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "75 mg 2 to 3 times a day, for up to 3 months", "calc": null},
    "note": "For everyone who drinks heavily.",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "FAMOTIDINE",
    "formulation": "Famotidine 20mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg twice daily, for the gastritis", "calc": null},
    "note": "",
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
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg up to 3 times a day", "calc": null},
    "note": "Up to 5 days. Not with bleeding, obstruction or perforation; under 20 years, spasms of the face and neck are more common (NEMF).",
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
    "sources": ["neml2025"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Withdrawal: 15 mg (3 tablets) 3 times a day for 2 days, then 10 mg 3 times a day for 2 days, 5 mg 3 times a day for 2 days, and 5 mg at night for 2 days",
     "calc": null
    },
    "note": "STG 2024. At home only if mild, no seizures before, and a sober person to look after them; otherwise admit. Much less if older or with liver failure. Never with alcohol.",
    "link": "#/drug/diazepam",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Diazepam: NEMF pregnancy category D. Admit and ask a specialist."},
     "breastfeeding": {"action": "warn", "text": "Diazepam: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 100mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "100 mg (1 ampoule) IV slowly, before any glucose", "calc": null},
    "note": "STG 2024. Give it before glucose, or it can bring on Wernicke encephalopathy.",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 100mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Suspected Wernicke (confused, eyes that jerk, or unsteady): 500 mg (5 ampoules) in 100 mL saline IV over 30 minutes, every 8 hours for 3 to 5 days, then 250 mg a day",
     "calc": null
    },
    "note": "Start it, then refer. This guide's dose; the NEMF gives less (100 mg, then 50 to 100 mg a day). Any of the three signs is enough to treat.",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch49"],
  "short": "Alcoholic gastritis or withdrawal",
  "weights": {"diarrhoea-vomiting": 1, "abdominal-pain": 0.6, "fever": -1, "dizziness": 1, "poison": 0.2},
  "signs": [],
  "look": [
   {"sys": "cns", "text": "Tremor, confusion, jerking eyes, unsteady"},
   {"sys": "eyes", "text": "Jaundice"}
  ],
  "first": [
   {"test": "rbs", "when": null}
  ],
  "avoid": "Glucose before thiamine in a heavy drinker",
  "act": {
   "text": "Possible Wernicke: RBS now, and hypoglycaemia is treated at once. The injection now too, before or with any sugar (see Treatment), and refer",
   "words": ["wernicke", "wernickes"],
   "all": [
    ["alcohol", "alcoholic", "ara", "drinks heavily", "heavy drinker"],
    [
     "confused",
     "confusion",
     "nystagmus",
     "jerking eyes",
     "eyes jerk",
     "double vision",
     "squint",
     "ophthalmoplegia"
    ]
   ],
   "only": {
    "complaints": ["dizziness", "diarrhoea-vomiting", "fits"]
   },
   "sameAs": ["thiamine-deficiency"]
  },
  "finds": [
   ["fine-tremor", 3],
   ["confused", 1],
   ["unsteady", 1],
   ["jaundice", 1],
   ["nyst-central", 1],
   ["alcohol-breath", 2],
   ["spider", 1],
   ["palmar-red", 1]
  ]
 }
});
