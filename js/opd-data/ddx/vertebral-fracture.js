OPD_DATA.add("ddx", {
 "vertebral-fracture": {
  "name": "Osteoporotic vertebral compression fracture",
  "page": "osteoporosis-adult",
  "ask": [
   "Sudden pain after a small fall, bending or lifting, or for no reason?",
   "Woman after the menopause, over 65, thin, or on a steroid?",
   "Lost height, or a new curve of the upper back?",
   "Cancer, fever or weight loss? The bone may be weak from cancer or TB."
  ],
  "exam": ["general", "back", "leg-nerves", "chest"],
  "tests": [
   {"test": "xray-spine", "supports": "A wedge or a flat vertebra", "against": "Can be normal in the first days"},
   {"test": "cbc", "supports": "Anaemia or a very high ESR: myeloma, TB", "against": ""},
   {"test": "calcium", "supports": "High: cancer. Low: osteomalacia", "against": "Normal in osteoporosis"},
   {"test": "rft", "supports": "Before treating the bone", "against": ""},
   {"test": "dxa", "supports": "Bone density", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "Regularly for the first 2 weeks, then when needed.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "stg2024"]
   },
   {
    "formulary": "CODEINE PHOSPHATE",
    "formulation": "Codeine phosphate 15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "30 mg (2 tablets) every 6 hours when needed, for up to 3 days", "calc": null},
    "note": "The first days, when paracetamol is not enough. Watch for falls. No driving. Give senna with it.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Codeine: NEMF pregnancy category C; paracetamol first."},
     "breastfeeding": {"action": "hide", "text": "Codeine: the NEMF lists breastfeeding as a contraindication."},
     "minAgeY": 12
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: avoid codeine, or give less, in renal impairment."}
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "CALCIUM CARBONATE + VITAMIN D3",
    "formulation": "Calcium carbonate 1250mg (elemental calcium 500mg) + Vitamin D3 600 IU tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 tablet twice daily with food", "calc": null},
    "note": "Every day. Stocked at RRH and NRH. Not with a high calcium or renal calculi (NEMF).",
    "link": "#/drug/calcium_vitd",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: calcium with vitamin D needs care in renal disease; check the calcium."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "CALCIUM CARBONATE",
    "formulation": "Calcium carbonate 1250mg (elemental calcium 500mg) tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet (500 mg of calcium) twice daily with food", "calc": null},
    "note": "Where the tablet with vitamin D is not stocked. Not with a high calcium or renal calculi (NEMF).",
    "link": "#/drug/calcium_carbonate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "ALENDRONATE",
    "formulation": "Alendronate 70mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "70 mg once a week, on the same day", "calc": null},
    "note": "Once the calcium and kidneys are normal; STG 2024 refers for it. On waking, with a full glass of water, then upright and no food for 30 minutes. Not for someone who cannot sit up, or with dysphagia. Stocked at RRH and NRH.",
    "link": "#/drug/alendronate",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Alendronate: NEMF pregnancy category C, and it stays in the bone for years."},
     "breastfeeding": {"action": "warn", "text": "Alendronate: the NEMF advises care in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 35, "action": "hide", "text": "NEMF: avoid alendronate if CrCl is under 35."}
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Short rest, then up and walking within days. Refer with weak legs, or pain that stays bad after 6 weeks.",
  "sources": ["stg2024", "guide", "murtagh-ch27"],
  "short": "Osteoporotic vertebral fracture",
  "weights": {"back-pain": 0.9, "fever": -1, "chest-pain": 0.3},
  "signs": ["lost height", "loss of height", "wedge", "compression fracture", "vertebral fracture"],
  "look": [
   {"sys": "msk", "text": "One tender vertebra, new curve, lost height"}
  ],
  "first": [
   {"test": "xray-spine", "when": "TB, cancer, fracture"}
  ],
  "avoid": null,
  "fromAge": 50,
  "finds": [
   ["one-vertebra", 3],
   ["new-curve", 3]
  ]
 }
});
