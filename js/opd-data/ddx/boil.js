OPD_DATA.add("ddx", {
 "boil": {
  "name": "Furuncle, abscess or folliculitis",
  "page": "ssti-adult",
  "ask": [
   "Soft in the middle? Then it needs opening, not tablets.",
   "Face, nose, hand, genitals or near the anus?",
   "Fever, redness spreading, diabetes, HIV, steroids?",
   "Often? Look for diabetes, scabies, and staphylococcus in the nose.",
   "Weeks, no pain, not hot? A cold abscess: TB."
  ],
  "exam": ["general", "rash", "nodes"],
  "tests": [
   {"test": "rbs", "supports": "Every adult with a furuncle", "against": ""},
   {"test": "pus-swab", "supports": "Comes back, or on the face or hand", "against": ""},
   {"test": "hiv-rapid", "supports": "Many, or they keep coming back", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 to 7 days", "calc": null},
    "note": "As well as opening it, and only for: face, nose, hands or genitals, several furuncles, spreading redness, fever, diabetes, HIV.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "100 mg twice a day for 5 to 7 days", "calc": null},
    "note": "At a PHC, or for a penicillin allergy.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)",
    "formulation": "Cotrimoxazole (Sulphamethoxazole 400mg+Trimethoprim 80mg) tablet",
    "classes": ["sulfonamide"],
    "role": "alternative",
    "dose": {"text": "960 mg (2 tablets of 480 mg) twice a day for 5 to 7 days", "calc": null},
    "note": "Where the others do not suit. Not with a sulfa allergy.",
    "link": "#/drug/cotrimoxazole",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Co-trimoxazole: the NEMF lists pregnancy at term as a contraindication (category C)."
     },
     "breastfeeding": {"action": "warn", "text": "Co-trimoxazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 15 to 30, give half the dose (480 mg, 1 tablet, twice daily)."
     },
     {"belowCrcl": 15, "action": "hide", "text": "NEMF: contraindicated if CrCl is under 15."}
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "MUPIROCIN",
    "formulation": "Mupirocin 2% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Furuncles that keep coming: inside the nose, axillae and groin twice a day for 5 days",
     "calc": null
    },
    "note": "",
    "link": "#/drug/mupirocin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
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
  "noFirstLineVerdict": "Warm wet cloth 10 minutes, 4 times a day, until it is soft; then open it, let all the pus out, clean and cover. Do not squeeze, above all on the nose and upper lip. A breast, hand, neck or anal abscess goes to the surgeon.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch113"],
  "short": "Furuncle or abscess",
  "weights": {"rash-itch": 1.0, "fever": 0.3, "vaginal-discharge": 0.15, "ear": 0.5},
  "signs": [
   "boil",
   "boils",
   "abscess",
   "abscesses",
   "abcess",
   "furuncle",
   "furuncles",
   "carbuncle",
   "folliculitis",
   "fluctuant"
  ],
  "look": [
   {"sys": "skin", "text": "Soft in the middle? Redness round it? One or many?"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {
    "test": "pus-swab",
    "when": "comes back",
    "needs": ["comes back", "recurrent", "again and again", "repeated"]
   }
  ],
  "avoid": "Tablets in place of opening a furuncle that is soft",
  "avoidOnly": {
   "complaints": ["rash-itch"],
   "notSites": ["face"],
   "notWith": ["anthrax", "cellulitis", "flesh-eating"]
  },
  "finds": [
   ["fluctuant", 3],
   ["boils", 2],
   ["abscess", 3],
   ["pus-spots", 1]
  ]
 }
});
