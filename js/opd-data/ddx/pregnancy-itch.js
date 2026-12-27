OPD_DATA.add("ddx", {
 "pregnancy-itch": {
  "name": "Pruritus of pregnancy (cholestasis and others)",
  "page": "cholestasis-pregnancy",
  "ask": [
   "Palms and soles, worse at night, no rash, after 28 weeks? Cholestasis: the baby is at risk.",
   "Dark urine, pale stool, the same before, or in a sister?",
   "Itchy papules in the stretch marks, not the umbilicus? Harmless.",
   "Periumbilical blisters? Refer.",
   "Does the baby move as usual?"
  ],
  "exam": ["general", "rash", "scabies-places", "abdomen"],
  "tests": [
   {
    "test": "lft",
    "supports": "High ALT: cholestasis",
    "against": "Normal does not rule it out: repeat each week while it itches"
   },
   {"test": "inr", "supports": "With high liver tests", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Gallstones", "against": ""},
   {"test": "hbsag", "supports": "Hepatitis", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg at night", "calc": null},
    "note": "NEMF pregnancy category B.",
    "link": "#/drug/cetirizine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Cetirizine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Cetirizine: half the dose (5 mg) when CrCl is under 30 (this guide's cetirizine card)."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Often, kept cool", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Lotion made up by the pharmacy, dabbed on 3 to 4 times a day", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Twice a day for a week, on itchy papules", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Itch without a rash in the second half: liver tests today, bile acids where they can be sent, and speak to the obstetrician the same day; the date of birth may be brought forward. Fewer movements: send now. The medicine for the bile is not on the NEML.",
  "sources": ["guide"],
  "short": "Pruritus of pregnancy",
  "weights": {"rash-itch": 2.4},
  "signs": ["cholestasis", "obstetric cholestasis", "bile acids high", "polymorphic eruption"],
  "look": [
   {"sys": "skin", "text": "Only scratch marks? Palms and soles; stretch marks; umbilicus"},
   {"sys": "eyes", "text": "Yellow"}
  ],
  "first": [
   {"test": "lft", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Itch without a rash in the second half of pregnancy: LFT today, ask how the baby moves, obstetric advice today",
   "words": ["cholestasis", "obstetric cholestasis", "bile acids high", "polymorphic eruption"],
   "all": [
    ["itch", "itching", "itchy", "pruritus"],
    [
     "no rash",
     "without rash",
     "without a rash",
     "without any rash",
     "no skin rash",
     "nothing to see",
     "nothing on the skin",
     "skin looks normal",
     "palms and soles"
    ]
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
   },
   "unless": [
    "4 weeks pregnant",
    "pregnant 4 weeks",
    "4 weeks of pregnancy",
    "4 weeks gestation",
    "5 weeks pregnant",
    "pregnant 5 weeks",
    "5 weeks of pregnancy",
    "5 weeks gestation",
    "6 weeks pregnant",
    "pregnant 6 weeks",
    "6 weeks of pregnancy",
    "6 weeks gestation",
    "7 weeks pregnant",
    "pregnant 7 weeks",
    "7 weeks of pregnancy",
    "7 weeks gestation",
    "8 weeks pregnant",
    "pregnant 8 weeks",
    "8 weeks of pregnancy",
    "8 weeks gestation",
    "9 weeks pregnant",
    "pregnant 9 weeks",
    "9 weeks of pregnancy",
    "9 weeks gestation",
    "10 weeks pregnant",
    "pregnant 10 weeks",
    "10 weeks of pregnancy",
    "10 weeks gestation",
    "11 weeks pregnant",
    "pregnant 11 weeks",
    "11 weeks of pregnancy",
    "11 weeks gestation",
    "12 weeks pregnant",
    "pregnant 12 weeks",
    "12 weeks of pregnancy",
    "12 weeks gestation",
    "13 weeks pregnant",
    "pregnant 13 weeks",
    "13 weeks of pregnancy",
    "13 weeks gestation",
    "14 weeks pregnant",
    "pregnant 14 weeks",
    "14 weeks of pregnancy",
    "14 weeks gestation",
    "15 weeks pregnant",
    "pregnant 15 weeks",
    "15 weeks of pregnancy",
    "15 weeks gestation",
    "16 weeks pregnant",
    "pregnant 16 weeks",
    "16 weeks of pregnancy",
    "16 weeks gestation",
    "17 weeks pregnant",
    "pregnant 17 weeks",
    "17 weeks of pregnancy",
    "17 weeks gestation",
    "18 weeks pregnant",
    "pregnant 18 weeks",
    "18 weeks of pregnancy",
    "18 weeks gestation",
    "19 weeks pregnant",
    "pregnant 19 weeks",
    "19 weeks of pregnancy",
    "19 weeks gestation",
    "first trimester"
   ]
  },
  "who": "fertile",
  "finds": [
   ["belly-marks", 3],
   ["lines-scratch", 2],
   ["jaundice", 1],
   ["palms", 1]
  ]
 }
});
