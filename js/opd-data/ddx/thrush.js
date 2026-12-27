OPD_DATA.add("ddx", {
 "thrush": {
  "name": "Vulvovaginal candidiasis",
  "page": "vulvovaginal-candidiasis",
  "ask": [
   "Itch and soreness, with thick white curds and no smell?",
   "An antibiotic lately? Pregnant? Diabetes, or on dapagliflozin?",
   "Burning on the outside as the urine passes?",
   "How many times this year? Three or more needs a cause.",
   "Treated from the shop without being looked at?"
  ],
  "exam": ["general", "vulva", "speculum", "skin"],
  "tests": [
   {
    "test": "vaginal-swab",
    "supports": "Yeasts; most useful when it keeps coming back",
    "against": "Yeasts without itch or soreness need no treatment"
   },
   {"test": "rbs", "supports": "Candidiasis that keeps coming back", "against": ""},
   {"test": "hiv-rapid", "supports": "Severe, or keeps coming back", "against": ""},
   {"test": "pregnancy-test", "supports": "Changes the medicine", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CLOTRIMAZOLE",
    "formulation": "Clotrimazole 100mg viginal tablet with applicator",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "200 mg (2 vaginal tablets) high in the vagina at night, for 3 nights", "calc": null},
    "note": "One pack of six. Pregnant: 1 tablet each night for 6 nights, also one pack (NEMF); WHO and CDC give 7 nights. The partner is not treated.",
    "link": "#/drug/clotrimazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "FLUCONAZOLE",
    "formulation": "Fluconazole 100mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "150 mg (one and a half tablets) once", "calc": null},
    "note": "In place of the vaginal tablets. Three or more times a year: find the cause first, then 150 mg on days 1, 4 and 7, and weekly for 6 months through a gynaecologist. Not with medicines that disturb the heart rhythm (NEMF).",
    "link": "#/drug/fluconazole",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Fluconazole: NEMF pregnancy category C, and STG 2024 does not use it in pregnancy. Use the vaginal tablet for 6 nights."
     },
     "breastfeeding": {"action": "warn", "text": "Fluconazole: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 50 or under, half the dose when it is given more than once."
     }
    ],
    "sources": ["stg2024", "who-sti2024", "neml2025"]
   },
   {
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Sore, itchy skin outside: a thin layer twice daily for 2 weeks", "calc": null},
    "note": "With the vaginal tablets, not in place of them. The cream can weaken condoms.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Miconazole: NEMF pregnancy category C; on the skin, for a small area only."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "who-sti2024", "cdc-discharge2021", "murtagh-ch97"],
  "short": "Vulvovaginal candidiasis",
  "weights": {"vaginal-discharge": 2.7},
  "signs": [
   "vaginal thrush",
   "thrush in vagina",
   "vaginal candidiasis",
   "vulvovaginal candidiasis",
   "pseudohyphae",
   "hyphae"
  ],
  "look": [
   {"sys": "abdomen", "text": "White curds stuck to the walls; red, split vulva"}
  ],
  "first": [
   {
    "test": "rbs",
    "when": "keeps coming back",
    "needs": [
     "third time",
     "second time",
     "recurrent",
     "again and again",
     "keeps coming back",
     "comes back",
     "came back",
     "every month",
     "thrush many times",
     "three times this year",
     "four times this year",
     "repeated"
    ]
   },
   {
    "test": "hiv-rapid",
    "when": "keeps coming back",
    "needs": [
     "third time",
     "second time",
     "recurrent",
     "again and again",
     "keeps coming back",
     "comes back",
     "came back",
     "every month",
     "thrush many times",
     "three times this year",
     "four times this year",
     "repeated"
    ]
   }
  ],
  "avoid": null,
  "against": ["no itch", "no itching", "not itchy", "fishy", "fishy smell", "frothy"],
  "who": "f",
  "finds": [
   ["curds", 3],
   ["vulva-split", 3],
   ["vulva-red", 2]
  ]
 }
});
