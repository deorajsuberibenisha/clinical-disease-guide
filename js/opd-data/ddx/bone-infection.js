OPD_DATA.add("ddx", {
 "bone-infection": {
  "name": "Osteomyelitis or pyomyositis",
  "page": "bonejoint-adult",
  "ask": [
   "Deep pain in one bone or in the thigh or buttock, with fever, and the joint itself moves?",
   "Muscle swollen, hard and very tender, skin normal at first (pyomyositis)?",
   "Diabetes with a foot ulcer, HIV, a furuncle, an open fracture or a plate before?",
   "A hole that lets out pus for months? Old bone infection.",
   "Hip held bent, sore on straightening? An abscess in the psoas."
  ],
  "exam": ["general", "joint", "skin", "limb", "abdomen", "back"],
  "tests": [
   {"test": "cbc", "supports": "High white cells and ESR", "against": ""},
   {"test": "crp", "supports": "High", "against": ""},
   {"test": "blood-culture", "supports": "Before the antibiotic", "against": ""},
   {
    "test": "xray-joint",
    "supports": "Changes after 10 to 14 days; a piece of necrotic bone later",
    "against": "Normal early: does not exclude it"
   },
   {"test": "ultrasound-abdomen", "supports": "Pus in the muscle or the psoas", "against": ""},
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "hiv-rapid", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV slowly, 6-hourly", "calc": null},
    "note": "After the blood cultures. Staphylococcus causes most of it. MRSA possible, or no better in 2 to 3 days: vancomycin at the referral hospital.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "1 g (1 vial) IV every 12 hours", "calc": null},
    "note": "The STG 2024 medicine for bone and muscle infection (1 g 12-hourly). Also for a diabetic foot or an enteric organism. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily", "calc": null},
    "note": "Where only the 250 mg vials are stocked (PHC and district hospitals): the first dose, then refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For pain and fever.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer urgently for drainage (STG 2024): pus does not go away with medicine alone. Then weeks of treatment.",
  "sources": ["stg2024", "guide"],
  "short": "Osteomyelitis or pyomyositis",
  "weights": {"joint-pain": 0.4, "fever": 1.3, "injury": 0.1},
  "signs": ["osteomyelitis", "pyomyositis"],
  "look": [
   {"sys": "msk", "text": "One bone very tender, or a hard, sore muscle; the joint moves"},
   {"sys": "skin", "text": "Ulcer or a hole with pus"}
  ],
  "first": [
   {
    "test": "cbc",
    "when": null,
    "needs": [
     "hot joint",
     "hot and swollen",
     "hot swollen",
     "hot and red",
     "red hot",
     "red and hot",
     "red and swollen",
     "swollen and red",
     "swollen and hot",
     "hot to touch",
     "fever",
     "febrile",
     "fvr",
     "temp",
     "high temp",
     "pyrexia",
     "puo",
     "fuo",
     "rigors",
     "chills",
     "cannot move",
     "cannot bend",
     "unable to move",
     "unable to bend",
     "boil",
     "boils",
     "abscess",
     "wound"
    ]
   },
   {
    "test": "blood-culture",
    "when": null,
    "needs": [
     "hot joint",
     "hot and swollen",
     "hot swollen",
     "hot and red",
     "red hot",
     "red and hot",
     "red and swollen",
     "swollen and red",
     "swollen and hot",
     "hot to touch",
     "fever",
     "febrile",
     "fvr",
     "temp",
     "high temp",
     "pyrexia",
     "puo",
     "fuo",
     "rigors",
     "chills",
     "cannot move",
     "cannot bend",
     "unable to move",
     "unable to bend",
     "boil",
     "boils",
     "abscess",
     "wound"
    ]
   },
   {"test": "xray-joint", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["bone-tender", 3],
   ["muscle-hard", 3],
   ["warm-joint", 1],
   ["wound", 2],
   ["toxic", 1]
  ]
 }
});
