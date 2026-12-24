OPD_DATA.add("ddx", {
 "hape": {
  "name": "Water in the lungs from altitude (HAPE)",
  "page": "altitude-adult",
  "ask": [
   "Up above 2,500 m in the last 1 to 5 days, or back home to a high village after weeks in the plains?",
   "Tight chest, dry cough, breathless at rest, worse at night? Then froth or pink sputum.",
   "Much slower than the others on the climb?",
   "A headache, unsteady or confused: the brain is swelling too.",
   "Had it before?"
  ],
  "exam": ["general", "chest", "heart", "cns"],
  "tests": [
   {"test": "cxr", "supports": "Patchy shadows, normal heart size", "against": "Do not wait for it"},
   {"test": "ecg", "supports": "", "against": "A heart attack also comes at altitude"}
  ],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "By mask, to keep the SpO₂ over 90%", "calc": null},
    "note": "Go down 300 to 1,000 m now, carried if possible: walking makes it worse. Keep them warm. Oxygen alone can save a life when the road is closed.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "NIFEDIPINE",
    "formulation": "Nifedipine 20mg sustained release tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "20 mg (1 sustained-release tablet) every 8 hours", "calc": null},
    "note": "When descent or oxygen is delayed. Swallow whole. Not with a low BP.",
    "link": "#/drug/nifedipine",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Nifedipine: NEMF pregnancy category C."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "8 mg (2 mL) once, then 4 mg every 6 hours", "calc": null},
    "note": "Only if also confused or unsteady.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Dexamethasone: the NEMF advises avoiding it in breastfeeding; this guide's card calls it compatible."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "FUROSEMIDE",
    "formulation": "Furosemide 40mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No water tablet or injection", "calc": null},
    "note": "They are already dry; this is not heart failure.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Go down 300 to 1,000 m now, carried if possible, and refer.",
  "sources": ["stg2024", "guide"],
  "short": "Altitude: water in the lungs",
  "weights": {"chest-pain": 0.3, "breathlessness": 0.3},
  "signs": ["hape"],
  "look": [
   {"sys": "resp", "text": "Crackles, breathless at rest, SpO₂"},
   {"sys": "cns", "text": "Unsteady or confused"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Water in the lungs from altitude: oxygen, keep them warm, and go down 300 to 1,000 m now, carried if possible",
   "words": ["hape"],
   "all": [
    [
     "altitude",
     "high altitude",
     "laya",
     "lunana",
     "lingshi",
     "merak",
     "sakteng",
     "gasa",
     "trek",
     "trekking",
     "base camp",
     "high camp",
     "high pass",
     "snowman",
     "jomolhari"
    ],
    [
     "breathless at rest",
     "breathless on rest",
     "short of breath at rest",
     "froth",
     "frothy",
     "frothy sputum",
     "pink sputum",
     "blue lips",
     "cyanosis",
     "cannot lie flat",
     "low spo2",
     "spo2 low"
    ]
   ],
   "only": {
    "complaints": ["chest-pain", "breathlessness"]
   },
   "settled": ["lives at", "lives in", "living at", "living in", "resident of", "highlander", "yak herder"]
  },
  "finds": [
   ["crackles-bases", 3],
   ["rest-breathless", 3],
   ["blue-lips", 2],
   ["unsteady", 1],
   ["confused", 1]
  ]
 }
});
