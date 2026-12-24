OPD_DATA.add("ddx", {
 "lung-pressure": {
  "name": "High pressure in the lungs, or chronic mountain sickness",
  "page": "pulmonary-hypertension",
  "ask": [
   "Breathless on effort for months, with a clear chest and X-ray?",
   "A faint or chest pain on climbing? Swollen legs?",
   "Years at a high village, with headache, poor sleep, a dark red face and blue lips?",
   "COPD, old TB, a clot, a heart valve, loud snoring?"
  ],
  "exam": ["heart", "jvp-legs", "general", "chest", "hands"],
  "tests": [
   {"test": "ecg", "supports": "Right heart strain", "against": "Can be normal"},
   {"test": "echo", "supports": "Shows it", "against": ""},
   {
    "test": "cbc",
    "supports": "A very high Hb in someone who lives high: chronic mountain sickness",
    "against": ""
   },
   {"test": "cxr", "supports": "Wide vessels, large right heart", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "FUROSEMIDE",
    "formulation": "Furosemide 40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 to 40 mg (half to 1 tablet) each morning", "calc": null},
    "note": "For swollen legs. Check potassium and kidneys after 1 to 2 weeks.",
    "link": "#/drug/furosemide",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Furosemide in pregnancy: only for fluid on the lungs or heart failure, with the specialist."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "By mask, to keep the SpO₂ over 90%", "calc": null},
    "note": "With COPD aim for 88 to 92%.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer for an echocardiogram: now with a faint, this week with swollen legs. Treat what lies behind it. Mountain sickness of years: assess and live lower down if it can be done. Pregnancy is dangerous: talk about contraception.",
  "sources": ["guide", "murtagh-ch38"],
  "short": "High pressure in the lungs",
  "weights": {"breathlessness": 0.2, "dizziness": 0.2},
  "signs": ["dark red face", "plethoric", "plethora", "loud p2", "pulmonary hypertension", "chronic mountain sickness"],
  "look": [
   {"sys": "cvs", "text": "Loud second sound, full neck veins, swollen legs"},
   {"sys": "general", "text": "Blue lips, dark red face"}
  ],
  "first": [
   {"test": "ecg", "when": null},
   {"test": "echo", "when": null},
   {"test": "cbc", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["loud-p2", 3],
   ["rv-heave", 3],
   ["raised", 2],
   ["oedema", 2],
   ["plethora", 3],
   ["blue-lips", 2]
  ]
 }
});
