OPD_DATA.add("ddx", {
 "adenomyosis": {
  "name": "Adenomyosis",
  "page": "adenomyosis",
  "ask": [
   "Heavy and very painful, worse each year, after 35?",
   "Births, a caesarean or an abortion before?",
   "Pain deep inside with sex?",
   "What has she tried, and for how long?"
  ],
  "exam": ["general", "abdomen", "bimanual", "speculum"],
  "tests": [
   {"test": "pregnancy-test", "supports": "Everyone, first", "against": ""},
   {"test": "hb", "supports": "Everyone", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "A bulky uterus with a thick back wall",
    "against": "A normal scan does not rule it out"
   }
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg 3 times a day with food; start the day before the period", "calc": null},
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
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "MEFENAMIC ACID",
    "formulation": "Mefenamic acid 500mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "500 mg every 8 hours with food, on the bleeding days", "calc": null},
    "note": "In place of ibuprofen, not with it. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Mefenamic acid: NEMF pregnancy category C, and NSAIDs are avoided in pregnancy, especially from 20 weeks. Dysmenorrhoea with a missed period needs a pregnancy test."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: use the lowest dose for the shortest time in renal impairment."
     },
     {"belowCrcl": 30, "action": "hide", "text": "NEMF: avoid mefenamic acid in severe renal impairment."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 250mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 g (4 tablets) 3 times a day on the heavy days, for up to 4 days", "calc": null},
    "note": "With the pain tablet. Not with previous VTE or seizures, and not together with the pill (NEMF: care).",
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
    "formulary": "ETHINYLOESTRADIOL + LEVONORGESTREL",
    "formulation": "Ethinyloestradiol 0.03mg + Levonorgestrel 0.15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day", "calc": null},
    "note": "45 and over: only after the endometrium is checked. First a pregnancy test and the BP. Not with previous VTE, hypertension, migraine with aura, smoking at 35 or over, liver disease or breast cancer. TB medicine (rifampicin) and some antiepileptics weaken it.",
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
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "stg2024", "murtagh-ch93"],
  "short": "Adenomyosis",
  "weights": {"heavy-irregular-periods": 0.8},
  "signs": ["adenomyosis", "boggy uterus", "globular uterus"],
  "look": [
   {"sys": "abdomen", "text": "Uterus evenly large, soft and tender"}
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": "uterus felt, or no better in 3 months"}
  ],
  "avoid": null,
  "who": "f",
  "finds": [
   ["womb-even", 3],
   ["womb-sore", 2]
  ]
 }
});
