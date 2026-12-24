OPD_DATA.add("ddx", {
 "heart-failure": {
  "name": "Heart failure",
  "page": "hf-adult",
  "ask": [
   "Breathless on effort, on lying flat, or waking at night gasping?",
   "Swollen legs, weight up in days, very tired?",
   "High BP, a heart attack, valve disease, a birth in the last 5 months, heavy ara?",
   "What tipped it over: tablets missed, salt, an NSAID, an infection, a fast heart, a heart attack?",
   "Pink froth, cannot speak in sentences: water on the lungs. Sit them up and treat now."
  ],
  "exam": ["general", "heart", "jvp-legs", "chest", "abdomen"],
  "tests": [
   {"test": "cxr", "supports": "Large heart, fluid in the lungs", "against": ""},
   {
    "test": "ecg",
    "supports": "Old or new heart attack, fast AF",
    "against": "A fully normal ECG makes it unlikely"
   },
   {"test": "echo", "supports": "How well it pumps, and the valves", "against": ""},
   {"test": "rft", "supports": "Before and after enalapril", "against": ""},
   {"test": "cbc", "supports": "Anaemia makes it worse", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "FUROSEMIDE",
    "formulation": "Furosemide 10mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "40 mg (4 mL) IV slowly at once, then 40 mg once a day", "calc": null},
    "note": "Sit them up, legs down (STG 2024). Then refer.",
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
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "FUROSEMIDE",
    "formulation": "Furosemide 40mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "40 mg (1 tablet) each morning", "calc": null},
    "note": "When not breathless at rest. Check potassium and kidneys after 1 to 2 weeks.",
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
    "sources": ["stg2024", "guide", "neml2025"]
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
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "ISOSORBIDE DINITRATE",
    "formulation": "Isosorbide dinitrate 5mg sublingual tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg under the tongue; repeat after 5 to 10 minutes, up to 3 times", "calc": null},
    "note": "Water on the lungs with a systolic BP over 110. Not within 1 to 2 days of sildenafil, and not with a tight aortic valve.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Isosorbide dinitrate: NEMF pregnancy category C."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ENALAPRIL",
    "formulation": "Enalapril 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "2.5 mg (half a tablet) twice a day, doubled every 2 to 4 weeks up to 10 to 20 mg twice a day",
     "calc": null
    },
    "note": "Once stable, after the echo. Check potassium and creatinine 1 to 2 weeks after each step. Not after a swollen face or tongue from one before.",
    "link": "#/drug/enalapril",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Enalapril: the NEMF lists pregnancy as a contraindication."},
     "breastfeeding": {"action": "warn", "text": "Enalapril: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: CrCl under 30, start with 2.5 mg once a day."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METOPROLOL SUCCINATE",
    "formulation": "Metoprolol succinate 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "12.5 to 25 mg (half to 1 tablet) once a day, doubled every 2 weeks up to 200 mg", "calc": null},
    "note": "Only once the lungs and legs are dry. Not with asthma, a pulse under 50, heart block or a wet, failing heart (NEMF).",
    "link": "#/drug/metoprolol",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Metoprolol: NEMF pregnancy category C; ask the specialist."},
     "breastfeeding": {"action": "warn", "text": "Metoprolol passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide", "stg2024"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or other NSAID", "calc": null},
    "note": "They hold salt and water and bring the failure back.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Sit them up with the legs down, give oxygen if the SpO₂ is under 90%, and refer now.",
  "sources": ["stg2024", "guide", "neml2025", "murtagh-ch30"],
  "short": "Heart failure",
  "weights": {"chest-pain": 0.6, "breathlessness": 1.8},
  "signs": ["orthopnoea", "orthopnea", "pnd", "raised jvp", "jvp raised", "pulmonary oedema", "pulmonary edema"],
  "look": [
   {"sys": "cvs", "text": "Full neck veins, swollen legs, extra heart sound"},
   {"sys": "resp", "text": "Crackles at both bases"}
  ],
  "first": [
   {"test": "cxr", "when": null},
   {"test": "rft", "when": null},
   {"test": "echo", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Water on the lungs: sit them up, legs down, oxygen if the SpO₂ is under 90%, treat now (see Treatment), ECG, refer now",
   "words": ["pulmonary oedema", "pulmonary edema"],
   "all": [
    [
     "froth",
     "frothy",
     "frothy sputum",
     "pink sputum",
     "breathless at rest",
     "short of breath at rest",
     "cannot lie flat"
    ],
    [
     "orthopnoea",
     "orthopnea",
     "lying flat",
     "lie flat",
     "swollen legs",
     "leg swelling",
     "pedal oedema",
     "pedal edema",
     "heart failure",
     "heart disease",
     "raised jvp",
     "jvp raised"
    ]
   ],
   "only": {
    "complaints": ["chest-pain", "breathlessness"]
   }
  },
  "finds": [
   ["raised", 3],
   ["oedema", 3],
   ["crackles-bases", 3],
   ["s3", 3],
   ["gallop", 2],
   ["apex-out", 2],
   ["murmur-mr", 1],
   ["stony", 1],
   ["liver-tender", 1]
  ]
 }
});
