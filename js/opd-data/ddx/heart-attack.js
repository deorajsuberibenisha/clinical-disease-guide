OPD_DATA.add("ddx", {
 "heart-attack": {
  "name": "Acute coronary syndrome (myocardial infarction, unstable angina)",
  "page": "acs-adult",
  "ask": [
   "Tight, heavy or crushing for over 15 minutes, with sweating, breathlessness, vomiting or syncope?",
   "Into one or both arms, the jaw, neck, back or upper abdomen? Both arms makes it likelier.",
   "Over 40, diabetes, hypertension, smoking or chewed tobacco, renal disease, or an MI in the family?",
   "Diabetic, older or a woman? The pain may be slight, only in the stomach, or absent: breathless, weak, sick.",
   "Known angina that is new, worse, or comes at rest? The same emergency.",
   "Before a thrombolytic or anticoagulant: a stroke, bleeding, head injury or surgery lately? BP the same in both arms?"
  ],
  "exam": ["general", "heart", "chest", "jvp-legs"],
  "tests": [
   {
    "test": "ecg",
    "supports": "ST elevation or new changes; within 10 minutes, and repeat",
    "against": "One normal ECG does not exclude it"
   },
   {
    "test": "troponin",
    "supports": "Raised, or rising after 3 to 6 hours",
    "against": "One early normal result does not exclude it"
   },
   {"test": "rft", "supports": "Before the anticoagulant; potassium", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 300mg (Effervescent) tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "300 mg (1 tablet) at once, dissolved or chewed", "calc": null},
    "note": "Then bed rest and refer now (STG 2024).",
    "link": "#/drug/aspirin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 16},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 75mg enteric coated tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "300 mg (4 tablets of 75 mg) at once, chewed", "calc": null},
    "note": "Where the 300 mg tablet is not stocked. Then bed rest and refer now. From the next day, 75 mg once a day.",
    "link": "#/drug/aspirin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 16},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "ATORVASTATIN",
    "formulation": "Atorvastatin 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "80 mg (8 tablets of 10 mg) at once, then every evening", "calc": null},
    "note": "STG 2024 gives 40 to 80 mg. Not with active liver disease (NEMF).",
    "link": "#/drug/atorvastatin",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Atorvastatin: NEMF pregnancy category X."},
     "breastfeeding": {"action": "warn", "text": "Atorvastatin: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "ISOSORBIDE DINITRATE",
    "formulation": "Isosorbide dinitrate 5mg sublingual tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg under the tongue; repeat after 5 to 10 minutes, up to 3 times", "calc": null},
    "note": "For the pain. Only with a systolic BP over 90. Not within 1 to 2 days of sildenafil or tadalafil, and not with aortic stenosis.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Isosorbide dinitrate: NEMF pregnancy category C."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "If the pain goes on (STG 2024 gives 5 to 10 mg).",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg (2 mL) IV slowly", "calc": null},
    "note": "For vomiting, or with the morphine.",
    "link": "#/drug/metoclopramide",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Metoclopramide: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe renal impairment avoid metoclopramide or use small doses (more abnormal movements)."
     }
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "By mask, only if the SpO₂ is under 90%", "calc": null},
    "note": "STG 2024 gives it to everyone; ESC 2023 and this guide do not: extra oxygen does not help a normal SpO₂. In COPD aim for 88 to 92%.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "formulary": "CLOPIDOGREL",
    "formulation": "Clopidogrel 75mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "300 mg (4 tablets of 75 mg) once, then 75 mg once a day; from 76 years, 75 mg only if a thrombolytic is given",
     "calc": null
    },
    "note": "Once the ECG or the troponin shows an MI, and the BP in both arms has been compared. Not with bleeding.",
    "link": "#/drug/clopidogrel",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Clopidogrel: NEMF pregnancy category D; only with the cardiologist."},
     "breastfeeding": {"action": "warn", "text": "Clopidogrel: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: use clopidogrel with caution in renal impairment."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "TENECTEPLASE",
    "formulation": "Tenecteplase 50mg injection",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "One IV push over 5 to 10 seconds by weight: under 60 kg 30 mg; 60 to 69 kg 35 mg; 70 to 79 kg 40 mg; 80 to 89 kg 45 mg; 90 kg or more 50 mg. From 75 years, half of it",
     "calc": null
    },
    "note": "Only for ST elevation (or a new left bundle branch block with this story) within 12 hours, best within 3 (the NEMF says 6 hours), when a catheter laboratory is over 2 hours away. Ring the cardiologist, watch the rhythm, then transfer. Never with: any past intracranial haemorrhage; a stroke in 3 months; bleeding; possible aortic dissection; a head injury or major surgery in 3 weeks; BP over 180/110 (NEMF).",
    "link": "#/drug/tenecteplase",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Tenecteplase in pregnancy: only with the cardiologist and the obstetrician; a catheter is preferred (this guide)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "ENOXAPARIN",
    "formulation": "Enoxaparin 10mg/0.1mL injection (0.6mL) pre-filled syringe",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "1 mg/kg under the skin every 12 hours",
     "calc": {"mgPerKg": 1, "per": "dose", "roundTo": 5}
    },
    "note": "Once the MI is proven. With tenecteplase: under 75 years, 30 mg IV first; from 75 years, no IV dose and only 0.75 mg/kg each time. Stocked at RRH and NRH, and at district hospitals with specialists.",
    "link": "#/drug/enoxaparin",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Enoxaparin: the NEMF advises avoiding it in breastfeeding; ask the specialist."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "CrCl under 30: enoxaparin 1 mg/kg once a day, not twice (this guide's chapters; the NEMF also reduces the dose)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or other NSAID", "calc": null},
    "note": "They raise the risk of another MI. Stop any that the patient takes.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Lie them down, IV line, ECG, defibrillator near, and refer now. Ring the cardiologist while the ambulance is made ready.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch30", "murtagh-ch24"],
  "short": "Acute MI (ACS)",
  "weights": {
   "abdominal-pain": 0.8,
   "diarrhoea-vomiting": 0.4,
   "back-pain": 0.1,
   "joint-pain": 0.1,
   "chest-pain": 2.2,
   "breathlessness": 1.1,
   "dizziness": 0.7,
   "mouth": 0.4
  },
  "signs": [
   "st elevation",
   "st segment elevation",
   "stemi",
   "nstemi",
   "raised troponin",
   "troponin raised",
   "troponin positive",
   "positive troponin",
   "high troponin",
   "new lbbb"
  ],
  "look": [
   {"sys": "general", "text": "Sweating, grey, BP"},
   {"sys": "resp", "text": "Crackles at the bases"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Possible MI: lie them down, ECG if there is one, IV line, treat at once (see Treatment), defibrillator near, refer now",
   "words": [
    "st elevation",
    "st segment elevation",
    "stemi",
    "nstemi",
    "raised troponin",
    "troponin raised",
    "troponin positive",
    "positive troponin",
    "high troponin",
    "new lbbb"
   ],
   "all": [
    [
     "heavy",
     "heaviness",
     "tight",
     "tightness",
     "crushing",
     "squeezing",
     "constricting",
     "pressure",
     "like a weight",
     "left arm",
     "both arms",
     "right arm",
     "to the arm",
     "jaw",
     "radiating to neck",
     "left shoulder",
     "st changes",
     "st depression"
    ],
    [
     "sweating",
     "sweaty",
     "cold sweat",
     "cold sweats",
     "profuse sweating",
     "clammy",
     "diaphoresis",
     "vomiting",
     "vomited",
     "fainted",
     "fainting",
     "syncope",
     "collapsed",
     "collapse"
    ]
   ],
   "only": {
    "complaints": ["chest-pain", "breathlessness", "dizziness"],
    "words": [
     "st elevation",
     "st segment elevation",
     "stemi",
     "nstemi",
     "raised troponin",
     "troponin raised",
     "troponin positive",
     "positive troponin"
    ]
   },
   "more": [
    {
     "text": "Jaw or tooth pain with effort, sweating, breathlessness or chest or arm pain: possible MI. ECG now, treat at once (see Treatment), refer now",
     "only": {
      "complaints": ["mouth"]
     },
     "fromAge": 30,
     "all": [
      [
       "jaw pain",
       "pain in jaw",
       "pain in the jaw",
       "pain of jaw",
       "pain in lower jaw",
       "jaw ache",
       "jaw aching",
       "pain over jaw",
       "pain jaw",
       "clicking jaw",
       "jaw clicking",
       "jaw clicks",
       "clicking of jaw",
       "clicking in jaw",
       "jaw popping",
       "popping jaw",
       "tmj",
       "tmj pain",
       "tmj dysfunction",
       "tmd",
       "jaw joint pain",
       "pain on chewing",
       "pain while chewing",
       "jaw pain on chewing",
       "jaw stiff",
       "stiff jaw",
       "jaw stiffness",
       "grinding teeth",
       "grinds teeth",
       "teeth grinding",
       "bruxism",
       "jaw locked",
       "locked jaw",
       "jaw locking",
       "jaw stuck",
       "electric shock like pain in face",
       "shooting pain in jaw",
       "shooting pain in face",
       "facial pain",
       "pain in face",
       "face pain",
       "pain face",
       "pain over face",
       "pain on face",
       "one sided face pain",
       "toothache",
       "tooth ache",
       "teeth ache",
       "toothaches",
       "toothpain",
       "tooth pain",
       "teeth pain",
       "dental pain",
       "jaw",
       "jaws",
       "tooth",
       "teeth"
      ],
      [
       "on exertion",
       "on effort",
       "with effort",
       "on walking",
       "while walking",
       "walking uphill",
       "uphill",
       "climbing stairs",
       "sweating",
       "sweaty",
       "cold sweat",
       "breathless",
       "breathlessness",
       "shortness of breath",
       "chest pain",
       "chest tightness",
       "chest heaviness",
       "tight chest",
       "arm pain",
       "left arm pain",
       "pain in left arm",
       "left arm",
       "relieved by rest",
       "better with rest",
       "goes away on rest",
       "goes with rest",
       "fainted",
       "collapsed"
      ]
     ],
     "unless": [
      "fall",
      "fell",
      "fell down",
      "fall down",
      "a fall",
      "slipped",
      "slipped and fell",
      "tripped",
      "hit",
      "hit by",
      "hit on",
      "punched",
      "punch",
      "kicked",
      "injury",
      "injured",
      "trauma",
      "blow",
      "ball",
      "football",
      "hit by ball",
      "fight",
      "accident",
      "fell from bicycle",
      "fell from cycle",
      "fell at school",
      "stairs",
      "stone",
      "elbow",
      "rta",
      "assault",
      "assaulted",
      "beaten",
      "swollen face",
      "swelling of face",
      "swelling of the face",
      "swelling on face",
      "swelling on the face",
      "facial swelling",
      "face swelling",
      "face swollen",
      "face is swollen",
      "swollen cheek",
      "cheek swelling",
      "cheek swollen",
      "swelling of cheek",
      "swelling of the cheek",
      "after extraction",
      "after tooth extraction"
     ]
    },
    {
     "text": "Chest pain with pain in the jaw: possible MI. ECG now, lie them down, treat at once (see Treatment), refer now",
     "only": {
      "complaints": ["chest-pain"]
     },
     "words": ["jaw", "jaws", "jaw pain"],
     "unless": [
      "fall",
      "fell",
      "fell down",
      "fall down",
      "a fall",
      "slipped",
      "slipped and fell",
      "tripped",
      "hit",
      "hit by",
      "hit on",
      "punched",
      "punch",
      "kicked",
      "injury",
      "injured",
      "trauma",
      "blow",
      "ball",
      "football",
      "hit by ball",
      "fight",
      "accident",
      "fell from bicycle",
      "fell from cycle",
      "fell at school",
      "stairs",
      "stone",
      "elbow",
      "rta",
      "assault",
      "assaulted",
      "beaten"
     ]
    }
   ]
  },
  "fromAge": 40,
  "ageUp": {"from": 40, "add": 0.6},
  "finds": [
   ["clammy", 3],
   ["crackles-bases", 2],
   ["s3", 2],
   ["raised", 2],
   ["murmur-new", 2],
   ["slow", 1],
   ["irregular", 1],
   ["weak-fast", 1],
   ["very-ill", 1]
  ],
  "often": "do an ECG at once and repeat it; do not wait for signs"
 }
});
