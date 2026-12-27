OPD_DATA.add("ddx", {
 "bone-tumour": {
  "name": "Primary bone tumour or bone metastases",
  "page": "bone-tumours",
  "ask": [
   "Deep pain, worse at night, growing over weeks, not from moving?",
   "10 to 25 years, a hard swelling near the knee or shoulder?",
   "Over 50, or cancer before: breast, prostate, lung, kidney, thyroid?",
   "Broke after a small knock?",
   "Weight loss, tired, thirsty?"
  ],
  "exam": ["general", "joint", "limb", "nodes", "chest", "abdomen"],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "The whole bone, two views: eaten or new bone, a lifted edge",
    "against": "Normal does not exclude it if the pain goes on: MRI"
   },
   {"test": "cbc", "supports": "High ESR, anaemia", "against": ""},
   {"test": "calcium", "supports": "High: cancer in the bone", "against": ""},
   {"test": "lft", "supports": "High ALP", "against": ""},
   {"test": "cxr", "supports": "Spread", "against": ""},
   {"test": "protein-electrophoresis", "supports": "Myeloma, over 40", "against": ""}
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
    "note": "Move up the steps as needed.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "CODEINE PHOSPHATE",
    "formulation": "Codeine phosphate 15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "30 mg (2 tablets) every 6 hours when needed, for up to 3 days", "calc": null},
    "note": "When paracetamol is not enough. No driving. Give senna with it.",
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
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "For severe pain, or a fracture.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "X-ray within days, and refer. No needle or biopsy before talking to the orthopaedic surgeon. Crutches: the bone can break.",
  "sources": ["guide", "murtagh-ch25"],
  "short": "Bone tumour or metastases",
  "weights": {"joint-pain": 0.4, "fever": 0, "chest-pain": 0.2},
  "signs": [
   "osteosarcoma",
   "sarcoma",
   "known cancer",
   "breast cancer",
   "prostate cancer",
   "lung cancer",
   "thyroid cancer",
   "kidney cancer",
   "metastasis",
   "metastases",
   "metastatic",
   "myeloma"
  ],
  "look": [
   {"sys": "msk", "text": "Hard lump, tender bone"},
   {"sys": "general", "text": "Pallor, weight; breasts, thyroid"}
  ],
  "first": [
   {"test": "xray-joint", "when": null},
   {"test": "cbc", "when": null},
   {"test": "calcium", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["shin-lump", 3],
   ["bone-tender", 2],
   ["wasted", 1],
   ["pallor", 1],
   ["lump-hard", 1]
  ]
 }
});
