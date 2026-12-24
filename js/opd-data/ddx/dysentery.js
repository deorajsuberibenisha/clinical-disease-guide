OPD_DATA.add("ddx", {
 "dysentery": {
  "name": "Bacterial dysentery (Shigella and others)",
  "page": "ge-adult",
  "ask": [
   "Blood or mucus in the stool, small and often, with straining?",
   "Fever, and how ill do they feel?",
   "Others ill, unsafe water, a school, camp or barracks?",
   "An antibiotic or a hospital stay in the last 3 months? Think of C. difficile.",
   "Lasting weeks, or coming back? Think of amoebae, inflammatory bowel disease, TB or cancer."
  ],
  "exam": ["general", "hydration", "abdomen", "rectal"],
  "tests": [
   {
    "test": "stool-re",
    "supports": "Pus cells and red cells",
    "against": "Moving amoebae with red cells inside: amoebic dysentery"
   },
   {
    "test": "stool-culture",
    "supports": "Shigella, and which antibiotic works; send it if there is no better after 2 days",
    "against": "Do not wait for it"
   },
   {
    "test": "cbc",
    "supports": "High WBC. Falling Hb and platelets days later: haemolytic uraemic syndrome",
    "against": ""
   },
   {"test": "rft", "supports": "If very dry, or passing little urine", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "first-line",
    "dose": {"text": "500 mg twice daily for 3 days", "calc": null},
    "note": "STG 2024 gives 7 days; MSF and this guide's chapter give 3. See them again after 2 days: no better means a resistant germ or amoebae. Not while TB is possible.",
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
    "sources": ["guide", "msf-shigellosis", "stg2024", "neml2025"]
   },
   {
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {"text": "200 to 400 mL after each loose stool, whatever else is given", "calc": null},
    "note": "One sachet in 1 L of boiled, cooled water, in small sips after vomiting. Go on eating.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 400mg+Trimethoprim 80mg) tablet",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {"text": "960 mg (2 tablets) twice daily for 5 days", "calc": null},
    "note": "Only where nothing better is stocked or suits: resistance is common. See them again after 2 days, and refer if no better.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Co-trimoxazole: the NEMF lists pregnancy at term as a contraindication (category C)."
     },
     "breastfeeding": {"action": "warn", "text": "Co-trimoxazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 15 to 30, give half the dose (480 mg, 1 tablet, twice daily)."
     },
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "1 to 2 g IV once daily for 3 to 5 days", "calc": null},
    "note": "Severely ill, pregnant (MSF), or no better after 2 days. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "msf-shigellosis"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "1 g (4 vials of 250 mg) IV, then refer", "calc": null},
    "note": "Where only 250 mg vials are stocked: severely ill, or pregnant. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "msf-shigellosis"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "msf-shigellosis", "murtagh-ch34"],
  "short": "Bacterial dysentery",
  "weights": {"diarrhoea-vomiting": 1.9, "abdominal-pain": 1.3, "fever": 1.5},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Fever, dry, how ill"},
   {"sys": "abdomen", "text": "Tender on the left; blood or mucus on the glove"}
  ],
  "first": [
   {"test": "stool-re", "when": null},
   {
    "test": "stool-culture",
    "when": "if ill, or no better after 2 days",
    "needs": ["blood", "bloody", "dysentery", "mucus"]
   }
  ],
  "avoid": null,
  "against": [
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
  "finds": [
   ["lif-tender", 2],
   ["blood-mucus", 3],
   ["toxic", 1],
   ["mouth-dry", 1]
  ]
 }
});
