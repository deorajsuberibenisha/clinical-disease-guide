OPD_DATA.add("ddx", {
 "urinary-tb": {
  "name": "Tuberculosis of the urinary tract",
  "page": "tb-adult",
  "ask": [
   "Weeks of burning and frequency that antibiotics did not clear?",
   "Pus cells in the urine, but no growth on culture?",
   "Weight loss, evening fever, night sweats; TB before, or a contact?",
   "A firm lump behind the testis?"
  ],
  "exam": ["general", "nodes", "chest", "abdomen", "loin", "testes"],
  "tests": [
   {
    "test": "urine-afb",
    "supports": "3 early-morning samples, and Xpert on them",
    "against": "A negative smear does not exclude it"
   },
   {"test": "urine-culture", "supports": "Pus cells with no growth", "against": ""},
   {"test": "cxr", "supports": "Old or active TB", "against": "A normal film does not exclude it"},
   {"test": "ultrasound-abdomen", "supports": "Scarred or hydronephrosis, a small bladder", "against": ""},
   {"test": "hiv-rapid", "supports": "Test everyone with possible TB", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "avoid",
    "dose": {"text": "No ciprofloxacin while TB is possible", "calc": null},
    "note": "It can hide TB and make it resistant.",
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
    "sources": ["guide", "tb2024"]
   }
  ],
  "noFirstLineVerdict": "TB medicines come through the national TB programme, not from here: send the samples, test for HIV, and refer. The usual course is 6 months.",
  "sources": ["tb2024", "guide", "murtagh-ch64"],
  "short": "Urinary tract TB",
  "weights": {"urine-symptoms": 0.6, "fever": 0.8, "abdominal-pain": 0.3},
  "signs": ["sterile pyuria", "no growth"],
  "look": [
   {"sys": "abdomen", "text": "Lump behind the testis"},
   {"sys": "nodes", "text": "Neck nodes"}
  ],
  "first": [
   {"test": "urine-afb", "when": null},
   {"test": "cxr", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["behind-hard", 3],
   ["matted", 1]
  ]
 }
});
