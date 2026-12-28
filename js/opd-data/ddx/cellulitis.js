OPD_DATA.add("ddx", {
 "cellulitis": {
  "name": "Cellulitis",
  "page": "ssti-adult",
  "ask": [
   "Red, warm skin that spreads, with a joint that still moves?",
   "A wound, bite, thorn, or cracks between the toes?",
   "Pain far worse than the skin looks, blisters, purple or numb skin, very ill? Necrotising fasciitis: surgeon now.",
   "Diabetes, pedal oedema, HIV?",
   "One calf bigger, no fever, after bed rest, surgery, a long journey or a birth? A DVT: scan it today.",
   "Red over a joint that will not move? The joint is infected.",
   "Hot swollen eyelid: does the eye move without pain, see well and sit level? If not, the infection is behind the eye: refer now."
  ],
  "exam": ["general", "skin", "joint", "limb", "nodes"],
  "tests": [
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "cbc", "supports": "High white cells", "against": ""},
   {"test": "blood-culture", "supports": "If very ill", "against": ""},
   {"test": "rft", "supports": "If very ill", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 to 6 days", "calc": null},
    "note": "Draw round the edge with a pen, raise the limb, look again in 2 days. Longer if slow.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CEPHALEXIN",
    "formulation": "Cefalexin 250mg capsule",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 8 hours for 5 to 6 days", "calc": null},
    "note": "In place of cloxacillin. Stocked at RRH and NRH.",
    "link": "#/drug/cefalexin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 10,
      "action": "warn",
      "text": "CrCl under 10: 250 to 500 mg every 12 to 24 hours (this guide's cefalexin card)."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "100 mg twice daily for 5 to 6 days", "calc": null},
    "note": "For a penicillin allergy.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV slowly, 6-hourly", "calc": null},
    "note": "With fever, vomiting, fast spread, or no better after 2 days.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "In place of cloxacillin. Orbital cellulitis: 2 g every 12 hours, as for meningitis; first dose before the journey. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily", "calc": null},
    "note": "Where only the 250 mg vials are stocked (PHC and district hospitals): the first dose, then refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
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
    "note": "For pain and fever.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Raise the limb; treat the cracks between the toes. Pus needs to be let out. If nothing stocked here suits them, send them the same day.",
  "sources": ["stg2024", "guide"],
  "short": "Cellulitis",
  "weights": {
   "joint-pain": 0.6,
   "fever": 1.5,
   "rash-itch": 0.9,
   "snake-bite": 0.45,
   "animal-bite": 0.3,
   "injury": 0.4,
   "mouth": 0.3,
   "ear": 0.5
  },
  "signs": ["cellulitis", "erysipelas", "out of proportion", "necrotising", "necrotizing"],
  "look": [
   {"sys": "skin", "text": "Edge of the redness, blisters, purple or numb skin, cracks between the toes"},
   {"sys": "msk", "text": "The joint still moves"}
  ],
  "first": [
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Pain far worse than the skin looks: possible necrotising fasciitis. Surgeon now, antibiotic at once (see Treatment)",
   "words": [
    "out of proportion",
    "necrotising",
    "necrotizing",
    "purple skin",
    "skin purple",
    "black skin",
    "skin necrosis"
   ],
   "all": [
    ["cellulitis", "red spreading", "spreading redness", "spreading", "red skin", "skin red"],
    [
     "confused",
     "confusion",
     "drowsy",
     "drowsiness",
     "hypotension",
     "hypotensive",
     "low bp",
     "bp low",
     "in shock",
     "shock",
     "collapse",
     "collapsed",
     "cold extremities",
     "cold peripheries",
     "fast breathing",
     "tachypnoea",
     "septic",
     "sepsis",
     "blisters",
     "bullae"
    ]
   ],
   "only": {
    "complaints": ["joint-pain"]
   },
   "more": [
    {
     "text": "Hot swollen eyelid with a bulging eye, pain on moving it or poor vision: orbital cellulitis. IV first antibiotic now (see Treatment), refer now to the eye and ENT doctors",
     "words": ["orbital cellulitis"],
     "only": {
      "complaints": ["rash-itch"]
     },
     "all": [
      [
       "swollen eyelid",
       "swollen eyelids",
       "eyelid swelling",
       "eyelid swollen",
       "swelling of eyelid",
       "swelling of the eyelid",
       "round the eye",
       "around the eye"
      ],
      [
       "bulging",
       "bulging eye",
       "proptosis",
       "pain on moving the eye",
       "painful eye movement",
       "painful eye movements",
       "cannot move the eye",
       "eye does not move",
       "poor sight",
       "blurred vision",
       "double vision",
       "loss of vision",
       "reduced vision",
       "vision reduced",
       "cannot see"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["spread-red", 3],
   ["hot-skin", 2],
   ["tender-skin", 2],
   ["wound", 2],
   ["groin-tender", 1],
   ["one-limb", 1]
  ]
 }
});
