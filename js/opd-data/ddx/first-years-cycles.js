OPD_DATA.add("ddx", {
 "first-years-cycles": {
  "name": "Cycles not yet settled (first years of periods)",
  "page": "heavy-menstrual-bleeding-adolescent",
  "ask": [
   "When was the first period? Within 3 years?",
   "Every 21 to 45 days, 7 days or less? Then it is normal at this age.",
   "Soaks a pad in 2 hours, or bleeds more than 7 days?",
   "Bruises, nose bleeds, or a family that bleeds?",
   "See her alone: sex, consent, pregnancy, school days lost?"
  ],
  "exam": ["general", "skin", "neck", "abdomen"],
  "tests": [
   {"test": "pregnancy-test", "supports": "Every girl who has periods, asked gently", "against": ""},
   {"test": "hb", "supports": "Everyone", "against": ""},
   {"test": "cbc", "supports": "Heavy since the first period, or bruises", "against": ""},
   {"test": "ferritin", "supports": "Tired, with a normal Hb", "against": ""},
   {"test": "tsh", "supports": "Goitre, or few periods", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day, until 3 months after the Hb is normal", "calc": null},
    "note": "When the Hb or ferritin is low. NEMF: twice a day in severe anaemia. The most common thing she needs. Not with tea or milk.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025", "obrien2018"]
   },
   {
    "formulary": "ETHINYLOESTRADIOL + LEVONORGESTREL",
    "formulation": "Ethinyloestradiol 0.03mg + Levonorgestrel 0.15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet once a day for 3 to 6 months", "calc": null},
    "note": "Only when it is heavy, long, or the Hb is low. First a pregnancy test and the BP. Not with a past clot, a high BP, migraine with aura, smoking at 35 or over, liver disease or breast cancer. TB medicine (rifampicin) and some fit medicines weaken it.",
    "link": "#/drug/coc",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Combined pill: NEMF pregnancy category X. Pregnancy test first."},
     "breastfeeding": {"action": "warn", "text": "Combined pill: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: a medicine without hormones is advised in kidney disease."}
    ],
    "sources": ["guide", "obrien2018", "neml2025"]
   },
   {
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 250mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 g (4 tablets) 3 times a day on the heavy days, for up to 4 days", "calc": null},
    "note": "In place of the pill. Not with a past clot or fits, and not together with the pill (NEMF: care).",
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
    "sources": ["guide", "obrien2018", "neml2025"]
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
    "formulary": "ETHINYLOESTRADIOL + LEVONORGESTREL",
    "formulation": "Ethinyloestradiol 0.03mg + Levonorgestrel 0.15mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {"text": "1 tablet 3 times a day for 7 days, then 1 a day for 3 weeks", "calc": null},
    "note": "Heavy bleeding that goes on, and not pregnant. 45 and over: ring a gynaecologist first. Expect nausea: with food. First a pregnancy test and the BP. Not with a past clot, a high BP, migraine with aura, smoking at 35 or over, liver disease or breast cancer. TB medicine (rifampicin) and some fit medicines weaken it.",
    "link": "#/drug/coc",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Combined pill: NEMF pregnancy category X. Pregnancy test first."},
     "breastfeeding": {"action": "warn", "text": "Combined pill: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: a medicine without hormones is advised in kidney disease."}
    ],
    "sources": ["msf-gynae", "aafp-aub2019", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Explain: cycles take up to 3 years to settle. A period diary, iron-rich food, and come back in 3 months. More than 7 days, a pad every 1 to 2 hours, or a low Hb: treat, and look for a bleeding disorder.",
  "sources": ["guide", "aafp-aub2019", "obrien2018", "murtagh-ch93"],
  "short": "Cycles not yet settled (first years)",
  "weights": {"heavy-irregular-periods": 1.5},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Bruises; acne; how far she has grown"}
  ],
  "first": [],
  "avoid": null,
  "against": [
   "bruises",
   "bruising",
   "easy bruising",
   "bruises easily",
   "bruise easily",
   "bleeding gums",
   "gum bleeding",
   "bleeding from gums",
   "bleeding from the gums",
   "bleeding from nose and gums",
   "nose bleeds",
   "nosebleeds",
   "nose bleeding",
   "bleeding from nose",
   "petechiae",
   "petechial rash",
   "purpura",
   "purple spots",
   "ecchymosis",
   "ecchymoses",
   "low platelets",
   "platelets low",
   "thrombocytopenia"
  ],
  "toAge": 19,
  "who": "f",
  "finds": [
   ["bruises", 2],
   ["acne", 1]
  ]
 }
});
