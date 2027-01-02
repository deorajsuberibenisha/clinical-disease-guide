OPD_DATA.add("ddx", {
 "hyperosmolar-state": {
  "name": "Hyperosmolar hyperglycaemic state",
  "page": "hyperosmolar-hyperglycaemic-state",
  "ask": [
   "Thirst and polyuria for days or weeks?",
   "Known diabetes, tablets stopped, or never tested?",
   "An infection, a stroke, a steroid, a diuretic?",
   "Older, living alone, could not drink?"
  ],
  "exam": ["general", "hydration", "pulse", "cns", "abdomen", "skin", "leg-nerves"],
  "tests": [
   {"test": "rbs", "supports": "Very high, often over 600 mg/dL or the meter reads HI", "against": ""},
   {"test": "urine-ketones", "supports": "None or little", "against": "Much: DKA"},
   {"test": "rft", "supports": "Sodium, potassium, creatinine", "against": ""},
   {"test": "urine-re", "supports": "", "against": ""},
   {"test": "ecg", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 L (2 bottles) IV in the first hour, then by the pulse, BP and urine", "calc": null},
    "note": "Slower, 250 mL at a time, with heart failure or a full chest.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Start the fluid and refer now: it needs potassium, sodium and slow correction in a hospital. No insulin before fluid and a potassium. Look for the infection or the infarction behind it.",
  "sources": ["guide", "neml2025"],
  "short": "Hyperosmolar hyperglycaemic state",
  "weights": {"consciousness": 0.9, "fits": 0.5},
  "signs": ["hhs", "honk", "hyperosmolar"],
  "look": [
   {"sys": "general", "text": "Very dry, drowsy, no fruity smell"},
   {"sys": "cns", "text": "Hemiparesis can come and go"},
   {"sys": "skin", "text": "Foot ulcer, infection"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "urine-ketones", "when": null},
   {"test": "rft", "when": null},
   {"test": "ecg", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["pinch-slow", 3],
   ["mouth-dry", 2],
   ["drowsy", 3],
   ["sunken", 2],
   ["weak-fast", 1],
   ["hemiparesis", 1]
  ]
 }
});
