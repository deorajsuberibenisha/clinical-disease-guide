OPD_DATA.add("ddx", {
 "uti": {
  "name": "Acute cystitis (lower urinary tract infection)",
  "page": "uti-adult",
  "ask": [
   "Burning, frequent, urgent urine, with pain above the pubis?",
   "Fever, loin pain or vomiting? Then it is the kidney.",
   "Discharge, or dyspareunia? Think of an STI or PID.",
   "Late or missed period? Do a pregnancy test: an ectopic can cause frequency.",
   "A man, pregnant, a catheter, or a third time this year? Send a culture."
  ],
  "exam": ["general", "abdomen", "loin"],
  "tests": [
   {
    "test": "urine-re",
    "supports": "Pus cells, sometimes red cells",
    "against": "No pus cells: look for another cause of the pain"
   },
   {"test": "pregnancy-test", "supports": "Changes the treatment, and finds an ectopic", "against": ""},
   {"test": "rbs", "supports": "Diabetes, if it keeps coming back", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "NITROFURANTOIN",
    "formulation": "Nitrofurantoin 100mg tablet (Monohydrate & Macrocrystal Combination)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "100 mg twice daily with food for 5 days", "calc": null},
    "note": "Resistance in Thimphu is only about 3 to 10% (this guide's UTI chapter). Men: send a culture and treat for 7 days. Not in G6PD deficiency.",
    "link": "#/drug/nitrofurantoin",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Nitrofurantoin: not at term (38 to 42 weeks) or in labour (NEMF)."},
     "breastfeeding": {"action": "warn", "text": "Nitrofurantoin: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: avoid under CrCl 60 (this guide's UTI chapter accepts it down to 45)."
     },
     {
      "belowCrcl": 45,
      "action": "hide",
      "text": "Nitrofurantoin does not work, and is less safe, when CrCl is under 45 (this guide's UTI chapter; the NEMF avoids it under 60)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 400mg+Trimethoprim 80mg) tablet",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {"text": "960 mg (2 tablets) twice daily for 3 days", "calc": null},
    "note": "STG 2024; stocked from PHC. Resistance is common: come back if no better in 2 days.",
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
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) 8-hourly for 3 days", "calc": null},
    "note": "STG 2024, but about 70% of E. coli in Thimphu resist it (this guide's UTI chapter): use it when a culture shows it will work, or nothing else suits.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Nitrofurantoin is stocked from DH. Give one of the others here if it suits this patient, and review in 2 days, because resistance is common. Pregnant, or none suits: refer.",
  "sources": ["stg2024", "guide"],
  "short": "Cystitis (lower UTI)",
  "weights": {"abdominal-pain": 2, "fever": 0, "urine-symptoms": 2.8, "back-pain": 0.5, "vaginal-discharge": 0.5},
  "signs": [
   "uti",
   "utis",
   "recurrent uti",
   "urinary tract infection",
   "urinary infection",
   "urine infection",
   "bladder infection",
   "cystitis"
  ],
  "look": [
   {"sys": "abdomen", "text": "Tender above the pubis, loins not tender"}
  ],
  "first": [
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["suprapubic", 3]
  ]
 }
});
