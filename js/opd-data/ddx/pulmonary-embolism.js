OPD_DATA.add("ddx", {
 "pulmonary-embolism": {
  "name": "Pulmonary embolism (PE)",
  "page": "vte-adult",
  "ask": [
   "Sudden breathlessness, pain on breathing in, haemoptysis, or syncope?",
   "One leg swollen or sore? Previous VTE?",
   "In the last 4 weeks: an operation, a plaster, days in bed, a very long drive or flight?",
   "Pregnant, or a birth in the last 6 weeks? The pill? Cancer?",
   "A low SpO₂ or tachycardia with a clear chest and a clear X-ray? Think of it.",
   "Before an anticoagulant: bleeding, a stroke, surgery in the last days?"
  ],
  "exam": ["general", "chest", "heart", "jvp-legs", "calves"],
  "tests": [
   {"test": "ecg", "supports": "Tachycardia; strain of the right heart", "against": "Normal does not exclude it"},
   {"test": "cxr", "supports": "Often clear", "against": "Shows another cause"},
   {"test": "leg-ultrasound", "supports": "A DVT: treat", "against": "A normal leg does not exclude it"},
   {"test": "d-dimer", "supports": "", "against": "Normal excludes it only when it was unlikely"},
   {"test": "ct-lungs", "supports": "Shows it", "against": "Normal makes it very unlikely"},
   {"test": "rft", "supports": "Before the anticoagulant", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ENOXAPARIN",
    "formulation": "Enoxaparin 10mg/0.1mL injection (0.6mL) pre-filled syringe",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "1 mg/kg under the skin every 12 hours",
     "calc": {"mgPerKg": 1, "per": "dose", "roundTo": 5}
    },
    "note": "Start before the scan if it will take over 4 hours. The NEMF gives 1.5 mg/kg once a day. The choice in pregnancy. Stocked at RRH and NRH, and at district hospitals with specialists.",
    "link": "#/drug/enoxaparin",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Enoxaparin: the NEMF advises avoiding it in breastfeeding; ask the specialist."
     },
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
    "formulary": "APIXABAN",
    "formulation": "Apixaban 2.5mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "10 mg (4 tablets of 2.5 mg) twice a day for 7 days, then 5 mg (2 tablets) twice a day",
     "calc": null
    },
    "note": "For at least 3 months. Not with bleeding, a metal heart valve or bad liver disease (NEMF). Stocked at RRH and NRH.",
    "link": "#/drug/apixaban",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Apixaban: not in pregnancy; enoxaparin instead (this guide's clot chapter)."
     },
     "breastfeeding": {"action": "warn", "text": "Apixaban: no good data in breastfeeding; ask the specialist."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "Apixaban builds up in poor renal function: ask the specialist."},
     {"belowCrcl": 15, "action": "hide", "text": "Apixaban: not with a CrCl under 15."}
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "By mask, to keep the SpO₂ over 90%", "calc": null},
    "note": "In COPD aim for 88 to 92%.",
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
    "note": "For the pain. No NSAID with an anticoagulant.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "HEPARIN (Unfractionated)",
    "formulation": "Heparin 5000 IU/mL injection (5mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "80 units/kg IV at once, then 18 units/kg an hour", "calc": null},
    "note": "In shock, or with a CrCl under 15. APTT every 4 to 6 hours. Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ALTEPLASE",
    "formulation": "Alteplase 50mg powder for injection vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "100 mg (2 vials) IV over 2 hours", "calc": null},
    "note": "Only in shock from the embolism, by the specialist. Not with a recent stroke, head injury or bleeding. Stocked at RRH and NRH.",
    "link": "#/drug/alteplase",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Alteplase: NEMF pregnancy category C; only to save the mother's life."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "No anticoagulant is stocked here: oxygen, an IV line, no walking about, and refer now.",
  "sources": ["guide", "neml2025", "murtagh-ch30"],
  "short": "Pulmonary embolism",
  "weights": {"chest-pain": 0.9, "breathlessness": 1.1, "dizziness": 0.3},
  "signs": [
   "pulmonary embolism",
   "dvt",
   "swollen calf",
   "calf swelling",
   "swollen left calf",
   "swollen right calf",
   "one leg swollen",
   "one swollen leg"
  ],
  "look": [
   {"sys": "general", "text": "SpO₂, pulse, breathing rate"},
   {"sys": "msk", "text": "One calf bigger or sore"}
  ],
  "first": [
   {"test": "leg-ultrasound", "when": null},
   {"test": "ct-lungs", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Possible pulmonary embolism: oxygen if low, IV line, no walking about, start the anticoagulant now if the scan is hours away (see Treatment), refer now",
   "words": ["pulmonary embolism"],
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
     "fainted",
     "syncope",
     "collapsed",
     "coughing blood",
     "coughed blood",
     "haemoptysis",
     "hemoptysis",
     "low spo2",
     "spo2 low"
    ],
    [
     "swollen calf",
     "calf swelling",
     "calf swollen",
     "swollen left calf",
     "swollen right calf",
     "calf pain",
     "one leg swollen",
     "one swollen leg",
     "left leg swollen",
     "right leg swollen",
     "swollen left leg",
     "swollen right leg",
     "dvt",
     "recent surgery",
     "recent operation",
     "operated last week",
     "operated recently",
     "post op",
     "post operative",
     "bed rest",
     "bedridden",
     "plaster cast",
     "delivered",
     "postpartum",
     "gave birth",
     "caesarean",
     "lscs"
    ]
   ],
   "only": {
    "complaints": ["chest-pain", "breathlessness", "dizziness", "fits"]
   }
  },
  "finds": [
   ["one-calf", 3],
   ["fast", 2],
   ["clear-breathless", 3],
   ["pleural-rub", 2],
   ["loud-p2", 2],
   ["raised", 1]
  ],
  "often": "a clear chest in a breathless patient is a clue; check SpO₂"
 }
});
