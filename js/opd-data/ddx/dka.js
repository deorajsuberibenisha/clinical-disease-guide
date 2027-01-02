OPD_DATA.add("ddx", {
 "dka": {
  "name": "Diabetic ketoacidosis (DKA)",
  "page": "dka-adult",
  "ask": [
   "Known diabetes, or weeks of thirst, polyuria and weight loss?",
   "Missed insulin, or an infection?",
   "Vomiting, deep (Kussmaul) breathing, sleepy?"
  ],
  "exam": ["general", "abdomen", "chest", "cns"],
  "tests": [
   {
    "test": "rbs",
    "supports": "Usually 200 mg/dL or more",
    "against": "A normal glucose makes it very unlikely, except on an SGLT2 inhibitor"
   },
   {"test": "urine-ketones", "supports": "Moderate or large", "against": "No ketones"},
   {"test": "rft", "supports": "Potassium, before any insulin", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "20 mL/kg IV, then maintenance, and refer (STG 2024)", "calc": null},
    "note": "Less, and slower, if old or with heart or renal failure. No insulin until the potassium is known. The abdominal pain should settle as the DKA does; if not, look for a surgical cause.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mL/kg IV, then maintenance", "calc": null},
    "note": "If saline is not at hand.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Diabetic ketoacidosis (DKA)",
  "weights": {
   "abdominal-pain": 0.8,
   "diarrhoea-vomiting": 1,
   "urine-symptoms": 0.5,
   "breathlessness": 0.3,
   "consciousness": 0.9
  },
  "signs": ["deep breathing", "kussmaul", "fruity breath", "acidotic breathing"],
  "look": [
   {"sys": "resp", "text": "Deep (Kussmaul) breathing"},
   {"sys": "general", "text": "Dry, drowsy"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "urine-ketones", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Diabetes with vomiting: RBS and urine ketones now; if both are high, start fluids and refer",
   "words": ["kussmaul", "acidotic breathing", "fruity breath"],
   "all": [
    ["diabetes", "diabetic", "dm", "t1dm", "t2dm", "insulin"],
    ["vomiting", "vomitting", "vomited", "vomits", "vomit", "nausea", "throwing up", "threw up"]
   ],
   "only": {
    "complaints": ["diarrhoea-vomiting", "urine-symptoms", "breathlessness"]
   },
   "more": [
    {
     "text": "Drowsy or confused with diabetes, thirst, polyuria or deep (Kussmaul) breathing: DKA or a hyperosmolar state. RBS and urine ketones now, IV fluid in the first hour, potassium and ECG, refer now (see Treatment)",
     "only": {
      "complaints": ["consciousness"]
     },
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
       "high sugar",
       "passing lots of urine",
       "passing plenty of urine",
       "polyuria",
       "thirsty",
       "very thirsty",
       "drinking lots of water",
       "polydipsia",
       "deep breathing",
       "breathing deep",
       "fast deep breathing",
       "missed insulin",
       "stopped insulin"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["deep-breathing", 3],
   ["fruity", 3],
   ["mouth-dry", 2],
   ["drowsy", 2],
   ["all-over", 1],
   ["pinch-slow", 1]
  ],
  "often": "check the RBS and the urine ketones"
 }
});
