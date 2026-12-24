OPD_DATA.add("ddx", {
 "prostatitis": {
  "name": "Prostatitis",
  "page": "uti-adult",
  "ask": [
   "Fever and chills, with pain between the legs, low in the back or on passing stool?",
   "Poor stream, or cannot pass urine?",
   "A catheter, a biopsy, or a urine infection before it?",
   "Months of dull pain and no fever? Often not an infection: culture first."
  ],
  "exam": ["general", "abdomen", "loin", "testes", "rectal"],
  "tests": [
   {"test": "urine-re", "supports": "Pus cells, bacteria", "against": ""},
   {
    "test": "urine-culture",
    "supports": "Before the antibiotic",
    "against": "No growth, with pain for months: antibiotics will not help"
   },
   {"test": "blood-culture", "supports": "If very ill", "against": ""},
   {"test": "rft", "supports": "Before gentamicin", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Urine left in the bladder; an abscess", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "first-line",
    "dose": {"text": "500 mg twice daily for 14 days or longer", "calc": null},
    "note": "By the culture. Up to 4 weeks if it has lasted for months and the culture is positive.",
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
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "1 g (2 vials of 500 mg) IV 6-hourly", "calc": null},
    "note": "Very ill, vomiting, or in retention: with gentamicin, and refer.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["murtagh-ch105", "neml2025"]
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
    "note": "With ampicillin, only if the kidney function is normal.",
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
    "sources": ["murtagh-ch105", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, when needed", "calc": null},
    "note": "For pain. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
      "text": "Ibuprofen: avoid in moderate kidney disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["neml2025"]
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
    "note": "For fever, or when an NSAID does not suit.",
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
    "dose": {"text": "No nitrofurantoin", "calc": null},
    "note": "It does not reach the prostate.",
    "link": "#/drug/nitrofurantoin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer for an antibiotic that reaches the prostate and suits this patient. Feel the prostate gently, once; do not massage it.",
  "sources": ["guide", "murtagh-ch105"],
  "short": "Prostatitis",
  "weights": {"urine-symptoms": 1.4, "fever": 1.6, "abdominal-pain": 0.5, "back-pain": 0.3},
  "signs": ["tender prostate", "prostate tender", "boggy prostate", "pain in the perineum", "perineal pain"],
  "look": [
   {"sys": "abdomen", "text": "Prostate tender, hot (one gentle examination)"}
  ],
  "first": [
   {"test": "urine-re", "when": null},
   {"test": "urine-culture", "when": null}
  ],
  "avoid": null,
  "who": "m",
  "finds": [
   ["prostate-hot", 3],
   ["suprapubic", 1]
  ]
 }
});
