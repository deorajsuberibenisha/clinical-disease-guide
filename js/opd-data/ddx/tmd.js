OPD_DATA.add("ddx", {
 "tmd": {
  "name": "Temporomandibular disorder",
  "page": "tmj-disorders",
  "ask": [
   "Worse on chewing and yawning; click; stiff in the morning?",
   "Grinds the teeth, stress, bad sleep?",
   "Over 50, with headache or a tender temple? Giant cell arteritis.",
   "With effort? Myocardial ischaemia.",
   "Fever or swelling?"
  ],
  "exam": ["head-scalp", "teeth", "ears"],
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
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks", "calc": null},
    "note": "Not with an ulcer or bleeding, heart failure, renal disease, or asthma made worse by NSAIDs.",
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
   },
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "12.5 mg (half a tablet) at bedtime; 25 mg after a week if needed", "calc": null},
    "note": "Pain for over a month. STG 2024 gives 25 mg at night for 1 month. Not after a recent MI or with a heart rhythm problem, a distended bladder that does not empty, or glaucoma. Less in older people: falls.",
    "link": "#/drug/amitriptyline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Amitriptyline: NEMF pregnancy category C; only when clearly needed."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Soft food, no gum, no wide yawning, warm cloth for 10 minutes, jaw exercises. Dentist for a night splint.",
  "sources": ["stg2024", "guide"],
  "short": "Temporomandibular disorder",
  "weights": {"mouth": 1.1, "headache": 0.1, "ear": 0.7},
  "signs": ["temporomandibular", "tmj click", "tmj tenderness", "tender tmj"],
  "look": [
   {"sys": "head", "text": "Joint and chewing muscles tender, click, chin swings"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["jaw-sore", 3]
  ]
 }
});
