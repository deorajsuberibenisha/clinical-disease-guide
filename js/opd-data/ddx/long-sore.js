OPD_DATA.add("ddx", {
 "long-sore": {
  "name": "Chronic ulcer over 4 weeks (TB, malignancy, venous)",
  "page": "leg-ulcer-approach",
  "ask": [
   "How long? Growing? Bleeds easily?",
   "A lump with a pearly or hard edge, sun-exposed skin, an old burn or a changing mole? Cancer.",
   "Cervical nodes that drain, a warty patch for years, TB before or at home? TB of the skin.",
   "Inside of the ankle, brown skin, veins? Over the toes, cold foot, smoker? Under the foot, numb, diabetes?",
   "Tender red lumps on both shins? Erythema nodosum: TB, strep, a medicine."
  ],
  "exam": ["general", "rash", "nodes", "skin-nerves", "limb"],
  "tests": [
   {"test": "skin-biopsy", "supports": "Any sore that is not healing after 4 weeks", "against": ""},
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "cxr", "supports": "TB, or tender red lumps on the shins", "against": ""},
   {"test": "hiv-rapid", "supports": "TB, or an odd sore", "against": ""},
   {"test": "syphilis", "supports": "Painless, firm", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "Tender red lumps on the shins: 400 mg every 8 hours with food for 1 to 2 weeks", "calc": null},
    "note": "While the cause is looked for. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "note": "For pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "avoid",
    "dose": {"text": "No course after course of antibiotics", "calc": null},
    "note": "Only when the skin round it is red, hot and sore. If one course did not heal it, take a sample.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid cream on it", "calc": null},
    "note": "It feeds TB and hides a cancer.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Clean with salt water, cover, and take or send a sample. Vein ulcer: raise the leg and bandage it firmly, once the foot pulses are felt. TB of the skin: the TB programme. A mole that grows, bleeds or has several colours: refer this week.",
  "sources": ["stg2024", "guide", "murtagh-ch114", "murtagh-ch116"],
  "short": "Chronic ulcer (TB, malignancy)",
  "weights": {"rash-itch": 0.1, "injury": 0.2},
  "signs": [
   "skin tb",
   "tb of the skin",
   "lupus vulgaris",
   "scrofuloderma",
   "basal cell",
   "bcc",
   "squamous cell",
   "scc",
   "melanoma",
   "skin cancer",
   "pearly edge",
   "rolled edge",
   "marjolin",
   "erythema nodosum",
   "venous ulcer",
   "arterial ulcer"
  ],
  "look": [
   {"sys": "skin", "text": "Edge, floor, size; hard or pearly?"},
   {"sys": "nodes", "text": "Lymph nodes that drain to it"},
   {"sys": "msk", "text": "Foot pulses, veins; feeling in the foot"}
  ],
  "first": [
   {"test": "skin-biopsy", "when": "over 4 weeks"},
   {"test": "rbs", "when": null},
   {"test": "cxr", "when": "TB"}
  ],
  "avoid": "Course after course of antibiotics for a sore that does not heal",
  "avoidOnly": {
   "sites": ["pus", "face"]
  },
  "finds": [
   ["rolled", 3],
   ["no-foot-pulses", 2],
   ["varicose", 2],
   ["groin-tender", 1]
  ]
 }
});
