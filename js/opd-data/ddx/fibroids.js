OPD_DATA.add("ddx", {
 "fibroids": {
  "name": "Fibroids",
  "page": "fibroids-adult",
  "ask": [
   "Heavy regular periods for years, slowly worse?",
   "A lump, fullness, frequent urine or constipation?",
   "Fast growth, or growth near the menopause?",
   "Trying for a baby, or pregnancies lost?",
   "Sudden pain? A fibroid can lose its blood supply or twist."
  ],
  "exam": ["general", "abdomen", "bimanual", "speculum"],
  "tests": [
   {"test": "pregnancy-test", "supports": "A large womb: pregnant first", "against": ""},
   {"test": "hb", "supports": "Everyone", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "Shows the number, size and place",
    "against": "Small ones may have nothing to do with the bleeding"
   },
   {"test": "rft", "supports": "A very large womb that presses on the ureters", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 250mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 g (4 tablets) 3 times a day on the heavy days, for up to 4 days", "calc": null},
    "note": "Not with a past clot or fits, and not together with the pill (NEMF: care).",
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
      "text": "NEMF: tranexamic acid builds up in poor kidney function: give less."
     }
    ],
    "sources": ["neml2025", "guide", "nice-ng88"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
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
      "text": "Ibuprofen: avoid in moderate kidney disease (this guide's ibuprofen card)."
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
    "formulary": "ETHINYLOESTRADIOL + LEVONORGESTREL",
    "formulation": "Ethinyloestradiol 0.03mg + Levonorgestrel 0.15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day", "calc": null},
    "note": "Lighter bleeding; it does not shrink them. First a pregnancy test and the BP. Not with a past clot, a high BP, migraine with aura, smoking at 35 or over, liver disease or breast cancer. TB medicine (rifampicin) and some fit medicines weaken it.",
    "link": "#/drug/coc",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Combined pill: NEMF pregnancy category X. Pregnancy test first."},
     "breastfeeding": {"action": "warn", "text": "Combined pill: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: a medicine without hormones is advised in kidney disease."}
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day, until 3 months after the Hb is normal", "calc": null},
    "note": "When the Hb or ferritin is low. NEMF: twice a day in severe anaemia. Black stools are normal. Not with tea or milk. A line on food and worms too.",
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
    "note": "Bleeding that does not stop, and she is not pregnant. At every PHC. Fluids with it, and refer. Not with a past clot or fits, and not together with the pill (NEMF: care).",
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
      "text": "NEMF: tranexamic acid builds up in poor kidney function: give less."
     }
    ],
    "sources": ["msf-gynae", "aafp-aub2019", "neml2025"]
   },
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Faint or low BP: 20 mL/kg fast, and again until the BP comes up", "calc": null},
    "note": "Two lines, blood group, and refer with two donors.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer to a gynaecologist: 3 cm or more, a womb felt in the belly, or not better after 3 months. Small and silent ones need nothing.",
  "sources": ["stg2024", "guide", "nice-ng88", "murtagh-ch93"],
  "short": "Fibroids",
  "weights": {"heavy-irregular-periods": 1.5},
  "signs": [
   "fibroid",
   "fibroids",
   "uterine myoma",
   "myoma uterus",
   "leiomyoma",
   "irregular hard uterus",
   "nodular uterus"
  ],
  "look": [
   {"sys": "abdomen", "text": "A firm, uneven womb, felt from above"}
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": "womb felt, or no better in 3 months"}
  ],
  "avoid": null,
  "who": "f",
  "finds": [
   ["womb-uneven", 3],
   ["womb-irreg", 3],
   ["womb-up", 1],
   ["pallor", 1]
  ]
 }
});
