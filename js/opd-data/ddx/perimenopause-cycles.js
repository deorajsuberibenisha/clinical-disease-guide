OPD_DATA.add("ddx", {
 "perimenopause-cycles": {
  "name": "Perimenopausal irregular bleeding",
  "page": "menopause-adult",
  "ask": [
   "Cycles longer, shorter or skipped over the last years? Hot flushes, poor sleep?",
   "Could she be pregnant? It still happens.",
   "Intermenstrual or postcoital bleeding, or bleeding for more than 7 days?",
   "Overweight, diabetes, tamoxifen, few periods for years?",
   "When was the last cervical test?"
  ],
  "exam": ["general", "neck", "abdomen", "speculum", "bimanual"],
  "tests": [
   {"test": "pregnancy-test", "supports": "Everyone, first", "against": ""},
   {"test": "hb", "supports": "Everyone", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Thick lining, fibroids", "against": ""},
   {
    "test": "cervix-biopsy",
    "supports": "45 and over with irregular, between-period or long bleeding",
    "against": ""
   },
   {"test": "cervical-screening", "supports": "None in the last 5 years", "against": ""},
   {"test": "tsh", "supports": "Signs of a thyroid problem", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 250mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 g (4 tablets) 3 times a day on the heavy days, for up to 4 days", "calc": null},
    "note": "While she waits for the check of the endometrium. Not with previous VTE or seizures, and not together with the pill (NEMF: care).",
    "link": "#/drug/tranexamic_acid",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Tranexamic acid is for periods here. Bleeding in pregnancy has another cause: look for an ectopic or a miscarriage first."
     },
     "breastfeeding": {"action": "warn", "text": "Tranexamic acid: the NEMF advises care in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: tranexamic acid builds up in poor renal function: give less."
     }
    ],
    "sources": ["neml2025", "guide", "nice-ng88"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg 3 times a day with food, on the bleeding days", "calc": null},
    "note": "Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C). Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["stg2024", "nice-ng88", "neml2025"]
   },
   {
    "formulary": "MEDROXYPROGESTERONE ACETATE",
    "formulation": "Medroxyprogesterone acetate 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day for 10 to 14 days each month", "calc": null},
    "note": "Only after the endometrium is checked. Not with liver disease, breast cancer or a past stroke or MI (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Medroxyprogesterone: NEMF pregnancy category X. Pregnancy test first."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ETHINYLOESTRADIOL + LEVONORGESTREL",
    "formulation": "Ethinyloestradiol 0.03mg + Levonorgestrel 0.15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day", "calc": null},
    "note": "Only after the endometrium is checked, and through a gynaecologist at this age. First a pregnancy test and the BP. Not with previous VTE, hypertension, migraine with aura, smoking at 35 or over, liver disease or breast cancer. TB medicine (rifampicin) and some antiepileptics weaken it.",
    "link": "#/drug/coc",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Combined pill: NEMF pregnancy category X. Pregnancy test first."},
     "breastfeeding": {"action": "warn", "text": "Combined pill: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: a medicine without hormones is advised in renal disease."}
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day, until 3 months after the Hb is normal", "calc": null},
    "note": "When the Hb or ferritin is low. NEMF: twice a day in severe anaemia. Melaena are normal. Not with tea or milk. A line on food and worms too.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025", "obrien2018"]
   },
   {
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 100mg/mL injection (5mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "10 mg/kg (at most 600 mg, 6 mL) IV slowly over 10 minutes, every 8 hours",
     "calc": {"mgPerKg": 10, "maxMg": 600, "per": "dose", "roundTo": 50}
    },
    "note": "Bleeding that does not stop, and she is not pregnant. At every PHC. Fluids with it, and refer. Not with previous VTE or seizures, and not together with the pill (NEMF: care).",
    "link": "#/drug/tranexamic_acid",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Tranexamic acid is for periods here. Bleeding in pregnancy has another cause: look for an ectopic or a miscarriage first."
     },
     "breastfeeding": {"action": "warn", "text": "Tranexamic acid: the NEMF advises care in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: tranexamic acid builds up in poor renal function: give less."
     }
    ],
    "sources": ["msf-gynae", "aafp-aub2019", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "aafp-aub2019", "jdwnrh-aub2024", "murtagh-ch93"],
  "short": "Perimenopausal bleeding",
  "weights": {"heavy-irregular-periods": 1.2},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Weight, BP"}
  ],
  "first": [],
  "avoid": null,
  "fromAge": 40,
  "who": "f",
  "finds": [
   ["overweight", 1]
  ]
 }
});
