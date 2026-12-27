OPD_DATA.add("ddx", {
 "flesh-eating": {
  "name": "Necrotising fasciitis",
  "page": "necfasc-fournier",
  "ask": [
   "Pain far worse than the skin looks?",
   "Spreading by the hour, purple, black, blistered, numb, or crackling?",
   "Hypotension, tachycardia, confused?",
   "Diabetes, a wound, an injection, a birth; scrotum or groin?"
  ],
  "exam": ["general", "rash", "limb"],
  "tests": [
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "rft", "supports": "Kidneys, sodium", "against": ""},
   {"test": "cbc", "supports": "Very high or low white cells", "against": "A normal count does not rule it out"},
   {"test": "blood-culture", "supports": "Before the antibiotic, if there is no delay", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "With metronidazole, at once. Do not wait for a scan. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily", "calc": null},
    "note": "Where only 250 mg vials are stocked. Give the first dose, then refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "500 mg (one 100 mL bottle) IV over 20 minutes, 8-hourly", "calc": null},
    "note": "With the ceftriaxone.",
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
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "VANCOMYCIN",
    "formulation": "Vancomycin 500mg powder for injection vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "15 mg/kg (1 g for most adults, 2 vials) IV over 2 hours, every 12 hours",
     "calc": {"mgPerKg": 15, "maxMg": 2000, "per": "dose", "roundTo": 250}
    },
    "note": "Add where it is stocked, for resistant staphylococcus. Slowly: fast infusion drops the BP.",
    "link": "#/drug/vancomycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "Vancomycin builds up in renal impairment: longer gaps, by the blood level (this guide's vancomycin card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "1 L fast, and again while the BP is low", "calc": null},
    "note": "In a separate line from ceftriaxone.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "For the pain. Not with hypotension.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "The knife saves them: a surgeon today, within hours. Until then IV fluids, oxygen, the first antibiotics, the edge marked with a pen, and the time written down.",
  "sources": ["guide", "stg2024"],
  "short": "Necrotising fasciitis",
  "weights": {
   "rash-itch": 0.2,
   "fever": 0.6,
   "vaginal-discharge": 0.1,
   "snake-bite": 0.2,
   "animal-bite": 0.2,
   "injury": 0.1
  },
  "signs": [
   "necrotising",
   "necrotizing",
   "nec fasc",
   "fournier",
   "fourniers",
   "out of proportion",
   "far worse than it looks",
   "worse than it looks",
   "crackling under the skin",
   "crackling skin",
   "skin crackling",
   "subcutaneous crepitus",
   "gas under the skin",
   "purple skin",
   "skin purple",
   "black skin",
   "skin black",
   "skin turning black",
   "skin turned black",
   "skin necrosis"
  ],
  "look": [
   {"sys": "skin", "text": "Pain past the edge, purple or numb skin, crackling; mark the edge"},
   {"sys": "general", "text": "BP, pulse, drowsy"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "rft", "when": null},
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Pain far worse than the skin looks, or skin that is black, numb or crackling: possible necrotising fasciitis. Surgeon now, antibiotic at once (see Treatment)",
   "words": [
    "necrotising",
    "necrotizing",
    "nec fasc",
    "fournier",
    "fourniers",
    "out of proportion",
    "far worse than it looks",
    "worse than it looks",
    "crackling under the skin",
    "crackling skin",
    "skin crackling",
    "subcutaneous crepitus",
    "gas under the skin",
    "purple skin",
    "skin purple",
    "black skin",
    "skin black",
    "skin turning black",
    "skin turned black",
    "skin necrosis"
   ],
   "all": [
    [
     "cellulitis",
     "red spreading",
     "spreading redness",
     "red swollen leg",
     "red swollen foot",
     "red swollen arm",
     "red swollen hand",
     "red hot swollen skin"
    ],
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
     "bullae",
     "dusky",
     "numb"
    ]
   ],
   "only": {
    "complaints": ["rash-itch", "vaginal-discharge"]
   },
   "sameAs": "cellulitis",
   "more": [
    {
     "text": "Pain far beyond the wound, black or crackling skin, foul fluid: necrotising fasciitis or gas gangrene. Surgeon now, antibiotic at once (see Treatment)",
     "only": {
      "complaints": ["injury"]
     },
     "words": [
      "crackling",
      "crackling skin",
      "gas in wound",
      "black skin",
      "skin black",
      "blackish skin",
      "skin turning black",
      "purple skin",
      "dusky skin",
      "foul smelling discharge",
      "necrotising fasciitis",
      "necrotizing fasciitis",
      "gas gangrene"
     ]
    }
   ]
  },
  "finds": [
   ["wound-black", 3],
   ["flesh-pain", 3],
   ["crepitus-skin", 3],
   ["numb-skin", 3],
   ["dusky", 2],
   ["toxic", 2],
   ["weak-fast", 1]
  ]
 }
});
