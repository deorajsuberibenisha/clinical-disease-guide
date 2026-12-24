OPD_DATA.add("ddx", {
 "giardiasis": {
  "name": "Giardiasis",
  "page": "giardiasis",
  "ask": [
   "Loose, greasy, foul stools with bloating, wind and burping, for a week or more?",
   "Stream or untreated water, camping or trekking, or a small child at home with loose stools?",
   "Comes and goes, with weight loss?"
  ],
  "exam": ["general", "hydration", "abdomen"],
  "tests": [
   {
    "test": "stool-re",
    "supports": "Cysts or moving Giardia; send it on 3 days",
    "against": "One negative test does not exclude it"
   }
  ],
  "treatment": [
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg 8-hourly for 5 days", "calc": null},
    "note": "STG 2024. If symptoms go on after it, test again, and think of lactose intolerance. No alcohol with it.",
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
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "alternative",
    "dose": {"text": "200 to 400 mL after each loose stool, while stools are frequent", "calc": null},
    "note": "One sachet in 1 L of boiled, cooled water, in small sips after vomiting. Go on eating.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch34"],
  "short": "Giardiasis",
  "weights": {"diarrhoea-vomiting": 1.2, "abdominal-pain": 0.8, "fever": -0.5},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Bloated, not tender"}
  ],
  "first": [
   {"test": "stool-re", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["drum", 1],
   ["no-point", 1]
  ]
 }
});
