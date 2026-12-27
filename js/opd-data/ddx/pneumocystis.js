OPD_DATA.add("ddx", {
 "pneumocystis": {
  "name": "Pneumocystis pneumonia (PCP), with HIV or a steroid",
  "page": "pneumocystis-pneumonia",
  "ask": [
   "HIV, or never tested? Not on HIV medicines, or stopped them?",
   "A steroid for months, chemotherapy, a transplant?",
   "Breathless over days to weeks, with a dry cough, fever and weight loss?",
   "The SpO₂ falls on walking, while the chest sounds nearly clear?",
   "TB is just as likely, and both can be there."
  ],
  "exam": ["general", "mouth-ears", "chest", "nodes"],
  "tests": [
   {"test": "hiv-rapid", "supports": "Test everyone breathless without a clear cause", "against": ""},
   {"test": "cxr", "supports": "Fine shadows spreading from the middle", "against": "Normal in 2 to 3 of 10"},
   {"test": "xpert", "supports": "TB instead, or as well", "against": ""},
   {"test": "rft", "supports": "Before and during treatment: potassium", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 400mg+Trimethoprim 80mg) tablet",
    "classes": ["sulfonamide"],
    "role": "first-line",
    "dose": {
     "text": "By weight, 3 times a day for 21 days: 40 to 47 kg 3 tablets, 48 to 63 kg 4, 64 to 79 kg 5, 80 kg and over 6 (trimethoprim 15 to 20 mg/kg a day)",
     "calc": null
    },
    "note": "Tablets of 80/400 mg. Start on suspicion. Check the potassium and the kidneys twice a week.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Co-trimoxazole stays the treatment of PCP in pregnancy: ask the specialist. The NEMF lists pregnancy at term as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Co-trimoxazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "CrCl 15 to 30: half this dose (NEMF), and watch the potassium."},
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "SpO₂ under 92% on air: 40 mg (2 tablets) twice a day for 5 days, then 20 mg twice a day for 5 days, then 20 mg once a day for 11 days",
     "calc": null
    },
    "note": "Within 72 hours of the first dose of co-trimoxazole.",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "By mask, to keep the SpO₂ at 94 to 98%", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Treat on suspicion and refer today. HIV medicines start within 2 weeks, through the HIV programme. Afterwards prevention tablets go on until the CD4 count is over 200.",
  "sources": ["guide", "neml2025"],
  "short": "Pneumocystis pneumonia (PCP)",
  "weights": {"breathlessness": 0.3},
  "signs": ["pcp", "pneumocystis"],
  "look": [
   {"sys": "ent", "text": "Candidiasis"},
   {"sys": "resp", "text": "Nearly clear chest, low SpO₂ after walking"}
  ],
  "first": [
   {"test": "hiv-rapid", "when": null},
   {"test": "cxr", "when": null},
   {"test": "xpert", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["white-patches", 3],
   ["clear-breathless", 3],
   ["fast-breathing", 2]
  ]
 }
});
