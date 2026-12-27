OPD_DATA.add("ddx", {
 "syphilis-rash": {
  "name": "Secondary syphilis",
  "page": "sti-adult",
  "ask": [
   "Coppery spots that do not itch, palms and soles too?",
   "A painless ulcer on the genitals, mouth or anus in the last 6 months?",
   "Patchy hair loss, condylomata lata at the anus, painful mouth, generalised lymphadenopathy?",
   "New partner? Pregnant?"
  ],
  "exam": ["general", "rash", "mouth-genitals", "nodes", "scalp-nails"],
  "tests": [
   {
    "test": "syphilis",
    "supports": "Positive",
    "against": "A negative test at this stage makes it very unlikely"
   },
   {"test": "hiv-rapid", "supports": "With every syphilis serology", "against": ""},
   {"test": "pregnancy-test", "supports": "It harms the baby", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "BENZATHINE BENZYLPENICILLIN",
    "formulation": "Benzathine benzylpenicillin 44g (2.4 million IU) powder for injection (5mL) vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "2.4 million units (1 vial) deep IM once, half in each buttock", "calc": null},
    "note": "A fever and shivering in the first day is the organisms dying: paracetamol. Over a year, or not known: once a week for 3 weeks. Test and treat the partners.",
    "link": "#/drug/benzathine_pen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "cdc-syphilis2021"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "100 mg twice a day for 14 days", "calc": null},
    "note": "For a penicillin allergy, not in pregnancy.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Partners of the last 6 months are tested and treated the same way. No sex for 7 days. Test again at 3, 6 and 12 months. Allergic and pregnant: refer, to be made ready for the injection. Free at every hospital.",
  "sources": ["stg2024", "neml2025", "cdc-syphilis2021", "guide"],
  "short": "Secondary syphilis",
  "weights": {"rash-itch": 0.6, "fever": 0.3, "sore-throat": 0.2, "mouth": 0.2},
  "signs": [
   "syphilis",
   "vdrl reactive",
   "vdrl positive",
   "rpr reactive",
   "rpr positive",
   "tpha positive",
   "condylomata lata",
   "painless sore on the penis",
   "painless ulcer on the penis",
   "sore on the penis",
   "sore on penis",
   "ulcer on the penis",
   "ulcer on penis",
   "sore on the vulva"
  ],
  "look": [
   {"sys": "skin", "text": "Coppery spots, palms and soles"},
   {"sys": "ent", "text": "Grey patches in the mouth; genitals and anus"},
   {"sys": "nodes", "text": "Lymph nodes all over"}
  ],
  "first": [
   {"test": "syphilis", "when": null},
   {"test": "hiv-rapid", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["coppery", 3],
   ["palms", 2],
   ["grey-patches", 3],
   ["genital-lumps", 3],
   ["all-nodes", 2]
  ]
 }
});
