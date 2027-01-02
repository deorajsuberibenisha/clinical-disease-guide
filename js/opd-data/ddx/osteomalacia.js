OPD_DATA.add("ddx", {
 "osteomalacia": {
  "name": "Osteomalacia (vitamin D deficiency)",
  "page": "rickets-child",
  "ask": [
   "Dull pain in many bones: back, hips, thighs, ribs?",
   "Hard to climb stairs or to get up from the floor?",
   "Little sun: indoors, covered, monastery, winter? Little milk or egg? Many pregnancies?",
   "Kidney or bowel disease, or antiepileptics?"
  ],
  "exam": ["general", "back", "msk", "leg-nerves"],
  "tests": [
   {
    "test": "calcium",
    "supports": "ALP high; calcium or phosphate low",
    "against": "All normal makes it unlikely"
   },
   {"test": "rft", "supports": "Renal disease as the cause", "against": ""},
   {"test": "xray-pelvis", "supports": "Thin lines across the bone (Looser zones)", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CALCIUM CARBONATE + VITAMIN D3",
    "formulation": "Calcium carbonate 1250mg (elemental calcium 500mg) + Vitamin D3 600 IU tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 tablet twice daily with food", "calc": null},
    "note": "A start; it holds too little vitamin D to treat this alone. Sun on the arms and legs for half an hour most days. Stocked at RRH and NRH. Not with a high calcium or renal calculi (NEMF).",
    "link": "#/drug/calcium_vitd",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: calcium with vitamin D needs care in renal disease; check the calcium."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "CALCIUM CARBONATE",
    "formulation": "Calcium carbonate 1250mg (elemental calcium 500mg) tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet (500 mg of calcium) twice daily with food", "calc": null},
    "note": "Where the tablet with vitamin D is not stocked. Not with a high calcium or renal calculi (NEMF).",
    "link": "#/drug/calcium_carbonate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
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
    "note": "For pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer (STG 2024): the high-dose vitamin D it needs is not on the NEML 2025.",
  "sources": ["stg2024", "guide"],
  "short": "Osteomalacia (vitamin D deficiency)",
  "weights": {"back-pain": 0.5, "fever": -2, "joint-pain": 0.6, "limb-weakness": 0.5},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "Tender shins and ribs, weak thighs, waddling"}
  ],
  "first": [
   {"test": "calcium", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["waddling", 3],
   ["ribs-spine", 3],
   ["proximal", 3]
  ]
 }
});
