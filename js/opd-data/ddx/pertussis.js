OPD_DATA.add("ddx", {
 "pertussis": {
  "name": "Whooping cough (pertussis)",
  "page": "pertussis",
  "ask": [
   "Bouts of coughing, worse at night, ending in a whoop, vomiting or gasping?",
   "Well between bouts, with the cough going on for 2 weeks or more?",
   "Contact with a coughing child, or a baby or pregnant woman at home?",
   "Immunity from childhood vaccines fades, and adults often have no whoop."
  ],
  "exam": ["general", "chest"],
  "tests": [
   {"test": "cbc", "supports": "STG 2024 lists a CBC; a raised lymphocyte count fits", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ERYTHROMYCIN STEARATE",
    "formulation": "Erythromycin stearate 250mg tablet",
    "classes": ["macrolide"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 tablets) four times daily for 14 days", "calc": null},
    "note": "Treat within 3 weeks of the start of the cough: it stops the spread, not the cough. Oral azithromycin, the first choice elsewhere, is not on the NEML 2025. Off work until 5 days of antibiotics are done.",
    "link": "#/drug/erythromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe kidney impairment, maximum 1.5 g a day (risk to hearing)."
     }
    ],
    "sources": ["guide"]
   },
   {
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 400mg+Trimethoprim 80mg) tablet",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {"text": "960 mg (2 tablets) twice daily for 14 days", "calc": null},
    "note": "If erythromycin cannot be used. This guide's pertussis chapter says not in pregnancy or breastfeeding.",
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
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch32"],
  "short": "Whooping cough",
  "weights": {"cough": 2},
  "signs": ["whoop", "whooping"],
  "look": [
   {"sys": "resp", "text": "Watch a bout of coughing if you can"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["whoop", 3]
  ]
 }
});
