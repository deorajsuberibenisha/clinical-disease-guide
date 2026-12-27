OPD_DATA.add("ddx", {
 "chronic-pain": {
  "name": "Chronic primary pain, often with stress or depression",
  "page": "chronic-pain",
  "ask": [
   "Over 3 months, with pain in other places too?",
   "Poor sleep, low mood, worry, trouble at home or at work? Ask about thoughts of ending life.",
   "What do they fear it is, and what has it stopped them doing?",
   "Injections or strong analgesics again and again?"
  ],
  "exam": ["general", "back", "leg-nerves"],
  "tests": [
   {"test": "cbc", "supports": "Once, to look for infection, cancer or inflammation", "against": ""},
   {"test": "calcium", "supports": "Once: osteomalacia, cancer", "against": ""},
   {"test": "tsh", "supports": "Tired, slow, aching all over", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "12.5 mg (half a tablet) at bedtime; 25 mg after a week if needed", "calc": null},
    "note": "Helps the sleep and the pain. Look again after 4 to 6 weeks. Not after a recent MI or with a heart rhythm problem, a distended bladder that does not empty, or glaucoma. Less in older people: falls.",
    "link": "#/drug/amitriptyline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Amitriptyline: NEMF pregnancy category C; only when clearly needed."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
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
    "note": "On bad days only, not every day.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "CODEINE PHOSPHATE",
    "formulation": "Codeine phosphate 15mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No opioids, and no injections week after week", "calc": null},
    "note": "They do not help chronic pain, and they are hard to stop.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Explain that the body is strong and that movement is safe. A little more exercise each week, better sleep, work changed rather than stopped, help for the mood.",
  "sources": ["guide", "murtagh-ch27"],
  "short": "Chronic primary pain",
  "weights": {"back-pain": 0.9, "fever": -1, "headache": 0.3, "joint-pain": 1},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Mood, sleep, how they move when not watched"}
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
   "gibbus"
  ],
  "finds": [
   ["well-moves", 2]
  ]
 }
});
