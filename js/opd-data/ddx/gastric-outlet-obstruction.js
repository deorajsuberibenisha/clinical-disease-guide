OPD_DATA.add("ddx", {
 "gastric-outlet-obstruction": {
  "name": "Gastric outlet obstruction",
  "page": "gastric-outlet-obstruction",
  "ask": [
   "Large vomits of food eaten hours before, without bile?",
   "An ulcer for years, or analgesics?",
   "Full after a few mouthfuls, weight loss?"
  ],
  "exam": ["general", "hydration", "abdomen", "nodes"],
  "tests": [
   {"test": "rft", "supports": "Low potassium and chloride", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "A stomach full of fluid or food", "against": ""},
   {"test": "endoscopy", "supports": "Shows the cause: ulcer scar or cancer", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Nil by mouth, nasogastric tube on free drainage, and 0.9% saline by how dry they are", "calc": null},
    "note": "With potassium chloride once urine is passed and the potassium is known not to be high. Refer.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 40mg powder for injection vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "40 mg (1 vial) IV once daily", "calc": null},
    "note": "An ulcer that is only swollen often opens again in 2 to 5 days.",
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
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 10mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "Never while the outlet is blocked", "calc": null},
    "note": "It pushes against the blockage.",
    "link": "#/drug/metoclopramide",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Metoclopramide: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe renal impairment avoid metoclopramide or use small doses (more abnormal movements)."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Nil by mouth, nasogastric tube, IV fluids, and refer for endoscopy.",
  "sources": ["guide", "murtagh-ch49"],
  "short": "Gastric outlet obstruction",
  "weights": {"diarrhoea-vomiting": 0.4, "abdominal-pain": 0.6, "fever": -1},
  "signs": [
   "succussion splash",
   "vomiting old food",
   "food eaten hours before",
   "food from the day before",
   "food eaten the day before"
  ],
  "look": [
   {"sys": "abdomen", "text": "Splash on shaking, waves of movement, mass"}
  ],
  "first": [
   {"test": "rft", "when": null}
  ],
  "avoid": "Metoclopramide while the stomach outlet may be blocked",
  "finds": [
   ["splash", 3],
   ["peristalsis", 3],
   ["epi-mass", 2],
   ["mouth-dry", 1]
  ]
 }
});
