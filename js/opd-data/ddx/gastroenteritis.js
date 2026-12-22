OPD_DATA.add("ddx", {
 "gastroenteritis": {
  "name": "Gastroenteritis or dysentery",
  "page": "ge-adult",
  "ask": [
   "Loose stools and vomiting, with cramps that ease after a stool?",
   "Blood or mucus in the stool, with fever?",
   "Others ill, outside food, unsafe water, travel?",
   "Little urine, dizzy on standing, very thirsty?",
   "Pain before the vomiting, or pain staying in one place? Look for a surgical cause."
  ],
  "exam": ["general", "abdomen"],
  "tests": [
   {
    "test": "stool-re",
    "supports": "Blood and pus cells in dysentery; moving amoebae with red cells inside",
    "against": "Not needed for ordinary watery diarrhoea"
   },
   {"test": "rft", "supports": "If very dry, older, or passing little urine", "against": ""},
   {"test": "cbc", "supports": "High WBC in dysentery", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {"text": "200 to 400 mL after each loose stool; if already dry, 75 mL/kg over 4 hours", "calc": null},
    "note": "One sachet in 1 L of boiled, cooled water. Go on eating. Most need nothing else.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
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
    "note": "For cramps and fever.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "alternative",
    "dose": {"text": "Dysentery (blood with fever): 500 mg twice daily for 3 days", "calc": null},
    "note": "STG 2024 gives 7 days; WHO and this guide's chapter give 3. Not for ordinary watery diarrhoea.",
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
    "sources": ["guide", "stg2024", "neml2025"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Amoebic dysentery: 400 mg 8-hourly for 5 days", "calc": null},
    "note": "When amoebae are seen, or dysentery has not improved on ciprofloxacin. No alcohol with it.",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Severe dehydration: 30 mL/kg in 30 minutes, then 70 mL/kg over 2.5 to 3 hours", "calc": null},
    "note": "Then ORS as soon as they can drink. Check the pulse, BP and urine often.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Gastroenteritis or dysentery",
  "weights": {"abdominal-pain": 2.8, "fever": 1},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Dry mouth, sunken eyes, slow skin pinch"},
   {"sys": "abdomen", "text": "Soft, with no one tender point"}
  ],
  "first": [],
  "avoid": "Loperamide if there is blood or fever"
 }
});
