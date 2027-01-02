OPD_DATA.add("ddx", {
 "gastritis-ulcer": {
  "name": "Gastritis or peptic ulcer disease",
  "page": "apd-adult",
  "ask": [
   "Burning or gnawing pain in the upper middle, linked to meals, or waking them at night?",
   "Analgesics (diclofenac, ibuprofen, aspirin) or steroids? Alcohol, smoking, doma?",
   "Melaena, or haematemesis or coffee grounds?",
   "Weight loss, dysphagia, vomiting after food, early fullness, or a new start after 40? Refer for endoscopy.",
   "Tested or treated for H. pylori before?"
  ],
  "exam": ["general", "abdomen", "rectal"],
  "tests": [
   {
    "test": "h-pylori-stool",
    "supports": "Positive: treat, whether or not there is an ulcer",
    "against": "Negative while on omeprazole or an antibiotic does not count"
   },
   {"test": "cbc", "supports": "Low Hb from slow bleeding", "against": ""},
   {
    "test": "stool-occult-blood",
    "supports": "Hidden bleeding",
    "against": "One negative test does not exclude it"
   },
   {
    "test": "endoscopy",
    "supports": "Shows the ulcer, and finds cancer; needed for any alarm feature, and for new dyspepsia from about 40",
    "against": ""
   },
   {
    "test": "ecg",
    "supports": "From 40, or with sweating or breathlessness: an MI can feel like this",
    "against": ""
   }
  ],
  "treatment": [
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "20 mg twice daily before meals: 1 month for gastritis, 4 to 6 weeks for an ulcer", "calc": null},
    "note": "STG 2024. This guide's ulcer chapter uses 20 mg once daily for 4 to 8 weeks. Stop NSAIDs, alcohol and smoking.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "FAMOTIDINE",
    "formulation": "Famotidine 20mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "20 mg twice daily (or 40 mg at night) for 4 to 8 weeks", "calc": null},
    "note": "Stocked from PHC. It takes the place of the older H2 blocker in STG 2024, which was withdrawn for a probable carcinogen (NDMA).",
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
    "formulary": "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE",
    "formulation": "Aluminium hydroxide 250mg + Magnesium hydroxide 400mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2 tablets 3 times a day after meals, for a short time", "calc": null},
    "note": "For relief; it does not heal an ulcer.",
    "link": "#/drug/antacid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: avoid in severe renal impairment."}
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg twice daily for 1 week", "calc": null},
    "note": "For nausea and early fullness (STG 2024). Not with bleeding, obstruction or perforation (NEMF).",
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
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 1000mg tablet",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "H. pylori positive: 1 g twice daily for 14 days, with omeprazole 20 mg and clarithromycin 500 mg, both twice daily",
     "calc": null
    },
    "note": "STG 2024 triple therapy. Check for cure at least 4 weeks after the antibiotics and 2 weeks after omeprazole.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "H. pylori treatment is put off until after pregnancy and breastfeeding (this guide's ulcer chapter)."
     },
     "breastfeeding": {
      "action": "warn",
      "text": "H. pylori treatment is put off until after pregnancy and breastfeeding (this guide's ulcer chapter)."
     },
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "CLARITHROMYCIN",
    "formulation": "Clarithromycin 500mg tablet",
    "classes": ["macrolide"],
    "role": "alternative",
    "dose": {
     "text": "H. pylori positive: 500 mg twice daily for 14 days, with omeprazole 20 mg and amoxicillin 1 g, both twice daily",
     "calc": null
    },
    "note": "Never on its own. Not with simvastatin or atorvastatin, a long QT interval, or past jaundice from it (NEMF). With a penicillin allergy, ask a specialist: metronidazole resistance is high in Bhutan (this guide's ulcer chapter).",
    "link": "#/drug/clarithromycin",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "H. pylori treatment is put off until after pregnancy and breastfeeding (this guide's ulcer chapter)."
     },
     "breastfeeding": {
      "action": "warn",
      "text": "H. pylori treatment is put off until after pregnancy and breastfeeding (this guide's ulcer chapter)."
     },
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: CrCl under 30, half the dose of clarithromycin."}
    ],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 40mg powder for injection vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Upper GI bleed: 80 mg (2 vials) IV at once, then refer", "calc": null},
    "note": "Two large IV lines, Ringer's lactate or saline to a systolic BP over 100, and blood grouped and cross-matched (STG 2024).",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "1 g (1 vial) IV once daily", "calc": null},
    "note": "Bleeding with cirrhosis, or likely varices (STG 2024). Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin for pain", "calc": null},
    "note": "They cause ulcers and bleeding. Use paracetamol. If an NSAID or aspirin cannot be stopped, give omeprazole with it.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C). Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch24"],
  "short": "Gastritis or peptic ulcer",
  "weights": {
   "abdominal-pain": 3,
   "fever": -1,
   "diarrhoea-vomiting": 1.2,
   "back-pain": 0.6,
   "chest-pain": 0.9,
   "dizziness": 0.5,
   "consciousness": 0.2
  },
  "signs": [
   "black stool",
   "black stools",
   "black tarry stool",
   "tarry stool",
   "tarry stools",
   "melaena",
   "melena",
   "malena",
   "vomiting blood",
   "vomited blood",
   "blood in vomit",
   "haematemesis",
   "hematemesis",
   "coffee ground",
   "coffee grounds",
   "vomiting with blood",
   "blood in vomitus",
   "blood in the vomit",
   "black motion",
   "black motions",
   "black loose stool",
   "black loose stools"
  ],
  "look": [
   {"sys": "abdomen", "text": "Epigastric tenderness; melaena on the glove"},
   {"sys": "general", "text": "Pallor"}
  ],
  "first": [
   {"test": "cbc", "when": null}
  ],
  "avoid": "Diclofenac or ibuprofen if an ulcer, bleeding or kidney trouble is likely",
  "act": {
   "text": "Upper GI bleed: two IV lines, fluids, blood group and cross-match, refer",
   "words": [
    "black tarry stool",
    "tarry stool",
    "tarry stools",
    "melaena",
    "melena",
    "malena",
    "vomiting blood",
    "vomited blood",
    "blood in vomit",
    "haematemesis",
    "hematemesis",
    "coffee ground",
    "coffee grounds",
    "vomiting with blood",
    "blood in vomitus",
    "blood in the vomit"
   ],
   "more": [
    {
     "text": "Upper GI bleed: two IV lines, fluids, blood group and cross-match, refer",
     "words": ["black stool", "black stools", "black motion", "black motions", "black loose stool", "black loose stools"],
     "unless": [
      "on iron",
      "taking iron",
      "takes iron",
      "started iron",
      "iron syrup",
      "iron folic acid",
      "ifa tablets",
      "ferrous",
      "ferrous sulphate",
      "ferrous sulfate",
      "bismuth"
     ]
    },
    {
     "text": "Upper GI bleed: two IV lines, fluids, blood group and cross-match, refer",
     "words": [],
     "all": [
      ["black stool", "black stools", "black motion", "black motions", "black loose stool", "black loose stools"],
      [
       "fainted",
       "fainting",
       "syncope",
       "collapsed",
       "collapse",
       "passed out",
       "blackout",
       "blacked out",
       "loss of consciousness",
       "lost consciousness",
       "loc",
       "unconscious",
       "hypotension",
       "hypotensive",
       "low bp",
       "bp low",
       "bp falling",
       "in shock",
       "bp 50",
       "bp 60",
       "bp 70",
       "bp 80",
       "dizzy",
       "dizziness",
       "giddiness",
       "pale",
       "pallor",
       "breathless",
       "sweating",
       "cold sweat",
       "weak pulse",
       "fast pulse",
       "epigastric pain",
       "burning pain",
       "vomiting"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["epi-tender", 2],
   ["black-stool", 3],
   ["pallor", 1]
  ],
  "often": "mild epigastric tenderness at most; ask about melaena"
 }
});
