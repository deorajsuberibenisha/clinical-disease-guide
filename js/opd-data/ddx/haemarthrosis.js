OPD_DATA.add("ddx", {
 "haemarthrosis": {
  "name": "Bleeding into the joint",
  "page": "haemophilia-vwd",
  "ask": [
   "Swollen tight within 2 hours, after a small knock or none?",
   "Warfarin or another blood thinner?",
   "Haemophilia, or brothers and uncles on the mother's side who bleed?",
   "Bruises easily, long bleeding after teeth or cuts?",
   "After a real injury? A torn ligament or a break inside the joint."
  ],
  "exam": ["general", "joint", "skin", "limb"],
  "tests": [
   {"test": "inr", "supports": "Too high on warfarin", "against": "Normal in haemophilia"},
   {"test": "aptt", "supports": "Long: haemophilia", "against": ""},
   {"test": "cbc", "supports": "Platelets, blood loss", "against": ""},
   {"test": "xray-joint", "supports": "A break", "against": ""}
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
    "note": "The painkiller here.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 250mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 g (4 tablets) every 8 hours, for up to 5 days", "calc": null},
    "note": "With the specialist, in haemophilia. Not with blood in the urine, a clot now or before, or fits.",
    "link": "#/drug/tranexamic_acid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 80,
      "action": "warn",
      "text": "Tranexamic acid builds up in kidney impairment: a smaller dose (NEMF); ring the specialist."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make the bleeding worse. No injections into a muscle either.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Ring the haematologist now: clotting factor comes first, before any scan or needle. Rest, ice, firm bandage. On a blood thinner: INR now.",
  "sources": ["guide", "neml2025", "murtagh-ch55"],
  "short": "Bleeding into the joint",
  "weights": {"joint-pain": 0.3, "fever": -1},
  "signs": ["haemophilia", "hemophilia", "haemarthrosis", "hemarthrosis"],
  "look": [
   {"sys": "msk", "text": "Tight swelling within hours"},
   {"sys": "skin", "text": "Bruises"}
  ],
  "first": [
   {"test": "inr", "when": "on a blood thinner"},
   {"test": "aptt", "when": "haemophilia"}
  ],
  "avoid": "NSAIDs, aspirin and IM injections with a bleeding disorder or a blood thinner",
  "act": {
   "text": "Possible bleeding into the joint: no needle and no injection, clotting tests, ring the haematologist now",
   "words": ["haemophilia", "hemophilia", "factor viii", "factor ix", "bleeding disorder", "von willebrand"],
   "all": [
    ["warfarin", "blood thinner", "anticoagulant", "rivaroxaban", "apixaban", "heparin"],
    ["swollen", "swelling", "effusion"]
   ],
   "only": {
    "complaints": ["joint-pain"]
   }
  },
  "avoidOnly": {
   "complaints": ["joint-pain"]
  },
  "finds": [
   ["tense-blood", 3],
   ["bruises", 2],
   ["ligament", 1]
  ]
 }
});
