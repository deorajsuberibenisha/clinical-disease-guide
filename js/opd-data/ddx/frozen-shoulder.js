OPD_DATA.add("ddx", {
 "frozen-shoulder": {
  "name": "Adhesive capsulitis (frozen shoulder)",
  "page": "shoulder-adult",
  "ask": [
   "Stiff in every direction: cannot turn the arm out, comb the hair, fasten the kira or gho at the back?",
   "The examiner cannot move it either?",
   "40 to 65, diabetes, thyroid disease, a stroke, or an arm kept still?",
   "Weeks of severe pain first, then stiffness?"
  ],
  "exam": ["general", "joint", "neck", "limb"],
  "tests": [
   {"test": "rbs", "supports": "Diabetes: common with it", "against": ""},
   {"test": "tsh", "supports": "If other signs of thyroid disease", "against": ""},
   {
    "test": "xray-joint",
    "supports": "Normal",
    "against": "Arthritis, an old dislocation, or a tumour gives the same stiffness"
   }
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks at a time", "calc": null},
    "note": "Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once daily, while on the NSAID", "calc": null},
    "note": "Over 65, or on aspirin or a steroid.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 40mg/mL preservative free injection (1mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "40 mg (1 mL) into the shoulder joint, once", "calc": null},
    "note": "In the painful first months: it shortens the pain. Only by someone trained, and never where infection or TB is possible. It raises the sugar for a week or two in diabetes. Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "It gets better, slowly, over 1 to 3 years. Gentle stretches every day, never forced. Physiotherapy; control the sugar.",
  "sources": ["guide", "murtagh-ch51"],
  "short": "Adhesive capsulitis (frozen shoulder)",
  "weights": {"joint-pain": 0.8, "fever": -2},
  "signs": ["frozen shoulder", "adhesive capsulitis"],
  "look": [
   {"sys": "msk", "text": "You cannot turn the arm out either"}
  ],
  "first": [
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "against": [
   "fever",
   "febrile",
   "fvr",
   "temp",
   "high temp",
   "pyrexia",
   "puo",
   "fuo",
   "rigors",
   "chills",
   "weight loss",
   "lost weight",
   "losing weight",
   "night sweats",
   "night sweat",
   "evening fever",
   "gibbus",
   "hot joint",
   "hot and swollen",
   "hot swollen",
   "hot and red",
   "red hot",
   "red and hot",
   "red and swollen",
   "swollen and red",
   "swollen and hot",
   "hot to touch"
  ],
  "fromAge": 35,
  "finds": [
   ["passive-less", 3]
  ]
 }
});
