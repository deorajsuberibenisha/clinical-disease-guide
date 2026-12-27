OPD_DATA.add("ddx", {
 "jaw-fracture": {
  "name": "Mandibular or maxillary fracture",
  "page": "dental-trauma",
  "ask": [
   "Do the teeth meet as before?",
   "Lower lip or chin numb?",
   "Knocked out, vomiting, neck pain?",
   "Who did it?"
  ],
  "exam": ["general", "face", "teeth", "cranial", "neck"],
  "tests": [
   {"test": "xray-jaw", "supports": "Two views", "against": ""},
   {"test": "ct-head", "supports": "Head injury signs, or midface", "against": ""}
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
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 8 hours for 5 days", "calc": null},
    "note": "Open into the mouth: gum torn or bleeding round a tooth.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["guide"]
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
  "noFirstLineVerdict": "Airway first: sit forward, clear blood and teeth. Bandage under the jaw, not when vomiting. Suture soft tissue, nil by mouth, refer today to the maxillofacial surgeon.",
  "sources": ["stg2024", "guide"],
  "short": "Mandibular or maxillary fracture",
  "weights": {"mouth": 0.4, "injury": 0.1},
  "signs": [
   "mandible fracture",
   "mandibular fracture",
   "maxillary fracture",
   "teeth do not meet",
   "malocclusion after injury",
   "step in the jaw"
  ],
  "look": [
   {"sys": "ent", "text": "Do the teeth meet? Step in the bone, blood under the tongue"},
   {"sys": "cns", "text": "Feeling of the lower lip and chin"}
  ],
  "first": [
   {"test": "xray-jaw", "when": "blow or fall"}
  ],
  "avoid": null,
  "act": {
   "text": "Injury with teeth that no longer meet, a numb lip or a jaw that will not open or close: jaw fracture. Airway, sit forward, look for a head and neck injury, bandage under the jaw, refer today",
   "words": [
    "mandible fracture",
    "mandibular fracture",
    "maxillary fracture",
    "teeth do not meet",
    "malocclusion after injury",
    "step in the jaw"
   ],
   "all": [
    [
     "fall",
     "fell",
     "fell down",
     "fall down",
     "a fall",
     "slipped",
     "slipped and fell",
     "tripped",
     "hit",
     "hit by",
     "hit on",
     "punched",
     "punch",
     "kicked",
     "injury",
     "injured",
     "trauma",
     "blow",
     "ball",
     "football",
     "hit by ball",
     "fight",
     "accident",
     "fell from bicycle",
     "fell from cycle",
     "fell at school",
     "stairs",
     "stone",
     "elbow",
     "rta",
     "assault",
     "assaulted",
     "beaten",
     "jaw injury",
     "injury to jaw",
     "injury to the jaw",
     "injury jaw",
     "trauma to jaw",
     "jaw trauma",
     "jaw fracture",
     "fracture jaw",
     "fractured jaw",
     "broken jaw",
     "jaw broken",
     "fracture of jaw",
     "fracture mandible",
     "mandible fracture",
     "fracture of mandible",
     "mandibular fracture",
     "punched on jaw",
     "punched on the jaw",
     "punched in the jaw",
     "punched jaw",
     "hit on jaw",
     "hit on the jaw",
     "kicked on jaw",
     "kicked on the jaw",
     "teeth do not meet",
     "teeth not meeting",
     "bite is off",
     "bite changed",
     "malocclusion"
    ],
    [
     "teeth not meeting",
     "bite is off",
     "bite changed",
     "malocclusion",
     "numb lip",
     "numb chin",
     "numbness of lip",
     "cannot open mouth",
     "unable to open mouth",
     "cannot close mouth",
     "cannot chew",
     "unable to chew"
    ]
   ],
   "only": {
    "complaints": ["mouth", "injury"]
   },
   "unless": ["years ago", "last year", "months ago", "since childhood"]
  },
  "finds": [
   ["bite-off", 3],
   ["tooth-moved", 2],
   ["opens-less", 1]
  ]
 }
});
