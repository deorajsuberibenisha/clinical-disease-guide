OPD_DATA.add("ddx", {
 "reactive-arthritis": {
  "name": "Reactive arthritis (after enteritis or an STI)",
  "page": "reactive-arthritis",
  "ask": [
   "Loose stools, or burning urine, discharge or a new partner, 1 to 4 weeks ago?",
   "Knee, ankle or foot, more on one side? A whole toe or finger swollen? A sore heel?",
   "Red, sore eyes? Ulcers in the mouth or on the penis? Scaly soles?",
   "Fever and one hot joint? Infected until the fluid is clear.",
   "Pustules on the skin, sore tendons, sex without a condom? Gonococcus."
  ],
  "exam": ["general", "joint", "eyes", "mouth-ears", "penis", "skin", "back"],
  "tests": [
   {"test": "joint-fluid", "supports": "Many cells, no organisms", "against": "Organisms: septic arthritis"},
   {"test": "urine-re", "supports": "Pus cells without bacteria: urethritis", "against": ""},
   {"test": "urethral-swab", "supports": "Gonococcus", "against": ""},
   {"test": "hiv-rapid", "supports": "With every STI", "against": ""},
   {"test": "syphilis", "supports": "With every STI", "against": ""},
   {"test": "stool-culture", "supports": "Loose stools still going on", "against": ""},
   {"test": "crp", "supports": "High", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 2 to 4 weeks", "calc": null},
    "note": "Rest the joint, then move it. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C). Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "INDOMETHACIN",
    "formulation": "Indomethacin 25mg capsule",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "25 to 50 mg (1 to 2 capsules) 3 times a day with food", "calc": null},
    "note": "When ibuprofen is not enough. One NSAID at a time. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Indomethacin: NEMF pregnancy category C, and NSAIDs are avoided in pregnancy, above all from 20 weeks."
     },
     "breastfeeding": {"action": "warn", "text": "Indomethacin: passes into milk; the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: the lowest dose of indomethacin for the shortest time in renal impairment."
     },
     {"belowCrcl": 30, "action": "hide", "text": "NEMF: avoid indomethacin in severe renal impairment."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once daily, while on the NSAID", "calc": null},
    "note": "Over 65, or on aspirin or a steroid.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "1 g (4 vials of 250 mg) deep IM once", "calc": null},
    "note": "With discharge or burning urine. For gonorrhoea, and doxycycline with it for chlamydia: treat both the same day. WHO 2024 and this guide give 1 g; STG 2024 gives 250 mg. Mix with lignocaine 1%, never IV with it. No sex until 7 days after both are treated.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "100 mg twice daily for 7 days", "calc": null},
    "note": "With discharge or burning urine. With the ceftriaxone. Treat the partners as well. No sex until 7 days after both are treated. No better after 7 days: refer (trichomonas, M. genitalium).",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Treat the genital infection and the partner too. A red, painful eye: eye team the same day. Most settle in 3 to 6 months; refer if it goes on.",
  "sources": ["guide", "neml2025", "murtagh-ch25"],
  "short": "Reactive arthritis",
  "weights": {"joint-pain": 1.1, "fever": 0.8, "diarrhoea-vomiting": 1.2, "urine-symptoms": 1.2},
  "signs": ["keratoderma", "circinate", "sausage toe", "sausage finger", "dactylitis"],
  "look": [
   {"sys": "eyes", "text": "Red eyes"},
   {"sys": "msk", "text": "Sausage toe or finger, sore Achilles tendon"},
   {"sys": "abdomen", "text": "Discharge or sores on the penis"}
  ],
  "first": [
   {"test": "urine-re", "when": null},
   {"test": "hiv-rapid", "when": null},
   {"test": "syphilis", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["dactylitis", 3],
   ["red-both", 2],
   ["urethral-pus", 2],
   ["uveitis", 1],
   ["swollen-one", 1]
  ]
 }
});
