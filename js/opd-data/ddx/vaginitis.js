OPD_DATA.add("ddx", {
 "vaginitis": {
  "name": "Vaginitis (candidiasis, bacterial vaginosis or trichomoniasis)",
  "page": "vaginal-discharge-approach",
  "ask": [
   "Burning on the outside as the urine passes, with itching or discharge?",
   "White and curdy with itching (candidiasis); thin, grey and fishy (BV); yellow-green, frothy and sore (trichomonas)?",
   "Pregnant, diabetic, or a recent antibiotic?",
   "Lower abdominal pain, fever, or pain deep inside on sex? Then it may be PID.",
   "A new partner, or a partner with symptoms?"
  ],
  "exam": ["general", "abdomen", "bimanual"],
  "tests": [
   {"test": "vaginal-swab", "supports": "Yeasts, or moving trichomonas", "against": "Do not wait for it"},
   {"test": "urine-re", "supports": "Clean urine points here", "against": "Bacteria and pus cells: cystitis"},
   {"test": "pregnancy-test", "supports": "Changes the treatment", "against": ""},
   {"test": "rbs", "supports": "Candidiasis that keeps coming back", "against": ""},
   {"test": "hiv-rapid", "supports": "If an STI is possible, with syphilis serology", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CLOTRIMAZOLE",
    "formulation": "Clotrimazole 100mg viginal tablet with applicator",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Candidiasis: 200 mg (2 vaginal tablets) high in the vagina at night, for 3 nights", "calc": null},
    "note": "Pregnant: 1 tablet each night for 6 nights, one pack (NEMF); WHO and CDC give 7.",
    "link": "#/drug/clotrimazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "BV or trichomonas: 400 mg twice daily for 7 days", "calc": null},
    "note": "STG 2024 also allows 2 g (5 tablets) once. Trichomonas: treat the partner too. No alcohol with it.",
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
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "FLUCONAZOLE",
    "formulation": "Fluconazole 100mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "150 mg (one and a half tablets) once", "calc": null},
    "note": "Candidiasis, in place of the vaginal tablets. Not in pregnancy. Not with medicines that disturb the heart rhythm (NEMF).",
    "link": "#/drug/fluconazole",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Fluconazole: NEMF pregnancy category C, and STG 2024 does not use it in pregnancy. Use the vaginal tablet for 6 nights."
     },
     "breastfeeding": {"action": "warn", "text": "Fluconazole: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Sore, itchy skin outside: a thin layer twice daily for 2 weeks", "calc": null},
    "note": "With the vaginal tablets, not in place of them.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch64"],
  "short": "Vaginitis (candida, BV, trichomonas)",
  "weights": {"urine-symptoms": 1.7, "fever": -1, "abdominal-pain": 0.2, "rash-itch": 0.3},
  "signs": ["curdy", "curdy white discharge", "fishy smell", "vulval itching"],
  "look": [
   {"sys": "abdomen", "text": "Vulva and discharge: curdy, thin and grey, or frothy"}
  ],
  "first": [
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "who": "f",
  "finds": [
   ["curds", 3],
   ["frothy", 3],
   ["grey-coat", 3],
   ["vulva-red", 2]
  ]
 }
});
