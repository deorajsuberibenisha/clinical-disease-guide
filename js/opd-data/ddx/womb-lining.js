OPD_DATA.add("ddx", {
 "womb-lining": {
  "name": "Endometrial polyp or hyperplasia",
  "page": "endometrial-hyperplasia",
  "ask": [
   "45 or over, with irregular, long or between-period bleeding?",
   "Overweight, diabetes, PCOS, or months without a period?",
   "Tamoxifen, or oestrogen alone?",
   "Endometrial or colorectal cancer in the family?",
   "Not better after 3 months of treatment?"
  ],
  "exam": ["general", "abdomen", "speculum", "bimanual"],
  "tests": [
   {"test": "pregnancy-test", "supports": "Everyone, first", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "A thick lining or a polyp",
    "against": "Before the menopause a thin lining does not rule it out"
   },
   {"test": "cervix-biopsy", "supports": "The sample of the lining gives the answer", "against": ""},
   {"test": "hb", "supports": "Everyone", "against": ""},
   {"test": "rbs", "supports": "Diabetes goes with it", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 250mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 g (4 tablets) 3 times a day on the heavy days, for up to 4 days", "calc": null},
    "note": "While she waits. Not with previous VTE or seizures, and not together with the pill (NEMF: care).",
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
    "formulary": "MEDROXYPROGESTERONE ACETATE",
    "formulation": "Medroxyprogesterone acetate 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day, only after the sample and as the gynaecologist writes", "calc": null},
    "note": "Hormones before the sample can hide a cancer. Not with liver disease, breast cancer or a past stroke or MI (NEMF).",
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
  "noFirstLineVerdict": "Refer to a gynaecologist for an ultrasound and a sample of the endometrium. No hormones before it.",
  "sources": ["guide", "jdwnrh-aub2024", "nice-ng88", "aafp-aub2019"],
  "short": "Endometrial polyp or hyperplasia",
  "weights": {"heavy-irregular-periods": 0.9},
  "signs": [
   "endometrial polyp",
   "uterine polyp",
   "endometrial hyperplasia",
   "thickened endometrium",
   "thick endometrium"
  ],
  "look": [
   {"sys": "general", "text": "Weight, BP"},
   {"sys": "abdomen", "text": "A polyp at the cervix"}
  ],
  "first": [],
  "avoid": null,
  "who": "f",
  "finds": [
   ["polyp", 2],
   ["womb-large", 1],
   ["overweight", 1]
  ]
 }
});
