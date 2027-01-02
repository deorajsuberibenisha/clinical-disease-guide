OPD_DATA.add("ddx", {
 "carpal-tunnel": {
  "name": "Carpal tunnel syndrome",
  "page": "carpal-tunnel-adult",
  "ask": [
   "Tingling or numb in the thumb and first fingers, waking at night, better on shaking the hand?",
   "Pregnant, diabetes, hypothyroidism, rheumatoid arthritis, much weaving or drilling?",
   "Weak grip, dropping things, or a thin thumb pad? Refer.",
   "Both hands numb with patches on the skin? Think of leprosy or diabetes."
  ],
  "exam": ["general", "limb", "joint", "neck", "skin"],
  "tests": [
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "tsh", "supports": "Hypothyroidism", "against": ""},
   {"test": "pregnancy-test", "supports": "Common in pregnancy, and it settles after", "against": ""}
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
    "note": "For pain. The night splint is the treatment.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "6 mg (1.5 mL) with 1.5 mL of 1% lignocaine beside the tunnel, once", "calc": null},
    "note": "Only by someone trained, when 6 weeks of splinting is not enough.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Dexamethasone: the NEMF advises avoiding it in breastfeeding; this guide's card calls it compatible."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Splint the wrist straight every night for 6 to 8 weeks. Refer for surgery if it is always numb, weak or wasted.",
  "sources": ["guide", "murtagh-ch52"],
  "short": "Carpal tunnel syndrome",
  "weights": {"joint-pain": 0.6, "fever": -2, "limb-weakness": 2.2},
  "signs": ["carpal tunnel", "tinel", "phalen"],
  "look": [
   {"sys": "cns", "text": "Thumb power, thin thumb pad, feeling in the first fingers"}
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
   ["phalen", 3],
   ["numb-median", 3],
   ["thenar", 3]
  ]
 }
});
