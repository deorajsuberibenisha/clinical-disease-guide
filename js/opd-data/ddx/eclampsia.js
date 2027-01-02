OPD_DATA.add("ddx", {
 "eclampsia": {
  "name": "Eclampsia",
  "page": "preeclampsia-preg",
  "who": "fertile",
  "ask": [
   "How many weeks pregnant, or how many days since the birth (up to 6 weeks)?",
   "Headache, blurred vision or upper abdominal pain before it?",
   "BP and urine protein at the last visit? Epilepsy before this pregnancy?"
  ],
  "exam": ["general", "cns", "motor", "fundi", "abdomen"],
  "tests": [
   {"test": "urine-re", "supports": "Protein: helps, but its absence does not exclude it", "against": ""},
   {"test": "rbs", "supports": "Hypoglycaemia as another cause", "against": ""},
   {"test": "cbc", "supports": "Low platelets", "against": ""},
   {"test": "lft", "supports": "High enzymes", "against": ""},
   {"test": "rft", "supports": "High creatinine", "against": ""},
   {"test": "ct-head", "supports": "Hemiparesis, or not awake after the treatment", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MAGNESIUM SULPHATE",
    "formulation": "Magnesium sulphate 50% injection (2mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "First dose: 4 g IV over at least 5 minutes (4 ampoules, 8 mL, mixed with 12 mL sterile water). Then at once 10 g IM: 5 g (5 ampoules, 10 mL) deep in each buttock, with 1 mL of 2% lidocaine in each syringe",
     "calc": null
    },
    "note": "The way of the STG: for a small hospital and for the journey. Then 5 g IM every 4 hours, in the other buttock each time, until 24 hours after the last seizure or the birth, whichever is later. Before each dose: knee jerk there, 16 breaths a minute or more, urine over 100 mL in 4 hours. Not with myasthenia gravis or heart block: phone first.",
    "link": "#/drug/mgso4_obs",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Magnesium builds up in renal impairment: give the first dose, then ask before the next. NEMF: at most 20 g in 48 hours."
     }
    ],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "MAGNESIUM SULPHATE",
    "formulation": "Magnesium sulphate 50% injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "With a pump: the same 4 g IV over 5 to 15 minutes, then 1 g an hour by infusion, until 24 hours after the last seizure or the birth, whichever is later",
     "calc": null
    },
    "note": "Instead of the IM doses, not with them. Check knee jerk, breathing and urine every hour. Not with myasthenia gravis or heart block: phone first.",
    "link": "#/drug/mgso4_obs",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Magnesium builds up in renal impairment: give the first dose, then ask before the next. NEMF: at most 20 g in 48 hours."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "MAGNESIUM SULPHATE",
    "formulation": "Magnesium sulphate 50% injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Another seizure 15 minutes or more after the first dose: 2 g IV over 5 minutes (4 mL mixed with 6 mL sterile water)",
     "calc": null
    },
    "note": "First check: knee jerk there, 16 breaths a minute or more.",
    "link": "#/drug/mgso4_obs",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Magnesium builds up in renal impairment: give the first dose, then ask before the next. NEMF: at most 20 g in 48 hours."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Only where there is no magnesium (PHC): 10 mg (2 mL) IV slowly over 2 to 5 minutes, or the same into the rectum",
     "calc": null
    },
    "note": "Then refer at once to a hospital with magnesium. Bag and mask at hand. Tell them what was given: the newborn may breathe poorly.",
    "link": "#/drug/diazepam",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diazepam: NEMF pregnancy category D. Only when there is no magnesium."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["msf-eclampsia", "neml2025"]
   },
   {
    "formulary": "HYDRALAZINE",
    "formulation": "Hydralazine 20mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Upper BP 160 or more, or lower BP 110 or more: 5 mg (0.25 mL, a quarter of the ampoule, diluted to 10 mL with saline, never dextrose) IV over 2 to 4 minutes; again every 20 to 30 minutes if it is still high, 20 mg at most in all",
     "calc": null
    },
    "note": "Stocked from the PHC up. Aim for about 140/90, not lower: a sudden fall harms the baby.",
    "link": "#/drug/hydralazine_iv",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: hydralazine, smaller doses in severe renal impairment; wait the full 30 minutes before the next."
     }
    ],
    "sources": ["neml2025", "guide", "msf-hydralazine"]
   },
   {
    "formulary": "LABETALOL",
    "formulation": "Labetalol 5mg/mL injection (20mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Or: 20 mg (4 mL) IV over 2 minutes; BP again after 30 minutes; if it is still high 40 mg (8 mL), then 80 mg (16 mL), then 80 mg once more: never over 80 mg in one dose, 220 mg at most in all",
     "calc": null
    },
    "note": "Not with asthma, bradycardia, heart block or heart failure (NEMF).",
    "link": "#/drug/labetalol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "CALCIUM GLUCONATE",
    "formulation": "Calcium gluconate 100mg/mL injection (10mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Too much magnesium (knee jerk gone, slow breathing): stop it, and 1 g (10 mL) IV slowly over 10 minutes",
     "calc": null
    },
    "note": "Help the breathing with a bag and mask. On digoxin: more slowly, with an ECG.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Magnesium is stocked from the district hospital. Here: on the left side, oxygen, stop the seizure, bring the BP down, phone and refer now.",
  "sources": ["stg2024", "neml2025", "guide", "msf-eclampsia"],
  "short": "Eclampsia",
  "weights": {"fits": 0.5},
  "signs": ["eclamptic"],
  "look": [
   {"sys": "general", "text": "BP 140/90 or more, though it can be lower; swollen face and hands"},
   {"sys": "cns", "text": "Brisk knee jerks; not weak on one side"},
   {"sys": "abdomen", "text": "Size of the womb, the baby's heart, a hard painful womb"}
  ],
  "first": [
   {"test": "urine-re", "when": "protein"},
   {"test": "rbs", "when": null},
   {"test": "cbc", "when": null},
   {"test": "rft", "when": null}
  ],
  "avoid": "Plain diazepam where there is magnesium; leaving her on her back; waiting for the urine result",
  "act": {
   "text": "Pregnant from 20 weeks, or within 6 weeks of a birth, and a seizure: eclampsia until excluded. On the left side, oxygen, BP, RBS, treat now (see Treatment), phone, refer now",
   "words": ["noweclampsia"],
   "ticked": true,
   "all": [
    [
     "seizure",
     "seizures",
     "siezure",
     "siezures",
     "convultion",
     "convultions",
     "fiting",
     "ceizure",
     "ceizures",
     "convulsive episode",
     "convulsive episodes",
     "convulsion",
     "convulsions",
     "convulsed",
     "convulsing",
     "fit",
     "fits",
     "a fit",
     "had fit",
     "had a fit",
     "had fits",
     "fitting",
     "gtcs",
     "epileptic fit",
     "epileptic attack",
     "status epilepticus",
     "jerking of limbs",
     "jerking of all limbs",
     "jerking of all four limbs",
     "jerking of arms and legs",
     "jerking of hands and legs",
     "jerking of body",
     "jerking of whole body",
     "jerky movements",
     "jerking movements",
     "body was jerking",
     "jerking all over",
     "tonic clonic",
     "uprolling of eyes",
     "up rolling of eyes",
     "uprolled eyes",
     "eyes rolled up",
     "rolling up of eyes",
     "abnormal body movements",
     "abnormal body movement",
     "frothing from mouth",
     "frothing from the mouth",
     "froth from mouth",
     "shaking of whole body",
     "whole body shaking",
     "longseizure",
     "having a fit",
     "having a seizure",
     "having seizure",
     "tongue bite",
     "jerking",
     "jerks",
     "fiting",
     "convulsive episode",
     "ceizure"
    ],
    [
     "pregnant",
     "in pregnancy",
     "during pregnancy",
     "late pregnancy",
     "term pregnancy",
     "gestation",
     "weeks pregnant",
     "months pregnant",
     "laterpregnancy",
     "gravid",
     "antenatal",
     "anc",
     "edd",
     "primi",
     "primigravida",
     "in labour",
     "during labour",
     "labour pain",
     "labour pains",
     "in labor",
     "during labor",
     "labor pain",
     "labor pains",
     "expecting",
     "nowpih",
     "farbyperiod",
     "recentbirth",
     "after a birth"
    ]
   ],
   "unless": [
    "get pregnant",
    "getting pregnant",
    "become pregnant",
    "becoming pregnant",
    "planning pregnancy",
    "planning a pregnancy",
    "trying to conceive",
    "wants to conceive",
    "not pregnant",
    "pregnancy test negative",
    "negative pregnancy test",
    "upt negative",
    "upt neg",
    "earlypregnancy",
    "refillonly",
    "sister pregnant",
    "sister is pregnant",
    "wife pregnant",
    "wife is pregnant",
    "mother pregnant",
    "mother is pregnant",
    "daughter pregnant",
    "daughter is pregnant",
    "friend pregnant",
    "friend is pregnant",
    "depo",
    "on depo",
    "menopause",
    "pcos"
   ]
  },
  "finds": [
   ["reflex-brisk", 1],
   ["oedema", 1]
  ],
  "often": "the BP is raised, and there is no weakness of one side"
 }
});
