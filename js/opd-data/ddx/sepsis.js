OPD_DATA.add("ddx", {
 "sepsis": {
  "name": "Sepsis or septic shock",
  "page": "sepsis-adult",
  "ask": [
   "Fever or chills, or cold and unwell?",
   "Cough, burning urine, abdominal pain, wound, a recent birth or operation?",
   "Urine much less today?",
   "Farm, forest or grass work (scrub typhus, leptospirosis)? The south (malaria)?"
  ],
  "exam": ["general", "pulse", "cvs-look", "resp-look", "resp-feel", "abdomen", "loin", "skin", "neck-stiff"],
  "tests": [
   {"test": "blood-culture", "supports": "Before the antibiotic, if that takes no time", "against": ""},
   {"test": "cbc", "supports": "High or very low white cells, thrombocytopenia", "against": ""},
   {"test": "rft", "supports": "Creatinine rising", "against": ""},
   {"test": "urine-re", "supports": "", "against": ""},
   {"test": "cxr", "supports": "", "against": ""},
   {"test": "malaria-rdt", "supports": "", "against": ""},
   {"test": "scrub-igm", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "Within the hour. Add doxycycline when scrub typhus is possible, and malaria treatment when the RDT is positive. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily", "calc": null},
    "note": "Where only 250 mg vials are stocked. First dose now, then refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "300 to 500 mL over 15 to 30 minutes when the BP is low; look again after each, up to 30 mL/kg in 3 hours",
     "calc": null
    },
    "note": "Stop when the chest fills or the SpO₂ falls. BP still low: noradrenaline in the hospital.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "To keep the SpO₂ at 94 to 98%", "calc": null},
    "note": "88 to 92% in COPD.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Two cannulas, culture, antibiotic, fluid, urine every hour. Drain pus. From a PHC: first dose and fluid, then refer within 1 to 2 hours, with an escort.",
  "sources": ["guide", "neml2025"],
  "short": "Sepsis",
  "weights": {"consciousness": 1.8, "fits": 0.5},
  "signs": ["sepsis", "septic", "septic shock", "septicaemia", "septicemia", "qsofa 2", "qsofa 3"],
  "look": [
   {"sys": "cvs", "text": "Tachycardia, hypotension, refill over 3 seconds"},
   {"sys": "resp", "text": "Rate over 22, crackles"},
   {"sys": "skin", "text": "Wound, eschar, purpura"},
   {"sys": "abdomen", "text": "Guarding, renal angle"}
  ],
  "first": [
   {"test": "blood-culture", "when": "before the antibiotic"},
   {"test": "rbs", "when": null},
   {"test": "cbc", "when": null},
   {"test": "rft", "when": null},
   {"test": "urine-re", "when": null},
   {"test": "cxr", "when": null},
   {"test": "malaria-rdt", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Confused or drowsy with hypotension, cold hands, tachypnoea or a source of infection: sepsis. Oxygen, two IV lines, RBS, culture, first antibiotic within the hour, fluid (see Treatment), refer now",
   "words": [],
   "all": [
    [
     "confused",
     "confusion",
     "disoriented",
     "disorientation",
     "not oriented",
     "delirium",
     "delirious",
     "altered sensorium",
     "altered mental status",
     "altered behaviour",
     "altered consciousness",
     "encephalopathy",
     "drowsy",
     "drowsiness",
     "lethargic",
     "stupor",
     "obtunded",
     "hard to wake",
     "semi conscious",
     "semiconscious",
     "not fully conscious",
     "low gcs",
     "gcs low",
     "unconscious",
     "unresponsive",
     "coma",
     "comatose",
     "not waking",
     "not waking up",
     "not responding",
     "hallucinations",
     "hallucinating",
     "seeing things",
     "agitated",
     "abnormal behaviour",
     "staring"
    ],
    [
     "low bp",
     "bp low",
     "hypotension",
     "cold hands",
     "mottled",
     "fast breathing",
     "breathing fast",
     "pneumonia",
     "pyelonephritis",
     "abscess",
     "infected wound",
     "sepsis",
     "septic shock",
     "septicaemia"
    ]
   ],
   "only": {
    "complaints": ["consciousness"]
   }
  },
  "finds": [
   ["weak-fast", 3],
   ["crt-slow", 3],
   ["toxic", 3],
   ["cold-hands", 2],
   ["fast-breathing", 2],
   ["wound", 2],
   ["drowsy", 2],
   ["confused", 2],
   ["little-urine", 1],
   ["petechiae", 1]
  ]
 }
});
