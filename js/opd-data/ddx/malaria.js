OPD_DATA.add("ddx", {
 "malaria": {
  "name": "Malaria",
  "page": "malaria-adult",
  "ask": [
   "Lives in or travelled to a malaria-risk area (southern foothill districts, India) in the last weeks or months?",
   "Fever with chills, rigors and sweats, coming in cycles?",
   "Already taken an antimalarial?",
   "Pregnant, or breastfeeding an infant under 6 months?"
  ],
  "exam": ["general", "eyes", "abdomen", "cns"],
  "tests": [
   {
    "test": "malaria-rdt",
    "supports": "Positive, with the species line (P. falciparum or P. vivax)",
    "against": "A negative RDT with ongoing suspicion: repeat it or send a smear"
   },
   {
    "test": "malaria-smear",
    "supports": "Parasites seen; gives species and density",
    "against": "Three negative films, a day apart, make malaria unlikely"
   },
   {"test": "cbc", "supports": "Thrombocytopenia, anaemia", "against": ""},
   {"test": "rbs", "supports": "Low glucose is a sign of severe malaria", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CHLOROQUINE",
    "formulation": "Chloroquine 150mg tablet",
    "classes": ["antimalarial"],
    "role": "first-line",
    "dose": {
     "text": "P. vivax, over 15 years: 4 tablets on day 0, 4 tablets on day 1, 2 tablets on day 2",
     "calc": null
    },
    "note": "P. vivax only, with primaquine. The guideline admits every confirmed case for at least 3 days.",
    "link": "#/drug/chloroquine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Chloroquine: the NEMF advises avoiding it in breastfeeding, but the national malaria guideline 2024 uses it for breastfeeding mothers."
     },
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl below 10, give 50% of the dose."}
    ],
    "sources": ["malaria2024"]
   },
   {
    "formulary": "PRIMAQUINE",
    "formulation": "Primaquine 7.5mg tablet",
    "classes": ["antimalarial"],
    "role": "first-line",
    "dose": {
     "text": "P. vivax: 0.5 mg/kg once daily for 7 days, from day 0, with chloroquine (over 15 years: 4 tablets daily)",
     "calc": {"mgPerKg": 0.5, "maxMg": 30, "per": "day", "roundTo": 7.5}
    },
    "note": "Test G6PD before the 7-day course where you can. Tell the patient to come back with dark urine, pallor or breathlessness (haemolysis).",
    "link": "#/drug/primaquine",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Primaquine is contraindicated throughout pregnancy (national malaria guideline 2024; NEMF category D)."
     },
     "breastfeeding": {
      "action": "hide",
      "text": "Primaquine is contraindicated while breastfeeding an infant under 6 months (national malaria guideline 2024). For an older infant it can be given."
     },
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl below 10, give 50% of the dose."}
    ],
    "sources": ["malaria2024", "neml2025"]
   },
   {
    "formulary": "PRIMAQUINE",
    "formulation": "Primaquine 7.5mg tablet",
    "classes": ["antimalarial"],
    "role": "first-line",
    "dose": {
     "text": "P. falciparum: a single 0.5 mg/kg dose on day 0, with artemether-lumefantrine",
     "calc": {"mgPerKg": 0.5, "maxMg": 30, "per": "dose", "roundTo": 7.5}
    },
    "note": "The single dose blocks transmission. The national guideline 2024 gives 0.5 mg/kg; WHO advises 0.25 mg/kg, without a G6PD test.",
    "link": "#/drug/primaquine",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Primaquine is contraindicated throughout pregnancy (national malaria guideline 2024; NEMF category D)."
     },
     "breastfeeding": {
      "action": "hide",
      "text": "Primaquine is contraindicated while breastfeeding an infant under 6 months (national malaria guideline 2024). For an older infant it can be given."
     },
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl below 10, give 50% of the dose."}
    ],
    "sources": ["malaria2024", "neml2025"]
   },
   {
    "formulary": "ARTHEMETHER + LUMEFANTRINE",
    "formulation": "Artemether 20mg + Lumefanthrine 120mg tablet",
    "classes": ["antimalarial", "artemisinin"],
    "role": "first-line",
    "dose": {
     "text": "P. falciparum or mixed, 34 kg and over: 4 tablets at 0, 8, 24, 36, 48 and 60 hours, with milk or a fatty meal",
     "calc": null
    },
    "note": "Also the treatment for P. falciparum in pregnancy, all trimesters (guideline 2024). Avoid with a history of arrhythmia or QT prolongation.",
    "link": "#/drug/artemether_lumefantrine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Artemether-lumefantrine: the NEMF lists breastfeeding as a contraindication, but the national malaria guideline 2024 treats breastfeeding mothers with it."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["malaria2024", "neml2025"]
   },
   {
    "formulary": "ARTESUNATE",
    "formulation": "Artesunate 30mg powder for injection vial",
    "classes": ["antimalarial", "artemisinin-severe"],
    "role": "severe",
    "dose": {
     "text": "Severe malaria: 2.4 mg/kg IV or IM at 0, 12 and 24 hours, then once daily until able to take tablets; then a full 3-day course of artemether-lumefantrine",
     "calc": {"mgPerKg": 2.4, "maxMg": null, "per": "dose", "roundTo": 1}
    },
    "note": "Give one dose as pre-referral treatment and refer to the nearest district hospital or higher.",
    "link": "#/drug/artesunate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["malaria2024"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["malaria2024", "neml2025", "murtagh-ch128"],
  "short": "Malaria",
  "weights": {
   "fever": 2,
   "headache": 1,
   "abdominal-pain": 0.5,
   "diarrhoea-vomiting": 0.9,
   "urine-symptoms": 0.2,
   "joint-pain": 0.3,
   "consciousness": 0.7,
   "fits": 0.6
  },
  "signs": [],
  "look": [
   {"sys": "general", "text": "Pallor"},
   {"sys": "abdomen", "text": "Splenomegaly"},
   {"sys": "cns", "text": "Drowsy or confused"},
   {"sys": "eyes", "text": "Jaundice"}
  ],
  "first": [
   {"test": "malaria-rdt", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["spleen", 3],
   ["pallor", 2],
   ["jaundice", 2],
   ["drowsy", 1],
   ["confused", 1]
  ],
  "often": "do the RDT or smear whatever the examination shows",
  "act": {
   "text": "A seizure with a fever, from the south, India or a forest: cerebral malaria until excluded. Malaria RDT now, RBS, treat and refer now",
   "only": {
    "complaints": ["fits"]
   },
   "all": [
    [
     "fever",
     "febrile",
     "high temperature",
     "high fever",
     "fvr",
     "hot body",
     "body hot",
     "hot to touch",
     "pyrexia",
     "chills",
     "rigors"
    ],
    [
     "sarpang",
     "gelephu",
     "samtse",
     "phuentsholing",
     "samdrup jongkhar",
     "assam",
     "manas",
     "zhemgang",
     "dagana",
     "pemagatshel",
     "india",
     "malaria",
     "forest"
    ]
   ]
  }
 }
});
