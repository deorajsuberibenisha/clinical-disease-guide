OPD_DATA.add("ddx", {
 "genital-warts": {
  "name": "Anogenital warts (condylomata acuminata)",
  "page": "sti-adult",
  "ask": [
   "Soft, painless lumps, single or like a small cauliflower?",
   "Flat, wet and grey instead? Syphilis: test.",
   "A partner with them?",
   "Pregnant?",
   "Hard, bleeding, growing fast, or HIV? Biopsy."
  ],
  "exam": ["general", "vulva", "speculum", "nodes"],
  "tests": [
   {"test": "syphilis", "supports": "Flat wet lumps are syphilis", "against": ""},
   {"test": "hiv-rapid", "supports": "Offer it to everyone with an STI", "against": ""},
   {"test": "pregnancy-test", "supports": "Before the paint", "against": ""},
   {"test": "cervical-screening", "supports": "None in the last 5 years", "against": ""},
   {"test": "cervix-biopsy", "supports": "Hard, bleeding, or not clearing", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PODOPHYLLUM RESIN",
    "formulation": "Podophyllum resin (25g) bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Paint made up by the pharmacy, put on the warts once a week by a health worker", "calc": null},
    "note": "Petroleum jelly on the healthy skin round them. The clinic says when to wash it off. Outside only, not on the cervix. Never to take home.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Podophyllum: never in pregnancy (STG 2024, NEMF)."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer to a regional hospital. Small ones can go by themselves. Pregnant: they grow, and are left or frozen; refer. Condoms; the partner looks at himself. HPV vaccine by the national schedule.",
  "sources": ["stg2024", "guide"],
  "short": "Anogenital warts",
  "weights": {"vaginal-discharge": 0.35},
  "signs": [
   "wart on vulva",
   "wart on the vulva",
   "wart on vagina",
   "wart in vagina",
   "wart in the vagina",
   "wart on labia",
   "wart on genitals",
   "wart on the genitals",
   "wart on private part",
   "wart on private parts",
   "wart in private part",
   "wart in private parts",
   "wart at vagina",
   "warts on vulva",
   "warts on the vulva",
   "warts on vagina",
   "warts in vagina",
   "warts in the vagina",
   "warts on labia",
   "warts on genitals",
   "warts on the genitals",
   "warts on private part",
   "warts on private parts",
   "warts in private part",
   "warts in private parts",
   "warts at vagina",
   "genital wart",
   "genital warts",
   "vulval warts",
   "vaginal warts",
   "anogenital warts",
   "condyloma",
   "condylomata",
   "condyloma acuminata",
   "condylomata acuminata",
   "cauliflower lumps",
   "small cauliflower lumps"
  ],
  "look": [
   {"sys": "abdomen", "text": "Warts; flat wet lumps are syphilis"}
  ],
  "first": [],
  "avoid": null,
  "who": "f",
  "finds": [
   ["warts-m", 3],
   ["vulva-warts", 3],
   ["genital-lumps", 1],
   ["flat-lumps", 1]
  ]
 }
});
