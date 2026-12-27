OPD_DATA.add("ddx", {
 "breast-pain": {
  "name": "Mastalgia, mastitis or breast abscess",
  "page": "benign-breast",
  "ask": [
   "Both breasts, worse before the period? Common, and not cancer.",
   "Breastfeeding, with a red, hot, sore part and a fever: mastitis. Go on feeding from both sides.",
   "A soft, very sore swelling in it: an abscess. Ultrasound and a needle.",
   "A lump, dimpled skin, a nipple pulled in, or blood from it? Refer for cancer tests within 2 weeks.",
   "Red and hard, but not breastfeeding: think of cancer, TB and diabetes.",
   "Is it the rib under the breast? Press it with the breast moved aside."
  ],
  "exam": ["breasts", "nodes", "chest-wall", "general"],
  "tests": [
   {
    "test": "ultrasound-breast",
    "supports": "An abscess, a cyst or a solid lump",
    "against": "Normal does not end the search for a hard lump"
   }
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
    "note": "With a firm bra, day and night.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food", "calc": null},
    "note": "With cold packs for mastitis; safe while breastfeeding. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 10 to 14 days", "calc": null},
    "note": "Mastitis with a fever, or no better after 24 hours. Keep feeding.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CEPHALEXIN",
    "formulation": "Cefalexin 250mg capsule",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 6 hours for 10 to 14 days", "calc": null},
    "note": "Instead of cloxacillin. Stocked at RRH and NRH.",
    "link": "#/drug/cefalexin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 10,
      "action": "warn",
      "text": "CrCl under 10: 250 to 500 mg every 12 to 24 hours (this guide's cefalexin card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "A firm bra, cold packs, and go on feeding. Refer the same week for any lump, dimple or discharge with blood.",
  "sources": ["guide", "neml2025"],
  "short": "Mastalgia or mastitis",
  "weights": {"chest-pain": 0.4},
  "signs": ["mastitis", "breast abscess", "breast lump", "lump in breast", "lump in the breast"],
  "look": [
   {"sys": "skin", "text": "Breast: lump, redness, dimpling, cracked nipple"},
   {"sys": "nodes", "text": "Axilla"}
  ],
  "first": [
   {"test": "ultrasound-breast", "when": null}
  ],
  "avoid": null,
  "who": "f",
  "finds": [
   ["breast-hot", 3],
   ["nipple-crack", 2],
   ["lump-hard", 2],
   ["armpit", 1]
  ]
 }
});
