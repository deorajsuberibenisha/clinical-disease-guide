OPD_DATA.add("ddx", {
 "viral-arthritis": {
  "name": "Viral arthritis (chikungunya and others)",
  "page": "chikungunya",
  "ask": [
   "Sudden fever, then both hands, wrists and ankles so sore that they cannot make a fist?",
   "Southern districts, India, the rains, others at home with it?",
   "Rash? Children at home with red cheeks (parvovirus)?",
   "Jaundice, dark urine, or a new partner? Hepatitis B can begin in the joints.",
   "Bleeding, abdominal pain, vomiting? Treat as dengue."
  ],
  "exam": ["general", "skin", "joint", "tourniquet", "eyes", "nodes", "msk"],
  "tests": [
   {"test": "dengue-rapid", "supports": "", "against": "Positive: dengue"},
   {"test": "malaria-rdt", "supports": "Every fever from a malaria area", "against": ""},
   {
    "test": "cbc",
    "supports": "Low white cells",
    "against": "Falling platelets and a rising haematocrit: dengue"
   },
   {"test": "chikungunya-test", "supports": "Confirms it", "against": ""},
   {"test": "hbsag", "supports": "Jaundice, or arthralgia for over a week", "against": ""},
   {"test": "hiv-rapid", "supports": "A new partner, a rash, lymphadenopathy", "against": ""}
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
    "note": "With rest and fluids. The only analgesic until dengue is excluded.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide", "who-dengue2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 10 days, up to 4 weeks", "calc": null},
    "note": "Only once dengue is excluded, or from the third week. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
  "noFirstLineVerdict": "Rest and fluids; most are better in 1 to 2 weeks. Joints can stay sore for months: gentle movement. Still swollen after 6 weeks: refer.",
  "sources": ["guide", "who-dengue2025", "murtagh-ch25"],
  "short": "Viral arthritis (chikungunya)",
  "weights": {"joint-pain": 1.6, "fever": 1.6, "rash-itch": 0.3},
  "signs": ["chikungunya"],
  "look": [
   {"sys": "skin", "text": "Rash"},
   {"sys": "msk", "text": "Both wrists, hands and ankles sore, cannot make a fist"}
  ],
  "first": [
   {"test": "dengue-rapid", "when": "with a fever"},
   {"test": "cbc", "when": null},
   {"test": "hbsag", "when": "jaundice, or over a week"}
  ],
  "avoid": null,
  "finds": [
   ["swollen-many", 2],
   ["fist", 3],
   ["maculopap", 2]
  ]
 }
});
