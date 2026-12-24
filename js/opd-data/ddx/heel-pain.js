OPD_DATA.add("ddx", {
 "heel-pain": {
  "name": "Heel pain (plantar fasciitis)",
  "page": null,
  "ask": [
   "Worst on the first steps in the morning or after sitting, then easier, then back by evening?",
   "Sore at one spot under the inner heel?",
   "Long hours standing, hard floors, thin sandals, extra weight?",
   "Both heels, a stiff back, red eyes or loose stools? Think of an inflammatory arthritis.",
   "Night pain, swelling, or a squeeze from both sides hurts? A stress fracture, infection or tumour: X-ray."
  ],
  "exam": ["general", "joint", "limb", "skin"],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "Not needed. A spur on the film is common without pain",
    "against": "Night pain, a fall, or no better after 3 months"
   }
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
    "note": "Before long standing or walking.",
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
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks", "calc": null},
    "note": "In the worst weeks. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
      "text": "Ibuprofen: avoid in moderate kidney disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["neml2025", "murtagh-ch56"]
   }
  ],
  "noFirstLineVerdict": "It heals by itself in 1 to 2 years. Soft heel pad, thick soles, no bare feet on hard floors; stretch the calf and the sole before the first step. An injection helps little and can harm.",
  "sources": ["murtagh-ch56", "neml2025"],
  "short": "Plantar fasciitis",
  "weights": {"joint-pain": 0.6, "fever": -2},
  "signs": ["plantar fasciitis"],
  "look": [
   {"sys": "msk", "text": "Sore under the inner heel; no swelling"}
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
   ["heel-tender", 3]
  ]
 }
});
