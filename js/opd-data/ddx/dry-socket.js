OPD_DATA.add("ddx", {
 "dry-socket": {
  "name": "Alveolar osteitis (dry socket)",
  "page": "postextraction-problems",
  "ask": [
   "Worse on day 2 to 4, up to the ear?",
   "Empty socket, bare bone, bad smell?",
   "Smoker, wisdom tooth, the pill?",
   "Fever, swelling, trismus? Infection."
  ],
  "exam": ["teeth", "nodes"],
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
  "noFirstLineVerdict": "Rinse with warm saline and put in a dressing: dentist within a day. No scraping, no antibiotic. It heals in 2 to 3 weeks.",
  "sources": ["guide", "murtagh-ch41"],
  "short": "Alveolar osteitis",
  "weights": {"mouth": 0.6},
  "signs": ["dry socket", "alveolar osteitis"],
  "look": [
   {"sys": "ent", "text": "Empty socket, bare bone, no pus"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["socket-empty", 3]
  ]
 }
});
