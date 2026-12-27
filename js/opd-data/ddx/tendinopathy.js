OPD_DATA.add("ddx", {
 "tendinopathy": {
  "name": "Tendinopathy or tenosynovitis (tennis elbow, De Quervain, trigger finger, Achilles)",
  "page": "hand-elbow-tendinopathy",
  "ask": [
   "Outer elbow, worse on gripping, wringing or lifting with the palm down? Tennis elbow.",
   "Thumb side of the wrist, worse on lifting a baby or a pot? De Quervain.",
   "Finger that clicks or locks, worst in the morning? Trigger finger.",
   "Back of the heel, stiff at first, sore on pushing off? Achilles tendinopathy.",
   "A snap behind the ankle, and cannot stand on tiptoe? Achilles tendon rupture: refer.",
   "Ciprofloxacin or a steroid lately?"
  ],
  "exam": ["general", "joint", "limb", "msk"],
  "tests": [
   {"test": "rbs", "supports": "Diabetes: common with trigger finger", "against": ""},
   {"test": "xray-joint", "supports": "", "against": "Only after an injury, or if the joint is stiff"}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks", "calc": null},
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
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 40mg/mL preservative free injection (1mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg (half a vial) beside the tendon, never into it, once", "calc": null},
    "note": "Trigger finger and De Quervain do well. In tennis elbow the pain is worse a year later. Never near the Achilles tendon: it can tear. Only by someone trained, and never where infection or TB is possible. It raises the sugar for a week or two in diabetes. Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Rest from the task that causes it, a splint or strap, then slow strengthening for 6 to 12 weeks. Most are well within a year.",
  "sources": ["guide", "murtagh-ch52", "murtagh-ch56"],
  "short": "Tendinopathy or tenosynovitis",
  "weights": {"joint-pain": 1.1, "fever": -2},
  "signs": [
   "tennis elbow",
   "golfers elbow",
   "golfer s elbow",
   "epicondylitis",
   "trigger finger",
   "trigger thumb",
   "de quervain",
   "de quervains",
   "finkelstein",
   "achilles"
  ],
  "look": [
   {"sys": "msk", "text": "Sore at one spot; gripping, or a tight fist round the thumb, brings it on"}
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
   ["tendon-tender", 3],
   ["grip-pain", 3],
   ["finkelstein", 3]
  ]
 }
});
