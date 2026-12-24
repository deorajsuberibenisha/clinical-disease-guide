OPD_DATA.add("ddx", {
 "epididymo-orchitis": {
  "name": "Epididymo-orchitis",
  "page": "sti-adult",
  "ask": [
   "Pain and swelling of one testis that came on over days, with fever or burning urine?",
   "Sudden, severe, with vomiting, or a teenager? Treat as torsion: surgeon now.",
   "Under 35 or a new partner (STI); older, or a catheter or prostate trouble (urine infection)?",
   "Swelling of the face in front of the ears (mumps)?",
   "Weeks of painless swelling? Think of a tumour or TB, and ask for an ultrasound."
  ],
  "exam": ["general", "abdomen", "hernia-scars", "penis", "testes"],
  "tests": [
   {"test": "urine-re", "supports": "Pus cells", "against": "Clean urine: think again of torsion"},
   {"test": "urine-culture", "supports": "Which antibiotic works", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "Ultrasound of the scrotum: abscess, tumour",
    "against": "Never delays surgery for a possible torsion"
   },
   {"test": "hiv-rapid", "supports": "With a syphilis test, if an STI is possible", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 vials of 250 mg) deep IM once", "calc": null},
    "note": "Under 35, or an STI is possible: with doxycycline. STG 2024 has no regimen; this is CDC 2021. Treat the partners. No sex until 7 days after both are treated.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["cdc-sti2021", "murtagh-ch102", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {"text": "100 mg twice daily for 10 days", "calc": null},
    "note": "With the ceftriaxone. Murtagh gives 14 days.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["cdc-sti2021", "neml2025"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "first-line",
    "dose": {"text": "500 mg twice daily for 14 days", "calc": null},
    "note": "Older men, or with a urine infection, and no STI risk: treated like prostatitis. Culture first.",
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
    "sources": ["guide", "murtagh-ch102", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, when needed", "calc": null},
    "note": "With rest and support under the scrotum. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["neml2025", "cdc-sti2021"]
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
    "note": "When an NSAID does not suit.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Rest, support under the scrotum and pain relief; refer for an antibiotic that suits this patient. No better in 3 days: refer for an ultrasound.",
  "sources": ["cdc-sti2021", "guide", "murtagh-ch102"],
  "short": "Epididymo-orchitis",
  "weights": {"urine-symptoms": 0.7, "fever": 1, "abdominal-pain": 0.4},
  "signs": ["epididymitis", "tender epididymis", "epididymis tender", "prehn"],
  "look": [
   {"sys": "abdomen", "text": "Testis tender behind, eases when lifted"}
  ],
  "first": [
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "who": "m",
  "finds": [
   ["behind-testis", 3],
   ["eases-lifted", 3],
   ["urethral-pus", 2]
  ]
 }
});
