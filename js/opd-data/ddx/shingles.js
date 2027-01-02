OPD_DATA.add("ddx", {
 "shingles": {
  "name": "Herpes zoster (shingles)",
  "page": "viral-skin",
  "ask": [
   "Burning or stabbing pain in a band on one side, with skin sore to touch?",
   "Blisters? The pain can come 2 to 4 days before them: ask them to look every day.",
   "Over 50, HIV, a steroid or cancer treatment?",
   "Near the eye, or in many places? Refer."
  ],
  "exam": ["general", "skin", "back"],
  "tests": [
   {"test": "hiv-rapid", "supports": "Under 50, or widespread", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "800 mg (2 tablets) 5 times a day for 10 days", "calc": null},
    "note": "Best within 3 days of the rash, up to 5 (STG 2024, for 10 to 14 days; the NEMF gives 7). Plenty of water.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 25,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 25, 800 mg every 8 hours; under 10, 800 mg every 12 hours."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for a few days", "calc": null},
    "note": "Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["neml2025"]
   },
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "12.5 mg (half a tablet) at bedtime; 25 mg after a week if needed", "calc": null},
    "note": "Pain that keeps them awake, or stays after the rash. Not after a recent MI or with a heart rhythm problem, a distended bladder that does not empty, or glaucoma. Less in older people: falls.",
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
  "noFirstLineVerdict": "Keep the blisters clean and covered; away from pregnant women and babies until they are dry.",
  "sources": ["stg2024", "neml2025", "guide"],
  "short": "Herpes zoster",
  "weights": {
   "back-pain": 0.5,
   "abdominal-pain": 0.3,
   "fever": 0,
   "joint-pain": 0.1,
   "chest-pain": 0.6,
   "rash-itch": 0.9,
   "mouth": 0.1,
   "limb-weakness": 0.3
  },
  "signs": ["shingles", "herpes zoster", "zoster", "blisters in a band", "band of blisters", "dermatomal"],
  "look": [
   {"sys": "skin", "text": "Blisters in a band on one side"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["vesicles-band", 3],
   ["one-side-band", 3],
   ["band-blisters", 3]
  ]
 }
});
