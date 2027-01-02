OPD_DATA.add("ddx", {
 "high-calcium": {
  "name": "Hypercalcaemia",
  "page": "hypercalcaemia",
  "ask": [
   "Thirst, polyuria, constipation, vomiting, bone pain?",
   "Known cancer, weight loss, a breast or neck lump?",
   "Vitamin D injections, calcium tablets, a diuretic, lithium?",
   "TB or sarcoidosis? Renal calculi?"
  ],
  "exam": ["general", "hydration", "cns", "abdomen", "breasts", "nodes", "back"],
  "tests": [
   {
    "test": "calcium",
    "supports": "Over 3 mmol/L, corrected for albumin, with confusion",
    "against": "Normal calcium"
   },
   {"test": "rft", "supports": "Creatinine up", "against": ""},
   {"test": "ecg", "supports": "Short QT", "against": ""},
   {"test": "protein-electrophoresis", "supports": "Myeloma", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "1 L IV over 2 to 4 hours, then up to 4 to 6 L in 24 hours if the heart and kidneys allow",
     "calc": null
    },
    "note": "Watch for a full chest and the urine.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Stop calcium, vitamin D, thiazide and lithium. Start saline and refer today: a bisphosphonate and the search for a cancer or the parathyroid are for the hospital.",
  "sources": ["guide"],
  "short": "Hypercalcaemia",
  "weights": {"consciousness": 0.6},
  "signs": ["hypercalcaemia", "hypercalcemia", "high calcium", "calcium high"],
  "look": [
   {"sys": "general", "text": "Dry, wasted"},
   {"sys": "nodes", "text": "Breast, neck, nodes: a cancer"},
   {"sys": "msk", "text": "Bone tenderness"}
  ],
  "first": [
   {"test": "calcium", "when": null},
   {"test": "rft", "when": null},
   {"test": "ecg", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Confused with a known cancer, or with thirst, constipation and bone pain: hypercalcaemia. Calcium, RFT and ECG today, IV fluid, refer today",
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
     "hypercalcaemia",
     "hypercalcemia",
     "high calcium",
     "calcium high",
     "known cancer",
     "cancer",
     "myeloma",
     "calcium tablets",
     "vitamin d injection",
     "vitamin d injections",
     "parathyroid",
     "bone pain"
    ]
   ],
   "only": {
    "complaints": ["consciousness"]
   }
  },
  "finds": [
   ["mouth-dry", 2],
   ["wasted", 2],
   ["confused", 1],
   ["drowsy", 1],
   ["reflex-lost", 1]
  ]
 }
});
