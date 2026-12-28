OPD_DATA.add("ddx", {
 "otitis-externa": {
  "name": "Acute otitis externa",
  "page": "otitis-adult",
  "ask": [
   "Hurts when the ear is pulled or the tragus pressed?",
   "After water, a hot stone bath, cotton buds, earphones?",
   "Diabetes, HIV or over 60 with severe night pain? Necrotising otitis externa.",
   "Mostly itch, black or white fluff? Fungus."
  ],
  "exam": ["ears", "nodes", "skin"],
  "tests": [
   {"test": "rbs", "supports": "Severe, or no better after 3 days", "against": ""},
   {"test": "pus-swab", "supports": "No better after 1 week", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 0.3% eye drop (5mL)",
    "classes": ["fluoroquinolone"],
    "role": "first-line",
    "dose": {"text": "4 drops in the ear twice a day for 7 days", "calc": null},
    "note": "Works on Pseudomonas; safe when the eardrum cannot be seen. The NEML has no ear drops: these are the 0.3% eye drops, put into the ear; the strength is that of the ear drops. Wick the ear dry first; pull the ear back, keep the head on the other side for a few minutes. An opened bottle keeps 4 weeks.",
    "link": "#/drug/ciprofloxacin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["msf-otitis-externa", "msf-ear-drops", "neml2025"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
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
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 3 days", "calc": null},
    "note": "With paracetamol for a bad night. Not with dengue, an ulcer, heart failure, renal disease, or asthma made worse by NSAIDs.",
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
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 1% eye ointment (250mg) soft gelatin capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Into the canal after each cleaning, for 7 days; look again after 1 to 2 days", "calc": null},
    "note": "The STG's choice. Only with an eardrum seen whole. Weak against Pseudomonas.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "alternative",
    "dose": {"text": "500 mg twice a day for 7 days", "calc": null},
    "note": "Only when it spreads to the pinna or the face, or with diabetes or immunosuppression: then see them the next day. Stocked from the district hospital up.",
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
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) 3 times a day for 7 to 10 days", "calc": null},
    "note": "Spreading, where there is no ciprofloxacin (STG 2024). Does not cover Pseudomonas.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["stg2024"]
   }
  ],
  "noFirstLineVerdict": "Clean the canal first: dry mop under good light. Canal swollen shut: a ribbon wick with the drops, changed after 1 to 2 days. No water, no buds.",
  "sources": ["stg2024", "guide", "msf-otitis-externa", "murtagh-ch39"],
  "short": "Acute otitis externa",
  "weights": {"ear": 2.8},
  "signs": ["tragal tenderness", "tragus tender", "tender tragus", "canal swollen", "canal oedema", "otitis externa"],
  "look": [
   {"sys": "ent", "text": "Tragus and pinna sore; canal red, swollen, wet; the whole drum seen?"}
  ],
  "first": [
   {
    "test": "rbs",
    "when": "severe or comes back",
    "needs": [
     "severe",
     "severe pain",
     "severe ear pain",
     "very severe",
     "excruciating",
     "worst pain",
     "unbearable",
     "very painful",
     "cannot sleep",
     "recurrent",
     "again and again"
    ]
   }
  ],
  "avoid": null,
  "finds": [
   ["canal-sore", 3]
  ]
 }
});
