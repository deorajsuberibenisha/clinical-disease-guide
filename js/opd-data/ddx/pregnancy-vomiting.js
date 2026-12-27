OPD_DATA.add("ddx", {
 "pregnancy-vomiting": {
  "name": "Nausea and vomiting of pregnancy (hyperemesis gravidarum if severe)",
  "page": "hyperemesis-preg",
  "ask": [
   "Last period? Do a pregnancy test in every woman who could be pregnant.",
   "Can she keep any fluid down? How much urine, how much weight lost?",
   "Pain, bleeding, fever or burning urine? Then look for another cause: ectopic, pyelonephritis, appendicitis.",
   "Twins, or hyperemesis before? A very large uterus for the dates: a molar pregnancy."
  ],
  "exam": ["general", "hydration", "abdomen"],
  "tests": [
   {"test": "pregnancy-test", "supports": "Positive", "against": "Negative: look for another cause"},
   {"test": "urine-ketones", "supports": "Two plus or more, with weight loss: treat as severe", "against": ""},
   {"test": "urine-re", "supports": "Infection", "against": ""},
   {"test": "rft", "supports": "Low potassium, kidney injury", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Where the pregnancy is, twins, molar pregnancy", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PROMETHAZINE",
    "formulation": "Promethazine hydrochloride 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "20 mg (2 tablets) 8-hourly", "calc": null},
    "note": "This guide's chapter follows RCOG 2024 (25 mg); the tablet here is 10 mg. STG 2024 has no section on it. Causes drowsiness: no driving, no alcohol. Care with asthma, epilepsy, glaucoma, prostate trouble or gastric outlet obstruction (NEMF).",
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
    "formulary": "PYRIDOXINE (Vitamin B ) 6",
    "formulation": "Pyridoxine (Vitamin B6) 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Mild: 25 mg 3 times a day", "calc": null},
    "note": "Small, frequent, dry meals; ginger; stop iron for now.",
    "link": "#/drug/pyridoxine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["murtagh-ch49", "neml2025"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg 8-hourly, for up to 5 days", "calc": null},
    "note": "Up to 5 days. Not with bleeding, obstruction or perforation; under 20 years, spasms of the face and neck are more common (NEMF).",
    "link": "#/drug/metoclopramide",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Metoclopramide: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe renal impairment avoid metoclopramide or use small doses (more abnormal movements)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ONDANSETRON",
    "formulation": "Ondansetron 2mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "4 mg (2 tablets) 8-hourly", "calc": null},
    "note": "When the others fail. In the first 12 weeks, explain the very small added risk of a cleft lip or palate (this guide's chapter). Stocked at RRH and NRH. Not with a long QT; correct a low potassium first (NEMF).",
    "link": "#/drug/ondansetron",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "FAMOTIDINE",
    "formulation": "Famotidine 20mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg twice daily, for heartburn with it", "calc": null},
    "note": "",
    "link": "#/drug/famotidine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "Famotidine: CrCl under 50, give half the dose (this guide's famotidine card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Cannot keep fluids down: IV, by how dry she is", "calc": null},
    "note": "Not dextrose alone: it can bring on Wernicke encephalopathy. With potassium chloride once urine is passed and the potassium is known not to be high.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 100mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "100 mg (1 ampoule) IV slowly, before any glucose", "calc": null},
    "note": "Vomiting for more than a week or two, or before any dextrose. Tablets of 75 mg daily once she can swallow.",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PROMETHAZINE",
    "formulation": "Promethazine hydrochloride 25mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "25 mg (1 mL) deep IM, 8-hourly", "calc": null},
    "note": "Causes drowsiness: no driving, no alcohol. Care with asthma, epilepsy, glaucoma, prostate trouble or gastric outlet obstruction (NEMF).",
    "link": "#/drug/promethazine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Promethazine: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Small, frequent, dry meals and ginger. If she cannot keep fluids down, start saline and refer.",
  "sources": ["guide", "neml2025", "murtagh-ch49"],
  "short": "Vomiting of pregnancy (hyperemesis)",
  "weights": {"diarrhoea-vomiting": 0.8, "abdominal-pain": 0.2, "fever": -1},
  "signs": [
   "missed period",
   "missed periods",
   "missed her period",
   "missed my period",
   "period is late",
   "period late",
   "late period",
   "overdue period",
   "amenorrhoea",
   "amenorrhea",
   "positive pregnancy test",
   "pregnancy test positive",
   "upt positive",
   "positive upt",
   "weeks pregnant",
   "months pregnant",
   "hyperemesis"
  ],
  "look": [
   {"sys": "general", "text": "Dry mouth, weight, tachycardia"},
   {"sys": "abdomen", "text": "Uterus size for the dates"}
  ],
  "first": [
   {"test": "urine-re", "when": "ketones, infection"},
   {"test": "rft", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Pregnant and cannot keep fluids down: urine ketones, IV fluids and thiamine (see Treatment), ultrasound, admit or refer",
   "words": [
    "cannot keep food down",
    "cannot keep fluid down",
    "cannot keep fluids down",
    "cannot keep water down",
    "cannot keep anything down",
    "cannot keep food or water down",
    "cannot keep anything down",
    "can t keep food down",
    "can t keep fluid down",
    "can t keep fluids down",
    "can t keep water down",
    "can t keep anything down",
    "can t keep food or water down",
    "can t keep anything down",
    "cant keep food down",
    "cant keep fluid down",
    "cant keep fluids down",
    "cant keep water down",
    "cant keep anything down",
    "cant keep food or water down",
    "cant keep anything down",
    "could not keep food down",
    "could not keep fluid down",
    "could not keep fluids down",
    "could not keep water down",
    "could not keep anything down",
    "could not keep food or water down",
    "could not keep anything down",
    "not able to keep food down",
    "not able to keep fluid down",
    "not able to keep fluids down",
    "not able to keep water down",
    "not able to keep anything down",
    "not able to keep food or water down",
    "not able to keep anything down",
    "unable to keep food down",
    "unable to keep fluid down",
    "unable to keep fluids down",
    "unable to keep water down",
    "unable to keep anything down",
    "unable to keep food or water down",
    "unable to keep anything down",
    "not keeping food down",
    "not keeping fluid down",
    "not keeping fluids down",
    "not keeping water down",
    "not keeping anything down",
    "not keeping food or water down",
    "not keeping anything down",
    "hyperemesis",
    "vomits everything",
    "vomiting everything",
    "not tolerating orally",
    "not tolerating oral feeds",
    "no urine",
    "little urine",
    "ketones positive",
    "positive ketones",
    "ketonuria",
    "ketones 2",
    "ketones 3"
   ],
   "only": {
    "words": [
     "pregnant",
     "pregnancy",
     "missed period",
     "missed periods",
     "amenorrhoea",
     "upt positive",
     "positive upt",
     "pregnancy test positive",
     "positive pregnancy test",
     "hyperemesis",
     "gestation"
    ],
    "pregnant": true
   }
  },
  "who": "fertile",
  "test": ["pregnancy test", "urine pregnancy test", "upt", "hcg", "beta hcg", "urine hcg"],
  "finds": [
   ["mouth-dry", 2],
   ["fast", 1],
   ["womb-dates", 1]
  ]
 }
});
