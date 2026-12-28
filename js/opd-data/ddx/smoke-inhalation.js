OPD_DATA.add("ddx", {
 "smoke-inhalation": {
  "name": "Smoke inhalation injury",
  "page": "smoke-inhalation",
  "ask": [
   "Fire in a closed room or tent?",
   "Hoarse, stridor, soot in the mouth or sputum, singed nose hairs?",
   "Headache, vomiting, drowsy? Carbon monoxide; the SpO₂ then reads normal.",
   "Who else was inside?"
  ],
  "exam": ["general", "face", "chest", "burn"],
  "tests": [
   {"test": "cxr", "supports": "", "against": "Normal at first"},
   {"test": "ecg", "supports": "Carbon monoxide hurts the heart", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "100% by mask with a bag, for at least 6 hours", "calc": null},
    "note": "Whatever the SpO₂ shows.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid", "calc": null},
    "note": "No help, and more infection.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["msf-burns"]
   }
  ],
  "noFirstLineVerdict": "Sit up, 100% oxygen, and someone who can intubate now: the airway swells over hours.",
  "sources": ["guide", "stg2024", "msf-burns"],
  "short": "Smoke inhalation injury",
  "weights": {"injury": 0.2, "poison": 0.2},
  "signs": ["smoke inhalation", "inhalation injury", "soot in nose", "soot in mouth", "singed nose hairs"],
  "look": [
   {"sys": "ent", "text": "Voice, stridor, soot, singed nose hairs"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Fire in a closed room, a hoarse voice, soot or stridor: the airway will swell. 100% oxygen, sit up, someone who can intubate, refer now; the SpO₂ can look normal",
   "words": [
    "smoke inhalation",
    "inhalation injury",
    "soot in nose",
    "soot in mouth",
    "singed nose hairs",
    "smoke inhalation",
    "inhaled smoke",
    "smoke injury",
    "inhalation injury",
    "burnt in closed room",
    "fire in closed room",
    "trapped in fire",
    "trapped in a fire",
    "trapped in smoke",
    "soot",
    "soot in nose",
    "soot in mouth"
   ],
   "all": [
    [
     "burn",
     "burns",
     "a burn",
     "burnt",
     "burned",
     "burn injury",
     "burn wound",
     "burn wounds",
     "burnt by",
     "burned by",
     "burnt with",
     "scald",
     "scalds",
     "scalded",
     "hot water",
     "hot water burn",
     "boiling water",
     "hot tea",
     "butter tea",
     "suja",
     "hot soup",
     "hot oil",
     "hot milk",
     "hot porridge",
     "hot rice",
     "steam",
     "bukhari",
     "stove",
     "hot metal",
     "hot iron",
     "exhaust pipe",
     "silencer",
     "silencer burn",
     "flame",
     "flame burn",
     "flames",
     "fire",
     "house fire",
     "clothes caught fire",
     "caught fire",
     "gas explosion",
     "lpg",
     "kerosene",
     "petrol",
     "contact burn",
     "thermal burn",
     "thermal burns",
     "superficial burn",
     "blister after burn",
     "burn or scald",
     "hot bitumen",
     "bitumen",
     "tar",
     "spilled on",
     "spilt on",
     "spilled over",
     "smoke"
    ],
    [
     "hoarse",
     "hoarseness",
     "hoarse voice",
     "stridor",
     "soot",
     "breathless",
     "breathlessness",
     "difficulty breathing",
     "black sputum"
    ]
   ],
   "only": {
    "complaints": ["injury"]
   },
   "unless": ["years ago", "last year", "months ago", "old scar", "scar", "old burn", "old fracture", "healed"]
  },
  "finds": [
   ["burn-soot", 3]
  ]
 }
});
