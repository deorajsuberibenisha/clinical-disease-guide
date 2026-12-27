OPD_DATA.add("ddx", {
 "wound-infection": {
  "name": "Wound infection",
  "page": "wounds",
  "ask": [
   "When was the injury or the operation?",
   "Anything still inside: thorn, glass, a stitch?",
   "Fever, spreading redness, black skin, pain far beyond the wound?",
   "Diabetes?"
  ],
  "exam": ["wound", "nodes", "general"],
  "tests": [
   {"test": "rbs", "supports": "Every one", "against": ""},
   {"test": "pus-swab", "supports": "No better in 2 days, or after an operation", "against": ""},
   {"test": "xray-limb", "supports": "Foreign body, gas, or bone infection", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 to 7 days", "calc": null},
    "note": "Let the pus out first: that is the treatment.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["aware-summary", "guide", "neml2025"]
   },
   {
    "formulary": "CEPHALEXIN",
    "formulation": "Cefalexin 250mg capsule",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 8 hours, for 5 to 7 days", "calc": null},
    "note": "In place of cloxacillin. Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["aware-summary", "guide", "neml2025"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours, for 5 to 7 days", "calc": null},
    "note": "With cloxacillin, when it smells or was full of soil or dung. No alcohol.",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["stg2024", "neml2025"]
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
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV slowly, 6-hourly", "calc": null},
    "note": "Fever, or redness that spreads.",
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
  "sources": ["aware-summary", "guide", "stg2024", "murtagh-ch122"],
  "short": "Wound infection",
  "weights": {"injury": 1.1},
  "signs": ["wound infection", "infected wound", "surgical site infection", "wound dehiscence", "maggots in wound"],
  "look": [
   {"sys": "skin", "text": "Pus, redness (mark its edge), black or crackling skin"},
   {"sys": "nodes", "text": "Nodes above it"}
  ],
  "first": [
   {"test": "rbs", "when": "every one"}
  ],
  "avoid": null,
  "act": {
   "text": "Infected wound with hypotension, drowsiness or tachypnoea: sepsis. IV antibiotic within the hour (see Treatment), IV fluid, open the wound, refer now",
   "words": [],
   "all": [
    [
     "discharge from the wound",
     "discharge from wound",
     "discharging wound",
     "wound discharge",
     "wound discharging",
     "infected wound",
     "wound infection",
     "infected cut",
     "infected burn",
     "infected laceration",
     "infected stitches",
     "infected sutures",
     "infected suture site",
     "infected injury",
     "septic wound",
     "surgical site infection",
     "infected surgical wound",
     "pus from wound",
     "pus from the wound",
     "pus in wound",
     "pus discharge from wound",
     "discharge from wound",
     "wound discharge",
     "wound discharging",
     "wound discharging pus",
     "wound with pus",
     "pus from cut",
     "pus from burn",
     "pus from stitches",
     "pus from suture site",
     "smelly wound",
     "foul smelling wound",
     "bad smell from wound",
     "wound red and swollen",
     "wound swollen",
     "wound painful",
     "painful wound",
     "redness around wound",
     "redness round the wound",
     "swelling around wound",
     "wound with fever",
     "maggots",
     "maggots in wound",
     "wound gaping",
     "wound opened up",
     "wound dehiscence",
     "stitches opened",
     "wound",
     "burn"
    ],
    [
     "drowsy",
     "confused",
     "fast breathing",
     "sepsis",
     "septic",
     "very toxic",
     "toxic",
     "in shock",
     "hypovolaemic shock",
     "hypotension",
     "hypotensive",
     "low bp",
     "bp low",
     "bp falling",
     "bp not recordable",
     "clammy",
     "cold and clammy",
     "cold sweat",
     "cold sweats",
     "very pale",
     "looks pale",
     "thready pulse",
     "weak pulse",
     "feeble pulse",
     "gasping",
     "bp 50",
     "bp 51",
     "bp 52",
     "bp 53",
     "bp 54",
     "bp 55",
     "bp 56",
     "bp 57",
     "bp 58",
     "bp 59",
     "bp 60",
     "bp 61",
     "bp 62",
     "bp 63",
     "bp 64",
     "bp 65",
     "bp 66",
     "bp 67",
     "bp 68",
     "bp 69",
     "bp 70",
     "bp 71",
     "bp 72",
     "bp 73",
     "bp 74",
     "bp 75",
     "bp 76",
     "bp 77",
     "bp 78",
     "bp 79",
     "bp 80",
     "bp 81",
     "bp 82",
     "bp 83",
     "bp 84",
     "bp 85",
     "bp 86",
     "bp 87",
     "bp 88",
     "bp 89"
    ]
   ],
   "only": {
    "complaints": ["injury"]
   }
  },
  "finds": [
   ["wound-pus", 3],
   ["wound-red", 2]
  ]
 }
});
