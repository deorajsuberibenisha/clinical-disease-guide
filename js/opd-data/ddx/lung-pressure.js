OPD_DATA.add("ddx", {
 "lung-pressure": {
  "name": "Pulmonary hypertension or chronic mountain sickness",
  "page": "pulmonary-hypertension",
  "ask": [
   "Breathless on effort for months, with a clear chest and X-ray?",
   "Syncope or chest pain on climbing? Pedal oedema?",
   "Years at a high village, with headache, poor sleep, a plethoric face and central cyanosis?",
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
    "note": "For pedal oedema. Check potassium and kidneys after 1 to 2 weeks.",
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
  "noFirstLineVerdict": "Refer for an echocardiogram: now with syncope, this week with pedal oedema. Treat what lies behind it. Mountain sickness of years: assess and live lower down if it can be done. Pregnancy is dangerous: talk about contraception.",
  "sources": ["guide", "murtagh-ch38"],
  "short": "Pulmonary hypertension",
  "weights": {"breathlessness": 0.2, "dizziness": 0.2},
  "signs": ["dark red face", "plethoric", "plethora", "loud p2", "pulmonary hypertension", "chronic mountain sickness"],
  "look": [
   {"sys": "cvs", "text": "Loud second sound, raised JVP, pedal oedema"},
   {"sys": "general", "text": "Central cyanosis, plethoric face"}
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
