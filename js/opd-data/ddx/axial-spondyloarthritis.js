OPD_DATA.add("ddx", {
 "axial-spondyloarthritis": {
  "name": "Axial spondyloarthritis (ankylosing spondylitis)",
  "page": "spondyloarthritis-adult",
  "ask": [
   "Began before 45, slowly, and has lasted over 3 months?",
   "Stiff in the morning for over half an hour, better on moving and not with rest?",
   "Wakes in the second half of the night? Pain in one buttock, then the other?",
   "Red painful eye, psoriasis, bowel trouble, a sore heel, or a relative with it?"
  ],
  "exam": ["general", "back", "msk", "eyes", "skin"],
  "tests": [
   {"test": "cbc", "supports": "High ESR in about half", "against": "A normal ESR does not exclude it"},
   {"test": "crp", "supports": "High in about half", "against": ""},
   {"test": "xray-pelvis", "supports": "Worn or joined sacroiliac joints", "against": "Normal for years"},
   {"test": "hla-b27", "supports": "Supports it", "against": "Common in healthy people too"}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, every day for 2 to 4 weeks", "calc": null},
    "note": "A good answer within days points to this diagnosis. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "formulary": "INDOMETHACIN",
    "formulation": "Indomethacin 25mg capsule",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "25 mg 2 to 3 times a day with food", "calc": null},
    "note": "If ibuprofen is not enough: try a second NSAID before saying they do not work. One NSAID at a time. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Indomethacin: NEMF pregnancy category C, and NSAIDs are avoided in pregnancy, above all from 20 weeks."
     },
     "breastfeeding": {"action": "warn", "text": "Indomethacin: passes into milk; the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: the lowest dose of indomethacin for the shortest time in renal impairment."
     },
     {"belowCrcl": 30, "action": "hide", "text": "NEMF: avoid indomethacin in severe renal impairment."}
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once daily, while on the NSAID", "calc": null},
    "note": "For a long course, over 65, or an ulcer before.",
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
   }
  ],
  "noFirstLineVerdict": "Exercise and stretching every day for life, and no smoking. Refer to confirm it. A red painful eye: eye team the same day.",
  "sources": ["guide", "murtagh-ch27"],
  "short": "Ankylosing spondylitis",
  "weights": {"back-pain": 1.2, "fever": -0.5, "joint-pain": 0.8},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "Sacroiliac joint tenderness, bending forward limited"},
   {"sys": "eyes", "text": "Red, painful eye"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "crp", "when": null},
   {"test": "xray-pelvis", "when": null}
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
   "gibbus"
  ],
  "finds": [
   ["si-tender", 3],
   ["bend-limited", 3],
   ["uveitis", 3]
  ]
 }
});
