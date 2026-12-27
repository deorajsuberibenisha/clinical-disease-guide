OPD_DATA.add("ddx", {
 "pelvic-girdle-pain": {
  "name": "Low back or pelvic girdle pain of pregnancy",
  "page": "pelvic-girdle-pain-pregnancy",
  "ask": [
   "Pain low at the back or at the front of the pelvis, worse on walking, on stairs or turning in bed?",
   "Pain that comes and goes in waves, a tight abdomen, bleeding or leaking? Labour or abruption first.",
   "Fever, loin pain or burning urine? Pyelonephritis.",
   "Steep paths, loads or a long day standing?"
  ],
  "exam": ["general", "abdomen", "back", "leg-nerves", "loin"],
  "tests": [
   {"test": "urine-re", "supports": "", "against": "Pus cells or bacteria: infection, culture and treat"},
   {"test": "pregnancy-test", "supports": "If she could be pregnant and does not know", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "With a pelvic belt or a firm cloth binder, the knees together when turning in bed, no heavy loads, and physiotherapy.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen or diclofenac", "calc": null},
    "note": "Avoided in pregnancy, above all from 20 weeks.",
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
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "A pelvic belt or a firm cloth binder, the knees together when turning in bed, no heavy loads, physiotherapy.",
  "sources": ["guide", "murtagh-ch27"],
  "short": "Pelvic girdle pain of pregnancy",
  "weights": {"back-pain": 0.9, "fever": -2, "joint-pain": 0.4},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "Sacroiliac joints and pubis sore; lifting one straight leg hurts"},
   {"sys": "abdomen", "text": "Uterus soft, not tight or tender"}
  ],
  "first": [],
  "avoid": null,
  "who": "fertile",
  "test": ["pregnancy test", "urine pregnancy test", "upt", "hcg", "beta hcg", "urine hcg"],
  "finds": [
   ["pelvis-tender", 3],
   ["si-tender", 2]
  ]
 }
});
