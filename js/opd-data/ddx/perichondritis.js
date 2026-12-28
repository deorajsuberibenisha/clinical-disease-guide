OPD_DATA.add("ddx", {
 "perichondritis": {
  "name": "Perichondritis of the auricle",
  "page": "pinna-perichondritis",
  "ask": [
   "Red, hot, swollen ear, the lobe spared?",
   "Piercing through the cartilage, a bite, a burn, a blow?",
   "Soft in the middle? An abscess kills the cartilage.",
   "Lobe red too: cellulitis."
  ],
  "exam": ["general", "ears", "nodes"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "pus-swab", "supports": "When it is opened", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "first-line",
    "dose": {"text": "750 mg (1 and a half tablets) twice a day for 10 to 14 days", "calc": null},
    "note": "Pseudomonas is the usual cause: amoxicillin and cloxacillin do not reach it. Stocked from the district hospital up.",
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
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 2mg/mL infusion solution (100mL) plastic bottle",
    "classes": ["fluoroquinolone"],
    "role": "severe",
    "dose": {"text": "400 mg (two 100 mL bottles) IV over 60 minutes, every 8 to 12 hours", "calc": null},
    "note": "Severe, or diabetes. Stocked from the district hospital up.",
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
    "sources": ["neml2025", "guide"]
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "After a bite, a burn or a dirty wound.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Take out the earring. Look again after 1 to 2 days. An abscess: open and drain it, bolster, refer the same day.",
  "sources": ["guide", "neml2025"],
  "short": "Perichondritis of the auricle",
  "weights": {"ear": 0.5},
  "signs": ["perichondritis", "lobe spared", "lobule spared"],
  "look": [
   {"sys": "ent", "text": "Red, hot, thick pinna, lobe spared; soft in the middle?"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["pinna-red", 3]
  ]
 }
});
