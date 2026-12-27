OPD_DATA.add("ddx", {
 "dead-bite": {
  "name": "Local tissue necrosis or secondary infection of the bite",
  "page": "snakebite-adult",
  "ask": [
   "When was the bite, and was it cut, sucked, burnt or covered with paste?",
   "Was a band tied, and for how long?",
   "Pus, a bad smell, fever?",
   "Diabetes?",
   "Last tetanus vaccine?"
  ],
  "exam": ["general", "bite-limb", "nodes"],
  "tests": [
   {"test": "cbc", "supports": "Infection", "against": ""},
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "pus-swab", "supports": "Not better on treatment", "against": ""},
   {
    "test": "clotting-20",
    "supports": "Liquid at 20 minutes: antivenom",
    "against": "Clotted: repeat every 6 hours for 24 hours"
   }
  ],
  "treatment": [
   {
    "formulary": "AMOXICILLIN + CLAVULANIC ACID",
    "formulation": "Amoxicillin 500mg + clavulanic acid 100mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "1 g (2 vials) IV slowly every 8 hours", "calc": null},
    "note": "Only when it is infected, not for a clean bite. Stocked from DH: from a PHC, refer.",
    "link": "#/drug/coamoxiclav",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: CrCl 10 to 30, every 12 hours; under 10, once a day."}
    ],
    "sources": ["snakebite-bt2024", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once a day", "calc": null},
    "note": "When the first one does not suit. From a PHC: the first dose, then refer.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "2 g (2 vials of 1 g) IV once a day", "calc": null},
    "note": "When the first one does not suit. From a PHC: the first dose, then refer.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "guide", "neml2025"]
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
   }
  ],
  "noFirstLineVerdict": "Clean, dry dressing, and refer to a surgeon. Black skin is cut away only once its edge is clear and the blood clots.",
  "sources": ["snakebite-bt2024", "who-snake2016", "stg2024"],
  "short": "Local necrosis or infection",
  "weights": {"snake-bite": 0.7},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Black skin and its edge, blisters, pus, smell"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["crush", 3],
   ["bite-black", 3],
   ["pus-bite", 2]
  ]
 }
});
