OPD_DATA.add("ddx", {
 "abdominal-tb": {
  "name": "Abdominal TB",
  "page": "tb-adult",
  "ask": [
   "Weeks to months of pain on and off, weight loss, evening fever, night sweats?",
   "Bouts of cramps with abdominal distension that settle by themselves (subacute obstruction)?",
   "TB before, a TB contact, a cough, HIV, diabetes or heavy alcohol?",
   "Increasing abdominal distension (ascites)?"
  ],
  "exam": ["general", "nodes", "abdomen", "chest"],
  "tests": [
   {
    "test": "ultrasound-abdomen",
    "supports": "Fluid, enlarged nodes, a thick lower small bowel",
    "against": "A normal scan does not exclude it"
   },
   {"test": "cxr", "supports": "Old or active TB", "against": "A normal film does not exclude it"},
   {
    "test": "xpert",
    "supports": "On sputum if there is any cough; also on fluid or tissue from the abdomen",
    "against": "A negative result does not exclude abdominal TB"
   },
   {"test": "hiv-rapid", "supports": "Test everyone with possible TB", "against": ""},
   {"test": "cbc", "supports": "Anaemia, high ESR", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For pain and fever while the diagnosis is made.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "avoid",
    "dose": {"text": "No ciprofloxacin or levofloxacin", "calc": null},
    "note": "It can hide TB and make it resistant.",
    "link": "#/drug/ciprofloxacin",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Ciprofloxacin: fluoroquinolones are avoided in pregnancy (NEMF category C)."},
     "breastfeeding": {"action": "warn", "text": "Ciprofloxacin: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "tb2024"]
   }
  ],
  "noFirstLineVerdict": "TB medicines come through the national TB programme, not from here. Send sputum for Xpert if there is a cough, test for HIV, and refer for fluid or tissue tests: the usual course is 6 months (this guide's TB chapter).",
  "sources": ["tb2024", "guide", "murtagh-ch24"],
  "short": "Abdominal TB",
  "weights": {"abdominal-pain": 1, "fever": 2, "diarrhoea-vomiting": 0.4},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Ascites, doughy feel, a mass on the right"},
   {"sys": "nodes", "text": "Neck or axilla nodes"},
   {"sys": "general", "text": "Weight loss"}
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": null},
   {"test": "cxr", "when": null}
  ],
  "avoid": "Ciprofloxacin and levofloxacin while TB is possible",
  "finds": [
   ["shifting", 3],
   ["doughy", 3],
   ["rif-mass", 2],
   ["matted", 2],
   ["all-nodes", 1],
   ["wasted", 1],
   ["flanks-full", 1],
   ["crackles-upper", 1]
  ]
 }
});
