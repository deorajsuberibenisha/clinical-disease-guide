OPD_DATA.add("ddx", {
 "tetanus": {
  "name": "Tetanus",
  "page": "tetanus-adult",
  "ask": [
   "Can they open the mouth? Three fingers between the teeth.",
   "Spasms of the back or abdomen with noise, light or touch, and a clear mind?",
   "Any wound in the last 3 weeks?",
   "Tetanus vaccine: how many, and when?"
  ],
  "exam": ["general", "cns", "mouth-ears", "bite-wound", "chest"],
  "tests": [],
  "treatment": [
   {
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "500 IU IM once, half in each of two places", "calc": null},
    "note": "Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "0.1 to 0.3 mg/kg IV slowly, repeated every 1 to 4 hours", "calc": null},
    "note": "For the spasms. It can stop the breathing: bag and mask beside the bed.",
    "link": "#/drug/diazepam",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "500 mg (one 100 mL bottle) IV over 20 minutes, 8-hourly", "calc": null},
    "note": "For 7 days.",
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
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "In another limb than the TIG. The illness gives no protection: finish the course.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Dark, quiet room, touch as little as you can, airway ready, and refer now to a hospital with an ICU.",
  "sources": ["stg2024", "guide", "neml2025"],
  "short": "Tetanus",
  "weights": {"animal-bite": 0.5, "injury": 0.1},
  "signs": [
   "stiff jaw",
   "jaw stiff",
   "jaw stiffness",
   "jaw is stiff",
   "stiffness of jaw",
   "stiffness of the jaw",
   "lockjaw",
   "lock jaw",
   "locked jaw",
   "jaw locked",
   "trismus",
   "cannot open mouth",
   "cannot open the mouth",
   "can t open mouth",
   "unable to open mouth",
   "unable to open the mouth",
   "not able to open mouth",
   "difficulty opening mouth",
   "difficulty in opening mouth",
   "difficulty opening the mouth",
   "arching of the back",
   "arching of back",
   "arched back",
   "back arching",
   "opisthotonus",
   "opisthotonos",
   "risus sardonicus",
   "spasms of the back",
   "spasm of the back",
   "body spasms",
   "spasms of the body",
   "whole body spasms",
   "generalised spasms",
   "generalized spasms"
  ],
  "look": [
   {"sys": "ent", "text": "Mouth opens less than three fingers"},
   {"sys": "cns", "text": "Stiff neck, back and abdomen; clear mind"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Trismus or spasms after a wound: treat as tetanus. Dark quiet room, airway ready, refer now to a hospital with an ICU",
   "words": [
    "stiff jaw",
    "jaw stiff",
    "jaw stiffness",
    "jaw is stiff",
    "stiffness of jaw",
    "stiffness of the jaw",
    "lockjaw",
    "lock jaw",
    "locked jaw",
    "jaw locked",
    "trismus",
    "cannot open mouth",
    "cannot open the mouth",
    "can t open mouth",
    "unable to open mouth",
    "unable to open the mouth",
    "not able to open mouth",
    "difficulty opening mouth",
    "difficulty in opening mouth",
    "difficulty opening the mouth",
    "arching of the back",
    "arching of back",
    "arched back",
    "back arching",
    "opisthotonus",
    "opisthotonos",
    "risus sardonicus",
    "spasms of the back",
    "spasm of the back",
    "body spasms",
    "spasms of the body",
    "whole body spasms",
    "generalised spasms",
    "generalized spasms"
   ]
  },
  "finds": [
   ["trismus", 3],
   ["rigid-tone", 3],
   ["rigid", 2],
   ["stiff-neck", 1]
  ]
 }
});
