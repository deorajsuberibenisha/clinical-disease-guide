OPD_DATA.add("ddx", {
 "leptospirosis": {
  "name": "Leptospirosis",
  "page": "leptospirosis",
  "ask": [
   "Paddy field, flood water, mud, drains, or animal (rat, cattle, pig) urine in the last 3 weeks?",
   "Severe calf pain?",
   "Red eyes without discharge?",
   "Yellow eyes, dark urine, or passing less urine?",
   "Coughing blood or breathless? (Lung involvement often comes around days 4 to 6.)"
  ],
  "exam": ["eyes", "calves", "abdomen", "nodes", "chest", "general"],
  "tests": [
   {
    "test": "lepto-serology",
    "supports": "Positive (antibodies rise from about the end of the first week)",
    "against": "A negative early test does not exclude it"
   },
   {"test": "rft", "supports": "Raised creatinine, abnormal potassium", "against": ""},
   {
    "test": "lft",
    "supports": "High bilirubin with only modestly raised ALT and AST",
    "against": "Very high ALT and AST favour viral hepatitis"
   },
   {"test": "urine-re", "supports": "Protein, red cells or casts", "against": ""},
   {"test": "cbc", "supports": "High neutrophils, low platelets", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {"text": "100 mg twice daily for 7 days", "calc": null},
    "note": "Encourage oral fluids.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": 12
    },
    "renal": [],
    "sources": ["stg2024", "zoonoses2025"]
   },
   {
    "formulary": "AZITHROMYCIN",
    "formulation": "Azithromycin 500 mg injection IV",
    "classes": ["macrolide"],
    "role": "alternative",
    "dose": {"text": "500 mg IV once daily for 3 days", "calc": null},
    "note": "For pregnancy, or when doxycycline cannot be used. Oral azithromycin is not on the NEML 2025.",
    "link": "#/drug/azithromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "zoonoses2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {
     "text": "1 to 2 g IV once daily for 7 days (jaundice, low urine output, bleeding or breathlessness)",
     "calc": null
    },
    "note": "",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "zoonoses2025", "murtagh-ch19"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "1 to 2 g (4 to 8 vials of 250 mg) IV once daily; or give the first dose and refer", "calc": null},
    "note": "Where only 250 mg vials are stocked.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "zoonoses2025", "murtagh-ch19"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg injection IV",
    "classes": ["tetracycline"],
    "role": "severe",
    "dose": {"text": "100 mg IV 12-hourly; switch to oral when able", "calc": null},
    "note": "",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": 12
    },
    "renal": [],
    "sources": ["guide", "zoonoses2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "zoonoses2025", "guide", "murtagh-ch19"],
  "short": "Leptospirosis",
  "weights": {
   "fever": 2,
   "headache": 1,
   "abdominal-pain": 1,
   "diarrhoea-vomiting": 0.4,
   "urine-symptoms": 0.2,
   "joint-pain": 0.5,
   "rash-itch": 0.2
  },
  "signs": [],
  "look": [
   {"sys": "eyes", "text": "Red eyes without discharge, jaundice"},
   {"sys": "msk", "text": "Calf tenderness"},
   {"sys": "resp", "text": "Crackles"},
   {"sys": "abdomen", "text": "Tender liver"}
  ],
  "first": [
   {"test": "rft", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Jaundice or little urine with a fever: LFT, RFT and a malaria RDT, and refer",
   "words": ["jaundice", "jaundiced", "icterus", "yellow eyes", "oliguria", "anuria", "little urine", "dark urine"],
   "only": {
    "complaints": ["fever", "headache", "abdominal-pain"],
    "words": ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo", "chills", "rigors"]
   }
  },
  "finds": [
   ["suffusion", 3],
   ["calf-both", 3],
   ["jaundice", 2],
   ["crackles-one", 1],
   ["liver-tender", 1]
  ]
 }
});
