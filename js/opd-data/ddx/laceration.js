OPD_DATA.add("ddx", {
 "laceration": {
  "name": "Laceration",
  "page": "wounds",
  "ask": [
   "What cut them, when, how clean?",
   "Can they move and feel everything beyond it?",
   "Glass or metal left inside?",
   "Tetanus vaccine: how many doses, when the last?",
   "Diabetes, a steroid, an anticoagulant?"
  ],
  "exam": ["wound", "limb"],
  "tests": [
   {"test": "xray-limb", "supports": "Glass, metal, or a fracture under it", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "LIGNOCAINE",
    "formulation": "Lignocaine 2% injection (plain) with preservative (30mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Up to 3 mg/kg into the edges of the wound, never over 200 mg (10 mL of the 2%)",
     "calc": {"mgPerKg": 3, "maxMg": 200, "per": "dose at most", "roundTo": 10, "perMl": 20}
    },
    "note": "Thin it with the same volume of saline, draw back first, wait 2 minutes. Not again within 4 hours (NEMF). Test feeling and movement before it.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025", "msf-wound"]
   },
   {
    "formulary": "LIGNOCAINE",
    "formulation": "Lignocaine 2% + Adrenaline 1 in 200,000 injection (30mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Up to 7 mg/kg into the edges of the wound, never over 500 mg (25 mL)",
     "calc": {"mgPerKg": 7, "maxMg": 500, "per": "dose at most", "roundTo": 10, "perMl": 20}
    },
    "note": "For a large or bleeding wound, such as the scalp. Plain in a finger, toe, ear, nose or penis. Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 days", "calc": null},
    "note": "Only with a reason: dirty, crushed, deep, into a joint, tendon or bone, or with diabetes or immunosuppression. A clean cut needs none.",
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
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "msf-wound", "murtagh-ch122", "neml2025"],
  "short": "Laceration",
  "weights": {"injury": 2.4, "mouth": 0.3, "ear": 0.3},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Depth, dirt, edges; floor of the wound while the joint moves"},
   {"sys": "msk", "text": "Tendons against a push, light touch, pulse"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["wound-clean", 3],
   ["wound-bleeds", 1]
  ]
 }
});
