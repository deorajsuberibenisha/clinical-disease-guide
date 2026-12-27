OPD_DATA.add("ddx", {
 "human-bite": {
  "name": "Human bite (clenched-fist injury included)",
  "page": "animal-bite-wounds",
  "ask": [
   "Did it draw blood, and from whom?",
   "HIV or hepatitis B in either one? On HIV medicines?",
   "Knuckle hit a tooth? It goes into the joint more often than it looks.",
   "Hepatitis B vaccine, 3 doses?",
   "Who bit, and is home safe? Ask alone. An assault: medico-legal form."
  ],
  "exam": ["general", "bite-wound", "nodes", "joint"],
  "tests": [
   {"test": "hiv-rapid", "supports": "Blood was drawn: now, and again later", "against": ""},
   {"test": "hbsag", "supports": "Not vaccinated", "against": ""},
   {"test": "xray-joint", "supports": "Knuckle: a tooth, a fracture", "against": ""}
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
    "formulary": "HEPATITIS B VACCINE",
    "formulation": "Hepatitis B vaccine injection with vaccine vial monitor (10mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 mL (20 micrograms) IM into the upper arm now, after 1 month and after 6 months", "calc": null},
    "note": "When never vaccinated and the skin broke.",
    "link": "#/drug/hepb_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "DOLUTEGRAVIR (DTG) + LAMIVUDINE (3TC) + TENOFOVIR (TDF)",
    "formulation": "Dolutegravir 50mg + Lamivudine 300mg + Tenofovir 300mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day for 28 days, the first one now", "calc": null},
    "note": "Only when blood passed, the biter has HIV or may have it, and it is under 72 hours. A bite with saliva alone does not pass HIV. Stocked at regional hospitals: phone at once.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 50, "action": "warn", "text": "Tenofovir can harm weak kidneys: ask the HIV team."}
    ],
    "sources": ["guide", "neml2025"]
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
  "noFirstLineVerdict": "Wash, leave it open, and look again in 1 to 2 days.",
  "unsuitedVerdict": "The tablets do not suit: wash well, look again tomorrow, and ask the district hospital about the vein.",
  "sources": ["nice-ng184", "guide", "neml2025", "murtagh-ch122"],
  "short": "Human or clenched-fist bite",
  "weights": {"animal-bite": 0.1, "injury": 0.2},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Blood drawn or not"},
   {"sys": "msk", "text": "Knuckle cut from a tooth"}
  ],
  "first": [
   {"test": "hiv-rapid", "when": null},
   {"test": "hbsag", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "HIV on either side, and blood passed: the medicine works only if started within 72 hours. Ring the regional hospital now",
   "words": [
    "hiv positive",
    "hiv reactive",
    "hiv pos",
    "known hiv",
    "has hiv",
    "with hiv",
    "living with hiv",
    "is hiv",
    "plhiv",
    "aids",
    "on art"
   ],
   "unless": ["hiv negative", "hiv non reactive", "hiv nonreactive", "hiv neg", "known hiv negative"]
  },
  "finds": [
   ["knuckle", 3],
   ["blood-bite", 1],
   ["pus-bite", 2]
  ]
 }
});
