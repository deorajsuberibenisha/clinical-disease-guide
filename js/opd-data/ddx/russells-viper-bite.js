OPD_DATA.add("ddx", {
 "russells-viper-bite": {
  "name": "Russell's viper envenomation",
  "page": "snakebite-adult",
  "ask": [
   "Thick snake, chains of brown spots, a loud hiss, in a paddy field?",
   "Fainted, vomited or bled soon after the bite?",
   "How much urine since the bite, and what colour?",
   "Bad headache, drowsy or hemiparesis?",
   "Ptosis as well?"
  ],
  "exam": ["general", "bite-limb", "bleeding-points", "cns", "chest", "heart"],
  "tests": [
   {
    "test": "clotting-20",
    "supports": "Liquid at 20 minutes: antivenom",
    "against": "Clotted: repeat every 6 hours for 24 hours"
   },
   {"test": "urine-re", "supports": "Blood, protein, dark", "against": ""},
   {"test": "rft", "supports": "Creatinine and potassium, every day", "against": ""},
   {"test": "cbc", "supports": "Platelets", "against": ""},
   {"test": "inr", "supports": "Over 1.2", "against": ""},
   {"test": "ecg", "supports": "Irregular pulse", "against": ""},
   {"test": "ct-head", "supports": "Drowsy, bad headache, hemiparesis", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "0.25 mg (0.25 mL) under the skin, once, just before the antivenom", "calc": null},
    "note": "Not with heart disease or a past stroke. No antihistamine or steroid first, no skin test, no test dose. Draw up 0.5 mL more for the thigh, in case of a reaction.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Adrenaline in pregnancy: give it; the danger to the baby is the attack itself (NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["snakebite-bt2024", "who-snake2016"]
   },
   {
    "formulary": "ANTI-SNAKE VENOM SERUM",
    "formulation": "Antisnake venom serum (Viper,cobra and krait) 10g dried powder for injection vial",
    "classes": ["antivenom"],
    "role": "first-line",
    "dose": {
     "text": "10 vials, each mixed with 10 mL of water for injection, into 200 mL of saline, IV over 1 hour",
     "calc": null
    },
    "note": "Blood still not clotting at 6 hours: 5 vials over 1 hour, again every 6 hours until it clots, 30 vials at most. Still bleeding 1 hour after the first dose: 10 more. Stay beside the patient for at least 2 hours. The same dose for every snake and every age. Only 500 mL bottles: run off 300 mL first. At a PHC: only with clear signs, with adrenaline and a bag and mask ready, a trained person who stays, and the hospital doctor's word by phone.",
    "link": "#/drug/asv",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Antivenom in pregnancy: the same dose, at once; the bite is the greater danger to mother and baby."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["snakebite-bt2024", "stg2024", "neml2025"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "250 to 500 mL IV fast, look again, and repeat", "calc": null},
    "note": "For shock. Slower with heart or renal disease.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-snake2016", "snakebite-bt2024"]
   },
   {
    "formulary": "FRESH FROZEN PLASMA (FFP)",
    "formulation": "Fresh - frozen plasma",
    "classes": [],
    "role": "severe",
    "dose": {"text": "10 to 15 mL/kg IV over 30 to 60 minutes", "calc": null},
    "note": "The specialist's decision: only when bleeding goes on after enough antivenom, and within 4 hours of it.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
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
    "note": "The only pain tablet at first.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "neml2025"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "In hospital, for severe pain, with care. Not into a muscle, and never with nerve signs.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["snakebite-bt2024", "neml2025"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "Only once the blood clots. If the last one was over 5 years ago, or it is not known.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "who-snake2016"]
   },
   {
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 100mg/mL injection (5mL) ampoule",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No tranexamic acid, and no heparin", "calc": null},
    "note": "Neither works against snake venom. Antivenom does.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024"]
   }
  ],
  "noFirstLineVerdict": "Without antivenom here: treat the shock with IV fluids, and transfer now to a hospital that has it. Kidneys failing: one with dialysis.",
  "sources": ["snakebite-bt2024", "stg2024", "who-snake2016"],
  "short": "Russell's viper envenomation",
  "weights": {"snake-bite": 1.8},
  "signs": [
   "russells viper",
   "russell s viper",
   "russel viper",
   "russell viper",
   "russels viper",
   "russel s viper",
   "daboia"
  ],
  "look": [
   {"sys": "cvs", "text": "BP, pulse"},
   {"sys": "general", "text": "Bleeding; the colour and amount of urine"},
   {"sys": "cns", "text": "Eyelids; drowsy, hemiparesis"}
  ],
  "first": [
   {"test": "clotting-20", "when": null},
   {"test": "urine-re", "when": null},
   {"test": "rft", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Syncope, hypotension or irregular pulse after a bite: lie them flat, IV fluids, treat the shock, antivenom centre now",
   "words": [
    "bp 40",
    "bp 41",
    "bp 42",
    "bp 43",
    "bp 44",
    "bp 45",
    "bp 46",
    "bp 47",
    "bp 48",
    "bp 49",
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
    "bp 89",
    "low bp",
    "bp low",
    "bp is low",
    "hypotension",
    "hypotensive",
    "bp falling",
    "bp not recordable",
    "bp unrecordable",
    "unrecordable bp",
    "bp not measurable",
    "no recordable bp",
    "weak pulse",
    "pulse weak",
    "pulse not felt",
    "thready pulse",
    "pulse thready",
    "shock",
    "in shock",
    "fainted",
    "fainting",
    "faint",
    "fainting attack",
    "syncope",
    "collapsed",
    "collapse",
    "passed out",
    "blacked out",
    "blackout",
    "irregular pulse",
    "pulse irregular",
    "uneven pulse",
    "arrhythmia",
    "cold and clammy",
    "cold clammy",
    "cold sweaty",
    "abnormal ecg"
   ],
   "sameAs": "antivenom-reaction"
  },
  "finds": [
   ["clot-20", 3],
   ["gums", 3],
   ["needle", 3],
   ["urine-dark", 2],
   ["ptosis", 2],
   ["swell-spread", 2],
   ["weak-fast", 1],
   ["little-urine", 2]
  ]
 }
});
