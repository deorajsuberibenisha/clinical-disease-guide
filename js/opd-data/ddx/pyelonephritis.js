OPD_DATA.add("ddx", {
 "pyelonephritis": {
  "name": "Acute pyelonephritis",
  "page": "uti-adult",
  "ask": [
   "Fever with shaking chills and loin pain?",
   "Burning or frequent urine before it?",
   "Vomiting, or cannot keep tablets down?",
   "Pregnant, diabetic, a stone, one kidney, or a catheter?"
  ],
  "exam": ["general", "abdomen", "loin"],
  "tests": [
   {"test": "urine-re", "supports": "Pus cells, bacteria", "against": "No pus cells: think again"},
   {"test": "blood-culture", "supports": "Before the antibiotic, if ill", "against": ""},
   {"test": "cbc", "supports": "High WBC", "against": ""},
   {"test": "rft", "supports": "Before gentamicin", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "An obstructed kidney or an abscess; at once if very ill or no better in 48 to 72 hours",
    "against": ""
   },
   {"test": "pregnancy-test", "supports": "Pregnancy means admission", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "1 g (2 vials of 500 mg) IV 6-hourly", "calc": null},
    "note": "STG 2024, with gentamicin, for 5 to 10 days, and refer. About 70% of E. coli in Thimphu resist amoxicillin: the gentamicin does most of the work (this guide's UTI chapter).",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "5 mg/kg IV once daily",
     "calc": {"mgPerKg": 5, "per": "day", "roundTo": 20}
    },
    "note": "STG 2024, with ampicillin, only if the renal function is normal.",
    "link": "#/drug/gentamicin",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Gentamicin: NEMF pregnancy category D."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "1 to 2 g (1 to 2 vials of 1 g) IV once daily", "calc": null},
    "note": "One dose now, then by the culture (this guide's UTI chapter). Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "who-aware2022"]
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
    "note": "For fever and pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "NITROFURANTOIN",
    "formulation": "Nitrofurantoin 100mg tablet (Monohydrate & Macrocrystal Combination)",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No nitrofurantoin for pyelonephritis", "calc": null},
    "note": "It does not reach the kidney tissue.",
    "link": "#/drug/nitrofurantoin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "An injection comes first: see those below that suit this patient. Admit or refer if vomiting, pregnant, or very ill.",
  "sources": ["stg2024", "guide"],
  "short": "Acute pyelonephritis",
  "weights": {
   "abdominal-pain": 1.2,
   "fever": 2,
   "diarrhoea-vomiting": 0.6,
   "urine-symptoms": 1.5,
   "back-pain": 1.5,
   "consciousness": 0.4
  },
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Renal angle tenderness"}
  ],
  "first": [
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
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
  "finds": [
   ["loin-tender", 3],
   ["toxic", 1],
   ["suprapubic", 1]
  ]
 }
});
