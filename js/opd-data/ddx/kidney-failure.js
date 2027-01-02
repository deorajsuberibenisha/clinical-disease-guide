OPD_DATA.add("ddx", {
 "kidney-failure": {
  "name": "Renal failure: acute kidney injury or chronic kidney disease",
  "page": "aki-adult",
  "ask": [
   "Less urine than usual, swelling, itching or breathlessness?",
   "Diabetes, hypertension, stones, or prostate trouble?",
   "Analgesics, herbal medicine, or days of loose stools and vomiting before it?"
  ],
  "exam": ["general", "hydration", "chest", "jvp-legs", "abdomen"],
  "tests": [
   {"test": "rft", "supports": "High creatinine and potassium", "against": ""},
   {"test": "urine-re", "supports": "Protein, blood or casts", "against": ""},
   {"test": "ecg", "supports": "Tall T waves: high potassium", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "A blockage, or small old kidneys", "against": ""},
   {"test": "cbc", "supports": "Anaemia suggests it is long-standing", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen or diclofenac", "calc": null},
    "note": "They make it worse. Also pause ACE inhibitors, diuretics and metformin.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C). Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Check the potassium and an ECG first. If dry, 500 mL of fluid at a time; if swollen or breathless, none. Refer.",
  "sources": ["guide", "murtagh-ch49"],
  "short": "Renal failure (AKI or CKD)",
  "weights": {
   "diarrhoea-vomiting": 0.5,
   "abdominal-pain": 0.2,
   "fever": 0,
   "urine-symptoms": 0.7,
   "breathlessness": 0.4,
   "rash-itch": 0.2,
   "consciousness": 0.9,
   "fits": 0.4
  },
  "signs": [],
  "look": [
   {"sys": "cvs", "text": "BP, raised JVP, pedal oedema"},
   {"sys": "resp", "text": "Deep (Kussmaul) breathing, crackles"}
  ],
  "first": [
   {"test": "rft", "when": null},
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Confused or drowsy with oliguria or known renal disease: uraemia or a high potassium. RBS, ECG, potassium, distended bladder? Refer now for dialysis",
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
     "ckd",
     "kidney disease",
     "kidney failure",
     "renal failure",
     "dialysis",
     "missed dialysis",
     "no urine",
     "not passing urine",
     "passing less urine",
     "anuria",
     "hiccups",
     "uraemia",
     "uremia"
    ]
   ],
   "only": {
    "complaints": ["consciousness"]
   }
  },
  "finds": [
   ["raised", 2],
   ["oedema", 2],
   ["deep-breathing", 1],
   ["crackles-bases", 1],
   ["rub", 2],
   ["pallor", 1]
  ]
 }
});
