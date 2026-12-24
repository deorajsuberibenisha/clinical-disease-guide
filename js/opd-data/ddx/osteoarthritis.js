OPD_DATA.add("ddx", {
 "osteoarthritis": {
  "name": "Osteoarthritis (worn joint)",
  "page": "oa-adult",
  "ask": [
   "45 or over, pain on use that eases with rest, stiff for under half an hour in the morning?",
   "Knees, hips, base of the thumb, the end joints of the fingers, the big toe?",
   "Hot, red, or swollen with a fever? Then it is not this.",
   "Steep paths, loads, squatting, an old injury, or extra weight?",
   "What can they no longer do: stairs, squatting toilet, prayer, work?"
  ],
  "exam": ["general", "joint", "msk", "back"],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "Narrow joint space, bony spurs: only if the story does not fit or before surgery",
    "against": "The film does not match the pain: not needed from 45 with a typical story"
   },
   {"test": "cbc", "supports": "", "against": "High ESR: think of inflammation, infection or cancer"}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks in a bad spell", "calc": null},
    "note": "Exercise does more than any tablet. Not every day for months. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["stg2024", "guide", "neml2025"]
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
    "note": "When an NSAID does not suit. A small effect on its own.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "stg2024"]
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
    "dose": {"text": "40 mg (1 mL) into the knee, once", "calc": null},
    "note": "For a bad spell with fluid in the knee; at most every 3 months. Only by someone trained, and never where infection or TB is possible. It raises the sugar for a week or two in diabetes. Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Thigh and hip exercises every day, 5 to 10% less weight if overweight, a stick in the opposite hand, a raised toilet seat. Refer for a new joint when it spoils sleep or walking.",
  "sources": ["stg2024", "guide", "murtagh-ch25"],
  "short": "Osteoarthritis",
  "weights": {"joint-pain": 2, "fever": -1.5},
  "signs": ["osteoarthritis", "oa knee", "oa knees", "heberden", "heberdens"],
  "look": [
   {"sys": "msk", "text": "Bony, creaking, not hot; how far it moves"},
   {"sys": "general", "text": "Weight, how they walk and squat"}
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
   ["bony", 3],
   ["crepitus", 3],
   ["moves-pain", 1]
  ]
 }
});
