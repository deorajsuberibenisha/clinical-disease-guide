OPD_DATA.add("ddx", {
 "bursitis": {
  "name": "Bursitis (swollen cushion over a joint)",
  "page": "bursitis",
  "ask": [
   "A soft swelling over the point of the elbow or in front of the kneecap, while the joint still bends?",
   "Kneels, leans or squats at work, or a knock?",
   "Outer hip: sore to lie on that side or to climb stairs?",
   "Red, hot, tender, a skin break or fever? Infected bursa.",
   "Gout before?"
  ],
  "exam": ["general", "joint", "skin", "nodes"],
  "tests": [
   {
    "test": "joint-fluid",
    "supports": "From the bursa, only when it is red or hot: germs or crystals",
    "against": "Do not put a needle in a cool one: it brings infection"
   },
   {"test": "cbc", "supports": "High in infection", "against": ""},
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "uric-acid", "supports": "If gout is likely", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 1 week", "calc": null},
    "note": "For a cool bursa: pad it, stop leaning or kneeling on it, press a bandage over it. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 10 to 14 days", "calc": null},
    "note": "An infected bursa, mild and without fever. See them again in 2 days.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in kidney impairment: use with care."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "100 mg twice daily for 10 to 14 days", "calc": null},
    "note": "An infected bursa with a penicillin allergy.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV slowly, 6-hourly", "calc": null},
    "note": "An infected bursa with fever, fast spread, diabetes or HIV: refer.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in kidney impairment: use with care."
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
   }
  ],
  "noFirstLineVerdict": "A cool bursa goes down over weeks with padding and rest from pressure. Outer hip pain: strengthen the hip, sleep on the other side.",
  "sources": ["guide", "murtagh-ch52", "murtagh-ch53"],
  "short": "Bursitis",
  "weights": {"joint-pain": 0.9, "fever": 0},
  "signs": ["bursitis"],
  "look": [
   {"sys": "msk", "text": "Soft swelling over the bone, the joint still bends"},
   {"sys": "skin", "text": "Red, hot, a skin break"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["bursa", 3],
   ["still-bends", 3],
   ["red-shiny", 1]
  ]
 }
});
