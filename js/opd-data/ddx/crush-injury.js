OPD_DATA.add("ddx", {
 "crush-injury": {
  "name": "Crush injury",
  "page": "crush-syndrome",
  "ask": [
   "How long was it pressed? Over 1 hour: muscle dies, and the kidneys and heart are at risk.",
   "Dark urine or oliguria?",
   "Tight, numb, weak or cold beyond it?",
   "Skin torn off its bed (a wheel)? It looks whole at first."
  ],
  "exam": ["wound", "limb", "general", "heart"],
  "tests": [
   {"test": "ecg", "supports": "Tall T waves, wide QRS: high potassium", "against": ""},
   {"test": "xray-limb", "supports": "", "against": ""},
   {"test": "ck", "supports": "Muscle death", "against": ""},
   {"test": "rft", "supports": "Potassium, creatinine", "against": ""},
   {"test": "urine-re", "supports": "Blood on the strip without red cells", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "1 litre an hour, begun before the limb is freed; then enough for 200 to 300 mL of urine an hour",
     "calc": null
    },
    "note": "Pressed for over 1 hour. Less when no urine comes, or in heart failure.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CALCIUM GLUCONATE",
    "formulation": "Calcium gluconate 100mg/mL injection (10mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "10 mL (1 ampoule) IV over 2 minutes, up to 3 times", "calc": null},
    "note": "When the ECG shows high potassium. Stocked from DH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Severe pain. Watch the breathing and the BP.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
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
    "note": "The STG gives it every 8 hours.",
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
    "note": "Skin broken.",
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
   },
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No Ringer's lactate", "calc": null},
    "note": "It holds potassium. Saline.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen or diclofenac", "calc": null},
    "note": "Fluid loss with an NSAID injures the kidneys. Paracetamol and morphine.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Saline, ECG, pain relief, limb level with the heart, refer today.",
  "sources": ["guide", "stg2024"],
  "short": "Crush injury",
  "weights": {"injury": 0.7},
  "signs": ["crush syndrome", "rhabdomyolysis", "degloving", "degloved"],
  "look": [
   {"sys": "msk", "text": "Tight, numb, cold; skin loose on its bed"},
   {"sys": "general", "text": "Colour of the urine"}
  ],
  "first": [
   {"test": "ecg", "when": null},
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Limb trapped or pressed for an hour or more: saline running before it is freed, ECG for high potassium, urine colour (see Treatment), refer now",
   "words": [
    "buried under",
    "trapped",
    "trapped under",
    "pinned under",
    "pinned",
    "stuck under",
    "under rubble",
    "under the rubble",
    "under debris",
    "under a rock",
    "under rocks",
    "under the vehicle",
    "under vehicle",
    "under a tree",
    "under a log",
    "crush syndrome",
    "rhabdomyolysis"
   ],
   "all": [
    [
     "crush",
     "crushed",
     "crush injury",
     "crushing injury",
     "crushed in door",
     "caught in door",
     "door slammed",
     "slammed in door",
     "jammed in door",
     "jammed finger",
     "finger jammed",
     "caught in machine",
     "stuck in machine",
     "caught in thresher",
     "caught in power tiller",
     "caught in belt",
     "caught in chain",
     "caught in grinder",
     "run over",
     "ran over",
     "wheel over",
     "hammer",
     "hit by hammer",
     "hammer injury",
     "hit with hammer",
     "heavy object fell",
     "stone fell on",
     "log fell on",
     "tree fell on",
     "fell on foot",
     "fell on hand",
     "crushed or torn off",
     "buried",
     "buried under",
     "trapped",
     "trapped under",
     "pinned under",
     "pinned",
     "stuck under",
     "under rubble",
     "under the rubble",
     "under debris",
     "under a rock",
     "under rocks",
     "under the vehicle",
     "under vehicle",
     "under a tree",
     "under a log",
     "under mud",
     "landslide",
     "avalanche",
     "mine collapse",
     "building collapse",
     "house collapse",
     "wall collapse",
     "wall fell on",
     "landslide injury"
    ],
    [
     "dark urine",
     "urine dark",
     "cola coloured urine",
     "tea coloured urine",
     "red urine",
     "brown urine",
     "no urine",
     "less urine",
     "not passed urine",
     "passing less urine"
    ]
   ],
   "only": {
    "complaints": ["injury"]
   },
   "unless": ["years ago", "last year", "months ago", "old scar", "scar", "old burn", "old fracture", "healed"]
  },
  "finds": [
   ["wound-dirty", 2],
   ["tense-limb", 2],
   ["numb-beyond", 1],
   ["irregular", 1]
  ]
 }
});
