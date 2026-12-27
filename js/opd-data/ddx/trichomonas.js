OPD_DATA.add("ddx", {
 "trichomonas": {
  "name": "Trichomoniasis",
  "page": "sti-adult",
  "ask": [
   "Yellow-green, frothy or smelly discharge, with soreness or itch?",
   "Dyspareunia, or burning urine?",
   "A partner with burning or a discharge? Most men feel nothing.",
   "Back after treatment? Was the partner treated?",
   "Pregnant?"
  ],
  "exam": ["general", "vulva", "speculum", "bimanual"],
  "tests": [
   {
    "test": "vaginal-swab",
    "supports": "Trichomonas moving on a fresh slide",
    "against": "A clean slide does not rule it out"
   },
   {"test": "hiv-rapid", "supports": "An STI: offer it", "against": ""},
   {"test": "syphilis", "supports": "With the HIV test", "against": ""},
   {"test": "pregnancy-test", "supports": "Changes the treatment", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg twice daily for 7 days", "calc": null},
    "note": "Treat the partner on the same day, with symptoms or not. No sex until 7 days after both are treated. It treats BV as well. 2 g (5 tablets) once only if she will not finish 7 days, and never in pregnancy. First 3 months of pregnancy: 7 days if it troubles her or it was seen on the slide. No alcohol during it and for 3 days after (NEMF).",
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
  "noFirstLineVerdict": "Treat the partner too, or it comes back. No better after a full course by both: swab, and refer.",
  "unsuitedVerdict": "The usual medicine does not suit her, and nothing else on the NEML 2025 cures this. Refer to a gynaecologist. The partner is still treated; no sex until both are.",
  "sources": ["stg2024", "guide", "who-sti2024", "phuentsholing2022", "murtagh-ch97"],
  "short": "Trichomoniasis",
  "weights": {"vaginal-discharge": 3.0},
  "signs": ["trichomonas", "trichomoniasis", "strawberry cervix"],
  "look": [
   {"sys": "abdomen", "text": "Frothy, yellow-green discharge; red, sore walls"}
  ],
  "first": [
   {"test": "vaginal-swab", "when": "do not wait for it"}
  ],
  "avoid": null,
  "who": "f",
  "finds": [
   ["frothy", 3],
   ["walls-red", 2]
  ]
 }
});
