OPD_DATA.add("ddx", {
 "low-sodium": {
  "name": "Hyponatraemia",
  "page": "sodium-adult",
  "ask": [
   "A diuretic (hydrochlorothiazide), carbamazepine, an antidepressant?",
   "Days of vomiting or loose stools, drinking water only?",
   "Much beer or ara and little food?",
   "Pneumonia, meningitis, cancer, heart, liver or renal disease?"
  ],
  "exam": ["general", "hydration", "cns", "jvp-legs", "resp-look"],
  "tests": [
   {"test": "rft", "supports": "Sodium under 125 mmol/L with confusion or a seizure", "against": "Normal sodium"},
   {"test": "rbs", "supports": "A very hyperglycaemia lowers the sodium", "against": ""},
   {"test": "tsh", "supports": "", "against": ""},
   {"test": "cxr", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE (HYPERTONIC SOLUTION)",
    "formulation": "Sodium chloride 3% (hypertonic) solution for injection (100mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Seizure, coma or vomiting from a low sodium: 150 mL IV over 20 minutes; measure, and repeat up to 2 more times until the sodium is up by 5 mmol/L",
     "calc": null
    },
    "note": "Regional hospitals and JDWNRH only. At most 10 mmol/L up in 24 hours, 8 with alcohol, malnutrition or a low potassium: faster damages the brain.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Dry (vomiting, loose stools, diuretic): 500 mL IV, then measure again", "calc": null},
    "note": "No glucose water or half-strength fluid: it lowers the sodium more.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Stop the diuretic or other cause, no plain water IV fluids, airway, treat a seizure, and refer now when confused, drowsy or fitting: the sodium must rise slowly and be measured.",
  "sources": ["guide", "neml2025"],
  "short": "Hyponatraemia",
  "weights": {"consciousness": 1.2, "fits": 0.8},
  "signs": ["hyponatraemia", "hyponatremia", "low sodium", "sodium low", "siadh"],
  "look": [
   {"sys": "general", "text": "Dry, normal or swollen?"},
   {"sys": "cns", "text": "Headache, vomiting, seizure, GCS"}
  ],
  "first": [
   {"test": "rft", "when": null},
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Confused after days of vomiting or loose stools, on a diuretic, or with a known low sodium: RBS and RFT now. No plain water IV fluids; a seizure or coma: refer now, the sodium must rise slowly (see Treatment)",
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
     "hydrochlorothiazide",
     "thiazide",
     "water tablet",
     "diuretic",
     "hyponatraemia",
     "hyponatremia",
     "low sodium",
     "sodium low",
     "drank too much water",
     "loose stools",
     "loose stool",
     "diarrhoea",
     "vomiting",
     "siadh",
     "carbamazepine"
    ]
   ],
   "only": {
    "complaints": ["consciousness"]
   },
   "unless": [
    "head injury",
    "hit head",
    "hit on head",
    "blow to head",
    "fell",
    "fall",
    "after a fall",
    "fall last week",
    "fall last month",
    "accident",
    "rta",
    "assault",
    "bleeding from ear"
   ]
  },
  "finds": [
   ["gcs-low", 2],
   ["confused", 2],
   ["fits-now", 2],
   ["drowsy", 1],
   ["sunken", 1]
  ]
 }
});
