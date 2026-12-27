OPD_DATA.add("ddx", {
 "bite-wound": {
  "name": "Bite wound at high risk of infection",
  "page": "animal-bite-wounds",
  "ask": [
   "On the hand, foot, face, genitals, or over a joint?",
   "Deep, a puncture, crushed or dirty?",
   "Cat or human teeth?",
   "Diabetes, immunosuppression, liver disease, no spleen, heavy alcohol?",
   "Last tetanus vaccine, and how many ever?"
  ],
  "exam": ["general", "bite-wound", "nodes"],
  "tests": [
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "xray-joint", "supports": "A tooth in the wound, a fracture, air in a joint", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {"text": "200 mg (2 capsules) on day 1, then 100 mg once a day, 3 days in all", "calc": null},
    "note": "With metronidazole. Oral co-amoxiclav is the usual choice elsewhere, but the NEML has it only for the vein.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["nice-ng184", "neml2025"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg (1 tablet) 3 times a day for 3 days", "calc": null},
    "note": "Always together with doxycycline. No alcohol during it and for 3 days after.",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Pregnant: doxycycline is out, and metronidazole alone is not enough. Ask the district hospital for IV co-amoxiclav."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["nice-ng184", "neml2025"]
   },
   {
    "formulary": "AMOXICILLIN + CLAVULANIC ACID",
    "formulation": "Amoxicillin 500mg + clavulanic acid 100mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "1.2 g (2 vials) IV slowly every 8 hours", "calc": null},
    "note": "When the tablets do not suit, as in pregnancy. Stocked from the district hospital up.",
    "link": "#/drug/coamoxiclav",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: CrCl 10 to 30, every 12 hours; under 10, once a day."}
    ],
    "sources": ["nice-ng184", "neml2025"]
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
  "noFirstLineVerdict": "Washing prevents more infection than any medicine. Look at the wound again in 1 to 2 days.",
  "unsuitedVerdict": "The tablets do not suit: wash well, look again tomorrow, and ask the district hospital about the vein.",
  "sources": ["nice-ng184", "guide", "neml2025", "murtagh-ch122"],
  "short": "Bite wound, high infection risk",
  "weights": {"animal-bite": 2.4},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Depth, dirt, crushed edges; a tooth left inside"},
   {"sys": "cvs", "text": "Pulses past the wound"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["blood-bite", 1],
   ["deep", 2],
   ["crush", 2],
   ["tooth", 2]
  ]
 }
});
