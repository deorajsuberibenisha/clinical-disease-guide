OPD_DATA.add("ddx", {
 "chest-wall-pain": {
  "name": "Musculoskeletal chest pain (costochondritis, muscle strain)",
  "page": "chest-wall-pain",
  "ask": [
   "Can they point to it with one finger, and does pressing there give the same pain?",
   "Loads, digging, days of coughing, new work or sport, archery?",
   "Worse on turning, lifting the arm or a deep breath; seconds long, or all day?",
   "Five points (Marburg), for a pain that is not acute: man 55 or over, woman 65 or over; known heart, brain or leg artery disease; worse on effort; pressing does not bring it on; the patient thinks it is the heart. 0 to 2: the heart is unlikely. 3 or more: refer.",
   "Blisters, a sore spine, or a hard swelling on a rib? Not this."
  ],
  "exam": ["general", "chest-wall", "chest", "heart", "back", "skin"],
  "tests": [
   {
    "test": "ecg",
    "supports": "",
    "against": "A sore spot does not exclude the heart: do one from 30, or with any doubt"
   },
   {"test": "cxr", "supports": "", "against": "Only with a cough over 2 weeks, fever, weight loss or an injury"}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "With warmth, and lighter work for a week or two. Show them the sore spot, and say that it is not the heart once you are sure.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks at most", "calc": null},
    "note": "Only once the heart is unlikely. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Warmth, lighter work for a week or two, and come back at once if it comes on effort or with sweating or breathlessness.",
  "sources": ["guide", "murtagh-ch30"],
  "short": "Musculoskeletal chest pain",
  "weights": {"chest-pain": 2.4},
  "signs": ["costochondritis", "tietze"],
  "look": [
   {"sys": "msk", "text": "Pressing one spot gives the very same pain"},
   {"sys": "skin", "text": "Blisters in a band (herpes zoster)"}
  ],
  "first": [],
  "avoid": null,
  "against": [
   "fever",
   "febrile",
   "fvr",
   "temp",
   "high temp",
   "pyrexia",
   "puo",
   "fuo",
   "rigors",
   "chills",
   "weight loss",
   "lost weight",
   "losing weight",
   "night sweats",
   "night sweat",
   "evening fever",
   "gibbus",
   "sweating",
   "cold sweat",
   "clammy",
   "fainted",
   "syncope",
   "coughing blood",
   "swollen calf",
   "st elevation"
  ],
  "finds": [
   ["pain-breath", 1],
   ["wall-spot", 3],
   ["vesicles-band", 3],
   ["band-blisters", 3]
  ]
 }
});
