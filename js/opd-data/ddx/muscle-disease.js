OPD_DATA.add("ddx", {
 "muscle-disease": {
  "name": "Myositis or myopathy",
  "page": "myositis-adult",
  "ask": [
   "Trouble with stairs, squatting, combing the hair; sensation normal?",
   "Statin, steroid, chloroquine, colchicine, alcohol?",
   "Purple eyelids, rash on the knuckles?",
   "Thyroid, low vitamin D, low potassium?",
   "Dysphagia, dark urine? Refer today."
  ],
  "exam": ["general", "motor", "leg-nerves", "gait", "skin", "neck"],
  "tests": [
   {"test": "ck", "supports": "High in myositis", "against": "Normal: steroid, thyroid"},
   {"test": "rft", "supports": "Potassium", "against": ""},
   {"test": "tsh", "supports": "", "against": ""},
   {"test": "calcium", "supports": "", "against": ""},
   {"test": "urine-re", "supports": "Blood without red cells: muscle", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ATORVASTATIN",
    "formulation": "Atorvastatin 10mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "Stop the statin while the cause is looked for", "calc": null},
    "note": "CK and strength again after 4 weeks.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Check potassium, thyroid and CK first. A high CK with weakness: physician, for a biopsy and a steroid led by the hospital. Do not stop a long steroid suddenly.",
  "sources": ["guide", "murtagh-ch57"],
  "short": "Myositis or myopathy",
  "weights": {"limb-weakness": 0.8},
  "signs": ["myositis", "polymyositis", "dermatomyositis", "myopathy", "gottron", "heliotrope rash"],
  "look": [
   {"sys": "msk", "text": "Rise from squatting, arms over the head; myalgia"},
   {"sys": "skin", "text": "Purple eyelids, scaly knuckles"},
   {"sys": "nodes", "text": "Thyroid"}
  ],
  "first": [
   {"test": "ck", "when": null},
   {"test": "rft", "when": null},
   {"test": "tsh", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["proximal", 3],
   ["climbing", 3],
   ["waddling", 3],
   ["bulbar", 1]
  ]
 }
});
