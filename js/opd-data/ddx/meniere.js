OPD_DATA.add("ddx", {
 "meniere": {
  "name": "Ménière disease",
  "page": "meniere-disease",
  "ask": [
   "Attacks of spinning for 20 minutes to 12 hours, coming back?",
   "In the same ear: ringing, fullness, and hearing that falls with the attack?",
   "Between attacks: hearing slowly worse?",
   "Seconds only is BPPV; days is neuritis.",
   "Told Ménière without audiometry? It is called so too often."
  ],
  "exam": ["general", "ears", "balance", "cns"],
  "tests": [
   {"test": "audiogram", "supports": "Low tones lost on one side", "against": "Normal between early attacks"},
   {
    "test": "mri-brain",
    "supports": "Hearing lost on one side: a tumour on the nerve looks the same",
    "against": ""
   },
   {"test": "syphilis", "supports": "It can do the same to the ear", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "BETAHISTINE DIHYDROCHLORIDE",
    "formulation": "Betahistine dihydrochloride 16mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "16 mg 3 times a day with food; stop if no better after 3 months", "calc": null},
    "note": "The evidence is weak (this guide). Care with asthma or a past ulcer (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Betahistine: the NEMF advises caution in pregnancy."},
     "breastfeeding": {"action": "warn", "text": "Betahistine: the NEMF advises caution in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "HYDROCHLOROTHIAZIDE",
    "formulation": "Hydrochlorothiazide 25mg tablet",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {"text": "25 mg once each morning, to prevent attacks", "calc": null},
    "note": "With less salt. Check the potassium and sodium after 2 to 4 weeks.",
    "link": "#/drug/hydrochlorothiazide",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Hydrochlorothiazide: not a first choice in pregnancy (this guide's card)."},
     "breastfeeding": {"action": "warn", "text": "Hydrochlorothiazide: passes into milk; the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Hydrochlorothiazide does not work well when CrCl is under 30 (this guide's card)."
     },
     {"belowCrcl": 10, "action": "hide", "text": "NEMF: avoid hydrochlorothiazide when CrCl is under 10."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PROMETHAZINE",
    "formulation": "Promethazine hydrochloride 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "In an attack: 20 mg (2 tablets) up to 3 times a day", "calc": null},
    "note": "For the days of the attack only. Causes drowsiness: no driving, no alcohol; falls in older people. Care with asthma, epilepsy, glaucoma or prostate trouble (NEMF).",
    "link": "#/drug/promethazine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Promethazine: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CINNARIZINE",
    "formulation": "Cinnarizine 15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "In an attack: 30 mg (2 tablets) 3 times a day", "calc": null},
    "note": "Stocked at RRH and NRH. Not in Parkinson disease; causes drowsiness (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Cinnarizine: the NEMF advises against it in pregnancy."},
     "breastfeeding": {"action": "warn", "text": "Cinnarizine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "stg2024", "murtagh-ch35"],
  "short": "Ménière disease",
  "weights": {"dizziness": 0.9, "ear": 0.6},
  "signs": ["meniere", "menieres"],
  "look": [
   {"sys": "ent", "text": "Hears less on one side; tuning fork"}
  ],
  "first": [
   {"test": "audiogram", "when": null}
  ],
  "avoid": null,
  "against": ["seconds", "few seconds", "hearing normal"],
  "finds": [
   ["hear-less", 3],
   ["nyst-one", 1]
  ]
 }
});
