OPD_DATA.add("childDdx", {
 "gastroenteritis": {
  "page": "ge-child",
  "ask": [
   "Loose stools and vomiting? How many times today?",
   "Drinking? Passing urine? Tears when crying?",
   "Others ill, outside food, unsafe water, bottle feeds?",
   "Blood in the stool? Then it is dysentery.",
   "Vomiting with no loose stool? Look for another cause first.",
   "Rotavirus vaccine given?"
  ],
  "tests": [
   {"test": "rbs", "supports": "Hypoglycaemia in a drowsy or badly dry child", "against": ""},
   {"test": "rft", "supports": "Severe dehydration, or seizures", "against": ""},
   {"test": "stool-re", "supports": "Blood or pus cells", "against": "Not needed for watery stools"}
  ],
  "finds": [
   ["sunken", 3],
   ["pinch-slow", 3],
   ["pinch-very-slow", 3],
   ["no-tears", 2],
   ["mouth-dry", 2],
   ["thirsty", 2],
   ["loud", 1],
   ["navel-tender", 1],
   ["ill-no-drink", 2],
   ["drowsy", 2],
   ["font-sunken", 2]
  ],
  "exam": ["hydration", "abdomen", "fontanelle"],
  "act": {
   "text": "Dry child. Drowsy, cannot drink, or a skin pinch over 2 seconds is severe: IV fluids now (plan C). Sunken eyes, restless or drinks eagerly is some: ORS in the clinic over 4 hours (plan B)",
   "words": [],
   "all": [
    [
     "loose stool",
     "loose stools",
     "loose motion",
     "loose motions",
     "diarrhoea",
     "diarrhea",
     "watery stool",
     "watery stools",
     "vomiting",
     "vomited",
     "vomits",
     "vomit"
    ],
    [
     "sunken eyes",
     "drinks eagerly",
     "very thirsty",
     "not passing urine",
     "no urine",
     "less urine",
     "little urine",
     "cannot drink",
     "unable to drink",
     "not able to drink",
     "not drinking",
     "no tears",
     "dry mouth",
     "lethargic",
     "drowsy",
     "unconscious",
     "cold hands",
     "cold hands and feet",
     "skin pinch",
     "dehydrated",
     "dehydration"
    ]
   ]
  },
  "avoid": "Loperamide, and antibiotics for watery stools",
  "treatment": [
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {
     "text": "After each loose stool, on top of usual drinks: 50 to 100 mL under 2 years, 100 to 200 mL from 2 years (plan A)",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "One sachet in 1 L of boiled, cooled water. Small sips; if the child vomits, wait 10 minutes and go on more slowly. Keep breastfeeding and feeding.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {
     "text": "Some dehydration: 75 mL/kg over 4 hours in the clinic, then look again (plan B)",
     "calc": {"mgPerKg": 75, "maxMg": 2200, "per": "4 hours", "roundTo": 50, "unit": "mL"}
    },
    "note": "In small sips; more if the child wants more. Go on breastfeeding.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "ZINC SULPHATE",
    "formulation": "Zinc sulphate 20mg tablet SUMMARY Vital Essential Necessary",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once a day for 14 days: half a tablet (10 mg) from 2 to 6 months, 1 tablet (20 mg) from 6 months to 5 years",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 6, "text": "half a tablet a day"},
       {"from": 6, "to": 60, "text": "1 tablet a day"}
      ]
     }
    },
    "note": "Melt the tablet in a little breast milk or ORS.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024"]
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
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL (malnourished: under 54): 5 mL/kg IV fast; check again in 30 minutes",
     "calc": {"mgPerKg": 5, "maxMg": 250, "per": "dose", "roundTo": 5, "unit": "mL"}
    },
    "note": "Then feed, or go on with dextrose in the infusion.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013", "imnci2025"]
   },
   {
    "child": true,
    "formulary": "ONDANSETRON",
    "formulation": "Ondansetron 2mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.15 mg/kg orally once, if vomiting stops the ORS",
     "calc": {"mgPerKg": 0.15, "maxMg": 4, "per": "dose", "roundTo": 0.5}
    },
    "note": "Not while the bowel may be blocked, or with bilious vomiting.",
    "link": "#/drug/ondansetron",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 6},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 3, "fever": 1.8, "diarrhoea-vomiting": 3.4, "urine-symptoms": 0.7, "dizziness": 0.8},
  "sources": ["stg2024", "imnci2025", "guide"]
 },
 "dysentery": {
  "page": "ge-child",
  "ask": [
   "Blood seen in the stool? How often?",
   "Fever? Seizures?",
   "Drinking and passing urine?",
   "Pale, with oliguria a few days later? Think of renal failure (HUS)."
  ],
  "finds": [
   ["blood-mucus", 3],
   ["lif-tender", 2],
   ["toxic", 1],
   ["mouth-dry", 1]
  ],
  "first": [
   {"test": "stool-re", "when": null}
  ],
  "avoid": "Loperamide",
  "treatment": [
   {
    "child": true,
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 200mg + Trimethoprim 40mg) /5mL syrup (60mL) bottle",
    "classes": ["sulfonamide"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg of trimethoprim orally twice daily for 5 days",
     "calc": {"mgPerKg": 4, "maxMg": 160, "per": "dose", "roundTo": 4, "unit": "mg of trimethoprim", "perMl": 8}
    },
    "note": "The syrup holds 40 mg of trimethoprim in 5 mL.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally twice daily for 3 days",
     "calc": {"mgPerKg": 15, "maxMg": 500, "per": "dose", "roundTo": 25}
    },
    "note": "Second choice in IMNCI: use it if no better after 3 days of co-trimoxazole. Crush part of a tablet into food.",
    "link": "#/drug/ciprofloxacin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "neml2025"]
   },
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {
     "text": "After each loose stool, on top of usual drinks: 50 to 100 mL under 2 years, 100 to 200 mL from 2 years (plan A)",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "One sachet in 1 L of boiled, cooled water. Small sips; if the child vomits, wait 10 minutes and go on more slowly. Keep breastfeeding and feeding.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "ZINC SULPHATE",
    "formulation": "Zinc sulphate 20mg tablet SUMMARY Vital Essential Necessary",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once a day for 14 days: half a tablet (10 mg) from 2 to 6 months, 1 tablet (20 mg) from 6 months to 5 years",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 6, "text": "half a tablet a day"},
       {"from": 6, "to": 60, "text": "1 tablet a day"}
      ]
     }
    },
    "note": "Melt the tablet in a little breast milk or ORS.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "50 to 80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found. The sum is for 50",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 1.4, "fever": 0.8, "diarrhoea-vomiting": 0.8},
  "sources": ["stg2024", "imnci2025", "guide"]
 },
 "amoebic-dysentery": {
  "page": "amoebiasis",
  "ask": ["Blood and mucus that came on slowly?", "No better after 3 days of an antibiotic for dysentery?"],
  "first": [
   {"test": "stool-re", "when": null}
  ],
  "treatment": [
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "10 mg/kg orally 3 times daily for 5 days",
     "calc": {"mgPerKg": 10, "maxMg": 800, "per": "dose", "roundTo": 25}
    },
    "note": "After food. The tablet is bitter: crush it into something sweet.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "alternative",
    "dose": {
     "text": "After each loose stool, on top of usual drinks: 50 to 100 mL under 2 years, 100 to 200 mL from 2 years (plan A)",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "One sachet in 1 L of boiled, cooled water. Small sips; if the child vomits, wait 10 minutes and go on more slowly. Keep breastfeeding and feeding.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"abdominal-pain": 0.6, "diarrhoea-vomiting": 0.4},
  "sources": ["stg2024", "imnci2025", "guide"]
 },
 "constipation": {
  "page": "constipation-child",
  "ask": [
   "Hard, large or painful stools? How many a week?",
   "Holds it in, or fears the toilet? Blood on the paper?",
   "Soiled pants or leaking loose stool? The rectum may be full.",
   "When did the first stool pass after birth? After 48 hours: think of Hirschsprung.",
   "Little water or fibre, much milk, a new school or toilet?"
  ],
  "tests": [
   {"test": "tsh", "supports": "Slow growth, dry skin, or from birth", "against": ""}
  ],
  "finds": [
   ["stool-left", 3],
   ["hard-stool", 3],
   ["fissure", 2]
  ],
  "treatment": [
   {
    "child": true,
    "formulary": "GLYCERINE",
    "formulation": "Glycerin suppository 4g",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "By the rectum now, then at night for 2 to 3 nights: 1 g under 1 year, 2 g from 1 to 11 years, 4 g from 12 years",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 12, "text": "a quarter of a suppository"},
       {"from": 12, "to": 144, "text": "half a suppository"},
       {"from": 144, "text": "1 suppository"}
      ]
     }
    },
    "note": "Only the 4 g size is stocked: cut it lengthways, and wet it first.",
    "link": "#/drug/glycerin_supp",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "LACTULOSE",
    "formulation": "Lactulose 10g/15mL solution (100mL) bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "1 to 3 mL/kg a day, in 1 or 2 doses, changed to give one soft stool a day",
     "calc": {
      "parts": [
       {"say": "from", "mgPerKg": 1, "maxMg": 20, "roundTo": 1},
       {"say": "up to", "mgPerKg": 3, "maxMg": 40, "roundTo": 1}
      ],
      "unit": "mL a day"
     }
    },
    "note": "Start low: the formulary starts at 2.5 mL twice a day under 5 years. The STG gives it for 3 to 5 days. Hard stools of long standing need months of it, with water, fibre and a daily sit on the toilet after a meal. Never while the bowel may be blocked.",
    "link": "#/drug/lactulose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "SENNA",
    "formulation": "Senna 15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "15 mg (1 tablet) at night, from 6 years", "calc": null},
    "note": "Added when lactulose alone is not enough.",
    "link": "#/drug/senna",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 2.6, "diarrhoea-vomiting": 0.6, "urine-symptoms": 1.0, "back-pain": 0.7},
  "sources": ["stg2024", "imnci2025", "guide"]
 },
 "functional-pain": {
  "page": "functional-abdominal-pain-child",
  "look": [
   {"sys": "general", "text": "Growing well, looks well, soft abdomen"}
  ],
  "name": "Functional abdominal pain",
  "short": "Functional abdominal pain",
  "ask": [
   "Periumbilical, on and off for 2 months or more, well between?",
   "Growing well? No weight loss, fever, blood, or vomiting?",
   "Does it wake the child at night? Then look for a disease.",
   "School, exams, boarding, bullying, trouble at home?",
   "Hard stools or milk that brings it on?"
  ],
  "tests": [
   {"test": "urine-re", "supports": "UTI", "against": "Normal"},
   {"test": "stool-re", "supports": "Worms or Giardia", "against": "Normal"},
   {"test": "cbc", "supports": "Anaemia or a high ESR points to a disease", "against": "Normal"}
  ],
  "finds": [
   ["well-moves", 2],
   ["no-point", 2],
   ["gaining", 2]
  ],
  "often": "a normal examination and normal growth support it",
  "exam": ["growth", "abdomen", "rectal"],
  "noFirstLineVerdict": "No medicine. Explain that the pain is real but not dangerous, keep the child at school, treat constipation, and see them again. No opioids, no repeated tests.",
  "weights": {"abdominal-pain": 2.2},
  "sources": ["guide"]
 },
 "mesenteric-adenitis": {
  "page": "acute-abdomen-child",
  "look": [
   {"sys": "ent", "text": "Red throat, neck nodes; tender place moves, no guarding"}
  ],
  "name": "Mesenteric adenitis",
  "short": "Mesenteric adenitis",
  "ask": [
   "A viral URTI, sore throat or fever just before?",
   "Pain that moves about, in a child who still eats and plays?",
   "Is the tender point the same each time? Then think of the appendix."
  ],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "Several enlarged nodes, normal appendix", "against": ""},
   {"test": "cbc", "supports": "", "against": "A high WBC favours the appendix"}
  ],
  "finds": [
   ["throat-red", 2],
   ["small-shotty", 2],
   ["no-point", 1],
   ["rif-tender", 1],
   ["front-tender", 1]
  ],
  "exam": ["mouth-ears", "nodes", "abdomen"],
  "sources": ["guide", "who-pocket2013"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 1.9}
 },
 "worms": {
  "page": "worms-child",
  "ask": [
   "Worms seen in the stool or vomit? Itchy bottom at night?",
   "Last deworming?",
   "Barefoot, or eats soil?",
   "Pale or tired?",
   "Vomiting with abdominal distension and no stool? A ball of worms can block the bowel."
  ],
  "treatment": [
   {
    "child": true,
    "formulary": "ALBENDAZOLE",
    "formulation": "Albendazole 400mg tablet (Flavoured-chewable)",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once, chewed or crushed: 200 mg from 1 to 2 years, 400 mg from 2 years",
     "calc": {
      "ageBands": [
       {"from": 12, "to": 24, "text": "half a tablet, 200 mg"},
       {"from": 24, "text": "1 tablet, 400 mg"}
      ]
     }
    },
    "note": "Never while the bowel may be blocked: vomiting with abdominal distension, or no stool.",
    "link": "#/drug/albendazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "If pale: once a day for 14 days, then check again. From 4 to 12 months half a tablet, to 3 years 1 tablet, to 5 years 1½ tablets",
     "calc": {
      "ageBands": [
       {"from": 4, "to": 12, "text": "half a tablet"},
       {"from": 12, "to": 36, "text": "1 tablet"},
       {"from": 36, "to": 60, "text": "1½ tablets"}
      ]
     }
    },
    "note": "IMNCI. The stool turns black.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {
   "abdominal-pain": 2.2,
   "cough": 0.2,
   "diarrhoea-vomiting": 0.5,
   "urine-symptoms": 0.5,
   "rash-itch": 0.5,
   "vaginal-discharge": 1.8
  },
  "sources": ["stg2024", "imnci2025", "guide"]
 },
 "appendicitis": {
  "page": "appendicitis-child",
  "ask": [
   "Periumbilical at first, then moved to the right iliac fossa?",
   "Not eating? Vomiting after the pain began?",
   "Hurts to walk, jump or go over bumps?",
   "Under 5? It is often burst by the time it is found: fever, generalised abdominal pain, loose stools."
  ],
  "tests": [
   {"test": "cbc", "supports": "High WBC with neutrophils", "against": "Normal in some"},
   {"test": "crp", "supports": "Raised", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "A swollen appendix, or an abscess",
    "against": "An appendix that is not seen is not excluded"
   },
   {"test": "urine-re", "supports": "", "against": "A few cells are common beside the bladder"}
  ],
  "finds": [
   ["rif-tender", 3],
   ["rif-guard", 3],
   ["rebound", 2],
   ["rovsing", 2],
   ["psoas", 2],
   ["walks-bent", 2],
   ["rif-mass", 2],
   ["tap-pain", 2],
   ["lies-still", 2],
   ["tender-right", 1]
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "ultrasound-abdomen", "when": null}
  ],
  "sources": ["stg2024", "guide", "who-pocket2013"],
  "treatment": [
   {
    "child": true,
    "formulary": "DEXTROSE + SODIUM CHLORIDE",
    "formulation": "Dextrose 5% sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV through the day: 4 mL/kg an hour for the first 10 kg, 2 for the next 10, 1 for the rest",
     "calc": {"hourly": true}
    },
    "note": "Add what the nasogastric tube drains. Check the RBS.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 150mg/mL for both IM and IV injection (2mL) ampoule",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg IV over 15 minutes every 6 hours (under 10 kg: 10 mg/kg); not more than 60 mg/kg a day",
     "calc": {
      "mgPerKg": 15,
      "maxMg": 750,
      "per": "dose",
      "roundTo": 5,
      "perMl": 150,
      "under": {"kg": 10, "mgPerKg": 10}
     }
    },
    "note": "When nil by mouth.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "25 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose before referral, with gentamicin.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "5 mg/kg IV once daily",
     "calc": {"mgPerKg": 5, "maxMg": 400, "per": "day", "roundTo": 2, "perMl": 40}
    },
    "note": "With ampicillin. Reduce or space the doses if the kidneys are poor or the child is oliguric; check creatinine.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "7.5 mg/kg IV over 20 minutes, 8-hourly",
     "calc": {"mgPerKg": 7.5, "maxMg": 500, "per": "dose", "roundTo": 5, "perMl": 5}
    },
    "note": "Add it when the bowel may have burst.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "With metronidazole, in place of ampicillin and gentamicin where it is stocked: many E. coli resist ampicillin. Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 2.5, "fever": 0.6, "diarrhoea-vomiting": 0.9, "urine-symptoms": 0.4, "joint-pain": 0.3}
 },
 "intussusception": {
  "page": "intuss-child",
  "look": [
   {"sys": "abdomen", "text": "Sausage-shaped mass, right side empty; blood or jelly in the nappy"}
  ],
  "signs": [
   "red currant",
   "redcurrant",
   "red currant jelly",
   "currant jelly",
   "red jelly",
   "jelly stool",
   "jelly like stool",
   "sausage shaped mass",
   "intussusception"
  ],
  "name": "Intussusception",
  "ask": [
   "Bouts of screaming with the knees drawn up, pale, then quiet or well?",
   "Every 10 to 20 minutes?",
   "Vomiting, green later? Blood and mucus like red jelly (late)?",
   "A viral URTI or loose stools just before? Rotavirus vaccine in the last 2 weeks?",
   "Over 3 years, or it comes back: look for a cause such as HSP."
  ],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "Target sign", "against": "Done well, it excludes it"},
   {
    "test": "xray-abdomen",
    "supports": "Obstruction, or free air",
    "against": "A normal film does not exclude it"
   },
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "exam": ["general", "abdomen", "abd-look", "rectal", "hydration", "hernia-scars"],
  "finds": [
   ["sausage", 3],
   ["jelly", 3],
   ["draws-knees", 3],
   ["rif-empty", 2],
   ["distended", 2],
   ["blood-mucus", 2],
   ["drowsy", 2],
   ["well-between", 1],
   ["pallor", 1]
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": null}
  ],
  "often": "between bouts the child looks well: feel the abdomen then, and look at the nappy",
  "act": {
   "text": "Possible intussusception: nil by mouth, IV fluids, nasogastric tube; ultrasound and a surgeon today",
   "words": [
    "red currant",
    "redcurrant",
    "currant jelly",
    "red jelly",
    "jelly stool",
    "jelly like stool",
    "sausage shaped",
    "sausage shaped mass",
    "intussusception"
   ],
   "all": [
    [
     "screaming",
     "screams",
     "bouts of crying",
     "crying in bouts",
     "crying on and off",
     "cries on and off",
     "drawing up legs",
     "draws up legs",
     "drawing up the legs",
     "draws up the legs",
     "pulls up legs",
     "pulling up legs",
     "knees drawn up",
     "legs drawn up"
    ],
    [
     "pale",
     "pallor",
     "blood in stool",
     "bloody stool",
     "blood and mucus",
     "vomiting",
     "vomited",
     "drowsy",
     "lethargic",
     "listless"
    ]
   ],
   "toAge": 5
  },
  "sources": ["stg2024", "guide", "who-pocket2013"],
  "treatment": [
   {
    "child": true,
    "formulary": "DEXTROSE + SODIUM CHLORIDE",
    "formulation": "Dextrose 5% sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV through the day: 4 mL/kg an hour for the first 10 kg, 2 for the next 10, 1 for the rest",
     "calc": {"hourly": true}
    },
    "note": "Add what the nasogastric tube drains. Check the RBS.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "25 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose before referral, with gentamicin.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "5 mg/kg IV once daily",
     "calc": {"mgPerKg": 5, "maxMg": 400, "per": "day", "roundTo": 2, "perMl": 40}
    },
    "note": "With ampicillin. Reduce or space the doses if the kidneys are poor or the child is oliguric; check creatinine.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "short": "Intussusception",
  "weights": {"abdominal-pain": 1.5, "diarrhoea-vomiting": 0.8}
 },
 "volvulus": {
  "page": "acute-abdomen-child",
  "look": [
   {"sys": "abdomen", "text": "Abdomen flat and soft early; later swollen, tight, in shock"}
  ],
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
  "name": "Malrotation with midgut volvulus",
  "short": "Malrotation with volvulus",
  "ask": [
   "Bilious vomiting? In a baby or child it means volvulus until shown otherwise.",
   "Sudden pain, pale, then swollen?",
   "Blood in the stool (late)?",
   "Vomited green on and off before?"
  ],
  "tests": [
   {
    "test": "xray-abdomen",
    "supports": "Little gas beyond the stomach, or obstruction",
    "against": "Can be normal"
   },
   {"test": "ultrasound-abdomen", "supports": "Vessels in a whirl", "against": ""},
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "exam": ["general", "abdomen", "abd-look", "rectal", "hydration"],
  "finds": [
   ["distended", 2],
   ["tight", 2],
   ["weak-fast", 3],
   ["soft-severe", 2],
   ["crt-slow", 2],
   ["pallor", 1],
   ["red-blood", 2],
   ["drowsy", 2]
  ],
  "often": "early the abdomen is flat and soft: go by the bilious vomiting",
  "act": {
   "text": "Bilious vomiting: volvulus until shown otherwise. Nil by mouth, nasogastric tube, IV fluids, and a surgeon now",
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
  "sources": ["guide", "stg2024"],
  "avoid": "Waiting for a scan here",
  "treatment": [
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE + SODIUM CHLORIDE",
    "formulation": "Dextrose 5% sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV through the day: 4 mL/kg an hour for the first 10 kg, 2 for the next 10, 1 for the rest",
     "calc": {"hourly": true}
    },
    "note": "Add what the nasogastric tube drains. Check the RBS.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "25 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose before referral, with gentamicin.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "5 mg/kg IV once daily",
     "calc": {"mgPerKg": 5, "maxMg": 400, "per": "day", "roundTo": 2, "perMl": 40}
    },
    "note": "With ampicillin. Reduce or space the doses if the kidneys are poor or the child is oliguric; check creatinine.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "7.5 mg/kg IV over 20 minutes, 8-hourly",
     "calc": {"mgPerKg": 7.5, "maxMg": 500, "per": "dose", "roundTo": 5, "perMl": 5}
    },
    "note": "Add it when the bowel may have burst.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "weights": {"abdominal-pain": 1.1, "diarrhoea-vomiting": 0.7}
 },
 "bowel-obstruction": {
  "page": "acute-abdomen-child",
  "ask": [
   "Vomiting, then green?",
   "Abdominal distension? No stool or flatus?",
   "Lump in the groin? Look at both groins.",
   "An operation before? Worms passed? Constipated from birth?"
  ],
  "finds": [
   ["distended", 3],
   ["tinkling", 3],
   ["peristalsis", 3],
   ["hernia-stuck", 3],
   ["op-scar", 2],
   ["drum", 2],
   ["empty-rectum", 2],
   ["worm-mass", 3],
   ["silent", 2]
  ],
  "act": {
   "text": "Possible obstruction: nil by mouth, nasogastric tube, IV fluids, abdominal X-ray, refer",
   "words": [
    "no stool or flatus",
    "no stools or flatus",
    "no flatus",
    "not passing flatus",
    "not passed flatus",
    "not passing gas",
    "not passing wind",
    "unable to pass flatus",
    "absolute constipation",
    "obstipation",
    "tinkling bowel sounds",
    "visible peristalsis",
    "faeculent",
    "feculent",
    "faecal vomiting",
    "fecal vomiting"
   ],
   "all": [
    ["distended", "distension", "distention", "swollen belly", "swollen abdomen", "bloated abdomen"],
    ["vomiting", "vomited", "vomits", "vomit"]
   ]
  },
  "first": [
   {"test": "xray-abdomen", "when": null}
  ],
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "DEXTROSE + SODIUM CHLORIDE",
    "formulation": "Dextrose 5% sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV through the day: 4 mL/kg an hour for the first 10 kg, 2 for the next 10, 1 for the rest",
     "calc": {"hourly": true}
    },
    "note": "Add what the nasogastric tube drains. Check the RBS.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "25 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose before referral, with gentamicin.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "5 mg/kg IV once daily",
     "calc": {"mgPerKg": 5, "maxMg": 400, "per": "day", "roundTo": 2, "perMl": 40}
    },
    "note": "With ampicillin. Reduce or space the doses if the kidneys are poor or the child is oliguric; check creatinine.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 150mg/mL for both IM and IV injection (2mL) ampoule",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg IV over 15 minutes every 6 hours (under 10 kg: 10 mg/kg); not more than 60 mg/kg a day",
     "calc": {
      "mgPerKg": 15,
      "maxMg": 750,
      "per": "dose",
      "roundTo": 5,
      "perMl": 150,
      "under": {"kg": 10, "mgPerKg": 10}
     }
    },
    "note": "When nil by mouth.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 1.2, "diarrhoea-vomiting": 0.5}
 },
 "peritonitis": {
  "page": "acute-abdomen-child",
  "ask": [
   "Pain all over, worse on any movement?",
   "Pain for days, then suddenly easier, then worse all over? A burst appendix.",
   "Fever for 2 to 3 weeks before? Typhoid can burst the bowel.",
   "Swelling of the face or legs before? Nephrotic syndrome."
  ],
  "act": {
   "text": "Possible peritonitis: nil by mouth, IV fluids, nasogastric tube, IV antibiotics (see Treatment), refer now",
   "words": [
    "rigid",
    "rigid abdomen",
    "abdominal rigidity",
    "board like",
    "guarding",
    "rebound",
    "rebound tenderness",
    "peritonitis"
   ]
  },
  "sources": ["stg2024", "guide"],
  "avoid": "Food and drink",
  "treatment": [
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE + SODIUM CHLORIDE",
    "formulation": "Dextrose 5% sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV through the day: 4 mL/kg an hour for the first 10 kg, 2 for the next 10, 1 for the rest",
     "calc": {"hourly": true}
    },
    "note": "Add what the nasogastric tube drains. Check the RBS.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "7.5 mg/kg IV over 20 minutes, 8-hourly",
     "calc": {"mgPerKg": 7.5, "maxMg": 500, "per": "dose", "roundTo": 5, "perMl": 5}
    },
    "note": "Add it when the bowel may have burst.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "25 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose before referral, with gentamicin.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "5 mg/kg IV once daily",
     "calc": {"mgPerKg": 5, "maxMg": 400, "per": "day", "roundTo": 2, "perMl": 40}
    },
    "note": "With ampicillin. Reduce or space the doses if the kidneys are poor or the child is oliguric; check creatinine.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "weights": {"abdominal-pain": 1}
 },
 "stuck-hernia": {
  "page": "inguinal-hernia-child",
  "look": [
   {"sys": "abdomen", "text": "Tender lump in the groin or scrotum that does not go back"}
  ],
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
  "name": "Incarcerated inguinal hernia",
  "ask": [
   "A lump in the groin or scrotum that comes and goes? Now it stays?",
   "Crying, vomiting?",
   "Since when? After some hours the bowel, and in a boy the testis, can die."
  ],
  "tests": [
   {"test": "xray-abdomen", "supports": "Obstruction", "against": ""}
  ],
  "exam": ["hernia-scars", "testes", "abdomen"],
  "finds": [
   ["hernia-stuck", 3],
   ["groin-lump", 3],
   ["hernia-free", 2],
   ["distended", 1],
   ["scrotum-black", 2]
  ],
  "often": "undress the child: it is missed when the nappy stays on",
  "act": {
   "text": "A groin lump that does not go back: nil by mouth, pain relief, and a surgeon now",
   "words": [
    "irreducible hernia",
    "incarcerated hernia",
    "strangulated hernia",
    "obstructed hernia",
    "hernia not reducing",
    "hernia not reducible",
    "hernia stuck",
    "lump does not go back",
    "irreducible groin swelling",
    "irreducible inguinal hernia"
   ],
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
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE + SODIUM CHLORIDE",
    "formulation": "Dextrose 5% sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "While nil by mouth, IV through the day: 4 mL/kg an hour for the first 10 kg, 2 for the next 10, 1 for the rest",
     "calc": {"hourly": true}
    },
    "note": "Add what the nasogastric tube drains. Check the RBS.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "short": "Incarcerated inguinal hernia",
  "weights": {"abdominal-pain": 1.1, "diarrhoea-vomiting": 0.5, "urine-symptoms": 0.3}
 },
 "hsp": {
  "page": "hsp-child",
  "look": [
   {"sys": "skin", "text": "Palpable purpura on the legs and buttocks; ankle oedema"}
  ],
  "signs": [
   "purple spots",
   "purple rash",
   "palpable purpura",
   "purpura",
   "purpuric",
   "purpuric rash",
   "rash on legs and buttocks",
   "rash over legs and buttocks",
   "rash on the legs and buttocks",
   "rash on buttocks",
   "rash over buttocks",
   "rash on legs",
   "rash on the legs",
   "rash over legs",
   "spots on legs",
   "spots on the legs",
   "hsp",
   "henoch"
  ],
  "name": "IgA vasculitis (Henoch-Schönlein purpura)",
  "short": "IgA vasculitis (HSP)",
  "ask": [
   "Palpable purpura on the legs and buttocks? The pain can come days before them.",
   "Sore, swollen ankles or knees?",
   "A viral URTI 1 to 3 weeks ago?",
   "Red or dark urine? Black or bloody stool?",
   "Ill with fever and spots? Think of meningococcal sepsis."
  ],
  "tests": [
   {"test": "urine-re", "supports": "Blood or protein: the kidneys", "against": ""},
   {"test": "cbc", "supports": "", "against": "Thrombocytopenia mean another disease"},
   {"test": "rft", "supports": "If the urine is abnormal", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Intussusception, if the pain is severe", "against": ""}
  ],
  "exam": ["rash", "msk-look", "abdomen", "arms-bp", "testes"],
  "finds": [
   ["raised-purple", 3],
   ["purpura", 3],
   ["no-fade", 2],
   ["legs-buttocks", 3],
   ["swollen-one", 1],
   ["swollen-many", 2],
   ["puffy", 1]
  ],
  "first": [
   {"test": "urine-re", "when": null}
  ],
  "avoid": "Ibuprofen if the urine has blood or protein",
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "1 mg/kg orally once daily for 1 to 2 weeks, then stop in steps",
     "calc": {"mgPerKg": 1, "maxMg": 40, "per": "day", "roundTo": 2.5}
    },
    "note": "For bad abdomen or joint pain. First make sure it is not an intussusception.",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "weights": {"abdominal-pain": 1.2, "diarrhoea-vomiting": 0.3, "urine-symptoms": 0.3, "joint-pain": 0.7, "rash-itch": 0.8},
  "sources": ["guide"]
 },
 "strep-pharyngitis": {
  "page": "urti-child",
  "ask": [
   "Sore throat, or will not swallow? Young children often point to the abdomen instead.",
   "Fever, headache, no cough?",
   "Fine red rash?"
  ],
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg orally once daily for 10 days",
     "calc": {"mgPerKg": 50, "maxMg": 1000, "per": "day", "roundTo": 50, "perMl": 25}
    },
    "note": "The STG gives 15 mg/kg 3 times a day. Bigger children can take the 250 mg capsules or a 1 g tablet.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 1.5, "fever": 1.8, "sore-throat": 2.1, "headache": 0.6, "diarrhoea-vomiting": 0.5},
  "sources": ["stg2024", "imnci2025", "guide"]
 },
 "pneumonia": {
  "page": "pneumonia-child",
  "look": [
   {"sys": "resp", "text": "Tachypnoea (50 or more under 1 year, 40 from 1 year), indrawing, crackles at a base"}
  ],
  "ask": ["Cough, tachypnoea, grunting?", "Fever?", "Refuses to feed or drink?"],
  "tests": [
   {"test": "cxr", "supports": "Shadow at a base", "against": "Early film can be clear"}
  ],
  "finds": [
   ["fast-breathing", 3],
   ["indrawing", 3],
   ["severe-indrawing", 2],
   ["grunting", 2],
   ["flaring", 2],
   ["crackles-one", 3],
   ["bronchial", 2],
   ["dull", 2],
   ["pain-breath", 2]
  ],
  "exam": ["resp-look", "chest", "resp-tap"],
  "often": "count the breaths for a full minute: 50 or more under 1 year, 40 or more from 1 year, is fast",
  "act": {
   "text": "Chest indrawing, grunting or SpO₂ below 90%: oxygen, first injection of antibiotic, refer now",
   "words": ["chest indrawing", "indrawing", "grunting", "blue lips", "cyanosed", "cyanosis"]
  },
  "sources": ["imnci2025", "stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "25 mg/kg orally twice daily for 5 days",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25, "perMl": 25}
    },
    "note": "IMNCI 2025. The STG gives 15 mg/kg 3 times a day. Bigger children can take the 250 mg capsule.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IV or IM 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25, "perMl": 200}
    },
    "note": "First dose before referral, with gentamicin. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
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
     "text": "7.5 mg/kg IV or IM once daily",
     "calc": {"mgPerKg": 7.5, "maxMg": 400, "per": "day", "roundTo": 2, "perMl": 40}
    },
    "note": "With ampicillin. Reduce or space the doses if the kidneys are poor or the child is oliguric; check creatinine.",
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
  "weights": {
   "abdominal-pain": 1.5,
   "fever": 2.3,
   "cough": 2.3,
   "diarrhoea-vomiting": 0.5,
   "back-pain": 0.7,
   "chest-pain": 1.3,
   "breathlessness": 2.6
  }
 },
 "dka": {
  "page": "dka-child",
  "signs": [
   "passing a lot of urine",
   "passing much urine",
   "passes a lot of urine",
   "polyuria",
   "polydipsia",
   "very thirsty",
   "drinking a lot of water",
   "drinks a lot of water",
   "bed wetting again",
   "fruity breath",
   "diabetic",
   "known diabetes",
   "type 1 diabetes",
   "t1dm",
   "missed insulin"
  ],
  "ask": ["Drinking and polyuria? Bed-wetting again?", "Weight loss?", "Vomiting, with deep (Kussmaul) breathing?"],
  "act": {
   "text": "Thirst or polyuria with weight loss, vomiting or abdominal pain: RBS and urine ketones now; if both are high, start fluids slowly and refer",
   "words": ["kussmaul", "acidotic breathing", "fruity breath", "diabetic ketoacidosis"],
   "all": [
    [
     "passing a lot of urine",
     "passing much urine",
     "polyuria",
     "polydipsia",
     "very thirsty",
     "thirsty",
     "thirst",
     "excessive thirst",
     "drinking a lot",
     "drinks a lot",
     "bed wetting again",
     "diabetes",
     "diabetic",
     "t1dm",
     "missed insulin"
    ],
    [
     "vomiting",
     "vomited",
     "vomits",
     "vomit",
     "deep breathing",
     "fast breathing",
     "weight loss",
     "losing weight",
     "drowsy",
     "abdominal pain",
     "stomach pain"
    ]
   ]
  },
  "first": [
   {"test": "rbs", "when": null},
   {"test": "urine-ketones", "when": null}
  ],
  "sources": ["guide"],
  "avoid": "Insulin as a bolus, and fast fluids once out of shock",
  "treatment": [
   {
    "child": true,
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "10 mL/kg IV over 1 hour (in shock 20 mL/kg fast); then the slow fluids of the DKA chapter",
     "calc": {"mgPerKg": 10, "maxMg": 500, "per": "first hour", "roundTo": 5, "unit": "mL"}
    },
    "note": "Too much fluid too fast causes cerebral oedema. Insulin only after the first hour of fluid, in hospital, and never as a bolus.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {
   "abdominal-pain": 1.1,
   "diarrhoea-vomiting": 0.8,
   "urine-symptoms": 1.0,
   "breathlessness": 0.7,
   "dizziness": 0.5
  }
 },
 "enteric-fever": {
  "page": "enteric-child",
  "ask": [
   "Fever for 4 days or more?",
   "Loose stools or constipation? Not eating?",
   "Unsafe water, or others with typhoid?",
   "In the third week, sudden bad pain? The bowel may have burst."
  ],
  "finds": [
   ["toxic", 2],
   ["spleen", 2],
   ["liver-big", 2],
   ["all-over", 1],
   ["slow-for-fever", 1],
   ["rose-spots", 1]
  ],
  "first": [
   {"test": "blood-culture", "when": null}
  ],
  "treatment": [
   {
    "child": true,
    "formulary": "CEFIXIME",
    "formulation": "Cefixime 200mg tablet",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {
     "text": "10 mg/kg orally twice daily for 14 days",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 10}
    },
    "note": "Orally where azithromycin tablets are not stocked, or to finish after ceftriaxone.",
    "link": "#/drug/cefixime",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 6},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "When ill or vomiting; then cefixime orally. Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 1.2, "fever": 1.7, "diarrhoea-vomiting": 0.5},
  "sources": ["stg2024", "imnci2025", "guide"]
 },
 "acute-hepatitis": {
  "page": "hepatitis-child",
  "name": "Acute viral hepatitis",
  "tests": [
   {"test": "lft", "supports": "ALT and AST in the hundreds or more", "against": "A normal ALT"},
   {"test": "hbsag", "supports": "Hepatitis B", "against": ""},
   {"test": "inr", "supports": "Raised: the liver is failing, refer now", "against": ""}
  ],
  "ask": [
   "Jaundice, dark urine, pale stool?",
   "Not eating, tired, vomiting?",
   "Others at home or school with it? Unsafe water?",
   "Drowsy, bleeding, or odd behaviour? The liver may be failing.",
   "Paracetamol, herbs or TB medicines?"
  ],
  "finds": [
   ["jaundice", 3],
   ["liver-tender", 3],
   ["ruq-tender", 2],
   ["drowsy", 2],
   ["flap", 1]
  ],
  "avoid": "Paracetamol above the dose, and herbal medicines",
  "noFirstLineVerdict": "No medicine cures it. Fluids, food as wanted, rest; keep from school until 7 days after the yellow began (STG 2024). Refer if drowsy, bleeding or vomiting everything.",
  "short": "Acute viral hepatitis",
  "weights": {"abdominal-pain": 1.2, "fever": 0.7, "diarrhoea-vomiting": 0.5, "urine-symptoms": 0.4, "rash-itch": 0.3},
  "sources": ["stg2024", "imnci2025", "guide"]
 },
 "gastritis-ulcer": {
  "page": "apd-adult",
  "tests": [
   {"test": "h-pylori-stool", "supports": "H. pylori", "against": ""},
   {"test": "cbc", "supports": "Anaemia from slow bleeding", "against": ""},
   {"test": "stool-occult-blood", "supports": "Bleeding", "against": ""}
  ],
  "ask": [
   "Upper middle, with meals or at night?",
   "Ibuprofen or steroids?",
   "Melaena, or vomited blood?",
   "Parent with an ulcer or H. pylori?"
  ],
  "act": {
   "text": "Upper GI bleed: two IV lines, fluids, blood group and cross-match, refer",
   "words": [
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
   ]
  },
  "sources": ["neml2025", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once a day before breakfast for 4 weeks: 10 mg under 20 kg, 20 mg from 20 kg",
     "calc": {
      "bands": [
       {"to": 20, "text": "10 mg, half the grains"},
       {"from": 20, "text": "20 mg, 1 capsule"}
      ]
     }
    },
    "note": "The capsule can be opened into something sour, like yoghurt. Do not crush the grains.",
    "link": "#/drug/omeprazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 1.1, "diarrhoea-vomiting": 0.4}
 },
 "pancreatitis": {
  "page": "pancreatitis-adult",
  "ask": [
   "Constant upper pain, to the back, with much vomiting?",
   "A blow to the abdomen, as from handlebars?",
   "Mumps, gallstones, or a medicine such as valproate?"
  ],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE + SODIUM CHLORIDE",
    "formulation": "Dextrose 5% sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "While nil by mouth, IV through the day: 4 mL/kg an hour for the first 10 kg, 2 for the next 10, 1 for the rest",
     "calc": {"hourly": true}
    },
    "note": "Add what the nasogastric tube drains. Check the RBS.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "weights": {"abdominal-pain": 0.6}
 },
 "biliary": {
  "page": "gallstones-adult",
  "ask": [
   "Right upper pain after food?",
   "Fever with jaundice?",
   "Worms passed before? A roundworm can block the duct.",
   "A blood disease such as thalassaemia?"
  ],
  "act": {
   "text": "Possible cholangitis: IV antibiotics (see Treatment), refer for drainage",
   "words": ["cholangitis"],
   "all": [
    ["fever", "febrile", "rigors", "chills", "shivering"],
    ["jaundice", "jaundiced", "icterus", "icteric", "yellow eyes"]
   ],
   "sites": ["ruq", "upper"]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "7.5 mg/kg IV over 20 minutes, 8-hourly",
     "calc": {"mgPerKg": 7.5, "maxMg": 500, "per": "dose", "roundTo": 5, "perMl": 5}
    },
    "note": "Add it when the bowel may have burst.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 0.5}
 },
 "abdominal-tb": {
  "page": "tb-child",
  "ask": [
   "Weeks of pain with weight loss or no gain?",
   "Evening fever?",
   "Anyone at home with TB or a long cough?",
   "Swelling that comes and goes?"
  ],
  "finds": [
   ["shifting", 3],
   ["doughy", 3],
   ["matted", 2],
   ["rif-mass", 2],
   ["wasted", 2],
   ["no-gain", 2],
   ["falling", 2],
   ["all-nodes", 1]
  ],
  "sources": ["tb2024", "guide"],
  "noFirstLineVerdict": "TB medicines come through the national TB programme. Refer for tests, and trace the adult who has it.",
  "weights": {"abdominal-pain": 0.8, "diarrhoea-vomiting": 0.3}
 },
 "uti": {
  "page": "uti-child",
  "ask": [
   "Burning, passing urine often, wetting again?",
   "Smelly or cloudy urine?",
   "Fever? Then treat as pyelonephritis.",
   "Constipated? UTI before?",
   "Sore vulva, or a foreskin that balloons?"
  ],
  "tests": [
   {
    "test": "urine-re",
    "supports": "Pus cells, nitrite: take a clean-catch sample",
    "against": "A bag sample is good only when negative"
   },
   {"test": "urine-culture", "supports": "Before the antibiotic", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Under 2 years, or UTI again", "against": ""}
  ],
  "finds": [
   ["suprapubic", 2],
   ["stool-left", 1],
   ["vulva-red", 1],
   ["tight-foreskin", 1]
  ],
  "exam": ["abdomen", "loin", "penis", "vulva"],
  "first": [
   {"test": "urine-re", "when": null},
   {"test": "urine-culture", "when": null}
  ],
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 200mg + Trimethoprim 40mg) /5mL syrup (60mL) bottle",
    "classes": ["sulfonamide"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg of trimethoprim orally twice daily for 5 days",
     "calc": {"mgPerKg": 4, "maxMg": 160, "per": "dose", "roundTo": 4, "unit": "mg of trimethoprim", "perMl": 8}
    },
    "note": "STG 2024. The syrup holds 40 mg of trimethoprim in 5 mL. Change by the culture.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally 3 times daily for 5 days",
     "calc": {"mgPerKg": 15, "maxMg": 500, "per": "dose", "roundTo": 25, "perMl": 25}
    },
    "note": "The STG's choice. Many E. coli resist it, so send a urine culture first and change if no better in 2 days.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "CEFIXIME",
    "formulation": "Cefixime 200mg tablet",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {
     "text": "8 mg/kg orally once daily for 7 days",
     "calc": {"mgPerKg": 8, "maxMg": 400, "per": "day", "roundTo": 10}
    },
    "note": "Stocked at the referral hospitals. Better cover than amoxicillin.",
    "link": "#/drug/cefixime",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 6},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {
   "abdominal-pain": 1.9,
   "fever": 2,
   "diarrhoea-vomiting": 0.9,
   "urine-symptoms": 3.0,
   "vaginal-discharge": 1.0,
   "heavy-irregular-periods": 0.3
  }
 },
 "pyelonephritis": {
  "page": "uti-child",
  "ask": ["Fever with pain in the side, or fever with no other cause?", "Vomiting?", "UTI or kidney trouble before?"],
  "tests": [
   {"test": "urine-re", "supports": "Pus cells, nitrite", "against": ""},
   {"test": "urine-culture", "supports": "Before the antibiotic", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "A blocked or odd kidney", "against": ""}
  ],
  "finds": [
   ["loin-tender", 3],
   ["toxic", 2],
   ["suprapubic", 1]
  ],
  "first": [
   {"test": "urine-re", "when": null},
   {"test": "urine-culture", "when": null}
  ],
  "act": {
   "text": "Infection with possible sepsis: culture, IV fluids and IV antibiotic now (see Treatment), ultrasound for an obstructed kidney, refer",
   "words": ["urosepsis"],
   "all": [
    ["fever", "febrile", "rigors", "chills", "shivering"],
    [
     "confused",
     "confusion",
     "drowsy",
     "drowsiness",
     "hypotension",
     "hypotensive",
     "low bp",
     "bp low",
     "in shock",
     "shock",
     "collapse",
     "collapsed",
     "cold extremities",
     "cold peripheries",
     "fast breathing",
     "tachypnoea"
    ]
   ],
   "only": {
    "complaints": ["urine-symptoms"]
   }
  },
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "CEFIXIME",
    "formulation": "Cefixime 200mg tablet",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {
     "text": "8 mg/kg orally once daily for 7 to 10 days",
     "calc": {"mgPerKg": 8, "maxMg": 400, "per": "day", "roundTo": 10}
    },
    "note": "Stocked at the referral hospitals. Better cover than amoxicillin.",
    "link": "#/drug/cefixime",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 6},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IV or IM 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25, "perMl": 200}
    },
    "note": "First dose before referral, with gentamicin. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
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
     "text": "7.5 mg/kg IV or IM once daily",
     "calc": {"mgPerKg": 7.5, "maxMg": 400, "per": "day", "roundTo": 2, "perMl": 40}
    },
    "note": "With ampicillin. Reduce or space the doses if the kidneys are poor or the child is oliguric; check creatinine.",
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
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "50 to 80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found. The sum is for 50",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "The tablet is stocked at the referral hospitals. Here, give the first injections listed below and refer a child who is ill, vomiting, or under 1 year.",
  "weights": {"abdominal-pain": 1.2, "fever": 0.8, "urine-symptoms": 0.8, "back-pain": 1.4}
 },
 "kidney-stone": {
  "page": "stones-adult",
  "tests": [
   {"test": "urine-re", "supports": "Blood", "against": "No blood makes a stone less likely"},
   {"test": "ultrasound-abdomen", "supports": "A stone, or a swollen kidney", "against": ""},
   {"test": "rft", "supports": "Kidneys", "against": ""}
  ],
  "ask": ["Bouts of pain from the loin to the groin?", "Red urine?", "Stones in the family?"],
  "act": {
   "text": "Possible infected obstructed kidney: IV antibiotics (see Treatment), ultrasound, refer now",
   "words": ["pyonephrosis", "infected hydronephrosis"],
   "all": [
    ["fever", "febrile", "rigors", "chills", "shivering"],
    [
     "loin to groin",
     "renal colic",
     "ureteric colic",
     "kidney stone",
     "kidney stones",
     "renal stone",
     "renal stones",
     "ureteric stone",
     "ureteric calculus",
     "renal calculus",
     "hydronephrosis"
    ]
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 0.6, "urine-symptoms": 0.5, "back-pain": 0.6}
 },
 "nephrotic": {
  "page": "nephrotic-child",
  "look": [
   {"sys": "general", "text": "Puffy eyes, pedal oedema, shifting dullness; protein in the urine"}
  ],
  "signs": [
   "nephrotic",
   "nephrotic syndrome",
   "puffy face",
   "facial puffiness",
   "puffiness of face",
   "swelling of face",
   "swollen face",
   "puffy eyes",
   "periorbital puffiness",
   "periorbital swelling",
   "anasarca"
  ],
  "name": "Nephrotic syndrome, with possible bacterial peritonitis",
  "short": "Nephrotic syndrome",
  "ask": [
   "Puffy eyes in the morning, swelling of the feet or abdomen?",
   "Frothy urine, oliguria?",
   "Now fever and abdominal pain? The fluid is infected until shown otherwise.",
   "On steroids?"
  ],
  "tests": [
   {"test": "urine-re", "supports": "Protein 3+", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "blood-culture", "supports": "Before the antibiotic", "against": ""}
  ],
  "exam": ["face", "jvp-legs", "abd-tap", "abdomen", "testes", "arms-bp"],
  "finds": [
   ["puffy", 3],
   ["oedema", 3],
   ["shifting", 3],
   ["flanks-full", 2],
   ["all-over", 2],
   ["rebound", 2]
  ],
  "first": [
   {"test": "urine-re", "when": null}
  ],
  "act": {
   "text": "Swelling with abdominal pain or fever: possible peritonitis. Blood culture, first injection of antibiotic, refer now",
   "words": ["spontaneous bacterial peritonitis"],
   "all": [
    [
     "nephrotic",
     "nephrotic syndrome",
     "puffy face",
     "facial puffiness",
     "swelling of face",
     "swollen legs",
     "anasarca"
    ],
    ["fever", "febrile", "abdominal pain", "stomach pain", "belly pain"]
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "No oral medicine for the pain. If it could be infected, give the injection and refer.",
  "weights": {"abdominal-pain": 0.7, "urine-symptoms": 0.6}
 },
 "testicular-torsion": {
  "page": "acute-scrotum-child",
  "ask": [
   "Boys often say only that the abdomen hurts: ask, and look.",
   "Sudden, with vomiting?",
   "How many hours? Best within 6."
  ],
  "act": {
   "text": "Possible torsion: surgeon now; best within 6 hours",
   "words": [
    "testicular pain",
    "testis pain",
    "pain in testis",
    "pain in the testis",
    "scrotal pain",
    "testicular swelling",
    "scrotal swelling",
    "swollen testis",
    "swollen scrotum",
    "high riding testis",
    "tender testis"
   ],
   "unless": ["painless", "no pain", "without pain", "not painful"]
  },
  "exam": ["testes", "hernia-scars"],
  "often": "look at the testes of every boy with abdominal pain",
  "sources": ["guide", "who-pocket2013"],
  "treatment": [
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 150mg/mL for both IM and IV injection (2mL) ampoule",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg IV over 15 minutes every 6 hours (under 10 kg: 10 mg/kg); not more than 60 mg/kg a day",
     "calc": {
      "mgPerKg": 15,
      "maxMg": 750,
      "per": "dose",
      "roundTo": 5,
      "perMl": 150,
      "under": {"kg": 10, "mgPerKg": 10}
     }
    },
    "note": "When nil by mouth.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "The treatment is surgery, within 6 hours if possible. Treat the pain and send him now.",
  "weights": {"abdominal-pain": 1.1, "urine-symptoms": 0.5}
 },
 "ovarian-cyst-torsion": {
  "page": "ovarian-torsion",
  "who": "f",
  "ask": ["Sudden pain low on one side, with vomiting?", "The same pain before, that went away?"],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "A large ovary or a cyst", "against": ""}
  ],
  "finds": [
   ["one-side-low", 3],
   ["low-mass", 3],
   ["guarding", 2]
  ],
  "exam": ["abdomen"],
  "first": [
   {"test": "ultrasound-abdomen", "when": null}
  ],
  "act": {
   "text": "Possible twisted ovary: nil by mouth, ultrasound and a surgeon today",
   "words": ["ovarian torsion", "twisted ovary", "torsion of ovary"]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "The treatment is surgery. Treat the pain and refer today.",
  "weights": {"abdominal-pain": 0.9, "heavy-irregular-periods": 0.1}
 },
 "period-pain": {
  "page": "endometriosis-dysmenorrhoea",
  "who": "f",
  "name": "Dysmenorrhoea",
  "short": "Dysmenorrhoea",
  "ask": ["Periods begun? Pain with them?", "Pain every month but no period yet? The hymen may be closed."],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "Blood behind an imperforate hymen", "against": ""}
  ],
  "finds": [
   ["suprapubic", 1],
   ["low-mass", 2],
   ["hymen-blue", 3]
  ],
  "exam": ["abdomen", "vulva"],
  "sources": ["guide", "neml2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"abdominal-pain": 0.9, "back-pain": 0.5, "heavy-irregular-periods": 0.5}
 },
 "ectopic-pregnancy": {
  "page": "ectopic-preg",
  "often": "test any girl whose periods have begun, or who shows signs of puberty",
  "who": "f",
  "ask": [
   "Periods begun? A late one?",
   "Ask her alone and gently. A pregnancy at this age means abuse until shown otherwise."
  ],
  "act": {
   "text": "Possible ectopic: two IV lines, blood group, ultrasound, refer now",
   "words": [
    "missed period",
    "missed periods",
    "missed her period",
    "missed my period",
    "period is late",
    "period late",
    "late period",
    "overdue period",
    "amenorrhoea",
    "amenorrhea",
    "positive pregnancy test",
    "pregnancy test positive",
    "upt positive",
    "positive upt"
   ],
   "all": [
    ["pain", "ache", "cramps", "cramp"],
    ["collapse", "collapsed", "fainted", "fainting", "syncope", "passed out", "loss of consciousness"]
   ],
   "sex": "f",
   "only": {
    "complaints": ["abdominal-pain"],
    "words": [
     "pain",
     "ache",
     "cramps",
     "cramp",
     "bleeding",
     "spotting",
     "collapse",
     "collapsed",
     "fainted",
     "fainting",
     "syncope",
     "passed out",
     "blackout",
     "blacked out",
     "loss of consciousness",
     "lost consciousness",
     "loc",
     "unconscious",
     "shoulder tip"
    ]
   },
   "more": [
    {
     "text": "Possible ectopic: two IV lines, blood group, ultrasound, refer now",
     "words": ["ruptured ectopic"],
     "sex": "f",
     "only": {
      "complaints": ["vaginal-discharge"]
     },
     "all": [
      ["blood stained", "blood tinged", "bloody", "brownish", "brown discharge"],
      [
       "missed period",
       "missed periods",
       "missed her period",
       "missed my period",
       "period is late",
       "period late",
       "late period",
       "overdue period",
       "amenorrhoea",
       "amenorrhea",
       "positive pregnancy test",
       "pregnancy test positive",
       "upt positive",
       "positive upt"
      ]
     ]
    },
    {
     "text": "Late period, bleeding or a positive test, with lower abdominal pain, shoulder pain or syncope: ectopic until shown otherwise. Two IV lines, blood group, ultrasound, refer now",
     "words": ["ruptured ectopic"],
     "sex": "f",
     "only": {
      "complaints": ["heavy-irregular-periods"]
     },
     "ticked": true,
     "all": [
      [
       "missed period",
       "missed periods",
       "missed her period",
       "missed my period",
       "period is late",
       "period late",
       "late period",
       "overdue period",
       "amenorrhoea",
       "amenorrhea",
       "positive pregnancy test",
       "pregnancy test positive",
       "upt positive",
       "positive upt",
       "missed period",
       "missed periods",
       "missed menses",
       "missed menstruation",
       "missed her period",
       "missed her periods",
       "missed her menses",
       "missed her menstruation",
       "missed my period",
       "missed my periods",
       "missed my menses",
       "missed my menstruation",
       "missing period",
       "missing periods",
       "missing menses",
       "missing menstruation",
       "late period",
       "late periods",
       "late menses",
       "late menstruation",
       "overdue period",
       "overdue periods",
       "overdue menses",
       "overdue menstruation",
       "delayed period",
       "delayed periods",
       "delayed menses",
       "delayed menstruation",
       "skipped period",
       "skipped periods",
       "skipped menses",
       "skipped menstruation",
       "skipping period",
       "skipping periods",
       "skipping menses",
       "skipping menstruation",
       "no period",
       "no periods",
       "no menses",
       "no menstruation",
       "absent period",
       "absent periods",
       "absent menses",
       "absent menstruation",
       "absence of period",
       "absence of periods",
       "absence of menses",
       "absence of menstruation",
       "stopped period",
       "stopped periods",
       "stopped menses",
       "stopped menstruation",
       "stoppage of period",
       "stoppage of periods",
       "stoppage of menses",
       "stoppage of menstruation",
       "cessation of period",
       "cessation of periods",
       "cessation of menses",
       "cessation of menstruation",
       "not had period",
       "not had periods",
       "not had menses",
       "not had menstruation",
       "not had her period",
       "not had her periods",
       "not had her menses",
       "not had her menstruation",
       "not got period",
       "not got periods",
       "not got menses",
       "not got menstruation",
       "not got her period",
       "not got her periods",
       "not got her menses",
       "not got her menstruation",
       "not got my period",
       "not got my periods",
       "not got my menses",
       "not got my menstruation",
       "did not get period",
       "did not get periods",
       "did not get menses",
       "did not get menstruation",
       "did not get her period",
       "did not get her periods",
       "did not get her menses",
       "did not get her menstruation",
       "not get period",
       "not get periods",
       "not get menses",
       "not get menstruation",
       "not get her period",
       "not get her periods",
       "not get her menses",
       "not get her menstruation",
       "did not have period",
       "did not have periods",
       "did not have menses",
       "did not have menstruation",
       "not getting period",
       "not getting periods",
       "not getting menses",
       "not getting menstruation",
       "not getting her period",
       "not getting her periods",
       "not getting her menses",
       "not getting her menstruation",
       "not having period",
       "not having periods",
       "not having menses",
       "not having menstruation",
       "not seen her period",
       "not seen her periods",
       "not seen her menses",
       "not seen her menstruation",
       "not seen period",
       "not seen periods",
       "not seen menses",
       "not seen menstruation",
       "without period",
       "without periods",
       "without menses",
       "without menstruation",
       "period late",
       "period is late",
       "period are late",
       "period overdue",
       "period is overdue",
       "period delayed",
       "period is delayed",
       "period missed",
       "period missing",
       "period stopped",
       "period has stopped",
       "period have stopped",
       "period absent",
       "period not come",
       "period not coming",
       "period has not come",
       "period have not come",
       "period did not come",
       "period not started",
       "period late by",
       "periods late",
       "periods is late",
       "periods are late",
       "periods overdue",
       "periods is overdue",
       "periods delayed",
       "periods is delayed",
       "periods missed",
       "periods missing",
       "periods stopped",
       "periods has stopped",
       "periods have stopped",
       "periods absent",
       "periods not come",
       "periods not coming",
       "periods has not come",
       "periods have not come",
       "periods did not come",
       "periods not started",
       "periods late by",
       "menses late",
       "menses is late",
       "menses are late",
       "menses overdue",
       "menses is overdue",
       "menses delayed",
       "menses is delayed",
       "menses missed",
       "menses missing",
       "menses stopped",
       "menses has stopped",
       "menses have stopped",
       "menses absent",
       "menses not come",
       "menses not coming",
       "menses has not come",
       "menses have not come",
       "menses did not come",
       "menses not started",
       "menses late by",
       "menstruation late",
       "menstruation is late",
       "menstruation are late",
       "menstruation overdue",
       "menstruation is overdue",
       "menstruation delayed",
       "menstruation is delayed",
       "menstruation missed",
       "menstruation missing",
       "menstruation stopped",
       "menstruation has stopped",
       "menstruation have stopped",
       "menstruation absent",
       "menstruation not come",
       "menstruation not coming",
       "menstruation has not come",
       "menstruation have not come",
       "menstruation did not come",
       "menstruation not started",
       "menstruation late by",
       "delay in periods",
       "delay in period",
       "delay in menses",
       "delay of periods",
       "delay of menses",
       "amenorrhoea",
       "amenorrhea",
       "amenorrhoe",
       "amenorrhoeic",
       "amenorhea",
       "amenorhoea",
       "secondary amenorrhoea",
       "secondary amenorrhea",
       "not menstruating",
       "period is 2 days late",
       "period is 3 days late",
       "period is 4 days late",
       "period is 5 days late",
       "period is 6 days late",
       "period is 7 days late",
       "period is 10 days late",
       "period is 15 days late",
       "period is 1 week late",
       "period is one week late",
       "period is 2 weeks late",
       "period is two weeks late",
       "period is 3 weeks late",
       "period is 4 weeks late",
       "period is 1 month late",
       "period is 2 months late",
       "period 2 days late",
       "period 3 days late",
       "period 4 days late",
       "period 5 days late",
       "period 6 days late",
       "period 7 days late",
       "period 10 days late",
       "period 15 days late",
       "period 1 week late",
       "period one week late",
       "period 2 weeks late",
       "period two weeks late",
       "period 3 weeks late",
       "period 4 weeks late",
       "period 1 month late",
       "period 2 months late",
       "periods 2 days late",
       "periods 3 days late",
       "periods 4 days late",
       "periods 5 days late",
       "periods 6 days late",
       "periods 7 days late",
       "periods 10 days late",
       "periods 15 days late",
       "periods 1 week late",
       "periods one week late",
       "periods 2 weeks late",
       "periods two weeks late",
       "periods 3 weeks late",
       "periods 4 weeks late",
       "periods 1 month late",
       "periods 2 months late",
       "menses 2 days late",
       "menses 3 days late",
       "menses 4 days late",
       "menses 5 days late",
       "menses 6 days late",
       "menses 7 days late",
       "menses 10 days late",
       "menses 15 days late",
       "menses 1 week late",
       "menses one week late",
       "menses 2 weeks late",
       "menses two weeks late",
       "menses 3 weeks late",
       "menses 4 weeks late",
       "menses 1 month late",
       "menses 2 months late",
       "gap of 6 weeks between periods",
       "gap of 7 weeks between periods",
       "gap of 8 weeks between periods",
       "gap of 45 days between periods",
       "gap of 50 days between periods",
       "gap of 60 days between periods",
       "gap of 2 months between periods",
       "gap of two months between periods",
       "gap of 3 months between periods",
       "gap of three months between periods",
       "gap of 4 months between periods",
       "gap of 5 months between periods",
       "gap of 6 months between periods",
       "gap between periods",
       "long gap between periods",
       "long gaps between periods",
       "mc not coming",
       "mc not come",
       "mc missed",
       "missed mc",
       "mc late",
       "mc delayed",
       "no mc",
       "monthly not coming",
       "monthly bleeding not coming",
       "monthly bleeding stopped",
       "missed peroid",
       "missed peroids",
       "menarche not reached",
       "pregnant",
       "is pregnant",
       "in pregnancy",
       "early pregnancy",
       "during pregnancy",
       "while pregnant",
       "gravida",
       "primigravida",
       "primi",
       "earlypregnancy",
       "pregnancy test positive",
       "positive pregnancy test",
       "upt positive",
       "positive upt",
       "upt pos",
       "hcg positive",
       "possible pregnancy",
       "first trimester",
       "1st trimester",
       "gestation",
       "bleeding in pregnancy",
       "bleeding in early pregnancy",
       "bleeding during pregnancy",
       "bleeding while pregnant",
       "bleeding in first trimester",
       "bleeding in the first trimester",
       "bleeding in 1st trimester",
       "bleeding with pregnancy",
       "bleed in pregnancy",
       "bleed in early pregnancy",
       "bleed during pregnancy",
       "bleed while pregnant",
       "bleed in first trimester",
       "bleed in the first trimester",
       "bleed in 1st trimester",
       "bleed with pregnancy",
       "spotting in pregnancy",
       "spotting in early pregnancy",
       "spotting during pregnancy",
       "spotting while pregnant",
       "spotting in first trimester",
       "spotting in the first trimester",
       "spotting in 1st trimester",
       "spotting with pregnancy",
       "bleeding pv in pregnancy",
       "bleeding pv in early pregnancy",
       "bleeding pv during pregnancy",
       "bleeding pv while pregnant",
       "bleeding pv in first trimester",
       "bleeding pv in the first trimester",
       "bleeding pv in 1st trimester",
       "bleeding pv with pregnancy",
       "vaginal bleeding in pregnancy",
       "vaginal bleeding in early pregnancy",
       "vaginal bleeding during pregnancy",
       "vaginal bleeding while pregnant",
       "vaginal bleeding in first trimester",
       "vaginal bleeding in the first trimester",
       "vaginal bleeding in 1st trimester",
       "vaginal bleeding with pregnancy",
       "pv bleeding in pregnancy",
       "pv bleeding in early pregnancy",
       "pv bleeding during pregnancy",
       "pv bleeding while pregnant",
       "pv bleeding in first trimester",
       "pv bleeding in the first trimester",
       "pv bleeding in 1st trimester",
       "pv bleeding with pregnancy",
       "pv bleed in pregnancy",
       "pv bleed in early pregnancy",
       "pv bleed during pregnancy",
       "pv bleed while pregnant",
       "pv bleed in first trimester",
       "pv bleed in the first trimester",
       "pv bleed in 1st trimester",
       "pv bleed with pregnancy",
       "heavy bleeding in pregnancy",
       "heavy bleeding in early pregnancy",
       "heavy bleeding during pregnancy",
       "heavy bleeding while pregnant",
       "heavy bleeding in first trimester",
       "heavy bleeding in the first trimester",
       "heavy bleeding in 1st trimester",
       "heavy bleeding with pregnancy",
       "blood pv in pregnancy",
       "blood pv in early pregnancy",
       "blood pv during pregnancy",
       "blood pv while pregnant",
       "blood pv in first trimester",
       "blood pv in the first trimester",
       "blood pv in 1st trimester",
       "blood pv with pregnancy",
       "bleeding per vagina in pregnancy",
       "bleeding per vagina in early pregnancy",
       "bleeding per vagina during pregnancy",
       "bleeding per vagina while pregnant",
       "bleeding per vagina in first trimester",
       "bleeding per vagina in the first trimester",
       "bleeding per vagina in 1st trimester",
       "bleeding per vagina with pregnancy",
       "bleeding per vaginum in pregnancy",
       "bleeding per vaginum in early pregnancy",
       "bleeding per vaginum during pregnancy",
       "bleeding per vaginum while pregnant",
       "bleeding per vaginum in first trimester",
       "bleeding per vaginum in the first trimester",
       "bleeding per vaginum in 1st trimester",
       "bleeding per vaginum with pregnancy",
       "pregnant with bleeding",
       "pregnant with bleed",
       "pregnant with spotting",
       "pregnant with bleeding pv",
       "pregnant with vaginal bleeding",
       "pregnant with pv bleeding",
       "pregnant with pv bleed",
       "pregnant with heavy bleeding",
       "pregnant with blood pv",
       "pregnant with bleeding per vagina",
       "pregnant with bleeding per vaginum",
       "pregnant and bleeding",
       "pregnant and bleed",
       "pregnant and spotting",
       "pregnant and bleeding pv",
       "pregnant and vaginal bleeding",
       "pregnant and pv bleeding",
       "pregnant and pv bleed",
       "pregnant and heavy bleeding",
       "pregnant and blood pv",
       "pregnant and bleeding per vagina",
       "pregnant and bleeding per vaginum",
       "pregnancy with bleeding",
       "pregnancy with bleed",
       "pregnancy with spotting",
       "pregnancy with bleeding pv",
       "pregnancy with vaginal bleeding",
       "pregnancy with pv bleeding",
       "pregnancy with pv bleed",
       "pregnancy with heavy bleeding",
       "pregnancy with blood pv",
       "pregnancy with bleeding per vagina",
       "pregnancy with bleeding per vaginum",
       "early pregnancy bleeding",
       "first trimester bleeding",
       "1st trimester bleeding",
       "threatened abortion",
       "threatened miscarriage",
       "threatening abortion",
       "threatening miscarriage",
       "threaten abortion",
       "threaten miscarriage",
       "incomplete abortion",
       "incomplete miscarriage",
       "inevitable abortion",
       "inevitable miscarriage",
       "missed abortion",
       "missed miscarriage",
       "impending abortion",
       "impending miscarriage",
       "retained products",
       "retained products of conception",
       "rpoc",
       "products of conception",
       "blighted ovum",
       "anembryonic pregnancy",
       "molar pregnancy",
       "vesicular mole",
       "hydatidiform mole",
       "hydatiform mole",
       "partial mole",
       "complete mole",
       "invasive mole"
      ],
      [
       "lower abdominal pain",
       "low abdominal pain",
       "lower belly pain",
       "low belly pain",
       "lower abdomen pain",
       "pain lower abdomen",
       "pain in lower abdomen",
       "pain in the lower abdomen",
       "pain low down",
       "pelvic pain",
       "suprapubic pain",
       "abdominal pain",
       "pain abdomen",
       "belly pain",
       "lower abdominal tenderness",
       "adnexal tenderness",
       "cervical motion tenderness",
       "pain on moving the cervix",
       "cervical excitation",
       "one sided pain",
       "pain one side",
       "pain on one side",
       "pain in one side",
       "unilateral pain",
       "right iliac fossa pain",
       "left iliac fossa pain",
       "pain in right iliac fossa",
       "pain in left iliac fossa",
       "pain in rif",
       "pain in lif",
       "pain in iliac fossa",
       "pain in the right iliac fossa",
       "pain in the left iliac fossa",
       "pain in the rif",
       "pain in the lif",
       "pain in the iliac fossa",
       "pain over right iliac fossa",
       "pain over left iliac fossa",
       "pain over rif",
       "pain over lif",
       "pain over iliac fossa",
       "tenderness in right iliac fossa",
       "tenderness in left iliac fossa",
       "tenderness in rif",
       "tenderness in lif",
       "tenderness in iliac fossa",
       "tender right iliac fossa",
       "tender left iliac fossa",
       "tender rif",
       "tender lif",
       "tender iliac fossa",
       "rif pain",
       "lif pain",
       "shoulder pain",
       "shoulder tip pain",
       "pain in shoulder",
       "pain at the shoulder tip",
       "severe abdominal pain",
       "stomach pain",
       "fainted",
       "fainting",
       "faint",
       "feels faint",
       "syncope",
       "collapsed",
       "collapse",
       "passed out",
       "loss of consciousness",
       "lost consciousness",
       "unconscious",
       "hypotension",
       "hypotensive",
       "low bp",
       "bp low",
       "in shock",
       "shock",
       "bp 50",
       "bp 60",
       "bp 70",
       "bp 80",
       "bp 85",
       "cold peripheries",
       "cold hands and feet",
       "cold and clammy",
       "cold clammy",
       "clammy",
       "fast pulse",
       "pulse fast",
       "tachycardia",
       "pulse 120",
       "pulse 121",
       "pulse 122",
       "pulse 123",
       "pulse 124",
       "pulse 125",
       "pulse 126",
       "pulse 127",
       "pulse 128",
       "pulse 129",
       "pulse 130",
       "pulse 131",
       "pulse 132",
       "pulse 133",
       "pulse 134",
       "pulse 135",
       "pulse 136",
       "pulse 137",
       "pulse 138",
       "pulse 139",
       "pulse 140",
       "pulse 141",
       "pulse 142",
       "pulse 143",
       "pulse 144",
       "pulse 145",
       "pulse 146",
       "pulse 147",
       "pulse 148",
       "pulse 149",
       "pulse 150",
       "pulse 151",
       "pulse 152",
       "pulse 153",
       "pulse 154",
       "pulse 155",
       "pulse 156",
       "pulse 157",
       "pulse 158",
       "pulse 159",
       "pulse 160",
       "pulse 161",
       "pulse 162",
       "pulse 163",
       "pulse 164",
       "pulse 165",
       "pulse 166",
       "pulse 167",
       "pulse 168",
       "pulse 169",
       "pulse 170",
       "pulse 171",
       "pulse 172",
       "pulse 173",
       "pulse 174",
       "pulse 175",
       "pulse 176",
       "pulse 177",
       "pulse 178",
       "pulse 179",
       "pulse 180",
       "hr 120",
       "hr 121",
       "hr 122",
       "hr 123",
       "hr 124",
       "hr 125",
       "hr 126",
       "hr 127",
       "hr 128",
       "hr 129",
       "hr 130",
       "hr 131",
       "hr 132",
       "hr 133",
       "hr 134",
       "hr 135",
       "hr 136",
       "hr 137",
       "hr 138",
       "hr 139",
       "hr 140",
       "hr 141",
       "hr 142",
       "hr 143",
       "hr 144",
       "hr 145",
       "hr 146",
       "hr 147",
       "hr 148",
       "hr 149",
       "hr 150",
       "hr 151",
       "hr 152",
       "hr 153",
       "hr 154",
       "hr 155",
       "hr 156",
       "hr 157",
       "hr 158",
       "hr 159",
       "hr 160",
       "hr 161",
       "hr 162",
       "hr 163",
       "hr 164",
       "hr 165",
       "hr 166",
       "hr 167",
       "hr 168",
       "hr 169",
       "hr 170",
       "hr 171",
       "hr 172",
       "hr 173",
       "hr 174",
       "hr 175",
       "hr 176",
       "hr 177",
       "hr 178",
       "hr 179",
       "hr 180",
       "pr 120",
       "pr 121",
       "pr 122",
       "pr 123",
       "pr 124",
       "pr 125",
       "pr 126",
       "pr 127",
       "pr 128",
       "pr 129",
       "pr 130",
       "pr 131",
       "pr 132",
       "pr 133",
       "pr 134",
       "pr 135",
       "pr 136",
       "pr 137",
       "pr 138",
       "pr 139",
       "pr 140",
       "pr 141",
       "pr 142",
       "pr 143",
       "pr 144",
       "pr 145",
       "pr 146",
       "pr 147",
       "pr 148",
       "pr 149",
       "pr 150",
       "pr 151",
       "pr 152",
       "pr 153",
       "pr 154",
       "pr 155",
       "pr 156",
       "pr 157",
       "pr 158",
       "pr 159",
       "pr 160",
       "pr 161",
       "pr 162",
       "pr 163",
       "pr 164",
       "pr 165",
       "pr 166",
       "pr 167",
       "pr 168",
       "pr 169",
       "pr 170",
       "pr 171",
       "pr 172",
       "pr 173",
       "pr 174",
       "pr 175",
       "pr 176",
       "pr 177",
       "pr 178",
       "pr 179",
       "pr 180",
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
       "unconscious"
      ]
     ],
     "unless": [
      "antepartum haemorrhage",
      "antepartum hemorrhage",
      "ante partum haemorrhage",
      "ante partum hemorrhage",
      "aph",
      "placenta praevia",
      "placenta previa",
      "low lying placenta",
      "abruption",
      "placental abruption",
      "abruptio placentae",
      "abruptio placenta",
      "laterpregnancy",
      "third trimester",
      "3rd trimester",
      "late pregnancy",
      "later pregnancy",
      "last trimester",
      "term pregnancy",
      "full term",
      "delivered 1 hour",
      "delivered one hour",
      "delivered an hour",
      "delivered 2 hours",
      "delivered 3 hours",
      "delivered 4 hours",
      "delivered 5 hours",
      "delivered 6 hours",
      "delivered 7 hours",
      "delivered 8 hours",
      "delivered 9 hours",
      "delivered 10 hours",
      "delivered 11 hours",
      "delivered 12 hours",
      "delivered 13 hours",
      "delivered 14 hours",
      "delivered 15 hours",
      "delivered 16 hours",
      "delivered 17 hours",
      "delivered 18 hours",
      "delivered 19 hours",
      "delivered 20 hours",
      "delivered 21 hours",
      "delivered 22 hours",
      "delivered 23 hours",
      "delivered 24 hours",
      "delivered this morning",
      "delivered last night",
      "delivered just now",
      "delivered tonight",
      "delivered at home 1 hour",
      "delivered at home one hour",
      "delivered at home an hour",
      "delivered at home 2 hours",
      "delivered at home 3 hours",
      "delivered at home 4 hours",
      "delivered at home 5 hours",
      "delivered at home 6 hours",
      "delivered at home 7 hours",
      "delivered at home 8 hours",
      "delivered at home 9 hours",
      "delivered at home 10 hours",
      "delivered at home 11 hours",
      "delivered at home 12 hours",
      "delivered at home 13 hours",
      "delivered at home 14 hours",
      "delivered at home 15 hours",
      "delivered at home 16 hours",
      "delivered at home 17 hours",
      "delivered at home 18 hours",
      "delivered at home 19 hours",
      "delivered at home 20 hours",
      "delivered at home 21 hours",
      "delivered at home 22 hours",
      "delivered at home 23 hours",
      "delivered at home 24 hours",
      "delivered at home this morning",
      "delivered at home last night",
      "delivered at home just now",
      "delivered at home tonight",
      "home delivery 1 hour",
      "home delivery one hour",
      "home delivery an hour",
      "home delivery 2 hours",
      "home delivery 3 hours",
      "home delivery 4 hours",
      "home delivery 5 hours",
      "home delivery 6 hours",
      "home delivery 7 hours",
      "home delivery 8 hours",
      "home delivery 9 hours",
      "home delivery 10 hours",
      "home delivery 11 hours",
      "home delivery 12 hours",
      "home delivery 13 hours",
      "home delivery 14 hours",
      "home delivery 15 hours",
      "home delivery 16 hours",
      "home delivery 17 hours",
      "home delivery 18 hours",
      "home delivery 19 hours",
      "home delivery 20 hours",
      "home delivery 21 hours",
      "home delivery 22 hours",
      "home delivery 23 hours",
      "home delivery 24 hours",
      "home delivery this morning",
      "home delivery last night",
      "home delivery just now",
      "home delivery tonight",
      "gave birth 1 hour",
      "gave birth one hour",
      "gave birth an hour",
      "gave birth 2 hours",
      "gave birth 3 hours",
      "gave birth 4 hours",
      "gave birth 5 hours",
      "gave birth 6 hours",
      "gave birth 7 hours",
      "gave birth 8 hours",
      "gave birth 9 hours",
      "gave birth 10 hours",
      "gave birth 11 hours",
      "gave birth 12 hours",
      "gave birth 13 hours",
      "gave birth 14 hours",
      "gave birth 15 hours",
      "gave birth 16 hours",
      "gave birth 17 hours",
      "gave birth 18 hours",
      "gave birth 19 hours",
      "gave birth 20 hours",
      "gave birth 21 hours",
      "gave birth 22 hours",
      "gave birth 23 hours",
      "gave birth 24 hours",
      "gave birth this morning",
      "gave birth last night",
      "gave birth just now",
      "gave birth tonight",
      "delivered 1 days",
      "delivered 2 days",
      "delivered 3 days",
      "delivered 4 days",
      "delivered 5 days",
      "delivered 6 days",
      "delivered 7 days",
      "delivered 8 days",
      "delivered 9 days",
      "delivered 10 days",
      "delivered 11 days",
      "delivered 12 days",
      "delivered 13 days",
      "delivered 14 days",
      "delivered 15 days",
      "delivered 16 days",
      "delivered 17 days",
      "delivered 18 days",
      "delivered 19 days",
      "delivered 20 days",
      "delivered 21 days",
      "delivered 22 days",
      "delivered 23 days",
      "delivered 24 days",
      "delivered 25 days",
      "delivered 26 days",
      "delivered 27 days",
      "delivered 28 days",
      "delivered 29 days",
      "delivered 30 days",
      "delivered 31 days",
      "delivered 32 days",
      "delivered 33 days",
      "delivered 34 days",
      "delivered 35 days",
      "delivered 36 days",
      "delivered 37 days",
      "delivered 38 days",
      "delivered 39 days",
      "delivered 40 days",
      "delivered 41 days",
      "delivered 42 days",
      "delivered 1 day",
      "delivered 1 week",
      "delivered 2 weeks",
      "delivered 3 weeks",
      "delivered 4 weeks",
      "delivered 5 weeks",
      "delivered 6 weeks",
      "delivered one week",
      "delivered two weeks",
      "delivered three weeks",
      "delivered four weeks",
      "delivered last week",
      "delivered yesterday",
      "delivered today",
      "delivered last month",
      "delivered 1 month",
      "delivered at home 1 days",
      "delivered at home 2 days",
      "delivered at home 3 days",
      "delivered at home 4 days",
      "delivered at home 5 days",
      "delivered at home 6 days",
      "delivered at home 7 days",
      "delivered at home 8 days",
      "delivered at home 9 days",
      "delivered at home 10 days",
      "delivered at home 11 days",
      "delivered at home 12 days",
      "delivered at home 13 days",
      "delivered at home 14 days",
      "delivered at home 15 days",
      "delivered at home 16 days",
      "delivered at home 17 days",
      "delivered at home 18 days",
      "delivered at home 19 days",
      "delivered at home 20 days",
      "delivered at home 21 days",
      "delivered at home 22 days",
      "delivered at home 23 days",
      "delivered at home 24 days",
      "delivered at home 25 days",
      "delivered at home 26 days",
      "delivered at home 27 days",
      "delivered at home 28 days",
      "delivered at home 29 days",
      "delivered at home 30 days",
      "delivered at home 31 days",
      "delivered at home 32 days",
      "delivered at home 33 days",
      "delivered at home 34 days",
      "delivered at home 35 days",
      "delivered at home 36 days",
      "delivered at home 37 days",
      "delivered at home 38 days",
      "delivered at home 39 days",
      "delivered at home 40 days",
      "delivered at home 41 days",
      "delivered at home 42 days",
      "delivered at home 1 day",
      "delivered at home 1 week",
      "delivered at home 2 weeks",
      "delivered at home 3 weeks",
      "delivered at home 4 weeks",
      "delivered at home 5 weeks",
      "delivered at home 6 weeks",
      "delivered at home one week",
      "delivered at home two weeks",
      "delivered at home three weeks",
      "delivered at home four weeks",
      "delivered at home last week",
      "delivered at home yesterday",
      "delivered at home today",
      "delivered at home last month",
      "delivered at home 1 month",
      "delivered baby 1 days",
      "delivered baby 2 days",
      "delivered baby 3 days",
      "delivered baby 4 days",
      "delivered baby 5 days",
      "delivered baby 6 days",
      "delivered baby 7 days",
      "delivered baby 8 days",
      "delivered baby 9 days",
      "delivered baby 10 days",
      "delivered baby 11 days",
      "delivered baby 12 days",
      "delivered baby 13 days",
      "delivered baby 14 days",
      "delivered baby 15 days",
      "delivered baby 16 days",
      "delivered baby 17 days",
      "delivered baby 18 days",
      "delivered baby 19 days",
      "delivered baby 20 days",
      "delivered baby 21 days",
      "delivered baby 22 days",
      "delivered baby 23 days",
      "delivered baby 24 days",
      "delivered baby 25 days",
      "delivered baby 26 days",
      "delivered baby 27 days",
      "delivered baby 28 days",
      "delivered baby 29 days",
      "delivered baby 30 days",
      "delivered baby 31 days",
      "delivered baby 32 days",
      "delivered baby 33 days",
      "delivered baby 34 days",
      "delivered baby 35 days",
      "delivered baby 36 days",
      "delivered baby 37 days",
      "delivered baby 38 days",
      "delivered baby 39 days",
      "delivered baby 40 days",
      "delivered baby 41 days",
      "delivered baby 42 days",
      "delivered baby 1 day",
      "delivered baby 1 week",
      "delivered baby 2 weeks",
      "delivered baby 3 weeks",
      "delivered baby 4 weeks",
      "delivered baby 5 weeks",
      "delivered baby 6 weeks",
      "delivered baby one week",
      "delivered baby two weeks",
      "delivered baby three weeks",
      "delivered baby four weeks",
      "delivered baby last week",
      "delivered baby yesterday",
      "delivered baby today",
      "delivered baby last month",
      "delivered baby 1 month",
      "delivery 1 days",
      "delivery 2 days",
      "delivery 3 days",
      "delivery 4 days",
      "delivery 5 days",
      "delivery 6 days",
      "delivery 7 days",
      "delivery 8 days",
      "delivery 9 days",
      "delivery 10 days",
      "delivery 11 days",
      "delivery 12 days",
      "delivery 13 days",
      "delivery 14 days",
      "delivery 15 days",
      "delivery 16 days",
      "delivery 17 days",
      "delivery 18 days",
      "delivery 19 days",
      "delivery 20 days",
      "delivery 21 days",
      "delivery 22 days",
      "delivery 23 days",
      "delivery 24 days",
      "delivery 25 days",
      "delivery 26 days",
      "delivery 27 days",
      "delivery 28 days",
      "delivery 29 days",
      "delivery 30 days",
      "delivery 31 days",
      "delivery 32 days",
      "delivery 33 days",
      "delivery 34 days",
      "delivery 35 days",
      "delivery 36 days",
      "delivery 37 days",
      "delivery 38 days",
      "delivery 39 days",
      "delivery 40 days",
      "delivery 41 days",
      "delivery 42 days",
      "delivery 1 day",
      "delivery 1 week",
      "delivery 2 weeks",
      "delivery 3 weeks",
      "delivery 4 weeks",
      "delivery 5 weeks",
      "delivery 6 weeks",
      "delivery one week",
      "delivery two weeks",
      "delivery three weeks",
      "delivery four weeks",
      "delivery last week",
      "delivery yesterday",
      "delivery today",
      "delivery last month",
      "delivery 1 month",
      "normal delivery 1 days",
      "normal delivery 2 days",
      "normal delivery 3 days",
      "normal delivery 4 days",
      "normal delivery 5 days",
      "normal delivery 6 days",
      "normal delivery 7 days",
      "normal delivery 8 days",
      "normal delivery 9 days",
      "normal delivery 10 days",
      "normal delivery 11 days",
      "normal delivery 12 days",
      "normal delivery 13 days",
      "normal delivery 14 days",
      "normal delivery 15 days",
      "normal delivery 16 days",
      "normal delivery 17 days",
      "normal delivery 18 days",
      "normal delivery 19 days",
      "normal delivery 20 days",
      "normal delivery 21 days",
      "normal delivery 22 days",
      "normal delivery 23 days",
      "normal delivery 24 days",
      "normal delivery 25 days",
      "normal delivery 26 days",
      "normal delivery 27 days",
      "normal delivery 28 days",
      "normal delivery 29 days",
      "normal delivery 30 days",
      "normal delivery 31 days",
      "normal delivery 32 days",
      "normal delivery 33 days",
      "normal delivery 34 days",
      "normal delivery 35 days",
      "normal delivery 36 days",
      "normal delivery 37 days",
      "normal delivery 38 days",
      "normal delivery 39 days",
      "normal delivery 40 days",
      "normal delivery 41 days",
      "normal delivery 42 days",
      "normal delivery 1 day",
      "normal delivery 1 week",
      "normal delivery 2 weeks",
      "normal delivery 3 weeks",
      "normal delivery 4 weeks",
      "normal delivery 5 weeks",
      "normal delivery 6 weeks",
      "normal delivery one week",
      "normal delivery two weeks",
      "normal delivery three weeks",
      "normal delivery four weeks",
      "normal delivery last week",
      "normal delivery yesterday",
      "normal delivery today",
      "normal delivery last month",
      "normal delivery 1 month",
      "home delivery 1 days",
      "home delivery 2 days",
      "home delivery 3 days",
      "home delivery 4 days",
      "home delivery 5 days",
      "home delivery 6 days",
      "home delivery 7 days",
      "home delivery 8 days",
      "home delivery 9 days",
      "home delivery 10 days",
      "home delivery 11 days",
      "home delivery 12 days",
      "home delivery 13 days",
      "home delivery 14 days",
      "home delivery 15 days",
      "home delivery 16 days",
      "home delivery 17 days",
      "home delivery 18 days",
      "home delivery 19 days",
      "home delivery 20 days",
      "home delivery 21 days",
      "home delivery 22 days",
      "home delivery 23 days",
      "home delivery 24 days",
      "home delivery 25 days",
      "home delivery 26 days",
      "home delivery 27 days",
      "home delivery 28 days",
      "home delivery 29 days",
      "home delivery 30 days",
      "home delivery 31 days",
      "home delivery 32 days",
      "home delivery 33 days",
      "home delivery 34 days",
      "home delivery 35 days",
      "home delivery 36 days",
      "home delivery 37 days",
      "home delivery 38 days",
      "home delivery 39 days",
      "home delivery 40 days",
      "home delivery 41 days",
      "home delivery 42 days",
      "home delivery 1 day",
      "home delivery 1 week",
      "home delivery 2 weeks",
      "home delivery 3 weeks",
      "home delivery 4 weeks",
      "home delivery 5 weeks",
      "home delivery 6 weeks",
      "home delivery one week",
      "home delivery two weeks",
      "home delivery three weeks",
      "home delivery four weeks",
      "home delivery last week",
      "home delivery yesterday",
      "home delivery today",
      "home delivery last month",
      "home delivery 1 month",
      "nvd 1 days",
      "nvd 2 days",
      "nvd 3 days",
      "nvd 4 days",
      "nvd 5 days",
      "nvd 6 days",
      "nvd 7 days",
      "nvd 8 days",
      "nvd 9 days",
      "nvd 10 days",
      "nvd 11 days",
      "nvd 12 days",
      "nvd 13 days",
      "nvd 14 days",
      "nvd 15 days",
      "nvd 16 days",
      "nvd 17 days",
      "nvd 18 days",
      "nvd 19 days",
      "nvd 20 days",
      "nvd 21 days",
      "nvd 22 days",
      "nvd 23 days",
      "nvd 24 days",
      "nvd 25 days",
      "nvd 26 days",
      "nvd 27 days",
      "nvd 28 days",
      "nvd 29 days",
      "nvd 30 days",
      "nvd 31 days",
      "nvd 32 days",
      "nvd 33 days",
      "nvd 34 days",
      "nvd 35 days",
      "nvd 36 days",
      "nvd 37 days",
      "nvd 38 days",
      "nvd 39 days",
      "nvd 40 days",
      "nvd 41 days",
      "nvd 42 days",
      "nvd 1 day",
      "nvd 1 week",
      "nvd 2 weeks",
      "nvd 3 weeks",
      "nvd 4 weeks",
      "nvd 5 weeks",
      "nvd 6 weeks",
      "nvd one week",
      "nvd two weeks",
      "nvd three weeks",
      "nvd four weeks",
      "nvd last week",
      "nvd yesterday",
      "nvd today",
      "nvd last month",
      "nvd 1 month",
      "svd 1 days",
      "svd 2 days",
      "svd 3 days",
      "svd 4 days",
      "svd 5 days",
      "svd 6 days",
      "svd 7 days",
      "svd 8 days",
      "svd 9 days",
      "svd 10 days",
      "svd 11 days",
      "svd 12 days",
      "svd 13 days",
      "svd 14 days",
      "svd 15 days",
      "svd 16 days",
      "svd 17 days",
      "svd 18 days",
      "svd 19 days",
      "svd 20 days",
      "svd 21 days",
      "svd 22 days",
      "svd 23 days",
      "svd 24 days",
      "svd 25 days",
      "svd 26 days",
      "svd 27 days",
      "svd 28 days",
      "svd 29 days",
      "svd 30 days",
      "svd 31 days",
      "svd 32 days",
      "svd 33 days",
      "svd 34 days",
      "svd 35 days",
      "svd 36 days",
      "svd 37 days",
      "svd 38 days",
      "svd 39 days",
      "svd 40 days",
      "svd 41 days",
      "svd 42 days",
      "svd 1 day",
      "svd 1 week",
      "svd 2 weeks",
      "svd 3 weeks",
      "svd 4 weeks",
      "svd 5 weeks",
      "svd 6 weeks",
      "svd one week",
      "svd two weeks",
      "svd three weeks",
      "svd four weeks",
      "svd last week",
      "svd yesterday",
      "svd today",
      "svd last month",
      "svd 1 month",
      "gave birth 1 days",
      "gave birth 2 days",
      "gave birth 3 days",
      "gave birth 4 days",
      "gave birth 5 days",
      "gave birth 6 days",
      "gave birth 7 days",
      "gave birth 8 days",
      "gave birth 9 days",
      "gave birth 10 days",
      "gave birth 11 days",
      "gave birth 12 days",
      "gave birth 13 days",
      "gave birth 14 days",
      "gave birth 15 days",
      "gave birth 16 days",
      "gave birth 17 days",
      "gave birth 18 days",
      "gave birth 19 days",
      "gave birth 20 days",
      "gave birth 21 days",
      "gave birth 22 days",
      "gave birth 23 days",
      "gave birth 24 days",
      "gave birth 25 days",
      "gave birth 26 days",
      "gave birth 27 days",
      "gave birth 28 days",
      "gave birth 29 days",
      "gave birth 30 days",
      "gave birth 31 days",
      "gave birth 32 days",
      "gave birth 33 days",
      "gave birth 34 days",
      "gave birth 35 days",
      "gave birth 36 days",
      "gave birth 37 days",
      "gave birth 38 days",
      "gave birth 39 days",
      "gave birth 40 days",
      "gave birth 41 days",
      "gave birth 42 days",
      "gave birth 1 day",
      "gave birth 1 week",
      "gave birth 2 weeks",
      "gave birth 3 weeks",
      "gave birth 4 weeks",
      "gave birth 5 weeks",
      "gave birth 6 weeks",
      "gave birth one week",
      "gave birth two weeks",
      "gave birth three weeks",
      "gave birth four weeks",
      "gave birth last week",
      "gave birth yesterday",
      "gave birth today",
      "gave birth last month",
      "gave birth 1 month",
      "childbirth 1 days",
      "childbirth 2 days",
      "childbirth 3 days",
      "childbirth 4 days",
      "childbirth 5 days",
      "childbirth 6 days",
      "childbirth 7 days",
      "childbirth 8 days",
      "childbirth 9 days",
      "childbirth 10 days",
      "childbirth 11 days",
      "childbirth 12 days",
      "childbirth 13 days",
      "childbirth 14 days",
      "childbirth 15 days",
      "childbirth 16 days",
      "childbirth 17 days",
      "childbirth 18 days",
      "childbirth 19 days",
      "childbirth 20 days",
      "childbirth 21 days",
      "childbirth 22 days",
      "childbirth 23 days",
      "childbirth 24 days",
      "childbirth 25 days",
      "childbirth 26 days",
      "childbirth 27 days",
      "childbirth 28 days",
      "childbirth 29 days",
      "childbirth 30 days",
      "childbirth 31 days",
      "childbirth 32 days",
      "childbirth 33 days",
      "childbirth 34 days",
      "childbirth 35 days",
      "childbirth 36 days",
      "childbirth 37 days",
      "childbirth 38 days",
      "childbirth 39 days",
      "childbirth 40 days",
      "childbirth 41 days",
      "childbirth 42 days",
      "childbirth 1 day",
      "childbirth 1 week",
      "childbirth 2 weeks",
      "childbirth 3 weeks",
      "childbirth 4 weeks",
      "childbirth 5 weeks",
      "childbirth 6 weeks",
      "childbirth one week",
      "childbirth two weeks",
      "childbirth three weeks",
      "childbirth four weeks",
      "childbirth last week",
      "childbirth yesterday",
      "childbirth today",
      "childbirth last month",
      "childbirth 1 month",
      "lscs 1 days",
      "lscs 2 days",
      "lscs 3 days",
      "lscs 4 days",
      "lscs 5 days",
      "lscs 6 days",
      "lscs 7 days",
      "lscs 8 days",
      "lscs 9 days",
      "lscs 10 days",
      "lscs 11 days",
      "lscs 12 days",
      "lscs 13 days",
      "lscs 14 days",
      "lscs 15 days",
      "lscs 16 days",
      "lscs 17 days",
      "lscs 18 days",
      "lscs 19 days",
      "lscs 20 days",
      "lscs 21 days",
      "lscs 22 days",
      "lscs 23 days",
      "lscs 24 days",
      "lscs 25 days",
      "lscs 26 days",
      "lscs 27 days",
      "lscs 28 days",
      "lscs 29 days",
      "lscs 30 days",
      "lscs 31 days",
      "lscs 32 days",
      "lscs 33 days",
      "lscs 34 days",
      "lscs 35 days",
      "lscs 36 days",
      "lscs 37 days",
      "lscs 38 days",
      "lscs 39 days",
      "lscs 40 days",
      "lscs 41 days",
      "lscs 42 days",
      "lscs 1 day",
      "lscs 1 week",
      "lscs 2 weeks",
      "lscs 3 weeks",
      "lscs 4 weeks",
      "lscs 5 weeks",
      "lscs 6 weeks",
      "lscs one week",
      "lscs two weeks",
      "lscs three weeks",
      "lscs four weeks",
      "lscs last week",
      "lscs yesterday",
      "lscs today",
      "lscs last month",
      "lscs 1 month",
      "caesarean 1 days",
      "caesarean 2 days",
      "caesarean 3 days",
      "caesarean 4 days",
      "caesarean 5 days",
      "caesarean 6 days",
      "caesarean 7 days",
      "caesarean 8 days",
      "caesarean 9 days",
      "caesarean 10 days",
      "caesarean 11 days",
      "caesarean 12 days",
      "caesarean 13 days",
      "caesarean 14 days",
      "caesarean 15 days",
      "caesarean 16 days",
      "caesarean 17 days",
      "caesarean 18 days",
      "caesarean 19 days",
      "caesarean 20 days",
      "caesarean 21 days",
      "caesarean 22 days",
      "caesarean 23 days",
      "caesarean 24 days",
      "caesarean 25 days",
      "caesarean 26 days",
      "caesarean 27 days",
      "caesarean 28 days",
      "caesarean 29 days",
      "caesarean 30 days",
      "caesarean 31 days",
      "caesarean 32 days",
      "caesarean 33 days",
      "caesarean 34 days",
      "caesarean 35 days",
      "caesarean 36 days",
      "caesarean 37 days",
      "caesarean 38 days",
      "caesarean 39 days",
      "caesarean 40 days",
      "caesarean 41 days",
      "caesarean 42 days",
      "caesarean 1 day",
      "caesarean 1 week",
      "caesarean 2 weeks",
      "caesarean 3 weeks",
      "caesarean 4 weeks",
      "caesarean 5 weeks",
      "caesarean 6 weeks",
      "caesarean one week",
      "caesarean two weeks",
      "caesarean three weeks",
      "caesarean four weeks",
      "caesarean last week",
      "caesarean yesterday",
      "caesarean today",
      "caesarean last month",
      "caesarean 1 month",
      "cesarean 1 days",
      "cesarean 2 days",
      "cesarean 3 days",
      "cesarean 4 days",
      "cesarean 5 days",
      "cesarean 6 days",
      "cesarean 7 days",
      "cesarean 8 days",
      "cesarean 9 days",
      "cesarean 10 days",
      "cesarean 11 days",
      "cesarean 12 days",
      "cesarean 13 days",
      "cesarean 14 days",
      "cesarean 15 days",
      "cesarean 16 days",
      "cesarean 17 days",
      "cesarean 18 days",
      "cesarean 19 days",
      "cesarean 20 days",
      "cesarean 21 days",
      "cesarean 22 days",
      "cesarean 23 days",
      "cesarean 24 days",
      "cesarean 25 days",
      "cesarean 26 days",
      "cesarean 27 days",
      "cesarean 28 days",
      "cesarean 29 days",
      "cesarean 30 days",
      "cesarean 31 days",
      "cesarean 32 days",
      "cesarean 33 days",
      "cesarean 34 days",
      "cesarean 35 days",
      "cesarean 36 days",
      "cesarean 37 days",
      "cesarean 38 days",
      "cesarean 39 days",
      "cesarean 40 days",
      "cesarean 41 days",
      "cesarean 42 days",
      "cesarean 1 day",
      "cesarean 1 week",
      "cesarean 2 weeks",
      "cesarean 3 weeks",
      "cesarean 4 weeks",
      "cesarean 5 weeks",
      "cesarean 6 weeks",
      "cesarean one week",
      "cesarean two weeks",
      "cesarean three weeks",
      "cesarean four weeks",
      "cesarean last week",
      "cesarean yesterday",
      "cesarean today",
      "cesarean last month",
      "cesarean 1 month",
      "c section 1 days",
      "c section 2 days",
      "c section 3 days",
      "c section 4 days",
      "c section 5 days",
      "c section 6 days",
      "c section 7 days",
      "c section 8 days",
      "c section 9 days",
      "c section 10 days",
      "c section 11 days",
      "c section 12 days",
      "c section 13 days",
      "c section 14 days",
      "c section 15 days",
      "c section 16 days",
      "c section 17 days",
      "c section 18 days",
      "c section 19 days",
      "c section 20 days",
      "c section 21 days",
      "c section 22 days",
      "c section 23 days",
      "c section 24 days",
      "c section 25 days",
      "c section 26 days",
      "c section 27 days",
      "c section 28 days",
      "c section 29 days",
      "c section 30 days",
      "c section 31 days",
      "c section 32 days",
      "c section 33 days",
      "c section 34 days",
      "c section 35 days",
      "c section 36 days",
      "c section 37 days",
      "c section 38 days",
      "c section 39 days",
      "c section 40 days",
      "c section 41 days",
      "c section 42 days",
      "c section 1 day",
      "c section 1 week",
      "c section 2 weeks",
      "c section 3 weeks",
      "c section 4 weeks",
      "c section 5 weeks",
      "c section 6 weeks",
      "c section one week",
      "c section two weeks",
      "c section three weeks",
      "c section four weeks",
      "c section last week",
      "c section yesterday",
      "c section today",
      "c section last month",
      "c section 1 month",
      "puerperium",
      "postpartum",
      "post partum",
      "postnatal",
      "post natal",
      "after delivery",
      "after childbirth",
      "after giving birth",
      "after normal delivery",
      "since delivery",
      "recent delivery",
      "recently delivered",
      "lochia",
      "after caesarean",
      "after cesarean",
      "after lscs",
      "post lscs",
      "postpartum haemorrhage",
      "postpartum hemorrhage",
      "postpartum haemorrhage",
      "postpartum hemorrhage",
      "post partum haemorrhage",
      "post partum hemorrhage",
      "pph",
      "secondary pph",
      "primary pph",
      "secondary postpartum haemorrhage",
      "postpartum bleeding",
      "post partum bleeding",
      "postpartum bleed",
      "heavy lochia",
      "lochia heavy",
      "prolonged lochia",
      "lochia not stopping",
      "lochia still coming",
      "intrauterine pregnancy",
      "pregnancy in the womb",
      "heartbeat seen"
     ]
    }
   ],
   "notIn": ["heavy-irregular-periods"]
  },
  "first": [
   {"test": "pregnancy-test", "when": null}
  ],
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "IV fluids, blood group, and refer now.",
  "weights": {"abdominal-pain": 0.5, "heavy-irregular-periods": 0.4}
 },
 "poisoning": {
  "page": "poisoning-child",
  "ask": [
   "What could the child reach: iron tablets, pesticide, kerosene, medicines, wild plants or mushrooms?",
   "How much, and when? Bring the packet.",
   "Others ill with the same food?"
  ],
  "act": {
   "text": "Possible poisoning: airway, breathing, pulse, pupils and sugar first; ECG; bring the packet; no forced vomiting; ring the hospital and refer",
   "words": [
    "mushroom",
    "mushrooms",
    "pesticide",
    "insecticide",
    "organophosphate",
    "aconite",
    "tshendu",
    "mad honey",
    "wild honey",
    "took poison",
    "drank poison",
    "poison",
    "kerosene",
    "rat poison",
    "swallowed tablets",
    "swallowed medicine",
    "took tablets",
    "ate tablets",
    "iron tablets swallowed",
    "bleach",
    "drank acid",
    "detergent"
   ]
  },
  "sources": ["guide"],
  "avoid": "Forced vomiting",
  "treatment": [
   {
    "child": true,
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Pesticide, with bronchorrhoea: 0.02 to 0.05 mg/kg IV, doubled every 5 minutes until the chest is clear; the sum is for 0.02",
     "calc": {"mgPerKg": 0.02, "maxMg": 2, "per": "dose", "roundTo": 0.06, "perMl": 0.6}
    },
    "note": "The chest is the target, not the pupils. No top dose here: go on until the chest is dry.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "who-pocket2013"]
   }
  ],
  "noFirstLineVerdict": "Airway, breathing and sugar first. Ring the hospital with the name on the packet. No forced vomiting.",
  "weights": {"abdominal-pain": 0.7, "diarrhoea-vomiting": 0.6, "breathlessness": 0.5, "dizziness": 0.7, "snake-bite": 0.1}
 },
 "krait-bite": {
  "page": "snakebite-adult",
  "ask": [
   "Slept on the floor? Woke with the pain?",
   "Ptosis, choking on water, weak neck?",
   "A snake seen in the house?"
  ],
  "act": {
   "text": "Ptosis, dysphagia, a weak neck or respiratory muscle weakness after a bite: nerve venom. Support the breathing, nil by mouth, antivenom centre now",
   "words": [
    "ptosis",
    "drooping of both eyelid",
    "drooping of both eyelids",
    "drooping of both eyes",
    "drooping of both eye lids",
    "drooping of both eye",
    "drooping of the both eyelid",
    "drooping of the both eyelids",
    "drooping of the both eyes",
    "drooping of the both eye lids",
    "drooping of the both eye",
    "drooping of upper eyelid",
    "drooping of upper eyelids",
    "drooping of upper eyes",
    "drooping of upper eye lids",
    "drooping of upper eye",
    "drooping of both upper eyelid",
    "drooping of both upper eyelids",
    "drooping of both upper eyes",
    "drooping of both upper eye lids",
    "drooping of both upper eye",
    "drooping of left eyelid",
    "drooping of left eyelids",
    "drooping of left eyes",
    "drooping of left eye lids",
    "drooping of left eye",
    "drooping of right eyelid",
    "drooping of right eyelids",
    "drooping of right eyes",
    "drooping of right eye lids",
    "drooping of right eye",
    "drooping of one eyelid",
    "drooping of one eyelids",
    "drooping of one eyes",
    "drooping of one eye lids",
    "drooping of one eye",
    "eye lids drooping",
    "eye lid drooping",
    "drooping eye lids",
    "drooping of eye lids",
    "eyelids droopy",
    "lids drooping",
    "drooping lids",
    "both eyelids drooping",
    "drooping eyelid",
    "drooping eyelids",
    "drooping of eyelid",
    "drooping of eyelids",
    "drooping of the eyelids",
    "drooping of the eyelid",
    "drooping of eyes",
    "drooping eyes",
    "droopy eyelids",
    "droopy eyes",
    "eyelid drooping",
    "eyelids drooping",
    "eyelids are drooping",
    "eyelids droop",
    "eyelids drooped",
    "eyes drooping",
    "eyes are drooping",
    "eyelid droop",
    "heavy eyelids",
    "eyelids heavy",
    "eyelids are heavy",
    "heaviness of eyelids",
    "eyes feel heavy",
    "heavy eyes",
    "eyes heavy",
    "eyes closing",
    "eyes keep closing",
    "cannot open eyes",
    "cannot open the eyes",
    "cannot open his eyes",
    "cannot open her eyes",
    "can t open eyes",
    "unable to open eyes",
    "unable to open the eyes",
    "unable to open his eyes",
    "unable to open her eyes",
    "not able to open eyes",
    "difficulty opening eyes",
    "difficulty in opening eyes",
    "double vision",
    "vision double",
    "sees two",
    "seeing two",
    "diplopia",
    "sees double",
    "seeing double",
    "blurred vision",
    "blurring of vision",
    "blurry vision",
    "vision blurred",
    "eyes do not move",
    "cannot move eyes",
    "ophthalmoplegia",
    "difficulty swallowing",
    "difficulty in swallowing",
    "trouble swallowing",
    "difficulty to swallow",
    "unable to swallow",
    "cannot swallow",
    "can t swallow",
    "not able to swallow",
    "dysphagia",
    "drooling",
    "pooling of saliva",
    "pooling of secretions",
    "choking",
    "slurred speech",
    "slurring of speech",
    "speech slurred",
    "nasal voice",
    "voice change",
    "difficulty speaking",
    "difficulty in speaking",
    "unable to speak",
    "cannot speak",
    "cannot talk",
    "unable to protrude tongue",
    "tongue heavy",
    "heavy tongue",
    "weak neck",
    "neck weak",
    "neck weakness",
    "weakness of neck",
    "neck is weak",
    "broken neck sign",
    "head drop",
    "head drops",
    "cannot lift head",
    "cannot lift the head",
    "cannot lift his head",
    "cannot lift her head",
    "can t lift head",
    "unable to lift head",
    "unable to lift the head",
    "unable to lift his head",
    "unable to lift her head",
    "cannot hold head up",
    "unable to hold head",
    "neck flop",
    "floppy",
    "neck floppy",
    "weakness of all 4 limbs",
    "weakness in all 4 limbs",
    "weakness in all four limbs",
    "all 4 limbs weak",
    "all four limbs weak",
    "all limbs weak",
    "quadriplegia",
    "weakness of limbs",
    "limb weakness",
    "weakness of all limbs",
    "weakness of all four limbs",
    "generalised weakness",
    "generalized weakness",
    "weak limbs",
    "limbs weak",
    "weakness of legs",
    "leg weakness",
    "legs weak",
    "weak legs",
    "unable to walk",
    "cannot walk",
    "unable to stand",
    "cannot stand",
    "unable to move limbs",
    "cannot move limbs",
    "paralysis",
    "paralysed",
    "paralyzed",
    "quadriparesis",
    "quadriplegia",
    "flaccid",
    "cyanosed",
    "cyanosis",
    "blue lips",
    "lips blue",
    "difficulty breathing",
    "difficulty in breathing",
    "breathing difficulty",
    "breathing difficulties",
    "difficult breathing",
    "trouble breathing",
    "breathless",
    "breathlessness",
    "short of breath",
    "shortness of breath",
    "sob",
    "unable to breathe",
    "cannot breathe",
    "can t breathe",
    "respiratory distress",
    "respiratory failure",
    "respiratory paralysis",
    "shallow breathing",
    "breathing shallow",
    "breathing weak",
    "weak breathing",
    "gasping",
    "apnoea",
    "apnea",
    "not breathing",
    "cyanosis",
    "blue lips",
    "spo2 50",
    "spo2 51",
    "spo2 52",
    "spo2 53",
    "spo2 54",
    "spo2 55",
    "spo2 56",
    "spo2 57",
    "spo2 58",
    "spo2 59",
    "spo2 60",
    "spo2 61",
    "spo2 62",
    "spo2 63",
    "spo2 64",
    "spo2 65",
    "spo2 66",
    "spo2 67",
    "spo2 68",
    "spo2 69",
    "spo2 70",
    "spo2 71",
    "spo2 72",
    "spo2 73",
    "spo2 74",
    "spo2 75",
    "spo2 76",
    "spo2 77",
    "spo2 78",
    "spo2 79",
    "spo2 80",
    "spo2 81",
    "spo2 82",
    "spo2 83",
    "spo2 84",
    "spo2 85",
    "spo2 86",
    "spo2 87",
    "spo2 88",
    "spo2 89",
    "spo2 90",
    "spo2 91"
   ],
   "only": {
    "complaints": ["snake-bite"]
   },
   "unless": [
    "spat by snake",
    "spat by cobra",
    "spat by black snake",
    "spat by king cobra",
    "spat by a snake",
    "spat by a cobra",
    "spat by a black snake",
    "spat by a king cobra",
    "spat by the snake",
    "spat by the cobra",
    "spat by the black snake",
    "spat by the king cobra",
    "spat at by snake",
    "spat at by cobra",
    "spat at by black snake",
    "spat at by king cobra",
    "spat at by a snake",
    "spat at by a cobra",
    "spat at by a black snake",
    "spat at by a king cobra",
    "spat at by the snake",
    "spat at by the cobra",
    "spat at by the black snake",
    "spat at by the king cobra",
    "spit by snake",
    "spit by cobra",
    "spit by black snake",
    "spit by king cobra",
    "spit by a snake",
    "spit by a cobra",
    "spit by a black snake",
    "spit by a king cobra",
    "spit by the snake",
    "spit by the cobra",
    "spit by the black snake",
    "spit by the king cobra",
    "sprayed by snake",
    "sprayed by cobra",
    "sprayed by black snake",
    "sprayed by king cobra",
    "sprayed by a snake",
    "sprayed by a cobra",
    "sprayed by a black snake",
    "sprayed by a king cobra",
    "sprayed by the snake",
    "sprayed by the cobra",
    "sprayed by the black snake",
    "sprayed by the king cobra",
    "venom ophthalmia",
    "cobra spit",
    "snake spit",
    "cobra spat",
    "snake spat",
    "spitting cobra",
    "venom in",
    "venom into",
    "venom entered",
    "splashed with venom",
    "hit by venom"
   ],
   "more": [
    {
     "text": "A night on the floor or in bed, then abdominal pain, vomiting or ptosis: a krait bite, even with no mark. Watch the breathing, antivenom centre now",
     "only": {
      "complaints": ["snake-bite"]
     },
     "words": ["woke with belly pain", "woke with vomiting", "woke with abdominal pain"],
     "all": [
      [
       "slept on the floor",
       "slept on floor",
       "sleeping on the floor",
       "sleeping on floor",
       "sleeps on the floor",
       "sleeps on floor",
       "on the floor",
       "asleep",
       "while sleeping",
       "while asleep",
       "in sleep",
       "during sleep",
       "in bed",
       "woke with",
       "woke up with",
       "woke from sleep",
       "woke up",
       "bitten at night",
       "bit at night",
       "bite at night",
       "at night",
       "in the night",
       "last night",
       "midnight",
       "in the dark"
      ],
      [
       "abdominal pain",
       "pain abdomen",
       "pain in abdomen",
       "pain in the abdomen",
       "belly pain",
       "stomach pain",
       "abdominal cramps",
       "abdominal colic",
       "vomiting",
       "vomited",
       "vomits",
       "epigastric pain"
      ]
     ]
    },
    {
     "text": "Treat as a krait bite: watch the breathing, antivenom centre now",
     "words": [
      "ptosis",
      "drooping eyelid",
      "drooping eyelids",
      "eyelids drooping",
      "drooping of eyelids",
      "drooping of the eyelids",
      "drooping of eyelid",
      "eyelid drooping",
      "eyelids are drooping",
      "eyelids droop",
      "droopy eyelids",
      "drooping eyes",
      "eyes drooping",
      "drooping of eyes",
      "heavy eyelids",
      "eyelids heavy",
      "eyelids are heavy",
      "eyelids feel heavy",
      "heaviness of eyelids",
      "heaviness of the eyelids"
     ]
    }
   ]
  },
  "sources": ["snakebite-bt2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.005 mL/kg of 1 mg/mL under the skin, once, just before the antivenom",
     "calc": {"mgPerKg": 0.005, "maxMg": 0.25, "per": "dose", "roundTo": 0.01, "unit": "mL"}
    },
    "note": "At most 0.25 mL. Use a 1 mL insulin syringe. No antihistamine or steroid before it, no test dose. The full dose for anaphylaxis lies drawn up beside it.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "ANTI-SNAKE VENOM SERUM",
    "formulation": "Antisnake venom serum (Viper,cobra and krait) 10g dried powder for injection vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "10 vials, as for an adult, each mixed with 10 mL of water for injection, into saline, IV over 1 hour",
     "calc": null
    },
    "note": "Start at the first heavy eyelid. Worse over the next 2 hours: 10 more vials, 20 at most. The same dose at every age: the snake gives a child as much venom as an adult. The 10 vials alone make 100 mL; add saline up to about 10 mL/kg more, at most 400 mL in all. Stay beside the child for at least 2 hours, adrenaline drawn up.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "stg2024", "who-snake2016"]
   },
   {
    "child": true,
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.02 mg/kg IV, just before the first neostigmine",
     "calc": {"mgPerKg": 0.02, "maxMg": 0.6, "per": "dose", "roundTo": 0.02, "perMl": 0.6}
    },
    "note": "Only together with neostigmine.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "NEOSTIGMINE",
    "formulation": "Neostigmine 0.5mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.025 to 0.04 mg/kg IV or IM every 30 minutes; the sum is for 0.025",
     "calc": {"mgPerKg": 0.025, "maxMg": 0.5, "per": "dose", "roundTo": 0.05, "perMl": 0.5}
    },
    "note": "After atropine. Stop if there is no gain after 3 doses: probably a krait. Better: 0.01 to 0.04 mg/kg every 2 to 4 hours. Stocked at the regional hospitals and where there is a theatre.",
    "link": "#/drug/neostigmine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "By mask or nasal prongs; bag and mask when the breathing weakens", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "stg2024"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "Not orally when swallowing is weak.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["snakebite-bt2024", "who-snake2016"]
   }
  ],
  "noFirstLineVerdict": "Without antivenom here, support the breathing with a bag and mask and transfer now to a hospital that has it.",
  "weights": {"abdominal-pain": 0.5, "breathlessness": 0.3, "dizziness": 0.3, "snake-bite": 2.2}
 },
 "swallowed-object": {
  "page": "swallowed-foreign-body",
  "look": [
   {"sys": "general", "text": "Drooling; the X-ray finds it, not the examination"}
  ],
  "signs": [
   "swallowed coin",
   "swallowed a coin",
   "swallowed the coin",
   "swallowed battery",
   "swallowed a battery",
   "swallowed the battery",
   "swallowed button battery",
   "swallowed a button battery",
   "swallowed the button battery",
   "swallowed magnet",
   "swallowed a magnet",
   "swallowed the magnet",
   "swallowed magnets",
   "swallowed a magnets",
   "swallowed the magnets",
   "swallowed pin",
   "swallowed a pin",
   "swallowed the pin",
   "swallowed safety pin",
   "swallowed a safety pin",
   "swallowed the safety pin",
   "swallowed needle",
   "swallowed a needle",
   "swallowed the needle",
   "swallowed nail",
   "swallowed a nail",
   "swallowed the nail",
   "swallowed toy",
   "swallowed a toy",
   "swallowed the toy",
   "swallowed marble",
   "swallowed a marble",
   "swallowed the marble",
   "swallowed key",
   "swallowed a key",
   "swallowed the key",
   "swallowed ring",
   "swallowed a ring",
   "swallowed the ring",
   "swallowed stone",
   "swallowed a stone",
   "swallowed the stone",
   "swallowed bead",
   "swallowed a bead",
   "swallowed the bead",
   "swallowed screw",
   "swallowed a screw",
   "swallowed the screw",
   "swallowed object",
   "swallowed a object",
   "swallowed the object",
   "swallowed foreign body",
   "swallowed a foreign body",
   "swallowed the foreign body",
   "swallowed fish bone",
   "swallowed a fish bone",
   "swallowed the fish bone",
   "swallowed bone",
   "swallowed a bone",
   "swallowed the bone",
   "swallow coin",
   "swallow a coin",
   "swallow the coin",
   "swallow battery",
   "swallow a battery",
   "swallow the battery",
   "swallow button battery",
   "swallow a button battery",
   "swallow the button battery",
   "swallow magnet",
   "swallow a magnet",
   "swallow the magnet",
   "swallow magnets",
   "swallow a magnets",
   "swallow the magnets",
   "swallow pin",
   "swallow a pin",
   "swallow the pin",
   "swallow safety pin",
   "swallow a safety pin",
   "swallow the safety pin",
   "swallow needle",
   "swallow a needle",
   "swallow the needle",
   "swallow nail",
   "swallow a nail",
   "swallow the nail",
   "swallow toy",
   "swallow a toy",
   "swallow the toy",
   "swallow marble",
   "swallow a marble",
   "swallow the marble",
   "swallow key",
   "swallow a key",
   "swallow the key",
   "swallow ring",
   "swallow a ring",
   "swallow the ring",
   "swallow stone",
   "swallow a stone",
   "swallow the stone",
   "swallow bead",
   "swallow a bead",
   "swallow the bead",
   "swallow screw",
   "swallow a screw",
   "swallow the screw",
   "swallow object",
   "swallow a object",
   "swallow the object",
   "swallow foreign body",
   "swallow a foreign body",
   "swallow the foreign body",
   "swallow fish bone",
   "swallow a fish bone",
   "swallow the fish bone",
   "swallow bone",
   "swallow a bone",
   "swallow the bone",
   "ingested coin",
   "ingested a coin",
   "ingested the coin",
   "ingested battery",
   "ingested a battery",
   "ingested the battery",
   "ingested button battery",
   "ingested a button battery",
   "ingested the button battery",
   "ingested magnet",
   "ingested a magnet",
   "ingested the magnet",
   "ingested magnets",
   "ingested a magnets",
   "ingested the magnets",
   "ingested pin",
   "ingested a pin",
   "ingested the pin",
   "ingested safety pin",
   "ingested a safety pin",
   "ingested the safety pin",
   "ingested needle",
   "ingested a needle",
   "ingested the needle",
   "ingested nail",
   "ingested a nail",
   "ingested the nail",
   "ingested toy",
   "ingested a toy",
   "ingested the toy",
   "ingested marble",
   "ingested a marble",
   "ingested the marble",
   "ingested key",
   "ingested a key",
   "ingested the key",
   "ingested ring",
   "ingested a ring",
   "ingested the ring",
   "ingested stone",
   "ingested a stone",
   "ingested the stone",
   "ingested bead",
   "ingested a bead",
   "ingested the bead",
   "ingested screw",
   "ingested a screw",
   "ingested the screw",
   "ingested object",
   "ingested a object",
   "ingested the object",
   "ingested foreign body",
   "ingested a foreign body",
   "ingested the foreign body",
   "ingested fish bone",
   "ingested a fish bone",
   "ingested the fish bone",
   "ingested bone",
   "ingested a bone",
   "ingested the bone",
   "gulped coin",
   "gulped a coin",
   "gulped the coin",
   "gulped battery",
   "gulped a battery",
   "gulped the battery",
   "gulped button battery",
   "gulped a button battery",
   "gulped the button battery",
   "gulped magnet",
   "gulped a magnet",
   "gulped the magnet",
   "gulped magnets",
   "gulped a magnets",
   "gulped the magnets",
   "gulped pin",
   "gulped a pin",
   "gulped the pin",
   "gulped safety pin",
   "gulped a safety pin",
   "gulped the safety pin",
   "gulped needle",
   "gulped a needle",
   "gulped the needle",
   "gulped nail",
   "gulped a nail",
   "gulped the nail",
   "gulped toy",
   "gulped a toy",
   "gulped the toy",
   "gulped marble",
   "gulped a marble",
   "gulped the marble",
   "gulped key",
   "gulped a key",
   "gulped the key",
   "gulped ring",
   "gulped a ring",
   "gulped the ring",
   "gulped stone",
   "gulped a stone",
   "gulped the stone",
   "gulped bead",
   "gulped a bead",
   "gulped the bead",
   "gulped screw",
   "gulped a screw",
   "gulped the screw",
   "gulped object",
   "gulped a object",
   "gulped the object",
   "gulped foreign body",
   "gulped a foreign body",
   "gulped the foreign body",
   "gulped fish bone",
   "gulped a fish bone",
   "gulped the fish bone",
   "gulped bone",
   "gulped a bone",
   "gulped the bone"
  ],
  "name": "Foreign body ingestion",
  "ask": [
   "Coin, battery, magnet, pin or toy missing?",
   "Drooling, choking, or will not eat?",
   "Button battery: it can burn through within 2 hours.",
   "Two or more magnets? They trap the bowel."
  ],
  "tests": [
   {
    "test": "cxr",
    "supports": "Coin or battery (double ring) in the oesophagus",
    "against": "Wood, plastic and thin metal do not show"
   },
   {"test": "xray-abdomen", "supports": "Where it is; one magnet or more", "against": ""}
  ],
  "exam": ["general", "mouth-ears", "chest", "abdomen"],
  "finds": [
   ["drools", 3],
   ["all-over", 1],
   ["guarding", 2]
  ],
  "often": "the X-ray, not the examination, finds it",
  "first": [
   {"test": "xray-abdomen", "when": null}
  ],
  "act": {
   "text": "Button battery, magnets or something sharp swallowed: X-ray and refer now, nil by mouth",
   "words": [
    "button battery",
    "battery swallowed",
    "swallowed battery",
    "swallowed a battery",
    "swallowed the battery",
    "swallowed button battery",
    "swallowed a button battery",
    "swallowed the button battery",
    "swallowed magnet",
    "swallowed a magnet",
    "swallowed the magnet",
    "swallowed magnets",
    "swallowed a magnets",
    "swallowed the magnets",
    "swallowed pin",
    "swallowed a pin",
    "swallowed the pin",
    "swallowed safety pin",
    "swallowed a safety pin",
    "swallowed the safety pin",
    "swallowed needle",
    "swallowed a needle",
    "swallowed the needle",
    "swallowed nail",
    "swallowed a nail",
    "swallowed the nail",
    "swallowed screw",
    "swallowed a screw",
    "swallowed the screw",
    "swallow battery",
    "swallow a battery",
    "swallow the battery",
    "swallow button battery",
    "swallow a button battery",
    "swallow the button battery",
    "swallow magnet",
    "swallow a magnet",
    "swallow the magnet",
    "swallow magnets",
    "swallow a magnets",
    "swallow the magnets",
    "swallow pin",
    "swallow a pin",
    "swallow the pin",
    "swallow safety pin",
    "swallow a safety pin",
    "swallow the safety pin",
    "swallow needle",
    "swallow a needle",
    "swallow the needle",
    "swallow nail",
    "swallow a nail",
    "swallow the nail",
    "swallow screw",
    "swallow a screw",
    "swallow the screw",
    "ingested battery",
    "ingested a battery",
    "ingested the battery",
    "ingested button battery",
    "ingested a button battery",
    "ingested the button battery",
    "ingested magnet",
    "ingested a magnet",
    "ingested the magnet",
    "ingested magnets",
    "ingested a magnets",
    "ingested the magnets",
    "ingested pin",
    "ingested a pin",
    "ingested the pin",
    "ingested safety pin",
    "ingested a safety pin",
    "ingested the safety pin",
    "ingested needle",
    "ingested a needle",
    "ingested the needle",
    "ingested nail",
    "ingested a nail",
    "ingested the nail",
    "ingested screw",
    "ingested a screw",
    "ingested the screw",
    "gulped battery",
    "gulped a battery",
    "gulped the battery",
    "gulped button battery",
    "gulped a button battery",
    "gulped the button battery",
    "gulped magnet",
    "gulped a magnet",
    "gulped the magnet",
    "gulped magnets",
    "gulped a magnets",
    "gulped the magnets",
    "gulped pin",
    "gulped a pin",
    "gulped the pin",
    "gulped safety pin",
    "gulped a safety pin",
    "gulped the safety pin",
    "gulped needle",
    "gulped a needle",
    "gulped the needle",
    "gulped nail",
    "gulped a nail",
    "gulped the nail",
    "gulped screw",
    "gulped a screw",
    "gulped the screw"
   ]
  },
  "sources": ["guide"],
  "avoid": "Making the child vomit",
  "treatment": [],
  "noFirstLineVerdict": "No medicine. A coin in the stomach usually passes: watch the stools, X-ray again if not seen. A battery, magnets, or something sharp or stuck in the oesophagus: refer now.",
  "short": "Foreign body ingestion",
  "weights": {"abdominal-pain": 0.8, "sore-throat": 0.4, "diarrhoea-vomiting": 0.3, "chest-pain": 0.5}
 },
 "abdominal-tumour": {
  "page": "childhood-solid-tumours",
  "look": [
   {"sys": "abdomen", "text": "A firm mass; feel it once, gently"}
  ],
  "signs": [
   "mass in abdomen",
   "mass in belly",
   "mass in stomach",
   "mass in tummy",
   "mass in the abdomen",
   "mass in the belly",
   "mass in the stomach",
   "mass in the tummy",
   "lump in abdomen",
   "lump in belly",
   "lump in stomach",
   "lump in tummy",
   "lump in the abdomen",
   "lump in the belly",
   "lump in the stomach",
   "lump in the tummy",
   "a mass in abdomen",
   "a mass in belly",
   "a mass in stomach",
   "a mass in tummy",
   "a mass in the abdomen",
   "a mass in the belly",
   "a mass in the stomach",
   "a mass in the tummy",
   "a lump in abdomen",
   "a lump in belly",
   "a lump in stomach",
   "a lump in tummy",
   "a lump in the abdomen",
   "a lump in the belly",
   "a lump in the stomach",
   "a lump in the tummy",
   "abdominal mass",
   "abdominal lump",
   "loin mass"
  ],
  "name": "Abdominal tumour",
  "ask": ["A lump felt while bathing or dressing?", "Pale, tired, losing weight, bone pain, bruises?", "Red urine?"],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "A mass of the kidney, liver or adrenal", "against": ""},
   {"test": "cbc", "supports": "Anaemia, or odd cells", "against": ""},
   {"test": "urine-re", "supports": "Blood", "against": ""}
  ],
  "exam": ["abdomen", "nodes", "eyes", "arms-bp", "skin"],
  "finds": [
   ["big-mass", 3],
   ["loin-mass", 3],
   ["liver-hard", 2],
   ["spleen", 2],
   ["all-nodes", 2],
   ["raccoon", 2],
   ["pallor", 1],
   ["bruises", 1]
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": null}
  ],
  "act": {
   "text": "A mass in a child's abdomen: ultrasound and refer within 2 days. Feel it gently, and only once",
   "words": [
    "mass in abdomen",
    "mass in belly",
    "mass in stomach",
    "mass in tummy",
    "mass in the abdomen",
    "mass in the belly",
    "mass in the stomach",
    "mass in the tummy",
    "lump in abdomen",
    "lump in belly",
    "lump in stomach",
    "lump in tummy",
    "lump in the abdomen",
    "lump in the belly",
    "lump in the stomach",
    "lump in the tummy",
    "a mass in abdomen",
    "a mass in belly",
    "a mass in stomach",
    "a mass in tummy",
    "a mass in the abdomen",
    "a mass in the belly",
    "a mass in the stomach",
    "a mass in the tummy",
    "a lump in abdomen",
    "a lump in belly",
    "a lump in stomach",
    "a lump in tummy",
    "a lump in the abdomen",
    "a lump in the belly",
    "a lump in the stomach",
    "a lump in the tummy",
    "abdominal mass",
    "abdominal lump",
    "loin mass"
   ]
  },
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "No treatment here. Refer within 2 days, and do not press on it again: it can burst.",
  "short": "Abdominal tumour",
  "weights": {"abdominal-pain": 0.7, "urine-symptoms": 0.3}
 },
 "injury-abuse": {
  "page": "trauma-child",
  "look": [
   {
    "sys": "general",
    "text": "Bruises on the abdomen, tender spleen or liver, injuries that do not fit the story"
   }
  ],
  "signs": [
   "handlebar",
   "handlebars",
   "handle bar",
   "handle bars",
   "fell from",
   "fell off",
   "fall from",
   "fell on",
   "kicked",
   "beaten",
   "hit by",
   "run over",
   "road traffic accident",
   "rta",
   "blunt trauma",
   "injury to abdomen",
   "injury to the abdomen",
   "abdominal injury",
   "abdominal trauma"
  ],
  "name": "Trauma, accidental or non-accidental",
  "short": "Trauma, accidental or non-accidental",
  "ask": [
   "A fall, a kick, handlebars, a road accident? Even days ago?",
   "Who saw it? Does the story fit the child's age and the injury?",
   "Late to come, or a story that changes? Think of abuse, and keep the child safe.",
   "Pain at the shoulder tip? Bleeding from the spleen."
  ],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "Free fluid", "against": "Does not exclude a bowel injury"},
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "urine-re", "supports": "Blood: the kidney", "against": ""},
   {"test": "blood-group", "supports": "", "against": ""}
  ],
  "exam": ["general", "pulse", "abd-look", "abdomen", "loin", "skin", "vulva"],
  "finds": [
   ["belt-bruise", 3],
   ["organ-tender", 3],
   ["injuries-odd", 3],
   ["weak-fast", 3],
   ["flank-bruise", 2],
   ["burn-cig", 3],
   ["bruise-ages", 3],
   ["bruises", 1],
   ["loin-tender", 1],
   ["vulva-injury", 2]
  ],
  "act": {
   "text": "Abdominal trauma: two IV lines, blood group, nil by mouth, ultrasound, and a surgeon now if pale or tachycardic",
   "words": [
    "handlebar",
    "handle bar",
    "kicked in the stomach",
    "kicked in the abdomen",
    "blunt trauma",
    "fell on the abdomen",
    "abdominal injury",
    "road traffic accident",
    "rta",
    "hit by a car"
   ]
  },
  "sources": ["stg2024", "guide", "who-pocket2013"],
  "treatment": [
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "weights": {
   "abdominal-pain": 0.9,
   "urine-symptoms": 0.4,
   "back-pain": 0.5,
   "joint-pain": 0.6,
   "chest-pain": 0.3,
   "dizziness": 0.3,
   "rash-itch": 0.4
  }
 },
 "infant-colic": {
  "page": "infant-colic",
  "look": [
   {"sys": "general", "text": "Normal examination, gaining weight; no hair round a toe or the penis"}
  ],
  "name": "Infant colic",
  "ask": [
   "Cries for hours, mostly in the evening, and well between?",
   "Began in the first month? It ends by 3 to 4 months.",
   "Feeding and gaining well? No fever, bilious vomiting or blood?",
   "How are the parents coping? Never shake a baby."
  ],
  "exam": ["general", "growth", "abdomen", "hernia-scars", "testes", "ears", "skin"],
  "finds": [
   ["gaining", 3],
   ["well-between", 2]
  ],
  "often": "a normal examination supports it: undress the baby, and look at the groins, toes and penis for a tight hair",
  "sources": ["guide"],
  "noFirstLineVerdict": "No medicine. Hold, rock, burp, and go on breastfeeding. Colic drops do not help. It is safe to lay the baby down and step away for a few minutes.",
  "short": "Infant colic",
  "weights": {"abdominal-pain": 0.5}
 },
 "milk-allergy": {
  "page": "cows-milk-allergy",
  "look": [
   {"sys": "skin", "text": "Eczema; streaks of blood in the stool"}
  ],
  "name": "Cow's milk allergy",
  "ask": [
   "Formula or cow's milk begun? Or the mother takes much milk?",
   "Mucus or streaks of blood in the stool, in a well baby?",
   "Eczema, urticaria, vomiting?",
   "Allergy in the family?"
  ],
  "exam": ["growth", "rash", "abdomen", "rectal"],
  "finds": [
   ["weepy", 2],
   ["hives", 2],
   ["no-gain", 2],
   ["fissure", 1]
  ],
  "sources": ["guide"],
  "often": "look for eczema, and at the stool",
  "noFirstLineVerdict": "No medicine. Take all cow's milk out for 2 to 4 weeks (out of the mother's food if breastfed, who then needs calcium), and see if it settles. Breastfeeding goes on.",
  "short": "Cow's milk allergy",
  "weights": {"abdominal-pain": 0.4, "diarrhoea-vomiting": 0.7}
 },
 "viral-uri-bronchitis": {
  "page": "urti-child",
  "name": "Viral upper respiratory tract infection (common cold)",
  "short": "Viral URTI",
  "ask": [
   "Rhinorrhoea, cough, sneezing? Others at home with it?",
   "Still drinks and plays when the fever is down?",
   "Tachypnoea or respiratory distress? Then think of pneumonia.",
   "Longer than 10 days, or better and then worse again?"
  ],
  "tests": [
   {"test": "cbc", "supports": "", "against": "Not needed in a child who looks well"}
  ],
  "finds": [
   ["throat-red", 2],
   ["small-shotty", 2],
   ["crackles-coarse", 1]
  ],
  "look": [
   {"sys": "ent", "text": "Rhinorrhoea, red throat without pus"}
  ],
  "often": "the chest is clear, and the child plays when the fever is down",
  "avoid": "Antibiotics, cough syrup and steroids for a viral URTI",
  "sources": ["guide", "stg2024", "imnci2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"fever": 3, "cough": 3.2, "headache": 2.3, "chest-pain": 1.2, "breathlessness": 1.2}
 },
 "ear-infection": {
  "page": "otitis-child",
  "name": "Acute otitis media",
  "short": "Acute otitis media",
  "ask": [
   "Ear pain, or a baby who pulls the ear and cries at night?",
   "Pus from the ear? For how many days? 14 days or more is a chronic ear.",
   "A viral URTI just before?",
   "Swelling behind the ear? Mastoiditis."
  ],
  "tests": [
   {"test": "cbc", "supports": "Only if very ill", "against": "Not needed"}
  ],
  "exam": ["ears", "mouth-ears"],
  "finds": [
   ["drum-red", 3],
   ["pus-ear", 3],
   ["mastoid", 3],
   ["irritable", 1],
   ["hear-less", 1]
  ],
  "look": [
   {"sys": "ent", "text": "Red, bulging drum, or pus; press behind the ear"}
  ],
  "act": {
   "text": "A swelling behind the ear: mastoiditis. First injection of antibiotic now, and refer",
   "words": [
    "swelling behind the ear",
    "swelling behind ear",
    "swollen behind the ear",
    "mastoiditis",
    "ear pushed forward",
    "ear pushed out"
   ]
  },
  "avoid": "Drops in an ear with a perforated tympanic membrane, unless IMNCI's for a chronic ear",
  "sources": ["imnci2025", "stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "25 mg/kg orally twice daily for 5 days",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25, "perMl": 25}
    },
    "note": "IMNCI 2025. The STG gives 15 mg/kg 3 times a day; the guide's chapter goes up to 45 mg/kg twice a day. Over 2 years, one ear, not very ill: pain relief first, and look again in 2 to 3 days.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 200mg + Trimethoprim 40mg) /5mL syrup (60mL) bottle",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {
     "text": "4 mg/kg of trimethoprim orally twice daily for 5 days",
     "calc": {"mgPerKg": 4, "maxMg": 160, "per": "dose", "roundTo": 4, "unit": "mg of trimethoprim", "perMl": 8}
    },
    "note": "The syrup holds 40 mg of trimethoprim in 5 mL.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Mastoiditis: first dose, then refer. Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "weights": {"fever": 2, "sore-throat": 0.5, "headache": 0.5, "diarrhoea-vomiting": 0.6, "dizziness": 1.2}
 },
 "viral-rash": {
  "page": "roseola-fifth-disease",
  "name": "Viral exanthem (roseola, erythema infectiosum)",
  "short": "Viral exanthem",
  "ask": [
   "Three days of high fever, then a pink rash as it falls, in a child of 6 months to 2 years? Roseola.",
   "Bright red cheeks, then a lace-like rash? Fifth disease.",
   "Well in himself?",
   "Any new medicine before the rash?"
  ],
  "tests": [
   {"test": "cbc", "supports": "", "against": "Not needed in a well child"}
  ],
  "exam": ["skin", "rash", "mouth-ears"],
  "finds": [
   ["maculopap", 2],
   ["trunk-out", 2],
   ["cheeks", 2],
   ["morbilli", 1]
  ],
  "look": [
   {"sys": "skin", "text": "Pink spots that fade on pressing, in a child who looks well"}
  ],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"fever": 1.3, "rash-itch": 2.1}
 },
 "hfmd": {
  "page": "hfmd-child",
  "name": "Hand, foot and mouth disease",
  "short": "Hand, foot and mouth disease",
  "ask": [
   "Oral ulcers, not eating?",
   "Small blisters on the palms, soles or buttocks?",
   "Others at the crèche or school?",
   "Sudden jerks, unsteady, drowsy, vomiting? The brain can be involved: refer."
  ],
  "tests": [
   {"test": "cbc", "supports": "", "against": "Not needed"}
  ],
  "exam": ["mouth-ears", "skin", "rash", "rash-where"],
  "finds": [
   ["hfmd", 3],
   ["mouth-hands-feet", 3],
   ["palms", 2],
   ["mouth-ulcers", 2]
  ],
  "look": [
   {"sys": "ent", "text": "Small ulcers in the mouth, blisters on palms and soles"}
  ],
  "signs": ["hand foot and mouth", "hand foot mouth", "hfmd"],
  "act": {
   "text": "Hand, foot and mouth disease with jerks, unsteadiness, drowsiness or tachypnoea: refer now",
   "words": [],
   "all": [
    [
     "hand foot and mouth",
     "hand foot mouth",
     "hfmd",
     "blisters on palms",
     "blisters on hands",
     "blisters on hands and feet"
    ],
    ["jerks", "jerking", "unsteady", "drowsy", "lethargic", "fast breathing", "weakness"]
   ]
  },
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "alternative",
    "dose": {
     "text": "Small sips often; cold soft food",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"fever": 1.1, "sore-throat": 1, "rash-itch": 1.4}
 },
 "chickenpox": {
  "page": "chickenpox-child",
  "ask": [
   "Itchy spots that turn to blisters and crusts, in crops?",
   "Contact with varicella or herpes zoster 10 to 21 days ago?",
   "On steroids, or with a weak immune system? Refer.",
   "A newborn, a pregnant mother or a sick person at home?"
  ],
  "finds": [
   ["crops", 3],
   ["trunk-out", 2]
  ],
  "signs": ["chicken pox", "chickenpox", "varicella"],
  "look": [
   {"sys": "skin", "text": "Spots, blisters and crusts together, most on the trunk"}
  ],
  "avoid": "Aspirin and ibuprofen",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "On the itchy skin 2 to 3 times daily", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "For itch, once daily: 5 mg from 2 to 5 years, 10 mg from 6 years",
     "calc": {
      "ageBands": [
       {"from": 24, "to": 72, "text": "half a tablet"},
       {"from": 72, "text": "1 tablet"}
      ]
     }
    },
    "note": "",
    "link": "#/drug/cetirizine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "weights": {"fever": 1.1, "rash-itch": 1.7}
 },
 "measles-rubella": {
  "page": "measles-child",
  "ask": [
   "Fever with cough, rhinorrhoea and red eyes, then a rash from the face down?",
   "Vaccine at 9 and 24 months given? See the card.",
   "Contact, or travel to India?",
   "Tachypnoea, cloudy eye, mouth ulcers, not drinking? These are the dangers."
  ],
  "finds": [
   ["morbilli", 3],
   ["face-down", 3],
   ["koplik", 3],
   ["white-in-mouth", 3],
   ["red-both", 2],
   ["behind-ears", 2],
   ["maculopap", 1]
  ],
  "first": [
   {"test": "measles-igm", "when": null}
  ],
  "tests": [
   {
    "test": "measles-igm",
    "supports": "Positive from day 3 of the rash; a throat swab before it",
    "against": "Negative in the first 3 days does not exclude it"
   },
   {"test": "cbc", "supports": "Low WBC", "against": ""}
  ],
  "signs": [
   "measles",
   "koplik",
   "rash started from face",
   "rash started on face",
   "rash from face",
   "rash started behind ears",
   "rash behind ears",
   "rash from behind ears"
  ],
  "look": [
   {"sys": "skin", "text": "Red blotches from behind the ears down; white grains inside the cheeks; red eyes"}
  ],
  "act": {
   "text": "Possible measles: keep the child apart, and tell the district health officer today",
   "words": ["measles", "koplik"],
   "all": [
    ["rash", "rashes", "spots", "red spots", "skin rash", "spots on body", "rash on body", "rash all over"],
    ["red eyes", "red eye", "conjunctivitis"],
    ["cough", "runny nose", "coryza"]
   ]
  },
  "sources": ["imnci2025", "stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "RETINOL (Vitamin A)",
    "formulation": "Retinol (Vitamin A) 200,000 units capsule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Orally on days 1, 2 and 14: 50,000 units under 6 months, 100,000 from 6 to 11 months, 200,000 from 12 months",
     "calc": {
      "ageBands": [
       {"to": 6, "text": "a quarter of the capsule"},
       {"from": 6, "to": 12, "text": "half the capsule"},
       {"from": 12, "text": "the whole capsule"}
      ]
     }
    },
    "note": "Cut the tip and squeeze the drops into the mouth: a quarter, a half, or all of the capsule. The STG gives it once.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "TETRACYCLINE",
    "formulation": "Tetracycline 1% eye ointment (5g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "In both eyes 4 times daily until there is no pus", "calc": null},
    "note": "Clean the eyes first. If the cornea is cloudy, refer.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "25 mg/kg orally twice daily for 5 days",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25, "perMl": 25}
    },
    "note": "Only with pneumonia or an ear infection.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "alternative",
    "dose": {
     "text": "After each loose stool, on top of usual drinks: 50 to 100 mL under 2 years, 100 to 200 mL from 2 years (plan A)",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "One sachet in 1 L of boiled, cooled water. Small sips; if the child vomits, wait 10 minutes and go on more slowly. Keep breastfeeding and feeding.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"fever": 1.2, "cough": 0.4, "sore-throat": 0.4, "rash-itch": 1.1}
 },
 "dengue": {
  "page": "dengue-child",
  "ask": [
   "Which day of fever? Danger comes on days 3 to 7, as the fever falls.",
   "Abdominal pain, vomiting again and again, bleeding, drowsy or restless?",
   "Passed urine in the last 6 hours?",
   "South, or travel to India? Others with dengue nearby?"
  ],
  "finds": [
   ["tq-pos", 3],
   ["dengue-rash", 3],
   ["petechiae", 2],
   ["gum-bleed", 2],
   ["liver-tender", 2],
   ["crt-slow", 3],
   ["cold-hands", 2],
   ["stony", 1],
   ["restless", 1],
   ["drowsy", 2]
  ],
  "act": {
   "text": "If this is dengue, a warning sign is present: admit for IV fluids and close monitoring",
   "words": [],
   "all": [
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
     "pyrexia"
    ],
    [
     "abdominal pain",
     "stomach pain",
     "belly pain",
     "tummy pain",
     "pain abdomen",
     "vomiting",
     "bleeding gums",
     "gum bleeding",
     "nose bleed",
     "nosebleed",
     "epistaxis",
     "vomiting blood",
     "melaena",
     "black stool",
     "restless",
     "drowsy",
     "lethargic",
     "little urine",
     "less urine",
     "cold hands"
    ],
    [
     "retro orbital",
     "retroorbital",
     "behind the eyes",
     "eye pain",
     "phuentsholing",
     "gelephu",
     "samtse",
     "sarpang",
     "samdrup jongkhar",
     "india",
     "travel",
     "dengue",
     "petechiae",
     "red spots",
     "bleeding gums",
     "gum bleeding",
     "nose bleed",
     "epistaxis"
    ]
   ]
  },
  "look": [
   {"sys": "general", "text": "Cold hands, slow capillary refill, big tender liver, small red spots"}
  ],
  "avoid": "Ibuprofen, aspirin, steroids and IM injections",
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {
     "text": "Small sips often, enough to pass urine every 4 to 6 hours",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "Milk, juice and soup also count. Keep breastfeeding.",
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
     "text": "With a warning sign: 5 to 7 mL/kg an hour for 1 to 2 hours, then 3 to 5, then 2 to 3; look again each hour",
     "calc": {
      "parts": [
       {"say": "start at", "mgPerKg": 5, "maxMg": 300, "roundTo": 5},
       {"say": "up to", "mgPerKg": 7, "maxMg": 400, "roundTo": 5}
      ],
      "unit": "mL an hour"
     }
    },
    "note": "Only as much as keeps the pulse and urine good. Stop within 24 to 48 hours.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Shock: 10 to 20 mL/kg IV over 15 to 30 minutes, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "weights": {
   "fever": 1.8,
   "headache": 0.5,
   "diarrhoea-vomiting": 0.4,
   "back-pain": 0.4,
   "joint-pain": 0.4,
   "dizziness": 0.4,
   "rash-itch": 0.5,
   "heavy-irregular-periods": 0.2
  }
 },
 "scrub-typhus": {
  "page": "scrub-child",
  "ask": [
   "Fever for 5 days or more?",
   "Plays in grass, fields or forest? Rats near the house?",
   "An eschar: groin, nappy area, axilla, behind the ears, scalp, umbilicus?",
   "Amoxicillin or ceftriaxone, and no better?"
  ],
  "finds": [
   ["eschar", 3],
   ["black-scab", 3],
   ["near-eschar", 3],
   ["all-nodes", 2],
   ["liver-big", 2],
   ["spleen", 2],
   ["puffy", 1],
   ["maculopap", 2],
   ["suffusion", 1],
   ["drowsy", 1]
  ],
  "act": {
   "text": "Fever with an eschar: scrub typhus. Treat today (see Treatment), do not wait for the test",
   "words": ["tsutsugamushi"],
   "all": [
    ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo"],
    ["eschar", "black scab", "black crust"]
   ],
   "only": {
    "complaints": ["rash-itch"]
   },
   "unless": [
    "dead animal",
    "dead cow",
    "dead yak",
    "dead cattle",
    "dead ox",
    "dead horse",
    "dead sheep",
    "dead goat",
    "dead pig",
    "sick animal",
    "sick cow",
    "sick yak",
    "sick cattle",
    "sick ox",
    "sick horse",
    "sick sheep",
    "sick goat",
    "sick pig",
    "died animal",
    "died cow",
    "died yak",
    "died cattle",
    "died ox",
    "died horse",
    "died sheep",
    "died goat",
    "died pig",
    "animal died",
    "cow died",
    "yak died",
    "cattle died",
    "ox died",
    "horse died",
    "sheep died",
    "goat died",
    "pig died",
    "skinned a",
    "skinned the",
    "skinning",
    "slaughtered",
    "butchered",
    "carcass",
    "raw hide",
    "hides"
   ]
  },
  "look": [
   {
    "sys": "skin",
    "text": "Eschar in the groin, axilla, scalp or behind the ear; lymphadenopathy, liver and spleen"
   }
  ],
  "avoid": "Waiting for the test, and relying on amoxicillin or ceftriaxone",
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {
     "text": "2.2 mg/kg orally twice daily for 7 days",
     "calc": {"mgPerKg": 2.2, "maxMg": 100, "per": "dose", "roundTo": 1, "perMl": 10}
    },
    "note": "Safe at any age in a short course. Only the 100 mg capsule is stocked: for a small dose open it into 10 mL of water (10 mg in each mL), mix, give at once with food. Upright for 30 minutes after.",
    "link": "#/drug/doxycycline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "child": true,
    "formulary": "AZITHROMYCIN",
    "formulation": "Azithromycin 500 mg injection IV",
    "classes": ["macrolide"],
    "role": "severe",
    "dose": {
     "text": "10 mg/kg IV over 1 hour, once daily",
     "calc": {"mgPerKg": 10, "maxMg": 500, "per": "day", "roundTo": 5}
    },
    "note": "Severe scrub typhus, together with doxycycline. The syrup is not on the national list.",
    "link": "#/drug/azithromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"fever": 1.9, "headache": 0.5, "joint-pain": 0.2, "rash-itch": 0.6}
 },
 "malaria": {
  "page": "malaria-child",
  "ask": [
   "Lives in, or came from, the south or India?",
   "Shivering, then sweating?",
   "Drowsy, seizures, pale, dark urine, not drinking? Severe malaria.",
   "Malaria tablets already taken?"
  ],
  "tests": [
   {
    "test": "malaria-rdt",
    "supports": "Positive: treat today",
    "against": "Negative but still likely: repeat with a smear in 12 to 24 hours"
   },
   {"test": "malaria-smear", "supports": "Which kind, and how many", "against": "Three negative smears"},
   {"test": "cbc", "supports": "Low Hb and platelets", "against": ""},
   {"test": "rbs", "supports": "Hypoglycaemia is common in a drowsy child", "against": ""}
  ],
  "finds": [
   ["spleen", 3],
   ["pallor", 2],
   ["jaundice", 2],
   ["drowsy", 2],
   ["deep-breathing", 2],
   ["fits-now", 2]
  ],
  "first": [
   {"test": "malaria-rdt", "when": null},
   {"test": "malaria-smear", "when": null}
  ],
  "look": [
   {"sys": "abdomen", "text": "Splenomegaly; pallor, jaundice"}
  ],
  "act": {
   "text": "Malaria risk with drowsiness, seizures or tachypnoea: RDT and sugar now, first injection, refer",
   "words": ["cerebral malaria", "severe malaria"],
   "all": [
    [
     "samtse",
     "sarpang",
     "gelephu",
     "dagana",
     "pemagatshel",
     "samdrup jongkhar",
     "phuentsholing",
     "india",
     "assam",
     "malaria"
    ],
    [
     "drowsy",
     "fits",
     "convulsion",
     "seizure",
     "unconscious",
     "fast breathing",
     "deep breathing",
     "dark urine",
     "very pale",
     "not drinking"
    ]
   ]
  },
  "avoid": "Malaria tablets before a test",
  "sources": ["imnci2025", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CHLOROQUINE",
    "formulation": "Chloroquine 150mg tablet",
    "classes": ["antimalarial"],
    "role": "first-line",
    "dose": {
     "text": "P. vivax, 3 days: under 1 year ½, ½, ¼ tablet; 1 to 4 years 1, 1, ½; 5 to 8 years 2, 2, 1; 9 to 12 years 3, 3, 1½",
     "calc": {
      "ageBands": [
       {"to": 12, "text": "½, ½, then ¼ tablet"},
       {"from": 12, "to": 60, "text": "1, 1, then ½ tablet"},
       {"from": 60, "to": 108, "text": "2, 2, then 1 tablet"},
       {"from": 108, "text": "3, 3, then 1½ tablets"}
      ]
     }
    },
    "note": "Vomited within 1 hour: give it again. Add primaquine.",
    "link": "#/drug/chloroquine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl below 10, give 50% of the dose."}
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "PRIMAQUINE",
    "formulation": "Primaquine 7.5mg tablet",
    "classes": ["antimalarial"],
    "role": "first-line",
    "dose": {
     "text": "P. vivax: 0.5 mg/kg orally once daily for 7 days",
     "calc": {"mgPerKg": 0.5, "maxMg": 30, "per": "day", "roundTo": 1.25}
    },
    "note": "7.5 mg in each tablet. Test for G6PD first. With food, each dose watched.",
    "link": "#/drug/primaquine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 6},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl below 10, give 50% of the dose."}
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "ARTHEMETHER + LUMEFANTRINE",
    "formulation": "Artemether 20mg + Lumefanthrine 120mg tablet",
    "classes": ["antimalarial", "artemisinin"],
    "role": "first-line",
    "dose": {
     "text": "P. falciparum: at 0, 8, 24, 36, 48 and 60 hours, by weight (1 tablet under 15 kg, 2 from 15 kg, 3 from 25 kg, 4 from 35 kg)",
     "calc": {
      "bands": [
       {"to": 15, "text": "1 tablet each time"},
       {"from": 15, "to": 25, "text": "2 tablets each time"},
       {"from": 25, "to": 35, "text": "3 tablets each time"},
       {"from": 35, "text": "4 tablets each time"}
      ]
     }
    },
    "note": "With milk or food. Vomited within 1 hour: give it again. Under 5 kg: ask the hospital.",
    "link": "#/drug/artemether_lumefantrine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PRIMAQUINE",
    "formulation": "Primaquine 7.5mg tablet",
    "classes": ["antimalarial"],
    "role": "first-line",
    "dose": {
     "text": "P. falciparum: 0.5 mg/kg orally once, on the first day",
     "calc": {"mgPerKg": 0.5, "maxMg": 30, "per": "single dose", "roundTo": 1.25}
    },
    "note": "7.5 mg in each tablet.",
    "link": "#/drug/primaquine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 6},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl below 10, give 50% of the dose."}
    ],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "ARTESUNATE",
    "formulation": "Artesunate 30mg powder for injection vial",
    "classes": ["antimalarial", "artemisinin-severe"],
    "role": "severe",
    "dose": {
     "text": "Severe malaria: 3 mg/kg under 20 kg, 2.4 mg/kg from 20 kg, IV or IM at 0, 12 and 24 hours, then once a day",
     "calc": {
      "mgPerKg": 2.4,
      "maxMg": 150,
      "per": "dose",
      "roundTo": 1,
      "under": {"kg": 20, "mgPerKg": 3}
     }
    },
    "note": "First dose, then refer. Then 3 days of tablets when the child can swallow.",
    "link": "#/drug/artesunate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL (malnourished: under 54): 5 mL/kg IV fast; check again in 30 minutes",
     "calc": {"mgPerKg": 5, "maxMg": 250, "per": "dose", "roundTo": 5, "unit": "mL"}
    },
    "note": "Then feed, or go on with dextrose in the infusion.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013", "imnci2025"]
   }
  ],
  "weights": {"fever": 1.6, "headache": 0.4, "diarrhoea-vomiting": 0.4, "urine-symptoms": 0.3, "breathlessness": 0.4}
 },
 "leptospirosis": {
  "page": "leptospirosis",
  "ask": [
   "Flood water, paddy, mud, a pond or animals in the last month?",
   "Marked calf tenderness? Red eyes?",
   "Jaundice, oliguria, bleeding?"
  ],
  "act": {
   "text": "Jaundice or oliguria with a fever: LFT, RFT and a malaria RDT, and refer",
   "words": ["jaundice", "jaundiced", "icterus", "yellow eyes", "oliguria", "anuria", "little urine", "dark urine"],
   "only": {
    "complaints": ["fever", "headache", "abdominal-pain"],
    "words": ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo", "chills", "rigors"]
   }
  },
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {
     "text": "2.2 mg/kg orally twice daily for 7 days",
     "calc": {"mgPerKg": 2.2, "maxMg": 100, "per": "dose", "roundTo": 1, "perMl": 10}
    },
    "note": "Safe at any age in a short course. Only the 100 mg capsule is stocked: for a small dose open it into 10 mL of water (10 mg in each mL), mix, give at once with food. Upright for 30 minutes after.",
    "link": "#/drug/doxycycline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"fever": 0.9, "urine-symptoms": 0.3}
 },
 "meningitis-encephalitis": {
  "page": "meningitis-child",
  "name": "Meningitis or encephalitis",
  "short": "Meningitis",
  "ask": [
   "Drowsy, irritable, or not himself?",
   "Headache, vomiting, dislike of light? A baby has none of these: ask about feeding and the cry.",
   "Seizures: longer than 15 minutes, one-sided, or more than one?",
   "Antibiotics already taken? They can hide it.",
   "Lives with pigs or rice fields, Japanese encephalitis vaccine given? Contact with TB?"
  ],
  "finds": [
   ["stiff-neck", 3],
   ["kernig", 3],
   ["brudzinski", 3],
   ["font-tense", 3],
   ["font-bulge", 3],
   ["no-fade", 3],
   ["petechiae", 2],
   ["drowsy", 2],
   ["gcs-low", 2],
   ["irritable", 2],
   ["weak-cry", 2],
   ["fits-now", 1],
   ["pus-ear", 1]
  ],
  "look": [
   {"sys": "cns", "text": "Bulging fontanelle, stiff neck, cries when picked up, non-blanching rash"}
  ],
  "act": {
   "text": "Possible meningitis: first injection of antibiotic now (see Treatment), check the RBS and a malaria RDT, and refer",
   "words": [
    "neck stiffness",
    "stiff neck",
    "neck stiff",
    "bulging fontanelle",
    "bulging fontanel",
    "fontanelle bulging",
    "high pitched cry",
    "non blanching",
    "purpura",
    "purpuric",
    "confused",
    "confusion",
    "altered sensorium",
    "altered consciousness",
    "irritable when handled",
    "meningitis"
   ],
   "all": [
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
     "pyrexia"
    ],
    ["drowsy", "drowsiness", "irritable", "not consolable", "inconsolable", "photophobia", "severe headache"]
   ],
   "only": {
    "complaints": ["fever", "headache"],
    "words": [
     "fever",
     "febrile",
     "high temperature",
     "fvr",
     "temp",
     "hot to touch",
     "body hot",
     "hot body",
     "body is hot",
     "pyrexia"
    ]
   }
  },
  "often": "under 18 months the neck can be soft: go by the cry, the fontanelle and how the baby feeds",
  "avoid": "Waiting for a lumbar puncture or a scan before the first dose",
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {
     "text": "100 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 100, "maxMg": 4000, "per": "day", "roundTo": 50}
    },
    "note": "First dose now, before the lumbar puncture and the journey. Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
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
     "text": "50 mg/kg IV or IM 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25, "perMl": 200}
    },
    "note": "First dose before referral, with gentamicin. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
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
     "text": "7.5 mg/kg IV or IM once daily",
     "calc": {"mgPerKg": 7.5, "maxMg": 400, "per": "day", "roundTo": 2, "perMl": 40}
    },
    "note": "With ampicillin. Reduce or space the doses if the kidneys are poor or the child is oliguric; check creatinine.",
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
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "0.15 mg/kg IV 6-hourly for 4 days, begun with or just before the first antibiotic dose",
     "calc": {"mgPerKg": 0.15, "maxMg": 10, "per": "dose", "roundTo": 0.1, "perMl": 4}
    },
    "note": "Over 3 months only, for bacterial meningitis.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 3},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Only while fitting: 0.5 mg/kg by the rectum, or 0.3 mg/kg IV very slowly; once more after 10 minutes if still fitting",
     "calc": {
      "parts": [
       {"say": "by the rectum", "mgPerKg": 0.5, "maxMg": 10, "roundTo": 0.5},
       {"say": "or IV", "mgPerKg": 0.3, "maxMg": 10, "roundTo": 0.5}
      ],
      "unit": "mg"
     }
    },
    "note": "5 mg in each mL. Watch the breathing, with a bag and mask ready.",
    "link": "#/drug/diazepam",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL (malnourished: under 54): 5 mL/kg IV fast; check again in 30 minutes",
     "calc": {"mgPerKg": 5, "maxMg": 250, "per": "dose", "roundTo": 5, "unit": "mL"}
    },
    "note": "Then feed, or go on with dextrose in the infusion.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013", "imnci2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {
   "fever": 1.8,
   "headache": 1.8,
   "diarrhoea-vomiting": 0.7,
   "back-pain": 0.4,
   "dizziness": 0.5,
   "rash-itch": 0.6,
   "animal-bite": 0.1
  }
 },
 "sepsis": {
  "page": "sepsis-child",
  "name": "Sepsis",
  "short": "Sepsis",
  "ask": [
   "Drinks or breastfeeds? Vomits everything? Seizures? Drowsy?",
   "Last passed urine?",
   "Cold hands with a hot body? Mottled or spotted skin?",
   "Measles, malnutrition, HIV, steroids, or no spleen?"
  ],
  "tests": [
   {"test": "blood-culture", "supports": "Take it before the antibiotic if it takes no time", "against": ""},
   {"test": "rbs", "supports": "Hypoglycaemia", "against": ""},
   {"test": "cbc", "supports": "High or very low WBC, thrombocytopenia", "against": ""},
   {"test": "crp", "supports": "Raised", "against": "A low CRP in the first 12 hours does not exclude it"},
   {"test": "rft", "supports": "Kidneys", "against": ""},
   {"test": "malaria-rdt", "supports": "Malaria looks the same", "against": ""}
  ],
  "exam": ["general", "hands", "pulse", "hydration", "skin", "chest", "neck-stiff"],
  "finds": [
   ["very-ill", 3],
   ["toxic", 3],
   ["drowsy", 3],
   ["crt-slow", 3],
   ["weak-fast", 3],
   ["cold-hands", 2],
   ["fast-breathing", 2],
   ["no-fade", 3],
   ["petechiae", 2],
   ["grunting", 2],
   ["low-temp", 2],
   ["ill-no-drink", 2]
  ],
  "look": [
   {"sys": "general", "text": "Drowsy, cold hands, capillary refill over 3 seconds, fast weak pulse"}
  ],
  "act": {
   "text": "A danger sign with a fever: first injection of antibiotic within the hour, oxygen, check the sugar, refer now",
   "words": [],
   "all": [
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
     "pyrexia"
    ],
    [
     "not able to drink",
     "unable to drink",
     "cannot drink",
     "not drinking",
     "refuses to drink",
     "refusing to drink",
     "vomits everything",
     "vomiting everything",
     "vomits all feeds",
     "lethargic",
     "lethargy",
     "unconscious",
     "unresponsive",
     "not responding",
     "mottled",
     "cold hands",
     "cold hands and feet",
     "cold extremities",
     "very drowsy",
     "difficult to wake",
     "hard to wake",
     "not waking",
     "floppy",
     "limp and pale"
    ]
   ]
  },
  "avoid": "Fast fluid in severe malnutrition",
  "sources": ["guide", "imnci2025", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "First dose now, before the journey. Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "50 mg/kg IV or IM 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25, "perMl": 200}
    },
    "note": "First dose before referral, with gentamicin. 500 mg in 2.1 mL of sterile water makes 2.5 mL.",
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
    "role": "alternative",
    "dose": {
     "text": "7.5 mg/kg IV or IM once daily",
     "calc": {"mgPerKg": 7.5, "maxMg": 400, "per": "day", "roundTo": 2, "perMl": 40}
    },
    "note": "With ampicillin. Reduce or space the doses if the kidneys are poor or the child is oliguric; check creatinine.",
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
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose, then refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL (malnourished: under 54): 5 mL/kg IV fast; check again in 30 minutes",
     "calc": {"mgPerKg": 5, "maxMg": 250, "per": "dose", "roundTo": 5, "unit": "mL"}
    },
    "note": "Then feed, or go on with dextrose in the infusion.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013", "imnci2025"]
   }
  ],
  "weights": {"fever": 1.7, "joint-pain": 0.3, "breathlessness": 0.8, "rash-itch": 0.5}
 },
 "febrile-convulsion": {
  "page": "febsz-child",
  "name": "Febrile convulsion",
  "short": "Febrile convulsion",
  "ask": [
   "How long did it last? All over, or one side? More than one in 24 hours?",
   "Awake and himself within the hour?",
   "Drowsy, vomiting, stiff neck before or after? Think of meningitis.",
   "Seizures before, without fever? Delayed development? Family?"
  ],
  "tests": [
   {"test": "rbs", "supports": "Hypoglycaemia", "against": ""},
   {"test": "malaria-rdt", "supports": "From a risk area", "against": ""},
   {
    "test": "csf",
    "supports": "Under 1 year, drowsy, or already on antibiotics",
    "against": "Not needed after a short seizure in a child who is well again"
   },
   {"test": "urine-re", "supports": "The source of the fever", "against": ""}
  ],
  "exam": ["cns", "neck-stiff", "fontanelle", "ears", "mouth-ears"],
  "finds": [
   ["fits-now", 3],
   ["tongue-bite", 1]
  ],
  "look": [
   {
    "sys": "cns",
    "text": "Fully awake within an hour, neck soft, no weakness; then find the source of the fever"
   }
  ],
  "signs": [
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
  ],
  "act": {
   "text": "A seizure: if still fitting, lay on the side, oxygen, check the sugar, stop the seizure (see Treatment). Over 15 minutes, one-sided, repeated, or drowsy after it: treat as meningitis and refer",
   "words": [],
   "all": [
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
     "pyrexia"
    ],
    [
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
   ],
   "toAge": 6
  },
  "avoid": "A spoon or cloth in the mouth; daily medicine to prevent seizures",
  "sources": ["stg2024", "imnci2025", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Only while fitting: 0.5 mg/kg by the rectum, or 0.3 mg/kg IV very slowly; once more after 10 minutes if still fitting",
     "calc": {
      "parts": [
       {"say": "by the rectum", "mgPerKg": 0.5, "maxMg": 10, "roundTo": 0.5},
       {"say": "or IV", "mgPerKg": 0.3, "maxMg": 10, "roundTo": 0.5}
      ],
      "unit": "mg"
     }
    },
    "note": "5 mg in each mL. Watch the breathing, with a bag and mask ready.",
    "link": "#/drug/diazepam",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL (malnourished: under 54): 5 mL/kg IV fast; check again in 30 minutes",
     "calc": {"mgPerKg": 5, "maxMg": 250, "per": "dose", "roundTo": 5, "unit": "mL"}
    },
    "note": "Then feed, or go on with dextrose in the infusion.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013", "imnci2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "For comfort: it does not prevent the next seizure.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"fever": 0.7}
 },
 "kawasaki": {
  "page": "kawasaki-child",
  "name": "Kawasaki disease",
  "short": "Kawasaki disease",
  "ask": [
   "Fever for 5 days or more?",
   "Red eyes without pus? Red cracked lips? Rash? Swollen hands or feet? A big cervical node?",
   "Skin peeling at the fingertips?",
   "Under 1 year only one or two of these may show."
  ],
  "tests": [
   {"test": "crp", "supports": "High", "against": "Low speaks against it"},
   {"test": "cbc", "supports": "High WBC; platelets rise in week 2", "against": ""},
   {"test": "urine-re", "supports": "White cells without organisms", "against": ""},
   {"test": "echo", "supports": "Widened heart arteries", "against": "Can be normal in the first week"}
  ],
  "exam": ["eyes", "mouth-genitals", "nodes", "skin"],
  "finds": [
   ["kd-lips", 3],
   ["strawberry", 3],
   ["suffusion", 2],
   ["maculopap", 1],
   ["big-hot", 1],
   ["bcg", 3],
   ["eyes-red-sore", 1]
  ],
  "look": [
   {
    "sys": "eyes",
    "text": "Red eyes without pus, red cracked lips, swollen hands and feet, one big cervical node"
   }
  ],
  "signs": ["kawasaki", "strawberry tongue", "peeling of fingertips", "peeling fingertips"],
  "act": {
   "text": "Possible Kawasaki disease: echo and referral to Thimphu this week; treatment protects the heart arteries best before day 10",
   "words": ["kawasaki"],
   "all": [
    ["red eyes", "red eye"],
    ["cracked lips", "red lips", "strawberry tongue", "swollen hands", "swelling of hands", "peeling"]
   ]
  },
  "sources": ["guide"],
  "noFirstLineVerdict": "Refer to the national hospital: the treatment is immunoglobulin IV, best before day 10 of the fever.",
  "weights": {"fever": 0.7, "sore-throat": 0.3, "joint-pain": 0.2, "chest-pain": 0.1, "rash-itch": 0.6}
 },
 "septic-arthritis": {
  "page": "bonejoint-child",
  "name": "Septic arthritis or osteomyelitis",
  "short": "Septic arthritis or osteomyelitis",
  "ask": [
   "Will not walk, or will not use an arm or leg?",
   "Cries when the nappy is changed? Think of the hip.",
   "A fall a few days before? It does not exclude infection.",
   "A skin sore or furuncle?"
  ],
  "tests": [
   {
    "test": "crp",
    "supports": "Over 20 makes it likely",
    "against": "Under 20 with a normal WBC makes it unlikely"
   },
   {"test": "cbc", "supports": "High WBC", "against": ""},
   {"test": "blood-culture", "supports": "Before the antibiotic", "against": ""},
   {"test": "joint-fluid", "supports": "Pus", "against": ""},
   {"test": "xray-joint", "supports": "Normal in the first 10 days", "against": ""}
  ],
  "finds": [
   ["cannot-move", 3],
   ["hot-joint", 3],
   ["swollen-one", 3],
   ["very-tender", 2],
   ["bone-tender", 3],
   ["passive-less", 2]
  ],
  "exam": ["msk-look", "msk-feel", "msk"],
  "look": [
   {"sys": "msk", "text": "Holds the limb still; screams when the joint is moved; one tender point on a bone"}
  ],
  "act": {
   "text": "A child with a fever who will not walk or use a limb: possible pus in a joint. Nil by mouth, blood culture, first injection, surgeon today",
   "words": [],
   "all": [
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
     "pyrexia"
    ],
    [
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
     "not moving limb"
    ]
   ]
  },
  "avoid": "Tablets alone; a plaster over a hot limb",
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose, then refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Under 5 years, together with or in place of cloxacillin. Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"fever": 1, "joint-pain": 2.0}
 },
 "rheumatic-fever": {
  "page": "rhd-child",
  "ask": [
   "Sore throat 2 to 4 weeks before?",
   "Pain that moves from one big joint to the next?",
   "Breathless, or a fast heartbeat?",
   "Jerky movements, odd faces, clumsy writing?",
   "Rheumatic fever before, or in the family?"
  ],
  "avoid": "Aspirin before the joints have been seen by a doctor",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "BENZATHINE BENZYLPENICILLIN",
    "formulation": "Benzathine benzylpenicillin 44g (2.4 million IU) powder for injection (5mL) vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "Deep IM once: 600,000 units under 30 kg, 1.2 million units from 30 kg; then every 4 weeks",
     "calc": {
      "bands": [
       {"to": 30, "text": "600,000 units"},
       {"from": 30, "text": "1.2 million units"}
      ]
     }
    },
    "note": "Ask about penicillin allergy. Keep the child for 30 minutes after it.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "child": true,
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 300mg (Effervescent) tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally 4 times daily with food, once rheumatic fever is confirmed",
     "calc": {"mgPerKg": 15, "maxMg": 900, "per": "dose", "roundTo": 75}
    },
    "note": "Not with varicella, influenza or dengue. Ringing ears: lower the dose.",
    "link": "#/drug/aspirin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"fever": 0.7, "joint-pain": 1.2, "chest-pain": 0.6, "breathlessness": 0.5}
 },
 "pulmonary-tb": {
  "page": "tb-child",
  "name": "Tuberculosis",
  "short": "Tuberculosis",
  "ask": [
   "Fever or cough for more than 2 weeks?",
   "Not gaining, or losing weight? See the growth card.",
   "Anyone at home with TB or a long cough?",
   "Less playful? A painless node in the neck?"
  ],
  "finds": [
   ["matted", 3],
   ["wasted", 2],
   ["falling", 3],
   ["no-gain", 2],
   ["crackles-one", 1],
   ["stony", 1],
   ["pallor", 1]
  ],
  "look": [
   {"sys": "nodes", "text": "Matted lymph nodes in the neck; weight falling across the lines"}
  ],
  "sources": ["guide", "imnci2025"],
  "noFirstLineVerdict": "TB medicines come through the national TB programme, by weight. Refer for tests, and trace the adult who has it.",
  "weights": {"fever": 0.9, "cough": 1.2, "chest-pain": 0.5, "breathlessness": 0.7}
 },
 "leukaemia": {
  "page": "acute-lymphoblastic-leukaemia",
  "name": "Leukaemia",
  "short": "Leukaemia",
  "ask": [
   "Pale and tired for weeks?",
   "Bruises, nose or gum bleeding?",
   "Bone pain, limping, waking at night with pain?",
   "Fevers that keep coming back?"
  ],
  "tests": [
   {
    "test": "cbc",
    "supports": "Low Hb, thrombocytopenia, very high or very low WBC",
    "against": "A normal count makes it unlikely, but does not exclude it"
   },
   {"test": "blood-film", "supports": "Blast cells", "against": ""}
  ],
  "exam": ["general", "face", "skin", "nodes", "abdomen", "msk-feel"],
  "finds": [
   ["pallor", 3],
   ["petechiae", 3],
   ["bruises", 3],
   ["all-nodes", 3],
   ["spleen", 3],
   ["liver-big", 2],
   ["bone-tender", 2],
   ["gum-bleed", 2]
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "blood-film", "when": null}
  ],
  "look": [
   {"sys": "general", "text": "Pale, bruises, lymph nodes in several places, hepatosplenomegaly"}
  ],
  "act": {
   "text": "Pallor with bruises, bleeding or bone pain: CBC and peripheral smear today, and refer",
   "words": ["leukaemia", "leukemia"],
   "all": [
    ["pale", "pallor", "looks pale", "paleness"],
    [
     "bruise",
     "bruises",
     "bruising",
     "bleeding gums",
     "gum bleeding",
     "nose bleed",
     "petechiae",
     "bone pain",
     "bone pains"
    ]
   ]
  },
  "avoid": "Steroids before the diagnosis; IM injections",
  "sources": ["guide"],
  "noFirstLineVerdict": "Refer to the national hospital. No steroid before the diagnosis: it hides the disease.",
  "weights": {"fever": 0.6, "back-pain": 0.8, "joint-pain": 0.9, "rash-itch": 0.5, "heavy-irregular-periods": 0.3}
 },
 "jia": {
  "page": "jia-child",
  "name": "Juvenile idiopathic arthritis (JIA)",
  "short": "Juvenile idiopathic arthritis (JIA)",
  "ask": [
   "Fever once a day for 2 weeks or more, well between?",
   "A pink rash that comes with the fever?",
   "Joints stiff in the morning, swollen for 6 weeks or more?"
  ],
  "tests": [
   {"test": "cbc", "supports": "High WBC and platelets, low Hb", "against": ""},
   {"test": "crp", "supports": "High", "against": ""},
   {"test": "ana", "supports": "For the eyes, not the diagnosis", "against": ""}
  ],
  "exam": ["msk-look", "msk-feel", "msk", "skin", "nodes"],
  "finds": [
   ["swollen-many", 3],
   ["swollen-one", 2],
   ["warm-joint", 2],
   ["all-nodes", 1],
   ["spleen", 1],
   ["maculopap", 1]
  ],
  "look": [
   {"sys": "msk", "text": "Swollen, warm joints; pink rash at the height of the fever"}
  ],
  "avoid": "Steroids before leukaemia and infection are excluded",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"fever": 0.4, "joint-pain": 1.2}
 },
 "cellulitis": {
  "page": "ssti-child",
  "name": "Cellulitis or abscess",
  "short": "Cellulitis or abscess",
  "ask": [
   "A furuncle, sore, or hot red skin?",
   "Insect bite, scabies or eczema scratched open?",
   "Swelling round an eye? Painful to move the eye: refer now.",
   "Pain far worse than it looks?"
  ],
  "finds": [
   ["spread-red", 3],
   ["fluctuant", 3],
   ["golden", 3],
   ["pus-spots", 2],
   ["lid-swollen", 2],
   ["proptosis", 3],
   ["boils", 3]
  ],
  "look": [
   {"sys": "skin", "text": "Look under all clothes, on the scalp and between the buttocks"}
  ],
  "act": {
   "text": "A swollen eyelid with fever: if the eye bulges or hurts to move, first injection of antibiotic and refer now",
   "words": [],
   "all": [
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
     "pyrexia"
    ],
    [
     "swollen eye",
     "swollen eyelid",
     "swelling around eye",
     "swelling around the eye",
     "swelling of eyelid",
     "eye swelling"
    ]
   ]
  },
  "sources": ["imnci2025", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "25 mg/kg orally 6-hourly for 7 days, on an empty stomach",
     "calc": {"mgPerKg": 25, "maxMg": 500, "per": "dose", "roundTo": 62.5}
    },
    "note": "Capsules only. For a small child amoxicillin syrup is easier.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "25 mg/kg orally twice daily for 7 days",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25, "perMl": 25}
    },
    "note": "",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 200mg + Trimethoprim 40mg) /5mL syrup (60mL) bottle",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {
     "text": "4 mg/kg of trimethoprim orally twice daily for 5 days",
     "calc": {"mgPerKg": 4, "maxMg": 160, "per": "dose", "roundTo": 4, "unit": "mg of trimethoprim", "perMl": 8}
    },
    "note": "",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose, then refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"fever": 0.8, "joint-pain": 0.5, "rash-itch": 1.1, "snake-bite": 0.45, "animal-bite": 0.3}
 },
 "mumps": {
  "page": "mumps",
  "name": "Mumps",
  "short": "Mumps",
  "ask": [
   "Swelling in front of and below the ear, one side then the other?",
   "Hurts to chew, or with sour food?",
   "Headache with vomiting? Abdominal pain? Sore testis?",
   "Contact at school?"
  ],
  "tests": [
   {"test": "amylase-lipase", "supports": "Raised", "against": ""}
  ],
  "exam": ["nodes", "mouth-ears", "neck-stiff"],
  "finds": [
   ["neck-lump", 1],
   ["stiff-neck", 1]
  ],
  "look": [
   {"sys": "ent", "text": "Swelling that hides the angle of the jaw and lifts the ear lobe"}
  ],
  "signs": [
   "mumps",
   "swelling below the ear",
   "swelling below ear",
   "swelling at the jaw",
   "swelling of jaw",
   "parotid swelling",
   "swollen cheeks"
  ],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"fever": 0.5, "sore-throat": 0.4}
 },
 "vaccine-fever": {
  "page": "aefi",
  "name": "Post-vaccination fever",
  "short": "Post-vaccination fever",
  "ask": [
   "Which vaccine, and when? Within 2 days of most; 5 to 12 days after measles-rubella.",
   "Red, hot swelling at the injection site, growing after day 3? An abscess.",
   "Well, and drinking?"
  ],
  "tests": [
   {"test": "urine-re", "supports": "If the fever lasts beyond 2 days", "against": ""}
  ],
  "exam": ["general", "skin"],
  "finds": [
   ["drip-site", 2]
  ],
  "look": [
   {"sys": "skin", "text": "The injection site; otherwise a well child"}
  ],
  "signs": [],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"fever": 0.4}
 },
 "rabies-illness": {
  "page": "rabies-adult",
  "ask": [
   "A bite, scratch or lick from a dog, cat or wild animal, even months ago?",
   "Was the vaccine course finished?",
   "Afraid to drink, or of moving air? Tingling at the old wound?"
  ],
  "act": {
   "text": "Hydrophobia, or ascending weakness after a bite: rabies until shown otherwise. Quiet room, gloves, mask and eye cover; notify now",
   "words": [
    "hydrophobia",
    "aerophobia",
    "fear of water",
    "afraid of water",
    "scared of water",
    "fear of air",
    "fear of wind",
    "aversion to water",
    "throat spasm",
    "throat spasms",
    "spasm of throat",
    "spasms of throat",
    "spasm of the throat",
    "spasms of the throat",
    "spasm on drinking",
    "spasms on drinking",
    "choking on water",
    "chokes on water",
    "cannot drink water",
    "can t drink water",
    "unable to drink water",
    "afraid to drink",
    "refuses water",
    "refusing water",
    "spasm on seeing water",
    "spasms on seeing water",
    "ascending weakness",
    "ascending paralysis",
    "weakness going up"
   ],
   "all": [
    [
     "legs are weak",
     "legs weak",
     "weak legs",
     "leg weakness",
     "weakness of legs",
     "weakness of the legs",
     "weakness of both legs",
     "weakness of lower limbs",
     "weakness of both lower limbs",
     "weakness going up",
     "ascending weakness",
     "ascending paralysis",
     "weakness of limbs",
     "limb weakness",
     "weakness of all limbs",
     "difficulty swallowing",
     "difficulty in swallowing",
     "cannot swallow",
     "unable to swallow"
    ],
    [
     "going up",
     "climbing",
     "climbs",
     "rising",
     "ascending",
     "moving up",
     "spreading up",
     "worse every day",
     "getting worse"
    ]
   ],
   "more": [
    {
     "text": "Weak limbs, tingling or dysphagia after an animal bite: think of rabies. Ask about hydrophobia; gloves, mask and eye cover",
     "only": {
      "complaints": ["fever", "sore-throat"]
     },
     "words": ["rabies", "rabid"],
     "all": [
      [
       "dog bite",
       "dog bites",
       "dog bit",
       "dog bitten",
       "dog scratch",
       "puppy bite",
       "puppy bites",
       "puppy bit",
       "puppy bitten",
       "puppy scratch",
       "pup bite",
       "pup bites",
       "pup bit",
       "pup bitten",
       "pup scratch",
       "cat bite",
       "cat bites",
       "cat bit",
       "cat bitten",
       "cat scratch",
       "kitten bite",
       "kitten bites",
       "kitten bit",
       "kitten bitten",
       "kitten scratch",
       "monkey bite",
       "monkey bites",
       "monkey bit",
       "monkey bitten",
       "monkey scratch",
       "macaque bite",
       "macaque bites",
       "macaque bit",
       "macaque bitten",
       "macaque scratch",
       "langur bite",
       "langur bites",
       "langur bit",
       "langur bitten",
       "langur scratch",
       "rhesus monkey bite",
       "rhesus monkey bites",
       "rhesus monkey bit",
       "rhesus monkey bitten",
       "rhesus monkey scratch",
       "bat bite",
       "bat bites",
       "bat bit",
       "bat bitten",
       "bat scratch",
       "fox bite",
       "fox bites",
       "fox bit",
       "fox bitten",
       "fox scratch",
       "jackal bite",
       "jackal bites",
       "jackal bit",
       "jackal bitten",
       "jackal scratch",
       "animal bite",
       "animal bites",
       "animal bit",
       "animal bitten",
       "animal scratch",
       "wild animal bite",
       "wild animal bites",
       "wild animal bit",
       "wild animal bitten",
       "wild animal scratch",
       "bitten by dog",
       "bitten by puppy",
       "bitten by pup",
       "bitten by cat",
       "bitten by kitten",
       "bitten by monkey",
       "bitten by macaque",
       "bitten by langur",
       "bitten by rhesus monkey",
       "bitten by stray dog",
       "bitten by street dog",
       "bitten by pet dog",
       "bitten by bat",
       "bitten by fox",
       "bitten by jackal",
       "bitten by wild animal",
       "bitten by animal",
       "bitten by a dog",
       "bitten by a puppy",
       "bitten by a pup",
       "bitten by a cat",
       "bitten by a kitten",
       "bitten by a monkey",
       "bitten by a macaque",
       "bitten by a langur",
       "bitten by a rhesus monkey",
       "bitten by a stray dog",
       "bitten by a street dog",
       "bitten by a pet dog",
       "bitten by a bat",
       "bitten by a fox",
       "bitten by a jackal",
       "bitten by a wild animal",
       "bitten by a animal",
       "bitten by the dog",
       "bitten by the puppy",
       "bitten by the pup",
       "bitten by the cat",
       "bitten by the kitten",
       "bitten by the monkey",
       "bitten by the macaque",
       "bitten by the langur",
       "bitten by the rhesus monkey",
       "bitten by the stray dog",
       "bitten by the street dog",
       "bitten by the pet dog",
       "bitten by the bat",
       "bitten by the fox",
       "bitten by the jackal",
       "bitten by the wild animal",
       "bitten by the animal",
       "bit by dog",
       "bit by puppy",
       "bit by pup",
       "bit by cat",
       "bit by kitten",
       "bit by monkey",
       "bit by macaque",
       "bit by langur",
       "bit by rhesus monkey",
       "bit by stray dog",
       "bit by street dog",
       "bit by pet dog",
       "bit by bat",
       "bit by fox",
       "bit by jackal",
       "bit by wild animal",
       "bit by animal",
       "bit by a dog",
       "bit by a puppy",
       "bit by a pup",
       "bit by a cat",
       "bit by a kitten",
       "bit by a monkey",
       "bit by a macaque",
       "bit by a langur",
       "bit by a rhesus monkey",
       "bit by a stray dog",
       "bit by a street dog",
       "bit by a pet dog",
       "bit by a bat",
       "bit by a fox",
       "bit by a jackal",
       "bit by a wild animal",
       "bit by a animal",
       "bit by the dog",
       "bit by the puppy",
       "bit by the pup",
       "bit by the cat",
       "bit by the kitten",
       "bit by the monkey",
       "bit by the macaque",
       "bit by the langur",
       "bit by the rhesus monkey",
       "bit by the stray dog",
       "bit by the street dog",
       "bit by the pet dog",
       "bit by the bat",
       "bit by the fox",
       "bit by the jackal",
       "bit by the wild animal",
       "bit by the animal",
       "scratched by dog",
       "scratched by puppy",
       "scratched by pup",
       "scratched by cat",
       "scratched by kitten",
       "scratched by monkey",
       "scratched by macaque",
       "scratched by langur",
       "scratched by rhesus monkey",
       "scratched by stray dog",
       "scratched by street dog",
       "scratched by pet dog",
       "scratched by bat",
       "scratched by fox",
       "scratched by jackal",
       "scratched by wild animal",
       "scratched by animal",
       "scratched by a dog",
       "scratched by a puppy",
       "scratched by a pup",
       "scratched by a cat",
       "scratched by a kitten",
       "scratched by a monkey",
       "scratched by a macaque",
       "scratched by a langur",
       "scratched by a rhesus monkey",
       "scratched by a stray dog",
       "scratched by a street dog",
       "scratched by a pet dog",
       "scratched by a bat",
       "scratched by a fox",
       "scratched by a jackal",
       "scratched by a wild animal",
       "scratched by a animal",
       "scratched by the dog",
       "scratched by the puppy",
       "scratched by the pup",
       "scratched by the cat",
       "scratched by the kitten",
       "scratched by the monkey",
       "scratched by the macaque",
       "scratched by the langur",
       "scratched by the rhesus monkey",
       "scratched by the stray dog",
       "scratched by the street dog",
       "scratched by the pet dog",
       "scratched by the bat",
       "scratched by the fox",
       "scratched by the jackal",
       "scratched by the wild animal",
       "scratched by the animal",
       "rabies",
       "rabid",
       "rabid dog"
      ],
      [
       "legs are weak",
       "legs weak",
       "weak legs",
       "leg weakness",
       "weakness of legs",
       "weakness of the legs",
       "weakness of both legs",
       "weakness of lower limbs",
       "weakness of both lower limbs",
       "weakness going up",
       "ascending weakness",
       "ascending paralysis",
       "weakness of limbs",
       "limb weakness",
       "weakness of all limbs",
       "difficulty swallowing",
       "difficulty in swallowing",
       "cannot swallow",
       "unable to swallow",
       "tingling at the bite",
       "tingling at bite",
       "tingling at bite site",
       "tingling at the bite site",
       "tingling around the bite",
       "tingling of the bite",
       "tingling in the bite",
       "tingling",
       "numbness at the bite",
       "numbness around the bite",
       "burning at the old bite",
       "itching at the old bite",
       "pain at the old bite",
       "pain at healed bite"
      ]
     ]
    }
   ]
  },
  "sources": ["guide"],
  "noFirstLineVerdict": "There is no cure once it starts. A quiet dark room, treat seizures and pain, refer, and notify. Everyone bitten, scratched or splashed by saliva needs vaccine.",
  "weights": {"fever": 0.2, "sore-throat": 0.2, "animal-bite": 0.4}
 },
 "croup": {
  "page": "croup-child",
  "name": "Croup",
  "short": "Croup",
  "ask": [
   "A cough like a barking dog, a hoarse voice, worse at night?",
   "A harsh stridor: only when upset, or also at rest?",
   "Drooling, very ill, high fever? That is not croup: do not look in the throat.",
   "Sudden, after eating or playing? An inhaled object."
  ],
  "tests": [
   {"test": "cxr", "supports": "Only when the diagnosis is in doubt", "against": "Not needed in croup"}
  ],
  "exam": ["general", "resp-look", "chest"],
  "finds": [
   ["stridor", 3],
   ["no-voice", 2],
   ["indrawing", 2],
   ["neck-muscles", 1]
  ],
  "look": [
   {"sys": "resp", "text": "Harsh stridor; look and listen from the parent's lap"}
  ],
  "signs": ["barking cough", "barky cough", "seal like cough", "croup"],
  "act": {
   "text": "Harsh stridor, also at rest: keep the child calm on the lap, do not look in the throat, oxygen, nebuliser and steroid now (see Treatment)",
   "words": ["stridor", "noisy breathing", "noise on breathing in", "noisy breathing in", "harsh breathing"]
  },
  "avoid": "Looking in the throat, lying the child down, and antibiotics",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Orally once: 0.15 mg/kg, or 0.6 mg/kg with stridor at rest",
     "calc": {
      "parts": [
       {"say": "mild", "mgPerKg": 0.15, "maxMg": 12, "roundTo": 0.1},
       {"say": "stridor at rest", "mgPerKg": 0.6, "maxMg": 12, "roundTo": 0.5}
      ],
      "unit": "mg"
     }
    },
    "note": "The injection can be swallowed, in a little juice. IM if the child vomits.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Stridor at rest: 0.5 mL/kg of 1 mg/mL (at most 5 mL) by nebuliser, with oxygen",
     "calc": {"mgPerKg": 0.5, "maxMg": 5, "per": "dose", "roundTo": 0.5, "unit": "mL"}
    },
    "note": "Every 20 minutes, up to 3 times. Watch for at least 3 hours after it: the stridor can come back.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"cough": 1.6, "sore-throat": 0.6, "breathlessness": 1.1}
 },
 "bronchiolitis": {
  "page": "bronchiolitis-child",
  "name": "Bronchiolitis",
  "short": "Bronchiolitis",
  "ask": [
   "Under 2 years, a viral URTI first, then cough and tachypnoea, worst on days 3 to 5?",
   "How much of the usual feeds? Under half is a reason to admit.",
   "Any pause in the breathing, or cyanotic spells?",
   "Born early, heart or lung trouble, or under 3 months?"
  ],
  "tests": [
   {"test": "cxr", "supports": "Only if very ill, or one-sided signs", "against": "Not needed"}
  ],
  "exam": ["general", "resp-look", "chest", "hydration"],
  "finds": [
   ["crackles-bases", 3],
   ["wheeze", 2],
   ["fast-breathing", 2],
   ["indrawing", 2],
   ["flaring", 2],
   ["grunting", 2],
   ["clear-nose", 1]
  ],
  "look": [
   {"sys": "resp", "text": "Fine crackles and wheeze on both sides, indrawing; watch a feed"}
  ],
  "act": {
   "text": "A baby with a cough who stops breathing, goes blue, or takes less than half the feeds: oxygen, and refer now",
   "words": [],
   "all": [
    ["cough", "fast breathing", "cold", "wheeze"],
    [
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
     "taking less feeds",
     "feeding less",
     "not feeding",
     "poor feeding",
     "not feeding well"
    ]
   ],
   "toAge": 1
  },
  "avoid": "Routine salbutamol, steroids, antibiotics and chest physiotherapy",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Care, not medicine: oxygen if SpO₂ is below 90%, clear the nose, small feeds often or by tube. See again in 2 days.",
  "weights": {"cough": 2.2, "breathlessness": 1.6}
 },
 "viral-wheeze": {
  "page": "preschool-wheeze",
  "name": "Viral-induced wheeze",
  "short": "Viral-induced wheeze",
  "ask": [
   "Wheeze only with colds, and well between?",
   "How many times before? Any night cough or wheeze with running?",
   "Eczema, or asthma in the parents?",
   "Smoke at home: bukhari, cigarettes?"
  ],
  "tests": [
   {"test": "cxr", "supports": "First bad attack, or one-sided signs", "against": "Not needed"}
  ],
  "exam": ["general", "resp-look", "chest"],
  "finds": [
   ["wheeze", 3],
   ["indrawing", 1],
   ["fast-breathing", 1],
   ["clear-nose", 1]
  ],
  "look": [
   {"sys": "resp", "text": "Wheeze on both sides; count the breaths again after salbutamol"}
  ],
  "avoid": "Steroids for a mild attack; antibiotics",
  "sources": ["guide", "imnci2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol 100µg inhaler (200 actuations)",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Through a spacer: 2 to 10 puffs, one at a time with 5 breaths for each; every 20 minutes in the first hour if needed",
     "calc": null
    },
    "note": "Then 2 puffs when needed, up to 4-hourly, for 5 days. With a mask under 4 years. A 500 mL plastic bottle works as a spacer.",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "guide"]
   },
   {
    "child": true,
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol respiratory 5mg/mL solution (15mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "2.5 mg (0.5 mL) in 3 mL of saline by nebuliser, with oxygen; every 20 minutes up to 3 times, then 1 to 4-hourly",
     "calc": null
    },
    "note": "",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"cough": 1.4, "breathlessness": 1.6}
 },
 "asthma": {
  "page": "asthma-child",
  "name": "Asthma",
  "short": "Asthma",
  "ask": [
   "Cough or wheeze at night, on running, or with dust, cold air or smoke?",
   "Comes back again and again, and better with an inhaler?",
   "Eczema, hay fever, or asthma in the family?",
   "Now: can he talk, drink and play? Drowsy, or too breathless to talk is severe.",
   "Inhaler: which, how often, with a spacer?"
  ],
  "tests": [
   {"test": "cxr", "supports": "Severe, fever, or one-sided signs", "against": "Normal"}
  ],
  "exam": ["general", "resp-look", "chest", "pef"],
  "finds": [
   ["wheeze", 3],
   ["pef-better", 3],
   ["quiet-chest", 3],
   ["no-sentences", 3],
   ["neck-muscles", 2],
   ["poor-entry", 2],
   ["indrawing", 2],
   ["pef-75", 2],
   ["pef-50", 2],
   ["barrel", 1]
  ],
  "look": [
   {"sys": "resp", "text": "Wheeze on both sides, long breath out; a silent chest is the worst sign"}
  ],
  "act": {
   "text": "Severe asthma: cannot talk or drink, indrawing, drowsy, silent chest or SpO₂ below 90%. Oxygen and nebuliser now (see Treatment), and refer",
   "words": ["cannot talk", "unable to talk", "cannot speak", "unable to speak", "silent chest", "talks in words"],
   "all": [
    [
     "wheeze",
     "wheezing",
     "wheezy",
     "whistling",
     "whistling breathing",
     "chest tightness",
     "tight chest",
     "asthma"
    ],
    ["drowsy", "blue lips", "chest indrawing", "indrawing", "exhausted", "not drinking", "cannot drink"]
   ]
  },
  "avoid": "Sedatives, cough syrup, and antibiotics without pneumonia",
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol 100µg inhaler (200 actuations)",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Through a spacer: 2 to 10 puffs, one at a time with 5 breaths for each; every 20 minutes in the first hour if needed",
     "calc": null
    },
    "note": "Then 2 puffs when needed, up to 4-hourly, for 5 days. With a mask under 4 years. A 500 mL plastic bottle works as a spacer.",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "guide"]
   },
   {
    "child": true,
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol respiratory 5mg/mL solution (15mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "2.5 mg (0.5 mL) in 3 mL of saline by nebuliser, with oxygen; every 20 minutes up to 3 times, then 1 to 4-hourly",
     "calc": null
    },
    "note": "",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "guide"]
   },
   {
    "child": true,
    "formulary": "IPRATROPIUM",
    "formulation": "Ipratropium respiratory 0.25mg/mL solution (15mL) bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "0.25 mg (1 mL) in the nebuliser with the salbutamol, up to 3 times", "calc": null},
    "note": "Severe attack only.",
    "link": "#/drug/ipratropium",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 5mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "1 to 2 mg/kg orally once a day for 3 to 5 days; the sum is for 1",
     "calc": {"mgPerKg": 1, "maxMg": 40, "per": "day", "roundTo": 2.5}
    },
    "note": "For a moderate or severe attack. No need to stop in steps.",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "0.6 mg/kg IM or IV once, if the tablets are vomited",
     "calc": {"mgPerKg": 0.6, "maxMg": 12, "per": "single dose", "roundTo": 0.2, "perMl": 4}
    },
    "note": "",
    "link": "#/drug/dexamethasone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "BECLOMETHASONE DIPROPIONATE",
    "formulation": "Beclometasone dipropionate 50µg metered-dose Inhilar with meter reading (200 actuations)",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Preventer: 1 to 2 puffs (50 to 100 micrograms) twice a day through a spacer, every day",
     "calc": null
    },
    "note": "For attacks most months, or symptoms between them. Rinse the mouth after it. Look again in 8 to 12 weeks, and measure the height.",
    "link": "#/drug/beclometasone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"cough": 1.5, "chest-pain": 1.2, "breathlessness": 1.7}
 },
 "inhaled-object": {
  "page": "foreign-body-aspiration",
  "name": "Foreign body aspiration",
  "short": "Foreign body aspiration",
  "ask": [
   "A sudden choking fit while eating or playing, even weeks ago? Ask who saw it.",
   "Nuts, seeds, doma, beads?",
   "A cough or wheeze that began that moment, or a pneumonia that keeps coming back in one place?"
  ],
  "tests": [
   {
    "test": "cxr",
    "supports": "One lung too full or collapsed; most objects do not show",
    "against": "A normal X-ray does not exclude it"
   }
  ],
  "exam": ["resp-look", "resp-feel", "resp-tap", "chest"],
  "finds": [
   ["wheeze-one", 3],
   ["less-one", 3],
   ["hyper", 2],
   ["trachea-away", 2],
   ["one-side-less", 2],
   ["stridor", 2],
   ["crackles-one", 1]
  ],
  "look": [
   {"sys": "resp", "text": "Wheeze or quiet breathing on one side only"}
  ],
  "signs": ["choking", "choked", "choked on", "choking episode", "inhaled a", "foreign body"],
  "act": {
   "text": "Choked, then a cough or wheeze: refer for bronchoscopy today, even when the chest and the X-ray are normal. Choking now: 5 back blows, then 5 thrusts",
   "words": ["choking", "choked", "choked on", "choking episode", "foreign body", "inhaled a"]
  },
  "avoid": "A finger in the mouth without seeing the object; waiting for it to be coughed out",
  "sources": ["guide"],
  "noFirstLineVerdict": "Refer to the national hospital for a rigid bronchoscopy, with oxygen, sitting as the child likes.",
  "weights": {"cough": 1.1, "chest-pain": 0.4, "breathlessness": 1.0}
 },
 "pertussis": {
  "page": "pertussis",
  "ask": [
   "Bouts of coughing, a whoop, red or blue face, vomiting after?",
   "2 weeks or more? Well between the bouts?",
   "Pentavalent and DPT given? See the card.",
   "A small baby at home, or others with a long cough?"
  ],
  "tests": [
   {"test": "cbc", "supports": "Very many lymphocytes", "against": ""},
   {"test": "throat-swab", "supports": "PCR through the health officer", "against": ""}
  ],
  "finds": [
   ["whoop", 3]
  ],
  "signs": ["whooping cough", "whoop", "whooping"],
  "act": {
   "text": "Pertussis: tell the health officer today; admit every baby under 6 months and any child with cyanotic spells",
   "words": ["whooping cough", "whoop", "whooping", "pertussis"]
  },
  "avoid": "Cough syrup; sending home a young baby with cyanotic spells",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 200mg + Trimethoprim 40mg) /5mL syrup (60mL) bottle",
    "classes": ["sulfonamide"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg of trimethoprim orally twice daily for 14 days",
     "calc": {"mgPerKg": 4, "maxMg": 160, "per": "dose", "roundTo": 4, "unit": "mg of trimethoprim", "perMl": 8}
    },
    "note": "The syrup is stocked everywhere. A macrolide is better, but no macrolide syrup is on the national list.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "ERYTHROMYCIN STEARATE",
    "formulation": "Erythromycin stearate 250mg tablet",
    "classes": ["macrolide"],
    "role": "first-line",
    "dose": {
     "text": "10 mg/kg orally 4 times daily for 14 days",
     "calc": {"mgPerKg": 10, "maxMg": 500, "per": "dose", "roundTo": 62.5}
    },
    "note": "Tablets of 250 mg only.",
    "link": "#/drug/erythromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "AZITHROMYCIN",
    "formulation": "Azithromycin 500 mg injection IV",
    "classes": ["macrolide"],
    "role": "severe",
    "dose": {
     "text": "10 mg/kg IV over 1 hour, once daily for 5 days",
     "calc": {"mgPerKg": 10, "maxMg": 500, "per": "day", "roundTo": 5}
    },
    "note": "In hospital. The syrup is not on the national list: ask the pharmacy.",
    "link": "#/drug/azithromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"cough": 1.1, "diarrhoea-vomiting": 0.4, "breathlessness": 0.5}
 },
 "wet-cough": {
  "page": "chronic-wet-cough-child",
  "name": "Protracted bacterial bronchitis",
  "short": "Protracted bacterial bronchitis",
  "ask": [
   "Wet cough every day for more than 4 weeks?",
   "TB contact, falling weight, clubbed fingers, choking before it, or cough with feeds? Then look for that cause.",
   "Pneumonia more than once, or loose greasy stools as well?",
   "Smoke at home?"
  ],
  "tests": [
   {"test": "cxr", "supports": "Every child with a cough over 4 weeks", "against": ""},
   {"test": "xpert", "supports": "TB contact or falling weight", "against": ""},
   {"test": "cbc", "supports": "", "against": ""}
  ],
  "exam": ["general", "growth", "hands", "chest", "nose-sinuses"],
  "finds": [
   ["crackles-coarse", 3],
   ["clubbing", 3],
   ["no-gain", 2],
   ["crackles-one", 1]
  ],
  "look": [
   {
    "sys": "resp",
    "text": "Wet cough heard in the room; clubbed fingers and poor growth point to a deeper cause"
   }
  ],
  "avoid": "Cough syrups and antihistamines",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "40 mg/kg orally twice daily for 14 days",
     "calc": {"mgPerKg": 40, "maxMg": 1000, "per": "dose", "roundTo": 25, "perMl": 25}
    },
    "note": "Oral co-amoxiclav is the usual choice, but it is not on the national list. Still wet after it: 2 more weeks, then refer. Bigger children can take the 250 mg capsules.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"cough": 0.9}
 },
 "postnasal-drip": {
  "page": "allergic-rhinitis",
  "name": "Allergic rhinitis or adenoid hypertrophy",
  "short": "Allergic rhinitis or adenoid hypertrophy",
  "ask": [
   "Sneezing, itchy or clear rhinorrhoea on most days?",
   "Cough on lying down and on waking, throat clearing?",
   "Snores, sleeps with an open mouth, pauses in breathing? Adenoids.",
   "Dust, animals, smoke, a season?"
  ],
  "finds": [
   ["turbinates", 3],
   ["postnasal", 3],
   ["clear-nose", 2]
  ],
  "look": [
   {"sys": "ent", "text": "Pale swollen lining of the nose, open mouth, mucus at the back of the throat"}
  ],
  "avoid": "Decongestant drops for more than 3 days",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once daily: 5 mg from 2 to 5 years, 10 mg from 6 years",
     "calc": {
      "ageBands": [
       {"from": 24, "to": 72, "text": "half a tablet"},
       {"from": 72, "text": "1 tablet"}
      ]
     }
    },
    "note": "",
    "link": "#/drug/cetirizine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "FLUTICASONE FUROATE (nasal)",
    "formulation": "Fluticasone nasal spray 27.5 mcg/actuation (120 actuation)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 spray in each nostril once a day; 2 sprays from 12 years", "calc": null},
    "note": "Every day for weeks, not only when it runs.",
    "link": "#/drug/fluticasone_nasal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"cough": 1}
 },
 "acute-sinusitis": {
  "page": "sinusitis-child",
  "ask": [
   "A viral URTI for more than 10 days, not getting better?",
   "Better, then worse again?",
   "Fever of 39 °C with thick discharge for 3 days?",
   "Swollen eye, bad headache, drowsy? Refer today."
  ],
  "act": {
   "text": "Sinusitis with a swollen eye, or drowsy: first injection of antibiotic, and refer today",
   "words": [],
   "all": [
    [
     "sinusitis",
     "blocked nose",
     "thick discharge",
     "runny nose",
     "nasal discharge",
     "yellow discharge",
     "green discharge"
    ],
    ["swollen eye", "swelling around eye", "swelling around the eye", "swollen eyelid", "drowsy"]
   ]
  },
  "avoid": "Antibiotics for a viral URTI of less than 10 days",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "40 mg/kg orally twice daily for 10 days",
     "calc": {"mgPerKg": 40, "maxMg": 1000, "per": "dose", "roundTo": 25, "perMl": 25}
    },
    "note": "Look again after 3 days. The number of days is not fixed in the guide: 10 is the usual course. Bigger children can take the 250 mg capsules.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"cough": 0.9, "headache": 1}
 },
 "heart-failure": {
  "page": "hf-child",
  "name": "Heart failure",
  "short": "Heart failure",
  "ask": [
   "Tires, sweats or stops while feeding?",
   "Poor weight gain? Many chest infections?",
   "Central cyanosis? Known heart murmur?",
   "Older child: breathless on walking uphill, swollen feet, sore throat and joint pains before?"
  ],
  "tests": [
   {"test": "cxr", "supports": "Cardiomegaly, pulmonary oedema", "against": ""},
   {"test": "echo", "supports": "The heart defect or the valves", "against": ""},
   {"test": "ecg", "supports": "", "against": ""},
   {"test": "cbc", "supports": "Severe anaemia can do this too", "against": ""}
  ],
  "exam": ["general", "growth", "pulse", "cvs-feel", "heart", "jvp-legs", "chest", "abdomen"],
  "finds": [
   ["gallop", 3],
   ["liver-big", 3],
   ["crackles-bases", 2],
   ["fast-breathing", 2],
   ["raised", 2],
   ["murmur-new", 1],
   ["murmur-mr", 2],
   ["puffy", 1],
   ["weak-femorals", 2],
   ["blue-lips", 2],
   ["no-gain", 2]
  ],
  "look": [
   {"sys": "cvs", "text": "Tachycardia, murmur, hepatomegaly, sweating; feel the femoral pulses"}
  ],
  "act": {
   "text": "Breathless with hepatomegaly, or too breathless to feed: heart failure. Sit up, oxygen, and refer today",
   "words": [
    "sweating with feeds",
    "sweats with feeds",
    "sweats while feeding",
    "sweating while feeding",
    "sweating on feeding",
    "tires while feeding",
    "stops while feeding",
    "breathless on feeding",
    "breathless while feeding"
   ]
  },
  "avoid": "Fast or large infusions",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "HYDROCHLOROTHIAZIDE",
    "formulation": "Hydrochlorothiazide 25mg tablet",
    "classes": ["sulfonamide"],
    "role": "first-line",
    "dose": {
     "text": "1 to 2 mg/kg orally once or twice daily; the sum is for 1",
     "calc": {"mgPerKg": 1, "maxMg": 50, "per": "dose", "roundTo": 6.25}
    },
    "note": "Then refer to the specialist.",
    "link": "#/drug/hydrochlorothiazide",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Hydrochlorothiazide does not work well when CrCl is under 30 (this guide's card)."
     },
     {"belowCrcl": 10, "action": "hide", "text": "NEMF: avoid hydrochlorothiazide when CrCl is under 10."}
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "FUROSEMIDE",
    "formulation": "Furosemide 10mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "1 mg/kg IV slowly",
     "calc": {"mgPerKg": 1, "maxMg": 40, "per": "dose", "roundTo": 1, "perMl": 10}
    },
    "note": "Pulmonary oedema. After talking to the hospital.",
    "link": "#/drug/furosemide",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"cough": 0.8, "breathlessness": 1.0}
 },
 "viral-pharyngitis": {
  "page": "tonsillopharyngitis",
  "ask": [
   "Rhinorrhoea, cough, hoarse voice or red eyes with it? That points to a virus.",
   "Drinks and swallows saliva?",
   "Under 3 years? Strep is rare then.",
   "A child too small to say so stops eating, drools or cries on swallowing."
  ],
  "finds": [
   ["throat-red", 3],
   ["small-shotty", 1],
   ["clear-nose", 1],
   ["red-both", 1]
  ],
  "look": [
   {"sys": "ent", "text": "Red throat without pus; rhinorrhoea, hoarse voice"}
  ],
  "often": "the throat is only a little red",
  "avoid": "Antibiotics when there is a cough and rhinorrhoea",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"sore-throat": 3}
 },
 "scarlet-fever": {
  "page": "scarlet-fever",
  "name": "Scarlet fever",
  "short": "Scarlet fever",
  "ask": [
   "Sore throat and fever, then a rough red rash within 2 days?",
   "Red tongue like a strawberry, pale round the mouth?",
   "Skin peeling from the fingers a week later?",
   "Others at school or home?"
  ],
  "tests": [
   {"test": "throat-swab", "supports": "Group A streptococcus", "against": ""},
   {"test": "urine-re", "supports": "Blood 1 to 3 weeks later: the kidneys", "against": ""}
  ],
  "exam": ["mouth-ears", "face", "skin", "rash", "nodes"],
  "finds": [
   ["strawberry", 3],
   ["tonsil-pus", 2],
   ["front-tender", 2],
   ["sandpaper", 3],
   ["maculopap", 1]
  ],
  "look": [
   {"sys": "skin", "text": "Rough red rash like sandpaper, darker in the skin folds, pale round the mouth"}
  ],
  "signs": ["scarlet fever", "sandpaper rash", "rough rash", "strawberry tongue"],
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg orally once daily for 10 days",
     "calc": {"mgPerKg": 50, "maxMg": 1000, "per": "day", "roundTo": 50, "perMl": 25}
    },
    "note": "The STG gives 15 mg/kg 3 times a day. Bigger children can take the 250 mg capsules or a 1 g tablet.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "child": true,
    "formulary": "BENZATHINE BENZYLPENICILLIN",
    "formulation": "Benzathine benzylpenicillin 44g (2.4 million IU) powder for injection (5mL) vial",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "Deep IM once: 600,000 units under 30 kg, 1.2 million units from 30 kg",
     "calc": {
      "bands": [
       {"to": 30, "text": "600,000 units"},
       {"from": 30, "text": "1.2 million units"}
      ]
     }
    },
    "note": "When 10 days of tablets are unlikely, or after rheumatic fever. Keep the child for 30 minutes after it.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"sore-throat": 0.9, "rash-itch": 0.8}
 },
 "infectious-mononucleosis": {
  "page": "infectious-mononucleosis",
  "ask": [
   "Sore throat and fever for over a week, very tired?",
   "A rash after amoxicillin?",
   "Generalised lymphadenopathy, puffy eyes?",
   "Pain under the left ribs? The spleen."
  ],
  "avoid": "Amoxicillin; rough play and sport for 4 weeks",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"sore-throat": 0.5, "rash-itch": 0.3}
 },
 "oral-candidiasis": {
  "page": "oral-candidiasis",
  "name": "Oral candidiasis",
  "short": "Oral candidiasis",
  "ask": [
   "White patches that leave a raw surface when wiped? Milk wipes off clean.",
   "Antibiotics, a steroid inhaler, or a bottle and dummy?",
   "Over 1 year with no reason, or coming back? Offer an HIV test, and check the sugar and the weight.",
   "Pain on swallowing food too? It has gone down the oesophagus: refer."
  ],
  "tests": [
   {"test": "hiv-rapid", "supports": "Candidiasis over 1 year without a reason", "against": ""},
   {"test": "rbs", "supports": "Diabetes", "against": ""}
  ],
  "look": [
   {"sys": "ent", "text": "White patches inside the cheeks that do not wipe off cleanly"}
  ],
  "avoid": "Gentian violet and honey in the mouth",
  "sources": ["imnci2025", "stg2024", "guide"],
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
  "weights": {"sore-throat": 0.9}
 },
 "mouth-ulcers": {
  "page": "stomatitis",
  "name": "Stomatitis (herpetic or aphthous)",
  "short": "Stomatitis (herpetic or aphthous)",
  "ask": [
   "Fever, swollen bleeding gums and many small ulcers, 1 to 5 years? First herpes infection.",
   "One or two ulcers that come back, child well? Aphthous.",
   "Also on the palms and soles? Hand, foot and mouth disease.",
   "Drinking? Passing urine?",
   "Raw eyes and skin too, or a new medicine? Refer today."
  ],
  "tests": [
   {"test": "cbc", "supports": "Ulcers that keep coming back, pale, or ill", "against": ""}
  ],
  "exam": ["mouth-ears", "mouth-genitals", "hydration", "skin"],
  "finds": [
   ["mouth-ulcers", 3],
   ["gum-bleed", 2],
   ["mouth-dry", 1],
   ["raw", 2],
   ["front-tender", 1]
  ],
  "look": [
   {"sys": "ent", "text": "Swollen red gums with small ulcers; look at the palms, soles and eyes"}
  ],
  "act": {
   "text": "Raw mouth and eyes, or blisters and peeling after a medicine: stop the medicine and refer today",
   "words": [],
   "all": [
    [
     "mouth ulcer",
     "mouth ulcers",
     "mouth sores",
     "sores in mouth",
     "ulcers in mouth",
     "sore mouth",
     "bleeding gums",
     "swollen gums",
     "gum swelling",
     "raw mouth",
     "raw lips"
    ],
    ["skin peeling", "peeling skin", "red eyes", "blisters after medicine", "rash after medicine", "raw eyes"]
   ]
  },
  "avoid": "Lidocaine gel in small children; antibiotics",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "alternative",
    "dose": {
     "text": "Small sips often, cool; soft cold food",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "A straw helps.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"sore-throat": 1}
 },
 "peritonsillar-abscess": {
  "page": "peritonsillar-abscess",
  "ask": [
   "Much worse on one side, after some days of sore throat?",
   "Can he open the mouth wide? Swallow saliva?",
   "Voice as with a hot potato in the mouth?"
  ],
  "avoid": "Lying the child flat; a needle outside a hospital with ENT",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "First dose, then refer. Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "7.5 mg/kg IV over 20 minutes, 8-hourly",
     "calc": {"mgPerKg": 7.5, "maxMg": 500, "per": "dose", "roundTo": 5, "perMl": 5}
    },
    "note": "With ceftriaxone or benzylpenicillin.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "BENZYLPENICILLIN (Penicillin G)",
    "formulation": "Benzylpenicillin 3g (5 million IU) powder for injection vial",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "50,000 units/kg (30 mg/kg) IV 6-hourly",
     "calc": {"mgPerKg": 30, "maxMg": 2400, "per": "dose", "roundTo": 15}
    },
    "note": "",
    "link": "#/drug/benzylpenicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, a full first dose, then half that dose every 4 to 5 hours."
     },
     {
      "belowCrcl": 10,
      "action": "warn",
      "text": "NEMF: CrCl under 10, a full first dose, then half that dose every 8 to 10 hours."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"sore-throat": 0.6}
 },
 "deep-neck-abscess": {
  "page": "deep-neck-infection",
  "name": "Retropharyngeal or other deep neck abscess",
  "short": "Retropharyngeal or deep neck abscess",
  "ask": [
   "Under 5 years, fever, will not turn or lift the head?",
   "Drooling, not eating, noisy breathing?",
   "A bone, stick or toothbrush in the throat before? Bad teeth?",
   "A swelling under the jaw that lifts the tongue?"
  ],
  "tests": [
   {"test": "cbc", "supports": "High WBC", "against": ""},
   {"test": "blood-culture", "supports": "", "against": ""}
  ],
  "exam": ["general", "mouth-ears", "neck", "nodes", "resp-look"],
  "finds": [
   ["drools", 3],
   ["big-hot", 2],
   ["stridor", 3],
   ["neck-lump", 3],
   ["trismus", 2],
   ["tooth-abscess", 2]
  ],
  "look": [
   {"sys": "nodes", "text": "Neck held stiff or to one side, swelling under the jaw or beside the neck"}
  ],
  "act": {
   "text": "Fever with a neck the child will not turn, or drooling: abscess behind the throat. Sit up, oxygen, first injections, and refer with an escort",
   "words": [],
   "all": [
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
     "sore throat",
     "throat pain"
    ],
    [
     "neck swelling",
     "swelling in neck",
     "swollen neck",
     "cannot turn neck",
     "head to one side",
     "tilted head",
     "not moving neck",
     "swelling under jaw",
     "swelling under the jaw",
     "swelling under the tongue"
    ]
   ]
  },
  "avoid": "Sedatives, lying flat, and a spatula in a child who drools",
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "First dose, then refer. Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "7.5 mg/kg IV over 20 minutes, 8-hourly",
     "calc": {"mgPerKg": 7.5, "maxMg": 500, "per": "dose", "roundTo": 5, "perMl": 5}
    },
    "note": "With ceftriaxone.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "0.6 mg/kg IV or IM once, when the airway is tight",
     "calc": {"mgPerKg": 0.6, "maxMg": 12, "per": "single dose", "roundTo": 0.2, "perMl": 4}
    },
    "note": "",
    "link": "#/drug/dexamethasone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"sore-throat": 0.7, "breathlessness": 0.3}
 },
 "epiglottitis": {
  "page": "epiglottitis",
  "ask": [
   "High fever and drooling that began within hours?",
   "Sits forward, will not lie down, hardly speaks or coughs?",
   "Pentavalent vaccine given?"
  ],
  "act": {
   "text": "Drooling, sitting forward, or a harsh stridor with a high fever: do not look in the throat or lay the child down. Oxygen on the lap, call the most experienced airway person, refer now",
   "words": ["sits forward", "sitting forward", "tripod", "cannot lie down", "epiglottitis"],
   "all": [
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
     "sore throat",
     "throat pain"
    ],
    [
     "drooling",
     "drools",
     "cannot swallow",
     "can t swallow",
     "unable to swallow",
     "not able to swallow",
     "cannot swallow saliva",
     "saliva dripping",
     "stridor",
     "noisy breathing",
     "noise on breathing in",
     "noisy breathing in",
     "harsh breathing"
    ]
   ]
  },
  "avoid": "A spatula, an X-ray trip, a cannula or lying flat before the airway is safe",
  "sources": ["guide", "imnci2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Once the airway is safe: do not upset the child for a cannula. Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "weights": {"sore-throat": 0.6, "breathlessness": 0.4}
 },
 "diphtheria": {
  "page": "diphtheria",
  "ask": [
   "Grey skin on the tonsils that bleeds when lifted?",
   "Swollen neck, hoarse, noisy breathing?",
   "Vaccines missed? Contact, or travel to India?"
  ],
  "act": {
   "text": "A grey membrane in the throat: possible diphtheria. Keep the child apart, wear a mask, call the health officer now for antitoxin, start the antibiotic, refer",
   "words": ["membrane", "diphtheria", "bull neck", "grey patch", "gray patch"]
  },
  "avoid": "Waiting for the swab; pulling at the membrane",
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "ERYTHROMYCIN STEARATE",
    "formulation": "Erythromycin stearate 250mg tablet",
    "classes": ["macrolide"],
    "role": "first-line",
    "dose": {
     "text": "10 mg/kg orally 4 times daily for 14 days",
     "calc": {"mgPerKg": 10, "maxMg": 500, "per": "dose", "roundTo": 62.5}
    },
    "note": "Tablets of 250 mg only; for a child who can swallow.",
    "link": "#/drug/erythromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "BENZYLPENICILLIN (Penicillin G)",
    "formulation": "Benzylpenicillin 3g (5 million IU) powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50,000 units/kg (30 mg/kg) IV 6-hourly",
     "calc": {"mgPerKg": 30, "maxMg": 2400, "per": "dose", "roundTo": 15}
    },
    "note": "When the child cannot swallow; 14 days in all.",
    "link": "#/drug/benzylpenicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, a full first dose, then half that dose every 4 to 5 hours."
     },
     {
      "belowCrcl": 10,
      "action": "warn",
      "text": "NEMF: CrCl under 10, a full first dose, then half that dose every 8 to 10 hours."
     }
    ],
    "sources": ["guide"]
   }
  ],
  "weights": {"sore-throat": 0.4, "breathlessness": 0.3}
 },
 "tension-type-headache": {
  "page": "headache-child",
  "ask": [
   "A tight band, both sides, and the child goes on playing?",
   "School, exams, sleep, screens, missed meals, water?",
   "Trouble at home, bullying, or worry?",
   "How many school days missed?"
  ],
  "exam": ["general", "arms-bp", "head-scalp", "cns", "fundi"],
  "look": [
   {"sys": "cns", "text": "Everything normal: gait, eyes, fundi, BP"}
  ],
  "often": "the examination is normal",
  "avoid": "Analgesics on more than 2 days a week; a scan when all is normal",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"headache": 2.4}
 },
 "migraine": {
  "page": "headache-child",
  "name": "Migraine",
  "short": "Migraine",
  "ask": [
   "Attacks of 2 hours or more, pale, vomiting, wants a dark room, better after sleep?",
   "In children it is often in front and on both sides.",
   "A parent with migraine? None in the family: the STG asks for a scan.",
   "Abdominal pain or travel sickness as well?"
  ],
  "exam": ["general", "arms-bp", "cns", "eyes", "fundi"],
  "look": [
   {"sys": "cns", "text": "Normal between attacks; look at the fundi and the gait"}
  ],
  "often": "the examination is normal between attacks",
  "avoid": "Aspirin; analgesics on more than 2 days a week",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {
     "text": "10 mg/kg orally at the very start of the attack, after food; up to 3 times a day",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "ONDANSETRON",
    "formulation": "Ondansetron 2mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.15 mg/kg orally once, for vomiting",
     "calc": {"mgPerKg": 0.15, "maxMg": 4, "per": "dose", "roundTo": 0.5}
    },
    "note": "Then a dark quiet room, and sleep.",
    "link": "#/drug/ondansetron",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 6},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PROPRANOLOL",
    "formulation": "Propranolol 40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Preventer: 10 to 20 mg orally 3 times daily (a quarter to half a tablet)", "calc": null},
    "note": "For attacks that are frequent or keep the child from school. Not in asthma. Look again at 6 weeks.",
    "link": "#/drug/propranolol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "weights": {"headache": 2.2, "diarrhoea-vomiting": 0.4, "dizziness": 1.4}
 },
 "eyesight": {
  "page": "refractive-error",
  "name": "Refractive error",
  "short": "Refractive error",
  "ask": [
   "Comes with reading or screens, late in the day?",
   "Sits near the board or the television, screws up the eyes?",
   "Last eye check? Glasses lost or broken?"
  ],
  "tests": [],
  "exam": ["eyes", "fundi", "cns"],
  "finds": [
   ["acuity", 2]
  ],
  "look": [
   {"sys": "eyes", "text": "Test each eye alone with a chart at 6 m"}
  ],
  "signs": ["cannot see the board", "cannot see board", "spectacles", "glasses"],
  "sources": ["guide"],
  "noFirstLineVerdict": "Test the vision of each eye, then send to the eye clinic for glasses.",
  "weights": {"headache": 1.2}
 },
 "space-occupying-lesion": {
  "page": "brain-tumours-child",
  "name": "Raised intracranial pressure or brain tumour",
  "short": "Raised ICP or brain tumour",
  "ask": [
   "Worse on waking, with vomiting, getting worse over weeks?",
   "Unsteady, falls, new squint, head held to one side?",
   "School work or behaviour changed? Not growing, or drinks a lot?",
   "Under 5 years: headache itself is a warning."
  ],
  "tests": [
   {
    "test": "ct-head",
    "supports": "Mass, or large ventricles; MRI is better for the back of the head",
    "against": ""
   }
  ],
  "exam": ["general", "growth", "cns", "cranial", "gait", "fundi", "fontanelle"],
  "finds": [
   ["papilloedema", 3],
   ["sixth", 3],
   ["unsteady", 3],
   ["past-point", 3],
   ["hemiparesis", 3],
   ["neck-tilt", 2],
   ["heel-toe", 2],
   ["head-large", 2],
   ["fields", 2],
   ["gcs-low", 2],
   ["no-gain", 1]
  ],
  "look": [
   {"sys": "cns", "text": "Walk heel to toe, finger to nose, eye movements, fundi, head size"}
  ],
  "act": {
   "text": "Headache with vomiting on waking, a new squint, unsteady walking or drowsiness: raised intracranial pressure. Refer today for a scan; no lumbar puncture first",
   "words": [
    "squint",
    "new squint",
    "double vision",
    "crossed eyes",
    "eyes crossed",
    "head tilt",
    "tilts head",
    "blurred vision",
    "vision loss",
    "weakness of one side",
    "one sided weakness"
   ],
   "all": [
    ["headache", "head ache", "head pain"],
    [
     "worse in the morning",
     "worse in morning",
     "morning headache",
     "early morning",
     "on waking",
     "wakes from sleep",
     "wakes him from sleep",
     "wakes her from sleep",
     "wakes at night",
     "woken from sleep",
     "vomiting in the morning",
     "morning vomiting",
     "projectile",
     "drowsy"
    ]
   ],
   "more": [
    {
     "text": "Headache with vomiting on waking, a new squint, unsteady walking or drowsiness: raised intracranial pressure. Refer today for a scan; no lumbar puncture first",
     "words": ["unsteady", "unsteady gait", "staggering", "cannot walk straight"],
     "unless": ["sudden", "suddenly", "since today", "since yesterday", "since morning", "chickenpox"]
    }
   ]
  },
  "avoid": "A lumbar puncture before the scan; sedatives",
  "sources": ["guide", "stg2024"],
  "treatment": [],
  "noFirstLineVerdict": "Refer today for a scan. If drowsy: head up 30°, oxygen, and lower the pressure on the hospital's advice.",
  "weights": {"headache": 1, "diarrhoea-vomiting": 0.5, "dizziness": 0.7}
 },
 "hydrocephalus": {
  "page": "hydrocephalus-child",
  "name": "Hydrocephalus or shunt malfunction",
  "short": "Hydrocephalus or shunt malfunction",
  "ask": [
   "Has a shunt? Last operation?",
   "Headache, vomiting, sleepy, or fever since then?",
   "Head growing too fast? Compare with the card.",
   "Meningitis, or born early, before?"
  ],
  "tests": [
   {"test": "ct-head", "supports": "Large ventricles; compare with an old scan", "against": ""}
  ],
  "exam": ["general", "growth", "fontanelle", "cranial", "cns", "fundi"],
  "finds": [
   ["head-large", 3],
   ["font-tense", 3],
   ["papilloedema", 2],
   ["sixth", 2],
   ["gcs-low", 2]
  ],
  "look": [
   {"sys": "cns", "text": "Head size on the chart, fontanelle, eyes that look down, shunt under the skin"}
  ],
  "act": {
   "text": "A child with a shunt and headache, vomiting, fever or drowsiness: blocked or infected shunt until shown otherwise. Refer now",
   "words": ["shunt", "vp shunt"]
  },
  "avoid": "A needle into the shunt or the back outside the hospital",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "SODIUM CHLORIDE (HYPERTONIC SOLUTION)",
    "formulation": "Sodium chloride 3% (hypertonic) solution for injection (100mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Raised intracranial pressure: 3 to 5 mL/kg IV over 10 to 20 minutes; the sum is for 3",
     "calc": {"mgPerKg": 3, "maxMg": 250, "per": "dose", "roundTo": 5, "unit": "mL"}
    },
    "note": "Head up 30°, head straight. While the referral is arranged.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "MANNITOL",
    "formulation": "Mannitol 20% solution (350mL) bottle",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Raised intracranial pressure: 0.5 g/kg IV over 30 minutes",
     "calc": {"mgPerKg": 0.5, "maxMg": 50, "per": "dose", "roundTo": 1, "unit": "g", "perMl": 0.2}
    },
    "note": "Where 3% saline is not at hand. Not in shock or with no urine. 20% holds 0.2 g in each mL.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Refer now to the neurosurgeon at the national hospital.",
  "weights": {"headache": 0.5}
 },
 "head-injury": {
  "page": "headinjury-child",
  "name": "Head injury",
  "short": "Head injury",
  "ask": [
   "When, how high, on to what? Passed out, and for how long?",
   "Vomited how many times? A seizure? Sleepy, or not himself?",
   "Does the story fit the injury and the age?",
   "Clear fluid or blood from the nose or ear?"
  ],
  "tests": [
   {
    "test": "ct-head",
    "supports": "GCS below 15, signs of a skull fracture, or getting worse",
    "against": "Not needed when alert, no vomiting, no blackout and a small fall"
   }
  ],
  "exam": ["general", "head-scalp", "cns", "cranial", "ears", "fontanelle"],
  "finds": [
   ["gcs-low", 3],
   ["battle", 3],
   ["raccoon", 3],
   ["dent", 3],
   ["wound-head", 2],
   ["pupil-one", 3],
   ["hemiparesis", 2],
   ["font-bulge", 2],
   ["injuries-odd", 3]
  ],
  "look": [
   {
    "sys": "cns",
    "text": "GCS, pupils, scalp, behind the ears; a soft swelling at the side of the head in a baby"
   }
  ],
  "act": {
   "text": "After a blow to the head: drowsy, vomiting again and again, a seizure, or blood or clear fluid from the ear or nose. Airway, oxygen, neck still, and refer now for a scan",
   "words": [],
   "all": [
    [
     "fall",
     "fell",
     "fallen",
     "head injury",
     "hit head",
     "hit his head",
     "hit her head",
     "injury",
     "accident",
     "knocked",
     "struck",
     "rta"
    ],
    [
     "drowsy",
     "confused",
     "confusion",
     "sleepy",
     "lethargic",
     "unconscious",
     "altered sensorium",
     "not responding",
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
     "vomiting",
     "vomited",
     "passed out",
     "loss of consciousness",
     "blackout",
     "bleeding from ear",
     "bleeding from nose",
     "clear fluid"
    ]
   ]
  },
  "avoid": "Sending home without someone to watch; ibuprofen on the first day",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"headache": 0.8, "diarrhoea-vomiting": 0.5, "dizziness": 0.6}
 },
 "glomerulonephritis": {
  "page": "agn-child",
  "name": "Acute glomerulonephritis or hypertension",
  "short": "Glomerulonephritis or hypertension",
  "ask": [
   "Facial puffiness in the morning, dark urine or oliguria?",
   "Sore throat or skin sores 1 to 3 weeks before? Scabies?",
   "Seizures, blurred vision or drowsiness: hypertensive encephalopathy."
  ],
  "finds": [
   ["puffy", 3],
   ["oedema", 2],
   ["urine-dark", 3],
   ["raised", 2],
   ["crackles-bases", 1],
   ["papilloedema", 1]
  ],
  "exam": ["general", "arms-bp", "face", "jvp-legs", "chest", "fundi", "skin"],
  "look": [
   {
    "sys": "cvs",
    "text": "BP with a child's cuff in every child with a headache; facial puffiness, sores on the skin"
   }
  ],
  "tests": [
   {"test": "urine-re", "supports": "Blood, protein, casts", "against": "Normal urine makes it unlikely"},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": ""}
  ],
  "act": {
   "text": "Hypertension with headache, blurred vision, seizures or drowsiness: the brain is at risk. Lower the BP slowly IV, stop seizures, refer now",
   "words": [],
   "all": [
    [
     "swelling of face",
     "facial swelling",
     "puffy face",
     "face swelling",
     "swollen face",
     "puffy eyes",
     "dark urine",
     "cola urine",
     "cola coloured urine",
     "red urine",
     "little urine",
     "less urine",
     "hypertension",
     "high bp"
    ],
    [
     "drowsy",
     "confused",
     "confusion",
     "sleepy",
     "lethargic",
     "unconscious",
     "altered sensorium",
     "not responding",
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
     "blurred vision",
     "vision loss",
     "vomiting"
    ]
   ]
  },
  "avoid": "Ibuprofen, and extra salt or fluids",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "FUROSEMIDE",
    "formulation": "Furosemide 40mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "1 to 2 mg/kg orally once or twice daily; the sum is for 1",
     "calc": {"mgPerKg": 1, "maxMg": 40, "per": "dose", "roundTo": 5}
    },
    "note": "For swelling and hypertension, with less salt and water.",
    "link": "#/drug/furosemide",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "HYDRALAZINE",
    "formulation": "Hydralazine 20mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Severe hypertension with headache, seizures or drowsiness: 0.15 mg/kg IV slowly; again after 4 to 6 hours if needed",
     "calc": {"mgPerKg": 0.15, "maxMg": 10, "per": "dose", "roundTo": 0.5}
    },
    "note": "Bring the BP down by no more than a quarter in the first 8 hours.",
    "link": "#/drug/hydralazine_iv",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "50 mg/kg orally once daily for 10 days",
     "calc": {"mgPerKg": 50, "maxMg": 1000, "per": "day", "roundTo": 50, "perMl": 25}
    },
    "note": "The STG gives 15 mg/kg 3 times a day. Bigger children can take the 250 mg capsules or a 1 g tablet.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   }
  ],
  "weights": {"headache": 0.7, "urine-symptoms": 1.0}
 },
 "medication-overuse-headache": {
  "page": "medication-overuse-headache",
  "ask": ["Paracetamol or ibuprofen on how many days a month? 10 to 15 or more?", "Who gives it?"],
  "exam": ["general", "arms-bp", "cns", "fundi"],
  "often": "the examination is normal",
  "sources": ["guide"],
  "noFirstLineVerdict": "Stop the daily analgesic; explain that it gets worse for some days first. See again in 2 weeks.",
  "weights": {"headache": 0.4}
 },
 "carbon-monoxide": {
  "page": "carbon-monoxide",
  "ask": [
   "Bukhari, charcoal or a gas heater in a closed room?",
   "Others ill in the same room, or pets?",
   "Better outside?"
  ],
  "act": {
   "text": "Fresh air and 100% oxygen now; check the others at home",
   "words": ["carbon monoxide", "charcoal", "brazier", "generator", "others at home", "whole family", "others also"],
   "all": [
    ["bukhari", "heater", "stove"],
    [
     "headache",
     "head ache",
     "ha",
     "ceph",
     "pain head",
     "migraine",
     "head",
     "closed room",
     "dizzy",
     "drowsy",
     "confused",
     "vomiting"
    ]
   ]
  },
  "first": [],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Out of the room, high-flow oxygen by mask, and talk to the hospital. A normal SpO₂ does not exclude it.",
  "weights": {"headache": 0.5, "breathlessness": 0.3, "dizziness": 0.4}
 },
 "acute-mountain-sickness": {
  "page": "altitude-adult",
  "ask": [
   "Went above 2,500 m in the last days?",
   "A small child only fusses, stops eating, vomits and sleeps badly.",
   "Unsteady, drowsy or breathless at rest? Go down now."
  ],
  "act": {
   "text": "No further ascent; descend now if unsteady, confused or breathless at rest",
   "words": ["altitude", "trek", "trekking", "laya", "lunana", "high camp"],
   "settled": ["lives at", "lives in", "living at", "living in", "resident of", "highlander", "yak herder"]
  },
  "avoid": "Going higher with symptoms",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"headache": 0.3, "dizziness": 0.5}
 },
 "subarachnoid-haemorrhage": {
  "page": "sah-adult",
  "ask": [
   "Sudden and the worst ever?",
   "Passed out, a seizure or vomiting at the start?",
   "Haemophilia, or thrombocytopenia?"
  ],
  "act": {
   "text": "Sudden severe headache: refer now for a CT head, within 6 hours if possible",
   "words": [
    "thunderclap",
    "worst headache",
    "worst ever",
    "worst of my life",
    "worst of life",
    "sudden severe",
    "severe sudden",
    "sudden and severe",
    "severe and sudden",
    "suddenly severe",
    "sudden onset severe",
    "sudden headache",
    "sudden onset headache",
    "sudden onset of headache",
    "headache of sudden onset",
    "headache sudden"
   ]
  },
  "avoid": "Ibuprofen and aspirin",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer now for a scan, with someone who can manage the airway.",
  "weights": {"headache": 0.3}
 },
 "neurocysticercosis": {
  "page": "neurocysticercosis",
  "name": "Neurocysticercosis",
  "short": "Neurocysticercosis",
  "ask": [
   "Seizures, one-sided or in one limb, in a child who is well between?",
   "Pork raised or eaten at home? Someone passing tapeworm pieces?"
  ],
  "tests": [
   {"test": "ct-head", "supports": "Small ring or calcified spots", "against": ""}
  ],
  "exam": ["general", "cns", "fundi", "skin"],
  "finds": [
   ["papilloedema", 1]
  ],
  "look": [
   {"sys": "cns", "text": "Usually normal between seizures"}
  ],
  "often": "the examination is normal between seizures",
  "avoid": "Albendazole before a scan and an eye check: it can bring on seizures",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer for a scan and treatment with steroid cover.",
  "weights": {"headache": 0.3, "dizziness": 0.3}
 },
 "toothache": {
  "page": "toothache",
  "name": "Dental caries or abscess",
  "short": "Dental caries or abscess",
  "ask": ["Pain on chewing, or with cold and sweet food?", "Swollen cheek or gum? Fever?"],
  "tests": [],
  "exam": ["mouth-ears", "face", "nodes"],
  "finds": [
   ["tooth-abscess", 3],
   ["jaw-sore", 1]
  ],
  "look": [
   {"sys": "ent", "text": "Tap the teeth, look at the gum"}
  ],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"headache": 0.5}
 },
 "cholera": {
  "page": "cholera",
  "name": "Cholera, or another severe acute watery diarrhoea",
  "short": "Cholera",
  "ask": [
   "Large watery stools like rice water, over and over?",
   "2 years or more, and very dry within hours?",
   "Others ill, an outbreak, or travel to India?"
  ],
  "act": {
   "text": "Stools like rice water, or many cases at once: possible cholera. IV fluids and ORS now, stool culture, tell the health officer today",
   "words": ["rice water", "rice watery", "rice water stool", "rice water stools", "cholera", "outbreak"]
  },
  "avoid": "Waiting for the culture before giving fluids; loperamide",
  "sources": ["guide", "imnci2025"],
  "treatment": [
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
   },
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {
     "text": "Some dehydration: 75 mL/kg over 4 hours in the clinic, then look again (plan B)",
     "calc": {"mgPerKg": 75, "maxMg": 2200, "per": "4 hours", "roundTo": 50, "unit": "mL"}
    },
    "note": "In small sips; more if the child wants more. Go on breastfeeding.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {
     "text": "4 mg/kg orally once",
     "calc": {"mgPerKg": 4, "maxMg": 300, "per": "single dose", "roundTo": 10}
    },
    "note": "One dose, once vomiting has stopped. ORS or the infusion is the real treatment. For a small dose open the capsule into 10 mL of water (10 mg in each mL), and give it at once with food.",
    "link": "#/drug/doxycycline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "ZINC SULPHATE",
    "formulation": "Zinc sulphate 20mg tablet SUMMARY Vital Essential Necessary",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once a day for 14 days: half a tablet (10 mg) from 2 to 6 months, 1 tablet (20 mg) from 6 months to 5 years",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 6, "text": "half a tablet a day"},
       {"from": 6, "to": 60, "text": "1 tablet a day"}
      ]
     }
    },
    "note": "Melt the tablet in a little breast milk or ORS.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024"]
   }
  ],
  "weights": {"diarrhoea-vomiting": 0.6}
 },
 "giardiasis": {
  "page": "giardiasis",
  "ask": [
   "Pale, foul, greasy stools for over a week, wind and bloating?",
   "Stream or tank water, a crèche, others the same?",
   "Losing weight?"
  ],
  "tests": [
   {
    "test": "stool-re",
    "supports": "Cysts; send 3 samples on different days",
    "against": "One clear sample does not exclude it"
   }
  ],
  "sources": ["stg2024", "imnci-hosp2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "5 mg/kg orally 3 times daily for 5 days",
     "calc": {"mgPerKg": 5, "maxMg": 400, "per": "dose", "roundTo": 25}
    },
    "note": "After food. The tablet is bitter: crush it into something sweet.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["imnci-hosp2024"]
   },
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "alternative",
    "dose": {
     "text": "After each loose stool, on top of usual drinks: 50 to 100 mL under 2 years, 100 to 200 mL from 2 years (plan A)",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "One sachet in 1 L of boiled, cooled water. Small sips; if the child vomits, wait 10 minutes and go on more slowly. Keep breastfeeding and feeding.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"diarrhoea-vomiting": 0.8}
 },
 "toddler-diarrhoea": {
  "page": "toddler-diarrhoea",
  "name": "Toddler's diarrhoea",
  "short": "Toddler's diarrhoea",
  "ask": [
   "1 to 5 years, well, growing, 3 or more loose stools a day with bits of food?",
   "Juice, sweet drinks, much water?",
   "None at night, no blood, no fever?"
  ],
  "tests": [
   {"test": "stool-re", "supports": "To exclude giardia", "against": ""}
  ],
  "exam": ["general", "growth", "abdomen"],
  "finds": [
   ["gaining", 3],
   ["well-moves", 1],
   ["no-point", 1]
  ],
  "look": [
   {"sys": "general", "text": "A happy child on the growth line; soft abdomen"}
  ],
  "often": "the examination and the growth are normal",
  "avoid": "Loperamide, antibiotics and a low-fat diet",
  "sources": ["guide"],
  "noFirstLineVerdict": "No medicine: less juice and sweet drinks, more fat and fibre, whole milk. It goes by school age.",
  "weights": {"diarrhoea-vomiting": 0.8}
 },
 "lactose-intolerance": {
  "page": "lactose-intolerance",
  "ask": [
   "Began after a bowel infection, and goes on for over a week?",
   "Frothy, sour stools, wind, sore red bottom, after milk?",
   "Breastfed? Go on: the breast is not the problem."
  ],
  "avoid": "Stopping the breast; a long diet without milk",
  "sources": ["guide", "imnci2025"],
  "treatment": [],
  "noFirstLineVerdict": "Under 6 months: go on with the breast. Older: less milk, or curd instead, for 2 to 4 weeks, then try again. Weigh each week.",
  "weights": {"diarrhoea-vomiting": 0.6}
 },
 "malabsorption": {
  "page": "coeliac-malabsorption",
  "name": "Coeliac disease or malabsorption",
  "short": "Coeliac disease or malabsorption",
  "ask": [
   "Bulky pale stools, abdominal distension, thin arms and buttocks?",
   "Began months after wheat was first eaten?",
   "Chest infections too? Think of cystic fibrosis."
  ],
  "exam": ["general", "growth", "abdomen", "mouth-ears", "skin"],
  "finds": [
   ["wasting", 2],
   ["no-gain", 3],
   ["falling", 3],
   ["distended", 2],
   ["pallor", 2],
   ["smooth-tongue", 1]
  ],
  "look": [
   {"sys": "general", "text": "Weight and height on the chart, wasted buttocks, abdominal distension"}
  ],
  "avoid": "Stopping wheat before the test",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer for coeliac blood tests while still eating wheat.",
  "weights": {"diarrhoea-vomiting": 0.4}
 },
 "inflammatory-bowel-disease": {
  "page": "ibd-child",
  "ask": [
   "Loose stools with blood for over 4 weeks, also at night?",
   "Not growing, late puberty, tired, pale?",
   "Mouth ulcers, arthralgia, red eyes, sores at the anus?"
  ],
  "exam": ["general", "growth", "abdomen", "rectal", "mouth-ears", "skin", "eyes"],
  "finds": [
   ["anal-sores", 3],
   ["rif-mass", 2],
   ["falling", 3],
   ["pallor", 2],
   ["mouth-ulcers", 2],
   ["nodules-shin", 2],
   ["uveitis", 1]
  ],
  "look": [
   {"sys": "abdomen", "text": "Look at the anus; plot weight and height"}
  ],
  "avoid": "Steroids before infection is excluded",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer for endoscopy, after stool tests for infection.",
  "weights": {"diarrhoea-vomiting": 0.4}
 },
 "hus": {
  "page": "ttp-hus",
  "name": "Haemolytic uraemic syndrome (HUS)",
  "short": "Haemolytic uraemic syndrome (HUS)",
  "ask": [
   "Bloody stools about a week ago?",
   "Now pale, oliguric, puffy, drowsy, or a seizure?",
   "Bruises or small red spots?"
  ],
  "tests": [
   {"test": "cbc", "supports": "Low haemoglobin and platelets", "against": "Normal platelets make it unlikely"},
   {"test": "blood-film", "supports": "Broken red cells", "against": ""},
   {"test": "rft", "supports": "High creatinine and potassium", "against": ""},
   {"test": "urine-re", "supports": "Blood and protein", "against": ""}
  ],
  "exam": ["general", "hydration", "skin", "abdomen", "arms-bp"],
  "finds": [
   ["pallor", 3],
   ["little-urine", 3],
   ["petechiae", 2],
   ["puffy", 2],
   ["bruises", 2],
   ["drowsy", 1]
  ],
  "look": [
   {"sys": "general", "text": "Pale, puffy, oliguria, small red spots; measure the BP"}
  ],
  "act": {
   "text": "Pale with oliguria after bloody stools: HUS, the kidneys are failing. Blood count and creatinine now, careful fluids, refer today",
   "words": [],
   "all": [
    [
     "blood in stool",
     "blood in stools",
     "blood in the stool",
     "bloody stool",
     "bloody stools",
     "blood and mucus",
     "mucus in stool",
     "bloody diarrhoea",
     "bloody diarrhea",
     "dysentery"
    ],
    [
     "pale",
     "pallor",
     "little urine",
     "less urine",
     "no urine",
     "not passing urine",
     "puffy face",
     "facial swelling",
     "bruises"
    ]
   ]
  },
  "avoid": "Antibiotics, loperamide and ibuprofen",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer today: it may need dialysis and blood.",
  "weights": {"diarrhoea-vomiting": 0.5, "urine-symptoms": 0.3}
 },
 "medicine-gut-upset": {
  "page": "adverse-drug-reactions",
  "name": "Drug-induced vomiting or diarrhoea (often an antibiotic)",
  "short": "Drug-induced vomiting or diarrhoea",
  "ask": ["Antibiotic, iron, zinc or a syrup in the last weeks?", "Began after it, and the child is well?"],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Go on if the medicine is needed and the child drinks; stop it if not needed. Most are easier on the stomach after food.",
  "weights": {"diarrhoea-vomiting": 0.8}
 },
 "hiv-diarrhoea": {
  "page": "hiv-child",
  "ask": ["Diarrhoea for 14 days or more, candidiasis, poor growth?", "Mother tested in pregnancy? Result?"],
  "sources": ["imnci2025", "guide"],
  "treatment": [],
  "noFirstLineVerdict": "Offer the HIV test to mother and child; with a positive test refer to the ART centre.",
  "weights": {"diarrhoea-vomiting": 0.3}
 },
 "cyclical-vomiting": {
  "page": "cyclical-vomiting",
  "name": "Cyclical vomiting syndrome",
  "short": "Cyclical vomiting syndrome",
  "ask": [
   "The same attack again and again: hours of vomiting, then well for weeks?",
   "Pale, sleepy, starts at the same hour?",
   "Migraine in the family? Set off by excitement, fasting or infection?"
  ],
  "tests": [
   {"test": "rbs", "supports": "Hypoglycaemia, or diabetes", "against": ""},
   {"test": "urine-re", "supports": "Ketones; infection", "against": ""},
   {"test": "rft", "supports": "", "against": ""}
  ],
  "exam": ["general", "hydration", "abdomen", "cns", "fundi"],
  "finds": [
   ["sunken", 1]
  ],
  "look": [
   {"sys": "cns", "text": "Normal between attacks; look at the fundi"}
  ],
  "often": "the examination is normal between attacks",
  "avoid": "This name for a first attack",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ONDANSETRON",
    "formulation": "Ondansetron 2mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.15 mg/kg orally or IV at the start of the attack",
     "calc": {"mgPerKg": 0.15, "maxMg": 4, "per": "dose", "roundTo": 0.5}
    },
    "note": "Then a dark quiet room, sleep, and sips of ORS. Bilious vomiting or abdominal distension is never this.",
    "link": "#/drug/ondansetron",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 6},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "alternative",
    "dose": {
     "text": "After each loose stool, on top of usual drinks: 50 to 100 mL under 2 years, 100 to 200 mL from 2 years (plan A)",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "One sachet in 1 L of boiled, cooled water. Small sips; if the child vomits, wait 10 minutes and go on more slowly. Keep breastfeeding and feeding.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"diarrhoea-vomiting": 0.5}
 },
 "motion-sickness": {
  "page": "motion-sickness",
  "ask": ["Only in the car or bus, and well after it?", "Which age? Most are 2 to 12 years."],
  "tests": [],
  "often": "the examination is normal",
  "avoid": "The medicine under 2 years",
  "sources": ["guide", "neml2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "PROMETHAZINE",
    "formulation": "Promethazine hydrochloride 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "At bedtime the night before the journey, and once more in the morning if needed",
     "calc": {
      "ageBands": [
       {"from": 24, "to": 59, "text": "5 mg: half a tablet"},
       {"from": 60, "to": 119, "text": "10 mg: 1 tablet"},
       {"from": 120, "text": "20 mg: 2 tablets"}
      ]
     }
    },
    "note": "It makes the child sleepy. Not under 2 years.",
    "link": "#/drug/promethazine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "weights": {"diarrhoea-vomiting": 0.4, "dizziness": 0.9}
 },
 "piles-fissure": {
  "page": "constipation-child",
  "name": "Anal fissure",
  "short": "Anal fissure",
  "ask": [
   "Bright red blood on hard stool or on the paper?",
   "Cries on passing stool, holds it back?",
   "Much blood without pain? A polyp or a Meckel pouch: refer."
  ],
  "tests": [],
  "exam": ["general", "abdomen", "rectal"],
  "finds": [
   ["fissure", 3],
   ["stool-left", 2],
   ["hard-stool", 2]
  ],
  "look": [
   {"sys": "abdomen", "text": "Part the buttocks and look; a finger is not needed"}
  ],
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "LACTULOSE",
    "formulation": "Lactulose 10g/15mL solution (100mL) bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "1 to 3 mL/kg a day, in 1 or 2 doses, changed to give one soft stool a day",
     "calc": {
      "parts": [
       {"say": "from", "mgPerKg": 1, "maxMg": 20, "roundTo": 1},
       {"say": "up to", "mgPerKg": 3, "maxMg": 40, "roundTo": 1}
      ],
      "unit": "mL a day"
     }
    },
    "note": "Start low: the formulary starts at 2.5 mL twice a day under 5 years. The STG gives it for 3 to 5 days. Hard stools of long standing need months of it, with water, fibre and a daily sit on the toilet after a meal. Never while the bowel may be blocked.",
    "link": "#/drug/lactulose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   }
  ],
  "weights": {"diarrhoea-vomiting": 0.8, "rash-itch": 0.15}
 },
 "vaginitis": {
  "page": "vulvovaginitis-child",
  "name": "Vulvovaginitis",
  "short": "Vulvovaginitis",
  "ask": [
   "Burning on the outside, itching, redness, some discharge?",
   "Soap, bubble bath, tight nylon pants, wiping from back to front?",
   "Itching at night? Threadworms.",
   "Foul or blood-stained discharge? Something left inside.",
   "Ask gently, and once alone with the carer: could anyone have hurt or touched her?"
  ],
  "tests": [
   {"test": "urine-re", "supports": "To tell it from cystitis", "against": ""},
   {"test": "vaginal-swab", "supports": "Pus or fever: a swab from the outside only", "against": ""}
  ],
  "exam": ["general", "vulva", "abdomen", "rectal"],
  "finds": [
   ["vulva-red", 3],
   ["vulva-split", 2],
   ["fbs-smell", 2],
   ["threadworm", 3],
   ["vulva-injury", 3]
  ],
  "look": [
   {"sys": "repro", "text": "Look only, on the mother's lap, with her consent; no finger and no speculum"}
  ],
  "who": "f",
  "avoid": "Vaginal tablets, creams inside and a speculum in a girl before puberty",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Plain water washing, no soap, cotton pants, wipe from front to back, a barrier cream. See again in 2 weeks.",
  "weights": {"urine-symptoms": 2, "rash-itch": 0.3, "vaginal-discharge": 3.0, "heavy-irregular-periods": 0.5}
 },
 "balanitis": {
  "page": "phimosis-child",
  "name": "Balanitis or phimosis",
  "short": "Balanitis or phimosis",
  "ask": [
   "Red, swollen, pus under the foreskin, burning?",
   "Does not go back but no pain? Normal in most boys before school age.",
   "Stuck behind the glans and swollen? An emergency.",
   "White hard ring at the tip?"
  ],
  "tests": [
   {"test": "rbs", "supports": "Comes back: diabetes", "against": ""},
   {"test": "urine-re", "supports": "", "against": ""}
  ],
  "exam": ["general", "penis", "abdomen"],
  "finds": [
   ["glans-red", 3],
   ["tight-foreskin", 2],
   ["narrow", 2]
  ],
  "look": [
   {"sys": "repro", "text": "Never pull the foreskin back by force"}
  ],
  "who": "m",
  "act": {
   "text": "Foreskin stuck behind the glans and swollen: press the swelling, bring the foreskin forward now under pain relief; if it fails, refer today",
   "words": ["foreskin stuck", "stuck foreskin", "paraphimosis", "foreskin stuck behind"]
  },
  "avoid": "Pulling back by force; circumcision for a normal tight foreskin",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "25 mg/kg orally 6-hourly for 7 days, on an empty stomach",
     "calc": {"mgPerKg": 25, "maxMg": 500, "per": "dose", "roundTo": 62.5}
    },
    "note": "Only when red, swollen and hot, or with a fever; 5 to 7 days.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Warm salt-water baths and gentle washing 2 to 3 times a day for a week. A tight foreskin without trouble needs only time.",
  "weights": {"urine-symptoms": 1.4, "rash-itch": 0.3}
 },
 "bed-wetting": {
  "page": "enuresis-child",
  "name": "Enuresis or daytime incontinence",
  "short": "Enuresis",
  "ask": [
   "Never dry for 6 months, or dry before and wet again? Again: sugar, infection, worry.",
   "Wet by day too, runs to the toilet, holds on?",
   "Hard stools? They press on the bladder.",
   "Thirst, weight loss? RBS now.",
   "Always damp, or a weak stream? Refer.",
   "Snores? Something new at home or school?"
  ],
  "tests": [
   {"test": "urine-re", "supports": "Infection, sugar", "against": "Normal in simple bed-wetting"},
   {"test": "rbs", "supports": "New wetting, or thirst", "against": ""}
  ],
  "exam": ["general", "growth", "abdomen", "back", "leg-nerves"],
  "finds": [
   ["stool-left", 2],
   ["bladder", 2]
  ],
  "look": [
   {"sys": "msk", "text": "Low back for a dimple, hair or lump; ankle jerks; the abdomen for stool"}
  ],
  "often": "the examination is normal",
  "avoid": "Punishing, waking the child again and again, and medicine before these",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Explain that it is nobody's fault. Drinks by day, toilet 4 to 7 times and before bed, treat constipation first, a chart with rewards. From 5 to 7 years: an alarm.",
  "weights": {"urine-symptoms": 1.6}
 },
 "urine-retention": {
  "page": "acute-urinary-retention",
  "name": "Urinary retention",
  "short": "Urinary retention",
  "ask": [
   "Last passed when? Full lump low in the abdomen?",
   "Sore vulva or foreskin, or hard stools? Usual reasons.",
   "Weak legs, back pain, numb? The spinal cord.",
   "Boy with a weak stream since birth? Valves.",
   "A decongestant or an antihistamine?"
  ],
  "tests": [
   {
    "test": "ultrasound-abdomen",
    "supports": "Distended bladder, hydronephrosis",
    "against": "An empty bladder: think of dehydration or the kidneys"
   },
   {"test": "urine-re", "supports": "", "against": ""},
   {"test": "rft", "supports": "", "against": ""}
  ],
  "exam": ["general", "abdomen", "penis", "vulva", "leg-nerves", "back"],
  "finds": [
   ["bladder", 3],
   ["pubis-dull", 2],
   ["stool-left", 2],
   ["legs-weak", 2],
   ["saddle", 3]
  ],
  "look": [
   {"sys": "abdomen", "text": "Bladder above the pubis; genitals; legs and low back"}
  ],
  "act": {
   "text": "Anuria for 12 hours: feel or scan the bladder now. Full: warm bath, pain relief, then a catheter. Empty: fluids if dry, RFT, refer",
   "words": [
    "not passing urine",
    "no urine",
    "unable to pass urine",
    "cannot pass urine",
    "urine retention",
    "not passed urine"
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"urine-symptoms": 0.6}
 },
 "urethral-valves": {
  "page": "posterior-urethral-valves",
  "name": "Posterior urethral valves",
  "short": "Posterior urethral valves",
  "ask": [
   "Weak stream or dribbling since birth?",
   "Infections of the urine again and again? Poor growth?",
   "Seen on the scan before birth?"
  ],
  "tests": [
   {"test": "ultrasound-abdomen", "supports": "Hydronephrosis, thick bladder", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "urine-re", "supports": "", "against": ""}
  ],
  "exam": ["general", "growth", "abdomen", "penis"],
  "finds": [
   ["bladder", 3],
   ["pubis-dull", 1]
  ],
  "look": [
   {"sys": "abdomen", "text": "Watch him pass urine; feel the bladder after it"}
  ],
  "who": "m",
  "act": {
   "text": "A boy with a weak stream or dribbling since birth: valves until shown otherwise. Renal function and ultrasound now, refer this week; today if ill",
   "words": ["weak stream since birth", "dribbling since birth", "poor stream since birth"]
  },
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer to the surgeon: catheter first, then the valves are cut.",
  "weights": {"urine-symptoms": 0.5}
 },
 "coloured-urine": {
  "page": "haematuria-child",
  "name": "Pigmenturia (food or drugs)",
  "short": "Pigmenturia (food or drugs)",
  "ask": [
   "Beetroot, sweets, rifampicin, a red syrup?",
   "Pale and yellow after a medicine, beans or an infection? G6PD.",
   "Sore dark legs after a virus or hard play? Muscle."
  ],
  "tests": [
   {
    "test": "urine-re",
    "supports": "Red cells mean true blood; dipstick positive without cells: haemoglobin or muscle",
    "against": ""
   }
  ],
  "finds": [
   ["pallor", 2],
   ["jaundice", 2],
   ["muscles-tense", 2]
  ],
  "exam": ["general", "skin", "abdomen", "msk"],
  "look": [
   {"sys": "general", "text": "Pale, yellow, calf tenderness"}
  ],
  "act": {
   "text": "Dark urine in a pale child, or after a new medicine: red cells may be breaking down. Stop new medicines, Hb and creatinine now, refer today",
   "words": [],
   "all": [
    ["dark urine", "cola urine", "cola coloured urine", "red urine", "black urine", "tea coloured urine"],
    ["pale", "pallor", "after medicine", "after antibiotic", "after beans"]
   ]
  },
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "If the test is normal: explain. True blood: look for nephritis, infection, a stone and a lump.",
  "weights": {"urine-symptoms": 0.6}
 },
 "kidney-failure": {
  "page": "aki-child",
  "name": "Renal failure: acute kidney injury or chronic kidney disease",
  "short": "Renal failure (AKI or CKD)",
  "ask": [
   "Oliguria or anuria for 12 hours although drinking?",
   "Loose stools, a snake bite, leptospirosis, or new medicines before it?",
   "Swollen, breathing deeply, seizures?"
  ],
  "act": {
   "text": "Oliguria with swelling, deep (Kussmaul) breathing or drowsiness: potassium, creatinine and ECG now, measure what goes in and out, refer today",
   "words": [],
   "all": [
    ["little urine", "less urine", "no urine", "not passing urine"],
    ["swelling", "puffy face", "facial swelling", "drowsy", "fast breathing", "deep breathing", "fits"]
   ]
  },
  "avoid": "Ibuprofen, gentamicin, and potassium",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer today. Fluids: replace the loss, no more; stop medicines that hurt the kidney.",
  "weights": {"urine-symptoms": 0.4, "breathlessness": 0.4}
 },
 "epididymo-orchitis": {
  "page": "acute-scrotum-child",
  "name": "Torsion of the appendix testis, epididymo-orchitis or hydrocele",
  "short": "Epididymo-orchitis or hydrocele",
  "ask": [
   "Sudden pain: torsion of the testis until shown otherwise.",
   "Painless, soft, bigger by evening, light shines through? A hydrocele.",
   "Fever and burning urine: infection, rare before puberty.",
   "Both sides, after mumps?"
  ],
  "tests": [
   {
    "test": "ultrasound-abdomen",
    "supports": "Doppler of the scrotum, if it does not delay the surgeon",
    "against": ""
   },
   {"test": "urine-re", "supports": "Pus cells", "against": ""}
  ],
  "exam": ["general", "testes", "hernia-scars", "abdomen"],
  "look": [
   {"sys": "repro", "text": "Is the testis itself tender, high or lying across? Lift it; shine a light"}
  ],
  "who": "m",
  "avoid": "An antibiotic for a painful testis before a surgeon has looked",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Any doubt: a surgeon today. A hydrocele without pain can wait until 2 years.",
  "weights": {"urine-symptoms": 0.6}
 },
 "genital-ulcer": {
  "page": "genital-ulcer-approach",
  "name": "Genital ulcers (consider sexual abuse)",
  "short": "Genital ulcers",
  "ask": [
   "Painful small vesicles: herpes. Painless ulcer or condylomata lata: syphilis.",
   "Oral ulcers too?",
   "Say it once, calmly: these can come from abuse. Who looks after the child?"
  ],
  "tests": [
   {"test": "syphilis", "supports": "", "against": ""},
   {"test": "hiv-rapid", "supports": "With consent", "against": ""}
  ],
  "exam": ["general", "vulva", "penis", "mouth-ears", "skin", "nodes"],
  "look": [
   {"sys": "repro", "text": "Look only; draw what you see"}
  ],
  "act": {
   "text": "Genital ulcers or warts in a child: possible sexual abuse. Keep the child safe today, do not question again and again, tell the hospital's child protection team and refer",
   "words": [
    "genital sores",
    "genital ulcer",
    "genital ulcers",
    "sores on genitals",
    "genital warts",
    "blisters on genitals",
    "sexual abuse",
    "abused",
    "assault"
   ]
  },
  "avoid": "Repeated questioning and repeated examination",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer to a hospital with child protection, with the tests done once and well.",
  "weights": {"urine-symptoms": 0.3, "rash-itch": 0.2, "vaginal-discharge": 0.3}
 },
 "muscle-spine": {
  "page": "back-pain-child",
  "name": "Musculoskeletal or postural back pain",
  "short": "Musculoskeletal or postural pain",
  "ask": [
   "After sport, a heavy bag, loads or long sitting?",
   "Better at rest, sleeps through, plays again?",
   "Under 5 years, at night, or getting worse? Then it is not this."
  ],
  "tests": [
   {"test": "xray-spine", "supports": "Only with a red flag, or over 4 weeks", "against": "Not needed at first"}
  ],
  "exam": ["general", "back", "leg-nerves", "abdomen", "loin"],
  "finds": [
   ["spasm", 2],
   ["bend-limited", 1],
   ["wall-pain", 2]
  ],
  "look": [
   {"sys": "msk", "text": "Bend forward to touch the toes; tap each vertebra; walk on heels and toes"}
  ],
  "often": "only the muscles are a little sore",
  "avoid": "Bed rest; tight belts",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"back-pain": 2.6}
 },
 "spondylolisthesis": {
  "page": "back-pain-child",
  "name": "Spondylolysis or spondylolisthesis",
  "short": "Spondylolysis or spondylolisthesis",
  "ask": ["Football, gymnastics, dance, archery or heavy loads?", "Worse on bending back, better at rest?"],
  "tests": [
   {"test": "xray-spine", "supports": "A break in the arch, or a slip", "against": "Can be normal early: MRI"}
  ],
  "look": [
   {"sys": "msk", "text": "Stand on one leg and bend back: pain; a step in the low spine"}
  ],
  "avoid": "Sport until the pain is gone, 6 to 12 weeks",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"back-pain": 0.8}
 },
 "curved-spine": {
  "page": "scoliosis",
  "name": "Scoliosis or kyphosis",
  "short": "Scoliosis or kyphosis",
  "ask": [
   "One shoulder higher, clothes hang uneven?",
   "Growing fast? Periods begun?",
   "Painful, or a curve to the left? Look for a cause in the cord."
  ],
  "tests": [
   {"test": "xray-spine", "supports": "Standing: measure the angle", "against": ""}
  ],
  "exam": ["general", "growth", "back", "leg-nerves", "skin"],
  "finds": [
   ["new-curve", 3],
   ["waddling", 1]
  ],
  "look": [
   {"sys": "msk", "text": "Bend forward with the feet together: a hump on one side; leg lengths"}
  ],
  "avoid": "Waiting through the growth spurt without a second measure",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Under 20°: X-ray again in 6 months. 20° or more and still growing: refer for a brace. Pain or odd reflexes: MRI.",
  "weights": {"back-pain": 0.7}
 },
 "spinal-tb": {
  "page": "potts-adult",
  "ask": [
   "Back pain for weeks, worse at night, evening fever?",
   "Not growing, losing weight? TB at home?",
   "Walks stiffly, holds the knees to pick something up?",
   "Weak legs, wet again? Today."
  ],
  "finds": [
   ["gibbus", 3],
   ["one-vertebra", 3],
   ["stiff-back", 2],
   ["matted", 1],
   ["both-weak", 2],
   ["reflex-brisk", 2],
   ["no-gain", 1]
  ],
  "exam": ["general", "growth", "back", "leg-nerves", "nodes", "chest"],
  "act": {
   "text": "Weeks of back pain with fever, weight loss or a hump: TB of the spine. X-ray and Xpert now, refer this week; weak legs: refer today",
   "words": ["hump", "gibbus"],
   "all": [
    ["back pain", "backache", "pain in back"],
    [
     "night sweats",
     "evening fever",
     "tb contact",
     "father has tb",
     "mother has tb",
     "weight loss",
     "losing weight",
     "lost weight",
     "not gaining weight",
     "poor weight gain",
     "failure to thrive",
     "not growing"
    ]
   ]
  },
  "sources": ["guide", "stg2024"],
  "treatment": [],
  "noFirstLineVerdict": "Refer: TB medicines for 12 months by weight, from the TB programme, and rest for the spine.",
  "weights": {"back-pain": 1}
 },
 "spinal-infection": {
  "page": "spondylodiscitis",
  "name": "Discitis or vertebral osteomyelitis",
  "short": "Discitis or vertebral osteomyelitis",
  "ask": [
   "A small child who stops walking, sitting or bending, cries on nappy change?",
   "Fever, even a low one? A furuncle or skin sore before?",
   "Yaks, cattle or raw milk?"
  ],
  "finds": [
   ["one-vertebra", 3],
   ["stiff-back", 3],
   ["no-stand", 2],
   ["boils", 1],
   ["toxic", 1]
  ],
  "exam": ["general", "back", "leg-nerves", "abdomen", "skin", "heart"],
  "act": {
   "text": "Fever and will not sit, stand or bend: infection of the spine until shown otherwise. Blood culture, CRP, first antibiotic, refer today",
   "words": [],
   "all": [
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
     "pyrexia"
    ],
    [
     "refuses to walk",
     "refuses to sit",
     "refuses to stand",
     "not walking",
     "will not walk",
     "cannot sit",
     "will not sit",
     "stiff back",
     "cannot bend",
     "tender spine"
    ]
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose, then refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "weights": {"back-pain": 0.9}
 },
 "spinal-cancer": {
  "page": "back-pain-child",
  "name": "Spinal, cord or abdominal tumour",
  "short": "Spinal or abdominal tumour",
  "ask": [
   "Pain at night that wakes the child, getting worse for weeks?",
   "Pale, bruises, tired, not eating?",
   "Weak legs, unsteady, wet or soiled again?",
   "Night pain that an anti-inflammatory takes away: a small bone tumour (osteoid osteoma)."
  ],
  "tests": [
   {"test": "cbc", "supports": "Low counts, blasts", "against": ""},
   {"test": "blood-film", "supports": "", "against": ""},
   {"test": "xray-spine", "supports": "A vertebra eaten or flat", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "A mass", "against": ""}
  ],
  "exam": ["general", "back", "leg-nerves", "abdomen", "nodes", "skin"],
  "finds": [
   ["one-vertebra", 2],
   ["legs-weak", 3],
   ["big-mass", 2],
   ["pallor", 2],
   ["bruises", 2],
   ["new-curve", 2],
   ["all-nodes", 1],
   ["liver-big", 1]
  ],
  "look": [
   {"sys": "msk", "text": "Tap the spine; legs, reflexes; feel the abdomen for a mass"}
  ],
  "avoid": "Steroids before a diagnosis, and weeks of analgesics",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Blood count and film today, X-ray, ultrasound of the abdomen; refer for MRI this week.",
  "weights": {"back-pain": 0.7}
 },
 "cauda-equina": {
  "page": "back-pain-child",
  "name": "Spinal cord compression",
  "short": "Spinal cord compression",
  "ask": [
   "Legs weak, unsteady, or numb?",
   "Cannot pass urine, or wet and soiled again?",
   "How fast? Hours or days: today."
  ],
  "act": {
   "text": "Back pain with weak legs, or wet and soiled again: the cord is pressed. MRI today, bladder scan, refer now",
   "words": [],
   "all": [
    ["back pain", "backache", "pain in back"],
    [
     "weak legs",
     "leg weakness",
     "weakness of legs",
     "weakness of both legs",
     "cannot walk",
     "unable to walk",
     "not walking",
     "numb legs",
     "numbness",
     "leaking urine",
     "passing urine without knowing",
     "bed wetting",
     "soiling",
     "not passing urine"
    ]
   ]
  },
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer now. Steroid only on the advice of the hospital.",
  "weights": {"back-pain": 0.4}
 },
 "spinal-injury": {
  "page": "trauma-child",
  "name": "Spinal trauma",
  "short": "Spinal trauma",
  "ask": [
   "Height of the fall, vehicle, landed on the head or bottom?",
   "Weak, numb or tingling, even for a moment?",
   "Neck pain?"
  ],
  "act": {
   "text": "Possible spine injury: keep the spine still (log roll, collar if the neck may be hurt), pain relief, X-ray, look for other injuries, refer",
   "words": [
    "fell from",
    "fall from",
    "fallen from",
    "from a tree",
    "from tree",
    "from a roof",
    "from a cliff",
    "from height",
    "from a height",
    "rta",
    "rtc",
    "road traffic accident",
    "road accident",
    "vehicle accident",
    "car accident",
    "bike accident",
    "motorbike accident",
    "accident",
    "landslide",
    "crushed",
    "rock fall",
    "hit by a vehicle",
    "rolled over"
   ],
   "only": {
    "complaints": ["back-pain"]
   }
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "weights": {"back-pain": 0.5}
 },
 "axial-spondyloarthritis": {
  "page": "jia-child",
  "name": "Juvenile spondyloarthritis (enthesitis-related arthritis)",
  "short": "Juvenile spondyloarthritis",
  "ask": [
   "Over 6 years, stiff in the morning, better on moving?",
   "Sore heels or knees, red eye, bowel disease, a relative?"
  ],
  "finds": [
   ["si-tender", 3],
   ["bend-limited", 2],
   ["uveitis", 2],
   ["heel-tender", 1]
  ],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"back-pain": 0.3}
 },
 "chronic-pain": {
  "page": "acute-pain-child",
  "name": "Functional (chronic primary) pain",
  "short": "Functional pain",
  "ask": ["Pain in many places for over 3 months, tests normal?", "Sleep, school missed, bullying, worry?"],
  "avoid": "More tests, and injections",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Explain, back to school and sport step by step, sleep; see again in 4 weeks.",
  "weights": {"back-pain": 0.4}
 },
 "transient-synovitis": {
  "page": "limping-child",
  "name": "Transient synovitis of the hip",
  "short": "Transient synovitis",
  "ask": [
   "3 to 10 years, limps for a day or two, had a viral URTI a week or two ago?",
   "No fever, walks a few steps, eats and plays?",
   "Fever, will not stand at all? Then it is a septic hip until shown otherwise."
  ],
  "tests": [
   {"test": "cbc", "supports": "High white cells point to a septic joint", "against": "Normal"},
   {"test": "crp", "supports": "Over 20 points to a septic joint", "against": "Low"},
   {"test": "ultrasound-abdomen", "supports": "Ultrasound of the hip: some fluid on one side", "against": ""}
  ],
  "exam": ["general", "gait", "msk", "joint", "mouth-ears"],
  "finds": [
   ["limp", 2],
   ["hip-in", 2],
   ["moves-pain", 1]
  ],
  "look": [
   {"sys": "msk", "text": "Roll the leg gently: the hip turns in less, but it does move"}
  ],
  "avoid": "Sending home a child with a fever who will not stand",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"joint-pain": 1.8}
 },
 "perthes": {
  "page": "hip-child",
  "name": "Legg-Calvé-Perthes disease",
  "short": "Perthes disease",
  "ask": [
   "4 to 9 years, more often a boy, limps for weeks, little pain?",
   "Pain in the knee with a normal knee? Examine the hip."
  ],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "Both hips, front and frog view: flat dense head",
    "against": "Can be normal early"
   }
  ],
  "exam": ["general", "gait", "msk", "joint"],
  "finds": [
   ["limp", 3],
   ["hip-in", 3],
   ["wasted-muscle", 2]
  ],
  "look": [
   {"sys": "msk", "text": "Hip opens and turns in less; thinner thigh"}
  ],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "X-ray both hips; no running or jumping; refer to the bone surgeon this week.",
  "weights": {"joint-pain": 0.8}
 },
 "slipped-hip": {
  "page": "hip-child",
  "ask": [
   "Over 9 years, heavy or growing fast, limp, pain in the groin, thigh or knee?",
   "Foot turned out?",
   "Can the child still put weight on it?"
  ],
  "act": {
   "text": "Over 9 years with a limp: possible slipped hip. No more steps, X-ray both hips, refer today",
   "words": ["scfe", "sufe", "slipped epiphysis"],
   "all": [
    [
     "limp",
     "limping",
     "limps",
     "refuses to walk",
     "not walking",
     "will not walk",
     "refuses to stand",
     "cannot walk",
     "unable to walk",
     "not bearing weight",
     "unable to bear weight",
     "cannot bear weight",
     "foot turned out",
     "leg turned out"
    ],
    ["hip", "hip pain", "groin", "groin pain", "thigh", "thigh pain", "knee pain", "knee", "obese", "overweight"]
   ],
   "fromAge": 9,
   "unless": [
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
    "fall",
    "fell",
    "injury",
    "accident"
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "No more steps, wheelchair, X-ray both hips, refer today.",
  "weights": {"joint-pain": 0.6}
 },
 "limb-fracture": {
  "page": "fractures-child",
  "name": "Fracture",
  "short": "Fracture",
  "ask": [
   "What happened, who saw it? Does the story fit?",
   "1 to 3 years: a small twist can break the shin, and the first X-ray can be normal.",
   "Under 1 year, or not yet walking: think of harm."
  ],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "Two views, with the joint above and below",
    "against": "A small child's break may show only after 10 days"
   }
  ],
  "look": [
   {"sys": "msk", "text": "Look, feel, pulse and touch beyond it; compare the other side"}
  ],
  "act": {
   "text": "Bent limb, bone through the skin, or cold, pale or numb beyond it: pain relief, splint, wet clean dressing, no food, refer now",
   "words": [
    "bent",
    "deformed",
    "deformity",
    "bone through skin",
    "open fracture",
    "cold hand",
    "cold foot",
    "numb hand",
    "numb foot",
    "pale hand"
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Splint, raise, X-ray; plaster for 3 to 6 weeks by the bone.",
  "weights": {"joint-pain": 1.4}
 },
 "sprain": {
  "page": "fractures-child",
  "name": "Sprain or contusion",
  "short": "Sprain or contusion",
  "ask": [
   "Twisted while playing? Walks on it?",
   "In children the bone breaks before the ligament: press the bone ends."
  ],
  "avoid": "Massage and tight bandages",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"joint-pain": 0.7}
 },
 "growing-pains": {
  "page": "leg-pain-child",
  "name": "Growing pains",
  "short": "Growing pains",
  "ask": [
   "3 to 12 years, both legs, evening or night, gone by the morning?",
   "Rubbing helps? Runs and plays the next day?",
   "One leg only, a limp, or pain by day? Then it is not this."
  ],
  "tests": [],
  "exam": ["general", "msk", "gait", "growth"],
  "finds": [
   ["well-moves", 2]
  ],
  "look": [
   {"sys": "msk", "text": "Everything normal: joints, bones, walk"}
  ],
  "often": "the examination is always normal",
  "avoid": "This name when anything is abnormal",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Explain, rub, stretch the calves and thighs before bed.",
  "weights": {"joint-pain": 1.2}
 },
 "kneecap-pain": {
  "page": "osgood-schlatter",
  "name": "Osgood-Schlatter disease or patellofemoral pain",
  "short": "Osgood-Schlatter or patellofemoral",
  "ask": [
   "10 years or more, runs and jumps, a sore bump below the patella?",
   "Night pain or a limp? X-ray, and examine the hip."
  ],
  "finds": [
   ["kneecap", 2],
   ["shin-lump", 1]
  ],
  "look": [
   {"sys": "msk", "text": "Press the bump below the patella; then turn the hip"}
  ],
  "avoid": "Injections and plaster",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Less running and jumping, not none; ice, stretch the thigh. Settles in 12 to 24 months.",
  "weights": {"joint-pain": 1}
 },
 "heel-pain": {
  "page": "sever-disease",
  "name": "Calcaneal apophysitis (Sever disease)",
  "short": "Calcaneal apophysitis (Sever disease)",
  "ask": ["8 to 14 years, football or running, both heels?"],
  "finds": [
   ["heel-tender", 3]
  ],
  "exam": ["general", "joint", "msk", "skin"],
  "look": [
   {"sys": "msk", "text": "Squeeze the heel from both sides"}
  ],
  "tests": [],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Soft heel pad, stretch the calf, less running for some weeks.",
  "weights": {"joint-pain": 0.8}
 },
 "viral-arthritis": {
  "page": "chikungunya",
  "name": "Viral arthralgia or arthritis",
  "short": "Viral arthralgia or arthritis",
  "ask": [
   "Fever or a rash in the last 2 weeks?",
   "South or India, mosquito bites, others ill?",
   "Gone within 6 weeks? Longer is not viral."
  ],
  "avoid": "Ibuprofen until dengue is excluded; aspirin",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"joint-pain": 1.2}
 },
 "haemarthrosis": {
  "page": "haemophilia-vwd",
  "ask": ["A boy, tight swelling after a small knock?", "Bleeds long from cuts, big bruises, an uncle the same?"],
  "act": {
   "text": "Possible bleeding into the joint: no needle and no injection, clotting tests, ring the haematologist now",
   "words": ["haemophilia", "hemophilia", "factor viii", "factor ix", "bleeding disorder", "von willebrand"],
   "all": [
    ["warfarin", "blood thinner", "anticoagulant", "rivaroxaban", "apixaban", "heparin"],
    ["swollen", "swelling", "effusion"]
   ],
   "only": {
    "complaints": ["joint-pain"]
   }
  },
  "avoid": "Ibuprofen, aspirin, IM injections and a needle in the joint",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Clotting factor first, then tests: ring the haematologist. Rest, ice, splint.",
  "weights": {"joint-pain": 0.5}
 },
 "joint-tb": {
  "page": "tb-child",
  "ask": ["One joint swollen for weeks, often hip or knee, not very hot?", "TB at home, no weight gain?"],
  "sources": ["guide", "stg2024"],
  "treatment": [],
  "noFirstLineVerdict": "X-ray, chest X-ray, Xpert on fluid; refer.",
  "weights": {"joint-pain": 0.5}
 },
 "bone-tumour": {
  "page": "bone-tumours",
  "name": "Bone tumour",
  "short": "Bone tumour",
  "ask": ["Over 8 years, pain at night getting worse, a hard lump near the knee or shoulder?"],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "X-ray today; if it looks odd, refer this week, without a biopsy here.",
  "weights": {"joint-pain": 0.4}
 },
 "osteomalacia": {
  "page": "rickets-child",
  "name": "Rickets",
  "short": "Rickets",
  "ask": [
   "Bowed legs, thick wrists, late to walk?",
   "Kept indoors, only breast milk without vitamin D, little milk or egg?",
   "Seizures or cramps? Low calcium."
  ],
  "tests": [
   {"test": "calcium", "supports": "Low, with a high alkaline phosphatase", "against": ""},
   {"test": "xray-joint", "supports": "Wrist: wide, cupped ends", "against": ""}
  ],
  "finds": [
   ["waddling", 3],
   ["ribs-spine", 2],
   ["short", 2],
   ["proximal", 1]
  ],
  "exam": ["general", "growth", "msk", "gait"],
  "look": [
   {"sys": "msk", "text": "Wrists, ribs, legs, soft skull in a baby"}
  ],
  "sources": ["guide", "stg2024"],
  "treatment": [],
  "noFirstLineVerdict": "Sun on the skin, egg, fish and milk; refer for vitamin D by age for 12 weeks: the dose needed is not on the national list.",
  "weights": {"joint-pain": 0.7}
 },
 "lupus": {
  "page": "jia-child",
  "ask": [
   "Over 9 years, girl, arthralgia with a rash of the cheeks, mouth ulcers, hair loss?",
   "Foamy urine, tired, fever?"
  ],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Urine, blood count, ANA; refer.",
  "weights": {"joint-pain": 0.2, "rash-itch": 0.15}
 },
 "reactive-arthritis": {
  "page": "jia-child",
  "name": "Reactive arthritis (after enteritis)",
  "short": "Reactive arthritis",
  "ask": ["Loose stools or a sore throat 1 to 4 weeks before?", "Red eyes?"],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"joint-pain": 0.4}
 },
 "pulled-elbow": {
  "page": "pulled-elbow",
  "name": "Radial head subluxation (pulled elbow)",
  "short": "Radial head subluxation (pulled elbow)",
  "ask": ["1 to 4 years, lifted or pulled by the hand, then stopped using the arm?", "A fall? Then X-ray first."],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "Only after a fall, or with swelling",
    "against": "Not needed with a clear story"
   }
  ],
  "exam": ["general", "joint", "limb"],
  "finds": [
   ["still-bends", 1]
  ],
  "look": [
   {"sys": "msk", "text": "Arm hangs a little bent, palm down; no swelling, no sore bone"}
  ],
  "avoid": "The manoeuvre with a swollen elbow or after a fall",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Hold the elbow and turn the palm fully down: a click, and the child uses the arm within 10 to 15 minutes. If not: X-ray.",
  "weights": {"joint-pain": 1}
 },
 "chest-wall-pain": {
  "page": "chest-pain-child",
  "name": "Musculoskeletal chest pain (costochondritis, precordial catch)",
  "short": "Musculoskeletal chest pain",
  "ask": [
   "One spot, worse on moving or pressing?",
   "A stab for seconds to minutes at rest, sharp on breathing in, then gone? A harmless catch.",
   "After sport, coughing or a heavy load?",
   "Never with running, never with syncope?"
  ],
  "tests": [],
  "exam": ["general", "chest-wall", "chest", "heart"],
  "finds": [
   ["wall-spot", 3],
   ["pain-breath", 1]
  ],
  "look": [
   {"sys": "resp", "text": "Press along the ribs and the sternum: the same pain; the rest is normal"}
  ],
  "avoid": "ECG, X-ray and blood tests when nothing else is wrong",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "weights": {"chest-pain": 2.4}
 },
 "gord": {
  "page": "chest-pain-child",
  "name": "Gastro-oesophageal reflux or oesophagitis",
  "short": "GORD or oesophagitis",
  "ask": [
   "Burning behind the sternum after food or on lying down?",
   "Swallowed a tablet dry, or something sharp or burning?"
  ],
  "tests": [],
  "avoid": "Late meals, fizzy drinks, chilli",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once a day before breakfast for 4 weeks: 10 mg under 20 kg, 20 mg from 20 kg",
     "calc": {
      "bands": [
       {"to": 20, "text": "10 mg, half the grains"},
       {"from": 20, "text": "20 mg, 1 capsule"}
      ]
     }
    },
    "note": "The capsule can be opened into something sour, like yoghurt. Do not crush the grains.",
    "link": "#/drug/omeprazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "weights": {"chest-pain": 0.9}
 },
 "anxiety-panic": {
  "page": "anxiety-depression-child",
  "name": "Anxiety or panic attack",
  "short": "Anxiety or panic attack",
  "ask": [
   "School, exams, bullying, a loss at home?",
   "Tingling fingers, cannot get a full breath, afraid?",
   "Ask the older child alone; ask about harm to self."
  ],
  "tests": [
   {"test": "ecg", "supports": "If it comes with running, syncope or palpitations", "against": "Normal"}
  ],
  "exam": ["general", "heart", "chest"],
  "finds": [
   ["sighs", 3],
   ["anxious", 3]
  ],
  "avoid": "Sedatives, and a paper bag",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Slow breathing out, explain that the heart is healthy, plan with school and family. See again in 2 weeks.",
  "weights": {"chest-pain": 0.9, "breathlessness": 0.6, "dizziness": 0.9, "snake-bite": 0.5, "animal-bite": 0.3}
 },
 "pleural-effusion": {
  "page": "pneumonia-child",
  "name": "Pleural effusion or empyema",
  "short": "Pleural effusion or empyema",
  "ask": [
   "Pneumonia that is not better after 2 days of treatment?",
   "Weeks of fever, weight loss, TB at home?",
   "Lies on one side?"
  ],
  "tests": [
   {"test": "cxr", "supports": "White at one base", "against": ""},
   {"test": "ultrasound-chest", "supports": "How much, thick or thin", "against": ""},
   {"test": "pleural-fluid", "supports": "Pus: a drain. Clear with many lymphocytes: TB", "against": ""},
   {"test": "xpert", "supports": "", "against": ""}
  ],
  "exam": ["general", "chest", "nodes", "growth"],
  "finds": [
   ["stony", 3],
   ["none-base", 3],
   ["vr-down", 2],
   ["trachea-away", 2]
  ],
  "act": {
   "text": "Empyema is possible: oxygen, X-ray, IV first antibiotic, refer today for a drain",
   "words": [
    "empyema",
    "pus in chest",
    "pus in the chest",
    "fluid in chest",
    "fluid in the chest",
    "fluid in lung",
    "pleural effusion"
   ]
  },
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25}
    },
    "note": "With ceftriaxone when it came on fast, after a skin and soft tissue infection or measles.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide"]
   }
  ],
  "weights": {"chest-pain": 0.8, "breathlessness": 0.7}
 },
 "pneumothorax": {
  "page": "pneumothorax-child",
  "name": "Pneumothorax",
  "short": "Pneumothorax",
  "ask": ["Sudden, one side, then short of breath?", "Tall and thin, asthma, or a blow to the chest?"],
  "act": {
   "text": "Pneumothorax with respiratory distress, central cyanosis or hypotension: needle into that side now, before any X-ray, then a drain and refer",
   "words": ["pneumothorax", "collapsed lung"],
   "all": [
    ["sudden", "suddenly"],
    [
     "one side of chest",
     "one sided chest pain",
     "right side of chest",
     "left side of chest",
     "right sided chest pain",
     "left sided chest pain"
    ],
    [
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
     "blue lips",
     "blue",
     "cyanosis",
     "turns blue",
     "bluish",
     "bluish lips",
     "squatting",
     "squats"
    ]
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Small, breathes easily: oxygen, watch, X-ray again after 6 hours. Larger or breathless: drain; refer.",
  "weights": {"chest-pain": 0.5, "breathlessness": 0.4}
 },
 "pericarditis": {
  "page": "myocarditis",
  "name": "Myocarditis or pericarditis",
  "short": "Myocarditis or pericarditis",
  "ask": [
   "A viral URTI or loose stools in the last 2 weeks, now pale, tired, breathless?",
   "Better sitting forward, worse lying flat?",
   "Abdominal pain and vomiting with tachycardia? Easily missed."
  ],
  "tests": [
   {"test": "ecg", "supports": "ST changes, small waves", "against": "Does not exclude it"},
   {"test": "cxr", "supports": "Cardiomegaly", "against": ""},
   {"test": "troponin", "supports": "Raised", "against": ""},
   {"test": "echo", "supports": "Fluid, or a weak heart", "against": ""}
  ],
  "exam": ["general", "heart", "chest", "jvp-legs", "abdomen"],
  "finds": [
   ["rub", 3],
   ["muffled", 3],
   ["gallop", 3],
   ["weak-fast", 2],
   ["fast", 1],
   ["raised", 1],
   ["liver-big", 2]
  ],
  "act": {
   "text": "Tachycardia, pale and breathless after a virus: the heart may be inflamed. Oxygen, ECG, no rapid infusion, refer now",
   "words": ["myocarditis", "pericarditis"],
   "all": [
    ["chest pain", "breathless", "breathlessness", "difficulty breathing", "fast breathing", "short of breath"],
    [
     "palpitation",
     "palpitations",
     "heart racing",
     "racing heart",
     "fast heart",
     "fast heartbeat",
     "heart beating fast",
     "heart beats fast",
     "fainted",
     "faint",
     "collapsed",
     "collapse",
     "passed out",
     "blackout",
     "blacked out",
     "lost consciousness",
     "loss of consciousness",
     "syncope",
     "cold hands",
     "cold hands and feet",
     "very tired",
     "grey"
    ],
    ["after cold", "had cold", "after fever", "viral fever", "fever", "cold last week", "loose stools last week"]
   ]
  },
  "avoid": "Fast fluids; sport for 3 to 6 months",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Admit and refer: rest, oxygen, ECG watched. Diuretics only with pulmonary oedema, after talking to the hospital.",
  "weights": {"chest-pain": 0.7, "breathlessness": 0.5}
 },
 "fast-heartbeat": {
  "page": "arrhythmias-child",
  "name": "Supraventricular tachycardia (SVT)",
  "short": "Supraventricular tachycardia (SVT)",
  "ask": [
   "Starts and stops at once, like a switch?",
   "Too fast to count? Over 180 a minute at rest, over 220 in a baby.",
   "Fainted with it? Tea, energy drinks, salbutamol, thyroid?"
  ],
  "tests": [
   {"test": "ecg", "supports": "During it and after it", "against": "Normal between attacks"},
   {"test": "tsh", "supports": "", "against": ""},
   {"test": "rft", "supports": "", "against": ""}
  ],
  "exam": ["general", "heart", "chest", "jvp-legs"],
  "finds": [
   ["regular-150", 3],
   ["fast", 1]
  ],
  "act": {
   "text": "Palpitations with syncope, grey skin or respiratory distress: oxygen, ECG running, synchronised shock 1 J/kg now, refer. Well: ice water on the face first (see Treatment)",
   "words": ["svt", "supraventricular tachycardia"],
   "all": [
    [
     "palpitation",
     "palpitations",
     "heart racing",
     "racing heart",
     "fast heart",
     "fast heartbeat",
     "heart beating fast",
     "heart beats fast"
    ],
    [
     "fainted",
     "faint",
     "collapsed",
     "collapse",
     "passed out",
     "blackout",
     "blacked out",
     "lost consciousness",
     "loss of consciousness",
     "syncope",
     "grey",
     "pale",
     "pale and sweaty",
     "cold hands",
     "breathless",
     "drowsy"
    ]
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
     "text": "Pushed fast into a big vein, with a flush at once: under 1 year 0.15 mg/kg, 1 to 11 years 0.1 mg/kg, 12 years 3 mg",
     "calc": {
      "mgPerKg": 0.1,
      "maxMg": 6,
      "per": "dose",
      "roundTo": 0.1,
      "perMl": 3,
      "byAge": [
       {"to": 12, "mgPerKg": 0.15},
       {"from": 144, "text": "3 mg, 1 mL"}
      ]
     }
    },
    "note": "No change after 2 minutes: 0.05 to 0.1 mg/kg more, and so on, at most 0.5 mg/kg under 1 year and 12 mg after it; at 12 years 6 mg, then 12 mg. Only for a fast regular heart, with the ECG running. First ice-cold water to the face, or blowing into a syringe.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "weights": {"chest-pain": 0.7, "breathlessness": 0.5, "dizziness": 0.7}
 },
 "child-heart": {
  "page": "chd-child",
  "name": "Structural heart disease (congenital, hypertrophic cardiomyopathy, aortic stenosis)",
  "short": "Structural heart disease",
  "ask": [
   "Pain, faint or breathlessness on running?",
   "Central cyanosis, squats after play, does not grow?",
   "A murmur heard before, or an operation?",
   "A sudden death under 50 in the family?"
  ],
  "tests": [
   {"test": "ecg", "supports": "Hypertrophic cardiomyopathy, long QT", "against": ""},
   {"test": "cxr", "supports": "Size and shape of the heart", "against": ""},
   {"test": "echo", "supports": "", "against": ""}
  ],
  "exam": ["general", "heart", "arms-bp", "chest", "growth", "jvp-legs"],
  "finds": [
   ["murmur-as", 3],
   ["murmur-new", 2],
   ["murmur-mr", 2],
   ["thrill", 2],
   ["blue-lips", 3],
   ["rf-delay", 3],
   ["chest-scar", 3],
   ["no-gain", 1]
  ],
  "act": {
   "text": "Chest pain or syncope while running: the heart until shown otherwise. ECG now, no sport, refer this week; today if fainted",
   "words": [
    "sudden death in family",
    "sudden death in the family",
    "brother died suddenly",
    "sister died suddenly",
    "father died suddenly",
    "family sudden death",
    "fainted while running",
    "fainted while playing",
    "collapsed while running",
    "collapsed while playing",
    "collapsed during football",
    "fainted during football"
   ],
   "all": [
    [
     "on exertion",
     "on running",
     "while running",
     "when running",
     "during exercise",
     "while playing football",
     "during sports",
     "on climbing",
     "on effort",
     "with exercise",
     "during football"
    ],
    [
     "fainted",
     "faint",
     "collapsed",
     "collapse",
     "passed out",
     "blackout",
     "blacked out",
     "lost consciousness",
     "loss of consciousness",
     "syncope",
     "sudden death in family",
     "sudden death in the family",
     "brother died suddenly",
     "sister died suddenly",
     "father died suddenly",
     "family sudden death"
    ]
   ]
  },
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "No sport until an echo is done. Refer; cyanotic spells or syncope: today.",
  "weights": {"chest-pain": 0.6, "breathlessness": 0.7, "dizziness": 0.9}
 },
 "chest-injury": {
  "page": "trauma-child",
  "name": "Chest trauma",
  "short": "Chest trauma",
  "ask": ["Height, vehicle, handlebar, horn or kick?", "A child's ribs bend: the lung can be hurt without a break."],
  "act": {
   "text": "Serious chest injury: oxygen, IV line, look for pneumothorax and haemothorax (needle first if the BP falls), feel the abdomen, refer now",
   "words": ["flail", "flail chest", "stab wound", "gunshot", "stabbed"],
   "all": [
    [
     "fall",
     "fell",
     "injury",
     "injured",
     "accident",
     "rta",
     "trauma",
     "twisted",
     "crushed",
     "hit by",
     "kicked",
     "landslide",
     "sprain",
     "blunt",
     "hit in",
     "hit on",
     "rib fracture",
     "broken ribs",
     "broken rib",
     "gored",
     "arrow"
    ],
    [
     "breathless",
     "breathlessness",
     "shortness of breath",
     "short of breath",
     "sob",
     "difficulty breathing",
     "difficulty in breathing",
     "dyspnoea",
     "dyspnea",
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
     "coughing blood",
     "coughed blood",
     "haemoptysis",
     "hemoptysis",
     "crepitus",
     "surgical emphysema",
     "absent breath sounds",
     "breath sounds absent",
     "reduced breath sounds",
     "reduced air entry",
     "fainted",
     "collapsed"
    ]
   ],
   "sites": ["injury"],
   "only": {
    "complaints": ["chest-pain", "breathlessness"]
   }
  },
  "avoid": "Strapping the chest",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Watch for 6 hours with SpO₂; X-ray. Any trouble breathing, or 2 ribs or more: refer.",
  "weights": {"chest-pain": 0.6, "breathlessness": 0.5}
 },
 "shingles": {
  "page": "chickenpox-child",
  "ask": [
   "Burning pain in a band on one side, then blisters?",
   "Varicella before, often in the first year? Weak defences?"
  ],
  "avoid": "Aspirin",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Settles by itself in most children. Near the eye, very ill or HIV: refer today.",
  "weights": {"chest-pain": 0.3, "rash-itch": 0.5}
 },
 "breast-bud": {
  "page": "puberty-disorders",
  "name": "Thelarche (normal breast bud)",
  "short": "Thelarche (normal breast bud)",
  "ask": [
   "Girl from 8 years or boy from 9: a sore button under the nipple, one side first?",
   "Girl under 8, or boy under 9? Too early: refer."
  ],
  "tests": [],
  "exam": ["general", "growth", "breasts"],
  "look": [
   {"sys": "general", "text": "A firm disc under the nipple, moves, no redness"}
  ],
  "often": "only the small disc is found",
  "avoid": "Cutting it out, squeezing, creams and scans",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Normal. The other side follows within months; sore for some months.",
  "weights": {"chest-pain": 0.5}
 },
 "anaphylaxis": {
  "page": "anaphylaxis-child",
  "name": "Anaphylaxis",
  "short": "Anaphylaxis",
  "ask": [
   "Food, a sting, an injection or a medicine in the last 2 hours?",
   "Urticaria, swollen lips, vomiting, went quiet or floppy?",
   "Had it before? Asthma?"
  ],
  "tests": [],
  "exam": ["general", "skin", "neck", "chest", "mouth-ears"],
  "finds": [
   ["hives", 3],
   ["swollen-lips", 3],
   ["wheeze", 2],
   ["stridor", 2],
   ["weak-fast", 2],
   ["tongue-swollen", 2]
  ],
  "look": [
   {"sys": "general", "text": "Skin, lips, tongue; stridor; wheeze; pulse and BP"}
  ],
  "act": {
   "text": "Possible anaphylaxis: the injection into the outer thigh now (see Treatment), again after 5 minutes. Lay flat, or on the lap if breathing is hard; oxygen, IV fluids 10 mL/kg, watch 6 to 12 hours",
   "words": ["anaphylaxis"],
   "all": [
    [
     "after peanut",
     "after egg",
     "after food",
     "after eating",
     "after injection",
     "after medicine",
     "after antibiotic",
     "bee sting",
     "wasp sting",
     "insect bite",
     "after bite",
     "after sting",
     "after vaccine",
     "swollen lips",
     "lip swelling",
     "swelling of lips",
     "swollen face",
     "facial swelling",
     "hives",
     "urticaria",
     "itchy rash",
     "itching all over",
     "swollen tongue"
    ],
    [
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
     "wheeze",
     "wheezing",
     "wheezy",
     "whistling",
     "whistling breathing",
     "chest tightness",
     "tight chest",
     "stridor",
     "noisy breathing",
     "noise on breathing in",
     "noisy breathing in",
     "harsh breathing",
     "fainted",
     "faint",
     "collapsed",
     "collapse",
     "passed out",
     "blackout",
     "blacked out",
     "lost consciousness",
     "loss of consciousness",
     "syncope",
     "floppy",
     "vomiting",
     "drowsy",
     "hoarse voice"
    ]
   ]
  },
  "avoid": "Waiting for the antihistamine or the steroid to work; standing the child up",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.01 mL/kg of 1 mg/mL into the outer thigh now; again after 5 minutes if no better",
     "calc": {
      "mgPerKg": 0.01,
      "maxMg": 0.5,
      "per": "dose",
      "roundTo": 0.01,
      "unit": "mL",
      "noWeight": [
       {"to": 6, "text": "0.1 mL"},
       {"from": 6, "to": 72, "text": "0.15 mL"},
       {"from": 72, "to": 144, "text": "0.3 mL"},
       {"from": 144, "to": 156, "text": "0.5 mL (0.3 mL if small)"}
      ]
     }
    },
    "note": "At most 0.5 mL; use a 1 mL syringe. Give it before anything else. Weight not known? Do not wait, go by age: under 6 months 0.1 mL, 6 months to 5 years 0.15 mL, 6 to 11 years 0.3 mL, 12 years 0.5 mL (0.3 mL if small).",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol respiratory 5mg/mL solution (15mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "2.5 mg (0.5 mL) in 3 mL of saline by nebuliser, with oxygen; every 20 minutes up to 3 times, then 1 to 4-hourly",
     "calc": null
    },
    "note": "For a wheeze that stays after the injection.",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "guide"]
   },
   {
    "child": true,
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Stridor at rest: 0.5 mL/kg of 1 mg/mL (at most 5 mL) by nebuliser, with oxygen",
     "calc": {"mgPerKg": 0.5, "maxMg": 5, "per": "dose", "roundTo": 0.5, "unit": "mL"}
    },
    "note": "For stridor, after the injection.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "For itch, once daily: 5 mg from 2 to 5 years, 10 mg from 6 years",
     "calc": {
      "ageBands": [
       {"from": 24, "to": 72, "text": "half a tablet"},
       {"from": 72, "text": "1 tablet"}
      ]
     }
    },
    "note": "Only for the itch, and never first.",
    "link": "#/drug/cetirizine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "weights": {"breathlessness": 0.9, "rash-itch": 0.7, "snake-bite": 0.3, "animal-bite": 0.3}
 },
 "anaemia": {
  "page": "anaemia-child",
  "name": "Anaemia",
  "short": "Anaemia",
  "ask": [
   "Pale, tired, eats soil or ice?",
   "Much cow's milk or tea, little meat or egg?",
   "Barefoot: hookworm? Blood in the stool? Malaria area?",
   "Jaundice, splenomegaly, or relatives with it? Thalassaemia."
  ],
  "tests": [
   {
    "test": "hb",
    "supports": "Under 11 g/dL to 4 years, under 11.5 to 11 years; higher limits in the mountains",
    "against": ""
   },
   {
    "test": "cbc",
    "supports": "Small red cells: iron or thalassaemia. Low white cells or platelets: refer",
    "against": ""
   },
   {"test": "blood-film", "supports": "", "against": ""},
   {"test": "stool-re", "supports": "Hookworm", "against": ""}
  ],
  "exam": ["general", "heart", "abdomen", "nodes", "growth", "skin"],
  "finds": [
   ["pallor", 3],
   ["pale-palms", 3],
   ["fast", 1],
   ["spleen", 2],
   ["murmur-flow", 2],
   ["spoon-nails", 2]
  ],
  "act": {
   "text": "Very pale and breathless: Hb and blood group now, oxygen. Under 4 g/dL, or under 6 with respiratory distress: blood today, 10 mL/kg slowly; refer",
   "words": ["severe anaemia", "severe pallor", "very pale"],
   "all": [
    ["pale", "pallor", "looks pale", "paleness"],
    [
     "fast breathing",
     "rapid breathing",
     "difficulty breathing",
     "difficulty in breathing",
     "grunting",
     "indrawing",
     "chest indrawing",
     "breathless",
     "breathlessness",
     "shortness of breath"
    ]
   ]
  },
  "avoid": "Fast fluids; iron while a serious infection is untreated",
  "sources": ["guide", "imnci2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "If pale: once a day for 14 days, then check again. From 4 to 12 months half a tablet, to 3 years 1 tablet, to 5 years 1½ tablets",
     "calc": {
      "ageBands": [
       {"from": 4, "to": 12, "text": "half a tablet"},
       {"from": 12, "to": 36, "text": "1 tablet"},
       {"from": 36, "to": 60, "text": "1½ tablets"}
      ]
     }
    },
    "note": "IMNCI. The stool turns black.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "ALBENDAZOLE",
    "formulation": "Albendazole 400mg tablet (Flavoured-chewable)",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once, chewed or crushed: 200 mg from 1 to 2 years, 400 mg from 2 years",
     "calc": {
      "ageBands": [
       {"from": 12, "to": 24, "text": "half a tablet, 200 mg"},
       {"from": 24, "text": "1 tablet, 400 mg"}
      ]
     }
    },
    "note": "Never while the bowel may be blocked: vomiting with abdominal distension, or no stool.",
    "link": "#/drug/albendazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"breathlessness": 1, "dizziness": 1.1, "heavy-irregular-periods": 0.8}
 },
 "hape": {
  "page": "altitude-adult",
  "name": "High-altitude pulmonary oedema (HAPE)",
  "short": "High-altitude pulmonary oedema (HAPE)",
  "ask": [
   "Came up over 2500 m in the last 4 days, or came home from the lowlands?",
   "Breathless at rest, cough, central cyanosis, worse at night?"
  ],
  "act": {
   "text": "Breathless at rest after coming up: oxygen and go down at least 1000 m now; carry the child",
   "words": ["hape"],
   "all": [
    [
     "high altitude",
     "laya",
     "lunana",
     "merak",
     "sakteng",
     "trek",
     "trekking",
     "came from india",
     "came from phuentsholing",
     "went to pass",
     "high pass",
     "just arrived"
    ],
    [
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
     "cough",
     "blue lips"
    ]
   ]
  },
  "avoid": "Walking, and diuretics",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Oxygen and going down are the treatment. Fever too: treat pneumonia as well.",
  "weights": {"breathlessness": 0.4}
 },
 "weak-breathing": {
  "page": "neuromuscular-child",
  "name": "Neuromuscular respiratory failure (Guillain-Barré, snakebite, myopathy)",
  "short": "Neuromuscular respiratory failure",
  "ask": [
   "Legs weak first, then climbing up, after loose stools or a cold?",
   "Ptosis, choking, weak voice, slept on the floor? A krait.",
   "A boy who falls often and climbs up his own legs?"
  ],
  "tests": [
   {"test": "rft", "supports": "Potassium", "against": ""},
   {"test": "ck", "supports": "Very high: muscle disease", "against": ""}
  ],
  "exam": ["general", "cns", "chest", "eyes", "motor"],
  "finds": [
   ["shallow", 3],
   ["ptosis", 2],
   ["climbing", 3],
   ["reflex-lost", 2],
   ["proximal", 1]
  ],
  "act": {
   "notIn": ["snake-bite"],
   "text": "Weak child with shallow breathing or a weak cry: the breathing muscles may be failing, even with a normal SpO₂. Nil by mouth, bag and mask ready, refer now",
   "words": ["drooping eyelids", "ptosis"],
   "all": [
    [
     "weak legs",
     "leg weakness",
     "weakness of legs",
     "cannot stand",
     "floppy",
     "weak cry",
     "cannot lift",
     "weakness"
    ],
    [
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
     "shallow breathing",
     "weak cough",
     "choking"
    ]
   ]
  },
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer now with a nurse, a bag and a mask. Report every sudden weakness under 15 years (polio watch).",
  "weights": {"breathlessness": 0.4, "snake-bite": 0.1, "animal-bite": 0.1}
 },
 "unfit-overweight": {
  "page": "obesity-child",
  "name": "Physical deconditioning or obesity",
  "short": "Deconditioning or obesity",
  "ask": ["Only on running, better within minutes of rest, no cough, no wheeze?", "Snores, sleepy by day?"],
  "tests": [],
  "exam": ["general", "growth", "chest", "heart"],
  "finds": [
   ["overweight", 3]
  ],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Play an hour a day, less screen and sugar, weight again in 3 months. Wheeze or cough on running is asthma.",
  "weights": {"breathlessness": 0.6}
 },
 "pneumocystis": {
  "page": "hiv-child",
  "name": "Pneumocystis pneumonia (PCP), with HIV",
  "short": "Pneumocystis pneumonia (PCP)",
  "ask": [
   "2 to 12 months, marked tachypnoea, little to hear, low SpO₂?",
   "Mother's HIV test? White patches, not growing?"
  ],
  "tests": [
   {"test": "hiv-rapid", "supports": "Mother and child", "against": ""},
   {"test": "cxr", "supports": "Hazy on both sides", "against": ""}
  ],
  "exam": ["general", "chest", "mouth-ears", "growth", "nodes"],
  "finds": [
   ["clear-breathless", 3],
   ["white-patches", 2],
   ["no-gain", 1]
  ],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 200mg + Trimethoprim 40mg) /5mL syrup (60mL) bottle",
    "classes": ["sulfonamide"],
    "role": "severe",
    "dose": {
     "text": "4 mg/kg of trimethoprim orally twice daily for 5 days",
     "calc": {"mgPerKg": 4, "maxMg": 160, "per": "dose", "roundTo": 4, "unit": "mg of trimethoprim", "perMl": 8}
    },
    "note": "High dose, 4 times a day for 3 weeks: the hospital sets it. The first dose here only after talking to them.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["imnci2025", "stg2024"]
   }
  ],
  "weights": {"breathlessness": 0.3}
 },
 "simple-faint": {
  "page": "syncope-child",
  "name": "Vasovagal syncope",
  "short": "Vasovagal syncope",
  "ask": [
   "Standing long, hot, hungry, saw blood, in pain or afraid?",
   "Felt sick, warm, vision grey, then slid down, pale?",
   "Awake within a minute or two, not confused? A few jerks are common.",
   "While running, lying down, or with no warning? Then the heart."
  ],
  "tests": [
   {"test": "ecg", "supports": "Once in every child who faints", "against": "Normal"},
   {"test": "hb", "supports": "Pale, or heavy periods", "against": ""},
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "exam": ["general", "standing-bp", "heart", "cns"],
  "look": [
   {"sys": "cvs", "text": "Pulse and BP lying, then after 3 minutes standing; murmur"}
  ],
  "often": "the examination is normal",
  "avoid": "Epilepsy medicine, and a scan",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Explain. Drink 1.5 to 2 L a day, breakfast, some salt. At the warning: sit or lie, legs up, cross and squeeze the legs.",
  "weights": {"dizziness": 1.9}
 },
 "postural-hypotension": {
  "page": "syncope-child",
  "name": "Dehydration or orthostatic hypotension",
  "short": "Dehydration or orthostatic hypotension",
  "ask": [
   "Loose stools, vomiting, fever, little to drink?",
   "Bleeding, melaena, heavy periods?",
   "Growing fast, thin, worse in the morning?"
  ],
  "tests": [
   {"test": "hb", "supports": "", "against": ""},
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "exam": ["standing-bp", "general", "hydration", "heart"],
  "avoid": null,
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {
     "text": "After each loose stool, on top of usual drinks: 50 to 100 mL under 2 years, 100 to 200 mL from 2 years (plan A)",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "One sachet in 1 L of boiled, cooled water. Small sips; if the child vomits, wait 10 minutes and go on more slowly. Keep breastfeeding and feeding.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"dizziness": 1}
 },
 "benign-vertigo": {
  "page": "vertigo-child",
  "name": "Benign paroxysmal vertigo of childhood",
  "short": "Benign paroxysmal vertigo of childhood",
  "ask": [
   "1 to 6 years: suddenly afraid, holds on to you, pale, eyes may flicker?",
   "Over in seconds to minutes, awake the whole time, then plays at once?",
   "Migraine in the family?"
  ],
  "tests": [],
  "exam": ["general", "ears", "balance", "cns", "gait"],
  "look": [
   {"sys": "cns", "text": "All normal between spells: walk, balance, eyes, ears"}
  ],
  "often": "the child is normal between spells",
  "avoid": "Medicine",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Explain: it stops by school age; some have migraine later. Keep safe from falls. Drowsy in it, or unsteady after it: refer.",
  "weights": {"dizziness": 1.2}
 },
 "vestibular-neuritis": {
  "page": "vertigo-child",
  "name": "Labyrinthitis or vestibular neuritis",
  "short": "Labyrinthitis or vestibular neuritis",
  "ask": ["Spinning for days after a viral URTI or with an ear infection?", "Hears less? Discharge from the ear?"],
  "avoid": "More than 3 days of tablets for dizziness",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CINNARIZINE",
    "formulation": "Cinnarizine 15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "5 to 11 years 15 mg, 12 years 30 mg, orally 3 times a day",
     "calc": {
      "ageBands": [
       {"from": 60, "to": 144, "text": "15 mg, 3 times a day"},
       {"from": 144, "to": 156, "text": "30 mg, 3 times a day"}
      ]
     }
    },
    "note": "At most 3 days: longer slows the recovery of balance. Makes sleepy.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 60},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "child": true,
    "formulary": "ONDANSETRON",
    "formulation": "Ondansetron 2mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.15 mg/kg orally once, if vomiting stops the ORS",
     "calc": {"mgPerKg": 0.15, "maxMg": 4, "per": "dose", "roundTo": 0.5}
    },
    "note": "Not while the bowel may be blocked, or with bilious vomiting.",
    "link": "#/drug/ondansetron",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 6},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "weights": {"dizziness": 0.7}
 },
 "bppv": {
  "page": "vertigo-child",
  "ask": ["Seconds of spinning on turning in bed, after a knock on the head?"],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "The turning manoeuvre, as in adults. No knock and no clear test: refer.",
  "weights": {"dizziness": 0.3}
 },
 "ear-disease": {
  "page": "otitis-child",
  "name": "Chronic otitis media, glue ear or impacted cerumen",
  "short": "Chronic otitis media or cerumen",
  "ask": [
   "Discharge for over 2 weeks? Smelly?",
   "Hears less, clumsy, poor at school?",
   "Swelling behind the ear, headache, vomiting? Today."
  ],
  "act": {
   "text": "Dizzy with a discharging ear: the infection may be going inward. Dry the ear, no syringing, ENT today",
   "words": [
    "ear discharge",
    "ear discharging",
    "discharging ear",
    "discharge from ear",
    "discharge from the ear",
    "discharge from right ear",
    "discharge from left ear",
    "discharge from the right ear",
    "discharge from the left ear",
    "pus from ear",
    "pus from the ear",
    "foul smelling ear",
    "csom",
    "cholesteatoma"
   ]
  },
  "avoid": "Syringing; gentamicin drops",
  "sources": ["guide", "imnci2025"],
  "treatment": [],
  "noFirstLineVerdict": "Dry the ear with a wick 4 times a day; with a perforated tympanic membrane, ear drops that do not harm the ear. ENT.",
  "weights": {"dizziness": 0.8}
 },
 "low-sugar": {
  "page": "hypo-child",
  "name": "Hypoglycaemia",
  "short": "Hypoglycaemia",
  "ask": [
   "No food since last night? Ill, not eating, loose stools?",
   "On insulin, or took someone's diabetes tablets?",
   "Drank alcohol? Malaria? Very thin?"
  ],
  "tests": [
   {"test": "rbs", "supports": "Under 54 mg/dL: treat", "against": ""}
  ],
  "act": {
   "text": "Hypoglycaemia: treat now, orally if awake (sugar water, then food), IV if drowsy (see Treatment). Check again in 15 minutes",
   "words": ["low sugar", "hypoglycaemia", "hypoglycemia", "low rbs"],
   "all": [
    ["insulin", "diabetic", "diabetes tablets", "not eaten", "drank alcohol"],
    [
     "fainted",
     "faint",
     "collapsed",
     "collapse",
     "passed out",
     "blackout",
     "blacked out",
     "lost consciousness",
     "loss of consciousness",
     "syncope",
     "drowsy",
     "confused",
     "confusion",
     "sleepy",
     "lethargic",
     "unconscious",
     "altered sensorium",
     "not responding",
     "sweating",
     "shaking",
     "trembling",
     "fits"
    ]
   ]
  },
  "avoid": "Insulin until the sugar is known",
  "sources": ["guide", "imnci2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "RBS under 45 mg/dL (malnourished: under 54): 5 mL/kg IV fast; check again in 30 minutes",
     "calc": {"mgPerKg": 5, "maxMg": 250, "per": "dose", "roundTo": 5, "unit": "mL"}
    },
    "note": "Then feed, or go on with dextrose in the infusion.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013", "imnci2025"]
   }
  ],
  "weights": {"dizziness": 0.9}
 },
 "epileptic-fit": {
  "page": "epilepsy-child",
  "name": "Seizure (epilepsy or another cause)",
  "short": "Seizure",
  "ask": [
   "Someone saw it? Ask for a phone video.",
   "Stiff, then jerks, eyes open, blue, bit the tongue, wet; sleepy after?",
   "Or stops and stares for seconds, many times a day?",
   "Fever, a knock, pork worms, development, relatives?"
  ],
  "tests": [
   {"test": "rbs", "supports": "Every time", "against": ""},
   {"test": "calcium", "supports": "Under 2 years, or rickets", "against": ""},
   {"test": "ecg", "supports": "First seizure without fever", "against": ""},
   {"test": "ct-head", "supports": "One-sided, or not fully awake after it", "against": ""},
   {"test": "eeg", "supports": "Before any long-term medicine", "against": ""}
  ],
  "exam": ["general", "cns", "head-scalp", "skin", "heart", "fundi"],
  "finds": [
   ["fits-now", 3],
   ["tongue-bite", 3],
   ["hemiparesis", 2],
   ["burn-cig", 1]
  ],
  "look": [
   {"sys": "cns", "text": "Awake? Hemiparesis? Pale patches on the skin; head size"}
  ],
  "signs": [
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
  ],
  "act": {
   "text": "Still fitting, or not awake between seizures: on the side, oxygen, check the sugar, stop the seizure now (see Treatment). Over 5 minutes, one-sided, or first seizure without fever: refer today",
   "words": [
    "still fitting",
    "fitting now",
    "status epilepticus",
    "repeated fits",
    "fits not stopping",
    "continuous fits"
   ]
  },
  "avoid": "Long-term medicine after one seizure; a spoon in the mouth",
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Only while fitting: 0.5 mg/kg by the rectum, or 0.3 mg/kg IV very slowly; once more after 10 minutes if still fitting",
     "calc": {
      "parts": [
       {"say": "by the rectum", "mgPerKg": 0.5, "maxMg": 10, "roundTo": 0.5},
       {"say": "or IV", "mgPerKg": 0.3, "maxMg": 10, "roundTo": 0.5}
      ],
      "unit": "mg"
     }
    },
    "note": "5 mg in each mL. Watch the breathing, with a bag and mask ready.",
    "link": "#/drug/diazepam",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "child": true,
    "formulary": "LEVETIRACETAM",
    "formulation": "Levetiracetam 100mg/mL injection (5mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Still fitting after 2 doses of diazepam: 40 mg/kg IV over 10 minutes (at most 3 g)",
     "calc": {"mgPerKg": 40, "maxMg": 3000, "per": "dose", "roundTo": 50, "perMl": 100}
    },
    "note": "Watch the breathing. Refer with a nurse, a bag and a mask.",
    "link": "#/drug/levetiracetam",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "Levetiracetam: the first dose stays the same; smaller doses after it in renal impairment (this guide's card)."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "RBS under 45 mg/dL (malnourished: under 54): 5 mL/kg IV fast; check again in 30 minutes",
     "calc": {"mgPerKg": 5, "maxMg": 250, "per": "dose", "roundTo": 5, "unit": "mL"}
    },
    "note": "When the RBS is low.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013", "imnci2025"]
   }
  ],
  "weights": {"dizziness": 1}
 },
 "breath-holding": {
  "page": "breath-holding-spells",
  "name": "Breath-holding spell",
  "short": "Breath-holding spell",
  "ask": [
   "6 months to 5 years: always after crying, anger, pain or fright?",
   "Blue or pale, then limp or stiff, awake within a minute?",
   "Without a trigger, or in sleep? Then not this: ECG, epilepsy."
  ],
  "tests": [
   {"test": "hb", "supports": "Iron deficiency is common", "against": ""},
   {"test": "ecg", "supports": "Pale spells, or often", "against": "Normal"}
  ],
  "exam": ["general", "heart", "cns"],
  "finds": [
   ["pallor", 2]
  ],
  "often": "the child is well between spells",
  "avoid": "Shaking the child, slapping, water in the face or mouth-to-mouth",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "If pale: once a day for 14 days, then check again. From 4 to 12 months half a tablet, to 3 years 1 tablet, to 5 years 1½ tablets",
     "calc": {
      "ageBands": [
       {"from": 4, "to": 12, "text": "half a tablet"},
       {"from": 12, "to": 36, "text": "1 tablet"},
       {"from": 36, "to": 60, "text": "1½ tablets"}
      ]
     }
    },
    "note": "IMNCI. The stool turns black.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"dizziness": 1.1}
 },
 "slow-heartbeat": {
  "page": "arrhythmias-child",
  "ask": [
   "Fainted with no warning, or in sleep, or at a loud noise?",
   "Took someone's heart or BP tablets?",
   "Mother with lupus?"
  ],
  "act": {
   "text": "Bradycardia with syncope or hypotension: lie them flat, ECG, IV line, treat now (see Treatment), stop what slows the heart, refer now",
   "words": ["complete heart block", "third degree heart block", "third degree block"],
   "all": [
    [
     "pulse 24",
     "pulse 25",
     "pulse 26",
     "pulse 27",
     "pulse 28",
     "pulse 29",
     "pulse 30",
     "pulse 31",
     "pulse 32",
     "pulse 33",
     "pulse 34",
     "pulse 35",
     "pulse 36",
     "pulse 37",
     "pulse 38",
     "pulse 39",
     "pulse 40",
     "pulse 41",
     "pulse 42",
     "pulse 43",
     "pulse 44",
     "pulse 45",
     "hr 24",
     "hr 25",
     "hr 26",
     "hr 27",
     "hr 28",
     "hr 29",
     "hr 30",
     "hr 31",
     "hr 32",
     "hr 33",
     "hr 34",
     "hr 35",
     "hr 36",
     "hr 37",
     "hr 38",
     "hr 39",
     "hr 40",
     "hr 41",
     "hr 42",
     "hr 43",
     "hr 44",
     "hr 45",
     "pr 24",
     "pr 25",
     "pr 26",
     "pr 27",
     "pr 28",
     "pr 29",
     "pr 30",
     "pr 31",
     "pr 32",
     "pr 33",
     "pr 34",
     "pr 35",
     "pr 36",
     "pr 37",
     "pr 38",
     "pr 39",
     "pr 40",
     "pr 41",
     "pr 42",
     "pr 43",
     "pr 44",
     "pr 45",
     "heart rate 24",
     "heart rate 25",
     "heart rate 26",
     "heart rate 27",
     "heart rate 28",
     "heart rate 29",
     "heart rate 30",
     "heart rate 31",
     "heart rate 32",
     "heart rate 33",
     "heart rate 34",
     "heart rate 35",
     "heart rate 36",
     "heart rate 37",
     "heart rate 38",
     "heart rate 39",
     "heart rate 40",
     "heart rate 41",
     "heart rate 42",
     "heart rate 43",
     "heart rate 44",
     "heart rate 45",
     "pulse rate 24",
     "pulse rate 25",
     "pulse rate 26",
     "pulse rate 27",
     "pulse rate 28",
     "pulse rate 29",
     "pulse rate 30",
     "pulse rate 31",
     "pulse rate 32",
     "pulse rate 33",
     "pulse rate 34",
     "pulse rate 35",
     "pulse rate 36",
     "pulse rate 37",
     "pulse rate 38",
     "pulse rate 39",
     "pulse rate 40",
     "pulse rate 41",
     "pulse rate 42",
     "pulse rate 43",
     "pulse rate 44",
     "pulse rate 45",
     "heart block",
     "complete heart block",
     "av block",
     "bradycardia",
     "slow pulse",
     "slow heart"
    ],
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
     "bp 85",
     "chest pain",
     "breathless",
     "confused",
     "drowsy",
     "cold and clammy"
    ]
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Pesticide, with bronchorrhoea: 0.02 to 0.05 mg/kg IV, doubled every 5 minutes until the chest is clear; the sum is for 0.02",
     "calc": {"mgPerKg": 0.02, "maxMg": 2, "per": "dose", "roundTo": 0.06, "perMl": 0.6}
    },
    "note": "The chest is the target, not the pupils. No top dose here: go on until the chest is dry.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "who-pocket2013"]
   }
  ],
  "weights": {"dizziness": 0.3}
 },
 "after-virus-ataxia": {
  "page": "acute-ataxia-child",
  "name": "Acute post-infectious cerebellar ataxia",
  "short": "Post-infectious cerebellar ataxia",
  "ask": [
   "Varicella or another virus 1 to 3 weeks before?",
   "Wide, drunken walk since today or yesterday, but bright and awake?",
   "No fever, headache, vomiting or drowsiness? If any: scan."
  ],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "ct-head", "supports": "With any red flag, or under 1 year", "against": ""}
  ],
  "exam": ["general", "gait", "balance", "cns", "leg-nerves", "fundi"],
  "finds": [
   ["past-point", 3],
   ["no-stand", 2]
  ],
  "look": [
   {"sys": "cns", "text": "Walk, finger to nose, eyes, ankle jerks (lost: Guillain-Barré)"}
  ],
  "often": "the child is awake and bright",
  "act": {
   "text": "Suddenly unsteady: first exclude poison, a head injury, meningitis and a tumour. RBS, eyes, fundi, ankle jerks; drowsy, headache or vomiting: scan and refer today",
   "words": [],
   "all": [
    [
     "unsteady",
     "unsteady gait",
     "falls often",
     "falling often",
     "clumsy",
     "cannot walk straight",
     "staggering",
     "weakness of one side",
     "one sided weakness",
     "weakness"
    ],
    ["sudden", "suddenly", "since today", "since yesterday", "since morning", "chickenpox"]
   ]
  },
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer for a first look; it settles within weeks. Keep safe from falls and stoves.",
  "weights": {"dizziness": 1}
 },
 "stroke": {
  "page": "stroke-child",
  "name": "Stroke, or post-ictal (Todd) paresis",
  "short": "Stroke, or post-ictal (Todd) paresis",
  "ask": [
   "Time last seen well?",
   "A seizure just before? Weakness after a seizure goes within a day.",
   "Heart disease, sickle cell, varicella in the last year, a neck injury, very dry?"
  ],
  "act": {
   "notIn": ["snake-bite"],
   "text": "A child with sudden hemiparesis, or who cannot speak: write the time, RBS now, oxygen over 94%, nil by mouth, ring for a scan, refer now",
   "words": [
    "weak on one side",
    "weakness of one side",
    "one sided weakness",
    "one side weak",
    "weakness of right side",
    "weakness of left side",
    "right side weakness",
    "left side weakness",
    "face drooping",
    "facial deviation",
    "deviation of mouth",
    "mouth deviated",
    "cannot speak",
    "unable to speak",
    "slurred speech",
    "stroke",
    "hemiparesis",
    "hemiplegia"
   ]
  },
  "avoid": "Lowering the BP, and any anticoagulant before the scan",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Scan first, then the hospital decides on anticoagulant.",
  "weights": {"dizziness": 0.7, "snake-bite": 0.1}
 },
 "medicine-dizziness": {
  "page": "poisoning-child",
  "name": "Drug-induced dizziness",
  "short": "Drug-induced dizziness",
  "ask": [
   "New medicine: for seizures, allergy, worms, vomiting?",
   "Injections for TB or sepsis: hears less?",
   "Whose tablets are in the house?"
  ],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Stop or lower it with the doctor who gave it. Took someone else's tablets: treat as poisoning.",
  "weights": {"dizziness": 0.5}
 },
 "heat-illness": {
  "page": "heat-illness",
  "ask": ["Hot day, sport, closed car, wrapped up?", "Confused, or stopped sweating?"],
  "act": {
   "text": "Possible heatstroke: cool them first, now (strip, wet the skin and fan, or cold water up to the neck), then IV fluids and RBS; refer",
   "words": ["heat stroke", "heatstroke"],
   "all": [
    [
     "working in the field",
     "working in the fields",
     "working in field",
     "worked in the field",
     "worked in the fields",
     "field work",
     "road work",
     "hot day",
     "hot room",
     "hot kitchen",
     "very hot",
     "furnace",
     "in the sun",
     "in the hot sun",
     "under the sun",
     "hot sun",
     "hot weather",
     "heat stroke",
     "heatstroke",
     "heat exhaustion"
    ],
    [
     "confused",
     "confusion",
     "odd behaviour",
     "drowsy",
     "unsteady",
     "temp 40",
     "temp 41",
     "temp 42",
     "temperature 40",
     "temperature 41",
     "temperature 42",
     "t 40",
     "t 41",
     "t 42",
     "seizure",
     "seizures",
     "siezure",
     "siezures",
     "convultion",
     "convultions",
     "fits",
     "a fit",
     "convulsion",
     "convulsions",
     "convulsed",
     "gtcs",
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
     "unconscious"
    ]
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {
     "text": "After each loose stool, on top of usual drinks: 50 to 100 mL under 2 years, 100 to 200 mL from 2 years (plan A)",
     "calc": {
      "ageBands": [
       {"from": 2, "to": 24, "text": "50 to 100 mL each time"},
       {"from": 24, "text": "100 to 200 mL each time"}
      ]
     }
    },
    "note": "One sachet in 1 L of boiled, cooled water. Small sips; if the child vomits, wait 10 minutes and go on more slowly. Keep breastfeeding and feeding.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"dizziness": 0.4}
 },
 "adrenal-crisis": {
  "page": "congenital-adrenal-hyperplasia",
  "ask": ["Steroids for weeks and stopped?", "Dark skin and gums, craves salt, vomits, loses weight?"],
  "act": {
   "text": "Possible adrenal crisis: steroid injection by age (hospital dose), saline 20 mL/kg, sugar, refer now",
   "words": ["stopped steroid", "stopped steroids", "stopped prednisolone", "adrenal", "addison"]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 10% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 45 mg/dL (malnourished: under 54): 5 mL/kg IV fast; check again in 30 minutes",
     "calc": {"mgPerKg": 5, "maxMg": 250, "per": "dose", "roundTo": 5, "unit": "mL"}
    },
    "note": "Then feed, or go on with dextrose in the infusion.",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013", "imnci2025"]
   }
  ],
  "weights": {"dizziness": 0.1}
 },
 "scabies": {
  "page": "scabies-adult",
  "ask": [
   "Worse at night? Does anyone else at home, school or hostel itch?",
   "Finger webs, wrists, waist, buttocks, genitals? In a baby also palms, soles, face and scalp.",
   "Treated before, but not all on the same night?"
  ],
  "tests": [],
  "exam": ["general", "rash", "scabies-places", "nodes"],
  "finds": [
   ["burrows", 3],
   ["burrow", 3],
   ["infant-soles", 3],
   ["genital-bumps", 3],
   ["waist-bumps", 2],
   ["golden", 1]
  ],
  "avoid": "A steroid cream before the mites are killed; treating the child alone",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PERMETHRIN",
    "formulation": "Permethrin 5% cream (60g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "From 2 months: whole body in the evening, also scalp, face, palms, soles and under the nails (not eyes or mouth); wash off next morning; again after 1 week",
     "calc": null
    },
    "note": "Everyone at home the same night, even without itch. Cover small hands with socks. The itch lasts 2 weeks more.",
    "link": "#/drug/permethrin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 2},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "SULPHUR (precipitated/sublime)",
    "formulation": "Sulphur sublime 99.9% w/w powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10% ointment (6% under 1 year), whole body once a day for 3 days; again after 1 week", "calc": null},
    "note": "Made up by the pharmacy.",
    "link": "#/drug/sulphur_oint",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "For itch, once daily: 5 mg from 2 to 5 years, 10 mg from 6 years",
     "calc": {
      "ageBands": [
       {"from": 24, "to": 72, "text": "half a tablet"},
       {"from": 72, "text": "1 tablet"}
      ]
     }
    },
    "note": "",
    "link": "#/drug/cetirizine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "weights": {"rash-itch": 2.6, "vaginal-discharge": 0.4}
 },
 "eczema": {
  "page": "eczema",
  "name": "Eczema (atopic)",
  "short": "Eczema",
  "ask": [
   "Baby: cheeks and outer arms and legs. Child: elbow and knee folds, neck?",
   "Dry skin all year, worse in winter, with wool, soap or the bukhari?",
   "Asthma, or eczema in the family?",
   "Sleep and school disturbed? Which creams so far?",
   "Suddenly painful, wet or crusted? Infected."
  ],
  "tests": [],
  "exam": ["general", "rash", "growth"],
  "finds": [
   ["flexures", 3],
   ["thick-dry", 2],
   ["weepy", 2],
   ["golden", 1]
  ],
  "avoid": "Steroid tablets or injections; a strong cream on the face; cutting out foods without a clear story",
  "sources": ["stg2024", "neml2025", "guide"],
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
   },
   {
    "child": true,
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "A thin layer twice a day for 5 to 7 days", "calc": null},
    "note": "The one steroid cream for the face, the folds and under 1 year.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "BETAMETHASONE DIPROPIONATE",
    "formulation": "Betamethasone dipropionate 0.05% cream (15g) tube",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "From 1 year, thick patches on the body: a thin layer once a day for 5 to 7 days, then stop",
     "calc": null
    },
    "note": "Not on the face, the folds or under a nappy.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "child": true,
    "formulary": "POTASSIUM PERMANGANATE",
    "formulation": "Potassium permanganate crystals (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Oozing skin: soaks in very pale pink water (1 in 10,000) for 10 minutes, twice a day", "calc": null},
    "note": "Crystals burn: mix well, keep away from children.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024"]
   },
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "25 mg/kg orally 6-hourly for 7 days, on an empty stomach",
     "calc": {"mgPerKg": 25, "maxMg": 500, "per": "dose", "roundTo": 62.5}
    },
    "note": "Only when infected: wet, crusted, hot. For 5 to 7 days.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   }
  ],
  "weights": {"rash-itch": 2.5, "vaginal-discharge": 0.4}
 },
 "bites-stings": {
  "page": "papular-urticaria",
  "name": "Insect bites (papular urticaria) or stings",
  "short": "Insect bites or papular urticaria",
  "ask": [
   "Itchy papules in groups or lines, on arms, legs and waist, new ones each morning? The family may have none.",
   "Fleas, bedbugs, mosquitoes, animals in the bed?",
   "A sting: how many? Swollen lips, wheeze, vomiting?",
   "A thin winding line that moves, after barefoot play? Creeping worm."
  ],
  "tests": [],
  "exam": ["general", "rash", "nodes"],
  "finds": [
   ["punctum", 3],
   ["row-marks", 3],
   ["wheals", 1],
   ["golden", 1]
  ],
  "act": {
   "text": "Many stings: the venom can hurt the blood, muscles and kidneys. IV fluids, urine colour and amount, kidneys and potassium now, admit, again next day",
   "words": [
    "many stings",
    "many bees",
    "many wasps",
    "many hornets",
    "swarm",
    "10 stings",
    "11 stings",
    "12 stings",
    "13 stings",
    "14 stings",
    "15 stings",
    "16 stings",
    "17 stings",
    "18 stings",
    "19 stings",
    "20 stings",
    "21 stings",
    "22 stings",
    "23 stings",
    "24 stings",
    "25 stings",
    "26 stings",
    "27 stings",
    "28 stings",
    "29 stings",
    "30 stings",
    "31 stings",
    "32 stings",
    "33 stings",
    "34 stings",
    "35 stings",
    "36 stings",
    "37 stings",
    "38 stings",
    "39 stings",
    "40 stings",
    "41 stings",
    "42 stings",
    "43 stings",
    "44 stings",
    "45 stings",
    "46 stings",
    "47 stings",
    "48 stings",
    "49 stings",
    "50 stings",
    "51 stings",
    "52 stings",
    "53 stings",
    "54 stings",
    "55 stings",
    "56 stings",
    "57 stings",
    "58 stings",
    "59 stings",
    "60 stings",
    "61 stings",
    "62 stings",
    "63 stings",
    "64 stings",
    "65 stings",
    "66 stings",
    "67 stings",
    "68 stings",
    "69 stings",
    "70 stings",
    "71 stings",
    "72 stings",
    "73 stings",
    "74 stings",
    "75 stings",
    "76 stings",
    "77 stings",
    "78 stings",
    "79 stings",
    "80 stings",
    "81 stings",
    "82 stings",
    "83 stings",
    "84 stings",
    "85 stings",
    "86 stings",
    "87 stings",
    "88 stings",
    "89 stings",
    "90 stings",
    "91 stings",
    "92 stings",
    "93 stings",
    "94 stings",
    "95 stings",
    "96 stings",
    "97 stings",
    "98 stings",
    "99 stings"
   ]
  },
  "avoid": "Scratching: short nails; oil or toothpaste on a sting",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "On the itchy skin 2 to 3 times daily", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "For itch, once daily: 5 mg from 2 to 5 years, 10 mg from 6 years",
     "calc": {
      "ageBands": [
       {"from": 24, "to": 72, "text": "half a tablet"},
       {"from": 72, "text": "1 tablet"}
      ]
     }
    },
    "note": "",
    "link": "#/drug/cetirizine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "A thin layer twice a day for 5 to 7 days", "calc": null},
    "note": "The one steroid cream for the face, the folds and under 1 year.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "ALBENDAZOLE",
    "formulation": "Albendazole 400mg tablet (Flavoured-chewable)",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Creeping worm in the skin, from 2 years: 400 mg once a day for 3 days",
     "calc": {
      "ageBands": [
       {"from": 24, "text": "1 tablet a day"}
      ]
     }
    },
    "note": "",
    "link": "#/drug/albendazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "weights": {"rash-itch": 2.3, "snake-bite": 1.0}
 },
 "impetigo": {
  "page": "ssti-child",
  "ask": [
   "Honey-coloured crusts, spreading? Blisters that burst?",
   "Itch under it? Scabies, eczema, lice or bites first.",
   "Facial swelling or red urine 2 to 3 weeks later? Kidneys."
  ],
  "tests": [
   {"test": "pus-swab", "supports": "If it does not heal", "against": ""},
   {"test": "urine-re", "supports": "If the face or legs swell", "against": ""}
  ],
  "exam": ["general", "rash", "scabies-places", "nodes"],
  "finds": [
   ["golden", 3],
   ["burrow", 1]
  ],
  "avoid": "School until 48 hours of treatment, or all dry; shared towels",
  "sources": ["stg2024", "imnci2025", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "MUPIROCIN",
    "formulation": "Mupirocin 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "A few sores: 2 to 3 times a day for 5 days, after soaking off the crusts", "calc": null},
    "note": "",
    "link": "#/drug/mupirocin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "25 mg/kg orally 6-hourly for 7 days, on an empty stomach",
     "calc": {"mgPerKg": 25, "maxMg": 500, "per": "dose", "roundTo": 62.5}
    },
    "note": "Many sores, blisters, or fever. 5 to 7 days. Capsules only.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "CEPHALEXIN",
    "formulation": "Cefalexin 250mg capsule",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {
     "text": "25 mg/kg orally 12-hourly for 5 days",
     "calc": {"mgPerKg": 25, "maxMg": 500, "per": "dose", "roundTo": 62.5}
    },
    "note": "Capsules only: open one into food for a small child.",
    "link": "#/drug/cefalexin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "ERYTHROMYCIN STEARATE",
    "formulation": "Erythromycin stearate 250mg tablet",
    "classes": ["macrolide"],
    "role": "alternative",
    "dose": {
     "text": "Penicillin allergy: 10 mg/kg orally 4 times daily for 5 days",
     "calc": {"mgPerKg": 10, "maxMg": 500, "per": "dose", "roundTo": 62.5}
    },
    "note": "Tablets of 250 mg only.",
    "link": "#/drug/erythromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "weights": {"rash-itch": 2}
 },
 "boil": {
  "page": "ssti-child",
  "ask": [
   "A sore lump, soft in the middle?",
   "Fever, or redness spreading round it?",
   "Furuncles that come back? Look at the family, sugar, HIV."
  ],
  "tests": [
   {"test": "rbs", "supports": "Furuncles that come back", "against": ""},
   {"test": "pus-swab", "supports": "", "against": ""}
  ],
  "exam": ["general", "rash", "nodes"],
  "avoid": "Squeezing; antibiotics in place of draining",
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "25 mg/kg orally 6-hourly for 7 days, on an empty stomach",
     "calc": {"mgPerKg": 25, "maxMg": 500, "per": "dose", "roundTo": 62.5}
    },
    "note": "After draining: only with spreading redness, fever, the face or hand, or a small baby. 5 days.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Small: hot wet cloths. Soft in the middle: open and drain it with pain relief. No squeezing, above all on the face.",
  "weights": {"rash-itch": 1.2}
 },
 "fungal-skin": {
  "page": "fungal-skin",
  "name": "Tinea (corporis or capitis)",
  "short": "Tinea (corporis or capitis)",
  "ask": [
   "A ring with a scaly edge?",
   "Scalp: bald, scaly, broken hairs? A wet, sore swelling (kerion)?",
   "A puppy, kitten or calf with bald patches? Others at school?",
   "A mixed or steroid cream used?"
  ],
  "tests": [
   {"test": "skin-scraping", "supports": "Before weeks of tablets", "against": ""},
   {"test": "lft", "supports": "Before griseofulvin", "against": ""}
  ],
  "exam": ["general", "rash", "scalp-nails", "nodes"],
  "finds": [
   ["ring", 3],
   ["bald-scaly", 3],
   ["groin-toes", 2],
   ["back-neck", 1]
  ],
  "avoid": "Steroid or mixed creams; cutting into a kerion; shaving the head or keeping the child from school",
  "sources": ["stg2024", "neml2025", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Twice a day until clear, then 1 week more", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "GRISEOFULVIN",
    "formulation": "Griseofulvin 250mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Scalp tinea: 20 mg/kg orally once a day with milk or fatty food, for 6 to 8 weeks",
     "calc": {"mgPerKg": 20, "maxMg": 1000, "per": "day", "roundTo": 62.5}
    },
    "note": "From 1 month. Liver test first. A cream alone does not cure the scalp.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 2},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "GRISEOFULVIN",
    "formulation": "Griseofulvin 250mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Wide, or a steroid cream was used: 10 mg/kg orally once a day with fatty food, for 4 weeks",
     "calc": {"mgPerKg": 10, "maxMg": 500, "per": "day", "roundTo": 62.5}
    },
    "note": "Liver test first.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 2},
    "renal": [],
    "sources": ["neml2025", "stg2024"]
   }
  ],
  "weights": {"rash-itch": 1.9}
 },
 "nappy-rash": {
  "page": "nappy-rash",
  "name": "Napkin dermatitis (nappy rash)",
  "short": "Napkin dermatitis",
  "ask": [
   "Red where the nappy touches, folds clear? Irritation.",
   "Folds red too, small spots at the edge, after antibiotics or loose stools? Yeast.",
   "How often is it changed, also at night? Plastic pants, wipes, powder?",
   "Not healing for weeks, with loose stools and poor growth? Zinc, HIV."
  ],
  "tests": [],
  "exam": ["general", "rash", "mouth-ears", "growth"],
  "finds": [
   ["napkin", 3],
   ["weepy", 1]
  ],
  "look": [
   {"sys": "skin", "text": "Folds, scalp, mouth (white patches), growth"}
  ],
  "avoid": "Powder, plastic pants, scented wipes, and strong or mixed steroid creams",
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
   },
   {
    "child": true,
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Very sore: a thin layer once or twice a day, for a few days only", "calc": null},
    "note": "Under the zinc. No stronger steroid here.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "weights": {"rash-itch": 1.7}
 },
 "urticaria": {
  "page": "urticaria",
  "ask": [
   "Each wheal gone within a day, new ones elsewhere?",
   "A viral URTI or fever this week? The usual cause in children.",
   "Egg, milk, peanut, fish, a medicine or a sting within 2 hours before?",
   "Swollen lips, hoarse, wheeze, vomiting, floppy? That is severe allergy."
  ],
  "tests": [],
  "exam": ["general", "rash", "chest", "mouth-genitals"],
  "finds": [
   ["wheals", 3],
   ["hives", 3],
   ["swollen-lips", 1]
  ],
  "avoid": "Blood tests, long lists of forbidden foods, and aspirin or ibuprofen while it lasts",
  "sources": ["guide", "neml2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "For itch, once daily: 5 mg from 2 to 5 years, 10 mg from 6 years",
     "calc": {
      "ageBands": [
       {"from": 24, "to": 72, "text": "half a tablet"},
       {"from": 72, "text": "1 tablet"}
      ]
     }
    },
    "note": "",
    "link": "#/drug/cetirizine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "On the itchy skin 2 to 3 times daily", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 5mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "1 mg/kg orally once each morning for 3 to 5 days",
     "calc": {"mgPerKg": 1, "maxMg": 40, "per": "day", "roundTo": 2.5}
    },
    "note": "",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Goes by itself within days to 6 weeks. Under 2 years: calamine, a cool cloth, light clothes. Stop a suspect medicine. Come back at once for a swollen tongue or hard breathing.",
  "weights": {"rash-itch": 1.8}
 },
 "contact-dermatitis": {
  "page": "hand-foot-dermatitis",
  "name": "Contact dermatitis",
  "short": "Contact dermatitis",
  "ask": [
   "Shape of a shoe, button, earring, elastic, plaster or plant?",
   "Licks the lips? Red ring round the mouth.",
   "A new soap, oil, herbal paste or henna?"
  ],
  "tests": [],
  "exam": ["general", "rash"],
  "finds": [
   ["shape", 3],
   ["vesicles-group", 1],
   ["weepy", 2]
  ],
  "sources": ["guide", "neml2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "A thin layer twice a day for 5 to 7 days", "calc": null},
    "note": "The one steroid cream for the face, the folds and under 1 year.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "BETAMETHASONE DIPROPIONATE",
    "formulation": "Betamethasone dipropionate 0.05% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 1 year, thick patches on the body: a thin layer once a day for 5 to 7 days, then stop",
     "calc": null
    },
    "note": "Not on the face, the folds or under a nappy.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
    "renal": [],
    "sources": ["neml2025"]
   },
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
  "weights": {"rash-itch": 0.9}
 },
 "seborrhoeic-dermatitis": {
  "page": "seb-napkin-dermatitis",
  "name": "Seborrhoeic dermatitis (cradle cap)",
  "short": "Seborrhoeic dermatitis",
  "ask": [
   "Greasy yellow scale on the scalp, brows, behind the ears, in the folds?",
   "Not itchy, feeds and sleeps well?"
  ],
  "tests": [],
  "exam": ["general", "rash", "scalp-nails"],
  "avoid": "Picking the scale off; salicylic acid",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "On the scale for an hour or overnight, then brush softly and wash with a mild shampoo; every day or two",
     "calc": null
    },
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Red, sore folds: a thin layer once a day for 5 days", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "weights": {"rash-itch": 0.9}
 },
 "prickly-heat": {
  "page": "miliaria",
  "ask": ["Tiny bumps on the neck, back and folds, in the heat, with fever, or wrapped too warm?"],
  "tests": [],
  "exam": ["general", "rash"],
  "avoid": "Oil, powder and tight wrapping",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "On the itchy skin 2 to 3 times daily", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Take clothes off, cool room, cool bath, cotton. Gone within days.",
  "weights": {"rash-itch": 1.2}
 },
 "molluscum-warts": {
  "page": "viral-skin",
  "name": "Molluscum contagiosum or viral warts",
  "short": "Molluscum contagiosum or viral warts",
  "ask": [
   "Small shiny domes with a dimple, for weeks? Molluscum.",
   "Rough lumps on hands or soles? Warts.",
   "Round the anus or genitals? Ask gently about touching."
  ],
  "tests": [],
  "exam": ["general", "rash", "mouth-genitals"],
  "look": [
   {"sys": "skin", "text": "Pearly domes with a dimple; rough lumps on fingers, knees, soles"}
  ],
  "often": "only the small lumps are found",
  "avoid": "Cutting, burning or scraping in a small child",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Harmless; both go by themselves, in months to 2 years. Own towel; school and swimming are fine. Near the eye, very many, or HIV: refer.",
  "weights": {"rash-itch": 1.1}
 },
 "lice": {
  "page": "pediculosis",
  "name": "Pediculosis capitis (head lice)",
  "short": "Pediculosis capitis (head lice)",
  "ask": [
   "Itch behind the ears and at the nape?",
   "A live louse on wet combing? Nits alone do not prove it.",
   "Sores on the scalp, lymphadenopathy at the back of the neck?"
  ],
  "tests": [],
  "exam": ["scalp-nails", "nodes", "rash"],
  "finds": [
   ["nits", 3],
   ["back-neck", 1],
   ["golden", 1]
  ],
  "avoid": "Kerosene, insecticide spray",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PERMETHRIN",
    "formulation": "Permethrin 5% cream (60g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Head lice, from 2 months: on dry hair and scalp, 10 minutes to overnight, rinse over a basin; again on day 9",
     "calc": null
    },
    "note": "Only for those with live lice.",
    "link": "#/drug/permethrin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null, "minAgeM": 2},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Comb wet, soapy hair with a fine comb from the scalp out, every 3 to 4 days for 2 weeks. Check everyone at home; treat those with live lice. No shaving, no missed school.",
  "weights": {"rash-itch": 1}
 },
 "medicine-rash": {
  "page": "drug-eruptions",
  "ask": [
   "Which medicine, begun when? Usually day 4 to 14.",
   "Fever, painful mouth or eyes, painful skin, facial swelling? Dangerous.",
   "A flat red rash on day 5 of amoxicillin in a well child is often the virus."
  ],
  "tests": [
   {"test": "cbc", "supports": "If ill or the face is swollen: eosinophils", "against": ""},
   {"test": "lft", "supports": "", "against": ""}
  ],
  "exam": ["general", "rash", "mouth-genitals", "nodes", "eyes"],
  "avoid": "The same medicine again",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "For itch, once daily: 5 mg from 2 to 5 years, 10 mg from 6 years",
     "calc": {
      "ageBands": [
       {"from": 24, "to": 72, "text": "half a tablet"},
       {"from": 72, "text": "1 tablet"}
      ]
     }
    },
    "note": "",
    "link": "#/drug/cetirizine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "On the itchy skin 2 to 3 times daily", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Stop the medicine. A flat rash fades in 1 to 2 weeks. Write it on the card, and say whether it was urticaria or a flat rash.",
  "weights": {"rash-itch": 1.1}
 },
 "severe-medicine-rash": {
  "page": "sjs-child",
  "ask": [
   "Painful mouth, eyes or genitals, with fever?",
   "Antiepileptics, co-trimoxazole, or an analgesic in the last 8 weeks? Or a cough (Mycoplasma)?",
   "Skin painful, dusky, or coming off?"
  ],
  "act": {
   "text": "Painful skin, or a painful mouth or eyes, after a medicine: stop every medicine that could have done it, now, and refer today (possible SJS or TEN)",
   "words": [
    "stevens johnson",
    "sjs",
    "toxic epidermal",
    "toxic epidermal necrolysis",
    "dress syndrome",
    "peels when rubbed",
    "skin sloughing"
   ],
   "all": [
    [
     "carbamazepine",
     "tegretol",
     "phenytoin",
     "eptoin",
     "lamotrigine",
     "phenobarbitone",
     "phenobarbital",
     "allopurinol",
     "cotrimoxazole",
     "co trimoxazole",
     "bactrim",
     "septran",
     "nevirapine",
     "sulfa",
     "sulfasalazine",
     "dapsone",
     "new medicine",
     "new medicines",
     "new tablet",
     "new tablets",
     "after medicine",
     "after medicines",
     "after a medicine",
     "after taking medicine",
     "after taking medicines",
     "after taking tablets",
     "after taking tablet",
     "after tablets",
     "after antibiotics",
     "after antibiotic",
     "after an injection",
     "after injection",
     "drug rash",
     "drug reaction",
     "drug eruption",
     "drug allergy",
     "herbal",
     "traditional medicine",
     "amoxicillin",
     "ampicillin",
     "penicillin",
     "cloxacillin",
     "ciprofloxacin",
     "cefixime",
     "ceftriaxone",
     "ibuprofen",
     "brufen",
     "diclofenac",
     "nsaid",
     "nsaids",
     "att",
     "tb medicine",
     "tb medicines",
     "tb treatment",
     "antibiotic",
     "antibiotics"
    ],
    [
     "painful rash",
     "rash painful",
     "rash is painful",
     "rash hurts",
     "skin painful",
     "painful skin",
     "skin hurts",
     "skin is painful",
     "tender skin",
     "skin tender",
     "skin sore",
     "mouth sores",
     "mouth sore",
     "sores in the mouth",
     "sores in mouth",
     "sore mouth",
     "mouth ulcers",
     "mouth ulcer",
     "raw lips",
     "crusted lips",
     "sore lips",
     "lips peeling",
     "red eyes",
     "sore eyes",
     "eyes red",
     "genital sores",
     "genital ulcers"
    ]
   ],
   "only": {
    "complaints": ["rash-itch"]
   },
   "more": [
    {
     "text": "Blisters or peeling after a medicine: stop every medicine that could have done it, now, look at the mouth and eyes, refer today",
     "words": ["bullous drug eruption"],
     "only": {
      "complaints": ["rash-itch"]
     },
     "all": [
      [
       "carbamazepine",
       "tegretol",
       "phenytoin",
       "eptoin",
       "lamotrigine",
       "phenobarbitone",
       "phenobarbital",
       "allopurinol",
       "cotrimoxazole",
       "co trimoxazole",
       "bactrim",
       "septran",
       "nevirapine",
       "sulfa",
       "sulfasalazine",
       "dapsone",
       "new medicine",
       "new medicines",
       "new tablet",
       "new tablets",
       "after medicine",
       "after medicines",
       "after a medicine",
       "after taking medicine",
       "after taking medicines",
       "after taking tablets",
       "after taking tablet",
       "after tablets",
       "after antibiotics",
       "after antibiotic",
       "after an injection",
       "after injection",
       "drug rash",
       "drug reaction",
       "drug eruption",
       "drug allergy",
       "herbal",
       "traditional medicine"
      ],
      ["blisters", "blistering", "bullae", "peeling", "skin peeling", "skin coming off"]
     ]
    },
    {
     "text": "Fever with facial swelling or lymph nodes after a medicine (possible DRESS): stop it now, CBC, LFT and RFT, refer today",
     "words": ["dress syndrome"],
     "only": {
      "complaints": ["rash-itch"]
     },
     "all": [
      [
       "carbamazepine",
       "tegretol",
       "phenytoin",
       "eptoin",
       "lamotrigine",
       "phenobarbitone",
       "phenobarbital",
       "allopurinol",
       "cotrimoxazole",
       "co trimoxazole",
       "bactrim",
       "septran",
       "nevirapine",
       "sulfa",
       "sulfasalazine",
       "dapsone",
       "new medicine",
       "new medicines",
       "new tablet",
       "new tablets",
       "after medicine",
       "after medicines",
       "after a medicine",
       "after taking medicine",
       "after taking medicines",
       "after taking tablets",
       "after taking tablet",
       "after tablets",
       "after antibiotics",
       "after antibiotic",
       "after an injection",
       "after injection",
       "drug rash",
       "drug reaction",
       "drug eruption",
       "drug allergy",
       "herbal",
       "traditional medicine",
       "amoxicillin",
       "ampicillin",
       "penicillin",
       "cloxacillin",
       "ciprofloxacin",
       "cefixime",
       "ceftriaxone",
       "ibuprofen",
       "brufen",
       "diclofenac",
       "nsaid",
       "nsaids",
       "att",
       "tb medicine",
       "tb medicines",
       "tb treatment",
       "antibiotic",
       "antibiotics"
      ],
      [
       "swollen face",
       "facial swelling",
       "swelling of face",
       "swelling of the face",
       "face swollen",
       "face swelling",
       "swollen glands",
       "lymph nodes",
       "lymphadenopathy",
       "swollen lymph nodes"
      ],
      ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo"]
     ]
    }
   ]
  },
  "avoid": "Silver sulfadiazine; antibiotics just in case",
  "sources": ["guide"],
  "treatment": [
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
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Stop every medicine begun in the last 8 weeks. Grease the skin, cover the raw parts, fluids, eye care. Refer today.",
  "weights": {"rash-itch": 0.5}
 },
 "skin-herpes": {
  "page": "viral-skin",
  "name": "Cutaneous herpes simplex (labialis, eczema herpeticum)",
  "short": "Cutaneous herpes simplex",
  "ask": [
   "Small blisters in a group, on the lip or a finger?",
   "Eczema that is suddenly painful, with punched-out sores and fever? Dangerous."
  ],
  "tests": [],
  "exam": ["general", "rash", "mouth-genitals", "eyes", "nodes"],
  "act": {
   "text": "Eczema with painful punched-out sores or fever: herpes on eczema. IV aciclovir today; near the eye: eye doctor today",
   "words": ["eczema herpeticum", "punched out sores"],
   "all": [
    ["eczema", "known eczema"],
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
     "painful",
     "very painful",
     "blisters"
    ]
   ]
  },
  "avoid": "Any steroid cream on it",
  "sources": ["guide", "neml2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 400mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 2 years 100 mg, from 2 years 200 mg, orally 5 times a day for 5 days",
     "calc": {
      "ageBands": [
       {"to": 24, "text": "100 mg: a quarter of a tablet"},
       {"from": 24, "text": "200 mg: half a tablet"}
      ]
     }
    },
    "note": "Within 3 days of the start. Tablets of 400 mg: crush the part in water.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "child": true,
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 500mg lyophilised powder for injection vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "10 mg/kg IV over 1 hour, every 8 hours",
     "calc": {"mgPerKg": 10, "maxMg": 500, "per": "dose", "roundTo": 10}
    },
    "note": "First dose, then refer. Give fluids with it.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Herpes labialis heals by itself in 10 days; aciclovir only early or when severe.",
  "weights": {"rash-itch": 0.7}
 },
 "scalded-skin": {
  "page": "ssti-child",
  "name": "Staphylococcal scalded skin syndrome (SSSS)",
  "short": "Scalded skin syndrome (SSSS)",
  "ask": [
   "Under 5 years, fever, cries when touched?",
   "Skin red like sunburn, then peels in sheets; crusts round the mouth and nose?",
   "Mouth clear inside? If sore: think of SJS."
  ],
  "tests": [
   {"test": "blood-culture", "supports": "", "against": ""},
   {"test": "pus-swab", "supports": "Nose, umbilicus, eye", "against": ""},
   {"test": "rft", "supports": "", "against": ""}
  ],
  "exam": ["general", "rash", "mouth-genitals", "hydration"],
  "finds": [
   ["peels", 3],
   ["dusky", 1],
   ["toxic", 2]
  ],
  "look": [
   {"sys": "skin", "text": "Rub gently: does it slip? Inside of the mouth stays clear"}
  ],
  "act": {
   "text": "Fever with sore red skin that peels: staph scalded skin. Handle gently, fluids as for a burn, IV antibiotic, refer today",
   "words": ["scalded skin", "staphylococcal scalded skin", "ssss"],
   "all": [
    [
     "peeling",
     "peels",
     "skin peeling",
     "peeling skin",
     "skin coming off",
     "like a burn",
     "like burn",
     "scalded",
     "raw skin"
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
     "painful",
     "cries on touch",
     "cries when touched",
     "skin painful",
     "painful skin",
     "sore skin"
    ]
   ],
   "unless": [
    "new medicine",
    "after medicine",
    "after a medicine",
    "after taking medicine",
    "after antibiotic",
    "after antibiotics",
    "after amoxicillin",
    "amoxicillin",
    "cotrimoxazole",
    "co trimoxazole",
    "carbamazepine",
    "phenytoin",
    "phenobarbitone",
    "on treatment for fits",
    "hands and feet",
    "fingers",
    "fingertips",
    "palms",
    "palms and soles"
   ]
  },
  "avoid": "Steroids; sticky dressings; ibuprofen",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose, then refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"rash-itch": 0.5}
 },
 "bleeding-rash": {
  "page": "itp",
  "name": "Immune thrombocytopenia (ITP) or another bleeding disorder",
  "short": "ITP or another bleeding disorder",
  "ask": [
   "Well child, small red spots and bruises, 1 to 4 weeks after a virus?",
   "Bleeding from the mouth, nose, gut or in the urine? Headache?",
   "Bruises since a baby, big ones after small knocks, boy, or in the family? Haemophilia.",
   "Pale, tired, bone pain, lymphadenopathy or splenomegaly? Leukaemia.",
   "Fever? Meningococcal infection first."
  ],
  "tests": [
   {"test": "cbc", "supports": "Only the platelets are low", "against": "Two cell lines low: not ITP"},
   {"test": "blood-film", "supports": "", "against": "Blasts: leukaemia"},
   {"test": "inr", "supports": "", "against": ""},
   {"test": "aptt", "supports": "Long: haemophilia", "against": ""}
  ],
  "exam": ["general", "rash", "nodes", "abdomen", "mouth-genitals", "joint"],
  "finds": [
   ["no-fade", 3],
   ["petechiae", 3],
   ["bruises", 2],
   ["gum-bleed", 2],
   ["nose-bleed", 1]
  ],
  "act": {
   "text": "Non-blanching rash with bleeding, or with a headache or a blow to the head: blood count now, refer today; no IM injection",
   "words": [],
   "all": [
    [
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
     "does not blanch"
    ],
    [
     "nose bleed",
     "nosebleed",
     "bleeding gums",
     "gum bleeding",
     "epistaxis",
     "blood in mouth",
     "black stool",
     "blood in stool",
     "blood in urine",
     "headache",
     "hit head",
     "head injury",
     "vomiting blood"
    ]
   ]
  },
  "avoid": "Aspirin, ibuprofen, injections into muscle; steroids before leukaemia is excluded",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Skin spots only, well, normal rest of the blood count: no medicine; no rough play; blood count weekly. Most are well in 3 months. Any bleeding from the mouth or gut: refer.",
  "weights": {"rash-itch": 0.6, "vaginal-discharge": 0.2, "heavy-irregular-periods": 0.6}
 },
 "pale-patches": {
  "page": "pityriasis-alba",
  "name": "Pityriasis alba",
  "short": "Pityriasis alba",
  "ask": [
   "Pale patches on the cheeks, a little scaly, clearer after the sun?",
   "Feels normally in the patch? If not: leprosy.",
   "Milk white with a sharp edge? Vitiligo."
  ],
  "tests": [],
  "exam": ["general", "rash", "skin-nerves"],
  "finds": [
   ["patch-feels", 3],
   ["thick-dry", 1]
  ],
  "look": [
   {"sys": "skin", "text": "Pale, not white; soft edge, fine scale; touch feels normal"}
  ],
  "avoid": "Fairness creams. It is not from worms or milk.",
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
   },
   {
    "child": true,
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "A thin layer twice a day for 5 to 7 days", "calc": null},
    "note": "The one steroid cream for the face, the folds and under 1 year.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "weights": {"rash-itch": 1}
 },
 "vitiligo-dark-marks": {
  "page": "vitiligo",
  "ask": [
   "Milk white, sharp edge, round the eyes, mouth, hands, knees?",
   "Seizures, slow to learn, leaf-shaped white marks since birth? Tuberous sclerosis.",
   "Thyroid disease or diabetes in the family?"
  ],
  "tests": [
   {"test": "tsh", "supports": "", "against": ""}
  ],
  "exam": ["general", "rash", "skin-nerves"],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Not catching, not leprosy. Sun cover for the white skin. Refer to dermatology: early treatment brings colour back in many.",
  "weights": {"rash-itch": 0.4}
 },
 "psoriasis": {
  "page": "psoriasis",
  "ask": [
   "Thick red patches with silver scale: scalp, elbows, knees, umbilicus?",
   "Many small drops 2 weeks after a sore throat?",
   "Pitted nails, a swollen finger or knee?"
  ],
  "exam": ["general", "rash", "scalp-nails", "joint"],
  "avoid": "Steroid tablets: it can flare badly after",
  "sources": ["guide", "neml2025"],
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
   },
   {
    "child": true,
    "formulary": "BETAMETHASONE DIPROPIONATE",
    "formulation": "Betamethasone dipropionate 0.05% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 1 year, thick patches on the body: a thin layer once a day for 5 to 7 days, then stop",
     "calc": null
    },
    "note": "Not on the face, the folds or under a nappy.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "weights": {"rash-itch": 0.5}
 },
 "pityriasis-rosea": {
  "page": "pityriasis-rosea",
  "tests": [],
  "exam": ["general", "rash"],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "On the itchy skin 2 to 3 times daily", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "For itch, once daily: 5 mg from 2 to 5 years, 10 mg from 6 years",
     "calc": {
      "ageBands": [
       {"from": 24, "to": 72, "text": "half a tablet"},
       {"from": 72, "text": "1 tablet"}
      ]
     }
    },
    "note": "",
    "link": "#/drug/cetirizine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Goes by itself in 6 to 10 weeks. Tell the family that new spots come for 2 weeks.",
  "weights": {"rash-itch": 0.5}
 },
 "pityriasis-versicolor": {
  "page": "fungal-skin",
  "exam": ["general", "rash", "skin-nerves"],
  "sources": ["stg2024", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Twice a day until clear, then 1 week more", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "weights": {"rash-itch": 0.4}
 },
 "sun-rash": {
  "page": "photodermatoses",
  "ask": [
   "Face, ears, backs of the hands after sun or snow?",
   "Every spring? Scars or blisters after minutes of sun: refer.",
   "Cheeks, arthralgia, mouth ulcers? Lupus."
  ],
  "exam": ["general", "rash", "joint"],
  "sources": ["guide", "neml2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "A thin layer twice a day for 5 to 7 days", "calc": null},
    "note": "The one steroid cream for the face, the folds and under 1 year.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "All over 2 to 3 times a day, and within 3 minutes after a short lukewarm bath", "calc": null},
    "note": "Every day, also when the skin is clear. Little or no soap.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "weights": {"rash-itch": 0.3}
 },
 "leprosy": {
  "page": "leprosy",
  "ask": ["A pale or copper patch that does not itch and does not feel?", "Anyone at home treated for leprosy?"],
  "exam": ["general", "rash", "skin-nerves", "eyes"],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer to the leprosy programme: free, cures it. Look at everyone in the house.",
  "weights": {"rash-itch": 0.3}
 },
 "skin-leishmaniasis": {
  "page": "cutaneous-leishmaniasis",
  "exam": ["general", "rash", "nodes", "abdomen"],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer: the programme confirms it and treats it. Clean, cover, sleep under a net.",
  "weights": {"rash-itch": 0.2}
 },
 "birthmark": {
  "page": "infantile-haemangioma",
  "name": "Infantile haemangioma or naevus",
  "short": "Infantile haemangioma or naevus",
  "ask": [
   "There at birth, or came in the first weeks and grows? Strawberry mark.",
   "Near the eye, on the lip, beard area, lower back, more than 5, or an open sore? Refer now, not later.",
   "Six or more milk-coffee spots? Neurofibromatosis.",
   "Blue-grey over the back and buttocks: normal; write it down."
  ],
  "tests": [],
  "exam": ["general", "rash", "eyes"],
  "look": [
   {"sys": "skin", "text": "Size, place, sore on it; count milk-coffee spots"}
  ],
  "often": "the rest of the child is normal",
  "avoid": "Burning, cutting, or injections into it",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "A small one: take a photo and leave it; many are gone by 5 years. In a danger place: refer within the week, treatment works best in the first months.",
  "weights": {"rash-itch": 0.6}
 },
 "flesh-eating": {
  "page": "necfasc-fournier",
  "act": {
   "text": "Pain far worse than the skin looks, or skin that is black, numb or crackling: possible necrotising fasciitis. Surgeon now, antibiotic at once (see Treatment)",
   "words": [
    "necrotising",
    "necrotizing",
    "nec fasc",
    "fournier",
    "fourniers",
    "out of proportion",
    "far worse than it looks",
    "worse than it looks",
    "crackling under the skin",
    "crackling skin",
    "skin crackling",
    "subcutaneous crepitus",
    "gas under the skin",
    "purple skin",
    "skin purple",
    "black skin",
    "skin black",
    "skin turning black",
    "skin turned black",
    "skin necrosis"
   ],
   "all": [
    [
     "cellulitis",
     "red spreading",
     "spreading redness",
     "red swollen leg",
     "red swollen foot",
     "red swollen arm",
     "red swollen hand",
     "red hot swollen skin"
    ],
    [
     "confused",
     "confusion",
     "drowsy",
     "drowsiness",
     "hypotension",
     "hypotensive",
     "low bp",
     "bp low",
     "in shock",
     "shock",
     "collapse",
     "collapsed",
     "cold extremities",
     "cold peripheries",
     "fast breathing",
     "tachypnoea",
     "septic",
     "sepsis",
     "blisters",
     "bullae",
     "dusky",
     "numb"
    ]
   ],
   "only": {
    "complaints": ["rash-itch", "vaginal-discharge"]
   },
   "sameAs": "cellulitis"
  },
  "ask": ["Pain far worse than it looks, very ill?", "In the days after varicella?"],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "Not in the same line as Ringer's lactate.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50 mg/kg IV 6-hourly",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "dose", "roundTo": 25}
    },
    "note": "First dose, then refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "7.5 mg/kg IV over 20 minutes, 8-hourly",
     "calc": {"mgPerKg": 7.5, "maxMg": 500, "per": "dose", "roundTo": 5, "perMl": 5}
    },
    "note": "Add it when the bowel may have burst.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "weights": {"rash-itch": 0.15, "snake-bite": 0.2, "animal-bite": 0.2}
 },
 "inside-itch": {
  "page": "generalised-pruritus",
  "name": "Pruritus of systemic disease",
  "short": "Pruritus of systemic disease",
  "ask": ["Jaundice, dark urine, pale stools?", "Tired, pale, losing weight, lymphadenopathy?", "Oedema, oliguria?"],
  "tests": [
   {"test": "lft", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "rft", "supports": "", "against": ""}
  ],
  "exam": ["general", "rash", "nodes", "abdomen"],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "All over 2 to 3 times a day, and within 3 minutes after a short lukewarm bath", "calc": null},
    "note": "Every day, also when the skin is clear. Little or no soap.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "First look again for scabies. Then liver, blood and kidney tests; refer if any is abnormal.",
  "weights": {"rash-itch": 0.3}
 },
 "forgotten-tampon": {
  "page": "vulvovaginitis-child",
  "name": "Vaginal foreign body",
  "short": "Vaginal foreign body",
  "ask": [
   "Foul or blood-stained discharge that comes back after each treatment?",
   "Age 3 to 8; toilet paper is the usual thing.",
   "Did she put it in, or did somebody else? Ask gently."
  ],
  "tests": [
   {"test": "vaginal-swab", "supports": "If pus or if it comes back", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Shows some of them", "against": "Does not exclude it"}
  ],
  "exam": ["general", "vulva", "abdomen"],
  "finds": [
   ["fbs-smell", 3],
   ["vulva-red", 1]
  ],
  "look": [
   {"sys": "repro", "text": "Frog legs on the carer's lap, or knees to chest: look only, no speculum"}
  ],
  "avoid": "A speculum or a finger inside; forceps in a frightened girl; course after course of antibiotics",
  "sources": ["guide"],
  "act": {
   "text": "A battery inside burns through within hours: refer now for removal asleep",
   "words": ["battery", "button battery"]
  },
  "treatment": [],
  "noFirstLineVerdict": "Seen at the opening and she is calm: wash out with warm saline through a soft fine tube. Otherwise refer for removal asleep. A battery: today.",
  "weights": {"vaginal-discharge": 1.3, "heavy-irregular-periods": 1.2}
 },
 "strep-vulva": {
  "page": "vulvovaginitis-child",
  "name": "Streptococcal vulvovaginitis",
  "short": "Streptococcal vulvovaginitis",
  "ask": [
   "Bright red, sore, sudden, with pus?",
   "Sore throat, scarlet fever or skin sores in the last weeks, in her or at home?",
   "Loose stools with blood before it? Shigella."
  ],
  "tests": [
   {"test": "vaginal-swab", "supports": "From the opening, with a thin moist swab", "against": ""},
   {"test": "throat-swab", "supports": "", "against": ""}
  ],
  "exam": ["general", "vulva", "mouth-ears", "skin"],
  "finds": [
   ["vulva-red", 3]
  ],
  "look": [
   {"sys": "repro", "text": "Beefy red with a sharp edge, also round the anus; pus"}
  ],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "50 mg/kg orally once daily for 10 days",
     "calc": {"mgPerKg": 50, "maxMg": 1000, "per": "day", "roundTo": 50, "perMl": 25}
    },
    "note": "For 10 days.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   }
  ],
  "weights": {"vaginal-discharge": 1, "heavy-irregular-periods": 0.4}
 },
 "thrush": {
  "page": "vulvovaginal-candidiasis",
  "name": "Candidal vulvovaginitis (rare before puberty)",
  "short": "Candidal vulvovaginitis",
  "ask": [
   "In nappies, on antibiotics or steroids?",
   "Thirst, passes a lot of urine, losing weight? Diabetes.",
   "None of these? Then it is probably not candidiasis."
  ],
  "tests": [
   {"test": "rbs", "supports": "Always, when out of nappies", "against": ""}
  ],
  "exam": ["general", "vulva", "mouth-ears", "growth"],
  "finds": [
   ["vulva-split", 2],
   ["vulva-red", 2]
  ],
  "avoid": "Pessaries; antifungal cream for every sore vulva",
  "sources": ["guide", "neml2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "On the outside twice a day for 7 days", "calc": null},
    "note": "No tablets or pessaries inside.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "weights": {"vaginal-discharge": 0.5}
 },
 "normal-discharge": {
  "page": "vulvovaginitis-child",
  "name": "Physiological discharge before menarche",
  "short": "Physiological discharge before menarche",
  "ask": [
   "Breast buds already? Menarche comes about 2 years after them.",
   "Clear or white, no smell, no itch, no blood?"
  ],
  "tests": [],
  "exam": ["general", "breasts", "vulva"],
  "finds": [
   ["breast-bud", 3],
   ["healthy", 2]
  ],
  "look": [
   {"sys": "repro", "text": "Clean, not red; breast buds present"}
  ],
  "often": "the vulva looks normal",
  "avoid": "Antibiotics, pessaries, douches",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Normal. Tell her and her mother that periods are near. Cotton underwear, water only.",
  "weights": {"vaginal-discharge": 1}
 },
 "sexual-assault": {
  "page": "child-abuse",
  "name": "Child sexual abuse",
  "short": "Suspected sexual abuse",
  "ask": [
   "Speak with her alone and with a trusted woman present: \"Has anyone touched you there, or hurt you?\" Once, calmly, in her own words.",
   "When was the last time? Under 72 hours matters most.",
   "New fears, bed wetting, talk or play about sex, pain on sitting?",
   "A normal examination does not rule it out."
  ],
  "tests": [
   {"test": "hiv-rapid", "supports": "", "against": ""},
   {"test": "syphilis", "supports": "", "against": ""},
   {"test": "hbsag", "supports": "", "against": ""},
   {"test": "vaginal-swab", "supports": "For gonorrhoea, chlamydia, trichomonas", "against": ""},
   {"test": "pregnancy-test", "supports": "From the first breast buds", "against": ""}
  ],
  "exam": ["general", "vulva", "skin", "mouth-ears"],
  "finds": [
   ["vulva-injury", 3],
   ["bruise-ages", 2],
   ["burn-cig", 2]
  ],
  "look": [
   {"sys": "repro", "text": "Look once, with the most senior person; draw and write it down"}
  ],
  "act": {
   "text": "Possible sexual abuse: keep her safe here, call the senior doctor and the One-Stop Crisis Centre now. Within 72 hours: HIV prevention, and samples before washing. The law asks you to report: police, or helpline 1098",
   "words": [
    "touched",
    "abuse",
    "abused",
    "sexual abuse",
    "assault",
    "bleeding from vagina",
    "sexually",
    "raped",
    "rape",
    "molested",
    "someone touched",
    "touched by",
    "uncle",
    "hurt by",
    "gonorrhoea"
   ]
  },
  "avoid": "Asking again and again; examining twice; facing the family with it alone; promising to keep it secret",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Believe her. Treat injuries, HIV prevention within 72 hours, infections, tetanus and hepatitis B, pregnancy prevention within 120 hours if she has begun puberty. She does not go home to an unsafe place.",
  "weights": {"vaginal-discharge": 0.9, "heavy-irregular-periods": 1.0}
 },
 "straddle-injury": {
  "page": "vulvovaginitis-child",
  "name": "Straddle injury",
  "short": "Straddle injury",
  "ask": [
   "Fell on a bicycle bar, fence or edge? Who saw it?",
   "Bruise in front and to one side fits a fall. A tear at the back or inside does not: think of abuse.",
   "Can she pass urine?"
  ],
  "tests": [
   {"test": "urine-re", "supports": "Blood", "against": ""}
  ],
  "exam": ["general", "vulva", "abdomen"],
  "finds": [
   ["vulva-injury", 3],
   ["bladder", 1]
  ],
  "look": [
   {"sys": "repro", "text": "Where is the bruise: front and side, or at the back?"}
  ],
  "act": {
   "text": "Injury with much bleeding, a tear inside, or she cannot pass urine: press with a clean pad, nil by mouth, refer today to be examined asleep",
   "words": [],
   "all": [
    ["fell on", "fell astride", "straddle", "bicycle", "cycle", "fence", "fall", "fell"],
    [
     "cannot pass urine",
     "not passing urine",
     "unable to pass urine",
     "heavy bleeding",
     "soaked",
     "bleeding a lot",
     "profuse bleeding"
    ]
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day, after food",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Only the 400 mg tablet is stocked: a quarter is 100 mg, a half 200 mg. Not if dry, bleeding, with kidney trouble, or while dengue is possible.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Small bruise, passes urine: cold cloth, pain relief, warm sitting baths, see again next day.",
  "weights": {"vaginal-discharge": 0.6, "heavy-irregular-periods": 0.9}
 },
 "urethral-prolapse": {
  "page": "vulvovaginitis-child",
  "name": "Urethral prolapse",
  "short": "Urethral prolapse",
  "ask": ["Spots of blood in the pants, no pain?", "A soft red ring round the urine opening?"],
  "tests": [
   {"test": "urine-re", "supports": "", "against": ""}
  ],
  "exam": ["general", "vulva"],
  "look": [
   {"sys": "repro", "text": "Red ring like a doughnut in front of the vagina, urine comes from its middle"}
  ],
  "often": "only the red ring is found",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Warm sitting baths twice a day; refer for the cream or a small operation. Black or very painful: today.",
  "weights": {"vaginal-discharge": 0.4, "heavy-irregular-periods": 0.7}
 },
 "joined-labia": {
  "page": "vulvovaginitis-child",
  "name": "Labial adhesion",
  "short": "Labial adhesion",
  "ask": ["Under 6 years, seen by the mother, no pain?", "Dribbles after passing urine? Urine infections?"],
  "tests": [
   {"test": "urine-re", "supports": "If burning", "against": ""}
  ],
  "exam": ["general", "vulva"],
  "look": [
   {"sys": "repro", "text": "A thin pale line in the middle; the opening for urine is seen"}
  ],
  "often": "only the thin line is found",
  "avoid": "Pulling them apart",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Harmless: opens by itself by puberty. Clean with water, grease with soft paraffin. Infections or a poor stream: refer.",
  "weights": {"vaginal-discharge": 0.5}
 },
 "lichen-sclerosus": {
  "page": "lichen-sclerosus",
  "ask": [
   "Itch and soreness for months, pain on passing stool, small bruises?",
   "White, thin, crinkled skin round vulva and anus like an 8?"
  ],
  "tests": [],
  "exam": ["general", "vulva", "skin"],
  "finds": [
   ["white-skin", 3],
   ["vulva-split", 1]
  ],
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "All over 2 to 3 times a day, and within 3 minutes after a short lukewarm bath", "calc": null},
    "note": "Every day, also when the skin is clear. Little or no soap.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "CLOBETASOL PROPIONATE",
    "formulation": "Clobetasol propionate 0.05% cream (15g) tube",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "After the specialist has seen her: a thin film on the white skin once a day for 4 weeks, then less",
     "calc": null
    },
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer to dermatology or gynaecology for the strong cream. Until then water only, and grease often. The small bruises can look like abuse.",
  "weights": {"vaginal-discharge": 0.4, "heavy-irregular-periods": 0.2}
 },
 "early-puberty": {
  "page": "puberty-disorders",
  "name": "Precocious puberty",
  "short": "Precocious puberty",
  "ask": [
   "Breasts, pubic hair or a period before 8 years?",
   "Growing much faster than her friends?",
   "Headache, poor vision, seizures? A brain cause.",
   "Eaten or used hormone tablets or creams?",
   "Milk-coffee spots with ragged edges?"
  ],
  "tests": [
   {"test": "xray-joint", "supports": "Left hand: bone age", "against": ""},
   {"test": "tsh", "supports": "", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Ovaries and uterus", "against": ""},
   {"test": "fsh-prolactin", "supports": "Referral level", "against": ""}
  ],
  "exam": ["general", "growth", "breasts", "vulva", "fundi", "abdomen"],
  "finds": [
   ["breast-bud", 3]
  ],
  "look": [
   {"sys": "general", "text": "Height against last year, breast buds, hair, milk-coffee spots"}
  ],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer within weeks: height chart, X-ray of the left hand. Under 6 years, a period, headache or poor vision: this week.",
  "weights": {"vaginal-discharge": 0.5, "heavy-irregular-periods": 1.2}
 },
 "diabetes": {
  "page": "dm-child",
  "name": "Diabetes mellitus",
  "short": "Diabetes mellitus",
  "ask": [
   "Thirst, polyuria, wets the bed again, losing weight?",
   "Vomits, abdominal pain, deep (Kussmaul) breathing? Ketoacidosis."
  ],
  "tests": [
   {"test": "rbs", "supports": "11 or more with these signs", "against": "Under 7.8"},
   {"test": "urine-ketones", "supports": "", "against": ""}
  ],
  "exam": ["general", "hydration", "growth", "vulva"],
  "act": {
   "text": "Thirst, polyuria and losing weight: sugar and ketones now, admit today",
   "words": ["high sugar", "rbs high"],
   "all": [
    [
     "thirst",
     "thirsty",
     "excessive thirst",
     "drinking a lot",
     "polyuria",
     "passing a lot of urine",
     "bed wetting"
    ],
    ["weight loss", "losing weight", "lost weight", "tired", "vomiting"]
   ]
  },
  "avoid": "Waiting for a fasting sample",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Sugar 11 or more with these signs: insulin in hospital, today.",
  "weights": {"vaginal-discharge": 0.4}
 },
 "genital-warts": {
  "page": "anogenital-warts",
  "name": "Anogenital warts",
  "short": "Anogenital warts",
  "ask": [
   "Since when? Mother with warts at the birth, warts on the child's own hands?",
   "From 3 years think of abuse first."
  ],
  "tests": [
   {"test": "hiv-rapid", "supports": "", "against": ""},
   {"test": "syphilis", "supports": "", "against": ""}
  ],
  "exam": ["general", "vulva", "skin", "mouth-ears"],
  "avoid": "Podophyllum paint in a child",
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Refer; ask about abuse with the senior doctor. Many go by themselves.",
  "weights": {"vaginal-discharge": 0.2}
 },
 "no-venom": {
  "page": "snakebite-adult",
  "sources": ["snakebite-bt2024", "who-snake2016", "stg2024", "koirala2018"],
  "ask": [
   "When was the bite, and how is the child now? Playing, eating, looking about?",
   "Where was it, and doing what? Asleep on the floor, in the south: krait.",
   "Was the snake seen by an adult, or is there a photo? A child's story or a name does not clear them.",
   "Tight band, cuts or paste on it?"
  ],
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "The only pain medicine at first.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "ANTI-SNAKE VENOM SERUM",
    "formulation": "Antisnake venom serum (Viper,cobra and krait) 10g dried powder for injection vial",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No antivenom while there are no signs of venom", "calc": null},
    "note": "It can cause a severe reaction, and the hospital may need it for the next patient.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "who-snake2016"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["snakebite-bt2024", "who-snake2016"]
   }
  ],
  "noFirstLineVerdict": "Nothing to give: watch for 24 hours. At a PHC, move early to a hospital with antivenom, while still well.",
  "weights": {"snake-bite": 3.0}
 },
 "pit-viper-bite": {
  "page": "snakebite-adult",
  "sources": ["snakebite-bt2024", "stg2024", "who-snake2016", "bijukchhe2025", "bhatt2020", "tshokey2025"],
  "act": {
   "text": "Blood that does not clot, or bleeding away from the bite: the venom is in the blood. IV fluids, no IM injection, antivenom centre now",
   "words": [
    "blood remains liquid",
    "blood remained liquid",
    "remains liquid",
    "remained liquid",
    "blood still liquid",
    "still liquid",
    "blood liquid",
    "blood not clotted",
    "blood not clotting",
    "blood does not clot",
    "blood doesn t clot",
    "blood did not clot",
    "blood didn t clot",
    "blood is not clotting",
    "blood was not clotted",
    "blood has not clotted",
    "blood not clot",
    "not clotted",
    "not clotting",
    "did not clot",
    "does not clot",
    "unclotted",
    "uncoagulated",
    "blood liquid at 20 minutes",
    "liquid blood",
    "no clot",
    "no clot formed",
    "clot not formed",
    "incoagulable",
    "incoagulable blood",
    "weak clot",
    "clot breaks",
    "coagulopathy",
    "vicc",
    "dic",
    "wbct positive",
    "wbct pos",
    "wbct abnormal",
    "wbct prolonged",
    "wbct failed",
    "wbct is positive",
    "wbct is pos",
    "wbct is abnormal",
    "wbct is prolonged",
    "wbct is failed",
    "wbct was positive",
    "wbct was pos",
    "wbct was abnormal",
    "wbct was prolonged",
    "wbct was failed",
    "20wbct positive",
    "20wbct pos",
    "20wbct abnormal",
    "20wbct prolonged",
    "20wbct failed",
    "20wbct is positive",
    "20wbct is pos",
    "20wbct is abnormal",
    "20wbct is prolonged",
    "20wbct is failed",
    "20wbct was positive",
    "20wbct was pos",
    "20wbct was abnormal",
    "20wbct was prolonged",
    "20wbct was failed",
    "clotting test positive",
    "clotting test pos",
    "clotting test abnormal",
    "clotting test prolonged",
    "clotting test failed",
    "clotting test is positive",
    "clotting test is pos",
    "clotting test is abnormal",
    "clotting test is prolonged",
    "clotting test is failed",
    "clotting test was positive",
    "clotting test was pos",
    "clotting test was abnormal",
    "clotting test was prolonged",
    "clotting test was failed",
    "inr 1 3",
    "inr 1 4",
    "inr 1 5",
    "inr 1 6",
    "inr 1 7",
    "inr 1 8",
    "inr 1 9",
    "inr 2",
    "inr 3",
    "inr 4",
    "inr 5",
    "inr 6",
    "inr 7",
    "inr 8",
    "inr 9",
    "inr 10",
    "inr 11",
    "inr 12",
    "inr 13",
    "inr 14",
    "inr 15",
    "inr 16",
    "inr 17",
    "inr 18",
    "inr 19",
    "inr 20",
    "inr high",
    "high inr",
    "raised inr",
    "inr raised",
    "inr prolonged",
    "prolonged inr",
    "inr not recordable",
    "inr unrecordable",
    "prolonged pt",
    "pt prolonged",
    "bleeding from gums",
    "bleeding from gum",
    "bleeding from nose",
    "bleeding from mouth",
    "bleeding from ear",
    "bleeding from ears",
    "bleeding from old wound",
    "bleeding from old wounds",
    "bleeding from cannula",
    "bleeding from cannula site",
    "bleeding from needle site",
    "bleeding from needle sites",
    "bleeding from iv site",
    "bleeding from injection site",
    "bleeding from injection sites",
    "bleeding from venepuncture site",
    "bleeding from venepuncture sites",
    "bleeding from all sites",
    "bleeding from urethra",
    "bleeding from rectum",
    "bleeding from vagina",
    "bleeding from the gums",
    "bleeding from the gum",
    "bleeding from the nose",
    "bleeding from the mouth",
    "bleeding from the ear",
    "bleeding from the ears",
    "bleeding from the old wound",
    "bleeding from the old wounds",
    "bleeding from the cannula",
    "bleeding from the cannula site",
    "bleeding from the needle site",
    "bleeding from the needle sites",
    "bleeding from the iv site",
    "bleeding from the injection site",
    "bleeding from the injection sites",
    "bleeding from the venepuncture site",
    "bleeding from the venepuncture sites",
    "bleeding from the all sites",
    "bleeding from the urethra",
    "bleeding from the rectum",
    "bleeding from the vagina",
    "oozing from gums",
    "oozing from gum",
    "oozing from nose",
    "oozing from mouth",
    "oozing from ear",
    "oozing from ears",
    "oozing from old wound",
    "oozing from old wounds",
    "oozing from cannula",
    "oozing from cannula site",
    "oozing from needle site",
    "oozing from needle sites",
    "oozing from iv site",
    "oozing from injection site",
    "oozing from injection sites",
    "oozing from venepuncture site",
    "oozing from venepuncture sites",
    "oozing from all sites",
    "oozing from urethra",
    "oozing from rectum",
    "oozing from vagina",
    "oozing from the gums",
    "oozing from the gum",
    "oozing from the nose",
    "oozing from the mouth",
    "oozing from the ear",
    "oozing from the ears",
    "oozing from the old wound",
    "oozing from the old wounds",
    "oozing from the cannula",
    "oozing from the cannula site",
    "oozing from the needle site",
    "oozing from the needle sites",
    "oozing from the iv site",
    "oozing from the injection site",
    "oozing from the injection sites",
    "oozing from the venepuncture site",
    "oozing from the venepuncture sites",
    "oozing from the all sites",
    "oozing from the urethra",
    "oozing from the rectum",
    "oozing from the vagina",
    "blood oozing from gums",
    "blood oozing from gum",
    "blood oozing from nose",
    "blood oozing from mouth",
    "blood oozing from ear",
    "blood oozing from ears",
    "blood oozing from old wound",
    "blood oozing from old wounds",
    "blood oozing from cannula",
    "blood oozing from cannula site",
    "blood oozing from needle site",
    "blood oozing from needle sites",
    "blood oozing from iv site",
    "blood oozing from injection site",
    "blood oozing from injection sites",
    "blood oozing from venepuncture site",
    "blood oozing from venepuncture sites",
    "blood oozing from all sites",
    "blood oozing from urethra",
    "blood oozing from rectum",
    "blood oozing from vagina",
    "blood oozing from the gums",
    "blood oozing from the gum",
    "blood oozing from the nose",
    "blood oozing from the mouth",
    "blood oozing from the ear",
    "blood oozing from the ears",
    "blood oozing from the old wound",
    "blood oozing from the old wounds",
    "blood oozing from the cannula",
    "blood oozing from the cannula site",
    "blood oozing from the needle site",
    "blood oozing from the needle sites",
    "blood oozing from the iv site",
    "blood oozing from the injection site",
    "blood oozing from the injection sites",
    "blood oozing from the venepuncture site",
    "blood oozing from the venepuncture sites",
    "blood oozing from the all sites",
    "blood oozing from the urethra",
    "blood oozing from the rectum",
    "blood oozing from the vagina",
    "oozing of blood from gums",
    "oozing of blood from gum",
    "oozing of blood from nose",
    "oozing of blood from mouth",
    "oozing of blood from ear",
    "oozing of blood from ears",
    "oozing of blood from old wound",
    "oozing of blood from old wounds",
    "oozing of blood from cannula",
    "oozing of blood from cannula site",
    "oozing of blood from needle site",
    "oozing of blood from needle sites",
    "oozing of blood from iv site",
    "oozing of blood from injection site",
    "oozing of blood from injection sites",
    "oozing of blood from venepuncture site",
    "oozing of blood from venepuncture sites",
    "oozing of blood from all sites",
    "oozing of blood from urethra",
    "oozing of blood from rectum",
    "oozing of blood from vagina",
    "oozing of blood from the gums",
    "oozing of blood from the gum",
    "oozing of blood from the nose",
    "oozing of blood from the mouth",
    "oozing of blood from the ear",
    "oozing of blood from the ears",
    "oozing of blood from the old wound",
    "oozing of blood from the old wounds",
    "oozing of blood from the cannula",
    "oozing of blood from the cannula site",
    "oozing of blood from the needle site",
    "oozing of blood from the needle sites",
    "oozing of blood from the iv site",
    "oozing of blood from the injection site",
    "oozing of blood from the injection sites",
    "oozing of blood from the venepuncture site",
    "oozing of blood from the venepuncture sites",
    "oozing of blood from the all sites",
    "oozing of blood from the urethra",
    "oozing of blood from the rectum",
    "oozing of blood from the vagina",
    "blood from gums",
    "blood from gum",
    "blood from nose",
    "blood from mouth",
    "blood from ear",
    "blood from ears",
    "blood from old wound",
    "blood from old wounds",
    "blood from cannula",
    "blood from cannula site",
    "blood from needle site",
    "blood from needle sites",
    "blood from iv site",
    "blood from injection site",
    "blood from injection sites",
    "blood from venepuncture site",
    "blood from venepuncture sites",
    "blood from all sites",
    "blood from urethra",
    "blood from rectum",
    "blood from vagina",
    "blood from the gums",
    "blood from the gum",
    "blood from the nose",
    "blood from the mouth",
    "blood from the ear",
    "blood from the ears",
    "blood from the old wound",
    "blood from the old wounds",
    "blood from the cannula",
    "blood from the cannula site",
    "blood from the needle site",
    "blood from the needle sites",
    "blood from the iv site",
    "blood from the injection site",
    "blood from the injection sites",
    "blood from the venepuncture site",
    "blood from the venepuncture sites",
    "blood from the all sites",
    "blood from the urethra",
    "blood from the rectum",
    "blood from the vagina",
    "bleeding gums",
    "bleeding gum",
    "bleeding nose",
    "bleeding in gums",
    "bleeding everywhere",
    "gum bleed",
    "gum bleeding",
    "gum bleeds",
    "gums bleed",
    "gums bleeding",
    "gums bleeds",
    "nose bleed",
    "nose bleeding",
    "nose bleeds",
    "mucosal bleed",
    "mucosal bleeding",
    "mucosal bleeds",
    "systemic bleed",
    "systemic bleeding",
    "systemic bleeds",
    "spontaneous bleed",
    "spontaneous bleeding",
    "spontaneous bleeds",
    "generalised bleed",
    "generalised bleeding",
    "generalised bleeds",
    "generalized bleed",
    "generalized bleeding",
    "generalized bleeds",
    "epistaxis",
    "gums are bleeding",
    "nose is bleeding",
    "bleeding per vagina",
    "bleeding pv",
    "pv bleeding",
    "vaginal bleeding",
    "blood in urine",
    "blood in the urine",
    "haematuria",
    "hematuria",
    "bloody urine",
    "vomiting blood",
    "vomited blood",
    "blood in vomit",
    "blood in the vomit",
    "haematemesis",
    "hematemesis",
    "coughing blood",
    "coughed blood",
    "blood in sputum",
    "haemoptysis",
    "hemoptysis",
    "black stool",
    "black stools",
    "melaena",
    "melena",
    "malena",
    "blood in stool",
    "blood in the stool",
    "bloody stool",
    "petechiae",
    "purpura",
    "spitting blood",
    "bleeding from bite not stopping",
    "bleeding from bite does not stop",
    "bleeding from bite is not stopping",
    "bleeding from bite continues",
    "bleeding from bite site not stopping",
    "bleeding from bite site does not stop",
    "bleeding from bite site is not stopping",
    "bleeding from bite site continues",
    "bleeding from wound not stopping",
    "bleeding from wound does not stop",
    "bleeding from wound is not stopping",
    "bleeding from wound continues",
    "bleeding from bite mark not stopping",
    "bleeding from bite mark does not stop",
    "bleeding from bite mark is not stopping",
    "bleeding from bite mark continues",
    "bleeding from bite marks not stopping",
    "bleeding from bite marks does not stop",
    "bleeding from bite marks is not stopping",
    "bleeding from bite marks continues",
    "bleeding from fang marks not stopping",
    "bleeding from fang marks does not stop",
    "bleeding from fang marks is not stopping",
    "bleeding from fang marks continues",
    "bleeding from puncture site not stopping",
    "bleeding from puncture site does not stop",
    "bleeding from puncture site is not stopping",
    "bleeding from puncture site continues",
    "bleeding from the bite not stopping",
    "bleeding from the bite does not stop",
    "bleeding from the bite is not stopping",
    "bleeding from the bite continues",
    "bleeding from the bite site not stopping",
    "bleeding from the bite site does not stop",
    "bleeding from the bite site is not stopping",
    "bleeding from the bite site continues",
    "bleeding from the wound not stopping",
    "bleeding from the wound does not stop",
    "bleeding from the wound is not stopping",
    "bleeding from the wound continues",
    "bleeding from the bite mark not stopping",
    "bleeding from the bite mark does not stop",
    "bleeding from the bite mark is not stopping",
    "bleeding from the bite mark continues",
    "bleeding from the bite marks not stopping",
    "bleeding from the bite marks does not stop",
    "bleeding from the bite marks is not stopping",
    "bleeding from the bite marks continues",
    "bleeding from the fang marks not stopping",
    "bleeding from the fang marks does not stop",
    "bleeding from the fang marks is not stopping",
    "bleeding from the fang marks continues",
    "bleeding from the puncture site not stopping",
    "bleeding from the puncture site does not stop",
    "bleeding from the puncture site is not stopping",
    "bleeding from the puncture site continues",
    "bleeding at bite not stopping",
    "bleeding at bite does not stop",
    "bleeding at bite is not stopping",
    "bleeding at bite continues",
    "bleeding at bite site not stopping",
    "bleeding at bite site does not stop",
    "bleeding at bite site is not stopping",
    "bleeding at bite site continues",
    "bleeding at wound not stopping",
    "bleeding at wound does not stop",
    "bleeding at wound is not stopping",
    "bleeding at wound continues",
    "bleeding at bite mark not stopping",
    "bleeding at bite mark does not stop",
    "bleeding at bite mark is not stopping",
    "bleeding at bite mark continues",
    "bleeding at bite marks not stopping",
    "bleeding at bite marks does not stop",
    "bleeding at bite marks is not stopping",
    "bleeding at bite marks continues",
    "bleeding at fang marks not stopping",
    "bleeding at fang marks does not stop",
    "bleeding at fang marks is not stopping",
    "bleeding at fang marks continues",
    "bleeding at puncture site not stopping",
    "bleeding at puncture site does not stop",
    "bleeding at puncture site is not stopping",
    "bleeding at puncture site continues",
    "bleeding at the bite not stopping",
    "bleeding at the bite does not stop",
    "bleeding at the bite is not stopping",
    "bleeding at the bite continues",
    "bleeding at the bite site not stopping",
    "bleeding at the bite site does not stop",
    "bleeding at the bite site is not stopping",
    "bleeding at the bite site continues",
    "bleeding at the wound not stopping",
    "bleeding at the wound does not stop",
    "bleeding at the wound is not stopping",
    "bleeding at the wound continues",
    "bleeding at the bite mark not stopping",
    "bleeding at the bite mark does not stop",
    "bleeding at the bite mark is not stopping",
    "bleeding at the bite mark continues",
    "bleeding at the bite marks not stopping",
    "bleeding at the bite marks does not stop",
    "bleeding at the bite marks is not stopping",
    "bleeding at the bite marks continues",
    "bleeding at the fang marks not stopping",
    "bleeding at the fang marks does not stop",
    "bleeding at the fang marks is not stopping",
    "bleeding at the fang marks continues",
    "bleeding at the puncture site not stopping",
    "bleeding at the puncture site does not stop",
    "bleeding at the puncture site is not stopping",
    "bleeding at the puncture site continues",
    "bleeding does not stop",
    "bleeding not stopping",
    "bleeding is not stopping",
    "still bleeding",
    "keeps bleeding",
    "persistent bleeding",
    "continuous bleeding",
    "bleeding continuously",
    "continues to bleed",
    "oozing of blood continuously",
    "heavy bleeding",
    "profuse bleeding",
    "bleeding profusely",
    "bleeding a lot",
    "low platelets",
    "platelets low",
    "thrombocytopenia"
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.005 mL/kg of 1 mg/mL under the skin, once, just before the antivenom",
     "calc": {"mgPerKg": 0.005, "maxMg": 0.25, "per": "dose", "roundTo": 0.01, "unit": "mL"}
    },
    "note": "At most 0.25 mL. Use a 1 mL insulin syringe. No antihistamine or steroid before it, no test dose. The full dose for anaphylaxis lies drawn up beside it.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "ANTI-SNAKE VENOM SERUM",
    "formulation": "Antisnake venom serum (Viper,cobra and krait) 10g dried powder for injection vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "10 vials, as for an adult, each mixed with 10 mL of water for injection, into saline, IV over 1 hour",
     "calc": null
    },
    "note": "Clotting test again after 6 hours: still no clot, 5 more vials, and so on, 30 at most. Still bleeding after 1 hour: 10 more. The same dose at every age: the snake gives a child as much venom as an adult. The 10 vials alone make 100 mL; add saline up to about 10 mL/kg more, at most 400 mL in all. Stay beside the child for at least 2 hours, adrenaline drawn up.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "stg2024", "who-snake2016"]
   },
   {
    "child": true,
    "formulary": "FRESH FROZEN PLASMA (FFP)",
    "formulation": "Fresh - frozen plasma",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "10 to 15 mL/kg IV over 30 to 60 minutes; the sum is for 10",
     "calc": {"mgPerKg": 10, "maxMg": 1000, "per": "dose", "roundTo": 10, "unit": "mL"}
    },
    "note": "Only after the antivenom, for bleeding that goes on. Regional hospitals.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "The only pain medicine at first.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["snakebite-bt2024", "who-snake2016"]
   }
  ],
  "noFirstLineVerdict": "Without antivenom here: splint, IV access, mark the swelling, and transfer now to a hospital that has it if the blood does not clot, there is bleeding, or the swelling runs.",
  "weights": {"snake-bite": 2.8}
 },
 "russells-viper-bite": {
  "page": "snakebite-adult",
  "sources": ["snakebite-bt2024", "stg2024", "who-snake2016"],
  "act": {
   "text": "Syncope, hypotension or irregular pulse after a bite: lie them flat, IV fluids, treat the shock, antivenom centre now",
   "words": [
    "bp 40",
    "bp 41",
    "bp 42",
    "bp 43",
    "bp 44",
    "bp 45",
    "bp 46",
    "bp 47",
    "bp 48",
    "bp 49",
    "bp 50",
    "bp 51",
    "bp 52",
    "bp 53",
    "bp 54",
    "bp 55",
    "bp 56",
    "bp 57",
    "bp 58",
    "bp 59",
    "bp 60",
    "bp 61",
    "bp 62",
    "bp 63",
    "bp 64",
    "bp 65",
    "bp 66",
    "bp 67",
    "bp 68",
    "bp 69",
    "bp 70",
    "bp 71",
    "bp 72",
    "bp 73",
    "bp 74",
    "bp 75",
    "bp 76",
    "bp 77",
    "bp 78",
    "bp 79",
    "bp 80",
    "bp 81",
    "bp 82",
    "bp 83",
    "bp 84",
    "bp 85",
    "bp 86",
    "bp 87",
    "bp 88",
    "bp 89",
    "low bp",
    "bp low",
    "bp is low",
    "hypotension",
    "hypotensive",
    "bp falling",
    "bp not recordable",
    "bp unrecordable",
    "unrecordable bp",
    "bp not measurable",
    "no recordable bp",
    "weak pulse",
    "pulse weak",
    "pulse not felt",
    "thready pulse",
    "pulse thready",
    "shock",
    "in shock",
    "fainted",
    "fainting",
    "faint",
    "fainting attack",
    "syncope",
    "collapsed",
    "collapse",
    "passed out",
    "blacked out",
    "blackout",
    "irregular pulse",
    "pulse irregular",
    "uneven pulse",
    "arrhythmia",
    "cold and clammy",
    "cold clammy",
    "cold sweaty",
    "abnormal ecg"
   ],
   "sameAs": "antivenom-reaction"
  },
  "treatment": [
   {
    "child": true,
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.005 mL/kg of 1 mg/mL under the skin, once, just before the antivenom",
     "calc": {"mgPerKg": 0.005, "maxMg": 0.25, "per": "dose", "roundTo": 0.01, "unit": "mL"}
    },
    "note": "At most 0.25 mL. Use a 1 mL insulin syringe. No antihistamine or steroid before it, no test dose. The full dose for anaphylaxis lies drawn up beside it.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "ANTI-SNAKE VENOM SERUM",
    "formulation": "Antisnake venom serum (Viper,cobra and krait) 10g dried powder for injection vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "10 vials, as for an adult, each mixed with 10 mL of water for injection, into saline, IV over 1 hour",
     "calc": null
    },
    "note": "Clotting test again after 6 hours: still no clot, 5 more vials, and so on, 30 at most. Still bleeding after 1 hour: 10 more. The same dose at every age: the snake gives a child as much venom as an adult. The 10 vials alone make 100 mL; add saline up to about 10 mL/kg more, at most 400 mL in all. Stay beside the child for at least 2 hours, adrenaline drawn up.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "stg2024", "who-snake2016"]
   },
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "FRESH FROZEN PLASMA (FFP)",
    "formulation": "Fresh - frozen plasma",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "10 to 15 mL/kg IV over 30 to 60 minutes; the sum is for 10",
     "calc": {"mgPerKg": 10, "maxMg": 1000, "per": "dose", "roundTo": 10, "unit": "mL"}
    },
    "note": "Only after the antivenom, for bleeding that goes on. Regional hospitals.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "The only pain medicine at first.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["snakebite-bt2024", "who-snake2016"]
   }
  ],
  "noFirstLineVerdict": "Without antivenom here: treat the shock with IV fluids, and transfer now to a hospital that has it. Kidneys failing: one with dialysis.",
  "weights": {"snake-bite": 1.8}
 },
 "cobra-bite": {
  "page": "snakebite-adult",
  "sources": ["snakebite-bt2024", "stg2024", "who-snake2016"],
  "act": {
   "text": "Swelling past the next joint in 24 hours, or over half the limb in 48: first look for a tight band, then antivenom centre now",
   "words": [
    "swelling above knee",
    "swelling above thigh",
    "swelling above hip",
    "swelling above groin",
    "swelling above elbow",
    "swelling above shoulder",
    "swelling above armpit",
    "swelling above axilla",
    "swelling above upper arm",
    "swelling above ankle",
    "swelling above wrist",
    "swelling above the knee",
    "swelling above the thigh",
    "swelling above the hip",
    "swelling above the groin",
    "swelling above the elbow",
    "swelling above the shoulder",
    "swelling above the armpit",
    "swelling above the axilla",
    "swelling above the upper arm",
    "swelling above the ankle",
    "swelling above the wrist",
    "swelling is above knee",
    "swelling is above thigh",
    "swelling is above hip",
    "swelling is above groin",
    "swelling is above elbow",
    "swelling is above shoulder",
    "swelling is above armpit",
    "swelling is above axilla",
    "swelling is above upper arm",
    "swelling is above ankle",
    "swelling is above wrist",
    "swelling is above the knee",
    "swelling is above the thigh",
    "swelling is above the hip",
    "swelling is above the groin",
    "swelling is above the elbow",
    "swelling is above the shoulder",
    "swelling is above the armpit",
    "swelling is above the axilla",
    "swelling is above the upper arm",
    "swelling is above the ankle",
    "swelling is above the wrist",
    "swelling now above knee",
    "swelling now above thigh",
    "swelling now above hip",
    "swelling now above groin",
    "swelling now above elbow",
    "swelling now above shoulder",
    "swelling now above armpit",
    "swelling now above axilla",
    "swelling now above upper arm",
    "swelling now above ankle",
    "swelling now above wrist",
    "swelling now above the knee",
    "swelling now above the thigh",
    "swelling now above the hip",
    "swelling now above the groin",
    "swelling now above the elbow",
    "swelling now above the shoulder",
    "swelling now above the armpit",
    "swelling now above the axilla",
    "swelling now above the upper arm",
    "swelling now above the ankle",
    "swelling now above the wrist",
    "swelling has gone above knee",
    "swelling has gone above thigh",
    "swelling has gone above hip",
    "swelling has gone above groin",
    "swelling has gone above elbow",
    "swelling has gone above shoulder",
    "swelling has gone above armpit",
    "swelling has gone above axilla",
    "swelling has gone above upper arm",
    "swelling has gone above ankle",
    "swelling has gone above wrist",
    "swelling has gone above the knee",
    "swelling has gone above the thigh",
    "swelling has gone above the hip",
    "swelling has gone above the groin",
    "swelling has gone above the elbow",
    "swelling has gone above the shoulder",
    "swelling has gone above the armpit",
    "swelling has gone above the axilla",
    "swelling has gone above the upper arm",
    "swelling has gone above the ankle",
    "swelling has gone above the wrist",
    "swollen above knee",
    "swollen above thigh",
    "swollen above hip",
    "swollen above groin",
    "swollen above elbow",
    "swollen above shoulder",
    "swollen above armpit",
    "swollen above axilla",
    "swollen above upper arm",
    "swollen above ankle",
    "swollen above wrist",
    "swollen above the knee",
    "swollen above the thigh",
    "swollen above the hip",
    "swollen above the groin",
    "swollen above the elbow",
    "swollen above the shoulder",
    "swollen above the armpit",
    "swollen above the axilla",
    "swollen above the upper arm",
    "swollen above the ankle",
    "swollen above the wrist",
    "swelling to knee",
    "swelling to thigh",
    "swelling to hip",
    "swelling to groin",
    "swelling to elbow",
    "swelling to shoulder",
    "swelling to armpit",
    "swelling to axilla",
    "swelling to upper arm",
    "swelling to the knee",
    "swelling to the thigh",
    "swelling to the hip",
    "swelling to the groin",
    "swelling to the elbow",
    "swelling to the shoulder",
    "swelling to the armpit",
    "swelling to the axilla",
    "swelling to the upper arm",
    "swollen to knee",
    "swollen to thigh",
    "swollen to hip",
    "swollen to groin",
    "swollen to elbow",
    "swollen to shoulder",
    "swollen to armpit",
    "swollen to axilla",
    "swollen to upper arm",
    "swollen to the knee",
    "swollen to the thigh",
    "swollen to the hip",
    "swollen to the groin",
    "swollen to the elbow",
    "swollen to the shoulder",
    "swollen to the armpit",
    "swollen to the axilla",
    "swollen to the upper arm",
    "swelling spreading fast",
    "swelling spreading quickly",
    "swelling spreading rapidly",
    "swelling increasing rapidly",
    "swelling increasing fast",
    "swelling progressing fast",
    "swelling progressing rapidly",
    "swelling spreading up",
    "swelling going up",
    "swelling is spreading fast",
    "swelling is spreading quickly",
    "swelling is spreading rapidly",
    "swelling is increasing rapidly",
    "swelling is increasing fast",
    "swelling is progressing fast",
    "swelling is progressing rapidly",
    "swelling is spreading up",
    "swelling is going up",
    "swelling has spreading fast",
    "swelling has spreading quickly",
    "swelling has spreading rapidly",
    "swelling has increasing rapidly",
    "swelling has increasing fast",
    "swelling has progressing fast",
    "swelling has progressing rapidly",
    "swelling has spreading up",
    "swelling has going up",
    "whole leg swollen",
    "whole leg is swollen",
    "whole arm swollen",
    "whole arm is swollen",
    "whole limb swollen",
    "whole limb is swollen",
    "whole lower limb swollen",
    "whole lower limb is swollen",
    "whole upper limb swollen",
    "whole upper limb is swollen",
    "entire leg swollen",
    "entire leg is swollen",
    "entire arm swollen",
    "entire arm is swollen",
    "entire limb swollen",
    "entire limb is swollen",
    "entire lower limb swollen",
    "entire lower limb is swollen",
    "entire upper limb swollen",
    "entire upper limb is swollen",
    "full leg swollen",
    "full leg is swollen",
    "full arm swollen",
    "full arm is swollen",
    "full limb swollen",
    "full limb is swollen",
    "full lower limb swollen",
    "full lower limb is swollen",
    "full upper limb swollen",
    "full upper limb is swollen",
    "more than half the leg swollen",
    "more than half the leg is swollen",
    "more than half the arm swollen",
    "more than half the arm is swollen",
    "more than half the limb swollen",
    "more than half the limb is swollen",
    "more than half the lower limb swollen",
    "more than half the lower limb is swollen",
    "more than half the upper limb swollen",
    "more than half the upper limb is swollen",
    "more than half of the leg swollen",
    "more than half of the leg is swollen",
    "more than half of the arm swollen",
    "more than half of the arm is swollen",
    "more than half of the limb swollen",
    "more than half of the limb is swollen",
    "more than half of the lower limb swollen",
    "more than half of the lower limb is swollen",
    "more than half of the upper limb swollen",
    "more than half of the upper limb is swollen",
    "half the leg swollen",
    "half the leg is swollen",
    "half the arm swollen",
    "half the arm is swollen",
    "half the limb swollen",
    "half the limb is swollen",
    "half the lower limb swollen",
    "half the lower limb is swollen",
    "half the upper limb swollen",
    "half the upper limb is swollen",
    "swelling of whole leg",
    "swelling of whole arm",
    "swelling of whole limb",
    "swelling of entire leg",
    "swelling of entire arm",
    "swelling of entire limb",
    "swelling of the whole leg",
    "swelling of the whole arm",
    "swelling of the whole limb",
    "swelling of the entire leg",
    "swelling of the entire arm",
    "swelling of the entire limb",
    "rapidly spreading swelling",
    "rapid swelling",
    "rapidly progressing swelling"
   ],
   "all": [
    ["swelling", "swollen", "swelled", "swells"],
    [
     "past knee",
     "past thigh",
     "past hip",
     "past groin",
     "past elbow",
     "past shoulder",
     "past armpit",
     "past axilla",
     "past upper arm",
     "past the knee",
     "past the thigh",
     "past the hip",
     "past the groin",
     "past the elbow",
     "past the shoulder",
     "past the armpit",
     "past the axilla",
     "past the upper arm",
     "beyond knee",
     "beyond thigh",
     "beyond hip",
     "beyond groin",
     "beyond elbow",
     "beyond shoulder",
     "beyond armpit",
     "beyond axilla",
     "beyond upper arm",
     "beyond the knee",
     "beyond the thigh",
     "beyond the hip",
     "beyond the groin",
     "beyond the elbow",
     "beyond the shoulder",
     "beyond the armpit",
     "beyond the axilla",
     "beyond the upper arm",
     "crossed knee",
     "crossed thigh",
     "crossed hip",
     "crossed groin",
     "crossed elbow",
     "crossed shoulder",
     "crossed armpit",
     "crossed axilla",
     "crossed upper arm",
     "crossed the knee",
     "crossed the thigh",
     "crossed the hip",
     "crossed the groin",
     "crossed the elbow",
     "crossed the shoulder",
     "crossed the armpit",
     "crossed the axilla",
     "crossed the upper arm",
     "crossing knee",
     "crossing thigh",
     "crossing hip",
     "crossing groin",
     "crossing elbow",
     "crossing shoulder",
     "crossing armpit",
     "crossing axilla",
     "crossing upper arm",
     "crossing the knee",
     "crossing the thigh",
     "crossing the hip",
     "crossing the groin",
     "crossing the elbow",
     "crossing the shoulder",
     "crossing the armpit",
     "crossing the axilla",
     "crossing the upper arm",
     "upto knee",
     "upto thigh",
     "upto hip",
     "upto groin",
     "upto elbow",
     "upto shoulder",
     "upto armpit",
     "upto axilla",
     "upto upper arm",
     "upto the knee",
     "upto the thigh",
     "upto the hip",
     "upto the groin",
     "upto the elbow",
     "upto the shoulder",
     "upto the armpit",
     "upto the axilla",
     "upto the upper arm",
     "up to knee",
     "up to thigh",
     "up to hip",
     "up to groin",
     "up to elbow",
     "up to shoulder",
     "up to armpit",
     "up to axilla",
     "up to upper arm",
     "up to the knee",
     "up to the thigh",
     "up to the hip",
     "up to the groin",
     "up to the elbow",
     "up to the shoulder",
     "up to the armpit",
     "up to the axilla",
     "up to the upper arm",
     "till knee",
     "till thigh",
     "till hip",
     "till groin",
     "till elbow",
     "till shoulder",
     "till armpit",
     "till axilla",
     "till upper arm",
     "till the knee",
     "till the thigh",
     "till the hip",
     "till the groin",
     "till the elbow",
     "till the shoulder",
     "till the armpit",
     "till the axilla",
     "till the upper arm",
     "reaching knee",
     "reaching thigh",
     "reaching hip",
     "reaching groin",
     "reaching elbow",
     "reaching shoulder",
     "reaching armpit",
     "reaching axilla",
     "reaching upper arm",
     "reaching the knee",
     "reaching the thigh",
     "reaching the hip",
     "reaching the groin",
     "reaching the elbow",
     "reaching the shoulder",
     "reaching the armpit",
     "reaching the axilla",
     "reaching the upper arm",
     "reached knee",
     "reached thigh",
     "reached hip",
     "reached groin",
     "reached elbow",
     "reached shoulder",
     "reached armpit",
     "reached axilla",
     "reached upper arm",
     "reached the knee",
     "reached the thigh",
     "reached the hip",
     "reached the groin",
     "reached the elbow",
     "reached the shoulder",
     "reached the armpit",
     "reached the axilla",
     "reached the upper arm",
     "extending to knee",
     "extending to thigh",
     "extending to hip",
     "extending to groin",
     "extending to elbow",
     "extending to shoulder",
     "extending to armpit",
     "extending to axilla",
     "extending to upper arm",
     "extending to the knee",
     "extending to the thigh",
     "extending to the hip",
     "extending to the groin",
     "extending to the elbow",
     "extending to the shoulder",
     "extending to the armpit",
     "extending to the axilla",
     "extending to the upper arm",
     "extended to knee",
     "extended to thigh",
     "extended to hip",
     "extended to groin",
     "extended to elbow",
     "extended to shoulder",
     "extended to armpit",
     "extended to axilla",
     "extended to upper arm",
     "extended to the knee",
     "extended to the thigh",
     "extended to the hip",
     "extended to the groin",
     "extended to the elbow",
     "extended to the shoulder",
     "extended to the armpit",
     "extended to the axilla",
     "extended to the upper arm",
     "extends to knee",
     "extends to thigh",
     "extends to hip",
     "extends to groin",
     "extends to elbow",
     "extends to shoulder",
     "extends to armpit",
     "extends to axilla",
     "extends to upper arm",
     "extends to the knee",
     "extends to the thigh",
     "extends to the hip",
     "extends to the groin",
     "extends to the elbow",
     "extends to the shoulder",
     "extends to the armpit",
     "extends to the axilla",
     "extends to the upper arm",
     "spread to knee",
     "spread to thigh",
     "spread to hip",
     "spread to groin",
     "spread to elbow",
     "spread to shoulder",
     "spread to armpit",
     "spread to axilla",
     "spread to upper arm",
     "spread to the knee",
     "spread to the thigh",
     "spread to the hip",
     "spread to the groin",
     "spread to the elbow",
     "spread to the shoulder",
     "spread to the armpit",
     "spread to the axilla",
     "spread to the upper arm",
     "spreading to knee",
     "spreading to thigh",
     "spreading to hip",
     "spreading to groin",
     "spreading to elbow",
     "spreading to shoulder",
     "spreading to armpit",
     "spreading to axilla",
     "spreading to upper arm",
     "spreading to the knee",
     "spreading to the thigh",
     "spreading to the hip",
     "spreading to the groin",
     "spreading to the elbow",
     "spreading to the shoulder",
     "spreading to the armpit",
     "spreading to the axilla",
     "spreading to the upper arm",
     "past ankle",
     "past wrist",
     "past the ankle",
     "past the wrist",
     "beyond ankle",
     "beyond wrist",
     "beyond the ankle",
     "beyond the wrist",
     "crossed ankle",
     "crossed wrist",
     "crossed the ankle",
     "crossed the wrist",
     "crossing ankle",
     "crossing wrist",
     "crossing the ankle",
     "crossing the wrist"
    ]
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.005 mL/kg of 1 mg/mL under the skin, once, just before the antivenom",
     "calc": {"mgPerKg": 0.005, "maxMg": 0.25, "per": "dose", "roundTo": 0.01, "unit": "mL"}
    },
    "note": "At most 0.25 mL. Use a 1 mL insulin syringe. No antihistamine or steroid before it, no test dose. The full dose for anaphylaxis lies drawn up beside it.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "ANTI-SNAKE VENOM SERUM",
    "formulation": "Antisnake venom serum (Viper,cobra and krait) 10g dried powder for injection vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "10 vials, as for an adult, each mixed with 10 mL of water for injection, into saline, IV over 1 hour",
     "calc": null
    },
    "note": "Worse over the next 2 hours: 10 more vials, 20 at most. More does not undo a paralysis: the breathing has to be supported. The same dose at every age: the snake gives a child as much venom as an adult. The 10 vials alone make 100 mL; add saline up to about 10 mL/kg more, at most 400 mL in all. Stay beside the child for at least 2 hours, adrenaline drawn up.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "stg2024", "who-snake2016"]
   },
   {
    "child": true,
    "formulary": "ATROPINE SULPHATE",
    "formulation": "Atropine sulphate 0.6mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.02 mg/kg IV, just before the first neostigmine",
     "calc": {"mgPerKg": 0.02, "maxMg": 0.6, "per": "dose", "roundTo": 0.02, "perMl": 0.6}
    },
    "note": "Only together with neostigmine.",
    "link": "#/drug/atropine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "NEOSTIGMINE",
    "formulation": "Neostigmine 0.5mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.025 to 0.04 mg/kg IV or IM every 30 minutes; the sum is for 0.025",
     "calc": {"mgPerKg": 0.025, "maxMg": 0.5, "per": "dose", "roundTo": 0.05, "perMl": 0.5}
    },
    "note": "After atropine. Stop if there is no gain after 3 doses: probably a krait. Better: 0.01 to 0.04 mg/kg every 2 to 4 hours. Stocked at the regional hospitals and where there is a theatre.",
    "link": "#/drug/neostigmine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "By mask or nasal prongs; bag and mask when the breathing weakens", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "stg2024"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "The only pain medicine at first.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["snakebite-bt2024", "who-snake2016"]
   }
  ],
  "noFirstLineVerdict": "Without antivenom here: support the breathing with a bag and mask, nil by mouth, and transfer now to a hospital that has it.",
  "weights": {"snake-bite": 2.1}
 },
 "unknown-biter": {
  "page": "snakebite-adult",
  "sources": ["snakebite-bt2024", "who-snake2016", "guide"],
  "ask": [
   "Woke at night crying, with a mark or none? A bed on the floor?",
   "How is the child now: eyelids, abdomen, swelling, bleeding, swallowing?",
   "Could it be a dog, cat, bat, monkey or another wild animal? Then rabies.",
   "One mark, two, a line, or many?"
  ],
  "act": {
   "text": "A bad headache, drowsy, a seizure or hemiparesis after a bite: intracranial haemorrhage until shown otherwise. Airway, clotting test, antivenom centre now",
   "words": [
    "gcs 3",
    "gcs 4",
    "gcs 5",
    "gcs 6",
    "gcs 7",
    "gcs 8",
    "gcs 9",
    "gcs 10",
    "gcs 11",
    "gcs 12",
    "gcs 13",
    "severe headache",
    "bad headache",
    "sudden headache",
    "headache severe",
    "worst headache",
    "headache and vomiting",
    "drowsy",
    "drowsiness",
    "confused",
    "confusion",
    "unconscious",
    "unresponsive",
    "not responding",
    "comatose",
    "coma",
    "altered sensorium",
    "altered consciousness",
    "low gcs",
    "had a fit",
    "fits",
    "seizure",
    "seizures",
    "convulsion",
    "convulsions",
    "convulsed",
    "one side weak",
    "weakness of one side",
    "one sided weakness",
    "hemiparesis",
    "hemiplegia",
    "facial deviation",
    "unequal pupils",
    "weakness of right side",
    "weakness of right half",
    "weakness of right side of body",
    "weakness of right side of the body",
    "weakness of left side",
    "weakness of left half",
    "weakness of left side of body",
    "weakness of left side of the body",
    "weakness of the right side",
    "weakness of the right half",
    "weakness of the right side of body",
    "weakness of the right side of the body",
    "weakness of the left side",
    "weakness of the left half",
    "weakness of the left side of body",
    "weakness of the left side of the body",
    "weakness in right side",
    "weakness in right half",
    "weakness in right side of body",
    "weakness in right side of the body",
    "weakness in left side",
    "weakness in left half",
    "weakness in left side of body",
    "weakness in left side of the body",
    "weakness in the right side",
    "weakness in the right half",
    "weakness in the right side of body",
    "weakness in the right side of the body",
    "weakness in the left side",
    "weakness in the left half",
    "weakness in the left side of body",
    "weakness in the left side of the body",
    "right sided weakness",
    "right side weakness",
    "right side weak",
    "left sided weakness",
    "left side weakness",
    "left side weak"
   ],
   "only": {
    "complaints": ["snake-bite"]
   }
  },
  "treatment": [
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "The only pain medicine at first.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.1 mL intradermally at 2 places on days 0, 3 and 7",
     "calc": {
      "ageBands": [
       {"to": 24, "text": "front outer side of both thighs"},
       {"from": 24, "text": "both upper arms"}
      ]
     }
    },
    "note": "When a dog, cat, bat, monkey or wild animal cannot be ruled out.",
    "link": "#/drug/rabies_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "ANTI-SNAKE VENOM SERUM",
    "formulation": "Antisnake venom serum (Viper,cobra and krait) 10g dried powder for injection vial",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No antivenom while there are no signs of venom", "calc": null},
    "note": "It can cause a severe reaction, and the hospital may need it for the next patient.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "who-snake2016"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["snakebite-bt2024", "who-snake2016"]
   }
  ],
  "noFirstLineVerdict": "Treat as a snake bite: watch for 24 hours in a hospital with antivenom.",
  "weights": {"snake-bite": 1.2, "animal-bite": 0.2}
 },
 "antivenom-reaction": {
  "page": "anaphylaxis-adult",
  "sources": ["snakebite-bt2024", "stg2024", "who-snake2016"],
  "act": {
   "text": "Urticaria, wheeze, vomiting or hypotension while antivenom runs: stop the infusion and treat as anaphylaxis (see Treatment). Start again slowly once it has settled",
   "words": ["antivenom reaction", "asv reaction", "anaphylaxis to antivenom", "anaphylaxis to asv"],
   "all": [
    [
     "during antivenom",
     "during anti venom",
     "during asv",
     "during antisnake venom",
     "during anti snake venom",
     "during antivenin",
     "during the antivenom",
     "during the anti venom",
     "during the asv",
     "during the antisnake venom",
     "during the anti snake venom",
     "during the antivenin",
     "while on antivenom",
     "while on anti venom",
     "while on asv",
     "while on antisnake venom",
     "while on anti snake venom",
     "while on antivenin",
     "while on the antivenom",
     "while on the anti venom",
     "while on the asv",
     "while on the antisnake venom",
     "while on the anti snake venom",
     "while on the antivenin",
     "while antivenom",
     "while anti venom",
     "while asv",
     "while antisnake venom",
     "while anti snake venom",
     "while antivenin",
     "while the antivenom",
     "while the anti venom",
     "while the asv",
     "while the antisnake venom",
     "while the anti snake venom",
     "while the antivenin",
     "with antivenom",
     "with anti venom",
     "with asv",
     "with antisnake venom",
     "with anti snake venom",
     "with antivenin",
     "with the antivenom",
     "with the anti venom",
     "with the asv",
     "with the antisnake venom",
     "with the anti snake venom",
     "with the antivenin",
     "after starting antivenom",
     "after starting anti venom",
     "after starting asv",
     "after starting antisnake venom",
     "after starting anti snake venom",
     "after starting antivenin",
     "after starting the antivenom",
     "after starting the anti venom",
     "after starting the asv",
     "after starting the antisnake venom",
     "after starting the anti snake venom",
     "after starting the antivenin",
     "after start of antivenom",
     "after start of anti venom",
     "after start of asv",
     "after start of antisnake venom",
     "after start of anti snake venom",
     "after start of antivenin",
     "after start of the antivenom",
     "after start of the anti venom",
     "after start of the asv",
     "after start of the antisnake venom",
     "after start of the anti snake venom",
     "after start of the antivenin",
     "soon after antivenom",
     "soon after anti venom",
     "soon after asv",
     "soon after antisnake venom",
     "soon after anti snake venom",
     "soon after antivenin",
     "soon after the antivenom",
     "soon after the anti venom",
     "soon after the asv",
     "soon after the antisnake venom",
     "soon after the anti snake venom",
     "soon after the antivenin",
     "minutes after antivenom",
     "minutes after anti venom",
     "minutes after asv",
     "minutes after antisnake venom",
     "minutes after anti snake venom",
     "minutes after antivenin",
     "minutes after the antivenom",
     "minutes after the anti venom",
     "minutes after the asv",
     "minutes after the antisnake venom",
     "minutes after the anti snake venom",
     "minutes after the antivenin",
     "on antivenom",
     "on anti venom",
     "on asv",
     "on antisnake venom",
     "on anti snake venom",
     "on antivenin",
     "on the antivenom",
     "on the anti venom",
     "on the asv",
     "on the antisnake venom",
     "on the anti snake venom",
     "on the antivenin",
     "after antivenom",
     "after anti venom",
     "after asv",
     "after antisnake venom",
     "after anti snake venom",
     "after antivenin",
     "after the antivenom",
     "after the anti venom",
     "after the asv",
     "after the antisnake venom",
     "after the anti snake venom",
     "after the antivenin",
     "antivenom running",
     "antivenom is running",
     "antivenom drip",
     "antivenom reaction",
     "antivenom infusion",
     "antivenom going on",
     "antivenom started",
     "anti venom running",
     "anti venom is running",
     "anti venom drip",
     "anti venom reaction",
     "anti venom infusion",
     "anti venom going on",
     "anti venom started",
     "asv running",
     "asv is running",
     "asv drip",
     "asv reaction",
     "asv infusion",
     "asv going on",
     "asv started",
     "antisnake venom running",
     "antisnake venom is running",
     "antisnake venom drip",
     "antisnake venom reaction",
     "antisnake venom infusion",
     "antisnake venom going on",
     "antisnake venom started",
     "anti snake venom running",
     "anti snake venom is running",
     "anti snake venom drip",
     "anti snake venom reaction",
     "anti snake venom infusion",
     "anti snake venom going on",
     "anti snake venom started",
     "antivenin running",
     "antivenin is running",
     "antivenin drip",
     "antivenin reaction",
     "antivenin infusion",
     "antivenin going on",
     "antivenin started",
     "reaction to antivenom",
     "reaction to anti venom",
     "reaction to asv",
     "reaction to antisnake venom",
     "reaction to anti snake venom",
     "reaction to antivenin",
     "reaction to the antivenom",
     "reaction to the anti venom",
     "reaction to the asv",
     "reaction to the antisnake venom",
     "reaction to the anti snake venom",
     "reaction to the antivenin",
     "reaction with antivenom",
     "reaction with anti venom",
     "reaction with asv",
     "reaction with antisnake venom",
     "reaction with anti snake venom",
     "reaction with antivenin",
     "reaction with the antivenom",
     "reaction with the anti venom",
     "reaction with the asv",
     "reaction with the antisnake venom",
     "reaction with the anti snake venom",
     "reaction with the antivenin",
     "reaction after antivenom",
     "reaction after anti venom",
     "reaction after asv",
     "reaction after antisnake venom",
     "reaction after anti snake venom",
     "reaction after antivenin",
     "reaction after the antivenom",
     "reaction after the anti venom",
     "reaction after the asv",
     "reaction after the antisnake venom",
     "reaction after the anti snake venom",
     "reaction after the antivenin"
    ],
    [
     "hives",
     "urticaria",
     "wheeze",
     "wheezing",
     "itching",
     "itchy",
     "itching all over",
     "swollen face",
     "face swollen",
     "facial swelling",
     "swollen lips",
     "lips swollen",
     "swollen tongue",
     "tongue swollen",
     "stridor",
     "noisy breathing",
     "tight throat",
     "throat tight",
     "anaphylaxis",
     "rash",
     "vomiting",
     "vomited",
     "cough",
     "reaction",
     "bp 40",
     "bp 41",
     "bp 42",
     "bp 43",
     "bp 44",
     "bp 45",
     "bp 46",
     "bp 47",
     "bp 48",
     "bp 49",
     "bp 50",
     "bp 51",
     "bp 52",
     "bp 53",
     "bp 54",
     "bp 55",
     "bp 56",
     "bp 57",
     "bp 58",
     "bp 59",
     "bp 60",
     "bp 61",
     "bp 62",
     "bp 63",
     "bp 64",
     "bp 65",
     "bp 66",
     "bp 67",
     "bp 68",
     "bp 69",
     "bp 70",
     "bp 71",
     "bp 72",
     "bp 73",
     "bp 74",
     "bp 75",
     "bp 76",
     "bp 77",
     "bp 78",
     "bp 79",
     "bp 80",
     "bp 81",
     "bp 82",
     "bp 83",
     "bp 84",
     "bp 85",
     "bp 86",
     "bp 87",
     "bp 88",
     "bp 89",
     "low bp",
     "bp low",
     "bp is low",
     "hypotension",
     "hypotensive",
     "bp falling",
     "bp not recordable",
     "bp unrecordable",
     "unrecordable bp",
     "bp not measurable",
     "no recordable bp",
     "weak pulse",
     "pulse weak",
     "pulse not felt",
     "thready pulse",
     "pulse thready",
     "fainted",
     "collapsed",
     "breathless",
     "difficulty breathing"
    ]
   ],
   "unless": [
    "serum sickness",
    "joint pain",
    "joint pains",
    "days after antivenom",
    "days after asv",
    "week after antivenom",
    "week after asv",
    "weeks after antivenom",
    "days after the antivenom",
    "one week after antivenom",
    "antivenom reaction last year",
    "antivenom reaction before",
    "antivenom reaction in the past",
    "antivenom reaction years ago",
    "antivenom reaction year ago",
    "antivenom reaction earlier",
    "antivenom reaction previously",
    "anti venom reaction last year",
    "anti venom reaction before",
    "anti venom reaction in the past",
    "anti venom reaction years ago",
    "anti venom reaction year ago",
    "anti venom reaction earlier",
    "anti venom reaction previously",
    "asv reaction last year",
    "asv reaction before",
    "asv reaction in the past",
    "asv reaction years ago",
    "asv reaction year ago",
    "asv reaction earlier",
    "asv reaction previously",
    "antisnake venom reaction last year",
    "antisnake venom reaction before",
    "antisnake venom reaction in the past",
    "antisnake venom reaction years ago",
    "antisnake venom reaction year ago",
    "antisnake venom reaction earlier",
    "antisnake venom reaction previously",
    "anti snake venom reaction last year",
    "anti snake venom reaction before",
    "anti snake venom reaction in the past",
    "anti snake venom reaction years ago",
    "anti snake venom reaction year ago",
    "anti snake venom reaction earlier",
    "anti snake venom reaction previously",
    "antivenin reaction last year",
    "antivenin reaction before",
    "antivenin reaction in the past",
    "antivenin reaction years ago",
    "antivenin reaction year ago",
    "antivenin reaction earlier",
    "antivenin reaction previously",
    "reaction to antivenom last year",
    "reaction to antivenom before",
    "reaction to antivenom in the past",
    "reaction to antivenom years ago",
    "reaction to antivenom year ago",
    "reaction to antivenom earlier",
    "reaction to antivenom previously",
    "reaction to anti venom last year",
    "reaction to anti venom before",
    "reaction to anti venom in the past",
    "reaction to anti venom years ago",
    "reaction to anti venom year ago",
    "reaction to anti venom earlier",
    "reaction to anti venom previously",
    "reaction to asv last year",
    "reaction to asv before",
    "reaction to asv in the past",
    "reaction to asv years ago",
    "reaction to asv year ago",
    "reaction to asv earlier",
    "reaction to asv previously",
    "reaction to antisnake venom last year",
    "reaction to antisnake venom before",
    "reaction to antisnake venom in the past",
    "reaction to antisnake venom years ago",
    "reaction to antisnake venom year ago",
    "reaction to antisnake venom earlier",
    "reaction to antisnake venom previously",
    "reaction to anti snake venom last year",
    "reaction to anti snake venom before",
    "reaction to anti snake venom in the past",
    "reaction to anti snake venom years ago",
    "reaction to anti snake venom year ago",
    "reaction to anti snake venom earlier",
    "reaction to anti snake venom previously",
    "reaction to antivenin last year",
    "reaction to antivenin before",
    "reaction to antivenin in the past",
    "reaction to antivenin years ago",
    "reaction to antivenin year ago",
    "reaction to antivenin earlier",
    "reaction to antivenin previously",
    "reaction with antivenom last year",
    "reaction with antivenom before",
    "reaction with antivenom in the past",
    "reaction with antivenom years ago",
    "reaction with antivenom year ago",
    "reaction with antivenom earlier",
    "reaction with antivenom previously",
    "reaction with anti venom last year",
    "reaction with anti venom before",
    "reaction with anti venom in the past",
    "reaction with anti venom years ago",
    "reaction with anti venom year ago",
    "reaction with anti venom earlier",
    "reaction with anti venom previously",
    "reaction with asv last year",
    "reaction with asv before",
    "reaction with asv in the past",
    "reaction with asv years ago",
    "reaction with asv year ago",
    "reaction with asv earlier",
    "reaction with asv previously",
    "reaction with antisnake venom last year",
    "reaction with antisnake venom before",
    "reaction with antisnake venom in the past",
    "reaction with antisnake venom years ago",
    "reaction with antisnake venom year ago",
    "reaction with antisnake venom earlier",
    "reaction with antisnake venom previously",
    "reaction with anti snake venom last year",
    "reaction with anti snake venom before",
    "reaction with anti snake venom in the past",
    "reaction with anti snake venom years ago",
    "reaction with anti snake venom year ago",
    "reaction with anti snake venom earlier",
    "reaction with anti snake venom previously",
    "reaction with antivenin last year",
    "reaction with antivenin before",
    "reaction with antivenin in the past",
    "reaction with antivenin years ago",
    "reaction with antivenin year ago",
    "reaction with antivenin earlier",
    "reaction with antivenin previously",
    "reaction after antivenom last year",
    "reaction after antivenom before",
    "reaction after antivenom in the past",
    "reaction after antivenom years ago",
    "reaction after antivenom year ago",
    "reaction after antivenom earlier",
    "reaction after antivenom previously",
    "reaction after anti venom last year",
    "reaction after anti venom before",
    "reaction after anti venom in the past",
    "reaction after anti venom years ago",
    "reaction after anti venom year ago",
    "reaction after anti venom earlier",
    "reaction after anti venom previously",
    "reaction after asv last year",
    "reaction after asv before",
    "reaction after asv in the past",
    "reaction after asv years ago",
    "reaction after asv year ago",
    "reaction after asv earlier",
    "reaction after asv previously",
    "reaction after antisnake venom last year",
    "reaction after antisnake venom before",
    "reaction after antisnake venom in the past",
    "reaction after antisnake venom years ago",
    "reaction after antisnake venom year ago",
    "reaction after antisnake venom earlier",
    "reaction after antisnake venom previously",
    "reaction after anti snake venom last year",
    "reaction after anti snake venom before",
    "reaction after anti snake venom in the past",
    "reaction after anti snake venom years ago",
    "reaction after anti snake venom year ago",
    "reaction after anti snake venom earlier",
    "reaction after anti snake venom previously",
    "reaction after antivenin last year",
    "reaction after antivenin before",
    "reaction after antivenin in the past",
    "reaction after antivenin years ago",
    "reaction after antivenin year ago",
    "reaction after antivenin earlier",
    "reaction after antivenin previously",
    "previous antivenom reaction",
    "previous anti venom reaction",
    "previous asv reaction",
    "previous antisnake venom reaction",
    "previous anti snake venom reaction",
    "previous antivenin reaction",
    "past antivenom reaction",
    "past anti venom reaction",
    "past asv reaction",
    "past antisnake venom reaction",
    "past anti snake venom reaction",
    "past antivenin reaction",
    "old antivenom reaction",
    "old anti venom reaction",
    "old asv reaction",
    "old antisnake venom reaction",
    "old anti snake venom reaction",
    "old antivenin reaction",
    "previous reaction to antivenom",
    "previous reaction to anti venom",
    "previous reaction to asv",
    "previous reaction to antisnake venom",
    "previous reaction to anti snake venom",
    "previous reaction to antivenin",
    "past reaction to antivenom",
    "past reaction to anti venom",
    "past reaction to asv",
    "past reaction to antisnake venom",
    "past reaction to anti snake venom",
    "past reaction to antivenin",
    "reaction before",
    "reaction in the past",
    "past reaction",
    "previous reaction",
    "reaction last year",
    "reaction years ago"
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.01 mL/kg of 1 mg/mL into the outer thigh now; again after 5 minutes if no better",
     "calc": {
      "mgPerKg": 0.01,
      "maxMg": 0.5,
      "per": "dose",
      "roundTo": 0.01,
      "unit": "mL",
      "noWeight": [
       {"to": 6, "text": "0.1 mL"},
       {"from": 6, "to": 72, "text": "0.15 mL"},
       {"from": 72, "to": 144, "text": "0.3 mL"},
       {"from": 144, "to": 156, "text": "0.5 mL (0.3 mL if small)"}
      ]
     }
    },
    "note": "At most 0.5 mL; use a 1 mL syringe. Give it before anything else. Weight not known? Do not wait, go by age: under 6 months 0.1 mL, 6 months to 5 years 0.15 mL, 6 to 11 years 0.3 mL, 12 years 0.5 mL (0.3 mL if small).",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "By mask or nasal prongs; bag and mask when the breathing weakens", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "stg2024"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "For shivering and fever only: a fever reaction. The infusion goes on.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "weights": {"snake-bite": 0.5}
 },
 "bite-kidney": {
  "page": "aki-adult",
  "sources": ["snakebite-bt2024", "who-snake2016", "stg2024"],
  "act": {
   "text": "Dark urine, or very little, after a bite: the kidneys are in danger. Refer now to a hospital with dialysis",
   "words": [
    "dark urine",
    "dark brown urine",
    "black urine",
    "red urine",
    "reddish urine",
    "brown urine",
    "brownish urine",
    "cola coloured urine",
    "cola colored urine",
    "coca cola urine",
    "coke coloured urine",
    "tea coloured urine",
    "tea colored urine",
    "smoky urine",
    "urine dark",
    "urine red",
    "urine black",
    "urine brown",
    "urine reddish",
    "urine cola coloured",
    "urine tea coloured",
    "urine dark brown",
    "urine is dark",
    "urine is red",
    "urine is black",
    "urine is brown",
    "urine is reddish",
    "urine is cola coloured",
    "urine is tea coloured",
    "urine is dark brown",
    "urine turned dark",
    "urine turned red",
    "urine turned black",
    "urine turned brown",
    "urine turned reddish",
    "urine turned cola coloured",
    "urine turned tea coloured",
    "urine turned dark brown",
    "urine was dark",
    "urine was red",
    "urine was black",
    "urine was brown",
    "urine was reddish",
    "urine was cola coloured",
    "urine was tea coloured",
    "urine was dark brown",
    "urine became dark",
    "urine became red",
    "urine became black",
    "urine became brown",
    "urine became reddish",
    "urine became cola coloured",
    "urine became tea coloured",
    "urine became dark brown",
    "myoglobinuria",
    "haemoglobinuria",
    "hemoglobinuria",
    "little urine",
    "less urine",
    "low urine output",
    "urine output low",
    "urine output is low",
    "urine output less",
    "urine output decreased",
    "decreased urine",
    "decreased urine output",
    "reduced urine",
    "reduced urine output",
    "passing less urine",
    "passing little urine",
    "passed little urine",
    "passing very little urine",
    "no urine",
    "no urine output",
    "not passed urine",
    "not passing urine",
    "has not passed urine",
    "unable to pass urine",
    "cannot pass urine",
    "oliguria",
    "anuria",
    "anuric",
    "scanty urine",
    "raised creatinine",
    "creatinine raised",
    "creatinine high",
    "high creatinine",
    "creatinine rising",
    "rising creatinine",
    "aki",
    "acute kidney injury",
    "kidney failure",
    "renal failure",
    "high potassium",
    "hyperkalaemia",
    "hyperkalemia",
    "creatinine 2",
    "creatinine 3",
    "creatinine 4",
    "creatinine 5",
    "creatinine 6",
    "creatinine 7",
    "creatinine 8",
    "creatinine 9",
    "creatinine 10",
    "creatinine 11",
    "creatinine 12",
    "creatinine 13",
    "creatinine 14",
    "creatinine 15",
    "creatinine 1 5",
    "creatinine 1 6",
    "creatinine 1 7",
    "creatinine 1 8",
    "creatinine 1 9"
   ],
   "more": [
    {
     "text": "Pregnant, with bleeding, contractions or fewer movements: treat the bite first, then refer where a birth can be managed",
     "words": [
      "contractions",
      "contraction",
      "labour pain",
      "labour pains",
      "labor pain",
      "labor pains",
      "bleeding pv",
      "pv bleeding",
      "vaginal bleeding",
      "bleeding per vagina",
      "bleeding from vagina",
      "leaking pv",
      "less fetal movement",
      "less foetal movement",
      "reduced fetal movement",
      "reduced fetal movements",
      "fewer movements",
      "baby moving less",
      "baby not moving",
      "no fetal movement",
      "fetal movements reduced",
      "decreased fetal movement"
     ],
     "only": {
      "words": ["pregnant", "pregnancy", "gestation", "antenatal", "primigravida"],
      "pregnant": true
     }
    }
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "10 to 20 mL/kg IV over 1 hour, then look again",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop when crackles or a growing liver appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "FUROSEMIDE",
    "formulation": "Furosemide 10mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "1 to 1.5 mg/kg IV slowly, once; the sum is for 1",
     "calc": {"mgPerKg": 1, "maxMg": 40, "per": "dose", "roundTo": 1, "perMl": 10}
    },
    "note": "Only after the fluid, and once. Still oliguria: refer for dialysis.",
    "link": "#/drug/furosemide",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["snakebite-bt2024", "who-snake2016"]
   }
  ],
  "noFirstLineVerdict": "Refer now to a hospital with dialysis. Antivenom is still needed while there are signs of venom.",
  "weights": {"snake-bite": 0.8}
 },
 "tight-limb": {
  "page": "compartment-adult",
  "sources": ["snakebite-bt2024", "who-snake2016", "guide"],
  "act": {
   "text": "A tourniquet is on: leave it until IV access and the team are ready for a collapse, then release it. Write down when it was tied",
   "words": [
    "tied a",
    "tied around",
    "tied round",
    "tied the",
    "tied at",
    "tied above",
    "tied on",
    "rag tied",
    "rubber tied",
    "handkerchief tied",
    "band on",
    "tight cloth",
    "tourniquet",
    "tourniquet on",
    "tourniquet applied",
    "tight band",
    "band tied",
    "ligature",
    "ligature applied",
    "ligated",
    "rope tied",
    "rope",
    "string tied",
    "cloth tied",
    "tied with",
    "tied with a cloth",
    "tied with cloth",
    "tied with rope",
    "tied a cloth",
    "tied a rope",
    "tied above",
    "tied above the bite",
    "tied tightly",
    "tied tight",
    "tightly tied",
    "leg tied",
    "arm tied",
    "hand tied",
    "foot tied",
    "limb tied",
    "tied the leg",
    "tied the limb",
    "tied his leg",
    "tied her leg",
    "tied the arm",
    "has been tied",
    "was tied",
    "is tied",
    "bandage tied",
    "tight bandage",
    "tight cloth",
    "tight rope"
   ],
   "unless": [
    "band removed",
    "tourniquet removed",
    "ligature removed",
    "tourniquet released",
    "band released",
    "rope removed",
    "cloth removed",
    "already removed",
    "removed the tourniquet",
    "removed the band"
   ],
   "more": [
    {
     "text": "Limb tense, or far worse on stretching the fingers or toes, cold or numb: surgeon now. No cut until the blood clots",
     "words": [
      "compartment syndrome",
      "possible compartment syndrome",
      "pain on stretching",
      "pain on stretch",
      "pain on passive stretch",
      "pain on passive stretching",
      "painful to stretch",
      "severe pain on stretching",
      "pain when toes are moved",
      "pain when fingers are moved",
      "pain on moving the toes",
      "pain on moving the fingers",
      "pain on moving toes",
      "pain on moving fingers"
     ],
     "all": [
      [
       "tense",
       "very tense",
       "tight",
       "hard",
       "tight as wood",
       "tense limb",
       "leg tense",
       "foot tense",
       "arm tense",
       "hand tense",
       "calf tense",
       "tense swelling",
       "tensely swollen"
      ],
      [
       "cold",
       "numb",
       "numbness",
       "pale",
       "no pulse",
       "pulses absent",
       "pulse absent",
       "pulseless",
       "pulse not felt",
       "no pulses",
       "severe pain",
       "very severe pain",
       "unbearable pain",
       "out of proportion",
       "cannot move the toes",
       "cannot move the fingers",
       "cannot move toes",
       "cannot move fingers",
       "tingling"
      ]
     ]
    }
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["snakebite-bt2024", "who-snake2016"]
   }
  ],
  "noFirstLineVerdict": "Limb level with the heart, antivenom first when there are signs of venom, and the surgeon now. No cut until the blood clots: most swollen limbs do not need one.",
  "weights": {"snake-bite": 0.6}
 },
 "dead-bite": {
  "page": "snakebite-adult",
  "sources": ["snakebite-bt2024", "who-snake2016", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN + CLAVULANIC ACID",
    "formulation": "Amoxicillin 500mg + clavulanic acid 100mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "25 mg/kg of amoxicillin IV slowly every 8 hours (under 3 months every 12 hours)",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "Deep, face, hand, joint, or ill with it. Stocked from the district hospital up. Never with a penicillin allergy.",
    "link": "#/drug/coamoxiclav",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: CrCl 10 to 30, every 12 hours; under 10, once a day."}
    ],
    "sources": ["neml2025", "nice-ng184"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {
     "text": "80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found",
     "calc": {"mgPerKg": 80, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "When the first one does not suit. From a PHC: the first dose, then refer.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "The only pain medicine at first.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["snakebite-bt2024", "who-snake2016"]
   }
  ],
  "noFirstLineVerdict": "Clean, dry dressing, and refer to a surgeon. Black skin is cut away only once its edge is clear and the blood clots.",
  "weights": {"snake-bite": 0.7}
 },
 "serum-sickness": {
  "page": "snakebite-adult",
  "sources": ["snakebite-bt2024", "who-snake2016"],
  "treatment": [
   {
    "child": true,
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Once daily for 3 days: 5 mg from 2 to 5 years, 10 mg from 6 years",
     "calc": {
      "ageBands": [
       {"from": 24, "to": 72, "text": "half a tablet"},
       {"from": 72, "text": "1 tablet"}
      ]
     }
    },
    "note": "For the itch and the rash.",
    "link": "#/drug/cetirizine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 2},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.7 mg/kg a day orally for 5 to 7 days",
     "calc": {"mgPerKg": 0.7, "maxMg": 20, "per": "day", "roundTo": 2.5}
    },
    "note": "When it is no better after 3 days. Stocked from DH.",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "It settles. Refer if the urine falls, or it is no better in a week.",
  "weights": {"snake-bite": 0.3}
 },
 "venom-eye": {
  "page": "snakebite-adult",
  "sources": ["who-snake2016", "guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 0.4% eye drop (5mL)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 drop every 2 to 3 hours while awake for 2 days, then 4 times a day, 7 days in all", "calc": null},
    "note": "After the washing.",
    "link": "#/drug/chloramphenicol_eye",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-snake2016", "guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Wash, cover the eye, and refer for a slit lamp.",
  "weights": {"snake-bite": 0.1}
 },
 "rabies-cat3": {
  "page": "rabies-adult",
  "sources": ["rabies-bt2024", "stg2024", "neml2025", "dorji2023", "penjor2020"],
  "ask": [
   "Any break in the skin, however small, or any blood? Look at the scalp, hair, hands and back yourself.",
   "Which animal: stray, sick, dead, missing? Any wild animal or bat counts as category III.",
   "When, and washed how long, with what?",
   "Were other children bitten or licked by the same animal?",
   "Rabies vaccine before? How many doses, and is there a card?",
   "Immunosuppression: HIV, steroids, cancer treatment, very thin?"
  ],
  "act": {
   "text": "High risk of rabies: first vaccine dose now and RIG into the wounds today. No RIG here: give the vaccine, then send today",
   "words": [
    "on face",
    "on cheek",
    "on nose",
    "on ear",
    "on eyelid",
    "on lip",
    "on lips",
    "on forehead",
    "on head",
    "on scalp",
    "on neck",
    "on throat",
    "on genitals",
    "on genital",
    "on penis",
    "on scrotum",
    "on vulva",
    "on the face",
    "on the cheek",
    "on the nose",
    "on the ear",
    "on the eyelid",
    "on the lip",
    "on the lips",
    "on the forehead",
    "on the head",
    "on the scalp",
    "on the neck",
    "on the throat",
    "on the genitals",
    "on the genital",
    "on the penis",
    "on the scrotum",
    "on the vulva",
    "on his face",
    "on his cheek",
    "on his nose",
    "on his ear",
    "on his eyelid",
    "on his lip",
    "on his lips",
    "on his forehead",
    "on his head",
    "on his scalp",
    "on his neck",
    "on his throat",
    "on his genitals",
    "on his genital",
    "on his penis",
    "on his scrotum",
    "on his vulva",
    "on her face",
    "on her cheek",
    "on her nose",
    "on her ear",
    "on her eyelid",
    "on her lip",
    "on her lips",
    "on her forehead",
    "on her head",
    "on her scalp",
    "on her neck",
    "on her throat",
    "on her genitals",
    "on her genital",
    "on her penis",
    "on her scrotum",
    "on her vulva",
    "on my face",
    "on my cheek",
    "on my nose",
    "on my ear",
    "on my eyelid",
    "on my lip",
    "on my lips",
    "on my forehead",
    "on my head",
    "on my scalp",
    "on my neck",
    "on my throat",
    "on my genitals",
    "on my genital",
    "on my penis",
    "on my scrotum",
    "on my vulva",
    "on left face",
    "on left cheek",
    "on left nose",
    "on left ear",
    "on left eyelid",
    "on left lip",
    "on left lips",
    "on left forehead",
    "on left head",
    "on left scalp",
    "on left neck",
    "on left throat",
    "on left genitals",
    "on left genital",
    "on left penis",
    "on left scrotum",
    "on left vulva",
    "on right face",
    "on right cheek",
    "on right nose",
    "on right ear",
    "on right eyelid",
    "on right lip",
    "on right lips",
    "on right forehead",
    "on right head",
    "on right scalp",
    "on right neck",
    "on right throat",
    "on right genitals",
    "on right genital",
    "on right penis",
    "on right scrotum",
    "on right vulva",
    "over face",
    "over cheek",
    "over nose",
    "over ear",
    "over eyelid",
    "over lip",
    "over lips",
    "over forehead",
    "over head",
    "over scalp",
    "over neck",
    "over throat",
    "over genitals",
    "over genital",
    "over penis",
    "over scrotum",
    "over vulva",
    "over the face",
    "over the cheek",
    "over the nose",
    "over the ear",
    "over the eyelid",
    "over the lip",
    "over the lips",
    "over the forehead",
    "over the head",
    "over the scalp",
    "over the neck",
    "over the throat",
    "over the genitals",
    "over the genital",
    "over the penis",
    "over the scrotum",
    "over the vulva",
    "over his face",
    "over his cheek",
    "over his nose",
    "over his ear",
    "over his eyelid",
    "over his lip",
    "over his lips",
    "over his forehead",
    "over his head",
    "over his scalp",
    "over his neck",
    "over his throat",
    "over his genitals",
    "over his genital",
    "over his penis",
    "over his scrotum",
    "over his vulva",
    "over her face",
    "over her cheek",
    "over her nose",
    "over her ear",
    "over her eyelid",
    "over her lip",
    "over her lips",
    "over her forehead",
    "over her head",
    "over her scalp",
    "over her neck",
    "over her throat",
    "over her genitals",
    "over her genital",
    "over her penis",
    "over her scrotum",
    "over her vulva",
    "over my face",
    "over my cheek",
    "over my nose",
    "over my ear",
    "over my eyelid",
    "over my lip",
    "over my lips",
    "over my forehead",
    "over my head",
    "over my scalp",
    "over my neck",
    "over my throat",
    "over my genitals",
    "over my genital",
    "over my penis",
    "over my scrotum",
    "over my vulva",
    "over left face",
    "over left cheek",
    "over left nose",
    "over left ear",
    "over left eyelid",
    "over left lip",
    "over left lips",
    "over left forehead",
    "over left head",
    "over left scalp",
    "over left neck",
    "over left throat",
    "over left genitals",
    "over left genital",
    "over left penis",
    "over left scrotum",
    "over left vulva",
    "over right face",
    "over right cheek",
    "over right nose",
    "over right ear",
    "over right eyelid",
    "over right lip",
    "over right lips",
    "over right forehead",
    "over right head",
    "over right scalp",
    "over right neck",
    "over right throat",
    "over right genitals",
    "over right genital",
    "over right penis",
    "over right scrotum",
    "over right vulva",
    "to face",
    "to cheek",
    "to nose",
    "to ear",
    "to eyelid",
    "to lip",
    "to lips",
    "to forehead",
    "to head",
    "to scalp",
    "to neck",
    "to throat",
    "to genitals",
    "to genital",
    "to penis",
    "to scrotum",
    "to vulva",
    "to the face",
    "to the cheek",
    "to the nose",
    "to the ear",
    "to the eyelid",
    "to the lip",
    "to the lips",
    "to the forehead",
    "to the head",
    "to the scalp",
    "to the neck",
    "to the throat",
    "to the genitals",
    "to the genital",
    "to the penis",
    "to the scrotum",
    "to the vulva",
    "to his face",
    "to his cheek",
    "to his nose",
    "to his ear",
    "to his eyelid",
    "to his lip",
    "to his lips",
    "to his forehead",
    "to his head",
    "to his scalp",
    "to his neck",
    "to his throat",
    "to his genitals",
    "to his genital",
    "to his penis",
    "to his scrotum",
    "to his vulva",
    "to her face",
    "to her cheek",
    "to her nose",
    "to her ear",
    "to her eyelid",
    "to her lip",
    "to her lips",
    "to her forehead",
    "to her head",
    "to her scalp",
    "to her neck",
    "to her throat",
    "to her genitals",
    "to her genital",
    "to her penis",
    "to her scrotum",
    "to her vulva",
    "to my face",
    "to my cheek",
    "to my nose",
    "to my ear",
    "to my eyelid",
    "to my lip",
    "to my lips",
    "to my forehead",
    "to my head",
    "to my scalp",
    "to my neck",
    "to my throat",
    "to my genitals",
    "to my genital",
    "to my penis",
    "to my scrotum",
    "to my vulva",
    "to left face",
    "to left cheek",
    "to left nose",
    "to left ear",
    "to left eyelid",
    "to left lip",
    "to left lips",
    "to left forehead",
    "to left head",
    "to left scalp",
    "to left neck",
    "to left throat",
    "to left genitals",
    "to left genital",
    "to left penis",
    "to left scrotum",
    "to left vulva",
    "to right face",
    "to right cheek",
    "to right nose",
    "to right ear",
    "to right eyelid",
    "to right lip",
    "to right lips",
    "to right forehead",
    "to right head",
    "to right scalp",
    "to right neck",
    "to right throat",
    "to right genitals",
    "to right genital",
    "to right penis",
    "to right scrotum",
    "to right vulva",
    "laceration of face",
    "laceration of cheek",
    "laceration of nose",
    "laceration of ear",
    "laceration of eyelid",
    "laceration of lip",
    "laceration of lips",
    "laceration of forehead",
    "laceration of head",
    "laceration of scalp",
    "laceration of neck",
    "laceration of throat",
    "laceration of genitals",
    "laceration of genital",
    "laceration of penis",
    "laceration of scrotum",
    "laceration of vulva",
    "laceration of the face",
    "laceration of the cheek",
    "laceration of the nose",
    "laceration of the ear",
    "laceration of the eyelid",
    "laceration of the lip",
    "laceration of the lips",
    "laceration of the forehead",
    "laceration of the head",
    "laceration of the scalp",
    "laceration of the neck",
    "laceration of the throat",
    "laceration of the genitals",
    "laceration of the genital",
    "laceration of the penis",
    "laceration of the scrotum",
    "laceration of the vulva",
    "laceration of his face",
    "laceration of his cheek",
    "laceration of his nose",
    "laceration of his ear",
    "laceration of his eyelid",
    "laceration of his lip",
    "laceration of his lips",
    "laceration of his forehead",
    "laceration of his head",
    "laceration of his scalp",
    "laceration of his neck",
    "laceration of his throat",
    "laceration of his genitals",
    "laceration of his genital",
    "laceration of his penis",
    "laceration of his scrotum",
    "laceration of his vulva",
    "laceration of her face",
    "laceration of her cheek",
    "laceration of her nose",
    "laceration of her ear",
    "laceration of her eyelid",
    "laceration of her lip",
    "laceration of her lips",
    "laceration of her forehead",
    "laceration of her head",
    "laceration of her scalp",
    "laceration of her neck",
    "laceration of her throat",
    "laceration of her genitals",
    "laceration of her genital",
    "laceration of her penis",
    "laceration of her scrotum",
    "laceration of her vulva",
    "laceration of my face",
    "laceration of my cheek",
    "laceration of my nose",
    "laceration of my ear",
    "laceration of my eyelid",
    "laceration of my lip",
    "laceration of my lips",
    "laceration of my forehead",
    "laceration of my head",
    "laceration of my scalp",
    "laceration of my neck",
    "laceration of my throat",
    "laceration of my genitals",
    "laceration of my genital",
    "laceration of my penis",
    "laceration of my scrotum",
    "laceration of my vulva",
    "laceration of left face",
    "laceration of left cheek",
    "laceration of left nose",
    "laceration of left ear",
    "laceration of left eyelid",
    "laceration of left lip",
    "laceration of left lips",
    "laceration of left forehead",
    "laceration of left head",
    "laceration of left scalp",
    "laceration of left neck",
    "laceration of left throat",
    "laceration of left genitals",
    "laceration of left genital",
    "laceration of left penis",
    "laceration of left scrotum",
    "laceration of left vulva",
    "laceration of right face",
    "laceration of right cheek",
    "laceration of right nose",
    "laceration of right ear",
    "laceration of right eyelid",
    "laceration of right lip",
    "laceration of right lips",
    "laceration of right forehead",
    "laceration of right head",
    "laceration of right scalp",
    "laceration of right neck",
    "laceration of right throat",
    "laceration of right genitals",
    "laceration of right genital",
    "laceration of right penis",
    "laceration of right scrotum",
    "laceration of right vulva",
    "wound of face",
    "wound of cheek",
    "wound of nose",
    "wound of ear",
    "wound of eyelid",
    "wound of lip",
    "wound of lips",
    "wound of forehead",
    "wound of head",
    "wound of scalp",
    "wound of neck",
    "wound of throat",
    "wound of genitals",
    "wound of genital",
    "wound of penis",
    "wound of scrotum",
    "wound of vulva",
    "wound of the face",
    "wound of the cheek",
    "wound of the nose",
    "wound of the ear",
    "wound of the eyelid",
    "wound of the lip",
    "wound of the lips",
    "wound of the forehead",
    "wound of the head",
    "wound of the scalp",
    "wound of the neck",
    "wound of the throat",
    "wound of the genitals",
    "wound of the genital",
    "wound of the penis",
    "wound of the scrotum",
    "wound of the vulva",
    "wound of his face",
    "wound of his cheek",
    "wound of his nose",
    "wound of his ear",
    "wound of his eyelid",
    "wound of his lip",
    "wound of his lips",
    "wound of his forehead",
    "wound of his head",
    "wound of his scalp",
    "wound of his neck",
    "wound of his throat",
    "wound of his genitals",
    "wound of his genital",
    "wound of his penis",
    "wound of his scrotum",
    "wound of his vulva",
    "wound of her face",
    "wound of her cheek",
    "wound of her nose",
    "wound of her ear",
    "wound of her eyelid",
    "wound of her lip",
    "wound of her lips",
    "wound of her forehead",
    "wound of her head",
    "wound of her scalp",
    "wound of her neck",
    "wound of her throat",
    "wound of her genitals",
    "wound of her genital",
    "wound of her penis",
    "wound of her scrotum",
    "wound of her vulva",
    "wound of my face",
    "wound of my cheek",
    "wound of my nose",
    "wound of my ear",
    "wound of my eyelid",
    "wound of my lip",
    "wound of my lips",
    "wound of my forehead",
    "wound of my head",
    "wound of my scalp",
    "wound of my neck",
    "wound of my throat",
    "wound of my genitals",
    "wound of my genital",
    "wound of my penis",
    "wound of my scrotum",
    "wound of my vulva",
    "wound of left face",
    "wound of left cheek",
    "wound of left nose",
    "wound of left ear",
    "wound of left eyelid",
    "wound of left lip",
    "wound of left lips",
    "wound of left forehead",
    "wound of left head",
    "wound of left scalp",
    "wound of left neck",
    "wound of left throat",
    "wound of left genitals",
    "wound of left genital",
    "wound of left penis",
    "wound of left scrotum",
    "wound of left vulva",
    "wound of right face",
    "wound of right cheek",
    "wound of right nose",
    "wound of right ear",
    "wound of right eyelid",
    "wound of right lip",
    "wound of right lips",
    "wound of right forehead",
    "wound of right head",
    "wound of right scalp",
    "wound of right neck",
    "wound of right throat",
    "wound of right genitals",
    "wound of right genital",
    "wound of right penis",
    "wound of right scrotum",
    "wound of right vulva",
    "wounds of face",
    "wounds of cheek",
    "wounds of nose",
    "wounds of ear",
    "wounds of eyelid",
    "wounds of lip",
    "wounds of lips",
    "wounds of forehead",
    "wounds of head",
    "wounds of scalp",
    "wounds of neck",
    "wounds of throat",
    "wounds of genitals",
    "wounds of genital",
    "wounds of penis",
    "wounds of scrotum",
    "wounds of vulva",
    "wounds of the face",
    "wounds of the cheek",
    "wounds of the nose",
    "wounds of the ear",
    "wounds of the eyelid",
    "wounds of the lip",
    "wounds of the lips",
    "wounds of the forehead",
    "wounds of the head",
    "wounds of the scalp",
    "wounds of the neck",
    "wounds of the throat",
    "wounds of the genitals",
    "wounds of the genital",
    "wounds of the penis",
    "wounds of the scrotum",
    "wounds of the vulva",
    "wounds of his face",
    "wounds of his cheek",
    "wounds of his nose",
    "wounds of his ear",
    "wounds of his eyelid",
    "wounds of his lip",
    "wounds of his lips",
    "wounds of his forehead",
    "wounds of his head",
    "wounds of his scalp",
    "wounds of his neck",
    "wounds of his throat",
    "wounds of his genitals",
    "wounds of his genital",
    "wounds of his penis",
    "wounds of his scrotum",
    "wounds of his vulva",
    "wounds of her face",
    "wounds of her cheek",
    "wounds of her nose",
    "wounds of her ear",
    "wounds of her eyelid",
    "wounds of her lip",
    "wounds of her lips",
    "wounds of her forehead",
    "wounds of her head",
    "wounds of her scalp",
    "wounds of her neck",
    "wounds of her throat",
    "wounds of her genitals",
    "wounds of her genital",
    "wounds of her penis",
    "wounds of her scrotum",
    "wounds of her vulva",
    "wounds of my face",
    "wounds of my cheek",
    "wounds of my nose",
    "wounds of my ear",
    "wounds of my eyelid",
    "wounds of my lip",
    "wounds of my lips",
    "wounds of my forehead",
    "wounds of my head",
    "wounds of my scalp",
    "wounds of my neck",
    "wounds of my throat",
    "wounds of my genitals",
    "wounds of my genital",
    "wounds of my penis",
    "wounds of my scrotum",
    "wounds of my vulva",
    "wounds of left face",
    "wounds of left cheek",
    "wounds of left nose",
    "wounds of left ear",
    "wounds of left eyelid",
    "wounds of left lip",
    "wounds of left lips",
    "wounds of left forehead",
    "wounds of left head",
    "wounds of left scalp",
    "wounds of left neck",
    "wounds of left throat",
    "wounds of left genitals",
    "wounds of left genital",
    "wounds of left penis",
    "wounds of left scrotum",
    "wounds of left vulva",
    "wounds of right face",
    "wounds of right cheek",
    "wounds of right nose",
    "wounds of right ear",
    "wounds of right eyelid",
    "wounds of right lip",
    "wounds of right lips",
    "wounds of right forehead",
    "wounds of right head",
    "wounds of right scalp",
    "wounds of right neck",
    "wounds of right throat",
    "wounds of right genitals",
    "wounds of right genital",
    "wounds of right penis",
    "wounds of right scrotum",
    "wounds of right vulva",
    "torn face",
    "torn cheek",
    "torn nose",
    "torn ear",
    "torn eyelid",
    "torn lip",
    "torn lips",
    "torn forehead",
    "torn head",
    "torn scalp",
    "torn neck",
    "torn throat",
    "torn genitals",
    "torn genital",
    "torn penis",
    "torn scrotum",
    "torn vulva",
    "torn the face",
    "torn the cheek",
    "torn the nose",
    "torn the ear",
    "torn the eyelid",
    "torn the lip",
    "torn the lips",
    "torn the forehead",
    "torn the head",
    "torn the scalp",
    "torn the neck",
    "torn the throat",
    "torn the genitals",
    "torn the genital",
    "torn the penis",
    "torn the scrotum",
    "torn the vulva",
    "torn his face",
    "torn his cheek",
    "torn his nose",
    "torn his ear",
    "torn his eyelid",
    "torn his lip",
    "torn his lips",
    "torn his forehead",
    "torn his head",
    "torn his scalp",
    "torn his neck",
    "torn his throat",
    "torn his genitals",
    "torn his genital",
    "torn his penis",
    "torn his scrotum",
    "torn his vulva",
    "torn her face",
    "torn her cheek",
    "torn her nose",
    "torn her ear",
    "torn her eyelid",
    "torn her lip",
    "torn her lips",
    "torn her forehead",
    "torn her head",
    "torn her scalp",
    "torn her neck",
    "torn her throat",
    "torn her genitals",
    "torn her genital",
    "torn her penis",
    "torn her scrotum",
    "torn her vulva",
    "torn my face",
    "torn my cheek",
    "torn my nose",
    "torn my ear",
    "torn my eyelid",
    "torn my lip",
    "torn my lips",
    "torn my forehead",
    "torn my head",
    "torn my scalp",
    "torn my neck",
    "torn my throat",
    "torn my genitals",
    "torn my genital",
    "torn my penis",
    "torn my scrotum",
    "torn my vulva",
    "torn left face",
    "torn left cheek",
    "torn left nose",
    "torn left ear",
    "torn left eyelid",
    "torn left lip",
    "torn left lips",
    "torn left forehead",
    "torn left head",
    "torn left scalp",
    "torn left neck",
    "torn left throat",
    "torn left genitals",
    "torn left genital",
    "torn left penis",
    "torn left scrotum",
    "torn left vulva",
    "torn right face",
    "torn right cheek",
    "torn right nose",
    "torn right ear",
    "torn right eyelid",
    "torn right lip",
    "torn right lips",
    "torn right forehead",
    "torn right head",
    "torn right scalp",
    "torn right neck",
    "torn right throat",
    "torn right genitals",
    "torn right genital",
    "torn right penis",
    "torn right scrotum",
    "torn right vulva",
    "bite face",
    "bite cheek",
    "bite nose",
    "bite ear",
    "bite eyelid",
    "bite lip",
    "bite lips",
    "bite forehead",
    "bite head",
    "bite scalp",
    "bite neck",
    "bite throat",
    "bite genitals",
    "bite genital",
    "bite penis",
    "bite scrotum",
    "bite vulva",
    "bite his face",
    "bite his cheek",
    "bite his nose",
    "bite his ear",
    "bite his eyelid",
    "bite his lip",
    "bite his lips",
    "bite his forehead",
    "bite his head",
    "bite his scalp",
    "bite his neck",
    "bite his throat",
    "bite his genitals",
    "bite his genital",
    "bite his penis",
    "bite his scrotum",
    "bite his vulva",
    "bite her face",
    "bite her cheek",
    "bite her nose",
    "bite her ear",
    "bite her eyelid",
    "bite her lip",
    "bite her lips",
    "bite her forehead",
    "bite her head",
    "bite her scalp",
    "bite her neck",
    "bite her throat",
    "bite her genitals",
    "bite her genital",
    "bite her penis",
    "bite her scrotum",
    "bite her vulva",
    "bite my face",
    "bite my cheek",
    "bite my nose",
    "bite my ear",
    "bite my eyelid",
    "bite my lip",
    "bite my lips",
    "bite my forehead",
    "bite my head",
    "bite my scalp",
    "bite my neck",
    "bite my throat",
    "bite my genitals",
    "bite my genital",
    "bite my penis",
    "bite my scrotum",
    "bite my vulva",
    "bite left face",
    "bite left cheek",
    "bite left nose",
    "bite left ear",
    "bite left eyelid",
    "bite left lip",
    "bite left lips",
    "bite left forehead",
    "bite left head",
    "bite left scalp",
    "bite left neck",
    "bite left throat",
    "bite left genitals",
    "bite left genital",
    "bite left penis",
    "bite left scrotum",
    "bite left vulva",
    "bite right face",
    "bite right cheek",
    "bite right nose",
    "bite right ear",
    "bite right eyelid",
    "bite right lip",
    "bite right lips",
    "bite right forehead",
    "bite right head",
    "bite right scalp",
    "bite right neck",
    "bite right throat",
    "bite right genitals",
    "bite right genital",
    "bite right penis",
    "bite right scrotum",
    "bite right vulva",
    "bites face",
    "bites cheek",
    "bites nose",
    "bites ear",
    "bites eyelid",
    "bites lip",
    "bites lips",
    "bites forehead",
    "bites head",
    "bites scalp",
    "bites neck",
    "bites throat",
    "bites genitals",
    "bites genital",
    "bites penis",
    "bites scrotum",
    "bites vulva",
    "bites his face",
    "bites his cheek",
    "bites his nose",
    "bites his ear",
    "bites his eyelid",
    "bites his lip",
    "bites his lips",
    "bites his forehead",
    "bites his head",
    "bites his scalp",
    "bites his neck",
    "bites his throat",
    "bites his genitals",
    "bites his genital",
    "bites his penis",
    "bites his scrotum",
    "bites his vulva",
    "bites her face",
    "bites her cheek",
    "bites her nose",
    "bites her ear",
    "bites her eyelid",
    "bites her lip",
    "bites her lips",
    "bites her forehead",
    "bites her head",
    "bites her scalp",
    "bites her neck",
    "bites her throat",
    "bites her genitals",
    "bites her genital",
    "bites her penis",
    "bites her scrotum",
    "bites her vulva",
    "bites my face",
    "bites my cheek",
    "bites my nose",
    "bites my ear",
    "bites my eyelid",
    "bites my lip",
    "bites my lips",
    "bites my forehead",
    "bites my head",
    "bites my scalp",
    "bites my neck",
    "bites my throat",
    "bites my genitals",
    "bites my genital",
    "bites my penis",
    "bites my scrotum",
    "bites my vulva",
    "bites left face",
    "bites left cheek",
    "bites left nose",
    "bites left ear",
    "bites left eyelid",
    "bites left lip",
    "bites left lips",
    "bites left forehead",
    "bites left head",
    "bites left scalp",
    "bites left neck",
    "bites left throat",
    "bites left genitals",
    "bites left genital",
    "bites left penis",
    "bites left scrotum",
    "bites left vulva",
    "bites right face",
    "bites right cheek",
    "bites right nose",
    "bites right ear",
    "bites right eyelid",
    "bites right lip",
    "bites right lips",
    "bites right forehead",
    "bites right head",
    "bites right scalp",
    "bites right neck",
    "bites right throat",
    "bites right genitals",
    "bites right genital",
    "bites right penis",
    "bites right scrotum",
    "bites right vulva",
    "bit face",
    "bit cheek",
    "bit nose",
    "bit ear",
    "bit eyelid",
    "bit lip",
    "bit lips",
    "bit forehead",
    "bit head",
    "bit scalp",
    "bit neck",
    "bit throat",
    "bit genitals",
    "bit genital",
    "bit penis",
    "bit scrotum",
    "bit vulva",
    "bit his face",
    "bit his cheek",
    "bit his nose",
    "bit his ear",
    "bit his eyelid",
    "bit his lip",
    "bit his lips",
    "bit his forehead",
    "bit his head",
    "bit his scalp",
    "bit his neck",
    "bit his throat",
    "bit his genitals",
    "bit his genital",
    "bit his penis",
    "bit his scrotum",
    "bit his vulva",
    "bit her face",
    "bit her cheek",
    "bit her nose",
    "bit her ear",
    "bit her eyelid",
    "bit her lip",
    "bit her lips",
    "bit her forehead",
    "bit her head",
    "bit her scalp",
    "bit her neck",
    "bit her throat",
    "bit her genitals",
    "bit her genital",
    "bit her penis",
    "bit her scrotum",
    "bit her vulva",
    "bit my face",
    "bit my cheek",
    "bit my nose",
    "bit my ear",
    "bit my eyelid",
    "bit my lip",
    "bit my lips",
    "bit my forehead",
    "bit my head",
    "bit my scalp",
    "bit my neck",
    "bit my throat",
    "bit my genitals",
    "bit my genital",
    "bit my penis",
    "bit my scrotum",
    "bit my vulva",
    "bit left face",
    "bit left cheek",
    "bit left nose",
    "bit left ear",
    "bit left eyelid",
    "bit left lip",
    "bit left lips",
    "bit left forehead",
    "bit left head",
    "bit left scalp",
    "bit left neck",
    "bit left throat",
    "bit left genitals",
    "bit left genital",
    "bit left penis",
    "bit left scrotum",
    "bit left vulva",
    "bit right face",
    "bit right cheek",
    "bit right nose",
    "bit right ear",
    "bit right eyelid",
    "bit right lip",
    "bit right lips",
    "bit right forehead",
    "bit right head",
    "bit right scalp",
    "bit right neck",
    "bit right throat",
    "bit right genitals",
    "bit right genital",
    "bit right penis",
    "bit right scrotum",
    "bit right vulva",
    "bitten face",
    "bitten cheek",
    "bitten nose",
    "bitten ear",
    "bitten eyelid",
    "bitten lip",
    "bitten lips",
    "bitten forehead",
    "bitten head",
    "bitten scalp",
    "bitten neck",
    "bitten throat",
    "bitten genitals",
    "bitten genital",
    "bitten penis",
    "bitten scrotum",
    "bitten vulva",
    "bitten his face",
    "bitten his cheek",
    "bitten his nose",
    "bitten his ear",
    "bitten his eyelid",
    "bitten his lip",
    "bitten his lips",
    "bitten his forehead",
    "bitten his head",
    "bitten his scalp",
    "bitten his neck",
    "bitten his throat",
    "bitten his genitals",
    "bitten his genital",
    "bitten his penis",
    "bitten his scrotum",
    "bitten his vulva",
    "bitten her face",
    "bitten her cheek",
    "bitten her nose",
    "bitten her ear",
    "bitten her eyelid",
    "bitten her lip",
    "bitten her lips",
    "bitten her forehead",
    "bitten her head",
    "bitten her scalp",
    "bitten her neck",
    "bitten her throat",
    "bitten her genitals",
    "bitten her genital",
    "bitten her penis",
    "bitten her scrotum",
    "bitten her vulva",
    "bitten my face",
    "bitten my cheek",
    "bitten my nose",
    "bitten my ear",
    "bitten my eyelid",
    "bitten my lip",
    "bitten my lips",
    "bitten my forehead",
    "bitten my head",
    "bitten my scalp",
    "bitten my neck",
    "bitten my throat",
    "bitten my genitals",
    "bitten my genital",
    "bitten my penis",
    "bitten my scrotum",
    "bitten my vulva",
    "bitten left face",
    "bitten left cheek",
    "bitten left nose",
    "bitten left ear",
    "bitten left eyelid",
    "bitten left lip",
    "bitten left lips",
    "bitten left forehead",
    "bitten left head",
    "bitten left scalp",
    "bitten left neck",
    "bitten left throat",
    "bitten left genitals",
    "bitten left genital",
    "bitten left penis",
    "bitten left scrotum",
    "bitten left vulva",
    "bitten right face",
    "bitten right cheek",
    "bitten right nose",
    "bitten right ear",
    "bitten right eyelid",
    "bitten right lip",
    "bitten right lips",
    "bitten right forehead",
    "bitten right head",
    "bitten right scalp",
    "bitten right neck",
    "bitten right throat",
    "bitten right genitals",
    "bitten right genital",
    "bitten right penis",
    "bitten right scrotum",
    "bitten right vulva",
    "face bite",
    "face bites",
    "face wound",
    "face laceration",
    "face torn",
    "cheek bite",
    "cheek bites",
    "cheek wound",
    "cheek laceration",
    "cheek torn",
    "nose bite",
    "nose bites",
    "nose wound",
    "nose laceration",
    "nose torn",
    "ear bite",
    "ear bites",
    "ear wound",
    "ear laceration",
    "ear torn",
    "eyelid bite",
    "eyelid bites",
    "eyelid wound",
    "eyelid laceration",
    "eyelid torn",
    "lip bite",
    "lip bites",
    "lip wound",
    "lip laceration",
    "lip torn",
    "lips bite",
    "lips bites",
    "lips wound",
    "lips laceration",
    "lips torn",
    "forehead bite",
    "forehead bites",
    "forehead wound",
    "forehead laceration",
    "forehead torn",
    "head bite",
    "head bites",
    "head wound",
    "head laceration",
    "head torn",
    "scalp bite",
    "scalp bites",
    "scalp wound",
    "scalp laceration",
    "scalp torn",
    "neck bite",
    "neck bites",
    "neck wound",
    "neck laceration",
    "neck torn",
    "throat bite",
    "throat bites",
    "throat wound",
    "throat laceration",
    "throat torn",
    "genitals bite",
    "genitals bites",
    "genitals wound",
    "genitals laceration",
    "genitals torn",
    "genital bite",
    "genital bites",
    "genital wound",
    "genital laceration",
    "genital torn",
    "penis bite",
    "penis bites",
    "penis wound",
    "penis laceration",
    "penis torn",
    "scrotum bite",
    "scrotum bites",
    "scrotum wound",
    "scrotum laceration",
    "scrotum torn",
    "vulva bite",
    "vulva bites",
    "vulva wound",
    "vulva laceration",
    "vulva torn",
    "multiple bites",
    "many bites",
    "several bites",
    "multiple bite wounds",
    "bitten many times",
    "bitten several times",
    "multiple bite marks",
    "multiple wounds",
    "many wounds",
    "several wounds",
    "rabid",
    "rabid dog",
    "rabid cat",
    "rabid animal",
    "mad dog",
    "suspected rabies",
    "confirmed rabies",
    "rabies confirmed",
    "rabies positive",
    "dog died",
    "dog dead",
    "dog drooling",
    "dog found dead",
    "dog killed",
    "dog paralysed",
    "dog sick",
    "dog ill",
    "dog aggressive",
    "dog behaving strangely",
    "dog strange",
    "dog has died",
    "dog has dead",
    "dog has drooling",
    "dog has found dead",
    "dog has killed",
    "dog has paralysed",
    "dog has sick",
    "dog has ill",
    "dog has aggressive",
    "dog has behaving strangely",
    "dog has strange",
    "dog is died",
    "dog is dead",
    "dog is drooling",
    "dog is found dead",
    "dog is killed",
    "dog is paralysed",
    "dog is sick",
    "dog is ill",
    "dog is aggressive",
    "dog is behaving strangely",
    "dog is strange",
    "dog was died",
    "dog was dead",
    "dog was drooling",
    "dog was found dead",
    "dog was killed",
    "dog was paralysed",
    "dog was sick",
    "dog was ill",
    "dog was aggressive",
    "dog was behaving strangely",
    "dog was strange",
    "dog later died",
    "dog later dead",
    "dog later drooling",
    "dog later found dead",
    "dog later killed",
    "dog later paralysed",
    "dog later sick",
    "dog later ill",
    "dog later aggressive",
    "dog later behaving strangely",
    "dog later strange",
    "cat died",
    "cat dead",
    "cat drooling",
    "cat found dead",
    "cat killed",
    "cat paralysed",
    "cat sick",
    "cat ill",
    "cat aggressive",
    "cat behaving strangely",
    "cat strange",
    "cat has died",
    "cat has dead",
    "cat has drooling",
    "cat has found dead",
    "cat has killed",
    "cat has paralysed",
    "cat has sick",
    "cat has ill",
    "cat has aggressive",
    "cat has behaving strangely",
    "cat has strange",
    "cat is died",
    "cat is dead",
    "cat is drooling",
    "cat is found dead",
    "cat is killed",
    "cat is paralysed",
    "cat is sick",
    "cat is ill",
    "cat is aggressive",
    "cat is behaving strangely",
    "cat is strange",
    "cat was died",
    "cat was dead",
    "cat was drooling",
    "cat was found dead",
    "cat was killed",
    "cat was paralysed",
    "cat was sick",
    "cat was ill",
    "cat was aggressive",
    "cat was behaving strangely",
    "cat was strange",
    "cat later died",
    "cat later dead",
    "cat later drooling",
    "cat later found dead",
    "cat later killed",
    "cat later paralysed",
    "cat later sick",
    "cat later ill",
    "cat later aggressive",
    "cat later behaving strangely",
    "cat later strange",
    "puppy died",
    "puppy dead",
    "puppy drooling",
    "puppy found dead",
    "puppy killed",
    "puppy paralysed",
    "puppy sick",
    "puppy ill",
    "puppy aggressive",
    "puppy behaving strangely",
    "puppy strange",
    "puppy has died",
    "puppy has dead",
    "puppy has drooling",
    "puppy has found dead",
    "puppy has killed",
    "puppy has paralysed",
    "puppy has sick",
    "puppy has ill",
    "puppy has aggressive",
    "puppy has behaving strangely",
    "puppy has strange",
    "puppy is died",
    "puppy is dead",
    "puppy is drooling",
    "puppy is found dead",
    "puppy is killed",
    "puppy is paralysed",
    "puppy is sick",
    "puppy is ill",
    "puppy is aggressive",
    "puppy is behaving strangely",
    "puppy is strange",
    "puppy was died",
    "puppy was dead",
    "puppy was drooling",
    "puppy was found dead",
    "puppy was killed",
    "puppy was paralysed",
    "puppy was sick",
    "puppy was ill",
    "puppy was aggressive",
    "puppy was behaving strangely",
    "puppy was strange",
    "puppy later died",
    "puppy later dead",
    "puppy later drooling",
    "puppy later found dead",
    "puppy later killed",
    "puppy later paralysed",
    "puppy later sick",
    "puppy later ill",
    "puppy later aggressive",
    "puppy later behaving strangely",
    "puppy later strange",
    "animal died",
    "animal dead",
    "animal drooling",
    "animal found dead",
    "animal killed",
    "animal paralysed",
    "animal sick",
    "animal ill",
    "animal aggressive",
    "animal behaving strangely",
    "animal strange",
    "animal has died",
    "animal has dead",
    "animal has drooling",
    "animal has found dead",
    "animal has killed",
    "animal has paralysed",
    "animal has sick",
    "animal has ill",
    "animal has aggressive",
    "animal has behaving strangely",
    "animal has strange",
    "animal is died",
    "animal is dead",
    "animal is drooling",
    "animal is found dead",
    "animal is killed",
    "animal is paralysed",
    "animal is sick",
    "animal is ill",
    "animal is aggressive",
    "animal is behaving strangely",
    "animal is strange",
    "animal was died",
    "animal was dead",
    "animal was drooling",
    "animal was found dead",
    "animal was killed",
    "animal was paralysed",
    "animal was sick",
    "animal was ill",
    "animal was aggressive",
    "animal was behaving strangely",
    "animal was strange",
    "animal later died",
    "animal later dead",
    "animal later drooling",
    "animal later found dead",
    "animal later killed",
    "animal later paralysed",
    "animal later sick",
    "animal later ill",
    "animal later aggressive",
    "animal later behaving strangely",
    "animal later strange",
    "cow died",
    "cow dead",
    "cow drooling",
    "cow found dead",
    "cow killed",
    "cow paralysed",
    "cow sick",
    "cow ill",
    "cow aggressive",
    "cow behaving strangely",
    "cow strange",
    "cow has died",
    "cow has dead",
    "cow has drooling",
    "cow has found dead",
    "cow has killed",
    "cow has paralysed",
    "cow has sick",
    "cow has ill",
    "cow has aggressive",
    "cow has behaving strangely",
    "cow has strange",
    "cow is died",
    "cow is dead",
    "cow is drooling",
    "cow is found dead",
    "cow is killed",
    "cow is paralysed",
    "cow is sick",
    "cow is ill",
    "cow is aggressive",
    "cow is behaving strangely",
    "cow is strange",
    "cow was died",
    "cow was dead",
    "cow was drooling",
    "cow was found dead",
    "cow was killed",
    "cow was paralysed",
    "cow was sick",
    "cow was ill",
    "cow was aggressive",
    "cow was behaving strangely",
    "cow was strange",
    "cow later died",
    "cow later dead",
    "cow later drooling",
    "cow later found dead",
    "cow later killed",
    "cow later paralysed",
    "cow later sick",
    "cow later ill",
    "cow later aggressive",
    "cow later behaving strangely",
    "cow later strange",
    "it died",
    "it dead",
    "it drooling",
    "it found dead",
    "it killed",
    "it paralysed",
    "it sick",
    "it ill",
    "it aggressive",
    "it behaving strangely",
    "it strange",
    "it has died",
    "it has dead",
    "it has drooling",
    "it has found dead",
    "it has killed",
    "it has paralysed",
    "it has sick",
    "it has ill",
    "it has aggressive",
    "it has behaving strangely",
    "it has strange",
    "it is died",
    "it is dead",
    "it is drooling",
    "it is found dead",
    "it is killed",
    "it is paralysed",
    "it is sick",
    "it is ill",
    "it is aggressive",
    "it is behaving strangely",
    "it is strange",
    "it was died",
    "it was dead",
    "it was drooling",
    "it was found dead",
    "it was killed",
    "it was paralysed",
    "it was sick",
    "it was ill",
    "it was aggressive",
    "it was behaving strangely",
    "it was strange",
    "it later died",
    "it later dead",
    "it later drooling",
    "it later found dead",
    "it later killed",
    "it later paralysed",
    "it later sick",
    "it later ill",
    "it later aggressive",
    "it later behaving strangely",
    "it later strange",
    "bit cow",
    "bit cows",
    "bit cattle",
    "bit goat",
    "bit goats",
    "bit pigs",
    "bit livestock",
    "bit a cow",
    "bit a child",
    "bitten cow",
    "bitten cows",
    "bitten cattle",
    "bitten goat",
    "bitten goats",
    "bitten pigs",
    "bitten livestock",
    "bitten a cow",
    "bitten a child",
    "attacked cow",
    "attacked cows",
    "attacked cattle",
    "attacked goat",
    "attacked goats",
    "attacked pigs",
    "attacked livestock",
    "attacked a cow",
    "attacked a child",
    "also bit cow",
    "also bit cows",
    "also bit cattle",
    "also bit goat",
    "also bit goats",
    "also bit pigs",
    "also bit livestock",
    "also bit a cow",
    "also bit a child",
    "bit 2 other people",
    "bit 2 other persons",
    "bit 2 more people",
    "bit 3 other people",
    "bit 3 other persons",
    "bit 3 more people",
    "bit 4 other people",
    "bit 4 other persons",
    "bit 4 more people",
    "bit 5 other people",
    "bit 5 other persons",
    "bit 5 more people",
    "bit two other people",
    "bit two other persons",
    "bit two more people",
    "bit three other people",
    "bit three other persons",
    "bit three more people",
    "bit many other people",
    "bit many other persons",
    "bit many more people",
    "bit several other people",
    "bit several other persons",
    "bit several more people",
    "bitten 2 other people",
    "bitten 2 other persons",
    "bitten 2 more people",
    "bitten 3 other people",
    "bitten 3 other persons",
    "bitten 3 more people",
    "bitten 4 other people",
    "bitten 4 other persons",
    "bitten 4 more people",
    "bitten 5 other people",
    "bitten 5 other persons",
    "bitten 5 more people",
    "bitten two other people",
    "bitten two other persons",
    "bitten two more people",
    "bitten three other people",
    "bitten three other persons",
    "bitten three more people",
    "bitten many other people",
    "bitten many other persons",
    "bitten many more people",
    "bitten several other people",
    "bitten several other persons",
    "bitten several more people",
    "attacked 2 other people",
    "attacked 2 other persons",
    "attacked 2 more people",
    "attacked 3 other people",
    "attacked 3 other persons",
    "attacked 3 more people",
    "attacked 4 other people",
    "attacked 4 other persons",
    "attacked 4 more people",
    "attacked 5 other people",
    "attacked 5 other persons",
    "attacked 5 more people",
    "attacked two other people",
    "attacked two other persons",
    "attacked two more people",
    "attacked three other people",
    "attacked three other persons",
    "attacked three more people",
    "attacked many other people",
    "attacked many other persons",
    "attacked many more people",
    "attacked several other people",
    "attacked several other persons",
    "attacked several more people",
    "bit two people",
    "bit two persons",
    "bit two others",
    "bit two dogs",
    "bit two animals",
    "bit three people",
    "bit three persons",
    "bit three others",
    "bit three dogs",
    "bit three animals",
    "bit four people",
    "bit four persons",
    "bit four others",
    "bit four dogs",
    "bit four animals",
    "bit five people",
    "bit five persons",
    "bit five others",
    "bit five dogs",
    "bit five animals",
    "bit many people",
    "bit many persons",
    "bit many others",
    "bit many dogs",
    "bit many animals",
    "bit several people",
    "bit several persons",
    "bit several others",
    "bit several dogs",
    "bit several animals",
    "bit other people",
    "bit other persons",
    "bit other others",
    "bit other dogs",
    "bit other animals",
    "bit 2 people",
    "bit 2 persons",
    "bit 2 others",
    "bit 2 dogs",
    "bit 2 animals",
    "bit 3 people",
    "bit 3 persons",
    "bit 3 others",
    "bit 3 dogs",
    "bit 3 animals",
    "bit 4 people",
    "bit 4 persons",
    "bit 4 others",
    "bit 4 dogs",
    "bit 4 animals",
    "bit 5 people",
    "bit 5 persons",
    "bit 5 others",
    "bit 5 dogs",
    "bit 5 animals",
    "bitten two people",
    "bitten two persons",
    "bitten two others",
    "bitten two dogs",
    "bitten two animals",
    "bitten three people",
    "bitten three persons",
    "bitten three others",
    "bitten three dogs",
    "bitten three animals",
    "bitten four people",
    "bitten four persons",
    "bitten four others",
    "bitten four dogs",
    "bitten four animals",
    "bitten five people",
    "bitten five persons",
    "bitten five others",
    "bitten five dogs",
    "bitten five animals",
    "bitten many people",
    "bitten many persons",
    "bitten many others",
    "bitten many dogs",
    "bitten many animals",
    "bitten several people",
    "bitten several persons",
    "bitten several others",
    "bitten several dogs",
    "bitten several animals",
    "bitten other people",
    "bitten other persons",
    "bitten other others",
    "bitten other dogs",
    "bitten other animals",
    "bitten 2 people",
    "bitten 2 persons",
    "bitten 2 others",
    "bitten 2 dogs",
    "bitten 2 animals",
    "bitten 3 people",
    "bitten 3 persons",
    "bitten 3 others",
    "bitten 3 dogs",
    "bitten 3 animals",
    "bitten 4 people",
    "bitten 4 persons",
    "bitten 4 others",
    "bitten 4 dogs",
    "bitten 4 animals",
    "bitten 5 people",
    "bitten 5 persons",
    "bitten 5 others",
    "bitten 5 dogs",
    "bitten 5 animals",
    "attacked two people",
    "attacked two persons",
    "attacked two others",
    "attacked two dogs",
    "attacked two animals",
    "attacked three people",
    "attacked three persons",
    "attacked three others",
    "attacked three dogs",
    "attacked three animals",
    "attacked four people",
    "attacked four persons",
    "attacked four others",
    "attacked four dogs",
    "attacked four animals",
    "attacked five people",
    "attacked five persons",
    "attacked five others",
    "attacked five dogs",
    "attacked five animals",
    "attacked many people",
    "attacked many persons",
    "attacked many others",
    "attacked many dogs",
    "attacked many animals",
    "attacked several people",
    "attacked several persons",
    "attacked several others",
    "attacked several dogs",
    "attacked several animals",
    "attacked other people",
    "attacked other persons",
    "attacked other others",
    "attacked other dogs",
    "attacked other animals",
    "attacked 2 people",
    "attacked 2 persons",
    "attacked 2 others",
    "attacked 2 dogs",
    "attacked 2 animals",
    "attacked 3 people",
    "attacked 3 persons",
    "attacked 3 others",
    "attacked 3 dogs",
    "attacked 3 animals",
    "attacked 4 people",
    "attacked 4 persons",
    "attacked 4 others",
    "attacked 4 dogs",
    "attacked 4 animals",
    "attacked 5 people",
    "attacked 5 persons",
    "attacked 5 others",
    "attacked 5 dogs",
    "attacked 5 animals",
    "bit others",
    "bitten others",
    "unprovoked bite",
    "unprovoked",
    "bat bite",
    "bat bites",
    "bat bit",
    "bat scratch",
    "bat scratched",
    "bitten by bat",
    "bitten by a bat",
    "bite of bat",
    "bite of a bat",
    "bite by bat",
    "bite by a bat",
    "scratched by bat",
    "scratched by a bat",
    "bit by bat",
    "bit by a bat"
   ],
   "unless": [
    "category 1",
    "category i",
    "category one",
    "skin whole",
    "skin intact",
    "intact skin",
    "skin is intact",
    "whole skin",
    "skin not broken",
    "skin is not broken",
    "skin unbroken",
    "unbroken skin",
    "no break in skin",
    "no break in the skin",
    "drank milk",
    "drunk milk",
    "drinking milk",
    "drank the milk",
    "milk of rabid",
    "milk from rabid",
    "milk of a rabid",
    "consumed milk",
    "arv taken before",
    "arv taken earlier",
    "arv taken last year",
    "arv taken last month",
    "arv taken previously",
    "arv taken in the past",
    "arv taken years ago",
    "arv taken months ago",
    "arv taken 2 years ago",
    "arv taken 1 year ago",
    "arv completed before",
    "arv completed earlier",
    "arv completed last year",
    "arv completed last month",
    "arv completed previously",
    "arv completed in the past",
    "arv completed years ago",
    "arv completed months ago",
    "arv completed 2 years ago",
    "arv completed 1 year ago",
    "arv received before",
    "arv received earlier",
    "arv received last year",
    "arv received last month",
    "arv received previously",
    "arv received in the past",
    "arv received years ago",
    "arv received months ago",
    "arv received 2 years ago",
    "arv received 1 year ago",
    "arv course before",
    "arv course earlier",
    "arv course last year",
    "arv course last month",
    "arv course previously",
    "arv course in the past",
    "arv course years ago",
    "arv course months ago",
    "arv course 2 years ago",
    "arv course 1 year ago",
    "arv before",
    "arv earlier",
    "arv last year",
    "arv last month",
    "arv previously",
    "arv in the past",
    "arv years ago",
    "arv months ago",
    "arv 2 years ago",
    "arv 1 year ago",
    "rabies vaccine taken before",
    "rabies vaccine taken earlier",
    "rabies vaccine taken last year",
    "rabies vaccine taken last month",
    "rabies vaccine taken previously",
    "rabies vaccine taken in the past",
    "rabies vaccine taken years ago",
    "rabies vaccine taken months ago",
    "rabies vaccine taken 2 years ago",
    "rabies vaccine taken 1 year ago",
    "rabies vaccine completed before",
    "rabies vaccine completed earlier",
    "rabies vaccine completed last year",
    "rabies vaccine completed last month",
    "rabies vaccine completed previously",
    "rabies vaccine completed in the past",
    "rabies vaccine completed years ago",
    "rabies vaccine completed months ago",
    "rabies vaccine completed 2 years ago",
    "rabies vaccine completed 1 year ago",
    "rabies vaccine received before",
    "rabies vaccine received earlier",
    "rabies vaccine received last year",
    "rabies vaccine received last month",
    "rabies vaccine received previously",
    "rabies vaccine received in the past",
    "rabies vaccine received years ago",
    "rabies vaccine received months ago",
    "rabies vaccine received 2 years ago",
    "rabies vaccine received 1 year ago",
    "rabies vaccine course before",
    "rabies vaccine course earlier",
    "rabies vaccine course last year",
    "rabies vaccine course last month",
    "rabies vaccine course previously",
    "rabies vaccine course in the past",
    "rabies vaccine course years ago",
    "rabies vaccine course months ago",
    "rabies vaccine course 2 years ago",
    "rabies vaccine course 1 year ago",
    "rabies vaccine before",
    "rabies vaccine earlier",
    "rabies vaccine last year",
    "rabies vaccine last month",
    "rabies vaccine previously",
    "rabies vaccine in the past",
    "rabies vaccine years ago",
    "rabies vaccine months ago",
    "rabies vaccine 2 years ago",
    "rabies vaccine 1 year ago",
    "anti rabies vaccine taken before",
    "anti rabies vaccine taken earlier",
    "anti rabies vaccine taken last year",
    "anti rabies vaccine taken last month",
    "anti rabies vaccine taken previously",
    "anti rabies vaccine taken in the past",
    "anti rabies vaccine taken years ago",
    "anti rabies vaccine taken months ago",
    "anti rabies vaccine taken 2 years ago",
    "anti rabies vaccine taken 1 year ago",
    "anti rabies vaccine completed before",
    "anti rabies vaccine completed earlier",
    "anti rabies vaccine completed last year",
    "anti rabies vaccine completed last month",
    "anti rabies vaccine completed previously",
    "anti rabies vaccine completed in the past",
    "anti rabies vaccine completed years ago",
    "anti rabies vaccine completed months ago",
    "anti rabies vaccine completed 2 years ago",
    "anti rabies vaccine completed 1 year ago",
    "anti rabies vaccine received before",
    "anti rabies vaccine received earlier",
    "anti rabies vaccine received last year",
    "anti rabies vaccine received last month",
    "anti rabies vaccine received previously",
    "anti rabies vaccine received in the past",
    "anti rabies vaccine received years ago",
    "anti rabies vaccine received months ago",
    "anti rabies vaccine received 2 years ago",
    "anti rabies vaccine received 1 year ago",
    "anti rabies vaccine course before",
    "anti rabies vaccine course earlier",
    "anti rabies vaccine course last year",
    "anti rabies vaccine course last month",
    "anti rabies vaccine course previously",
    "anti rabies vaccine course in the past",
    "anti rabies vaccine course years ago",
    "anti rabies vaccine course months ago",
    "anti rabies vaccine course 2 years ago",
    "anti rabies vaccine course 1 year ago",
    "anti rabies vaccine before",
    "anti rabies vaccine earlier",
    "anti rabies vaccine last year",
    "anti rabies vaccine last month",
    "anti rabies vaccine previously",
    "anti rabies vaccine in the past",
    "anti rabies vaccine years ago",
    "anti rabies vaccine months ago",
    "anti rabies vaccine 2 years ago",
    "anti rabies vaccine 1 year ago",
    "rabies course taken before",
    "rabies course taken earlier",
    "rabies course taken last year",
    "rabies course taken last month",
    "rabies course taken previously",
    "rabies course taken in the past",
    "rabies course taken years ago",
    "rabies course taken months ago",
    "rabies course taken 2 years ago",
    "rabies course taken 1 year ago",
    "rabies course completed before",
    "rabies course completed earlier",
    "rabies course completed last year",
    "rabies course completed last month",
    "rabies course completed previously",
    "rabies course completed in the past",
    "rabies course completed years ago",
    "rabies course completed months ago",
    "rabies course completed 2 years ago",
    "rabies course completed 1 year ago",
    "rabies course received before",
    "rabies course received earlier",
    "rabies course received last year",
    "rabies course received last month",
    "rabies course received previously",
    "rabies course received in the past",
    "rabies course received years ago",
    "rabies course received months ago",
    "rabies course received 2 years ago",
    "rabies course received 1 year ago",
    "rabies course course before",
    "rabies course course earlier",
    "rabies course course last year",
    "rabies course course last month",
    "rabies course course previously",
    "rabies course course in the past",
    "rabies course course years ago",
    "rabies course course months ago",
    "rabies course course 2 years ago",
    "rabies course course 1 year ago",
    "rabies course before",
    "rabies course earlier",
    "rabies course last year",
    "rabies course last month",
    "rabies course previously",
    "rabies course in the past",
    "rabies course years ago",
    "rabies course months ago",
    "rabies course 2 years ago",
    "rabies course 1 year ago",
    "took arv",
    "took anti rabies vaccine",
    "took rabies vaccine",
    "took rabies vaccination",
    "took rabies pep",
    "took rabies course",
    "took full arv",
    "took full anti rabies vaccine",
    "took full rabies vaccine",
    "took full rabies vaccination",
    "took full rabies pep",
    "took full rabies course",
    "had arv",
    "had anti rabies vaccine",
    "had rabies vaccine",
    "had rabies vaccination",
    "had rabies pep",
    "had rabies course",
    "had full arv",
    "had full anti rabies vaccine",
    "had full rabies vaccine",
    "had full rabies vaccination",
    "had full rabies pep",
    "had full rabies course",
    "received arv",
    "received anti rabies vaccine",
    "received rabies vaccine",
    "received rabies vaccination",
    "received rabies pep",
    "received rabies course",
    "received full arv",
    "received full anti rabies vaccine",
    "received full rabies vaccine",
    "received full rabies vaccination",
    "received full rabies pep",
    "received full rabies course",
    "completed arv",
    "completed anti rabies vaccine",
    "completed rabies vaccine",
    "completed rabies vaccination",
    "completed rabies pep",
    "completed rabies course",
    "completed full arv",
    "completed full anti rabies vaccine",
    "completed full rabies vaccine",
    "completed full rabies vaccination",
    "completed full rabies pep",
    "completed full rabies course",
    "previous arv",
    "previous anti rabies vaccine",
    "previous rabies vaccine",
    "previous rabies vaccination",
    "previous rabies pep",
    "previous rabies course",
    "previous full arv",
    "previous full anti rabies vaccine",
    "previous full rabies vaccine",
    "previous full rabies vaccination",
    "previous full rabies pep",
    "previous full rabies course",
    "past arv",
    "past anti rabies vaccine",
    "past rabies vaccine",
    "past rabies vaccination",
    "past rabies pep",
    "past rabies course",
    "past full arv",
    "past full anti rabies vaccine",
    "past full rabies vaccine",
    "past full rabies vaccination",
    "past full rabies pep",
    "past full rabies course",
    "earlier arv",
    "earlier anti rabies vaccine",
    "earlier rabies vaccine",
    "earlier rabies vaccination",
    "earlier rabies pep",
    "earlier rabies course",
    "earlier full arv",
    "earlier full anti rabies vaccine",
    "earlier full rabies vaccine",
    "earlier full rabies vaccination",
    "earlier full rabies pep",
    "earlier full rabies course",
    "patient vaccinated against rabies",
    "patient vaccinated for rabies",
    "patient was vaccinated against rabies",
    "patient was vaccinated for rabies",
    "patient is vaccinated against rabies",
    "patient is vaccinated for rabies",
    "patient has been vaccinated against rabies",
    "patient has been vaccinated for rabies",
    "he vaccinated against rabies",
    "he vaccinated for rabies",
    "he was vaccinated against rabies",
    "he was vaccinated for rabies",
    "he is vaccinated against rabies",
    "he is vaccinated for rabies",
    "he has been vaccinated against rabies",
    "he has been vaccinated for rabies",
    "she vaccinated against rabies",
    "she vaccinated for rabies",
    "she was vaccinated against rabies",
    "she was vaccinated for rabies",
    "she is vaccinated against rabies",
    "she is vaccinated for rabies",
    "she has been vaccinated against rabies",
    "she has been vaccinated for rabies",
    "i vaccinated against rabies",
    "i vaccinated for rabies",
    "i was vaccinated against rabies",
    "i was vaccinated for rabies",
    "i is vaccinated against rabies",
    "i is vaccinated for rabies",
    "i has been vaccinated against rabies",
    "i has been vaccinated for rabies",
    "has a rabies card",
    "pre exposure vaccine",
    "pre exposure prophylaxis",
    "bitten before and vaccinated",
    "human",
    "human bite",
    "human bites",
    "person bite",
    "bitten by human",
    "bitten by person",
    "bitten by man",
    "bitten by woman",
    "bitten by boy",
    "bitten by girl",
    "bitten by child",
    "bitten by student",
    "bitten by patient",
    "bitten by husband",
    "bitten by wife",
    "bitten by partner",
    "bitten by brother",
    "bitten by sister",
    "bitten by son",
    "bitten by daughter",
    "bitten by friend",
    "bitten by drunk man",
    "bitten by drunk person",
    "bitten by someone",
    "bitten by somebody",
    "bitten by a human",
    "bitten by a person",
    "bitten by a man",
    "bitten by a woman",
    "bitten by a boy",
    "bitten by a girl",
    "bitten by a child",
    "bitten by a student",
    "bitten by a patient",
    "bitten by a husband",
    "bitten by a wife",
    "bitten by a partner",
    "bitten by a brother",
    "bitten by a sister",
    "bitten by a son",
    "bitten by a daughter",
    "bitten by a friend",
    "bitten by a drunk man",
    "bitten by a drunk person",
    "bitten by a someone",
    "bitten by a somebody",
    "bitten by another human",
    "bitten by another person",
    "bitten by another man",
    "bitten by another woman",
    "bitten by another boy",
    "bitten by another girl",
    "bitten by another child",
    "bitten by another student",
    "bitten by another patient",
    "bitten by another husband",
    "bitten by another wife",
    "bitten by another partner",
    "bitten by another brother",
    "bitten by another sister",
    "bitten by another son",
    "bitten by another daughter",
    "bitten by another friend",
    "bitten by another drunk man",
    "bitten by another drunk person",
    "bitten by another someone",
    "bitten by another somebody",
    "bitten by his human",
    "bitten by his person",
    "bitten by his man",
    "bitten by his woman",
    "bitten by his boy",
    "bitten by his girl",
    "bitten by his child",
    "bitten by his student",
    "bitten by his patient",
    "bitten by his husband",
    "bitten by his wife",
    "bitten by his partner",
    "bitten by his brother",
    "bitten by his sister",
    "bitten by his son",
    "bitten by his daughter",
    "bitten by his friend",
    "bitten by his drunk man",
    "bitten by his drunk person",
    "bitten by his someone",
    "bitten by his somebody",
    "bitten by her human",
    "bitten by her person",
    "bitten by her man",
    "bitten by her woman",
    "bitten by her boy",
    "bitten by her girl",
    "bitten by her child",
    "bitten by her student",
    "bitten by her patient",
    "bitten by her husband",
    "bitten by her wife",
    "bitten by her partner",
    "bitten by her brother",
    "bitten by her sister",
    "bitten by her son",
    "bitten by her daughter",
    "bitten by her friend",
    "bitten by her drunk man",
    "bitten by her drunk person",
    "bitten by her someone",
    "bitten by her somebody",
    "bit by human",
    "bit by person",
    "bit by man",
    "bit by woman",
    "bit by boy",
    "bit by girl",
    "bit by child",
    "bit by student",
    "bit by patient",
    "bit by husband",
    "bit by wife",
    "bit by partner",
    "bit by brother",
    "bit by sister",
    "bit by son",
    "bit by daughter",
    "bit by friend",
    "bit by drunk man",
    "bit by drunk person",
    "bit by someone",
    "bit by somebody",
    "bit by a human",
    "bit by a person",
    "bit by a man",
    "bit by a woman",
    "bit by a boy",
    "bit by a girl",
    "bit by a child",
    "bit by a student",
    "bit by a patient",
    "bit by a husband",
    "bit by a wife",
    "bit by a partner",
    "bit by a brother",
    "bit by a sister",
    "bit by a son",
    "bit by a daughter",
    "bit by a friend",
    "bit by a drunk man",
    "bit by a drunk person",
    "bit by a someone",
    "bit by a somebody",
    "bit by another human",
    "bit by another person",
    "bit by another man",
    "bit by another woman",
    "bit by another boy",
    "bit by another girl",
    "bit by another child",
    "bit by another student",
    "bit by another patient",
    "bit by another husband",
    "bit by another wife",
    "bit by another partner",
    "bit by another brother",
    "bit by another sister",
    "bit by another son",
    "bit by another daughter",
    "bit by another friend",
    "bit by another drunk man",
    "bit by another drunk person",
    "bit by another someone",
    "bit by another somebody",
    "bit by his human",
    "bit by his person",
    "bit by his man",
    "bit by his woman",
    "bit by his boy",
    "bit by his girl",
    "bit by his child",
    "bit by his student",
    "bit by his patient",
    "bit by his husband",
    "bit by his wife",
    "bit by his partner",
    "bit by his brother",
    "bit by his sister",
    "bit by his son",
    "bit by his daughter",
    "bit by his friend",
    "bit by his drunk man",
    "bit by his drunk person",
    "bit by his someone",
    "bit by his somebody",
    "bit by her human",
    "bit by her person",
    "bit by her man",
    "bit by her woman",
    "bit by her boy",
    "bit by her girl",
    "bit by her child",
    "bit by her student",
    "bit by her patient",
    "bit by her husband",
    "bit by her wife",
    "bit by her partner",
    "bit by her brother",
    "bit by her sister",
    "bit by her son",
    "bit by her daughter",
    "bit by her friend",
    "bit by her drunk man",
    "bit by her drunk person",
    "bit by her someone",
    "bit by her somebody",
    "bite by human",
    "bite by person",
    "bite by man",
    "bite by woman",
    "bite by boy",
    "bite by girl",
    "bite by child",
    "bite by student",
    "bite by patient",
    "bite by husband",
    "bite by wife",
    "bite by partner",
    "bite by brother",
    "bite by sister",
    "bite by son",
    "bite by daughter",
    "bite by friend",
    "bite by drunk man",
    "bite by drunk person",
    "bite by someone",
    "bite by somebody",
    "bite by a human",
    "bite by a person",
    "bite by a man",
    "bite by a woman",
    "bite by a boy",
    "bite by a girl",
    "bite by a child",
    "bite by a student",
    "bite by a patient",
    "bite by a husband",
    "bite by a wife",
    "bite by a partner",
    "bite by a brother",
    "bite by a sister",
    "bite by a son",
    "bite by a daughter",
    "bite by a friend",
    "bite by a drunk man",
    "bite by a drunk person",
    "bite by a someone",
    "bite by a somebody",
    "bite by another human",
    "bite by another person",
    "bite by another man",
    "bite by another woman",
    "bite by another boy",
    "bite by another girl",
    "bite by another child",
    "bite by another student",
    "bite by another patient",
    "bite by another husband",
    "bite by another wife",
    "bite by another partner",
    "bite by another brother",
    "bite by another sister",
    "bite by another son",
    "bite by another daughter",
    "bite by another friend",
    "bite by another drunk man",
    "bite by another drunk person",
    "bite by another someone",
    "bite by another somebody",
    "bite by his human",
    "bite by his person",
    "bite by his man",
    "bite by his woman",
    "bite by his boy",
    "bite by his girl",
    "bite by his child",
    "bite by his student",
    "bite by his patient",
    "bite by his husband",
    "bite by his wife",
    "bite by his partner",
    "bite by his brother",
    "bite by his sister",
    "bite by his son",
    "bite by his daughter",
    "bite by his friend",
    "bite by his drunk man",
    "bite by his drunk person",
    "bite by his someone",
    "bite by his somebody",
    "bite by her human",
    "bite by her person",
    "bite by her man",
    "bite by her woman",
    "bite by her boy",
    "bite by her girl",
    "bite by her child",
    "bite by her student",
    "bite by her patient",
    "bite by her husband",
    "bite by her wife",
    "bite by her partner",
    "bite by her brother",
    "bite by her sister",
    "bite by her son",
    "bite by her daughter",
    "bite by her friend",
    "bite by her drunk man",
    "bite by her drunk person",
    "bite by her someone",
    "bite by her somebody",
    "bite of human",
    "bite of person",
    "bite of man",
    "bite of woman",
    "bite of child",
    "bite of a human",
    "bite of a person",
    "bite of a man",
    "bite of a woman",
    "bite of a child",
    "bite of another human",
    "bite of another person",
    "bite of another man",
    "bite of another woman",
    "bite of another child",
    "bite from human",
    "bite from person",
    "bite from man",
    "bite from woman",
    "bite from child",
    "bite from a human",
    "bite from a person",
    "bite from a man",
    "bite from a woman",
    "bite from a child",
    "bite from another human",
    "bite from another person",
    "bite from another man",
    "bite from another woman",
    "bite from another child",
    "hand by a man",
    "hand by a woman",
    "hand by a person",
    "hand by a child",
    "hand by a husband",
    "hand by a wife",
    "hand by another man",
    "hand by another woman",
    "hand by another person",
    "hand by another child",
    "hand by another husband",
    "hand by another wife",
    "hand by his man",
    "hand by his woman",
    "hand by his person",
    "hand by his child",
    "hand by his husband",
    "hand by his wife",
    "hand by her man",
    "hand by her woman",
    "hand by her person",
    "hand by her child",
    "hand by her husband",
    "hand by her wife",
    "finger by a man",
    "finger by a woman",
    "finger by a person",
    "finger by a child",
    "finger by a husband",
    "finger by a wife",
    "finger by another man",
    "finger by another woman",
    "finger by another person",
    "finger by another child",
    "finger by another husband",
    "finger by another wife",
    "finger by his man",
    "finger by his woman",
    "finger by his person",
    "finger by his child",
    "finger by his husband",
    "finger by his wife",
    "finger by her man",
    "finger by her woman",
    "finger by her person",
    "finger by her child",
    "finger by her husband",
    "finger by her wife",
    "arm by a man",
    "arm by a woman",
    "arm by a person",
    "arm by a child",
    "arm by a husband",
    "arm by a wife",
    "arm by another man",
    "arm by another woman",
    "arm by another person",
    "arm by another child",
    "arm by another husband",
    "arm by another wife",
    "arm by his man",
    "arm by his woman",
    "arm by his person",
    "arm by his child",
    "arm by his husband",
    "arm by his wife",
    "arm by her man",
    "arm by her woman",
    "arm by her person",
    "arm by her child",
    "arm by her husband",
    "arm by her wife",
    "ear by a man",
    "ear by a woman",
    "ear by a person",
    "ear by a child",
    "ear by a husband",
    "ear by a wife",
    "ear by another man",
    "ear by another woman",
    "ear by another person",
    "ear by another child",
    "ear by another husband",
    "ear by another wife",
    "ear by his man",
    "ear by his woman",
    "ear by his person",
    "ear by his child",
    "ear by his husband",
    "ear by his wife",
    "ear by her man",
    "ear by her woman",
    "ear by her person",
    "ear by her child",
    "ear by her husband",
    "ear by her wife",
    "breast by a man",
    "breast by a woman",
    "breast by a person",
    "breast by a child",
    "breast by a husband",
    "breast by a wife",
    "breast by another man",
    "breast by another woman",
    "breast by another person",
    "breast by another child",
    "breast by another husband",
    "breast by another wife",
    "breast by his man",
    "breast by his woman",
    "breast by his person",
    "breast by his child",
    "breast by his husband",
    "breast by his wife",
    "breast by her man",
    "breast by her woman",
    "breast by her person",
    "breast by her child",
    "breast by her husband",
    "breast by her wife",
    "cheek by a man",
    "cheek by a woman",
    "cheek by a person",
    "cheek by a child",
    "cheek by a husband",
    "cheek by a wife",
    "cheek by another man",
    "cheek by another woman",
    "cheek by another person",
    "cheek by another child",
    "cheek by another husband",
    "cheek by another wife",
    "cheek by his man",
    "cheek by his woman",
    "cheek by his person",
    "cheek by his child",
    "cheek by his husband",
    "cheek by his wife",
    "cheek by her man",
    "cheek by her woman",
    "cheek by her person",
    "cheek by her child",
    "cheek by her husband",
    "cheek by her wife",
    "fight bite",
    "clenched fist injury",
    "closed fist injury",
    "punched in the teeth",
    "punched someone in the mouth",
    "punched him in the mouth",
    "punched on the teeth",
    "tooth cut on knuckle",
    "cut on knuckle by tooth",
    "knuckle cut by tooth",
    "rat bite",
    "rat bites",
    "rat bit",
    "rat bitten",
    "rat scratch",
    "rat nibble",
    "rat attack",
    "mouse bite",
    "mouse bites",
    "mouse bit",
    "mouse bitten",
    "mouse scratch",
    "mouse nibble",
    "mouse attack",
    "squirrel bite",
    "squirrel bites",
    "squirrel bit",
    "squirrel bitten",
    "squirrel scratch",
    "squirrel nibble",
    "squirrel attack",
    "rodent bite",
    "rodent bites",
    "rodent bit",
    "rodent bitten",
    "rodent scratch",
    "rodent nibble",
    "rodent attack",
    "rabbit bite",
    "rabbit bites",
    "rabbit bit",
    "rabbit bitten",
    "rabbit scratch",
    "rabbit nibble",
    "rabbit attack",
    "bandicoot bite",
    "bandicoot bites",
    "bandicoot bit",
    "bandicoot bitten",
    "bandicoot scratch",
    "bandicoot nibble",
    "bandicoot attack",
    "bitten by rat",
    "bitten by mouse",
    "bitten by squirrel",
    "bitten by rodent",
    "bitten by rabbit",
    "bitten by bandicoot",
    "bitten by a rat",
    "bitten by a mouse",
    "bitten by a squirrel",
    "bitten by a rodent",
    "bitten by a rabbit",
    "bitten by a bandicoot",
    "bitten by the rat",
    "bitten by the mouse",
    "bitten by the squirrel",
    "bitten by the rodent",
    "bitten by the rabbit",
    "bitten by the bandicoot",
    "biten by rat",
    "biten by mouse",
    "biten by squirrel",
    "biten by rodent",
    "biten by rabbit",
    "biten by bandicoot",
    "biten by a rat",
    "biten by a mouse",
    "biten by a squirrel",
    "biten by a rodent",
    "biten by a rabbit",
    "biten by a bandicoot",
    "biten by the rat",
    "biten by the mouse",
    "biten by the squirrel",
    "biten by the rodent",
    "biten by the rabbit",
    "biten by the bandicoot",
    "bit by rat",
    "bit by mouse",
    "bit by squirrel",
    "bit by rodent",
    "bit by rabbit",
    "bit by bandicoot",
    "bit by a rat",
    "bit by a mouse",
    "bit by a squirrel",
    "bit by a rodent",
    "bit by a rabbit",
    "bit by a bandicoot",
    "bit by the rat",
    "bit by the mouse",
    "bit by the squirrel",
    "bit by the rodent",
    "bit by the rabbit",
    "bit by the bandicoot",
    "bite by rat",
    "bite by mouse",
    "bite by squirrel",
    "bite by rodent",
    "bite by rabbit",
    "bite by bandicoot",
    "bite by a rat",
    "bite by a mouse",
    "bite by a squirrel",
    "bite by a rodent",
    "bite by a rabbit",
    "bite by a bandicoot",
    "bite by the rat",
    "bite by the mouse",
    "bite by the squirrel",
    "bite by the rodent",
    "bite by the rabbit",
    "bite by the bandicoot",
    "bite of rat",
    "bite of mouse",
    "bite of squirrel",
    "bite of rodent",
    "bite of rabbit",
    "bite of bandicoot",
    "bite of a rat",
    "bite of a mouse",
    "bite of a squirrel",
    "bite of a rodent",
    "bite of a rabbit",
    "bite of a bandicoot",
    "bite of the rat",
    "bite of the mouse",
    "bite of the squirrel",
    "bite of the rodent",
    "bite of the rabbit",
    "bite of the bandicoot",
    "bite from rat",
    "bite from mouse",
    "bite from squirrel",
    "bite from rodent",
    "bite from rabbit",
    "bite from bandicoot",
    "bite from a rat",
    "bite from a mouse",
    "bite from a squirrel",
    "bite from a rodent",
    "bite from a rabbit",
    "bite from a bandicoot",
    "bite from the rat",
    "bite from the mouse",
    "bite from the squirrel",
    "bite from the rodent",
    "bite from the rabbit",
    "bite from the bandicoot",
    "scratched by rat",
    "scratched by mouse",
    "scratched by squirrel",
    "scratched by rodent",
    "scratched by rabbit",
    "scratched by bandicoot",
    "scratched by a rat",
    "scratched by a mouse",
    "scratched by a squirrel",
    "scratched by a rodent",
    "scratched by a rabbit",
    "scratched by a bandicoot",
    "scratched by the rat",
    "scratched by the mouse",
    "scratched by the squirrel",
    "scratched by the rodent",
    "scratched by the rabbit",
    "scratched by the bandicoot",
    "nibbled by rat",
    "nibbled by mouse",
    "nibbled by squirrel",
    "nibbled by rodent",
    "nibbled by rabbit",
    "nibbled by bandicoot",
    "nibbled by a rat",
    "nibbled by a mouse",
    "nibbled by a squirrel",
    "nibbled by a rodent",
    "nibbled by a rabbit",
    "nibbled by a bandicoot",
    "nibbled by the rat",
    "nibbled by the mouse",
    "nibbled by the squirrel",
    "nibbled by the rodent",
    "nibbled by the rabbit",
    "nibbled by the bandicoot",
    "attacked by rat",
    "attacked by mouse",
    "attacked by squirrel",
    "attacked by rodent",
    "attacked by rabbit",
    "attacked by bandicoot",
    "attacked by a rat",
    "attacked by a mouse",
    "attacked by a squirrel",
    "attacked by a rodent",
    "attacked by a rabbit",
    "attacked by a bandicoot",
    "attacked by the rat",
    "attacked by the mouse",
    "attacked by the squirrel",
    "attacked by the rodent",
    "attacked by the rabbit",
    "attacked by the bandicoot"
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mL intradermally at 2 places on days 0, 3 and 7",
     "calc": {
      "ageBands": [
       {"to": 24, "text": "front outer side of both thighs"},
       {"from": 24, "text": "both upper arms"}
      ]
     }
    },
    "note": "The same dose at every age and weight. Each dose must raise a pale blister; if not, give that one again beside it. Never in the buttock. Late for a dose: go on from there. Watch for 15 to 20 minutes.",
    "link": "#/drug/rabies_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "EQUINE RABIES IMMUNOGLOBULIN (ERIG)",
    "formulation": "Anti-rabies immunoglobulin, Equine (eRIG) 300 IU/mL injection (5mL) vial",
    "classes": ["horse-rig"],
    "role": "first-line",
    "dose": {
     "text": "40 IU/kg at most, once, into and round every wound",
     "calc": {"mgPerKg": 40, "maxMg": 3000, "per": "dose", "roundTo": 10, "unit": "IU", "perMl": 300}
    },
    "note": "With the first vaccine dose, or up to day 7 after it. 300 IU in each mL. As much as the wounds take, gently in a finger, ear or nose; many wounds: thin it 2 to 3 times with saline. Watch for 30 minutes, adrenaline ready. Stocked from the district hospital up; from a PHC: first vaccine dose now, then send the child the same day.",
    "link": "#/drug/erig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM on days 0, 3 and 7, and once more between day 14 and day 28", "calc": null},
    "note": "Only when it cannot go into the skin. Upper arm; under 2 years the front outer thigh.",
    "link": "#/drug/rabies_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "250 IU IM once, the same at every age, in another limb than the vaccine", "calc": null},
    "note": "Deep or dirty wound and under 3 tetanus doses ever, or not known. 500 IU when over 24 hours old or full of dirt. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "For the pain; 20 minutes before the washing and the RIG.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Wash for 15 minutes and send the patient today to where the vaccine and RIG are kept.",
  "weights": {"animal-bite": 3.0}
 },
 "rabies-cat2": {
  "page": "rabies-adult",
  "sources": ["rabies-bt2024", "neml2025", "penjor2020"],
  "ask": [
   "Look in a good light: is the skin truly whole at every mark? If not, category III.",
   "Did it bleed at all, even once? Ask the child and the parent.",
   "A wild animal or a bat? Then category III.",
   "Immunosuppression? Then RIG as well."
  ],
  "treatment": [
   {
    "child": true,
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mL intradermally at 2 places on days 0, 3 and 7",
     "calc": {
      "ageBands": [
       {"to": 24, "text": "front outer side of both thighs"},
       {"from": 24, "text": "both upper arms"}
      ]
     }
    },
    "note": "The same dose at every age and weight. Each dose must raise a pale blister; if not, give that one again beside it. Never in the buttock. Late for a dose: go on from there. Watch for 15 to 20 minutes.",
    "link": "#/drug/rabies_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM on days 0, 3 and 7, and once more between day 14 and day 28", "calc": null},
    "note": "Only when it cannot go into the skin. Upper arm; under 2 years the front outer thigh.",
    "link": "#/drug/rabies_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024"]
   },
   {
    "child": true,
    "formulary": "EQUINE RABIES IMMUNOGLOBULIN (ERIG)",
    "formulation": "Anti-rabies immunoglobulin, Equine (eRIG) 300 IU/mL injection (5mL) vial",
    "classes": ["horse-rig"],
    "role": "alternative",
    "dose": {
     "text": "40 IU/kg at most, once, into and round every wound",
     "calc": {"mgPerKg": 40, "maxMg": 3000, "per": "dose", "roundTo": 10, "unit": "IU", "perMl": 300}
    },
    "note": "Only with immunosuppression, or in doubt whether the skin broke. The doses as in category III.",
    "link": "#/drug/erig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Wash for 15 minutes and send the patient today to where the vaccine is kept.",
  "weights": {"animal-bite": 2.2}
 },
 "rabies-cat1": {
  "page": "rabies-adult",
  "sources": ["rabies-bt2024"],
  "ask": [
   "Who saw it? A small child's story is not sure: in doubt, treat as category II.",
   "Any crack, sore, eczema or wound where it licked?",
   "Saliva in the eye or mouth? Children are licked on the face.",
   "Drank milk of an animal with rabies? No vaccine is needed; tell the family not to drink it."
  ],
  "treatment": [],
  "noFirstLineVerdict": "No vaccine. Wash with soap, explain why, and say when to come back: any break in the skin that was missed.",
  "weights": {"animal-bite": 1.2}
 },
 "rabies-before": {
  "page": "rabies-adult",
  "sources": ["rabies-bt2024", "neml2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mL intradermally at 1 place on days 0 and 3",
     "calc": {
      "ageBands": [
       {"to": 24, "text": "front outer side of one thigh"},
       {"from": 24, "text": "one upper arm"}
      ]
     }
    },
    "note": "Only with a card or a record of at least 2 doses. No RIG.",
    "link": "#/drug/rabies_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Wash for 15 minutes and send the patient today to where the vaccine is kept.",
  "weights": {"animal-bite": 0.4}
 },
 "bite-wound": {
  "page": "animal-bite-wounds",
  "sources": ["nice-ng184", "guide", "neml2025", "murtagh-ch122"],
  "ask": [
   "On the face, scalp, hand, foot, genitals, or over a joint?",
   "Deep, a puncture, crushed or dirty? A bite on a small head can go through the skull.",
   "Cat or human teeth?",
   "Tetanus vaccines on the MCH card?",
   "Was the child alone with the animal? Bitten before?"
  ],
  "treatment": [
   {
    "child": true,
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 200mg + Trimethoprim 40mg) /5mL syrup (60mL) bottle",
    "classes": ["sulfonamide"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg of trimethoprim orally twice a day for 3 days",
     "calc": {"mgPerKg": 4, "maxMg": 160, "per": "dose", "roundTo": 4, "perMl": 8}
    },
    "note": "Together with metronidazole. NICE's choice under 12 years when oral co-amoxiclav is not to be had (the NEML has it only for the vein). The syrup holds 40 mg of trimethoprim in 5 mL.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["nice-ng184", "neml2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "7.5 mg/kg orally 3 times a day for 3 days",
     "calc": {"mgPerKg": 7.5, "maxMg": 400, "per": "dose", "roundTo": 25}
    },
    "note": "Together with the other one, never alone. Under 12 years and co-trimoxazole does not suit: IV co-amoxiclav, from the district hospital up. Bitter: crush it into something sweet.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["nice-ng184", "guide"]
   },
   {
    "child": true,
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {
     "text": "2.2 mg/kg orally twice a day for 3 days",
     "calc": {"mgPerKg": 2.2, "maxMg": 100, "per": "dose", "roundTo": 5, "perMl": 10}
    },
    "note": "Only from 12 years. Instead of co-trimoxazole, always with metronidazole. Open the capsule into 10 mL of water (10 mg in each mL) for a small dose. Upright for 30 minutes after.",
    "link": "#/drug/doxycycline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 12},
    "renal": [],
    "sources": ["nice-ng184", "neml2025"]
   },
   {
    "child": true,
    "formulary": "AMOXICILLIN + CLAVULANIC ACID",
    "formulation": "Amoxicillin 500mg + clavulanic acid 100mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "25 mg/kg of amoxicillin IV slowly every 8 hours (under 3 months every 12 hours)",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "Deep, face, hand, joint, or ill with it. Stocked from the district hospital up. Never with a penicillin allergy.",
    "link": "#/drug/coamoxiclav",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: CrCl 10 to 30, every 12 hours; under 10, once a day."}
    ],
    "sources": ["neml2025", "nice-ng184"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "250 IU IM once, the same at every age, in another limb than the vaccine", "calc": null},
    "note": "Deep or dirty wound and under 3 tetanus doses ever, or not known. 500 IU when over 24 hours old or full of dirt. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "For the pain; 20 minutes before the washing and the RIG.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Washing prevents more infection than any medicine. Look at the wound again in 1 to 2 days.",
  "weights": {"animal-bite": 2.4}
 },
 "bite-infected": {
  "page": "animal-bite-wounds",
  "sources": ["nice-ng184", "guide", "neml2025", "murtagh-ch122"],
  "act": {
   "text": "Infected bite with confusion, tachypnoea or hypotension: sepsis. IV antibiotic now (see Treatment), IV fluids, refer",
   "words": ["sepsis", "septic", "septic shock"],
   "all": [
    [
     "fever",
     "febrile",
     "chills",
     "rigors",
     "shivering",
     "high temperature",
     "infected",
     "wound infected",
     "infected wound",
     "wound is infected",
     "pus",
     "red and swollen",
     "swollen and red",
     "redness",
     "red and hot",
     "hot and red",
     "hot swollen",
     "spreading redness",
     "redness spreading",
     "red streak",
     "red streaks",
     "abscess",
     "foul smell",
     "foul smelling",
     "discharge from wound",
     "discharge from the wound",
     "pus from the wound",
     "pus from wound",
     "red hot or pus"
    ],
    [
     "confused",
     "confusion",
     "drowsy",
     "drowsiness",
     "unconscious",
     "fast breathing",
     "breathless",
     "collapsed",
     "collapse",
     "fainted",
     "in shock",
     "shock",
     "cold hands",
     "cold peripheries",
     "mottled",
     "purple rash",
     "purpura",
     "bp 40",
     "bp 41",
     "bp 42",
     "bp 43",
     "bp 44",
     "bp 45",
     "bp 46",
     "bp 47",
     "bp 48",
     "bp 49",
     "bp 50",
     "bp 51",
     "bp 52",
     "bp 53",
     "bp 54",
     "bp 55",
     "bp 56",
     "bp 57",
     "bp 58",
     "bp 59",
     "bp 60",
     "bp 61",
     "bp 62",
     "bp 63",
     "bp 64",
     "bp 65",
     "bp 66",
     "bp 67",
     "bp 68",
     "bp 69",
     "bp 70",
     "bp 71",
     "bp 72",
     "bp 73",
     "bp 74",
     "bp 75",
     "bp 76",
     "bp 77",
     "bp 78",
     "bp 79",
     "bp 80",
     "bp 81",
     "bp 82",
     "bp 83",
     "bp 84",
     "bp 85",
     "bp 86",
     "bp 87",
     "bp 88",
     "bp 89",
     "low bp",
     "bp low",
     "bp is low",
     "hypotension",
     "hypotensive",
     "bp falling",
     "bp not recordable",
     "bp unrecordable",
     "unrecordable bp",
     "bp not measurable",
     "no recordable bp",
     "weak pulse",
     "pulse weak",
     "pulse not felt",
     "thready pulse",
     "pulse thready"
    ]
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 200mg + Trimethoprim 40mg) /5mL syrup (60mL) bottle",
    "classes": ["sulfonamide"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg of trimethoprim orally twice a day for 5 days",
     "calc": {"mgPerKg": 4, "maxMg": 160, "per": "dose", "roundTo": 4, "perMl": 8}
    },
    "note": "Together with metronidazole. NICE's choice under 12 years when oral co-amoxiclav is not to be had (the NEML has it only for the vein). The syrup holds 40 mg of trimethoprim in 5 mL.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["nice-ng184", "neml2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "7.5 mg/kg orally 3 times a day for 5 days, 7 if slow",
     "calc": {"mgPerKg": 7.5, "maxMg": 400, "per": "dose", "roundTo": 25}
    },
    "note": "Together with the other one, never alone. Under 12 years and co-trimoxazole does not suit: IV co-amoxiclav, from the district hospital up. Bitter: crush it into something sweet.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["nice-ng184", "guide"]
   },
   {
    "child": true,
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {
     "text": "2.2 mg/kg orally twice a day for 5 days",
     "calc": {"mgPerKg": 2.2, "maxMg": 100, "per": "dose", "roundTo": 5, "perMl": 10}
    },
    "note": "Only from 12 years. Instead of co-trimoxazole, always with metronidazole. Open the capsule into 10 mL of water (10 mg in each mL) for a small dose. Upright for 30 minutes after.",
    "link": "#/drug/doxycycline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 12},
    "renal": [],
    "sources": ["nice-ng184", "neml2025"]
   },
   {
    "child": true,
    "formulary": "AMOXICILLIN + CLAVULANIC ACID",
    "formulation": "Amoxicillin 500mg + clavulanic acid 100mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "25 mg/kg of amoxicillin IV slowly every 8 hours (under 3 months every 12 hours)",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "Deep, face, hand, joint, or ill with it. Stocked from the district hospital up. Never with a penicillin allergy.",
    "link": "#/drug/coamoxiclav",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: CrCl 10 to 30, every 12 hours; under 10, once a day."}
    ],
    "sources": ["neml2025", "nice-ng184"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "50 to 80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found. The sum is for 50",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "With IV metronidazole, when the first one does not suit or the child is very ill. From a PHC: the first dose, then refer.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "7.5 mg/kg IV over 20 minutes, 8-hourly",
     "calc": {"mgPerKg": 7.5, "maxMg": 500, "per": "dose", "roundTo": 5, "perMl": 5}
    },
    "note": "Add it when the bowel may have burst.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "For the pain; 20 minutes before the washing and the RIG.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Open it, wash it, draw round the redness, raise the limb, and look again tomorrow. Refer a hand, a face or a fever.",
  "weights": {"animal-bite": 1.0}
 },
 "bite-deep": {
  "page": "hand-injuries",
  "sources": ["nice-ng184", "guide", "murtagh-ch122", "neml2025"],
  "act": {
   "text": "A finger that will not move, a hot joint, or tendon or bone in view: splint it, raise it, nil by mouth, surgeon today",
   "words": [
    "cannot bend finger",
    "cannot bend fingers",
    "cannot bend thumb",
    "cannot bend toe",
    "cannot bend index finger",
    "cannot bend middle finger",
    "cannot bend ring finger",
    "cannot bend little finger",
    "cannot bend the finger",
    "cannot bend the fingers",
    "cannot bend the thumb",
    "cannot bend the toe",
    "cannot bend the index finger",
    "cannot bend the middle finger",
    "cannot bend the ring finger",
    "cannot bend the little finger",
    "cannot bend his finger",
    "cannot bend his fingers",
    "cannot bend his thumb",
    "cannot bend his toe",
    "cannot bend his index finger",
    "cannot bend his middle finger",
    "cannot bend his ring finger",
    "cannot bend his little finger",
    "cannot bend her finger",
    "cannot bend her fingers",
    "cannot bend her thumb",
    "cannot bend her toe",
    "cannot bend her index finger",
    "cannot bend her middle finger",
    "cannot bend her ring finger",
    "cannot bend her little finger",
    "cannot straighten finger",
    "cannot straighten fingers",
    "cannot straighten thumb",
    "cannot straighten toe",
    "cannot straighten index finger",
    "cannot straighten middle finger",
    "cannot straighten ring finger",
    "cannot straighten little finger",
    "cannot straighten the finger",
    "cannot straighten the fingers",
    "cannot straighten the thumb",
    "cannot straighten the toe",
    "cannot straighten the index finger",
    "cannot straighten the middle finger",
    "cannot straighten the ring finger",
    "cannot straighten the little finger",
    "cannot straighten his finger",
    "cannot straighten his fingers",
    "cannot straighten his thumb",
    "cannot straighten his toe",
    "cannot straighten his index finger",
    "cannot straighten his middle finger",
    "cannot straighten his ring finger",
    "cannot straighten his little finger",
    "cannot straighten her finger",
    "cannot straighten her fingers",
    "cannot straighten her thumb",
    "cannot straighten her toe",
    "cannot straighten her index finger",
    "cannot straighten her middle finger",
    "cannot straighten her ring finger",
    "cannot straighten her little finger",
    "cannot flex finger",
    "cannot flex fingers",
    "cannot flex thumb",
    "cannot flex toe",
    "cannot flex index finger",
    "cannot flex middle finger",
    "cannot flex ring finger",
    "cannot flex little finger",
    "cannot flex the finger",
    "cannot flex the fingers",
    "cannot flex the thumb",
    "cannot flex the toe",
    "cannot flex the index finger",
    "cannot flex the middle finger",
    "cannot flex the ring finger",
    "cannot flex the little finger",
    "cannot flex his finger",
    "cannot flex his fingers",
    "cannot flex his thumb",
    "cannot flex his toe",
    "cannot flex his index finger",
    "cannot flex his middle finger",
    "cannot flex his ring finger",
    "cannot flex his little finger",
    "cannot flex her finger",
    "cannot flex her fingers",
    "cannot flex her thumb",
    "cannot flex her toe",
    "cannot flex her index finger",
    "cannot flex her middle finger",
    "cannot flex her ring finger",
    "cannot flex her little finger",
    "cannot extend finger",
    "cannot extend fingers",
    "cannot extend thumb",
    "cannot extend toe",
    "cannot extend index finger",
    "cannot extend middle finger",
    "cannot extend ring finger",
    "cannot extend little finger",
    "cannot extend the finger",
    "cannot extend the fingers",
    "cannot extend the thumb",
    "cannot extend the toe",
    "cannot extend the index finger",
    "cannot extend the middle finger",
    "cannot extend the ring finger",
    "cannot extend the little finger",
    "cannot extend his finger",
    "cannot extend his fingers",
    "cannot extend his thumb",
    "cannot extend his toe",
    "cannot extend his index finger",
    "cannot extend his middle finger",
    "cannot extend his ring finger",
    "cannot extend his little finger",
    "cannot extend her finger",
    "cannot extend her fingers",
    "cannot extend her thumb",
    "cannot extend her toe",
    "cannot extend her index finger",
    "cannot extend her middle finger",
    "cannot extend her ring finger",
    "cannot extend her little finger",
    "cannot move finger",
    "cannot move fingers",
    "cannot move thumb",
    "cannot move toe",
    "cannot move index finger",
    "cannot move middle finger",
    "cannot move ring finger",
    "cannot move little finger",
    "cannot move the finger",
    "cannot move the fingers",
    "cannot move the thumb",
    "cannot move the toe",
    "cannot move the index finger",
    "cannot move the middle finger",
    "cannot move the ring finger",
    "cannot move the little finger",
    "cannot move his finger",
    "cannot move his fingers",
    "cannot move his thumb",
    "cannot move his toe",
    "cannot move his index finger",
    "cannot move his middle finger",
    "cannot move his ring finger",
    "cannot move his little finger",
    "cannot move her finger",
    "cannot move her fingers",
    "cannot move her thumb",
    "cannot move her toe",
    "cannot move her index finger",
    "cannot move her middle finger",
    "cannot move her ring finger",
    "cannot move her little finger",
    "can t bend finger",
    "can t bend fingers",
    "can t bend thumb",
    "can t bend toe",
    "can t bend index finger",
    "can t bend middle finger",
    "can t bend ring finger",
    "can t bend little finger",
    "can t bend the finger",
    "can t bend the fingers",
    "can t bend the thumb",
    "can t bend the toe",
    "can t bend the index finger",
    "can t bend the middle finger",
    "can t bend the ring finger",
    "can t bend the little finger",
    "can t bend his finger",
    "can t bend his fingers",
    "can t bend his thumb",
    "can t bend his toe",
    "can t bend his index finger",
    "can t bend his middle finger",
    "can t bend his ring finger",
    "can t bend his little finger",
    "can t bend her finger",
    "can t bend her fingers",
    "can t bend her thumb",
    "can t bend her toe",
    "can t bend her index finger",
    "can t bend her middle finger",
    "can t bend her ring finger",
    "can t bend her little finger",
    "can t straighten finger",
    "can t straighten fingers",
    "can t straighten thumb",
    "can t straighten toe",
    "can t straighten index finger",
    "can t straighten middle finger",
    "can t straighten ring finger",
    "can t straighten little finger",
    "can t straighten the finger",
    "can t straighten the fingers",
    "can t straighten the thumb",
    "can t straighten the toe",
    "can t straighten the index finger",
    "can t straighten the middle finger",
    "can t straighten the ring finger",
    "can t straighten the little finger",
    "can t straighten his finger",
    "can t straighten his fingers",
    "can t straighten his thumb",
    "can t straighten his toe",
    "can t straighten his index finger",
    "can t straighten his middle finger",
    "can t straighten his ring finger",
    "can t straighten his little finger",
    "can t straighten her finger",
    "can t straighten her fingers",
    "can t straighten her thumb",
    "can t straighten her toe",
    "can t straighten her index finger",
    "can t straighten her middle finger",
    "can t straighten her ring finger",
    "can t straighten her little finger",
    "can t flex finger",
    "can t flex fingers",
    "can t flex thumb",
    "can t flex toe",
    "can t flex index finger",
    "can t flex middle finger",
    "can t flex ring finger",
    "can t flex little finger",
    "can t flex the finger",
    "can t flex the fingers",
    "can t flex the thumb",
    "can t flex the toe",
    "can t flex the index finger",
    "can t flex the middle finger",
    "can t flex the ring finger",
    "can t flex the little finger",
    "can t flex his finger",
    "can t flex his fingers",
    "can t flex his thumb",
    "can t flex his toe",
    "can t flex his index finger",
    "can t flex his middle finger",
    "can t flex his ring finger",
    "can t flex his little finger",
    "can t flex her finger",
    "can t flex her fingers",
    "can t flex her thumb",
    "can t flex her toe",
    "can t flex her index finger",
    "can t flex her middle finger",
    "can t flex her ring finger",
    "can t flex her little finger",
    "can t extend finger",
    "can t extend fingers",
    "can t extend thumb",
    "can t extend toe",
    "can t extend index finger",
    "can t extend middle finger",
    "can t extend ring finger",
    "can t extend little finger",
    "can t extend the finger",
    "can t extend the fingers",
    "can t extend the thumb",
    "can t extend the toe",
    "can t extend the index finger",
    "can t extend the middle finger",
    "can t extend the ring finger",
    "can t extend the little finger",
    "can t extend his finger",
    "can t extend his fingers",
    "can t extend his thumb",
    "can t extend his toe",
    "can t extend his index finger",
    "can t extend his middle finger",
    "can t extend his ring finger",
    "can t extend his little finger",
    "can t extend her finger",
    "can t extend her fingers",
    "can t extend her thumb",
    "can t extend her toe",
    "can t extend her index finger",
    "can t extend her middle finger",
    "can t extend her ring finger",
    "can t extend her little finger",
    "can t move finger",
    "can t move fingers",
    "can t move thumb",
    "can t move toe",
    "can t move index finger",
    "can t move middle finger",
    "can t move ring finger",
    "can t move little finger",
    "can t move the finger",
    "can t move the fingers",
    "can t move the thumb",
    "can t move the toe",
    "can t move the index finger",
    "can t move the middle finger",
    "can t move the ring finger",
    "can t move the little finger",
    "can t move his finger",
    "can t move his fingers",
    "can t move his thumb",
    "can t move his toe",
    "can t move his index finger",
    "can t move his middle finger",
    "can t move his ring finger",
    "can t move his little finger",
    "can t move her finger",
    "can t move her fingers",
    "can t move her thumb",
    "can t move her toe",
    "can t move her index finger",
    "can t move her middle finger",
    "can t move her ring finger",
    "can t move her little finger",
    "unable to bend finger",
    "unable to bend fingers",
    "unable to bend thumb",
    "unable to bend toe",
    "unable to bend index finger",
    "unable to bend middle finger",
    "unable to bend ring finger",
    "unable to bend little finger",
    "unable to bend the finger",
    "unable to bend the fingers",
    "unable to bend the thumb",
    "unable to bend the toe",
    "unable to bend the index finger",
    "unable to bend the middle finger",
    "unable to bend the ring finger",
    "unable to bend the little finger",
    "unable to bend his finger",
    "unable to bend his fingers",
    "unable to bend his thumb",
    "unable to bend his toe",
    "unable to bend his index finger",
    "unable to bend his middle finger",
    "unable to bend his ring finger",
    "unable to bend his little finger",
    "unable to bend her finger",
    "unable to bend her fingers",
    "unable to bend her thumb",
    "unable to bend her toe",
    "unable to bend her index finger",
    "unable to bend her middle finger",
    "unable to bend her ring finger",
    "unable to bend her little finger",
    "unable to straighten finger",
    "unable to straighten fingers",
    "unable to straighten thumb",
    "unable to straighten toe",
    "unable to straighten index finger",
    "unable to straighten middle finger",
    "unable to straighten ring finger",
    "unable to straighten little finger",
    "unable to straighten the finger",
    "unable to straighten the fingers",
    "unable to straighten the thumb",
    "unable to straighten the toe",
    "unable to straighten the index finger",
    "unable to straighten the middle finger",
    "unable to straighten the ring finger",
    "unable to straighten the little finger",
    "unable to straighten his finger",
    "unable to straighten his fingers",
    "unable to straighten his thumb",
    "unable to straighten his toe",
    "unable to straighten his index finger",
    "unable to straighten his middle finger",
    "unable to straighten his ring finger",
    "unable to straighten his little finger",
    "unable to straighten her finger",
    "unable to straighten her fingers",
    "unable to straighten her thumb",
    "unable to straighten her toe",
    "unable to straighten her index finger",
    "unable to straighten her middle finger",
    "unable to straighten her ring finger",
    "unable to straighten her little finger",
    "unable to flex finger",
    "unable to flex fingers",
    "unable to flex thumb",
    "unable to flex toe",
    "unable to flex index finger",
    "unable to flex middle finger",
    "unable to flex ring finger",
    "unable to flex little finger",
    "unable to flex the finger",
    "unable to flex the fingers",
    "unable to flex the thumb",
    "unable to flex the toe",
    "unable to flex the index finger",
    "unable to flex the middle finger",
    "unable to flex the ring finger",
    "unable to flex the little finger",
    "unable to flex his finger",
    "unable to flex his fingers",
    "unable to flex his thumb",
    "unable to flex his toe",
    "unable to flex his index finger",
    "unable to flex his middle finger",
    "unable to flex his ring finger",
    "unable to flex his little finger",
    "unable to flex her finger",
    "unable to flex her fingers",
    "unable to flex her thumb",
    "unable to flex her toe",
    "unable to flex her index finger",
    "unable to flex her middle finger",
    "unable to flex her ring finger",
    "unable to flex her little finger",
    "unable to extend finger",
    "unable to extend fingers",
    "unable to extend thumb",
    "unable to extend toe",
    "unable to extend index finger",
    "unable to extend middle finger",
    "unable to extend ring finger",
    "unable to extend little finger",
    "unable to extend the finger",
    "unable to extend the fingers",
    "unable to extend the thumb",
    "unable to extend the toe",
    "unable to extend the index finger",
    "unable to extend the middle finger",
    "unable to extend the ring finger",
    "unable to extend the little finger",
    "unable to extend his finger",
    "unable to extend his fingers",
    "unable to extend his thumb",
    "unable to extend his toe",
    "unable to extend his index finger",
    "unable to extend his middle finger",
    "unable to extend his ring finger",
    "unable to extend his little finger",
    "unable to extend her finger",
    "unable to extend her fingers",
    "unable to extend her thumb",
    "unable to extend her toe",
    "unable to extend her index finger",
    "unable to extend her middle finger",
    "unable to extend her ring finger",
    "unable to extend her little finger",
    "unable to move finger",
    "unable to move fingers",
    "unable to move thumb",
    "unable to move toe",
    "unable to move index finger",
    "unable to move middle finger",
    "unable to move ring finger",
    "unable to move little finger",
    "unable to move the finger",
    "unable to move the fingers",
    "unable to move the thumb",
    "unable to move the toe",
    "unable to move the index finger",
    "unable to move the middle finger",
    "unable to move the ring finger",
    "unable to move the little finger",
    "unable to move his finger",
    "unable to move his fingers",
    "unable to move his thumb",
    "unable to move his toe",
    "unable to move his index finger",
    "unable to move his middle finger",
    "unable to move his ring finger",
    "unable to move his little finger",
    "unable to move her finger",
    "unable to move her fingers",
    "unable to move her thumb",
    "unable to move her toe",
    "unable to move her index finger",
    "unable to move her middle finger",
    "unable to move her ring finger",
    "unable to move her little finger",
    "not able to bend finger",
    "not able to bend fingers",
    "not able to bend thumb",
    "not able to bend toe",
    "not able to bend index finger",
    "not able to bend middle finger",
    "not able to bend ring finger",
    "not able to bend little finger",
    "not able to bend the finger",
    "not able to bend the fingers",
    "not able to bend the thumb",
    "not able to bend the toe",
    "not able to bend the index finger",
    "not able to bend the middle finger",
    "not able to bend the ring finger",
    "not able to bend the little finger",
    "not able to bend his finger",
    "not able to bend his fingers",
    "not able to bend his thumb",
    "not able to bend his toe",
    "not able to bend his index finger",
    "not able to bend his middle finger",
    "not able to bend his ring finger",
    "not able to bend his little finger",
    "not able to bend her finger",
    "not able to bend her fingers",
    "not able to bend her thumb",
    "not able to bend her toe",
    "not able to bend her index finger",
    "not able to bend her middle finger",
    "not able to bend her ring finger",
    "not able to bend her little finger",
    "not able to straighten finger",
    "not able to straighten fingers",
    "not able to straighten thumb",
    "not able to straighten toe",
    "not able to straighten index finger",
    "not able to straighten middle finger",
    "not able to straighten ring finger",
    "not able to straighten little finger",
    "not able to straighten the finger",
    "not able to straighten the fingers",
    "not able to straighten the thumb",
    "not able to straighten the toe",
    "not able to straighten the index finger",
    "not able to straighten the middle finger",
    "not able to straighten the ring finger",
    "not able to straighten the little finger",
    "not able to straighten his finger",
    "not able to straighten his fingers",
    "not able to straighten his thumb",
    "not able to straighten his toe",
    "not able to straighten his index finger",
    "not able to straighten his middle finger",
    "not able to straighten his ring finger",
    "not able to straighten his little finger",
    "not able to straighten her finger",
    "not able to straighten her fingers",
    "not able to straighten her thumb",
    "not able to straighten her toe",
    "not able to straighten her index finger",
    "not able to straighten her middle finger",
    "not able to straighten her ring finger",
    "not able to straighten her little finger",
    "not able to flex finger",
    "not able to flex fingers",
    "not able to flex thumb",
    "not able to flex toe",
    "not able to flex index finger",
    "not able to flex middle finger",
    "not able to flex ring finger",
    "not able to flex little finger",
    "not able to flex the finger",
    "not able to flex the fingers",
    "not able to flex the thumb",
    "not able to flex the toe",
    "not able to flex the index finger",
    "not able to flex the middle finger",
    "not able to flex the ring finger",
    "not able to flex the little finger",
    "not able to flex his finger",
    "not able to flex his fingers",
    "not able to flex his thumb",
    "not able to flex his toe",
    "not able to flex his index finger",
    "not able to flex his middle finger",
    "not able to flex his ring finger",
    "not able to flex his little finger",
    "not able to flex her finger",
    "not able to flex her fingers",
    "not able to flex her thumb",
    "not able to flex her toe",
    "not able to flex her index finger",
    "not able to flex her middle finger",
    "not able to flex her ring finger",
    "not able to flex her little finger",
    "not able to extend finger",
    "not able to extend fingers",
    "not able to extend thumb",
    "not able to extend toe",
    "not able to extend index finger",
    "not able to extend middle finger",
    "not able to extend ring finger",
    "not able to extend little finger",
    "not able to extend the finger",
    "not able to extend the fingers",
    "not able to extend the thumb",
    "not able to extend the toe",
    "not able to extend the index finger",
    "not able to extend the middle finger",
    "not able to extend the ring finger",
    "not able to extend the little finger",
    "not able to extend his finger",
    "not able to extend his fingers",
    "not able to extend his thumb",
    "not able to extend his toe",
    "not able to extend his index finger",
    "not able to extend his middle finger",
    "not able to extend his ring finger",
    "not able to extend his little finger",
    "not able to extend her finger",
    "not able to extend her fingers",
    "not able to extend her thumb",
    "not able to extend her toe",
    "not able to extend her index finger",
    "not able to extend her middle finger",
    "not able to extend her ring finger",
    "not able to extend her little finger",
    "not able to move finger",
    "not able to move fingers",
    "not able to move thumb",
    "not able to move toe",
    "not able to move index finger",
    "not able to move middle finger",
    "not able to move ring finger",
    "not able to move little finger",
    "not able to move the finger",
    "not able to move the fingers",
    "not able to move the thumb",
    "not able to move the toe",
    "not able to move the index finger",
    "not able to move the middle finger",
    "not able to move the ring finger",
    "not able to move the little finger",
    "not able to move his finger",
    "not able to move his fingers",
    "not able to move his thumb",
    "not able to move his toe",
    "not able to move his index finger",
    "not able to move his middle finger",
    "not able to move his ring finger",
    "not able to move his little finger",
    "not able to move her finger",
    "not able to move her fingers",
    "not able to move her thumb",
    "not able to move her toe",
    "not able to move her index finger",
    "not able to move her middle finger",
    "not able to move her ring finger",
    "not able to move her little finger",
    "pain on bending finger",
    "pain on bending fingers",
    "pain on bending thumb",
    "pain on bending the finger",
    "pain on bending the fingers",
    "pain on bending the thumb",
    "pain on straightening finger",
    "pain on straightening fingers",
    "pain on straightening thumb",
    "pain on straightening the finger",
    "pain on straightening the fingers",
    "pain on straightening the thumb",
    "pain on moving finger",
    "pain on moving fingers",
    "pain on moving thumb",
    "pain on moving the finger",
    "pain on moving the fingers",
    "pain on moving the thumb",
    "pain on extending finger",
    "pain on extending fingers",
    "pain on extending thumb",
    "pain on extending the finger",
    "pain on extending the fingers",
    "pain on extending the thumb",
    "difficulty in bending finger",
    "difficulty in bending fingers",
    "difficulty in bending thumb",
    "difficulty in bending the finger",
    "difficulty in bending the fingers",
    "difficulty in bending the thumb",
    "difficulty in straightening finger",
    "difficulty in straightening fingers",
    "difficulty in straightening thumb",
    "difficulty in straightening the finger",
    "difficulty in straightening the fingers",
    "difficulty in straightening the thumb",
    "difficulty in moving finger",
    "difficulty in moving fingers",
    "difficulty in moving thumb",
    "difficulty in moving the finger",
    "difficulty in moving the fingers",
    "difficulty in moving the thumb",
    "difficulty in extending finger",
    "difficulty in extending fingers",
    "difficulty in extending thumb",
    "difficulty in extending the finger",
    "difficulty in extending the fingers",
    "difficulty in extending the thumb",
    "difficulty bending finger",
    "difficulty bending fingers",
    "difficulty bending thumb",
    "difficulty bending the finger",
    "difficulty bending the fingers",
    "difficulty bending the thumb",
    "difficulty straightening finger",
    "difficulty straightening fingers",
    "difficulty straightening thumb",
    "difficulty straightening the finger",
    "difficulty straightening the fingers",
    "difficulty straightening the thumb",
    "difficulty moving finger",
    "difficulty moving fingers",
    "difficulty moving thumb",
    "difficulty moving the finger",
    "difficulty moving the fingers",
    "difficulty moving the thumb",
    "difficulty extending finger",
    "difficulty extending fingers",
    "difficulty extending thumb",
    "difficulty extending the finger",
    "difficulty extending the fingers",
    "difficulty extending the thumb",
    "finger held bent",
    "finger bent",
    "finger is held bent",
    "finger stuck",
    "tendon seen",
    "tendon cut",
    "tendon exposed",
    "tendon visible",
    "cut tendon",
    "tendon injury",
    "bone seen",
    "bone exposed",
    "bone visible",
    "exposed bone",
    "open joint",
    "joint open",
    "into the joint",
    "joint swollen",
    "joint swollen and hot",
    "swollen joint",
    "hot swollen joint",
    "knuckle swollen",
    "swollen knuckle",
    "whole finger swollen",
    "finger swollen like a sausage",
    "crepitus",
    "gas in tissue"
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN + CLAVULANIC ACID",
    "formulation": "Amoxicillin 500mg + clavulanic acid 100mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "25 mg/kg of amoxicillin IV slowly every 8 hours (under 3 months every 12 hours)",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "Deep, face, hand, joint, or ill with it. Stocked from the district hospital up. Never with a penicillin allergy.",
    "link": "#/drug/coamoxiclav",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: CrCl 10 to 30, every 12 hours; under 10, once a day."}
    ],
    "sources": ["neml2025", "nice-ng184"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "50 to 80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found. The sum is for 50",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "With IV metronidazole. From a PHC: the first dose, then refer.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "7.5 mg/kg IV over 20 minutes, 8-hourly",
     "calc": {"mgPerKg": 7.5, "maxMg": 500, "per": "dose", "roundTo": 5, "perMl": 5}
    },
    "note": "Add it when the bowel may have burst.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "250 IU IM once, the same at every age, in another limb than the vaccine", "calc": null},
    "note": "Deep or dirty wound and under 3 tetanus doses ever, or not known. 500 IU when over 24 hours old or full of dirt. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "For the pain; 20 minutes before the washing and the RIG.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Splint the hand, hold it high, nil by mouth, and send to a surgeon today.",
  "weights": {"animal-bite": 1.2}
 },
 "human-bite": {
  "page": "animal-bite-wounds",
  "sources": ["nice-ng184", "guide", "neml2025", "murtagh-ch122"],
  "ask": [
   "Did it draw blood, and from whom?",
   "Another child, or an adult? Over 3 cm between the eye teeth: an adult's mouth.",
   "HIV or hepatitis B in either one?",
   "Three pentavalent doses on the card? Then hepatitis B is covered.",
   "Marks elsewhere, a story that does not fit? Think of abuse."
  ],
  "act": {
   "text": "HIV on either side, and blood passed: the medicine works only if started within 72 hours. Ring the regional hospital now",
   "words": [
    "hiv positive",
    "hiv reactive",
    "hiv pos",
    "known hiv",
    "has hiv",
    "with hiv",
    "living with hiv",
    "is hiv",
    "plhiv",
    "aids",
    "on art"
   ],
   "unless": ["hiv negative", "hiv non reactive", "hiv nonreactive", "hiv neg", "known hiv negative"]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 200mg + Trimethoprim 40mg) /5mL syrup (60mL) bottle",
    "classes": ["sulfonamide"],
    "role": "first-line",
    "dose": {
     "text": "4 mg/kg of trimethoprim orally twice a day for 3 days",
     "calc": {"mgPerKg": 4, "maxMg": 160, "per": "dose", "roundTo": 4, "perMl": 8}
    },
    "note": "Together with metronidazole. NICE's choice under 12 years when oral co-amoxiclav is not to be had (the NEML has it only for the vein). The syrup holds 40 mg of trimethoprim in 5 mL.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["nice-ng184", "neml2025"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "7.5 mg/kg orally 3 times a day for 3 days",
     "calc": {"mgPerKg": 7.5, "maxMg": 400, "per": "dose", "roundTo": 25}
    },
    "note": "Together with the other one, never alone. Under 12 years and co-trimoxazole does not suit: IV co-amoxiclav, from the district hospital up. Bitter: crush it into something sweet.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["nice-ng184", "guide"]
   },
   {
    "child": true,
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {
     "text": "2.2 mg/kg orally twice a day for 3 days",
     "calc": {"mgPerKg": 2.2, "maxMg": 100, "per": "dose", "roundTo": 5, "perMl": 10}
    },
    "note": "Only from 12 years. Instead of co-trimoxazole, always with metronidazole. Open the capsule into 10 mL of water (10 mg in each mL) for a small dose. Upright for 30 minutes after.",
    "link": "#/drug/doxycycline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 12},
    "renal": [],
    "sources": ["nice-ng184", "neml2025"]
   },
   {
    "child": true,
    "formulary": "AMOXICILLIN + CLAVULANIC ACID",
    "formulation": "Amoxicillin 500mg + clavulanic acid 100mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "25 mg/kg of amoxicillin IV slowly every 8 hours (under 3 months every 12 hours)",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "Deep, face, hand, joint, or ill with it. Stocked from the district hospital up. Never with a penicillin allergy.",
    "link": "#/drug/coamoxiclav",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: CrCl 10 to 30, every 12 hours; under 10, once a day."}
    ],
    "sources": ["neml2025", "nice-ng184"]
   },
   {
    "child": true,
    "formulary": "HEPATITIS B VACCINE",
    "formulation": "Hepatitis B vaccine injection with vaccine vial monitor (10mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM now, after 1 month and after 6 months", "calc": null},
    "note": "Only if the three pentavalent doses are not on the card.",
    "link": "#/drug/hepb_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "child": true,
    "formulary": "ABACAVIR + LAMIVUDINE + DOLUTEGRAVIR (paediatric)",
    "formulation": "Abacavir 60mg + Lamivudine 30mg + Dolutegravir 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "By weight, once a day for 28 days, the first dose now, within 72 hours",
     "calc": {
      "bands": [
       {"from": 6, "to": 10, "text": "3 tablets"},
       {"from": 10, "to": 14, "text": "4 tablets"},
       {"from": 14, "to": 20, "text": "5 tablets"},
       {"from": 20, "to": 25, "text": "6 tablets"},
       {"from": 25, "text": "ask the regional hospital"}
      ]
     }
    },
    "note": "Only when blood was passed and HIV is known or likely. Ring the regional hospital first. Disperse in water. From 25 kg: ask for the adult tablet.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "For the pain; 20 minutes before the washing and the RIG.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Wash, leave it open, and look again in 1 to 2 days.",
  "weights": {"animal-bite": 0.1}
 },
 "monkey-bite": {
  "page": "animal-bite-wounds",
  "sources": ["cdc-bvirus", "rabies-bt2024", "guide", "neml2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 mL intradermally at 2 places on days 0, 3 and 7",
     "calc": {
      "ageBands": [
       {"to": 24, "text": "front outer side of both thighs"},
       {"from": 24, "text": "both upper arms"}
      ]
     }
    },
    "note": "The same dose at every age and weight. Each dose must raise a pale blister; if not, give that one again beside it. Never in the buttock. Late for a dose: go on from there. Watch for 15 to 20 minutes.",
    "link": "#/drug/rabies_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "250 IU IM once, the same at every age, in another limb than the vaccine", "calc": null},
    "note": "Deep or dirty wound and under 3 tetanus doses ever, or not known. 500 IU when over 24 hours old or full of dirt. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Wash for 15 minutes and start the rabies steps (category III: RIG too). Ring the regional hospital the same day about B virus: the child's dose of the medicine against it is not in our national documents.",
  "weights": {"animal-bite": 0.1}
 },
 "rat-bite": {
  "page": "animal-bite-wounds",
  "sources": ["rabies-bt2024", "cdc-ratbite", "guide", "neml2025"],
  "treatment": [
   {
    "child": true,
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 125mg/5mL syrup (100mL) Suspension",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "25 mg/kg orally twice a day for 7 days",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25, "perMl": 25}
    },
    "note": "For rat-bite fever: fever, rash or arthralgia later. A plain rat bite needs only washing.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025"]
   },
   {
    "child": true,
    "formulary": "BENZYLPENICILLIN (Penicillin G)",
    "formulation": "Benzylpenicillin 3g (5 million IU) powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "50,000 units/kg (30 mg/kg) IV 6-hourly",
     "calc": {"mgPerKg": 30, "maxMg": 2400, "per": "dose", "roundTo": 15}
    },
    "note": "Rat-bite fever and ill: 7 days or more.",
    "link": "#/drug/benzylpenicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, a full first dose, then half that dose every 4 to 5 hours."
     },
     {
      "belowCrcl": 10,
      "action": "warn",
      "text": "NEMF: CrCl under 10, a full first dose, then half that dose every 8 to 10 hours."
     }
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "250 IU IM once, the same at every age, in another limb than the vaccine", "calc": null},
    "note": "Deep or dirty wound and under 3 tetanus doses ever, or not known. 500 IU when over 24 hours old or full of dirt. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "For the pain; 20 minutes before the washing and the RIG.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "No rabies vaccine. Wash, check tetanus, and say when to come back.",
  "weights": {"animal-bite": 0.1}
 },
 "mauling": {
  "page": "wild-animal-attacks",
  "sources": ["guide", "bear2020", "stg2024", "rabies-bt2024", "nice-ng184"],
  "act": {
   "text": "Airway, neck, breathing and bleeding first; then the eyes, skull, chest and abdomen. Surgeon now",
   "words": [
    "heavy bleeding",
    "profuse bleeding",
    "bleeding profusely",
    "bleeding a lot",
    "spurting",
    "scalp torn",
    "scalp avulsion",
    "face torn",
    "bowel out",
    "intestine out",
    "eye injury",
    "eyeball",
    "skull",
    "open fracture",
    "amputated",
    "degloved",
    "degloving",
    "difficulty breathing",
    "stab in the chest",
    "wound on the chest",
    "wound on the abdomen",
    "wound in the chest",
    "wound in the abdomen",
    "gored",
    "goring",
    "trampled",
    "mauled",
    "mauling",
    "bear bite",
    "bear bites",
    "bear attack",
    "bear attacked",
    "bear mauling",
    "bear maul",
    "bear bit",
    "black bear bite",
    "black bear bites",
    "black bear attack",
    "black bear attacked",
    "black bear mauling",
    "black bear maul",
    "black bear bit",
    "himalayan bear bite",
    "himalayan bear bites",
    "himalayan bear attack",
    "himalayan bear attacked",
    "himalayan bear mauling",
    "himalayan bear maul",
    "himalayan bear bit",
    "leopard bite",
    "leopard bites",
    "leopard attack",
    "leopard attacked",
    "leopard mauling",
    "leopard maul",
    "leopard bit",
    "snow leopard bite",
    "snow leopard bites",
    "snow leopard attack",
    "snow leopard attacked",
    "snow leopard mauling",
    "snow leopard maul",
    "snow leopard bit",
    "tiger bite",
    "tiger bites",
    "tiger attack",
    "tiger attacked",
    "tiger mauling",
    "tiger maul",
    "tiger bit",
    "boar bite",
    "boar bites",
    "boar attack",
    "boar attacked",
    "boar mauling",
    "boar maul",
    "boar bit",
    "wild boar bite",
    "wild boar bites",
    "wild boar attack",
    "wild boar attacked",
    "wild boar mauling",
    "wild boar maul",
    "wild boar bit",
    "wild pig bite",
    "wild pig bites",
    "wild pig attack",
    "wild pig attacked",
    "wild pig mauling",
    "wild pig maul",
    "wild pig bit",
    "elephant bite",
    "elephant bites",
    "elephant attack",
    "elephant attacked",
    "elephant mauling",
    "elephant maul",
    "elephant bit",
    "bull bite",
    "bull bites",
    "bull attack",
    "bull attacked",
    "bull mauling",
    "bull maul",
    "bull bit",
    "yak bite",
    "yak bites",
    "yak attack",
    "yak attacked",
    "yak mauling",
    "yak maul",
    "yak bit",
    "buffalo bite",
    "buffalo bites",
    "buffalo attack",
    "buffalo attacked",
    "buffalo mauling",
    "buffalo maul",
    "buffalo bit",
    "gaur bite",
    "gaur bites",
    "gaur attack",
    "gaur attacked",
    "gaur mauling",
    "gaur maul",
    "gaur bit",
    "rhino bite",
    "rhino bites",
    "rhino attack",
    "rhino attacked",
    "rhino mauling",
    "rhino maul",
    "rhino bit",
    "bears bite",
    "bears bites",
    "bears attack",
    "bears attacked",
    "bears mauling",
    "bears maul",
    "bears bit",
    "elephants bite",
    "elephants bites",
    "elephants attack",
    "elephants attacked",
    "elephants mauling",
    "elephants maul",
    "elephants bit",
    "boars bite",
    "boars bites",
    "boars attack",
    "boars attacked",
    "boars mauling",
    "boars maul",
    "boars bit",
    "by bear",
    "by black bear",
    "by himalayan bear",
    "by leopard",
    "by snow leopard",
    "by tiger",
    "by boar",
    "by wild boar",
    "by wild pig",
    "by elephant",
    "by bull",
    "by yak",
    "by buffalo",
    "by gaur",
    "by rhino",
    "by bears",
    "by elephants",
    "by boars",
    "by a bear",
    "by a black bear",
    "by a himalayan bear",
    "by a leopard",
    "by a snow leopard",
    "by a tiger",
    "by a boar",
    "by a wild boar",
    "by a wild pig",
    "by a elephant",
    "by a bull",
    "by a yak",
    "by a buffalo",
    "by a gaur",
    "by a rhino",
    "by a bears",
    "by a elephants",
    "by a boars",
    "by an bear",
    "by an black bear",
    "by an himalayan bear",
    "by an leopard",
    "by an snow leopard",
    "by an tiger",
    "by an boar",
    "by an wild boar",
    "by an wild pig",
    "by an elephant",
    "by an bull",
    "by an yak",
    "by an buffalo",
    "by an gaur",
    "by an rhino",
    "by an bears",
    "by an elephants",
    "by an boars",
    "by the bear",
    "by the black bear",
    "by the himalayan bear",
    "by the leopard",
    "by the snow leopard",
    "by the tiger",
    "by the boar",
    "by the wild boar",
    "by the wild pig",
    "by the elephant",
    "by the bull",
    "by the yak",
    "by the buffalo",
    "by the gaur",
    "by the rhino",
    "by the bears",
    "by the elephants",
    "by the boars"
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "AMOXICILLIN + CLAVULANIC ACID",
    "formulation": "Amoxicillin 500mg + clavulanic acid 100mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {
     "text": "25 mg/kg of amoxicillin IV slowly every 8 hours (under 3 months every 12 hours)",
     "calc": {"mgPerKg": 25, "maxMg": 1000, "per": "dose", "roundTo": 25}
    },
    "note": "Deep, face, hand, joint, or ill with it. Stocked from the district hospital up. Never with a penicillin allergy.",
    "link": "#/drug/coamoxiclav",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: CrCl 10 to 30, every 12 hours; under 10, once a day."}
    ],
    "sources": ["neml2025", "nice-ng184"]
   },
   {
    "child": true,
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "50 to 80 mg/kg once daily, as an IV infusion over 30 minutes; IM only if no vein can be found. The sum is for 50",
     "calc": {"mgPerKg": 50, "maxMg": 2000, "per": "day", "roundTo": 50}
    },
    "note": "When the first one is not there. From a PHC: the first dose, then refer.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "0.1 mg/kg IV over 5 minutes, repeated in small steps until comfortable",
     "calc": {"mgPerKg": 0.1, "maxMg": 5, "per": "dose", "roundTo": 0.1}
    },
    "note": "For severe pain. It does not hide the signs. Watch the breathing and how awake the child is.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.1 mL intradermally at 2 places on days 0, 3 and 7",
     "calc": {
      "ageBands": [
       {"to": 24, "text": "front outer side of both thighs"},
       {"from": 24, "text": "both upper arms"}
      ]
     }
    },
    "note": "Every mauling: category III.",
    "link": "#/drug/rabies_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "EQUINE RABIES IMMUNOGLOBULIN (ERIG)",
    "formulation": "Anti-rabies immunoglobulin, Equine (eRIG) 300 IU/mL injection (5mL) vial",
    "classes": ["horse-rig"],
    "role": "alternative",
    "dose": {
     "text": "40 IU/kg at most, once, into and round every wound",
     "calc": {"mgPerKg": 40, "maxMg": 3000, "per": "dose", "roundTo": 10, "unit": "IU", "perMl": 300}
    },
    "note": "With the first vaccine dose, or up to day 7 after it. 300 IU in each mL. As much as the wounds take, gently in a finger, ear or nose; many wounds: thin it 2 to 3 times with saline. Watch for 30 minutes, adrenaline ready. Stocked from the district hospital up; from a PHC: first vaccine dose now, then send the child the same day.",
    "link": "#/drug/erig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["rabies-bt2024", "neml2025"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "250 IU IM once, the same at every age, in another limb than the vaccine", "calc": null},
    "note": "Deep or dirty wound and under 3 tetanus doses ever, or not known. 500 IU when over 24 hours old or full of dirt. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Airway, neck, breathing and bleeding first. Cover the wounds, protect the eye, keep warm, and send to a surgeon now.",
  "weights": {"animal-bite": 0.5}
 },
 "tetanus": {
  "page": "tetanus-adult",
  "sources": ["stg2024", "guide", "neml2025"],
  "ask": [
   "Can the child open the mouth? Three of the child's own fingers between the teeth.",
   "Spasms with noise, light or touch, and awake through them?",
   "Any wound in the last 3 weeks: a thorn, an ear with pus, a burn?",
   "Pentavalent and DPT on the card?"
  ],
  "act": {
   "text": "Trismus or spasms after a wound: treat as tetanus. Dark quiet room, airway ready, refer now to a hospital with an ICU",
   "words": [
    "stiff jaw",
    "jaw stiff",
    "jaw stiffness",
    "jaw is stiff",
    "stiffness of jaw",
    "stiffness of the jaw",
    "lockjaw",
    "lock jaw",
    "locked jaw",
    "jaw locked",
    "trismus",
    "cannot open mouth",
    "cannot open the mouth",
    "can t open mouth",
    "unable to open mouth",
    "unable to open the mouth",
    "not able to open mouth",
    "difficulty opening mouth",
    "difficulty in opening mouth",
    "difficulty opening the mouth",
    "arching of the back",
    "arching of back",
    "arched back",
    "back arching",
    "opisthotonus",
    "opisthotonos",
    "risus sardonicus",
    "spasms of the back",
    "spasm of the back",
    "body spasms",
    "spasms of the body",
    "whole body spasms",
    "generalised spasms",
    "generalized spasms"
   ]
  },
  "treatment": [
   {
    "child": true,
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "500 IU IM once, the same at every age, half in each of two places", "calc": null},
    "note": "",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "child": true,
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "0.1 to 0.3 mg/kg IV slowly, every 1 to 4 hours; the sum is for 0.1",
     "calc": {"mgPerKg": 0.1, "maxMg": 10, "per": "dose", "roundTo": 0.5, "perMl": 5}
    },
    "note": "For the spasms. Watch the breathing, bag and mask ready.",
    "link": "#/drug/diazepam",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "10 mg/kg IV over 30 minutes, every 8 hours for 7 days",
     "calc": {"mgPerKg": 10, "maxMg": 500, "per": "dose", "roundTo": 5, "perMl": 5}
    },
    "note": "",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide"]
   },
   {
    "child": true,
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "From 6 years: 0.5 mL IM once, if the last one was over 5 years ago or a dose on the card was missed",
     "calc": null
    },
    "note": "Under 6 years it is pentavalent or DPT instead.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "DPT VACCINE",
    "formulation": "Diphtheria pertussis tetanus (DPT) vaccine suspension for injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Under 6 years, a dose on the card missed or due: give it now, 0.5 mL IM into the thigh",
     "calc": null
    },
    "note": "Pentavalent for the first three doses (6, 10 and 14 weeks), DPT at 24 months. Card complete: nothing more is needed. From 6 years: Td.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Dark, quiet room, touch as little as you can, airway ready, and refer now to a hospital with an ICU.",
  "weights": {"animal-bite": 0.5}
 },
 "first-years-cycles": {
  "page": "heavy-menstrual-bleeding-adolescent",
  "name": "Anovulatory cycles of adolescence",
  "short": "Anovulatory cycles of adolescence",
  "ask": [
   "When was menarche? Is this within 3 years of it?",
   "How many days, how many pads a day, clots? Does she leak at night or miss school?",
   "Heavy since the very first period? Think of a bleeding disorder.",
   "Could she be pregnant? Ask alone, gently."
  ],
  "tests": [
   {"test": "pregnancy-test", "supports": "", "against": ""},
   {"test": "hb", "supports": "Under 10 g/dL: admit", "against": ""},
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "ferritin", "supports": "", "against": ""},
   {"test": "tsh", "supports": "If irregular for long", "against": ""}
  ],
  "exam": ["general", "skin", "abdomen", "breasts"],
  "act": {
   "text": "Soaking a pad an hour, syncope, tachycardia or hypotension: two IV lines, fluids fast, Hb and blood group, refer now with two donors",
   "words": [
    "flooding now",
    "flooding",
    "flooding pv",
    "soaking a pad every hour",
    "soaking pads",
    "soaking a pad",
    "soaks a pad every hour",
    "soaks a pad an hour",
    "soaking a pad an hour",
    "soaked pads",
    "pads soaked",
    "pad every hour",
    "pad soaked",
    "pads every hour",
    "a pad an hour",
    "one pad an hour",
    "one pad every hour",
    "changing pads every hour",
    "changes pads every hour",
    "changing pad every hour",
    "bleeding torrentially",
    "torrential bleeding",
    "gushing blood",
    "blood gushing",
    "bleeding heavily now",
    "massive bleeding",
    "severe bleeding pv",
    "massive bleeding pv",
    "severe bleeding",
    "soaked clothes",
    "clothes soaked",
    "soaked through clothes",
    "soaking through clothes",
    "soaking pad every hour",
    "soaking pads every hour",
    "soaking pad hourly",
    "soaking pads hourly",
    "soaking 2 pads an hour",
    "soaking 2 pads per hour",
    "soaking a pad every hour",
    "soaking one pad every hour",
    "soaking pads per hour",
    "soaking a pad per hour",
    "soaking 2 pads every hour",
    "soaks pad every hour",
    "soaks pads every hour",
    "soaks pad hourly",
    "soaks pads hourly",
    "soaks 2 pads an hour",
    "soaks 2 pads per hour",
    "soaks a pad every hour",
    "soaks one pad every hour",
    "soaks pads per hour",
    "soaks a pad per hour",
    "soaks 2 pads every hour",
    "changing pad every hour",
    "changing pads every hour",
    "changing pad hourly",
    "changing pads hourly",
    "changing 2 pads an hour",
    "changing 2 pads per hour",
    "changing a pad every hour",
    "changing one pad every hour",
    "changing pads per hour",
    "changing a pad per hour",
    "changing 2 pads every hour",
    "changes pad every hour",
    "changes pads every hour",
    "changes pad hourly",
    "changes pads hourly",
    "changes 2 pads an hour",
    "changes 2 pads per hour",
    "changes a pad every hour",
    "changes one pad every hour",
    "changes pads per hour",
    "changes a pad per hour",
    "changes 2 pads every hour",
    "change pad every hour",
    "change pads every hour",
    "change pad hourly",
    "change pads hourly",
    "change 2 pads an hour",
    "change 2 pads per hour",
    "change a pad every hour",
    "change one pad every hour",
    "change pads per hour",
    "change a pad per hour",
    "change 2 pads every hour",
    "uses pad every hour",
    "uses pads every hour",
    "uses pad hourly",
    "uses pads hourly",
    "uses 2 pads an hour",
    "uses 2 pads per hour",
    "uses a pad every hour",
    "uses one pad every hour",
    "uses pads per hour",
    "uses a pad per hour",
    "uses 2 pads every hour",
    "using pad every hour",
    "using pads every hour",
    "using pad hourly",
    "using pads hourly",
    "using 2 pads an hour",
    "using 2 pads per hour",
    "using a pad every hour",
    "using one pad every hour",
    "using pads per hour",
    "using a pad per hour",
    "using 2 pads every hour",
    "soaked pad every hour",
    "soaked pads every hour",
    "soaked pad hourly",
    "soaked pads hourly",
    "soaked 2 pads an hour",
    "soaked 2 pads per hour",
    "soaked a pad every hour",
    "soaked one pad every hour",
    "soaked pads per hour",
    "soaked a pad per hour",
    "soaked 2 pads every hour",
    "fainted",
    "fainting",
    "faint",
    "feels faint",
    "syncope",
    "collapsed",
    "collapse",
    "passed out",
    "loss of consciousness",
    "lost consciousness",
    "unconscious",
    "hypotension",
    "hypotensive",
    "low bp",
    "bp low",
    "in shock",
    "shock",
    "bp 50",
    "bp 60",
    "bp 70",
    "bp 80",
    "bp 85",
    "cold peripheries",
    "cold hands and feet",
    "cold and clammy",
    "cold clammy",
    "clammy",
    "fast pulse",
    "pulse fast",
    "tachycardia",
    "pulse 120",
    "pulse 121",
    "pulse 122",
    "pulse 123",
    "pulse 124",
    "pulse 125",
    "pulse 126",
    "pulse 127",
    "pulse 128",
    "pulse 129",
    "pulse 130",
    "pulse 131",
    "pulse 132",
    "pulse 133",
    "pulse 134",
    "pulse 135",
    "pulse 136",
    "pulse 137",
    "pulse 138",
    "pulse 139",
    "pulse 140",
    "pulse 141",
    "pulse 142",
    "pulse 143",
    "pulse 144",
    "pulse 145",
    "pulse 146",
    "pulse 147",
    "pulse 148",
    "pulse 149",
    "pulse 150",
    "pulse 151",
    "pulse 152",
    "pulse 153",
    "pulse 154",
    "pulse 155",
    "pulse 156",
    "pulse 157",
    "pulse 158",
    "pulse 159",
    "pulse 160",
    "pulse 161",
    "pulse 162",
    "pulse 163",
    "pulse 164",
    "pulse 165",
    "pulse 166",
    "pulse 167",
    "pulse 168",
    "pulse 169",
    "pulse 170",
    "pulse 171",
    "pulse 172",
    "pulse 173",
    "pulse 174",
    "pulse 175",
    "pulse 176",
    "pulse 177",
    "pulse 178",
    "pulse 179",
    "pulse 180",
    "hr 120",
    "hr 121",
    "hr 122",
    "hr 123",
    "hr 124",
    "hr 125",
    "hr 126",
    "hr 127",
    "hr 128",
    "hr 129",
    "hr 130",
    "hr 131",
    "hr 132",
    "hr 133",
    "hr 134",
    "hr 135",
    "hr 136",
    "hr 137",
    "hr 138",
    "hr 139",
    "hr 140",
    "hr 141",
    "hr 142",
    "hr 143",
    "hr 144",
    "hr 145",
    "hr 146",
    "hr 147",
    "hr 148",
    "hr 149",
    "hr 150",
    "hr 151",
    "hr 152",
    "hr 153",
    "hr 154",
    "hr 155",
    "hr 156",
    "hr 157",
    "hr 158",
    "hr 159",
    "hr 160",
    "hr 161",
    "hr 162",
    "hr 163",
    "hr 164",
    "hr 165",
    "hr 166",
    "hr 167",
    "hr 168",
    "hr 169",
    "hr 170",
    "hr 171",
    "hr 172",
    "hr 173",
    "hr 174",
    "hr 175",
    "hr 176",
    "hr 177",
    "hr 178",
    "hr 179",
    "hr 180",
    "pr 120",
    "pr 121",
    "pr 122",
    "pr 123",
    "pr 124",
    "pr 125",
    "pr 126",
    "pr 127",
    "pr 128",
    "pr 129",
    "pr 130",
    "pr 131",
    "pr 132",
    "pr 133",
    "pr 134",
    "pr 135",
    "pr 136",
    "pr 137",
    "pr 138",
    "pr 139",
    "pr 140",
    "pr 141",
    "pr 142",
    "pr 143",
    "pr 144",
    "pr 145",
    "pr 146",
    "pr 147",
    "pr 148",
    "pr 149",
    "pr 150",
    "pr 151",
    "pr 152",
    "pr 153",
    "pr 154",
    "pr 155",
    "pr 156",
    "pr 157",
    "pr 158",
    "pr 159",
    "pr 160",
    "pr 161",
    "pr 162",
    "pr 163",
    "pr 164",
    "pr 165",
    "pr 166",
    "pr 167",
    "pr 168",
    "pr 169",
    "pr 170",
    "pr 171",
    "pr 172",
    "pr 173",
    "pr 174",
    "pr 175",
    "pr 176",
    "pr 177",
    "pr 178",
    "pr 179",
    "pr 180"
   ]
  },
  "sources": ["guide", "stg2024"],
  "treatment": [
   {
    "child": true,
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day, until 3 months after the Hb is normal", "calc": null},
    "note": "For a low Hb. Not with tea or milk. The stool turns black.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "Up to 10 mg/kg orally 3 times a day with food, on the bleeding days",
     "calc": {"mgPerKg": 10, "maxMg": 400, "per": "dose", "roundTo": 50}
    },
    "note": "Less pain and less blood. Not with a bleeding disorder, dengue or kidney trouble.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 1},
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
    "sources": ["imnci2025", "neml2025"]
   },
   {
    "child": true,
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 250mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "15 to 25 mg/kg orally 3 times a day on the heavy days, for up to 4 days; the sum is for 15",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "per": "dose", "roundTo": 125}
    },
    "note": "Not with previous VTE, or haematuria. The national formulary's dose by weight; it names adults.",
    "link": "#/drug/tranexamic_acid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 8},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: tranexamic acid builds up in poor renal function: give less."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 100mg/mL injection (5mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "10 mg/kg IV slowly over 10 minutes, every 8 hours",
     "calc": {"mgPerKg": 10, "maxMg": 600, "per": "dose", "roundTo": 10, "perMl": 100}
    },
    "note": "Soaking pads, faint or very pale. The first dose, then refer.",
    "link": "#/drug/tranexamic_acid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 8},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: tranexamic acid builds up in poor renal function: give less."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "ETHINYLOESTRADIOL + LEVONORGESTREL",
    "formulation": "Ethinyloestradiol 0.03mg + Levonorgestrel 0.15mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {"text": "1 tablet 3 times a day for 7 days, then 1 a day for 3 weeks", "calc": null},
    "note": "For a heavy bleed that does not stop, after talking to the gynaecologist and after a pregnancy test. Take the clotting blood first. Not with migraine with aura, VTE, or liver disease.",
    "link": "#/drug/coc",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 9},
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: a medicine without hormones is advised in renal disease."}
    ],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Explain: cycles of 21 to 45 days are normal, and take up to 3 years to settle. A period diary, iron-rich food, back in 3 months. More than 7 days, a pad every 1 to 2 hours, or a low Hb: treat, and look for a bleeding disorder.",
  "weights": {"heavy-irregular-periods": 2.2}
 },
 "periods-not-yet": {
  "page": "puberty-disorders",
  "name": "Premenarchal, normal for age",
  "short": "Premenarchal, normal for age",
  "ask": [
   "Breast buds already? Menarche comes 2 to 3 years later.",
   "When did her mother and sisters start?",
   "Cyclical abdominal pain? An imperforate hymen.",
   "Could she be pregnant?"
  ],
  "tests": [],
  "exam": ["general", "growth", "breasts", "abdomen"],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "Normal before 13. Come back if there are no breast buds at 13, no period by 15 or 3 years after the buds, or pain every month.",
  "weights": {"heavy-irregular-periods": 0.1}
 },
 "bleeding-disorder": {
  "page": "haemophilia-vwd",
  "name": "Bleeding disorder (von Willebrand disease, platelet dysfunction)",
  "short": "Bleeding disorder",
  "ask": [
   "Heavy since the very first period?",
   "Epistaxis over 10 minutes, bruises, bled long after a tooth or a cut?",
   "Does her mother, sister or brother bleed too?"
  ],
  "tests": [
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "blood-film", "supports": "", "against": ""},
   {"test": "inr", "supports": "", "against": ""},
   {"test": "aptt", "supports": "Can be normal in von Willebrand disease", "against": ""},
   {"test": "blood-group", "supports": "", "against": ""}
  ],
  "exam": ["general", "skin", "mouth-ears", "abdomen"],
  "act": {
   "text": "Heavy bleeding with bruises, nose or gum bleeding, or fever: CBC and clotting tests today. Think of thrombocytopenia, leukaemia and dengue. No IM injection, refer",
   "words": [],
   "all": [
    ["heavy", "heavy periods", "heavy bleeding", "soaking pads", "bleeding", "flooding", "period", "periods"],
    [
     "bruises",
     "bruising",
     "nose bleed",
     "nose bleeds",
     "bleeding gums",
     "gum bleeding",
     "petechiae",
     "purple spots",
     "purple rash",
     "fever",
     "febrile",
     "high temperature",
     "fvr",
     "temp",
     "hot to touch",
     "body hot",
     "hot body",
     "body is hot",
     "pyrexia"
    ]
   ]
  },
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 250mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "15 to 25 mg/kg orally 3 times a day on the heavy days, for up to 4 days; the sum is for 15",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "per": "dose", "roundTo": 125}
    },
    "note": "Not with previous VTE, or haematuria. The national formulary's dose by weight; it names adults.",
    "link": "#/drug/tranexamic_acid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 8},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: tranexamic acid builds up in poor renal function: give less."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day, until 3 months after the Hb is normal", "calc": null},
    "note": "For a low Hb. Not with tea or milk. The stool turns black.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 6},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 100mg/mL injection (5mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "10 mg/kg IV slowly over 10 minutes, every 8 hours",
     "calc": {"mgPerKg": 10, "maxMg": 600, "per": "dose", "roundTo": 10, "perMl": 100}
    },
    "note": "Soaking pads, faint or very pale. The first dose, then refer.",
    "link": "#/drug/tranexamic_acid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 8},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: tranexamic acid builds up in poor renal function: give less."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "child": true,
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make the bleeding worse.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "1 in 5 girls with very heavy periods has one. Take the blood before any hormone, and refer for the von Willebrand test.",
  "weights": {"heavy-irregular-periods": 1.2}
 },
 "early-pregnancy": {
  "page": "antenatal-care",
  "name": "Pregnancy or miscarriage",
  "short": "Pregnancy",
  "ask": [
   "Ask her alone, without blame. Periods can be missed or never have come before the first pregnancy.",
   "Sickness, sore breasts, abdomen growing?",
   "Pain low down or in the shoulder, syncope? Ectopic.",
   "Who, and is she safe at home?"
  ],
  "tests": [
   {
    "test": "pregnancy-test",
    "supports": "In every girl with breast buds and bleeding, a missed period or abdominal pain",
    "against": ""
   },
   {"test": "ultrasound-abdomen", "supports": "", "against": ""},
   {"test": "hb", "supports": "", "against": ""},
   {"test": "blood-group", "supports": "", "against": ""}
  ],
  "exam": ["general", "abdomen", "breasts"],
  "act": {
   "text": "Pregnant under 13: treat it as sexual abuse. Keep her safe here, senior doctor, One-Stop Crisis Centre and the obstetric unit today; bleeding or pain: IV fluids, blood group, refer now",
   "words": [
    "pregnancy test positive",
    "positive pregnancy test",
    "upt positive",
    "positive upt",
    "pregnant",
    "hcg positive"
   ]
  },
  "avoid": "Telling the family before a plan for her safety; ibuprofen",
  "sources": ["guide"],
  "treatment": [
   {
    "child": true,
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In shock: 10 to 20 mL/kg IV fast, look again, and repeat if still in shock",
     "calc": {
      "parts": [
       {"say": "10 mL/kg is", "mgPerKg": 10, "maxMg": 500, "roundTo": 5},
       {"say": "20 mL/kg is", "mgPerKg": 20, "maxMg": 1000, "roundTo": 10}
      ],
      "unit": "mL"
     }
    },
    "note": "Stop if the liver grows, or crackles or tachypnoea appear.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "child": true,
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 250mg/5ml syrup (60mL) bottle",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg orally every 6 hours when needed; not more than 4 doses a day",
     "calc": {"mgPerKg": 15, "maxMg": 750, "per": "dose", "roundTo": 10, "perMl": 50}
    },
    "note": "This syrup holds 250 mg in 5 mL. The mL table in the IMNCI chart is for 125 mg in 5 mL, so read the bottle.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci2025", "stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer today to the obstetric unit, with someone she trusts. HIV, syphilis and hepatitis B tests. Report as for abuse.",
  "weights": {"heavy-irregular-periods": 0.8}
 },
 "hypothyroidism": {
  "page": "thyroid-child",
  "name": "Hypothyroidism",
  "short": "Hypothyroidism",
  "ask": [
   "Growing less than her friends, tired, cold, constipated?",
   "Dry skin, a swelling in the neck?",
   "Early breasts and bleeding with slow growth? The thyroid can do that."
  ],
  "tests": [
   {"test": "tsh", "supports": "High", "against": "Normal"},
   {"test": "hb", "supports": "", "against": ""}
  ],
  "exam": ["general", "neck", "growth", "skin"],
  "sources": ["guide"],
  "treatment": [],
  "noFirstLineVerdict": "TSH high: refer to the paediatrician to start treatment; periods and growth recover.",
  "weights": {"heavy-irregular-periods": 0.4}
 }
});
