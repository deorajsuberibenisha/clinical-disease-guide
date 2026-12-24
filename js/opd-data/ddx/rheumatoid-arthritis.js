OPD_DATA.add("ddx", {
 "rheumatoid-arthritis": {
  "name": "Rheumatoid arthritis",
  "page": "ra-adult",
  "ask": [
   "Over 6 weeks, small joints of both hands and feet, the same on both sides?",
   "Stiff for over half an hour in the morning?",
   "Joints soft and swollen to feel? Does a squeeze across the knuckles or the toes hurt?",
   "Tired, low fever, a relative with it, a smoker?",
   "Psoriasis, pitted nails, a whole finger or toe swollen? Psoriatic arthritis: refer the same way.",
   "Pregnant, or hoping to be? It decides the medicines."
  ],
  "exam": ["general", "joint", "msk", "skin", "eyes", "chest"],
  "tests": [
   {
    "test": "cbc",
    "supports": "High ESR, mild anaemia",
    "against": "Normal ESR and CRP in some: still refer swollen joints"
   },
   {"test": "crp", "supports": "High", "against": ""},
   {
    "test": "rheumatoid-factor",
    "supports": "Positive in about two thirds",
    "against": "Negative does not exclude it"
   },
   {"test": "anti-ccp", "supports": "Positive nearly settles it", "against": ""},
   {
    "test": "xray-joint",
    "supports": "Hands and feet: small bites out of the bone",
    "against": "Normal early: a baseline"
   },
   {"test": "hbsag", "supports": "Before the specialist's medicines, with hepatitis C", "against": ""},
   {"test": "cxr", "supports": "TB, before the specialist's medicines", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, while waiting for the specialist", "calc": null},
    "note": "It eases the pain and does not protect the joints. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 to 10 mg (1 to 2 tablets of 5 mg) each morning, for 3 months at most", "calc": null},
    "note": "A bridge, when they cannot manage at home or work. Only with the diagnosis clear, and infection and TB excluded.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; give the lowest dose that works."},
     "breastfeeding": {"action": "warn", "text": "Prednisolone passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METHOTREXATE",
    "formulation": "Methotrexate 2.5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "7.5 mg (3 tablets of 2.5 mg) ONCE A WEEK, on one named day", "calc": null},
    "note": "Started by the specialist, best within 3 months of the first swelling. NEVER every day: daily doses have killed. CBC, liver and kidney tests before, every 2 to 4 weeks for 3 months, then every 3 months. Not with co-trimoxazole, heavy alcohol, liver disease or an active infection. Stop it 3 months before a pregnancy.",
    "link": "#/drug/methotrexate",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Methotrexate: never in pregnancy; it harms the baby (NEMF)."},
     "breastfeeding": {"action": "hide", "text": "Methotrexate: the NEMF lists breastfeeding as a contraindication."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Methotrexate builds up in kidney impairment: a smaller dose, and the specialist decides."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Methotrexate: not with an eGFR under 30 (this guide's card; the NEMF lists kidney impairment as a contraindication)."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "FOLIC ACID",
    "formulation": "Folic acid 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg once a week, on another day than methotrexate", "calc": null},
    "note": "For everyone on methotrexate.",
    "link": "#/drug/folic_acid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once daily, while on the NSAID", "calc": null},
    "note": "Over 65, or on aspirin or a steroid.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer early: the joints are damaged in the first months, and early treatment saves them. Keep the joints moving; splints for bad days; no smoking.",
  "sources": ["stg2024", "guide", "neml2025", "murtagh-ch25"],
  "short": "Rheumatoid arthritis",
  "weights": {"joint-pain": 1.5, "fever": 0},
  "signs": ["rheumatoid", "swan neck", "ulnar deviation"],
  "look": [
   {"sys": "msk", "text": "Soft swelling of the knuckles and wrists; squeeze hurts"},
   {"sys": "skin", "text": "Nodules at the elbows; psoriasis, pitted nails"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "crp", "when": null},
   {"test": "rheumatoid-factor", "when": null},
   {"test": "xray-joint", "when": "both hands and feet"}
  ],
  "avoid": null,
  "finds": [
   ["swollen-small", 3],
   ["squeeze", 3],
   ["nodules-elbow", 2]
  ]
 }
});
