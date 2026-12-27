OPD_DATA.add("ddx", {
 "fingertip-injury": {
  "name": "Fingertip or nail-bed injury, or amputation",
  "page": "hand-injuries",
  "ask": [
   "Which hand, which work?",
   "Blood under the nail: how much, how painful?",
   "Is the tip straight? Drooping is a mallet finger.",
   "A part cut off: where is it now?"
  ],
  "exam": ["wound", "limb"],
  "tests": [
   {"test": "xray-limb", "supports": "Crushed tip: a break makes it an open fracture", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "LIGNOCAINE",
    "formulation": "Lignocaine 2% injection (plain) with preservative (30mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Ring block at the base of the finger: 1 to 5 mL of the 1% in all", "calc": null},
    "note": "The 2% thinned with the same volume of saline is 1%. Without adrenaline.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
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
    "dose": {"text": "400 mg every 8 hours with food, for 3 to 5 days", "calc": null},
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
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 days", "calc": null},
    "note": "Open fracture, crushed or dirty. Not for a clean tip.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["stg2024", "aware-summary", "neml2025"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "If the last one was over 5 years ago, or it is not known. Under 3 doses ever: finish the course.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "250 IU IM once, in another limb than the Td", "calc": null},
    "note": "Under 3 tetanus doses ever, or not known; with HIV or very immunosuppression, always. 500 IU (the whole vial) when the wound is over 24 hours old or full of dirt. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Painful blood under the nail: a hole through the nail. Mallet finger: splint straight for 6 to 8 weeks. Cut-off part: dry in a clean sealed bag, the bag in iced water, refer now.",
  "sources": ["guide", "murtagh-ch122", "stg2024"],
  "short": "Fingertip or nail-bed injury",
  "weights": {"injury": 0.9},
  "signs": [
   "nail bed injury",
   "fingertip injury",
   "nail avulsion",
   "subungual haematoma",
   "subungual hematoma",
   "mallet finger",
   "blood under nail"
  ],
  "look": [
   {"sys": "msk", "text": "Blood under the nail, tip that droops, bone seen"}
  ],
  "first": [
   {"test": "xray-limb", "when": "crushed tip"}
  ],
  "avoid": null,
  "act": {
   "text": "Cut-off part: press on the stump, raise it. The part dry in a clean sealed bag, the bag in iced water, never on the ice or in saline; ring the surgeon and refer now",
   "words": [
    "traumatic amputation",
    "amputated finger",
    "amputated fingers",
    "amputated toe",
    "finger cut off",
    "fingers cut off",
    "toe cut off",
    "hand cut off",
    "chopped off",
    "amputation",
    "severed finger"
   ],
   "only": {
    "complaints": ["injury"]
   },
   "unless": [
    "years ago",
    "last year",
    "months ago",
    "old scar",
    "scar",
    "old burn",
    "old fracture",
    "healed",
    "old amputation",
    "stump"
   ]
  },
  "finds": [
   ["nail-blood", 3],
   ["nail-torn", 3],
   ["finger-droop", 3],
   ["part-lost", 3]
  ]
 }
});
