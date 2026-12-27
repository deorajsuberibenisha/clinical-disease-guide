OPD_DATA.add("ddx", {
 "genital-ulcer": {
  "name": "Genital ulcer disease (herpes or syphilis)",
  "page": "sti-adult",
  "ask": [
   "Small painful blisters or shallow sores that sting as the urine runs over them (herpes)?",
   "One firm sore that does not hurt (syphilis)?",
   "The first time, or coming back?",
   "Pregnant? Near the due date with herpes, refer.",
   "A new partner? Lymphadenopathy in the groin?"
  ],
  "exam": ["general", "penis", "nodes", "skin", "bimanual"],
  "tests": [
   {"test": "syphilis", "supports": "Syphilis", "against": "Can be negative in the first weeks: repeat it"},
   {"test": "hiv-rapid", "supports": "Offer it to everyone with a sore", "against": ""},
   {"test": "pregnancy-test", "supports": "Changes the treatment", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg 3 times a day for 10 days (5 days when it comes back)", "calc": null},
    "note": "Herpes. STG 2024 treats herpes and syphilis the same day when it is not clear which. Salt-water baths help.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 25, "action": "warn", "text": "NEMF: CrCl 10 to 25, 8-hourly at most; under 10, 12-hourly."}
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "BENZATHINE BENZYLPENICILLIN",
    "formulation": "Benzathine benzylpenicillin 44g (2.4 million IU) powder for injection (5mL) vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "2.4 million units (1 vial) deep IM once", "calc": null},
    "note": "Syphilis. Test dose first (STG 2024). Never IV; watch them for 30 minutes. Treat the partners.",
    "link": "#/drug/benzathine_pen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "100 mg twice daily for 14 days", "calc": null},
    "note": "Syphilis with a penicillin allergy. Pregnant with a penicillin allergy: refer.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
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
    "note": "For pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch108"],
  "short": "Genital herpes or syphilis",
  "weights": {"urine-symptoms": 0.8, "fever": 0, "rash-itch": 0.2, "vaginal-discharge": 0.5},
  "signs": [
   "genital ulcer",
   "genital ulcers",
   "genital sore",
   "genital sores",
   "penile ulcer",
   "blisters on the penis",
   "blisters on penis",
   "sore on the penis",
   "sore on penis",
   "ulcer on the penis",
   "ulcer on penis",
   "chancre",
   "genital herpes"
  ],
  "look": [
   {"sys": "abdomen", "text": "Sores: many and painful, or one and painless"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["sores-many", 3],
   ["sore-one", 3],
   ["vulva-ulcers", 3],
   ["vulva-ulcer", 3],
   ["sore-gen", 2],
   ["groin-tender", 1]
  ]
 }
});
