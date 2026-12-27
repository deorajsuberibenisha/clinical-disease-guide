OPD_DATA.add("ddx", {
 "necrotising-gingivitis": {
  "name": "Necrotising ulcerative gingivitis or noma",
  "page": "necrotising-gingivitis-noma",
  "ask": [
   "Sudden, very painful gums that bleed at a touch?",
   "Punched-out grey ulcers between the teeth, foul breath?",
   "HIV, poor food, smoking, stress?",
   "Black skin or a hole in the cheek? Noma: admit now."
  ],
  "exam": ["general", "teeth", "nodes"],
  "tests": [
   {"test": "hiv-rapid", "supports": "Every one", "against": ""},
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "cbc", "supports": "Not better, or bruises", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours for 5 days", "calc": null},
    "note": "The guide gives 500 mg; the tablet here is 400 mg. No alcohol.",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "murtagh-ch60", "neml2025"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 8 hours for 5 days", "calc": null},
    "note": "When metronidazole does not suit.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["guide"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 3 to 5 days", "calc": null},
    "note": "Works best for tooth pain, with paracetamol. Not with dengue, bleeding, an ulcer, heart failure, renal disease, or asthma made worse by NSAIDs.",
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
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch60"],
  "short": "Necrotising ulcerative gingivitis or noma",
  "weights": {"mouth": 0.5},
  "signs": ["necrotising gingivitis", "necrotizing gingivitis", "anug", "trench mouth"],
  "look": [
   {"sys": "ent", "text": "Grey ulcers cut out between the teeth; black skin on the cheek?"}
  ],
  "first": [
   {"test": "hiv-rapid", "when": null},
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Black or dead gum or cheek, or a hole in the cheek: noma or mucormycosis. RBS, HIV test, IV antibiotic (see Treatment), refer now",
   "words": [
    "noma",
    "cancrum oris",
    "hole in cheek",
    "hole in the cheek",
    "cheek turning black",
    "black cheek",
    "cheek black",
    "black gums",
    "gum black",
    "black gum",
    "gangrene of cheek",
    "gangrene"
   ],
   "only": {
    "complaints": ["mouth"]
   },
   "unless": ["melanin", "since birth", "always"]
  },
  "finds": [
   ["gum-grey", 3],
   ["cheek-black", 3],
   ["gum-bleed", 2]
  ]
 }
});
