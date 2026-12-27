OPD_DATA.add("ddx", {
 "rotator-cuff": {
  "name": "Rotator cuff tendinopathy or tear",
  "page": "shoulder-adult",
  "ask": [
   "Sore on lifting the arm sideways, reaching up, or lying on it at night?",
   "The examiner can still move it fully?",
   "Loads on the shoulder, painting, weaving, drilling overhead?",
   "After a fall, cannot lift the arm at all? A torn tendon or a break: X-ray, refer within weeks.",
   "Neck sore, or tingling to the hand? The neck. Sweating, breathless, or pain on effort? The heart."
  ],
  "exam": ["general", "joint", "neck", "limb", "heart"],
  "tests": [
   {
    "test": "ecg",
    "supports": "",
    "against": "From 40, with sweating, breathlessness, or pain that moving does not change"
   },
   {
    "test": "xray-joint",
    "supports": "After an injury, or no better after 6 weeks; chalk in the tendon",
    "against": ""
   }
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks", "calc": null},
    "note": "Then exercises: they are what heals it. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "note": "When an NSAID does not suit.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once daily, while on the NSAID", "calc": null},
    "note": "Over 65, or on aspirin or a steroid.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 40mg/mL preservative free injection (1mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "40 mg (1 mL) under the acromion, once", "calc": null},
    "note": "When it still keeps them awake after 4 to 6 weeks. Only by someone trained, and never where infection or TB is possible. It raises the sugar for a week or two in diabetes. Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "No sling. Keep it moving below the pain: pendulum swings, walking the fingers up a wall, then strengthening for 6 to 12 weeks. Change the work that brings it on.",
  "sources": ["guide", "murtagh-ch51"],
  "short": "Rotator cuff tendinopathy or tear",
  "weights": {"joint-pain": 1, "fever": -2},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "Painful arc, full movement when you move it; can they hold the arm up?"}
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
   "hot joint",
   "hot and swollen",
   "hot swollen",
   "hot and red",
   "red hot",
   "red and hot",
   "red and swollen",
   "swollen and red",
   "swollen and hot",
   "hot to touch"
  ],
  "finds": [
   ["painful-arc", 3],
   ["passive-full", 3]
  ]
 }
});
