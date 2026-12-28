OPD_DATA.add("ddx", {
 "mumps": {
  "name": "Mumps",
  "page": "mumps",
  "ask": [
   "Both sides, in front of the ear, earlobe pushed up?",
   "Contact, school, hostel, vaccine?",
   "Testes painful, abdominal pain, headache with stiff neck, deaf?"
  ],
  "exam": ["general", "face", "mouth-ears", "testes", "neck-stiff"],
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
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 3 to 5 days", "calc": null},
    "note": "Not with dengue around.",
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
  "noFirstLineVerdict": "Home for 5 days from the swelling. Fluids, soft food, nothing sour. No antibiotic. Orchitis: support and pain relief. Report it.",
  "sources": ["stg2024", "guide"],
  "short": "Mumps",
  "weights": {"mouth": 0.6, "fever": 0.1, "ear": 0.3},
  "signs": ["mumps", "parotitis", "bilateral parotid swelling"],
  "look": [
   {"sys": "ent", "text": "Earlobe pushed up, red duct opening"},
   {"sys": "abdomen", "text": "Testes"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["parotid", 3]
  ]
 }
});
