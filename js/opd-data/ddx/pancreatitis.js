OPD_DATA.add("ddx", {
 "pancreatitis": {
  "name": "Acute pancreatitis",
  "page": "pancreatitis-adult",
  "ask": [
   "Severe steady upper pain going through to the back, easier leaning forward?",
   "Heavy alcohol, in the days before?",
   "Gallstones, or pain after fatty meals before?",
   "Repeated vomiting; little urine?"
  ],
  "exam": ["general", "abdomen", "chest"],
  "tests": [
   {
    "test": "amylase-lipase",
    "supports": "Three times the upper limit or more",
    "against": "A normal lipase makes it unlikely"
   },
   {
    "test": "ultrasound-abdomen",
    "supports": "Gallstones as the cause; the pancreas is often hidden by gas",
    "against": ""
   },
   {"test": "rft", "supports": "High urea or creatinine: dry, or severe", "against": ""},
   {"test": "rbs", "supports": "High glucose", "against": ""},
   {"test": "cbc", "supports": "A high haematocrit means dry", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "If dry: 10 mL/kg over 2 hours, then about 1.5 mL/kg an hour; check the pulse, BP and urine often",
     "calc": null
    },
    "note": "More is not better: large volumes overload without helping (this guide's pancreatitis chapter). Nothing by mouth while vomiting; food again as soon as they can take it.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Safe in pancreatitis (this guide's chapter).",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor kidney function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["guide", "neml2025"]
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
    "note": "Regularly, once they can drink.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg IV over at least 3 minutes (5 mg if under 60 kg), up to 3 times a day", "calc": null},
    "note": "For vomiting. Not if the bowel may be obstructed (NEMF).",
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
      "text": "NEMF: in severe kidney impairment avoid metoclopramide or use small doses (more abnormal movements)."
     }
    ],
    "sources": ["neml2025"]
   },
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 100mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Heavy alcohol use: 100 mg 3 times a day, IV while vomiting, and before any glucose", "calc": null},
    "note": "Watch for alcohol withdrawal.",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Ringer's lactate is stocked everywhere, stronger pain relief from DH. Start the fluid, treat the pain and refer. Antibiotics are not needed unless infection is proven (this guide's pancreatitis chapter).",
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Pancreatitis",
  "weights": {"abdominal-pain": 1.2, "diarrhoea-vomiting": 0.7, "back-pain": 0.4, "chest-pain": 0.4},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Fast pulse, low BP, little urine"},
   {"sys": "abdomen", "text": "Upper tenderness, guarding"}
  ],
  "first": [
   {"test": "amylase-lipase", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["epi-tender", 3],
   ["guarding", 2],
   ["leans-forward", 2],
   ["flank-bruise", 3],
   ["weak-fast", 1],
   ["silent", 1],
   ["less-one", 1],
   ["jaundice", 1]
  ]
 }
});
