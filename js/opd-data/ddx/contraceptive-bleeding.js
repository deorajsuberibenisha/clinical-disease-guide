OPD_DATA.add("ddx", {
 "contraceptive-bleeding": {
  "name": "Contraceptive-related bleeding",
  "page": "contraception-adult",
  "ask": [
   "Which one, since when, and when is the next dose due?",
   "Pills missed, vomiting, or medicine for TB or seizures?",
   "Pain, fever, discharge? With an IUD think of PID.",
   "Threads of the IUD felt?",
   "Does it trouble her, or does she need to hear that it is harmless?"
  ],
  "exam": ["general", "abdomen", "speculum", "bimanual"],
  "tests": [
   {
    "test": "pregnancy-test",
    "supports": "Everyone, first. An implant or IUD can fail, and then the pregnancy may be in the tube",
    "against": ""
   },
   {"test": "hb", "supports": "Heavy or long", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "IUD threads not seen, or pain", "against": ""},
   {"test": "vaginal-swab", "supports": "Discharge", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg 3 times a day with food, for 5 to 7 days", "calc": null},
    "note": "Injection, implant or copper IUD, when it troubles her and she is not pregnant. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["cdc-spr2024", "neml2025"]
   },
   {
    "formulary": "ETHINYLOESTRADIOL + LEVONORGESTREL",
    "formulation": "Ethinyloestradiol 0.03mg + Levonorgestrel 0.15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day for 10 to 20 days", "calc": null},
    "note": "Injection or implant. No need to stop the method. First a pregnancy test and the BP. Not with previous VTE, hypertension, migraine with aura, smoking at 35 or over, liver disease or breast cancer. TB medicine (rifampicin) and some antiepileptics weaken it.",
    "link": "#/drug/coc",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Combined pill: NEMF pregnancy category X. Pregnancy test first."},
     "breastfeeding": {"action": "warn", "text": "Combined pill: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: a medicine without hormones is advised in renal disease."}
    ],
    "sources": ["cdc-spr2024", "neml2025"]
   },
   {
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 250mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 g (4 tablets) 3 times a day on the heavy days, for up to 4 days", "calc": null},
    "note": "Copper IUD with heavy periods. Not with previous VTE or seizures, and not together with the pill (NEMF: care).",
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
    "sources": ["guide", "neml2025"]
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
  "noFirstLineVerdict": "Explain. The injection and the implant change the bleeding; it often gets less with time, and no period at all on the injection is harmless. Offer another method if she wants it.",
  "sources": ["cdc-spr2024", "guide", "murtagh-ch93"],
  "short": "Contraceptive-related bleeding",
  "weights": {"heavy-irregular-periods": 1.4},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "IUD threads; pus at the cervix"}
  ],
  "first": [],
  "avoid": null,
  "who": "fertile",
  "finds": [
   ["threads", 2],
   ["cervix-pus", 2]
  ]
 }
});
