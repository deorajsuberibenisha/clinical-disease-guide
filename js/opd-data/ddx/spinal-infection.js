OPD_DATA.add("ddx", {
 "spinal-infection": {
  "name": "Spinal infection (discitis, epidural abscess, brucellosis)",
  "page": "spondylodiscitis",
  "ask": [
   "Constant pain, night and day, with fever? Half of them have no fever.",
   "Diabetes, HIV, steroids, dialysis, IV fluids, injections, a furuncle or an operation in the last months?",
   "Yaks or cattle, a birth or abortion in the herd, raw milk (brucellosis)?",
   "Weak or numb legs, or trouble passing urine? Abscess: refer now."
  ],
  "exam": ["general", "back", "leg-nerves", "heart", "skin", "abdomen"],
  "tests": [
   {"test": "blood-culture", "supports": "Two sets, before the antibiotic", "against": ""},
   {"test": "cbc", "supports": "High white cells and ESR", "against": ""},
   {"test": "crp", "supports": "High, and falls with treatment", "against": "A normal CRP makes it unlikely"},
   {"test": "mri-spine", "supports": "Disc, bone and abscess", "against": ""},
   {
    "test": "xray-spine",
    "supports": "Changes only after 2 to 4 weeks",
    "against": "Normal early: does not exclude it"
   },
   {"test": "brucella-serology", "supports": "Herders, raw milk, sweats", "against": ""},
   {"test": "rbs", "supports": "Diabetes", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "Only with sepsis or weak legs, after the cultures: with cloxacillin, and refer. STG 2024 (osteomyelitis) gives 1 g 12-hourly. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily", "calc": null},
    "note": "Where only 250 mg vials are stocked. Only with sepsis or weak legs: the first dose, then refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV slowly, 6-hourly", "calc": null},
    "note": "With ceftriaxone, for staphylococcus. MRSA possible: vancomycin at the referral hospital.",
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
  "noFirstLineVerdict": "Take two sets of blood cultures and refer. If the patient is stable with strong legs, the antibiotic waits for the cultures. Brucellosis: serum to RCDC; a specialist starts the treatment.",
  "sources": ["stg2024", "guide", "zoonoses2025", "murtagh-ch27"],
  "short": "Discitis or epidural abscess",
  "weights": {"back-pain": 0.8, "fever": 1.4},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "Very tender spine, kept stiff"},
   {"sys": "cvs", "text": "New murmur"},
   {"sys": "skin", "text": "Furuncles, IV cannula and injection sites"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "crp", "when": null},
   {"test": "blood-culture", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Fever with sepsis or weak legs: blood cultures, then the first antibiotic dose now (see Treatment), and refer",
   "words": ["epidural abscess"],
   "all": [
    ["fever", "febrile", "rigors", "chills", "shivering"],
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
     "weak legs",
     "legs weak",
     "leg weakness",
     "weakness of legs",
     "weakness in legs",
     "weakness of both legs",
     "weakness in both legs",
     "both legs weak",
     "weakness of lower limbs",
     "weakness of both lower limbs",
     "bilateral lower limb weakness",
     "lower limb weakness",
     "paraplegia",
     "paraparesis",
     "cannot move legs",
     "cannot move the legs"
    ]
   ]
  },
  "finds": [
   ["one-vertebra", 3],
   ["stiff-back", 3],
   ["murmur-new", 2],
   ["boils", 1],
   ["drip-site", 2],
   ["toxic", 1]
  ]
 }
});
