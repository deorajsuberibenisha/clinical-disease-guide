OPD_DATA.add("ddx", {
 "pid": {
  "name": "Pelvic inflammatory disease (PID)",
  "page": "pid-adult",
  "ask": [
   "Lower pain on both sides, with discharge, dyspareunia, or intermenstrual bleeding?",
   "A new partner, or a partner with discharge or burning urine?",
   "Recent delivery, abortion or IUD insertion?",
   "Fever, vomiting, or one-sided severe pain (an abscess)?",
   "Could she be pregnant?"
  ],
  "exam": ["general", "abdomen", "bimanual"],
  "tests": [
   {"test": "pregnancy-test", "supports": "Before treating: an ectopic looks the same", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "A tubo-ovarian abscess",
    "against": "A normal scan does not exclude PID"
   },
   {"test": "cbc", "supports": "High WBC", "against": "Normal does not exclude it"},
   {"test": "urine-re", "supports": "Excludes a UTI", "against": ""},
   {"test": "hiv-rapid", "supports": "Offer it, with syphilis serology", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {"text": "1 g (4 vials of 250 mg) deep IM once", "calc": null},
    "note": "With doxycycline and metronidazole. Treat on suspicion: waiting risks infertility. STG 2024 has no PID regimen; this is from this guide's PID chapter, which gives 500 mg. 1 g is the gonorrhoea dose of WHO 2024, as for cervicitis. Pregnant: admit or refer instead.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {"text": "100 mg twice daily for 14 days", "calc": null},
    "note": "With the ceftriaxone and metronidazole. Treat the partner; no sex until both have finished.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg twice daily for 14 days", "calc": null},
    "note": "The chapter's dose is 500 mg; the tablet here is 400 mg. No alcohol with it.",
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
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, when needed", "calc": null},
    "note": "For pain, once the pregnancy test is negative. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "murtagh-ch94"],
  "short": "Pelvic inflammatory disease (PID)",
  "weights": {
   "abdominal-pain": 1.2,
   "fever": 1,
   "urine-symptoms": 0.6,
   "back-pain": 0.5,
   "vaginal-discharge": 1.2,
   "heavy-irregular-periods": 0.7
  },
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Tender on both lower sides; cervical motion tenderness, discharge"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Lower abdominal pain with fever, vomiting, a mass or pregnancy: possible severe PID or an abscess. Admit: IV fluids, IV antibiotics, ultrasound, gynaecologist",
   "words": ["severe pid", "tubo ovarian abscess"],
   "all": [
    [
     "lower abdominal pain",
     "low abdominal pain",
     "lower belly pain",
     "low belly pain",
     "lower abdomen pain",
     "pain lower abdomen",
     "pain in lower abdomen",
     "pain in the lower abdomen",
     "pain low down",
     "pelvic pain",
     "suprapubic pain",
     "abdominal pain",
     "pain abdomen",
     "belly pain",
     "lower abdominal tenderness",
     "adnexal tenderness",
     "cervical motion tenderness",
     "pain on moving the cervix",
     "cervical excitation"
    ],
    [
     "fever",
     "febrile",
     "fvr",
     "temp",
     "high temp",
     "pyrexia",
     "puo",
     "fuo",
     "adnexal mass",
     "pelvic mass",
     "mass at the side of the womb",
     "tubo ovarian abscess",
     "tubo ovarian mass",
     "toa",
     "pelvic abscess",
     "confused",
     "confusion",
     "drowsy",
     "drowsiness",
     "hypotension",
     "hypotensive",
     "low bp",
     "bp low",
     "in shock",
     "shock",
     "collapse",
     "collapsed",
     "cold extremities",
     "cold peripheries",
     "fast breathing",
     "tachypnoea",
     "septic",
     "sepsis",
     "rigors",
     "chills",
     "vomiting",
     "vomited",
     "pregnant",
     "iucd",
     "guarding",
     "rebound"
    ]
   ],
   "sex": "f",
   "only": {
    "complaints": ["vaginal-discharge"]
   }
  },
  "who": "f",
  "finds": [
   ["both-sides-low", 3],
   ["cmt", 3],
   ["sides-tender", 3],
   ["cervix-pus", 2],
   ["side-mass", 1]
  ]
 }
});
