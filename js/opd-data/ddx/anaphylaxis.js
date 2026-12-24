OPD_DATA.add("ddx", {
 "anaphylaxis": {
  "name": "Anaphylaxis (severe allergy)",
  "page": "anaphylaxis-adult",
  "ask": [
   "Within minutes to 2 hours of a medicine, an injection, antivenom, food or a sting?",
   "Hives, itching, a swollen face or tongue, vomiting, a faint? The skin can look normal.",
   "Asthma, a beta-blocker or an ACE inhibitor? The attack is worse.",
   "Had one before?"
  ],
  "exam": ["general", "skin", "neck", "chest"],
  "tests": [
   {"test": "ecg", "supports": "A heart attack can come with it, or from it", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "0.5 mg (0.5 mL) into the outer thigh now, again every 5 minutes until better", "calc": null},
    "note": "Through the clothes if need be. This strength never goes into a vein. The NEMF repeats every 10 minutes.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Adrenaline in pregnancy: give it; the danger to the baby is the attack itself (NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "500 to 1,000 mL IV fast, and again while the BP is low", "calc": null},
    "note": "Several litres may be needed.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "15 L a minute by mask", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol respiratory 5mg/mL solution (15mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg (1 mL) by nebuliser", "calc": null},
    "note": "For a wheeze that stays after the thigh injection.",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg (5 ampoules, 5 mL) by nebuliser, with oxygen", "calc": null},
    "note": "For noisy breathing in, as well as the thigh injection, while help comes.",
    "link": "#/drug/adrenaline_neb",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Adrenaline in pregnancy: give it; the danger to the baby is the attack itself (NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "HYDROCORTISONE SODIUM SUCCINATE",
    "formulation": "Hydrocortisone sodium succinate 100mg/mL injection (2mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "200 mg IV once", "calc": null},
    "note": "Only with asthma or an attack that goes on. It does not stop a second attack (this guide). STG 2024: 100 mg for everyone.",
    "link": "#/drug/hydrocortisone_iv",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "formulary": "PROMETHAZINE",
    "formulation": "Promethazine hydrochloride 25mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg (0.4 mL) IM or slowly IV", "calc": null},
    "note": "For the itch only, once the BP is back: it lowers the BP and makes them drowsy.",
    "link": "#/drug/promethazine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Promethazine: the NEMF advises against it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day for a few days", "calc": null},
    "note": "For the itch, once they can swallow.",
    "link": "#/drug/cetirizine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Cetirizine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "The thigh injection first, everything else after it. Lay them flat with the legs up; sit them up if the breathing is worse; on the left side if pregnant. Watch for 6 to 12 hours, as it can come back. Write the cause on the card and in the notes.",
  "sources": ["stg2024", "guide", "neml2025"],
  "short": "Anaphylaxis",
  "weights": {"breathlessness": 0.5, "rash-itch": 0.5, "snake-bite": 0.3, "animal-bite": 0.3},
  "signs": [
   "anaphylaxis",
   "anaphylactic",
   "hives",
   "urticaria",
   "stung",
   "bee sting",
   "wasp sting",
   "hornet sting",
   "swollen lips",
   "lips swollen",
   "lip swelling",
   "swelling of lips",
   "swelling of the lips"
  ],
  "look": [
   {"sys": "skin", "text": "Hives, swollen face, lips, tongue"},
   {"sys": "general", "text": "Low BP, fast pulse"},
   {"sys": "resp", "text": "Wheeze, or noise on breathing in"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Possible anaphylaxis: the injection into the outer thigh now (see Treatment), again after 5 minutes. Lie flat with the legs up, or sit up if breathing is the trouble; oxygen, IV fluid fast, refer",
   "words": ["anaphylaxis", "anaphylactic"],
   "all": [
    [
     "breathless",
     "breathlessness",
     "shortness of breath",
     "short of breath",
     "sob",
     "difficulty breathing",
     "difficulty in breathing",
     "dyspnoea",
     "dyspnea",
     "hypotension",
     "hypotensive",
     "low bp",
     "bp low",
     "bp falling",
     "in shock",
     "bp 50",
     "bp 60",
     "bp 70",
     "bp 80",
     "wheeze",
     "wheezing",
     "stridor",
     "noisy breathing",
     "fainted",
     "collapsed",
     "choking"
    ],
    [
     "hives",
     "urticaria",
     "itching all over",
     "swollen lips",
     "lips swollen",
     "lip swelling",
     "swelling of lips",
     "swelling of the lips",
     "swollen tongue",
     "tongue swelling",
     "swelling of tongue",
     "swelling of the tongue",
     "welts",
     "bee sting",
     "stung",
     "wasp sting",
     "hornet sting",
     "after an injection",
     "after injection",
     "after antivenom"
    ]
   ],
   "only": {
    "complaints": ["breathlessness", "rash-itch"]
   },
   "more": [
    {
     "text": "Swollen tongue or throat, or a hoarse voice, with hives or a sting: anaphylaxis. The injection into the outer thigh now (see Treatment), again after 5 minutes; sit them up if that helps the breathing; oxygen, refer now",
     "words": ["anaphylactic shock"],
     "only": {
      "complaints": ["rash-itch"]
     },
     "all": [
      [
       "swollen tongue",
       "tongue swelling",
       "tongue swollen",
       "swelling of tongue",
       "swelling of the tongue",
       "throat swelling",
       "swelling of throat",
       "tight throat",
       "throat tightness",
       "throat closing",
       "hoarse",
       "hoarse voice",
       "voice change",
       "choking"
      ],
      [
       "hives",
       "urticaria",
       "urticria",
       "wheals",
       "welts",
       "itching all over",
       "rash",
       "swollen lips",
       "lips swollen",
       "lip swelling",
       "swelling of lips",
       "swelling of the lips",
       "stung",
       "sting",
       "stings",
       "bee sting",
       "bee stings",
       "wasp sting",
       "wasp stings",
       "hornet sting",
       "hornet stings",
       "after eating",
       "after food",
       "after an injection",
       "after injection",
       "after medicine"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["hives", 3],
   ["swollen-lips", 3],
   ["wheeze", 2],
   ["stridor", 2],
   ["weak-fast", 2],
   ["tongue-swollen", 2],
   ["wheals", 2]
  ]
 }
});
