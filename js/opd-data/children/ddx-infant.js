OPD_DATA.add("infantDdx", {
 "infant-colic": {
  "ask": [
   "Cries for hours, mostly in the evening, and well between?",
   "Began in the first weeks, worst at about 6 weeks?",
   "Sucking and gaining well? No fever, green vomit or blood?",
   "How are the parents coping? Never shake a baby."
  ],
  "weights": {"abdominal-pain": 2.4},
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
    "lethargic",
    "drowsy",
    "convulsion",
    "convulsions",
    "fits",
    "grunting",
    "indrawing",
    "fever",
    "febrile",
    "cold to touch",
    "cold body",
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
  "weights": {"abdominal-pain": 2.2}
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
  "weights": {"abdominal-pain": 1.8},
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
  "avoid": "Feeds",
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
  "weights": {"abdominal-pain": 1.4}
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
  "avoid": "Feeds",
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
  "weights": {"abdominal-pain": 1}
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
  "weights": {"abdominal-pain": 1.6}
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
  "weights": {"abdominal-pain": 1.7}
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
  "weights": {"abdominal-pain": 0.9}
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
  "weights": {"abdominal-pain": 1.6},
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
  "weights": {"abdominal-pain": 0.8},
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
  "weights": {"abdominal-pain": 1},
  "page": "uti-child"
 },
 "milk-allergy": {
  "ask": [
   "Streaks of blood or mucus in the stool, in a well baby?",
   "Formula, or the mother takes much milk?",
   "Eczema?"
  ],
  "weights": {"abdominal-pain": 0.9},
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
  "weights": {"abdominal-pain": 0.8}
 }
});
