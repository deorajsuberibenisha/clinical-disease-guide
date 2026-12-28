OPD_DATA.add("ddx", {
 "sialadenitis": {
  "name": "Sialadenitis or sialolithiasis",
  "page": "salivary-gland-disorders",
  "ask": [
   "Swells with meals, then goes down? A stone.",
   "Fever, pus from the duct when the node is pressed?",
   "Dry, old, ill, poor intake?",
   "Dry eyes and mouth?",
   "Hard lump for months, weak face? Tumour."
  ],
  "exam": ["general", "face", "mouth-ears", "nodes", "cranial"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "cbc", "supports": "Fever", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 7 days", "calc": null},
    "note": "Only with fever or pus.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 3 to 5 days", "calc": null},
    "note": "Works best for tooth pain, with paracetamol. Not with dengue, bleeding, an ulcer, heart failure, renal disease, or asthma made worse by NSAIDs.",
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
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Fluids, massage towards the duct, something sour to suck. Pus that points, or no better in 2 days: refer. Stone, or a lump over 3 weeks: ENT or dental surgeon.",
  "sources": ["guide"],
  "short": "Sialadenitis or sialolithiasis",
  "weights": {"mouth": 0.6, "ear": 0.2},
  "signs": ["sialadenitis", "salivary stone", "saliva stone", "sialolithiasis", "pus from the duct", "pus from duct"],
  "look": [
   {"sys": "ent", "text": "Press the node: pus from the duct? Feel for a stone under the tongue"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["duct-pus", 3],
   ["jaw-hard", 1]
  ]
 }
});
