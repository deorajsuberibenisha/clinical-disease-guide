OPD_DATA.add("ddx", {
 "bacterial-vaginosis": {
  "name": "Bacterial vaginosis (BV)",
  "page": "vaginal-discharge-approach",
  "ask": [
   "Thin, grey-white discharge with a fishy smell, worse after sex, and little or no itch?",
   "Washing inside the vagina, a new partner, an IUD?",
   "Back again within months?",
   "Pregnant, and does it trouble her?",
   "Lower abdominal pain or fever? Then think of PID."
  ],
  "exam": ["general", "vulva", "speculum", "bimanual"],
  "tests": [
   {"test": "vaginal-swab", "supports": "Clue cells on the slide", "against": "Do not wait for it"},
   {"test": "pregnancy-test", "supports": "Changes the treatment", "against": ""},
   {"test": "hiv-rapid", "supports": "Offer it, with syphilis serology, when the partner is new", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg twice daily for 7 days", "calc": null},
    "note": "It treats trichomonas as well, so no microscope is needed. 2 g (5 tablets) once only if she will not finish 7 days, and never in pregnancy. First 3 months of pregnancy: wait if it is mild. The partner is not treated the first time. No alcohol during it and for 3 days after (NEMF).",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["stg2024", "who-sti2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Mild: it can settle by itself. No soap and no washing inside. Back again and again: ask a gynaecologist about treating a regular male partner as well (ACOG 2025); the cream that goes with his tablets is not on the NEML 2025.",
  "unsuitedVerdict": "The usual medicine does not suit her. Mild and not pregnant: it can settle by itself; no soap, no washing inside. Otherwise refer: the other medicine for it is not on the NEML 2025.",
  "sources": ["stg2024", "guide", "who-sti2024", "acog-bv2025", "murtagh-ch97"],
  "short": "Bacterial vaginosis (BV)",
  "weights": {"vaginal-discharge": 2.9},
  "signs": ["bacterial vaginosis", "clue cells", "whiff test positive"],
  "look": [
   {"sys": "abdomen", "text": "Thin, grey-white coat on walls that are not red; fishy smell"}
  ],
  "first": [
   {"test": "vaginal-swab", "when": "do not wait for it"}
  ],
  "avoid": null,
  "against": ["curdy", "curds", "like curd"],
  "who": "f",
  "finds": [
   ["grey-coat", 3]
  ]
 }
});
