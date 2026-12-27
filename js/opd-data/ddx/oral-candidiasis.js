OPD_DATA.add("ddx", {
 "oral-candidiasis": {
  "name": "Oral candidiasis",
  "page": "oral-candidiasis",
  "ask": [
   "White patches on the tongue, cheeks or palate that wipe off and leave a raw surface?",
   "A bad or metallic taste, or a burning, painful mouth?",
   "Using a steroid inhaler, recently on antibiotics or steroids, or wearing dentures?",
   "Diabetes or HIV? Candidiasis with none of these causes needs both tests (Murtagh)."
  ],
  "exam": ["mouth-ears", "nodes"],
  "tests": [
   {"test": "rbs", "supports": "High glucose: candidiasis can be the first sign of diabetes", "against": ""},
   {"test": "hiv-rapid", "supports": "Test when there is no other cause", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "NYSTATIN",
    "formulation": "Nystatin 500,000IU Immediate-release tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Paste of 4 tablets crushed in 10 mL glycerin (200,000 IU per mL): 0.5 mL (100,000 IU) in the mouth 4 times a day after food, held there before swallowing, for 7 to 14 days",
     "calc": null
    },
    "note": "STG 2024 dose (100,000 IU 6-hourly). The NEML 2025 lists only 500,000 IU tablets: swallowed whole they do not treat the mouth, so make the paste (the Bhutan IMNCI recipe on this guide's nystatin card). Rinse the mouth after a steroid inhaler; clean dentures and leave them out at night.",
    "link": "#/drug/nystatin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "FLUCONAZOLE",
    "formulation": "Fluconazole 100mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "150 mg (1½ tablets) once daily for 7 days, for severe candidiasis or a weak immune system (STG 2024)",
     "calc": null
    },
    "note": "Stocked from DH. Many medicines interact with it, and the NEMF warns against combining it with others that prolong the QT interval: check the drug list.",
    "link": "#/drug/fluconazole",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Fluconazole: avoid in pregnancy (this guide's fluconazole card); use nystatin."},
     "breastfeeding": {"action": "warn", "text": "Fluconazole: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 50 or under, after the first dose give half the dose (or the full dose every 48 hours)."
     }
    ],
    "sources": ["stg2024", "neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch61"],
  "short": "Oral candidiasis",
  "weights": {"sore-throat": 2, "fever": -1, "mouth": 1.2},
  "signs": ["thrush", "white patches"],
  "look": [
   {"sys": "ent", "text": "White patches that wipe off to a raw surface"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["white-patches", 3]
  ]
 }
});
