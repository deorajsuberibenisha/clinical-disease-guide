OPD_DATA.add("ddx", {
 "vertigo-motion": {
  "name": "Vertigo (inner ear) or motion sickness",
  "page": "vertigo-adult",
  "ask": [
   "Is the room spinning? Does turning in bed or looking up set it off?",
   "On winding roads, in a car or a bus?",
   "Hearing loss, ringing, or a full ear?",
   "Double vision, slurred speech, weakness, a bad headache, or cannot stand? Think of a stroke."
  ],
  "exam": ["general", "cns", "mouth-ears", "eyes"],
  "tests": [
   {"test": "rbs", "supports": "Low or high glucose", "against": ""},
   {"test": "ecg", "supports": "Irregular or slow pulse, if faint rather than spinning", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PROMETHAZINE",
    "formulation": "Promethazine hydrochloride 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "20 mg (2 tablets) up to 3 times a day, for a few days only", "calc": null},
    "note": "For travel: 1 hour before leaving. Causes drowsiness: no driving, no alcohol. Care with asthma, epilepsy, glaucoma, prostate trouble or a blocked stomach outlet (NEMF). Turning in bed sets it off (BPPV): the Epley manoeuvre works better than any tablet.",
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
    "formulary": "BETAHISTINE DIHYDROCHLORIDE",
    "formulation": "Betahistine dihydrochloride 16mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Ménière disease (vertigo, ringing, hearing loss): 16 mg 3 times a day with food", "calc": null},
    "note": "Care with asthma or a past ulcer (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Betahistine: the NEMF advises caution in pregnancy."},
     "breastfeeding": {"action": "warn", "text": "Betahistine: the NEMF advises caution in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "CINNARIZINE",
    "formulation": "Cinnarizine 15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "30 mg (2 tablets) 3 times a day. For travel: 30 mg 2 hours before, then 15 mg 8-hourly",
     "calc": null
    },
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
  "sources": ["guide", "neml2025", "murtagh-ch49"],
  "short": "Vertigo or motion sickness",
  "weights": {"diarrhoea-vomiting": 0.4, "fever": -1, "headache": 0.3},
  "signs": ["spinning", "room spinning", "vertigo", "motion sickness", "car sickness", "travel sickness", "car sick"],
  "look": [
   {"sys": "eyes", "text": "Jerking eye movements"},
   {"sys": "cns", "text": "Walking, finger to nose, speech"},
   {"sys": "ent", "text": "Ear drums, hearing"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["no-stand-b", 2],
   ["nyst-one", 2],
   ["nyst-central", 2],
   ["hear-less", 1],
   ["unsteady", 1]
  ]
 }
});
