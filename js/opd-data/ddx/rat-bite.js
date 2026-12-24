OPD_DATA.add("ddx", {
 "rat-bite": {
  "name": "Rat, mouse or squirrel bite",
  "page": "animal-bite-wounds",
  "ask": [
   "Sure that it was a rat? Not seen, at night, in the south: treat as a snake bite until 24 hours have passed.",
   "Fever, rash or sore joints 3 days to 3 weeks later? Rat-bite fever.",
   "Fever and rats round the house: leptospirosis and scrub typhus as well.",
   "Last tetanus vaccine?"
  ],
  "exam": ["general", "bite-wound", "nodes"],
  "tests": [
   {"test": "cbc", "supports": "Fever", "against": ""},
   {"test": "blood-culture", "supports": "Fever, before the antibiotic", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "If the last one was over 5 years ago, or it is not known.",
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
    "note": "Under 3 tetanus doses ever, or not known; with HIV or very weak immunity, always. 500 IU (the whole vial) when the wound is over 24 hours old or full of dirt. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "100 mg twice a day for 7 days or more", "calc": null},
    "note": "Only for rat-bite fever with a penicillin allergy, or while scrub typhus or leptospirosis is possible. Not for a clean bite. CDC names it without a dose: this is the NEMF dose for severe infections. Ask the specialist how long.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["cdc-ratbite", "neml2025"]
   },
   {
    "formulary": "BENZYLPENICILLIN (Penicillin G)",
    "formulation": "Benzylpenicillin 3g (5 million IU) powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "1.2 g (2 million IU) IV every 4 hours, for 7 days or more", "calc": null},
    "note": "Rat-bite fever: first dose, then refer. Dose from the NEMF, days from CDC. The heart valves can be infected.",
    "link": "#/drug/benzylpenicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, a full first dose, then half that dose every 4 to 5 hours."
     }
    ],
    "sources": ["cdc-ratbite", "neml2025"]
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
    "note": "For the pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "No rabies vaccine. Wash, check tetanus, and say when to come back.",
  "sources": ["rabies-bt2024", "cdc-ratbite", "guide", "neml2025"],
  "short": "Rat bite: no rabies vaccine",
  "weights": {"animal-bite": 0.1},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Tooth marks; a rash on hands and feet"},
   {"sys": "msk", "text": "Sore joints"}
  ],
  "first": [
   {
    "test": "cbc",
    "when": "fever",
    "needs": ["fever", "febrile", "chills", "rigors", "shivering", "high temperature"]
   }
  ],
  "avoid": null,
  "finds": [
   ["palms", 2],
   ["swollen-many", 2],
   ["blood-bite", 1]
  ]
 }
});
