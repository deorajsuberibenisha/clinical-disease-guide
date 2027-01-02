OPD_DATA.add("ddx", {
 "cervical-myelopathy": {
  "name": "Cervical myelopathy",
  "page": "cervical-spondylotic-myelopathy",
  "ask": [
   "Clumsy hands, buttons, handwriting, for months?",
   "Stiff, unsteady legs, falls?",
   "Electric shock down the back on bending the neck?",
   "Loads on the head, an old neck injury, neck pain? Bladder slow?"
  ],
  "exam": ["motor", "sensory", "leg-nerves", "gait", "neck-stiff"],
  "tests": [
   {"test": "mri-spine", "supports": "Every one", "against": ""},
   {"test": "xray-spine", "supports": "", "against": "Does not show the cord"},
   {"test": "vitamin-b12", "supports": "", "against": ""}
  ],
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
   }
  ],
  "noFirstLineVerdict": "Fewer than 20 grip-and-release cycles of the fist in 10 seconds: a sign. Refer to the spine surgeon within weeks; today when it is getting worse fast, or the bladder fails. No loads on the head, no neck massage or pulling.",
  "sources": ["guide", "gr-test2024"],
  "short": "Cervical myelopathy",
  "weights": {"limb-weakness": 0.7},
  "signs": [
   "cervical myelopathy",
   "lhermitte",
   "lhermittes",
   "hoffmann positive",
   "hoffman positive",
   "inverted supinator"
  ],
  "look": [
   {"sys": "cns", "text": "Fist open and shut: 20 times in 10 seconds? Brisk legs, plantar up"},
   {"sys": "msk", "text": "Neck bent: a shock down the back?"}
  ],
  "first": [
   {"test": "mri-spine", "when": "refer"}
  ],
  "avoid": "Neck massage, traction or loads on the head",
  "avoidOnly": {
   "sites": ["hand", "limb", "legs"]
  },
  "finds": [
   ["fist-slow", 3],
   ["reflex-brisk", 3],
   ["plantar-up", 3],
   ["unsteady", 2],
   ["heel-toe", 2],
   ["legs-weak", 2],
   ["wasting-limb", 1]
  ]
 }
});
