OPD_DATA.add("ddx", {
 "spinal-cancer": {
  "name": "Spinal malignancy (metastases or myeloma)",
  "page": "cord-compression-adult",
  "ask": [
   "Cancer before: breast, prostate, lung, thyroid, kidney?",
   "Pain that never lets go, worse lying down or at night, getting worse week by week?",
   "Weight loss, over 50, a first back pain at this age?",
   "Tired and pale, thirsty, infections? Myeloma.",
   "Weak legs or trouble passing urine? Refer now."
  ],
  "exam": ["general", "back", "leg-nerves", "chest", "abdomen", "rectal", "nodes"],
  "tests": [
   {
    "test": "xray-spine",
    "supports": "Collapse, holes, a missing pedicle",
    "against": "Normal does not exclude it"
   },
   {"test": "cbc", "supports": "Anaemia, very high ESR", "against": ""},
   {"test": "calcium", "supports": "High", "against": ""},
   {"test": "rft", "supports": "Myeloma harms the kidneys", "against": ""},
   {"test": "psa", "supports": "Men: spread from the prostate", "against": ""},
   {"test": "cxr", "supports": "The lung, or spread", "against": ""},
   {"test": "protein-electrophoresis", "supports": "Myeloma", "against": ""},
   {"test": "mri-spine", "supports": "Within a week; within 24 hours with weak legs", "against": ""}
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
    "note": "With morphine when it is not enough.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "For severe pain, and give a laxative.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "16 mg (4 mL, 2 vials) IV once, then 16 mg a day orally or IV", "calc": null},
    "note": "Only with weak or numb legs or trouble passing urine: at once, lying flat, and refer. Add omeprazole; check the RBS.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Dexamethasone: the NEMF advises avoiding it in breastfeeding; this guide's card calls it compatible."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen or diclofenac until the kidneys have been checked", "calc": null},
    "note": "In myeloma they can stop the kidneys.",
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
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer: an MRI within a week, within 24 hours if the legs are weak.",
  "sources": ["guide", "murtagh-ch27"],
  "short": "Spinal metastases or myeloma",
  "weights": {"back-pain": 0.8, "fever": 0, "limb-weakness": 0.6},
  "signs": [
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
   {"sys": "general", "text": "Pallor, weight; breasts, thyroid"},
   {"sys": "abdomen", "text": "Prostate; a mass"},
   {"sys": "msk", "text": "Tender vertebra"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "xray-spine", "when": "TB, cancer, fracture"},
   {"test": "calcium", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["one-vertebra", 3],
   ["lump-hard", 2],
   ["prostate-hard", 2],
   ["pallor", 1],
   ["wasted", 1],
   ["legs-weak", 1]
  ],
  "often": "a history of cancer or pain at night is enough to image"
 }
});
