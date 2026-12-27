OPD_DATA.add("ddx", {
 "healing-wound": {
  "name": "Healing wound: dressing or suture removal",
  "page": "wounds",
  "ask": [
   "When was it closed, and where on the body?",
   "More pain, pus, fever, or edges that gape?",
   "Over 4 weeks and not healed? Look for diabetes, TB, cancer, poor blood flow."
  ],
  "exam": ["wound"],
  "tests": [],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "If the last one was over 5 years ago, or it is not known. Under 3 doses ever: finish the course.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Sutures out: face day 3, neck 4, ear 5, scalp 6, chest 8, arm and hand 8 to 10, abdomen 8 to 10, leg 10, foot 10 to 12, back, knee and calf 12.",
  "sources": ["murtagh-ch122", "guide"],
  "short": "Healing wound",
  "weights": {"injury": 0.8},
  "signs": [
   "suture removal",
   "stitch removal",
   "removal of sutures",
   "removal of stitches",
   "dressing change",
   "healing wound"
  ],
  "look": [
   {"sys": "skin", "text": "Edges joined, dry, pink"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["wound-healing", 3]
  ]
 }
});
