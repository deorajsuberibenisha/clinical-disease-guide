OPD_DATA.add("ddx", {
 "gastroenteritis": {
  "name": "Acute gastroenteritis (food poisoning included)",
  "page": "ge-adult",
  "ask": [
   "Loose stools and vomiting, with cramps that ease after a stool? How many times a day?",
   "Others ill after the same meal, outside food, unsafe water, travel?",
   "Oliguria, very thirsty, dizzy on standing?",
   "Blood in the stool, or a high fever? Then think of dysentery.",
   "Pain before the vomiting, or pain staying in one place? Look for a surgical cause.",
   "Vomiting with no loose stool at all? Look for another cause first."
  ],
  "exam": ["general", "hydration", "abdomen"],
  "tests": [
   {
    "test": "stool-re",
    "supports": "Blood, pus cells, amoebae or Giardia point to another cause",
    "against": "Not needed for ordinary watery diarrhoea"
   },
   {"test": "rft", "supports": "If very dry, older, or oliguric", "against": ""},
   {"test": "rbs", "supports": "Diabetes, or a low glucose", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {"text": "200 to 400 mL after each loose stool; if already dry, 75 mL/kg over 4 hours", "calc": null},
    "note": "One sachet in 1 L of boiled, cooled water, in small sips after vomiting. Go on eating. Most need nothing else.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For cramps and fever.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg up to 3 times a day, if vomiting stops them drinking", "calc": null},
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
    "formulary": "ONDANSETRON",
    "formulation": "Ondansetron 2mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "4 mg (2 tablets) once or twice, if vomiting stops them drinking", "calc": null},
    "note": "Stocked at RRH and NRH. Not with a long QT; correct a low potassium first (NEMF).",
    "link": "#/drug/ondansetron",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Severe dehydration: 30 mL/kg in 30 minutes (again if the pulse is still weak), then 70 mL/kg over 2.5 to 3 hours",
     "calc": null
    },
    "note": "Then ORS as soon as they can drink. Heart failure, renal disease or frail: 250 to 500 mL at a time. Check the pulse, BP, chest and urine often. 0.9% saline if there is none.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "avoid",
    "dose": {"text": "No antibiotic for ordinary watery diarrhoea", "calc": null},
    "note": "Most are viral or settle alone. Antibiotics are for dysentery, cholera with dehydration, Giardia and amoebae.",
    "link": "#/drug/ciprofloxacin",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Ciprofloxacin: fluoroquinolones are avoided in pregnancy (NEMF category C)."},
     "breastfeeding": {"action": "warn", "text": "Ciprofloxacin: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 30 to 50, 250 to 500 mg 12-hourly; CrCl 5 to 29, 250 to 500 mg 18-hourly."
     }
    ],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch34"],
  "short": "Acute gastroenteritis",
  "weights": {"abdominal-pain": 2.8, "fever": 1, "diarrhoea-vomiting": 3, "poison": 0.1},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Dry mouth, sunken eyes, slow skin pinch"},
   {"sys": "abdomen", "text": "Soft, with no one tender point"}
  ],
  "first": [],
  "avoid": "Loperamide if there is blood or fever",
  "against": [
   "jaundice",
   "jaundiced",
   "icterus",
   "yellow eyes",
   "no stool or flatus",
   "not passing flatus",
   "absolute constipation",
   "obstipation",
   "rigid",
   "guarding",
   "rebound",
   "neck stiffness",
   "stiff neck",
   "ptosis",
   "drooping eyelids",
   "vomiting blood",
   "haematemesis",
   "hematemesis",
   "coffee ground",
   "faeculent",
   "feculent",
   "no flatus",
   "distension",
   "distended",
   "melaena",
   "melena",
   "malena",
   "black stool",
   "black stools",
   "black motion",
   "black motions",
   "tarry stool",
   "tarry stools",
   "black tarry"
  ],
  "act": {
   "text": "Severe dehydration: IV fluids now (see Treatment), check the RBS, look again every 15 to 30 minutes",
   "words": [
    "severe dehydration",
    "severely dehydrated",
    "sunken eyes",
    "eyes sunken",
    "skin pinch slow",
    "slow skin pinch",
    "skin pinch goes back slowly",
    "no urine",
    "not passed urine",
    "not passing urine",
    "anuria",
    "cold extremities",
    "cold hands",
    "cold peripheries",
    "weak pulse",
    "thready pulse",
    "feeble pulse",
    "lethargic",
    "unable to drink",
    "cannot drink",
    "not able to drink",
    "in shock",
    "hypotension",
    "hypotensive",
    "low bp"
   ],
   "only": {
    "complaints": ["diarrhoea-vomiting"]
   },
   "more": [
    {
     "text": "Severe dehydration: IV fluids now (see Treatment), check the RBS, look again every 15 to 30 minutes",
     "only": {
      "complaints": ["diarrhoea-vomiting"]
     },
     "all": [
      [
       "loose motion",
       "loose motions",
       "loose stool",
       "loose stools",
       "watery stool",
       "watery stools",
       "watery motions",
       "diarrhoea",
       "diarrhea",
       "vomiting",
       "vomited",
       "vomits",
       "loose vomiting"
      ],
      [
       "severe dehydration",
       "severely dehydrated",
       "dehydrated",
       "sunken eyes",
       "eyes sunken",
       "skin pinch slow",
       "slow skin pinch",
       "skin pinch goes back slowly",
       "weak pulse",
       "thready pulse",
       "feeble pulse",
       "no urine",
       "not passed urine",
       "not passing urine",
       "anuria"
      ]
     ]
    }
   ]
  },
  "avoidOnly": {
   "complaints": ["abdominal-pain", "fever"],
   "sites": ["loose", "both", "loose-blood"]
  },
  "finds": [
   ["navel-tender", 1],
   ["no-point", 2],
   ["loud", 1],
   ["sunken", 1],
   ["mouth-dry", 1],
   ["pinch-slow", 1]
  ]
 }
});
