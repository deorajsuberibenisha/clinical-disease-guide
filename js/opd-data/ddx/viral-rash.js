OPD_DATA.add("ddx", {
 "viral-rash": {
  "name": "Viral exanthem",
  "page": "viral-skin",
  "ask": [
   "Fever, sore throat, rhinorrhoea or loose stool first?",
   "Others ill with the same?",
   "Small blisters on palms, soles and in the mouth? Hand, foot and mouth disease.",
   "Sores, lymph nodes and rash 2 to 4 weeks after a new partner? Early HIV.",
   "Pregnant, or a pregnant woman at home?"
  ],
  "exam": ["general", "rash", "mouth-genitals", "nodes"],
  "tests": [
   {"test": "cbc", "supports": "Fever for over 3 days", "against": ""},
   {"test": "dengue-rapid", "supports": "Fever, first 5 days", "against": ""},
   {
    "test": "hiv-rapid",
    "supports": "A risk in the last 3 months",
    "against": "Early on it can be negative: repeat"
   }
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For fever and aches.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Lotion made up by the pharmacy, dabbed on 3 to 4 times a day", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day for a few days", "calc": null},
    "note": "For the itch.",
    "link": "#/drug/cetirizine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Cetirizine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Cetirizine: half the dose (5 mg) when CrCl is under 30 (this guide's cetirizine card)."
     }
    ],
    "sources": ["stg2024"]
   }
  ],
  "noFirstLineVerdict": "It goes in about a week. First make sure that it is not dengue, scrub typhus, measles, meningococcal infection or a medicine. Water, rest, home until the fever is gone. Come back if the spots turn purple, the skin hurts, or the fever lasts over 3 days.",
  "sources": ["stg2024", "guide", "murtagh-ch113"],
  "short": "Viral exanthem",
  "weights": {"rash-itch": 1.4, "fever": 1.6, "sore-throat": 0.8, "joint-pain": 0.4},
  "signs": [
   "viral exanthem",
   "viral rash",
   "hand foot mouth",
   "hand foot and mouth",
   "hfmd",
   "roseola",
   "slapped cheek",
   "parvovirus"
  ],
  "look": [
   {"sys": "ent", "text": "Throat; spots or blisters in the mouth"},
   {"sys": "skin", "text": "Palms and soles"},
   {"sys": "nodes", "text": "Cervical nodes"}
  ],
  "first": [],
  "avoid": null,
  "against": [
   "black scab",
   "eschar",
   "purple",
   "purple spots",
   "purple rash",
   "purple spot",
   "purpura",
   "purpuric",
   "do not fade",
   "does not fade",
   "not fading",
   "non blanching",
   "do not blanch",
   "does not blanch"
  ],
  "finds": [
   ["hfmd", 3],
   ["mouth-hands-feet", 3],
   ["maculopap", 2],
   ["trunk-out", 1],
   ["back-neck", 1]
  ]
 }
});
