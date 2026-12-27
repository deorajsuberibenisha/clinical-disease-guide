OPD_DATA.add("ddx", {
 "puncture-wound": {
  "name": "Puncture wound or retained foreign body",
  "page": "wounds",
  "ask": [
   "What went in, how deep, through a shoe?",
   "Did all of it come out? Look at the nail or thorn.",
   "Over a joint, a tendon or bone?",
   "Worse after 2 days, or sore after a week? Something is still inside, or the bone is infected.",
   "Diabetes, or feet that do not feel?"
  ],
  "exam": ["wound", "limb"],
  "tests": [
   {
    "test": "xray-limb",
    "supports": "Metal, stone, glass",
    "against": "Thorn and wood do not show: feel, and refer for ultrasound"
   }
  ],
  "treatment": [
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
    "formulary": "LIGNOCAINE",
    "formulation": "Lignocaine 2% injection (plain) with preservative (30mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Up to 3 mg/kg into the edges of the wound, never over 200 mg (10 mL of the 2%)",
     "calc": {"mgPerKg": 3, "maxMg": 200, "per": "dose at most", "roundTo": 10, "perMl": 20}
    },
    "note": "To look and to take it out.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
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
  "noFirstLineVerdict": "Wash, take out what you can see, leave it open. No blind digging. See again after 2 days.",
  "sources": ["guide", "murtagh-ch122", "stg2024"],
  "short": "Puncture wound, foreign body",
  "weights": {"injury": 1.6},
  "signs": [
   "nail prick",
   "thorn prick",
   "splinter",
   "fish hook",
   "fishhook",
   "retained foreign body",
   "stepped on nail",
   "stepped on a nail"
  ],
  "look": [
   {"sys": "skin", "text": "Hole, tender lump, black dot; shoe and sock"}
  ],
  "first": [
   {"test": "xray-limb", "when": "metal, glass or stone"}
  ],
  "avoid": null,
  "finds": [
   ["wound-hole", 3],
   ["wound-object", 3]
  ]
 }
});
