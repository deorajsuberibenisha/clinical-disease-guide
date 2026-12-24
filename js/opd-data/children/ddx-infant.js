OPD_DATA.add("infantDdx", {
 "infant-colic": {
  "ask": [
   "Cries for hours, mostly in the evening, and well between?",
   "Began in the first weeks, worst at about 6 weeks?",
   "Sucking and gaining well? No fever, green vomit or blood?",
   "How are the parents coping? Never shake a baby."
  ],
  "weights": {"abdominal-pain": 2.4, "headache": 0.8},
  "page": "infant-colic"
 },
 "newborn-sepsis": {
  "page": "neosepsis-child",
  "look": [
   {"sys": "general", "text": "Sucks poorly, moves little, hot or cold, fast breathing, red navel"}
  ],
  "signs": [
   "not feeding",
   "poor feeding",
   "feeding poorly",
   "not sucking",
   "stopped feeding",
   "stopped sucking",
   "refusing feeds",
   "refusing to feed",
   "refuses to feed",
   "refusal of feeds",
   "not feeding well",
   "feeds less",
   "reduced feeding",
   "not taking feeds",
   "not breastfeeding",
   "sucks poorly",
   "refuses to suck",
   "refusing to suck",
   "not sucking well",
   "does not suck",
   "cold to touch",
   "convulsion",
   "convulsions",
   "fits"
  ],
  "name": "Serious infection in a young baby",
  "short": "Newborn sepsis",
  "ask": [
   "Feeding less than before, or stopped?",
   "Fever, or cold to touch?",
   "Moves less? Fits? Fast breathing?",
   "Waters broken for long, or fever in labour?"
  ],
  "tests": [
   {"test": "rbs", "supports": "Under 45 mg/dL: treat now", "against": ""},
   {"test": "blood-culture", "supports": "Before the antibiotic, if quick", "against": ""},
   {"test": "cbc", "supports": "", "against": "Normal does not exclude it"},
   {"test": "crp", "supports": "Raised", "against": "Can be normal at first"},
   {"test": "urine-re", "supports": "UTI", "against": ""},
   {"test": "csf", "supports": "In hospital", "against": ""}
  ],
  "exam": ["general", "resp-look", "abd-look", "abdomen", "skin", "fontanelle", "neck-stiff"],
  "finds": [
   ["sucks-badly", 3],
   ["moves-touched", 3],
   ["low-temp", 3],
   ["hot-skin", 2],
   ["fits-now", 3],
   ["fast-breathing", 2],
   ["severe-indrawing", 3],
   ["grunting", 3],
   ["navel-red", 2],
   ["font-tense", 2],
   ["weak-cry", 2],
   ["boils", 2],
   ["distended", 2],
   ["drowsy", 2]
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "blood-culture", "when": null}
  ],
  "act": {
   "text": "Any one danger sign in a baby under 2 months: first injections now, keep warm, sugar, refer",
   "words": [
    "not feeding",
    "poor feeding",
    "feeding poorly",
    "not sucking",
    "stopped feeding",
    "stopped sucking",
    "refusing feeds",
    "refusing to feed",
    "refuses to feed",
    "refusal of feeds",
    "not feeding well",
    "feeds less",
    "reduced feeding",
    "not taking feeds",
    "not breastfeeding",
    "sucks poorly",
    "refuses to suck",
    "refusing to suck",
    "not sucking well",
    "does not suck",
    "lethargic",
    "drowsy",
    "convulsion",
    "convulsions",
    "fits",
    "grunting",
    "indrawing",
    "fever",
    "febrile",
    "body hot",
    "hot body",
    "hot to touch",
    "body is hot",
    "cold to touch",
    "cold body",
    "body cold",
    "hypothermia"
   ]
  },
  "sources": ["imnci2025", "guide"],
  "avoid": "Ceftriaxone in a yellow or preterm baby, and paracetamol alone for a fever",
  "treatment": [
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL: 2 mL/kg IV slowly, then a sugar drip; check again in 30 minutes",
     "calc": {"mgPerKg": 2, "maxMg": 12, "per": "dose", "roundTo": 1, "unit": "mL"}
    },
    "note": "Can suck: breastfeed at once. Cannot: 10 mL/kg of breast milk by stomach tube.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "imnci2025"]
   },
   {
    "child": true,
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 mL/kg IV over 10 to 20 minutes, and look again",
     "calc": {"mgPerKg": 10, "maxMg": 60, "per": "bolus", "roundTo": 5, "unit": "mL"}
    },
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {
   "abdominal-pain": 2.2,
   "fever": 4.5,
   "cough": 2.8,
   "sore-throat": 2.4,
   "headache": 2.5,
   "diarrhoea-vomiting": 2.4,
   "urine-symptoms": 1.6,
   "back-pain": 0.8,
   "joint-pain": 1.4,
   "chest-pain": 1.0,
   "breathlessness": 1.7,
   "dizziness": 1.6,
   "rash-itch": 0.9,
   "vaginal-discharge": 0.8
  }
 },
 "volvulus": {
  "signs": [
   "green vomit",
   "green vomiting",
   "vomiting green",
   "vomits green",
   "vomited green",
   "bilious",
   "bile stained",
   "bile in vomit",
   "vomiting bile",
   "vomited bile",
   "greenish vomit",
   "greenish vomiting",
   "volvulus",
   "malrotation"
  ],
  "ask": ["Green vomit? Even once?", "Fed well for days, then suddenly ill?", "Blood in the stool (late)?"],
  "act": {
   "text": "Green vomit in a young baby: a twisted bowel until shown otherwise. No feeds, stomach tube, drip, and a surgeon now",
   "words": [
    "green vomit",
    "green vomiting",
    "vomiting green",
    "vomits green",
    "vomited green",
    "bilious",
    "bile stained",
    "bile in vomit",
    "vomiting bile",
    "vomited bile",
    "greenish vomit",
    "greenish vomiting",
    "volvulus",
    "malrotation"
   ]
  },
  "avoid": "Feeds, and waiting for a scan here",
  "treatment": [
   {
    "child": true,
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 mL/kg IV over 10 to 20 minutes, and look again",
     "calc": {"mgPerKg": 10, "maxMg": 60, "per": "bolus", "roundTo": 5, "unit": "mL"}
    },
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV: 60 mL/kg on the first day of life, 90 on the second, then 100 mL/kg a day; the sum is for 100",
     "calc": {"mgPerKg": 100, "maxMg": 600, "per": "day", "roundTo": 10, "unit": "mL"}
    },
    "note": "After the second day add sodium and potassium. Keep warm, check the RBS every few hours.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "15 mg/kg IV once, then 7.5 mg/kg 12-hourly from the next day",
     "calc": {"mgPerKg": 15, "maxMg": 90, "per": "first dose", "roundTo": 5, "perMl": 5}
    },
    "note": "When the bowel is dying or burst, with ampicillin and gentamicin.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide"]
   }
  ],
  "weights": {"abdominal-pain": 1.8, "diarrhoea-vomiting": 1.3},
  "page": "acute-abdomen-child"
 },
 "newborn-obstruction": {
  "page": "acute-abdomen-child",
  "look": [
   {"sys": "abdomen", "text": "Belly swollen, loops visible; look for the opening of the anus"}
  ],
  "signs": [
   "no meconium",
   "not passed meconium",
   "meconium not passed",
   "has not passed meconium",
   "imperforate anus",
   "no anal opening",
   "no stool since birth",
   "not passed stool since birth"
  ],
  "name": "Blocked bowel from birth",
  "short": "Newborn obstruction",
  "ask": [
   "Green vomit or a swollen belly in the first days?",
   "First stool within 24 to 48 hours of birth?",
   "Much fluid round the baby on the scan in pregnancy?",
   "Choking and froth at the first feeds? The gullet may be closed."
  ],
  "tests": [
   {"test": "xray-abdomen", "supports": "Double bubble, or many wide loops", "against": ""},
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "rft", "supports": "", "against": ""}
  ],
  "exam": ["abd-look", "abdomen", "abd-hear", "rectal", "hernia-scars"],
  "finds": [
   ["distended", 3],
   ["anus-closed", 3],
   ["peristalsis", 2],
   ["tinkling", 2],
   ["tight", 2],
   ["drools", 2],
   ["empty-rectum", 1]
  ],
  "first": [
   {"test": "xray-abdomen", "when": null}
  ],
  "act": {
   "text": "No stool with a swollen belly or vomiting: no feeds, stomach tube, drip, keep warm, refer now",
   "words": [
    "no meconium",
    "not passed meconium",
    "meconium not passed",
    "imperforate anus",
    "no anal opening",
    "no stool since birth",
    "not passed stool since birth"
   ]
  },
  "sources": ["stg2024", "guide", "who-pocket2013"],
  "treatment": [
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV: 60 mL/kg on the first day of life, 90 on the second, then 100 mL/kg a day; the sum is for 100",
     "calc": {"mgPerKg": 100, "maxMg": 600, "per": "day", "roundTo": 10, "unit": "mL"}
    },
    "note": "After the second day add sodium and potassium. Keep warm, check the RBS every few hours.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013"]
   },
   {
    "child": true,
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 mL/kg IV over 10 to 20 minutes, and look again",
     "calc": {"mgPerKg": 10, "maxMg": 60, "per": "bolus", "roundTo": 5, "unit": "mL"}
    },
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"abdominal-pain": 1.4, "diarrhoea-vomiting": 0.8}
 },
 "nec": {
  "page": "nec-child",
  "look": [
   {"sys": "abdomen", "text": "Swollen, shiny or red; blood in the stool"}
  ],
  "signs": ["necrotising enterocolitis", "necrotizing enterocolitis", "nec"],
  "name": "Necrotising enterocolitis (NEC)",
  "short": "NEC",
  "ask": [
   "Born early or small?",
   "Belly fuller, feeds not tolerated, blood in the stool?",
   "Pauses in breathing, floppy?"
  ],
  "tests": [
   {"test": "xray-abdomen", "supports": "Gas in the bowel wall, or free air", "against": ""},
   {"test": "cbc", "supports": "Low platelets", "against": ""},
   {"test": "blood-culture", "supports": "", "against": ""},
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "exam": ["abd-look", "abdomen", "rectal", "general"],
  "finds": [
   ["shiny-red", 3],
   ["distended", 3],
   ["tight", 3],
   ["red-blood", 3],
   ["blood-mucus", 2],
   ["sucks-badly", 2],
   ["drowsy", 2],
   ["low-temp", 1]
  ],
  "first": [
   {"test": "xray-abdomen", "when": null}
  ],
  "act": {
   "text": "Preterm or ill baby with a swollen belly or blood in the stool: stop feeds, stomach tube, drip, first antibiotics, refer now",
   "words": ["necrotising enterocolitis", "necrotizing enterocolitis"],
   "all": [
    ["preterm", "premature", "born early", "low birth weight"],
    ["distension", "distended", "swollen belly", "blood in stool", "bloody stool", "bloody stools"]
   ]
  },
  "sources": ["guide", "imnci2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "15 mg/kg IV once, then 7.5 mg/kg 12-hourly from the next day",
     "calc": {"mgPerKg": 15, "maxMg": 90, "per": "first dose", "roundTo": 5, "perMl": 5}
    },
    "note": "When the bowel is dying or burst, with ampicillin and gentamicin.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV: 60 mL/kg on the first day of life, 90 on the second, then 100 mL/kg a day; the sum is for 100",
     "calc": {"mgPerKg": 100, "maxMg": 600, "per": "day", "roundTo": 10, "unit": "mL"}
    },
    "note": "After the second day add sodium and potassium. Keep warm, check the RBS every few hours.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013"]
   },
   {
    "child": true,
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 mL/kg IV over 10 to 20 minutes, and look again",
     "calc": {"mgPerKg": 10, "maxMg": 60, "per": "bolus", "roundTo": 5, "unit": "mL"}
    },
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"abdominal-pain": 1, "fever": 0.4, "diarrhoea-vomiting": 0.7}
 },
 "pyloric-stenosis": {
  "page": "pyloric-stenosis",
  "look": [
   {"sys": "abdomen", "text": "Waves across the upper belly; olive-sized lump after a feed"}
  ],
  "signs": [
   "projectile",
   "projectile vomiting",
   "projectile vomit",
   "forceful vomiting",
   "vomits forcefully",
   "vomiting forcefully",
   "pyloric stenosis"
  ],
  "name": "Pyloric stenosis",
  "ask": [
   "2 to 8 weeks old, vomits forcefully after every feed, never green?",
   "Hungry again at once?",
   "Fewer wet nappies, small stools, losing weight?",
   "First-born boy, or a parent who had it?"
  ],
  "tests": [
   {
    "test": "ultrasound-abdomen",
    "supports": "Thick, long pylorus",
    "against": "Repeat in a day or two if the vomiting goes on"
   },
   {"test": "rft", "supports": "Low potassium, low chloride", "against": ""},
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "exam": ["abdomen", "abd-look", "hydration", "growth", "fontanelle"],
  "finds": [
   ["olive", 3],
   ["peristalsis", 3],
   ["falling", 2],
   ["no-gain", 2],
   ["sunken", 2],
   ["font-sunken", 2],
   ["mouth-dry", 1]
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": null}
  ],
  "often": "feel for the lump during a feed, or just after a vomit",
  "act": {
   "text": "Possible pyloric stenosis: stop feeds, stomach tube, salts and fluids first, then refer",
   "words": [
    "projectile vomiting",
    "projectile vomit",
    "projectile",
    "vomits forcefully",
    "forceful vomiting",
    "vomiting forcefully"
   ]
  },
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Severe dehydration: 20 mL/kg IV, and look again",
     "calc": {"mgPerKg": 20, "maxMg": 120, "per": "bolus", "roundTo": 5, "unit": "mL"}
    },
    "note": "Then fluids for the day with sugar, sodium and potassium. The blood salts come right before the operation.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV: 60 mL/kg on the first day of life, 90 on the second, then 100 mL/kg a day; the sum is for 100",
     "calc": {"mgPerKg": 100, "maxMg": 600, "per": "day", "roundTo": 10, "unit": "mL"}
    },
    "note": "After the second day add sodium and potassium. Keep warm, check the RBS every few hours.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013"]
   }
  ],
  "short": "Pyloric stenosis",
  "weights": {"abdominal-pain": 1.6, "diarrhoea-vomiting": 1.1}
 },
 "infant-reflux": {
  "page": "infant-reflux",
  "look": [
   {"sys": "general", "text": "Happy and gaining weight"}
  ],
  "name": "Reflux or overfeeding",
  "ask": [
   "Milk comes up without effort, in a happy baby who gains?",
   "Bottle: how much a day? Over 150 mL/kg is too much.",
   "Fed lying flat? How is the baby held at the breast?",
   "Green, bloody or forceful? Then it is not this."
  ],
  "exam": ["growth", "general", "abdomen", "hydration"],
  "finds": [
   ["gaining", 3],
   ["well-between", 1]
  ],
  "often": "a normal examination and good weight gain support it",
  "sources": ["guide"],
  "noFirstLineVerdict": "No medicine. Check the position at the breast, smaller feeds more often if bottle-fed, hold upright after feeds, sleep on the back. No acid medicine for spitting up alone.",
  "short": "Reflux or overfeeding",
  "weights": {"abdominal-pain": 1.7, "cough": 0.8, "diarrhoea-vomiting": 1.6, "breathlessness": 0.4, "dizziness": 0.6}
 },
 "hirschsprung": {
  "page": "hirschsprung-child",
  "look": [
   {"sys": "abdomen", "text": "Swollen; a gush of stool and air after the finger"}
  ],
  "signs": [
   "hirschsprung",
   "hirschsprungs",
   "delayed meconium",
   "delayed passage of meconium",
   "passed meconium late",
   "constipated since birth",
   "constipation since birth"
  ],
  "name": "Hirschsprung disease",
  "ask": [
   "First stool later than 24 to 48 hours after birth?",
   "Swollen belly, few stools since birth?",
   "Now explosive foul stools and fever? The bowel is infected (enterocolitis): refer now."
  ],
  "tests": [
   {"test": "xray-abdomen", "supports": "Wide loops, no gas in the pelvis", "against": ""}
  ],
  "exam": ["abd-look", "abdomen", "rectal"],
  "finds": [
   ["gush", 3],
   ["distended", 3],
   ["empty-rectum", 2],
   ["no-gain", 1]
  ],
  "act": {
   "text": "Swollen belly with explosive stools or fever: possible enterocolitis. No feeds, drip, antibiotics, refer now",
   "words": ["explosive stool", "explosive stools", "explosive foul stools", "explosive diarrhoea"]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "15 mg/kg IV once, then 7.5 mg/kg 12-hourly from the next day",
     "calc": {"mgPerKg": 15, "maxMg": 90, "per": "first dose", "roundTo": 5, "perMl": 5}
    },
    "note": "When the bowel is dying or burst, with ampicillin and gentamicin.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV: 60 mL/kg on the first day of life, 90 on the second, then 100 mL/kg a day; the sum is for 100",
     "calc": {"mgPerKg": 100, "maxMg": 600, "per": "day", "roundTo": 10, "unit": "mL"}
    },
    "note": "After the second day add sodium and potassium. Keep warm, check the RBS every few hours.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013"]
   }
  ],
  "noFirstLineVerdict": "No feeds if blown up; drip, stomach tube, and refer for washouts and a biopsy.",
  "short": "Hirschsprung disease",
  "weights": {"abdominal-pain": 0.9, "diarrhoea-vomiting": 0.5}
 },
 "stuck-hernia": {
  "signs": [
   "groin lump",
   "lump in groin",
   "lump in the groin",
   "groin swelling",
   "swelling in groin",
   "swelling in the groin",
   "swelling of groin",
   "inguinal swelling",
   "inguinal hernia",
   "hernia"
  ],
  "ask": [
   "A lump in the groin or scrotum? Now it stays?",
   "Crying, vomiting, swollen belly?",
   "Born early? It sticks more often."
  ],
  "act": {
   "text": "A groin lump in a crying or vomiting baby: no feeds, pain relief, and a surgeon now",
   "words": ["irreducible hernia", "incarcerated hernia", "strangulated hernia", "obstructed hernia"],
   "all": [
    [
     "groin lump",
     "lump in groin",
     "lump in the groin",
     "groin swelling",
     "swelling in groin",
     "swelling in the groin",
     "swelling of groin",
     "inguinal swelling",
     "inguinal hernia",
     "hernia"
    ],
    [
     "vomiting",
     "vomited",
     "vomits",
     "vomit",
     "crying",
     "cries",
     "tender",
     "painful",
     "red",
     "distended",
     "swollen belly",
     "swollen abdomen"
    ]
   ]
  },
  "sources": ["guide", "who-pocket2013"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "10 mg/kg by mouth every 6 to 8 hours, for pain",
     "calc": {"mgPerKg": 10, "maxMg": 60, "per": "dose", "roundTo": 5, "perMl": 50}
    },
    "note": "Never for a fever alone at this age: a fever here is an infection until shown otherwise. The syrup holds 250 mg in 5 mL.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV: 60 mL/kg on the first day of life, 90 on the second, then 100 mL/kg a day; the sum is for 100",
     "calc": {"mgPerKg": 100, "maxMg": 600, "per": "day", "roundTo": 10, "unit": "mL"}
    },
    "note": "After the second day add sodium and potassium. Keep warm, check the RBS every few hours.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013"]
   }
  ],
  "weights": {"abdominal-pain": 1.6, "diarrhoea-vomiting": 0.6, "urine-symptoms": 0.4},
  "page": "inguinal-hernia-child"
 },
 "testicular-torsion": {
  "ask": ["Hard, dark or swollen scrotum, since when?", "Seen at birth, or new today?"],
  "act": {
   "text": "A hard, dark or swollen scrotum: surgeon now",
   "words": [
    "scrotal swelling",
    "swollen scrotum",
    "dark scrotum",
    "black scrotum",
    "red scrotum",
    "swelling of scrotum",
    "swelling of the scrotum"
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "10 mg/kg by mouth every 6 to 8 hours, for pain",
     "calc": {"mgPerKg": 10, "maxMg": 60, "per": "dose", "roundTo": 5, "perMl": 50}
    },
    "note": "Never for a fever alone at this age: a fever here is an infection until shown otherwise. The syrup holds 250 mg in 5 mL.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Surgeon now. Treat the pain.",
  "weights": {"abdominal-pain": 0.8, "urine-symptoms": 0.4},
  "page": "acute-scrotum-child"
 },
 "uti": {
  "name": "Urine infection",
  "short": "UTI",
  "ask": [
   "Fever, poor feeding, vomiting, or yellow for long?",
   "A boy with a weak stream? The outflow may be blocked."
  ],
  "tests": [
   {"test": "urine-re", "supports": "Clean catch or catheter, not a bag", "against": ""},
   {"test": "urine-culture", "supports": "Before the antibiotic", "against": ""},
   {"test": "blood-culture", "supports": "", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Wide kidneys", "against": ""}
  ],
  "finds": [
   ["bladder", 2],
   ["loin-mass", 2],
   ["jaundice", 1],
   ["sucks-badly", 1]
  ],
  "sources": ["guide", "imnci2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   }
  ],
  "noFirstLineVerdict": "At this age a urine infection is treated as sepsis: injections, and refer.",
  "weights": {"abdominal-pain": 1, "fever": 2, "diarrhoea-vomiting": 0.8, "urine-symptoms": 1.8, "vaginal-discharge": 0.5},
  "page": "uti-child"
 },
 "milk-allergy": {
  "ask": [
   "Streaks of blood or mucus in the stool, in a well baby?",
   "Formula, or the mother takes much milk?",
   "Eczema?"
  ],
  "weights": {"abdominal-pain": 0.9, "diarrhoea-vomiting": 1.0},
  "page": "cows-milk-allergy"
 },
 "injury-abuse": {
  "page": "child-abuse",
  "look": [
   {"sys": "skin", "text": "Any bruise; full fontanelle; the mouth and behind the ears"}
  ],
  "name": "Injury or shaking",
  "short": "Injury or shaking",
  "ask": [
   "A fall? A baby this young does not roll or crawl.",
   "Any bruise at this age needs an explanation.",
   "Is a parent at the end of their strength?"
  ],
  "tests": [
   {"test": "ct-head", "supports": "Bleeding, if drowsy or fitting", "against": ""},
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "xray-joint", "supports": "Old and new fractures", "against": ""}
  ],
  "exam": ["general", "skin", "fontanelle", "head-scalp", "limb", "abdomen"],
  "finds": [
   ["injuries-odd", 3],
   ["bruises", 3],
   ["burn-cig", 3],
   ["font-tense", 3],
   ["bruise-ages", 3],
   ["drowsy", 2],
   ["belt-bruise", 2]
  ],
  "often": "undress the baby and look at all the skin, the mouth and the ears",
  "act": {
   "text": "A bruise or an injury that does not fit in a young baby: admit, keep the baby safe, tell the senior doctor today",
   "words": ["bruise", "bruises", "shaken", "shaking the baby", "injury"]
  },
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Admit and keep safe. Call the senior doctor and the child protection contact.",
  "weights": {
   "abdominal-pain": 0.8,
   "headache": 1.3,
   "back-pain": 0.5,
   "joint-pain": 1.0,
   "chest-pain": 0.5,
   "dizziness": 0.6,
   "rash-itch": 0.4,
   "vaginal-discharge": 0.3
  }
 },
 "meningitis-encephalitis": {
  "name": "Meningitis",
  "short": "Meningitis",
  "ask": [
   "Irritable when picked up, quiet when left alone?",
   "A high-pitched cry, fits, staring, or stops breathing?",
   "Feeding poorly?",
   "Mother with fever, or waters broken for over 18 hours?"
  ],
  "tests": [
   {
    "test": "csf",
    "supports": "White cells, low sugar, germs",
    "against": "Done at the hospital, after the first dose if the baby is ill"
   },
   {"test": "blood-culture", "supports": "", "against": ""},
   {"test": "rbs", "supports": "Low sugar causes fits", "against": ""}
  ],
  "exam": ["general", "cns", "neck-stiff", "fontanelle", "motor"],
  "finds": [
   ["font-tense", 3],
   ["font-bulge", 3],
   ["weak-cry", 3],
   ["irritable", 3],
   ["fits-now", 3],
   ["floppy", 2],
   ["sucks-badly", 2],
   ["moves-touched", 2],
   ["drowsy", 2]
  ],
  "look": [
   {"sys": "cns", "text": "Bulging soft spot, high-pitched cry, floppy or stiff; the neck is usually soft"}
  ],
  "often": "the neck is soft: go by the cry, the feeding and the soft spot",
  "act": {
   "text": "Possible meningitis in a baby: first injections now, check the sugar, treat fits, keep warm, refer now",
   "words": [
    "bulging fontanelle",
    "bulging fontanel",
    "fontanelle bulging",
    "high pitched cry",
    "irritable when handled",
    "irritable when picked up",
    "arching of back",
    "arching back",
    "stiff neck",
    "neck stiffness",
    "meningitis",
    "fits",
    "fit",
    "fitting",
    "convulsion",
    "convulsions",
    "seizure",
    "seizures",
    "had a fit",
    "jerking of limbs",
    "jerking movements",
    "febrile convulsion",
    "febrile seizure",
    "febrile fit"
   ]
  },
  "avoid": "Waiting for a lumbar puncture before the first injections; steroids at this age",
  "sources": ["imnci2025", "stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL: 2 mL/kg IV slowly, then a sugar drip; check again in 30 minutes",
     "calc": {"mgPerKg": 2, "maxMg": 12, "per": "dose", "roundTo": 1, "unit": "mL"}
    },
    "note": "Can suck: breastfeed at once. Cannot: 10 mL/kg of breast milk by stomach tube.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "imnci2025"]
   }
  ],
  "weights": {"fever": 2.2, "headache": 2.5, "diarrhoea-vomiting": 0.7, "dizziness": 1.0},
  "page": "meningitis-child"
 },
 "newborn-local-infection": {
  "page": "neolocal-child",
  "name": "Navel, skin or eye infection",
  "short": "Navel, skin or eye",
  "ask": [
   "Navel red, or draining pus? Redness spreading to the belly?",
   "Pus spots: how many? More than 10 is serious.",
   "Sticky, swollen eyes in the first month?",
   "Anything put on the cord?",
   "Still feeds well?"
  ],
  "tests": [
   {"test": "pus-swab", "supports": "The germ", "against": ""},
   {"test": "blood-culture", "supports": "If any danger sign", "against": ""}
  ],
  "exam": ["abd-look", "skin", "eyes", "mouth-ears"],
  "finds": [
   ["navel-red", 3],
   ["pus-spots", 3],
   ["boils", 3],
   ["lid-swollen", 2],
   ["golden", 2]
  ],
  "look": [
   {"sys": "skin", "text": "Navel, folds, scalp and eyelids"}
  ],
  "signs": [
   "pus from navel",
   "pus from the navel",
   "pus from umbilicus",
   "red navel",
   "umbilical discharge",
   "discharge from umbilicus",
   "discharge from navel",
   "pus spots",
   "pustules",
   "skin pustules"
  ],
  "avoid": "Ash, oil, powder or butter on the cord",
  "sources": ["imnci2025", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "25 mg/kg by mouth twice daily for 5 days",
     "calc": {"mgPerKg": 25, "maxMg": 150, "per": "dose", "roundTo": 5, "perMl": 25}
    },
    "note": "Only a baby who feeds well and has no danger sign. See again in 2 days.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "guide"]
   }
  ],
  "weights": {"fever": 1.4, "back-pain": 0.8, "rash-itch": 1.6}
 },
 "viral-uri-bronchitis": {
  "name": "Cold (blocked nose)",
  "short": "Cold",
  "ask": [
   "Blocked nose and noisy feeds, but still feeds?",
   "Others at home with a cold?",
   "Breaths 60 or more, or stops breathing? That is not a cold."
  ],
  "finds": [
   ["crackles-coarse", 1]
  ],
  "look": [
   {"sys": "ent", "text": "Blocked nose, clear chest, feeds well"}
  ],
  "often": "the chest is clear and the baby feeds well",
  "avoid": "Cough syrup, vapour rub and nose sprays",
  "sources": ["guide", "imnci2025"],
  "noFirstLineVerdict": "No medicine. Clear the nose with salt-water drops, give small feeds often. With a fever, treat as a serious infection until it is excluded.",
  "weights": {"fever": 1.1, "cough": 2.2, "sore-throat": 0.9, "breathlessness": 1.0},
  "page": "urti-child"
 },
 "too-warm": {
  "page": "febinfant-child",
  "name": "Wrapped too warmly",
  "short": "Too warm",
  "ask": [
   "How many layers? Beside a heater or bukhari?",
   "Feeds well, and wakes for feeds?",
   "Fewer feeds and less urine? A dry baby also gets hot."
  ],
  "tests": [
   {"test": "urine-re", "supports": "", "against": ""}
  ],
  "exam": ["general", "hydration"],
  "finds": [
   ["mouth-dry", 1]
  ],
  "look": [
   {"sys": "general", "text": "Well baby, warm hands and feet"}
  ],
  "sources": ["guide", "imnci2025"],
  "noFirstLineVerdict": "Take off a layer, move away from the heater, breastfeed, and measure again after 30 minutes. If it is still 37.5 °C or more, treat as an infection.",
  "weights": {"fever": 1}
 },
 "vaccine-fever": {
  "ask": ["Vaccines at 6 weeks within the last 2 days?", "Feeds well, no danger sign?"],
  "finds": [
   ["drip-site", 2]
  ],
  "sources": ["guide", "imnci2025"],
  "noFirstLineVerdict": "Examine fully and test the urine first: under 2 months a fever is an infection until shown otherwise. See again the same day.",
  "weights": {"fever": 0.5},
  "page": "aefi"
 },
 "dengue": {
  "exam": ["general", "skin", "abdomen", "mouth-ears"],
  "ask": [
   "Mother with fever in the last days of pregnancy, or at the birth?",
   "South, or dengue nearby?",
   "Bleeding, spots, swollen belly?"
  ],
  "sources": ["guide"],
  "noFirstLineVerdict": "Always in hospital: at this age it looks like newborn sepsis, and is treated as both.",
  "weights": {"fever": 0.5},
  "page": "dengue-child"
 },
 "septic-arthritis": {
  "ask": [
   "Does not move one arm or leg?",
   "Cries on nappy change?",
   "A drip, a vein cut, or a skin or navel infection before?"
  ],
  "finds": [
   ["cannot-move", 3],
   ["swollen-one", 3],
   ["passive-less", 3],
   ["very-tender", 2]
  ],
  "look": [
   {"sys": "msk", "text": "One limb lies still; it hurts when moved"}
  ],
  "act": {
   "text": "A baby who does not move one limb: possible pus in a joint. First injections, and refer today",
   "words": [
    "not walking",
    "refuses to walk",
    "refusing to walk",
    "will not walk",
    "unable to walk",
    "not able to walk",
    "not bearing weight",
    "cannot walk",
    "limping",
    "limp",
    "not moving leg",
    "not moving the leg",
    "not moving arm",
    "not moving the arm",
    "not using arm",
    "not using the arm",
    "not using leg",
    "not moving limb",
    "not moving one arm",
    "not moving one leg",
    "not moving right arm",
    "not moving left arm",
    "not moving right leg",
    "not moving left leg"
   ],
   "unless": [
    "since birth",
    "from birth",
    "after birth",
    "not moving arm since birth",
    "not moving arm from birth",
    "not moving hand since birth",
    "not moving hand from birth",
    "not moving leg since birth",
    "not moving leg from birth",
    "not moving limb since birth",
    "not moving limb from birth",
    "not moving right arm since birth",
    "not moving right arm from birth",
    "not moving left arm since birth",
    "not moving left arm from birth",
    "not moving right leg since birth",
    "not moving right leg from birth",
    "not moving left leg since birth",
    "not moving left leg from birth",
    "not moving one arm since birth",
    "not moving one arm from birth",
    "not using arm since birth",
    "not using arm from birth",
    "not using hand since birth",
    "not using hand from birth",
    "not using leg since birth",
    "not using leg from birth",
    "not using limb since birth",
    "not using limb from birth",
    "not using right arm since birth",
    "not using right arm from birth",
    "not using left arm since birth",
    "not using left arm from birth",
    "not using right leg since birth",
    "not using right leg from birth",
    "not using left leg since birth",
    "not using left leg from birth",
    "not using one arm since birth",
    "not using one arm from birth"
   ],
   "more": [
    {
     "text": "A baby who does not move one limb and is hot or feeds less: possible pus in a joint. First injections, and refer today",
     "words": [],
     "all": [
      [
       "not moving arm",
       "not moving leg",
       "not moving hand",
       "not moving limb",
       "does not move arm",
       "does not move leg",
       "not using arm",
       "not using hand",
       "refuses to move arm",
       "not moving right arm",
       "not moving left arm",
       "not moving right leg",
       "not moving left leg",
       "cries on moving",
       "cries when moved",
       "cries on touching",
       "pain on moving",
       "cannot move"
      ],
      [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     ]
    }
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IV: 12-hourly in the first week of life, 8-hourly after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5}
    },
    "note": "First dose, then refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in kidney impairment: use with care."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"fever": 0.8, "joint-pain": 2.0},
  "page": "bonejoint-child"
 },
 "pneumonia": {
  "name": "Pneumonia in a young baby",
  "short": "Pneumonia",
  "ask": [
   "Breaths in one full minute: 60 or more, counted twice?",
   "Feeds less, or stopped?",
   "Any pause in the breathing, or blue lips?",
   "Waters broken early, or fever in labour? Was the baby born through green water?"
  ],
  "tests": [
   {"test": "cxr", "supports": "White patches", "against": "Early on it can be normal"},
   {"test": "blood-culture", "supports": "", "against": ""},
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "exam": ["general", "resp-look", "chest"],
  "finds": [
   ["fast-breathing", 3],
   ["severe-indrawing", 3],
   ["grunting", 3],
   ["flaring", 3],
   ["crackles-one", 2],
   ["sucks-badly", 2],
   ["blue-lips", 2]
  ],
  "look": [
   {"sys": "resp", "text": "60 breaths or more, severe indrawing, grunting, flaring"}
  ],
  "act": {
   "text": "Fast or hard breathing in a baby under 2 months: oxygen, first injections now, keep warm, refer",
   "words": [
    "fast breathing",
    "rapid breathing",
    "difficulty breathing",
    "difficulty in breathing",
    "grunting",
    "indrawing",
    "chest indrawing",
    "breathless",
    "breathlessness",
    "shortness of breath",
    "stops breathing",
    "stopped breathing",
    "apnoea",
    "apnea",
    "turned blue",
    "turns blue",
    "blue lips",
    "blue spell",
    "blue spells",
    "cyanosis",
    "cyanosed",
    "bluish lips"
   ]
  },
  "avoid": "Syrup and sending home; water by spoon while breathing fast",
  "sources": ["imnci2025", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL: 2 mL/kg IV slowly, then a sugar drip; check again in 30 minutes",
     "calc": {"mgPerKg": 2, "maxMg": 12, "per": "dose", "roundTo": 1, "unit": "mL"}
    },
    "note": "Can suck: breastfeed at once. Cannot: 10 mL/kg of breast milk by stomach tube.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "imnci2025"]
   }
  ],
  "weights": {"cough": 2.4, "chest-pain": 0.9, "breathlessness": 1.8},
  "page": "pneumonia-child"
 },
 "bronchiolitis": {
  "ask": [
   "A cold first, then cough and fast breathing?",
   "Any pause in the breathing? It can be the only sign at this age.",
   "How much of the usual feeds?",
   "Others at home with a cold?"
  ],
  "tests": [
   {"test": "cxr", "supports": "If very ill", "against": ""}
  ],
  "act": {
   "text": "Bronchiolitis under 3 months can stop the breathing: oxygen if SpO₂ is below 90%, and admit",
   "words": [
    "stops breathing",
    "stopped breathing",
    "apnoea",
    "apnea",
    "turned blue",
    "turns blue",
    "blue lips",
    "blue spell",
    "blue spells",
    "cyanosis",
    "cyanosed",
    "bluish lips",
    "fast breathing",
    "rapid breathing",
    "difficulty breathing",
    "difficulty in breathing",
    "grunting",
    "indrawing",
    "chest indrawing",
    "breathless",
    "breathlessness",
    "shortness of breath",
    "not feeding",
    "poor feeding",
    "feeding poorly",
    "not sucking",
    "stopped feeding",
    "stopped sucking",
    "refusing feeds",
    "refusing to feed",
    "refuses to feed",
    "refusal of feeds",
    "not feeding well",
    "feeds less",
    "reduced feeding",
    "not taking feeds",
    "not breastfeeding",
    "sucks poorly",
    "refuses to suck",
    "refusing to suck",
    "not sucking well",
    "does not suck",
    "wheeze",
    "wheezing",
    "bronchiolitis"
   ],
   "only": {
    "words": ["cough", "coughing", "whoop", "runny nose", "blocked nose", "cold", "wheeze", "wheezing", "bronchiolitis"]
   }
  },
  "avoid": "Salbutamol, steroids, and cough syrup",
  "sources": ["guide"],
  "noFirstLineVerdict": "Admit: oxygen, clear the nose, small feeds often or by tube, and watch for pauses in the breathing. With a fever, treat as a serious infection as well.",
  "weights": {"cough": 1.8, "breathlessness": 1.4},
  "page": "bronchiolitis-child"
 },
 "pertussis": {
  "ask": [
   "Coughing bouts, going red or blue, or pauses in the breathing? A small baby may never whoop.",
   "Someone at home with a cough for weeks?",
   "First vaccines at 6 weeks given?"
  ],
  "act": {
   "text": "Possible whooping cough in a baby: admit, watch the breathing, and tell the health officer today",
   "words": [
    "whoop",
    "whooping",
    "whooping cough",
    "paroxysmal",
    "paroxysms",
    "bouts of cough",
    "bouts of coughing",
    "coughing bouts",
    "cough in bouts",
    "vomits after cough",
    "vomiting after cough",
    "vomits after coughing",
    "vomiting after coughing",
    "post tussive",
    "turns red with cough",
    "turns blue with cough",
    "stops breathing",
    "stopped breathing",
    "apnoea",
    "apnea",
    "turned blue",
    "turns blue",
    "blue lips",
    "blue spell",
    "blue spells",
    "cyanosis",
    "cyanosed",
    "bluish lips"
   ],
   "only": {
    "words": ["cough", "coughing", "whoop", "whooping"]
   }
  },
  "avoid": "Cotrimoxazole and erythromycin at this age; cough syrup",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AZITHROMYCIN",
    "formulation": "Azithromycin 500 mg injection IV",
    "classes": ["macrolide"],
    "role": "first-line",
    "dose": {
     "text": "10 mg/kg IV over 1 hour, once daily for 5 days",
     "calc": {"mgPerKg": 10, "maxMg": 60, "per": "day", "roundTo": 1}
    },
    "note": "The only safe choice at this age, in hospital. Ask the pharmacy for the syrup.",
    "link": "#/drug/azithromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"cough": 1.3, "breathlessness": 0.6, "dizziness": 0.6},
  "page": "pertussis"
 },
 "heart-failure": {
  "page": "chd-child",
  "name": "Heart defect or heart failure",
  "short": "Heart defect",
  "ask": [
   "Sweats, tires or stops while feeding?",
   "Blue lips or tongue, also at rest, and oxygen does not help?",
   "Day 3 to 14: suddenly grey, cold, weak leg pulses?",
   "Not back to birth weight by 2 weeks?"
  ],
  "look": [
   {
    "sys": "cvs",
    "text": "Murmur, big liver, weak femoral pulses, blue tongue; SpO₂ of the right hand and a foot"
   }
  ],
  "act": {
   "text": "Blue tongue, grey, or too breathless to feed: possible heart defect. Warmth, sugar, a little oxygen (aim for 75 to 85% if it does not rise), refer now; ring first, so that the medicine that keeps the duct open is ready",
   "words": [
    "sweating with feeds",
    "sweats with feeds",
    "sweats while feeding",
    "sweating while feeding",
    "sweating on feeding",
    "tires while feeding",
    "stops while feeding",
    "breathless on feeding",
    "breathless while feeding",
    "stops breathing",
    "stopped breathing",
    "apnoea",
    "apnea",
    "turned blue",
    "turns blue",
    "blue lips",
    "blue spell",
    "blue spells",
    "cyanosis",
    "cyanosed",
    "bluish lips",
    "blue tongue",
    "blue baby",
    "blue",
    "grey"
   ],
   "unless": ["now normal", "now well", "in sleep only", "blue with cough"]
  },
  "avoid": "Large or fast drips",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "FUROSEMIDE",
    "formulation": "Furosemide 10mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "1 mg/kg IV slowly",
     "calc": {"mgPerKg": 1, "maxMg": 6, "per": "dose", "roundTo": 0.5, "perMl": 10}
    },
    "note": "After talking to the hospital.",
    "link": "#/drug/furosemide",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"cough": 1, "chest-pain": 0.6, "breathlessness": 1.0, "dizziness": 0.7}
 },
 "laryngomalacia": {
  "page": "laryngomalacia",
  "name": "Soft voice box (laryngomalacia)",
  "short": "Laryngomalacia",
  "ask": [
   "A crowing noise on breathing in since the first weeks?",
   "Worse on the back, on crying and on feeding, better on the tummy?",
   "Gains weight? No blue spells?"
  ],
  "tests": [
   {"test": "cxr", "supports": "Only if unsure", "against": ""}
  ],
  "exam": ["general", "growth", "resp-look", "chest"],
  "finds": [
   ["stridor", 3],
   ["gaining", 1]
  ],
  "look": [
   {"sys": "resp", "text": "Noise on breathing in that changes with the position; well and gaining"}
  ],
  "sources": ["guide"],
  "noFirstLineVerdict": "If the baby feeds, grows and stays pink: explain, feed upright, and see again each month; it goes by 1 to 2 years. Blue spells, poor weight or hard breathing: refer to ENT.",
  "weights": {"cough": 0.9, "breathlessness": 0.7}
 },
 "oral-candidiasis": {
  "ask": [
   "White patches on the tongue and cheeks that do not wipe off?",
   "Fusses or lets go of the breast?",
   "Mother's nipples sore, shiny or itchy?",
   "Nappy rash too?"
  ],
  "tests": [
   {"test": "rbs", "supports": "Only if the baby feeds poorly", "against": ""}
  ],
  "look": [
   {"sys": "ent", "text": "White patches on the cheeks and gums; a white tongue alone is often milk"}
  ],
  "avoid": "Honey, gentian violet and rubbing hard",
  "sources": ["imnci2025", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "NYSTATIN",
    "formulation": "Nystatin 500,000IU Immediate-release tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Paint the mouth 4 times daily for 7 days, after food or feeds", "calc": null},
    "note": "Crush 4 tablets into 10 mL of glycerin (IMNCI). First clean the mouth with a cloth wet with salt water. A breastfeeding mother treats her nipples too.",
    "link": "#/drug/nystatin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"sore-throat": 2},
  "page": "oral-candidiasis"
 },
 "mouth-ulcers": {
  "name": "Herpes infection of the newborn",
  "short": "Newborn herpes",
  "ask": [
   "Blisters on the mouth, skin or eyes in the first 4 weeks?",
   "Mother with sores at the birth, or a cold sore on someone who kisses the baby?",
   "Fits, fever, bleeding, drowsy?"
  ],
  "tests": [
   {"test": "csf", "supports": "In hospital", "against": ""}
  ],
  "look": [
   {"sys": "skin", "text": "Small grouped blisters on the mouth, eyes, scalp or skin"}
  ],
  "act": {
   "text": "Blisters in or round the mouth of a newborn: possible herpes. Refer today for treatment through a vein, even if the baby looks well",
   "words": ["blisters", "blister", "vesicles", "herpes", "cold sore"]
  },
  "avoid": "Ointment and waiting",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer today: the treatment is an antiviral through a vein for 2 to 3 weeks.",
  "weights": {"sore-throat": 0.5},
  "page": "stomatitis"
 },
 "tetanus": {
  "page": "tetanus-child",
  "name": "Tetanus of the newborn",
  "short": "Newborn tetanus",
  "ask": [
   "Sucked well for 2 days or more, then could not open the mouth?",
   "Stiff body, spasms on touch, light or noise?",
   "Cord cut or dressed with something unclean? Mother vaccinated?"
  ],
  "tests": [
   {"test": "rbs", "supports": "Low sugar", "against": ""},
   {"test": "csf", "supports": "Meningitis looks similar", "against": ""}
  ],
  "finds": [
   ["trismus", 3],
   ["rigid-tone", 3],
   ["clear-between", 3],
   ["fits-now", 2],
   ["navel-red", 2]
  ],
  "look": [
   {"sys": "cns", "text": "Jaw shut, stiff body, spasms when touched; look at the navel"}
  ],
  "act": {
   "text": "A newborn who sucked and now cannot open the mouth, or goes stiff on touch: tetanus. Quiet dark room, no feeds by mouth, refer now, notify",
   "words": [
    "cannot open mouth",
    "unable to open mouth",
    "jaw stiff",
    "locked jaw",
    "lockjaw",
    "stiff body",
    "body stiff",
    "spasms",
    "stiffness"
   ]
  },
  "avoid": "Bright light, noise and handling",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "15 mg/kg IV once, then 7.5 mg/kg 12-hourly from the next day",
     "calc": {"mgPerKg": 15, "maxMg": 90, "per": "first dose", "roundTo": 5, "perMl": 5}
    },
    "note": "When the bowel is dying or burst, with ampicillin and gentamicin.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide"]
   }
  ],
  "weights": {"sore-throat": 0.5, "dizziness": 0.3}
 },
 "hydrocephalus": {
  "name": "Hydrocephalus",
  "short": "Hydrocephalus",
  "ask": [
   "Head growing fast? Clothes over the head tight?",
   "Eyes that look down, vomiting, sleepy?",
   "Born early, bleeding in the brain, meningitis, or a lump on the back?"
  ],
  "tests": [],
  "act": {
   "text": "Bulging soft spot or a fast-growing head: with fever or poor feeding treat as meningitis now; without, refer today for a scan of the head",
   "words": [
    "large head",
    "big head",
    "head getting bigger",
    "head growing",
    "enlarging head",
    "increasing head size",
    "bulging fontanelle",
    "bulging fontanel",
    "bulging soft spot",
    "swollen soft spot",
    "sunset eyes",
    "eyes looking down"
   ]
  },
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer today: a scan through the soft spot, then the neurosurgeon.",
  "weights": {"headache": 1.2},
  "page": "hydrocephalus-child"
 },
 "gastroenteritis": {
  "ask": [
   "More watery than usual, many times a day?",
   "Breast, formula or bottle? Water used?",
   "Feeds as usual? Passes urine 6 times a day?",
   "Blood in the stool? Refer."
  ],
  "tests": [
   {"test": "rbs", "supports": "Feeding poorly or drowsy", "against": ""}
  ],
  "exam": ["general", "hydration", "fontanelle", "abdomen", "growth"],
  "look": [
   {"sys": "abdomen", "text": "Eyes, skin pinch, soft spot, weight against the last one"}
  ],
  "act": {
   "text": "Loose stools in a baby under 2 months with sunken eyes, slow skin pinch, blood, or poor feeding: fluids now, and refer today with ORS on the way",
   "words": [
    "blood in stool",
    "blood in stools",
    "blood in the stool",
    "bloody stool",
    "bloody stools",
    "blood and mucus",
    "mucus in stool",
    "not feeding",
    "poor feeding",
    "feeding poorly",
    "not sucking",
    "stopped feeding",
    "stopped sucking",
    "refusing feeds",
    "refusing to feed",
    "refuses to feed",
    "refusal of feeds",
    "not feeding well",
    "feeds less",
    "reduced feeding",
    "not taking feeds",
    "not breastfeeding",
    "sucks poorly",
    "refuses to suck",
    "refusing to suck",
    "not sucking well",
    "does not suck",
    "sunken eyes",
    "not passing urine",
    "no urine",
    "lethargic",
    "drowsy"
   ],
   "only": {
    "complaints": ["diarrhoea-vomiting"],
    "words": [
     "loose stool",
     "loose stools",
     "loose motion",
     "watery stool",
     "watery stools",
     "diarrhoea",
     "diarrhea",
     "blood in stool",
     "bloody stool"
    ]
   }
  },
  "avoid": "Zinc at this age, water, stopping the breast, and any medicine to stop the stool",
  "sources": ["imnci2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {
     "text": "Breastfeed more often and longer; then small sips of ORS after each loose stool, 50 to 100 mL",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "By cup and spoon.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Severe dehydration: 30 mL/kg IV in 30 minutes, then 70 mL/kg in 2½ hours. Under 1 year: 30 mL/kg in 1 hour, then 70 mL/kg in 5 hours (plan C)",
     "calc": {
      "parts": [
       {"say": "first", "mgPerKg": 30, "maxMg": 1500, "roundTo": 10},
       {"say": "then", "mgPerKg": 70, "maxMg": 3500, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Repeat the first part once if the radial pulse is still very weak. Look again every 1 to 2 hours, and give ORS as soon as the child can drink. Not this fast in severe malnutrition.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "who-pocket2013"]
   }
  ],
  "weights": {"diarrhoea-vomiting": 1.6, "urine-symptoms": 0.5},
  "page": "ge-child"
 },
 "normal-stools": {
  "page": "breastfeeding",
  "name": "Normal breast-milk stools",
  "short": "Normal stools",
  "ask": [
   "Only the breast, yellow seedy stools after most feeds, from the first weeks?",
   "Feeds well, gains weight, passes urine 6 or more times a day?"
  ],
  "tests": [],
  "exam": ["general", "growth", "hydration", "abdomen"],
  "finds": [
   ["gaining", 3]
  ],
  "look": [
   {"sys": "general", "text": "Bright, moist mouth, weight going up"}
  ],
  "often": "the examination and the weight are normal",
  "avoid": "ORS, zinc and stopping the breast",
  "sources": ["guide"],
  "noFirstLineVerdict": "Explain: up to 10 loose yellow stools a day are normal on breast milk. Weigh again in 1 week.",
  "weights": {"diarrhoea-vomiting": 1.4}
 },
 "urethral-valves": {
  "ask": [
   "A boy: weak stream or dribbling?",
   "Swollen kidneys on the scan before birth?",
   "Feeds poorly, vomits, does not grow?"
  ],
  "act": {
   "text": "A baby boy with a weak stream, dribbling or a bladder you can feel: valves until shown otherwise. Kidney function and ultrasound now, refer today",
   "words": [
    "weak stream",
    "poor stream",
    "dribbling",
    "dribbles",
    "dribbling of urine",
    "strains to pass urine",
    "straining to pass urine",
    "thin stream",
    "bladder"
   ]
  },
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer today: a small feeding tube as a catheter, then the surgeon.",
  "weights": {"urine-symptoms": 1},
  "page": "posterior-urethral-valves"
 },
 "urate-stain": {
  "page": "newborn-examination",
  "name": "Pink stain in the nappy (urate crystals)",
  "short": "Pink nappy stain",
  "ask": ["Orange-pink powder in the first week?", "Feeds 8 or more times a day? Weight loss under 10%?"],
  "tests": [
   {"test": "urine-re", "supports": "No red cells", "against": ""}
  ],
  "exam": ["general", "growth", "hydration"],
  "finds": [
   ["gaining", 2]
  ],
  "look": [
   {"sys": "general", "text": "A well baby; weigh"}
  ],
  "often": "the baby is well",
  "avoid": "Water",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Harmless: the baby needs more milk. Watch a feed and weigh again in 2 days.",
  "weights": {"urine-symptoms": 1}
 },
 "dry-baby": {
  "page": "feeding-difficulties-child",
  "name": "Too little milk (dry baby)",
  "short": "Too little milk",
  "ask": [
   "Wet nappies: fewer than 6 a day after day 5?",
   "How often at the breast? Swallows heard?",
   "Weight against the birth weight?"
  ],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "rft", "supports": "High sodium when weight loss is over 10%", "against": ""}
  ],
  "exam": ["general", "growth", "hydration", "fontanelle", "mouth-ears"],
  "finds": [
   ["mouth-dry", 3],
   ["font-sunken", 3],
   ["no-gain", 3],
   ["sunken", 2],
   ["sucks-badly", 2]
  ],
  "look": [
   {"sys": "general", "text": "Weight, mouth, soft spot; watch a feed"}
  ],
  "act": {
   "text": "No wet nappy for 12 hours, or over 10% lighter than at birth: check sugar and sodium, and admit",
   "words": ["no urine", "not passing urine", "not passed urine", "no wet nappy", "less urine", "little urine"]
  },
  "avoid": "Water and sugar water",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Help the mother with the hold and feed every 2 to 3 hours; top up by cup with her own milk. Weigh again tomorrow.",
  "weights": {"urine-symptoms": 1.2}
 },
 "spina-bifida": {
  "page": "sacral-dimple",
  "name": "Open or hidden spine defect (spina bifida)",
  "short": "Spine defect",
  "ask": [
   "Swelling or sac in the middle line? Skin over it, or does it leak?",
   "Moves both legs? Passes urine in a stream, or dribbles?",
   "Head growing fast?"
  ],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "Kidneys and bladder", "against": ""}
  ],
  "exam": ["general", "back", "motor", "fontanelle", "abdomen", "rectal"],
  "finds": [
   ["legs-weak", 3],
   ["head-large", 2],
   ["anal-tone", 2],
   ["bladder", 2]
  ],
  "look": [
   {
    "sys": "msk",
    "text": "Sac, tuft of hair, red mark or fat lump in the middle line; leg movement, anus, head size"
   }
  ],
  "act": {
   "text": "A sac or swelling in the middle of the back: cover with a clean wet dressing, lie on the tummy, no latex, refer today; if it leaks, first injections now",
   "words": [
    "swelling on back",
    "lump on back",
    "swelling on the back",
    "lump on the back",
    "swelling over back",
    "cyst on back",
    "sac on back",
    "spina bifida",
    "meningocele"
   ]
  },
  "avoid": "A needle into the swelling",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer: ultrasound of the spine before 3 months, and the neurosurgeon.",
  "weights": {"back-pain": 2.2}
 },
 "simple-dimple": {
  "page": "sacral-dimple",
  "name": "Simple dimple",
  "short": "Simple dimple",
  "ask": [
   "Within 2.5 cm of the anus, less than 5 mm wide, you can see its floor?",
   "No hair, red mark or lump beside it?"
  ],
  "tests": [],
  "exam": ["general", "back", "motor"],
  "look": [
   {"sys": "msk", "text": "Measure the distance to the anus; see the floor"}
  ],
  "often": "the baby is well and moves both legs",
  "avoid": "Probing the hole",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Harmless: nothing to do. Higher, deeper, wider, or with hair or a mark: ultrasound of the spine before 3 months.",
  "weights": {"back-pain": 1.6}
 },
 "limb-fracture": {
  "page": "birth-injury",
  "name": "Broken bone from birth",
  "short": "Birth fracture",
  "ask": ["Hard birth, breech, a big baby, stuck shoulders?", "Not from birth, or no story? Think of harm."],
  "tests": [
   {"test": "xray-joint", "supports": "Collar bone, arm or thigh", "against": ""}
  ],
  "exam": ["general", "limb", "motor"],
  "finds": [
   ["bone-tender", 3],
   ["deformity", 2],
   ["crepitus", 2]
  ],
  "look": [
   {"sys": "msk", "text": "Feel the collar bones, arms and thighs"}
  ],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "10 mg/kg by mouth every 6 to 8 hours, for pain",
     "calc": {"mgPerKg": 10, "maxMg": 60, "per": "dose", "roundTo": 5, "perMl": 50}
    },
    "note": "Never for a fever alone at this age: a fever here is an infection until shown otherwise. The syrup holds 250 mg in 5 mL.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Collar bone: pin the sleeve to the vest for 2 weeks. Arm or thigh: splint, and the bone surgeon.",
  "weights": {"joint-pain": 1.2}
 },
 "birth-nerve": {
  "page": "neonatal-brachial-plexus-palsy",
  "name": "Weak arm from birth (nerve injury)",
  "short": "Birth nerve injury",
  "ask": ["Arm hangs still, turned in, since the birth?", "Hand grips? Eyelid droops on that side?"],
  "tests": [
   {"test": "xray-joint", "supports": "Collar bone or arm broken too", "against": ""}
  ],
  "exam": ["general", "motor", "limb", "cranial"],
  "finds": [
   ["arm-root", 3],
   ["floppy", 1],
   ["horner", 2]
  ],
  "look": [
   {"sys": "cns", "text": "Startle: one arm does not lift; grip; breathing"}
  ],
  "avoid": "Pulling on the arm",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Gentle movement of every joint at each nappy change from the second week; see at 4 weeks. No bend at the elbow by 3 months: refer to a surgeon.",
  "weights": {"joint-pain": 1.2}
 },
 "hip-dysplasia": {
  "page": "hip-child",
  "name": "Loose or dislocated hip (hip dysplasia)",
  "short": "Hip dysplasia",
  "ask": ["Breech, a girl, first baby, or a relative with it?", "Legs wrapped straight and tight?"],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "Ultrasound of the hips at 6 weeks", "against": ""}
  ],
  "exam": ["general", "msk", "limb"],
  "finds": [
   ["hip-in", 1]
  ],
  "look": [
   {"sys": "msk", "text": "Bend and open both hips: one opens less, a clunk; folds uneven"}
  ],
  "often": "the baby has no pain",
  "avoid": "Wrapping the legs straight",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer before 6 weeks: a harness works best early. Carry with the legs apart.",
  "weights": {"joint-pain": 0.9}
 },
 "congenital-syphilis": {
  "page": "syphilis",
  "name": "Syphilis from the mother",
  "short": "Syphilis",
  "ask": ["Mother's syphilis test in pregnancy? Treated?", "Snuffles, a rash on palms and soles, swollen belly?"],
  "tests": [
   {"test": "syphilis", "supports": "Mother and baby", "against": ""},
   {"test": "xray-joint", "supports": "Changes at the bone ends", "against": ""}
  ],
  "exam": ["general", "skin", "abdomen", "motor"],
  "look": [
   {"sys": "skin", "text": "Palms, soles, mouth, nose; liver and spleen"}
  ],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer today: 10 days of injections through a vein; test and treat the parents.",
  "weights": {"joint-pain": 0.4, "rash-itch": 0.4}
 },
 "newborn-breast": {
  "page": "newborn-examination",
  "name": "Normal swollen breasts of a newborn",
  "short": "Swollen breasts, normal",
  "ask": ["Both sides, soft, not red, perhaps a drop of milk?", "Boy or girl, first weeks?"],
  "tests": [],
  "exam": ["general", "breasts", "skin"],
  "look": [
   {"sys": "general", "text": "Both breasts swollen, not hot, not red; feeds well"}
  ],
  "often": "the baby is well",
  "avoid": "Squeezing: it brings an abscess",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "From the mother's hormones; gone within weeks. Leave it alone.",
  "weights": {"chest-pain": 2.4}
 },
 "breast-infection": {
  "page": "neolocal-child",
  "name": "Infected breast of a newborn",
  "short": "Infected breast",
  "ask": ["One side, red, hot, hard?", "Was it squeezed? Fever, feeds less?"],
  "tests": [
   {"test": "blood-culture", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": ""}
  ],
  "exam": ["general", "breasts", "skin"],
  "finds": [
   ["breast-hot", 3],
   ["boils", 1]
  ],
  "look": [
   {"sys": "skin", "text": "Red, hot, soft in the middle"}
  ],
  "act": {
   "text": "A red, hot breast in a baby under 2 months: antibiotics through a vein, refer today",
   "words": ["red breast", "hot breast", "pus from breast", "breast red", "breast abscess", "abscess", "redness"]
  },
  "avoid": "Squeezing or cutting here",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IV: 12-hourly in the first week of life, 8-hourly after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5}
    },
    "note": "First dose, then refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in kidney impairment: use with care."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"chest-pain": 1.2}
 },
 "wet-lung": {
  "page": "transient-tachypnoea-newborn",
  "name": "Wet lungs or unripe lungs of the first days",
  "short": "Wet or unripe lungs",
  "ask": [
   "First hours to 3 days, operation birth, or born early?",
   "Waters broken over 18 hours, fever of the mother? Then infection."
  ],
  "tests": [
   {"test": "cxr", "supports": "Fluid in the lung clefts, or ground glass", "against": ""},
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "exam": ["general", "chest", "heart"],
  "finds": [
   ["fast-breathing", 2],
   ["grunting", 3],
   ["flaring", 2],
   ["indrawing", 2]
  ],
  "look": [
   {"sys": "resp", "text": "Breaths a minute, grunt, SpO₂ of hand and foot"}
  ],
  "act": {
   "text": "Fast breathing or grunting in the first days: warm, oxygen to 90 to 94%, sugar, no feeds by mouth over 60 breaths a minute, first injections, refer to a unit with CPAP",
   "words": ["grunting", "born early", "preterm", "premature"],
   "toAge": 0,
   "only": {
    "complaints": ["breathlessness"]
   }
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL: 2 mL/kg IV slowly, then a sugar drip; check again in 30 minutes",
     "calc": {"mgPerKg": 2, "maxMg": 12, "per": "dose", "roundTo": 1, "unit": "mL"}
    },
    "note": "Can suck: breastfeed at once. Cannot: 10 mL/kg of breast milk by stomach tube.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "imnci2025"]
   }
  ],
  "weights": {"breathlessness": 1}
 },
 "fast-heartbeat": {
  "page": "arrhythmias-child",
  "name": "Racing heart (SVT)",
  "short": "Racing heart",
  "ask": ["Heart too fast to count, over 220 and always the same?", "Pale, sweats, feeds less for a day?"],
  "act": {
   "text": "Heart over 220 and regular: ice water cloth on the face for 10 seconds, ECG; grey or drowsy: shock 1 J/kg; refer now",
   "words": [
    "svt",
    "palpitation",
    "palpitations",
    "heart racing",
    "racing heart",
    "fast heart",
    "fast heartbeat",
    "heart beating fast",
    "heart beats fast"
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ADENOSINE",
    "formulation": "Adenosine 3mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg pushed fast into a big vein, with a flush at once; if no change after 2 minutes, 0.2 mg/kg",
     "calc": {"mgPerKg": 0.1, "maxMg": 0.6, "per": "dose", "roundTo": 0.05}
    },
    "note": "3 mg in each mL: dilute with saline to measure it. Heart rate over 220, regular. First a cloth with ice water on the face for 10 seconds.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"breathlessness": 0.4, "dizziness": 0.4}
 },
 "pneumothorax": {
  "name": "Air round the lung",
  "short": "Air round the lung",
  "ask": ["Sudden, after help with breathing at birth?"],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "One side quiet and getting worse: needle now, then refer.",
  "weights": {"breathlessness": 0.3},
  "page": "pneumothorax-child"
 },
 "apnoea-early": {
  "page": "apnoea-child",
  "name": "Breathing stops in a baby born early",
  "short": "Stops breathing (early baby)",
  "ask": [
   "Born before 34 to 37 weeks?",
   "Stops over 20 seconds, or turns blue or limp?",
   "New or more often? Infection first."
  ],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "blood-culture", "supports": "", "against": ""}
  ],
  "exam": ["general", "chest", "fontanelle"],
  "act": {
   "text": "A baby who stops breathing: rub the back, bag and mask if needed, sugar, warmth, first injections, refer now",
   "words": ["stops breathing", "stopped breathing", "apnoea", "apnea"]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"breathlessness": 0.7, "dizziness": 0.7}
 },
 "normal-breathing": {
  "page": "newborn-examination",
  "name": "Normal uneven breathing",
  "short": "Normal uneven breathing",
  "ask": [
   "Fast for some breaths, then a pause under 10 seconds, pink, asleep?",
   "Under 60 a minute when counted for a full minute?"
  ],
  "tests": [],
  "exam": ["general", "chest"],
  "look": [
   {"sys": "resp", "text": "Count for a full minute, twice, when calm"}
  ],
  "often": "the baby is pink and feeds well",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Normal in the first months. Come back for 60 or more, a grunt, drawing in, blue, or poor feeding.",
  "weights": {"breathlessness": 0.8}
 },
 "newborn-fits": {
  "page": "neoseizure-child",
  "name": "Fits of a newborn",
  "short": "Newborn fits",
  "ask": [
   "Jerks or stiffens that you cannot stop by holding the limb?",
   "Lip smacking, cycling legs, staring, with blue or a stop in breathing?",
   "Hard birth, slow to cry? Mother with diabetes or fever?"
  ],
  "tests": [
   {"test": "rbs", "supports": "First, at once", "against": ""},
   {"test": "calcium", "supports": "", "against": ""},
   {"test": "csf", "supports": "Unless there is another clear cause", "against": ""},
   {"test": "blood-culture", "supports": "", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Ultrasound of the head", "against": ""}
  ],
  "exam": ["general", "fontanelle", "motor", "hydration", "cns"],
  "finds": [
   ["fits-now", 3],
   ["font-bulge", 2],
   ["floppy", 2]
  ],
  "look": [
   {"sys": "cns", "text": "Hold the limb: a fit goes on, a jitter stops; soft spot"}
  ],
  "act": {
   "text": "Fits in a baby under 2 months: airway, oxygen, sugar now, stop the fit (see Treatment), first injections for meningitis, refer now",
   "words": [
    "fits",
    "fit",
    "fitting",
    "convulsion",
    "convulsions",
    "seizure",
    "seizures",
    "had a fit",
    "jerking of limbs",
    "jerking movements",
    "febrile convulsion",
    "febrile seizure",
    "febrile fit",
    "jerking",
    "stiffening",
    "stiffens",
    "twitching",
    "lip smacking",
    "cycling"
   ]
  },
  "avoid": "Diazepam in the first 4 weeks",
  "sources": ["guide", "imnci2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL: 2 mL/kg IV slowly, then a sugar drip; check again in 30 minutes",
     "calc": {"mgPerKg": 2, "maxMg": 12, "per": "dose", "roundTo": 1, "unit": "mL"}
    },
    "note": "Can suck: breastfeed at once. Cannot: 10 mL/kg of breast milk by stomach tube.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "imnci2025"]
   },
   {
    "child": true,
    "formulary": "PHENOBARBITAL",
    "formulation": "Phenobarbital 200mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Fits, after the sugar is treated: 20 mg/kg IV over 20 minutes; still fitting: 10 mg/kg more, once or twice",
     "calc": {"mgPerKg": 20, "maxMg": 120, "per": "dose", "roundTo": 1}
    },
    "note": "200 mg in each mL: dilute with saline to measure it. At most 40 mg/kg in a day. Watch the breathing. No diazepam in the first 4 weeks.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "guide"]
   },
   {
    "child": true,
    "formulary": "CALCIUM GLUCONATE",
    "formulation": "Calcium gluconate 100mg/mL injection (10mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Fits with a low calcium: 2 mL/kg of 10% IV slowly, over 10 minutes, with the heart watched",
     "calc": {"mgPerKg": 2, "maxMg": 12, "per": "dose", "roundTo": 0.5, "unit": "mL"}
    },
    "note": "Stop if the heart slows. It burns the skin if it leaks.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "guide"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"dizziness": 1.4}
 },
 "low-sugar": {
  "page": "neonatal-hypoglycaemia",
  "name": "Low blood sugar",
  "short": "Low sugar",
  "ask": [
   "Small, early, a big baby of a diabetic mother, cold, not fed for 3 hours?",
   "Jittery, floppy, blue, weak cry?"
  ],
  "tests": [
   {"test": "rbs", "supports": "Under 45 mg/dL: treat", "against": ""}
  ],
  "exam": ["general", "hydration", "motor"],
  "act": {
   "text": "Drowsy, floppy, jittery or fitting: check the sugar now. Under 45 mg/dL: treat (see Treatment), feed, check again in 30 minutes",
   "words": ["low sugar", "hypoglycaemia", "hypoglycemia", "jittery", "jitteriness", "trembling", "shaking"]
  },
  "avoid": null,
  "sources": ["guide", "imnci2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "RBS under 45 mg/dL: 2 mL/kg IV slowly, then a sugar drip; check again in 30 minutes",
     "calc": {"mgPerKg": 2, "maxMg": 12, "per": "dose", "roundTo": 1, "unit": "mL"}
    },
    "note": "Can suck: breastfeed at once. Cannot: 10 mL/kg of breast milk by stomach tube.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "imnci2025"]
   }
  ],
  "weights": {"dizziness": 1.2}
 },
 "brief-spell": {
  "page": "brue-sids",
  "name": "Short unexplained spell (BRUE)",
  "short": "Short unexplained spell",
  "ask": [
   "Under a minute: blue or pale, limp or stiff, less aware; now fully normal?",
   "Born at term, over 2 months? Below that age no baby is called low risk."
  ],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "ecg", "supports": "", "against": ""},
   {"test": "hb", "supports": "", "against": ""}
  ],
  "exam": ["general", "chest", "heart", "fontanelle", "motor"],
  "often": "the baby is fully normal now",
  "act": {
   "text": "A blue, limp or stiff spell under 2 months, even if now normal: sugar and SpO₂ now, ECG, admit today",
   "words": ["now normal", "now well", "recovered"],
   "only": {
    "complaints": ["dizziness"]
   }
  },
  "avoid": "Sending home the same hour",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Under 2 months: admit and watch SpO₂ and heart for 24 hours; look for infection, reflux, a fit, the heart and harm.",
  "weights": {"dizziness": 0.9}
 },
 "normal-startle": {
  "page": "newborn-examination",
  "name": "Normal startles and sleep jerks",
  "short": "Normal startles",
  "ask": ["Only in sleep, stops on waking or on holding the limb?", "Feeds well, pink?"],
  "tests": [
   {"test": "rbs", "supports": "Once, if jittery", "against": "Normal"}
  ],
  "exam": ["general", "motor"],
  "look": [
   {"sys": "cns", "text": "Hold the limb: it stops"}
  ],
  "often": "the baby is well",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Harmless; gone by 3 months. A video helps. Awake, with the eyes moving, or blue: a fit.",
  "weights": {"dizziness": 0.9}
 },
 "newborn-rash": {
  "page": "neonatal-rashes",
  "name": "Normal newborn rash",
  "short": "Normal newborn rash",
  "ask": [
   "Day 1 to 4: red blotches with a small yellow or white dot, moving about? Normal.",
   "Tiny white dots on the nose, or pimples on the cheeks from 2 weeks? Normal.",
   "Feeds well, not hot, not cold, active?"
  ],
  "tests": [],
  "exam": ["general", "rash", "mouth-genitals"],
  "look": [
   {"sys": "skin", "text": "Blotches come and go; no group of blisters; feeds well"}
  ],
  "often": "the baby is well and feeds",
  "avoid": "Oil, powder, squeezing, antibiotics",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Goes by itself: blotches in days, pimples by 3 months. Nothing to put on it.",
  "weights": {"rash-itch": 2.6}
 },
 "nappy-rash": {
  "look": [
   {"sys": "skin", "text": "Folds, scalp, mouth"}
  ],
  "ask": [
   "Red where the nappy touches, folds clear? Irritation.",
   "Folds red, small spots at the edge, white mouth? Yeast.",
   "Blisters, pus or peeling? Not a simple nappy rash."
  ],
  "avoid": "Powder, plastic pants, wipes, any steroid",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ZINC OXIDE",
    "formulation": "Zinc oxide powder 99.9% w/w (450g) packet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "A thick layer of zinc cream at every nappy change", "calc": null},
    "note": "Made up by the pharmacy; soft paraffin does the same.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Yeast (folds red, small spots at the edge): twice a day for 7 days", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "weights": {"rash-itch": 1.9},
  "page": "nappy-rash"
 },
 "seborrhoeic-dermatitis": {
  "avoid": "Picking the scale off; salicylic acid; steroid creams",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "On the scale for an hour, then brush softly and wash with a mild shampoo", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "weights": {"rash-itch": 1.4},
  "page": "seb-napkin-dermatitis"
 },
 "prickly-heat": {
  "ask": ["Wrapped in many layers, heater, summer?", "Tiny clear or red bumps on the neck, back, forehead?"],
  "avoid": "Oil, powder and tight wrapping",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "One layer less, cool room, cotton. Gone in days.",
  "weights": {"rash-itch": 1.5},
  "page": "miliaria"
 },
 "birthmark": {
  "ask": [
   "Blue-grey over the back and buttocks: normal in most babies here. Write it in the MCH book.",
   "Pink on the eyelids or nape: fades.",
   "Red, growing week by week: strawberry mark. Near the eye, lip, beard area or lower back? Refer now.",
   "Dark red on the forehead or eyelid, flat? Eye and brain check.",
   "Tuft, dimple or mark on the lower spine? Scan."
  ],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Blue-grey and pink marks: leave them. Strawberry mark in a danger place, a dark red mark by the eye, or a big dark mole: refer.",
  "weights": {"rash-itch": 1.4},
  "page": "infantile-haemangioma"
 },
 "newborn-herpes": {
  "page": "neonatal-rashes",
  "name": "Herpes in a newborn",
  "short": "Newborn herpes",
  "ask": [
   "Small blisters or raw spots in a group, scalp, mouth or eyes, day 5 to 21?",
   "Mother with sores, or someone with a cold sore who kissed the baby?",
   "Fits, feeds less, sleepy, fever? Most have no known contact."
  ],
  "tests": [
   {"test": "lft", "supports": "", "against": ""},
   {"test": "csf", "supports": "", "against": ""},
   {"test": "blood-culture", "supports": "", "against": ""}
  ],
  "exam": ["general", "rash", "eyes", "mouth-genitals", "cns", "fontanelle"],
  "finds": [
   ["vesicles-group", 3],
   ["raw", 2],
   ["drowsy", 2]
  ],
  "act": {
   "text": "Blisters in a baby under 2 months: herpes until shown otherwise. Aciclovir and antibiotics through a vein, refer today",
   "words": [
    "blisters",
    "blister",
    "vesicles",
    "fluid filled",
    "water filled",
    "punched out sores",
    "herpes",
    "cold sore"
   ]
  },
  "avoid": "Waiting for a test",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 500mg lyophilised powder for injection vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "20 mg/kg IV over 1 hour, every 8 hours",
     "calc": {"mgPerKg": 20, "maxMg": 120, "per": "dose", "roundTo": 5}
    },
    "note": "At the first suspicion of herpes. First dose, then refer: 14 to 21 days in hospital.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["cdc-sti2021"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   }
  ],
  "noFirstLineVerdict": "Admit and refer; treat before any result. Cover the sores, eyes checked.",
  "weights": {"rash-itch": 0.6}
 },
 "scalded-skin": {
  "act": {
   "text": "Red, sore skin that peels: staph scalded skin. Antibiotic through a vein, warmth, fluids, refer now",
   "words": [
    "skin peeling",
    "peeling skin",
    "skin coming off",
    "like a burn",
    "like burn",
    "scalded",
    "raw skin",
    "large blisters",
    "scalded skin",
    "peeling in sheets"
   ],
   "unless": ["hands and feet", "post dates", "born late", "palms", "soles", "dry"]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IV: 12-hourly in the first week of life, 8-hourly after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5}
    },
    "note": "First dose, then refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in kidney impairment: use with care."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"rash-itch": 0.5},
  "page": "ssti-child"
 },
 "newborn-bleeding": {
  "page": "neonatal-thrombocytopenia",
  "name": "Bleeding spots in a newborn",
  "short": "Bleeding spots",
  "ask": [
   "Vitamin K given at birth?",
   "Only on the face after a hard birth, well? Often from pressure.",
   "Bleeding from the cord, gut or nose?",
   "Mother with low platelets, lupus, or fever and rash in pregnancy?",
   "Ill? Infection first."
  ],
  "tests": [
   {"test": "cbc", "supports": "Platelets", "against": ""},
   {"test": "inr", "supports": "Long: no vitamin K", "against": ""},
   {"test": "blood-culture", "supports": "", "against": ""}
  ],
  "exam": ["general", "rash", "abdomen", "fontanelle"],
  "finds": [
   ["no-fade", 3],
   ["petechiae", 3],
   ["bruises", 2]
  ],
  "act": {
   "text": "Purple spots or bruises in a baby under 2 months: serious infection, low platelets, no vitamin K, or an injury. Vitamin K and first antibiotics, blood count, refer now",
   "words": [
    "purple spots",
    "purple rash",
    "purpura",
    "bruises",
    "bruise",
    "bruising",
    "petechiae",
    "do not fade",
    "does not fade",
    "not fading",
    "non blanching",
    "do not blanch",
    "does not blanch",
    "cord bleeding",
    "bleeding from cord",
    "bleeding from navel",
    "blue spots purple"
   ]
  },
  "avoid": "Injections into a muscle once bleeding has begun (vitamin K then goes into a vein)",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PHYTOMENADIONE (Vit K)",
    "formulation": "Phytomenadione (Vit. K) 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "1 mg once (born early: 0.4 mg/kg, at most 1 mg); slowly into a vein if already bleeding",
     "calc": null
    },
    "note": "This ampoule holds 10 mg in 1 mL: 1 mg is only 0.1 mL.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013", "guide"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IM or IV: twice a day in the first week of life, 3 times a day after it",
     "calc": {"mgPerKg": 50, "maxMg": 300, "per": "dose", "roundTo": 5, "perMl": 200}
    },
    "note": "First dose now, then refer. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "4 mg/kg IM or IV once a day",
     "calc": {"mgPerKg": 4, "maxMg": 30, "per": "day", "roundTo": 1, "perMl": 40}
    },
    "note": "First dose now, then refer. IMNCI 2025; the hospital may use 5 mg/kg, or 7.5 mg/kg after the first week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"rash-itch": 0.6, "vaginal-discharge": 0.5}
 },
 "scabies": {
  "ask": ["Others at home itch at night?", "Bumps on palms, soles, face, belly; cries, feeds badly?"],
  "avoid": "Permethrin under 2 months; steroid creams",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "SULPHUR (precipitated/sublime)",
    "formulation": "Sulphur sublime 99.9% w/w powder (450g) packet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "6% ointment, whole body with scalp and face once a day for 3 days; again after 1 week",
     "calc": null
    },
    "note": "Made up by the pharmacy. Permethrin only from 2 months. The whole family is treated the same night.",
    "link": "#/drug/sulphur_oint",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024"]
   }
  ],
  "weights": {"rash-itch": 0.6},
  "page": "scabies-adult"
 },
 "eczema": {
  "ask": [
   "Dry, red cheeks and scalp, itch from the second month?",
   "Eczema or asthma in the family?",
   "Wet, crusted, or fever? Infected."
  ],
  "avoid": "Steroid creams stronger than 1% hydrocortisone; soap",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "All over 2 to 3 times a day, and within 3 minutes after a short lukewarm bath", "calc": null},
    "note": "Every day, also when the skin is clear. Little or no soap.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "weights": {"rash-itch": 0.5},
  "page": "eczema"
 },
 "chickenpox": {
  "ask": [
   "Mother with chickenpox from 5 days before to 2 days after the birth? The dangerous window.",
   "Someone at home with it now?"
  ],
  "act": {
   "text": "Chickenpox in a newborn, or a mother with it round the birth: refer today for treatment through a vein",
   "words": ["mother chickenpox", "mother has chickenpox", "mother had chickenpox", "chickenpox"]
  },
  "avoid": "Aspirin",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 500mg lyophilised powder for injection vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "10 mg/kg IV over 1 hour, every 8 hours",
     "calc": {"mgPerKg": 10, "maxMg": 60, "per": "dose", "roundTo": 5}
    },
    "note": "First dose, then refer.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer today, keep apart from other babies. Breast milk goes on.",
  "weights": {"rash-itch": 0.3},
  "page": "chickenpox-child"
 },
 "normal-discharge": {
  "name": "Normal newborn discharge or small bleed",
  "short": "Normal in a newborn",
  "ask": [
   "White mucus, or a few drops of blood, in the first 2 weeks?",
   "Vitamin K given? No bleeding elsewhere?",
   "Feeds well?"
  ],
  "tests": [],
  "exam": ["general", "breasts", "vulva"],
  "finds": [
   ["healthy", 2]
  ],
  "look": [
   {"sys": "repro", "text": "White mucus, swollen labia; no redness, no lump"}
  ],
  "often": "the baby is well",
  "avoid": "Cleaning inside; powder; antibiotics",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "From the mother's hormones. Gone within 2 weeks. Wipe the outside from front to back with water.",
  "weights": {"vaginal-discharge": 2.8},
  "page": "vulvovaginitis-child"
 },
 "vaginitis": {
  "name": "Sore vulva from the nappy or yeast",
  "short": "Sore vulva",
  "ask": ["Red under the nappy, folds too?", "How often is it changed?"],
  "tests": [],
  "exam": ["general", "vulva", "rash"],
  "avoid": "Soap, wipes, powder",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ZINC OXIDE",
    "formulation": "Zinc oxide powder 99.9% w/w (450g) packet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "A thick layer of zinc cream at every nappy change", "calc": null},
    "note": "Made up by the pharmacy; soft paraffin does the same.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Yeast (folds red, small spots at the edge): twice a day for 7 days", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "weights": {"vaginal-discharge": 0.6},
  "page": "vulvovaginitis-child"
 },
 "blocked-vagina": {
  "page": "newborn-examination",
  "name": "Closed hymen with mucus behind it",
  "short": "Closed hymen",
  "ask": ["A bulging pale membrane when she cries?", "Swollen belly, passes little urine?"],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "Fluid behind it", "against": ""}
  ],
  "exam": ["general", "vulva", "abdomen"],
  "look": [
   {"sys": "repro", "text": "Bulging membrane at the opening"}
  ],
  "avoid": "Cutting it here",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer: today if she passes little urine or the belly is swollen.",
  "weights": {"vaginal-discharge": 0.3}
 }
});
