OPD_DATA.add("ddx", {
 "limb-fracture": {
  "name": "Fracture or dislocation",
  "page": "fracture-adult",
  "ask": [
   "A fall, blow or crush? Bent, shorter, turned out, or pain on the bone?",
   "Cannot use the limb, or cannot take 4 steps?",
   "Skin broken near it? An open fracture: antibiotic within the hour.",
   "Over 60, a small fall, cannot lift the leg? Hip fracture, even if they walked in.",
   "Pain far worse than expected, worse on stretching the fingers or toes, tight swelling? Compartment syndrome: minutes count.",
   "No injury, but new hard walking, running or carrying? A stress fracture: normal X-ray at first."
  ],
  "exam": ["general", "limb", "joint", "skin", "msk"],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "Two views, with the joint above and below",
    "against": "Normal early in the scaphoid, the neck of the femur and stress fractures: splint and repeat after 10 to 14 days"
   },
   {"test": "cbc", "supports": "Broken femur or pelvis: blood loss", "against": ""},
   {"test": "mri-joint", "supports": "Hip still too sore to stand on, with a normal film", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Before moving or splinting.",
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
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "With morphine at first; then alone.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "stg2024"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 3 to 5 days", "calc": null},
    "note": "Not for a hip fracture in an older person, nor with heavy bleeding. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CEFAZOLIN",
    "formulation": "Cefazolin 500mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (4 vials of 500 mg) IV within 1 hour of an open fracture, then every 8 hours", "calc": null},
    "note": "Open fracture only; for 24 hours after the wound is cleaned. Stocked at RRH and NRH: elsewhere give ceftriaxone.",
    "link": "#/drug/cefazolin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 55,
      "action": "warn",
      "text": "NEMF: CrCl 35 to 54, every 8 hours; 11 to 34, half the dose every 12 hours; 10 or less, half the dose every 18 to 24 hours."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily", "calc": null},
    "note": "Open fracture, where cefazolin is not stocked: the first dose, then refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "Any broken skin, if the last dose was over 5 years ago or is not known. A dirty wound without 3 doses before also needs tetanus immunoglobulin.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Splint it as it lies, check the pulse and feeling before and after, raise it, take off rings, X-ray. Cover a wound with a wet clean dressing. A cold limb: straighten it gently and refer at once.",
  "sources": ["stg2024", "guide"],
  "short": "Fracture or dislocation",
  "weights": {"joint-pain": 0.8, "fever": -2, "injury": 1.9, "limb-weakness": 0.3},
  "signs": ["fractured", "open fracture", "compound fracture", "dislocated"],
  "look": [
   {"sys": "msk", "text": "Bent, short, tender bone; pulse, feeling and power beyond it"},
   {"sys": "skin", "text": "Any wound near it"}
  ],
  "first": [
   {"test": "xray-joint", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Limb in danger: pain relief, feel the pulse and touch beyond it, wet clean dressing on a wound, splint, X-ray, refer now",
   "words": [
    "open fracture",
    "compound fracture",
    "bone seen",
    "bone exposed",
    "bone visible",
    "dislocated",
    "pulseless",
    "no pulse",
    "absent pulse",
    "pulse not felt",
    "cold limb",
    "foot cold",
    "hand cold",
    "compartment syndrome"
   ],
   "all": [
    [
     "deformity",
     "deformed",
     "bent",
     "shortened",
     "externally rotated",
     "open wound",
     "numb",
     "pale foot",
     "pale hand"
    ],
    [
     "fall",
     "fell",
     "injury",
     "injured",
     "accident",
     "rta",
     "trauma",
     "twisted",
     "crushed",
     "hit by",
     "kicked",
     "landslide",
     "sprain"
    ]
   ],
   "only": {
    "complaints": ["joint-pain"]
   },
   "more": [
    {
     "text": "Open fracture, a bent limb, or a cold limb without a pulse: pain relief, straighten a cold limb gently, wet clean dressing, first antibiotic dose for an open fracture (see Treatment), splint, refer now",
     "only": {
      "complaints": ["injury"]
     },
     "unless": ["years ago", "last year", "months ago", "old scar", "scar", "old burn", "old fracture", "healed"],
     "words": [
      "open fracture",
      "compound fracture",
      "bone seen",
      "bone exposed",
      "bone visible",
      "bone coming out",
      "dislocated",
      "dislocation",
      "deformity",
      "deformed",
      "shortened",
      "externally rotated",
      "no pulse",
      "absent pulse",
      "pulse absent",
      "pulse not felt",
      "pulseless",
      "pulses not felt",
      "cold hand",
      "cold foot",
      "cold limb",
      "hand cold",
      "foot cold",
      "limb cold",
      "pale hand",
      "pale foot",
      "pale and cold",
      "blue fingers",
      "blue toes",
      "pale and cold"
     ]
    }
   ]
  },
  "finds": [
   ["wound-bone", 3],
   ["deformity", 3],
   ["bone-tender", 3],
   ["no-pulse", 2],
   ["numb-beyond", 1],
   ["weak-beyond", 1],
   ["wrist-drop", 1]
  ]
 }
});
