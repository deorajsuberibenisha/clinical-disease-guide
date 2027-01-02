OPD_DATA.add("ddx", {
 "sciatica": {
  "name": "Lumbar disc prolapse with radiculopathy (sciatica)",
  "page": "sciatica-radiculopathy",
  "ask": [
   "Pain down the leg, below the knee, worse than the back pain? Worse on coughing, sitting or bending?",
   "Numb or tingling: inner shin (L4), big toe (L5), outer foot (S1)?",
   "Foot drop, or getting weaker? Refer now.",
   "Both legs, saddle anaesthesia, or trouble passing urine? Cauda equina."
  ],
  "exam": ["general", "back", "leg-nerves", "abdomen"],
  "tests": [
   {
    "test": "mri-spine",
    "supports": "Weakness, or bad pain after 6 weeks when an operation is considered",
    "against": "A bulging disc is common without pain"
   },
   {"test": "xray-spine", "supports": "Does not show a disc: only for a warning sign", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 10 to 14 days", "calc": null},
    "note": "Keep moving, and back to normal work as soon as it allows. See them again in 1 to 2 weeks: leg raise, power, feeling. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "note": "With ibuprofen, or alone when an NSAID does not suit.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once daily, while on the NSAID", "calc": null},
    "note": "Over 65, or on aspirin or a steroid.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DICLOFENAC SODIUM",
    "formulation": "Diclofenac sodium 25mg/mL for both IM and IV injection (3mL) ampoule",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "75 mg deep IM once", "calc": null},
    "note": "Severe pain only, then tablets. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": "#/drug/diclofenac",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diclofenac: avoid in pregnancy, especially from 20 weeks (this guide's diclofenac card; NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: diclofenac is not recommended in moderate renal impairment."
     },
     {"belowCrcl": 30, "action": "hide", "text": "NEMF: diclofenac is not recommended in severe renal impairment."}
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CODEINE PHOSPHATE",
    "formulation": "Codeine phosphate 15mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "30 mg (2 tablets) every 6 hours when needed, for up to 3 days", "calc": null},
    "note": "Severe pain, when an NSAID is not enough or does not suit. No driving. Give senna with it.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Codeine: NEMF pregnancy category C; paracetamol first."},
     "breastfeeding": {"action": "hide", "text": "Codeine: the NEMF lists breastfeeding as a contraindication."},
     "minAgeY": 12
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: avoid codeine, or give less, in renal impairment."}
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "12.5 mg (half a tablet) at bedtime; 25 mg after a week if needed", "calc": null},
    "note": "Nerve pain that spoils the sleep after some weeks. The evidence in sciatica is weak: stop after 4 weeks if it does not help. Not after a recent MI or with a heart rhythm problem, a distended bladder that does not empty, or glaucoma. Less in older people: falls.",
    "link": "#/drug/amitriptyline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Amitriptyline: NEMF pregnancy category C; only when clearly needed."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "GABAPENTIN",
    "formulation": "Gabapentin 300mg capsule",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No gabapentin, oral steroid or diazepam", "calc": null},
    "note": "NICE advises against them in sciatica: they do not help, and they harm.",
    "link": "#/drug/gabapentin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Keep moving, change position often, physiotherapy. Most settle in 6 to 12 weeks. Refer for weakness, or bad pain after 6 weeks.",
  "sources": ["stg2024", "guide", "murtagh-ch27"],
  "short": "Lumbar disc prolapse with sciatica",
  "weights": {"back-pain": 2.2, "fever": -1, "joint-pain": 0.4, "limb-weakness": 1.8},
  "signs": [],
  "look": [
   {"sys": "cns", "text": "Leg raise, big toe and heel power, knee and ankle jerks, feeling"}
  ],
  "first": [],
  "avoid": null,
  "against": [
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
   "weight loss",
   "lost weight",
   "losing weight",
   "night sweats",
   "night sweat",
   "evening fever",
   "gibbus"
  ],
  "finds": [
   ["foot-drop", 2],
   ["knee-jerk", 1],
   ["slr", 3],
   ["slr-cross", 3],
   ["toe-weak", 2],
   ["heel-weak", 2],
   ["ankle-jerk", 2],
   ["numb-root", 1]
  ]
 }
});
