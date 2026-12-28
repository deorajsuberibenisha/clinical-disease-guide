OPD_DATA.add("ddx", {
 "pericoronitis": {
  "name": "Pericoronitis (partly erupted third molar)",
  "page": "impacted-teeth-pericoronitis",
  "ask": [
   "Age 17 to 30, pain behind the last lower molar?",
   "Pus or a bad taste from under the flap?",
   "How many fingers does the mouth open?",
   "Had it before? After the second time the tooth is taken out."
  ],
  "exam": ["teeth", "mouth-ears", "nodes"],
  "tests": [
   {"test": "xray-jaw", "supports": "How the tooth lies", "against": ""}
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
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours for 5 days", "calc": null},
    "note": "Only for fever, trismus, or swelling that spreads. No alcohol.",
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
    "sources": ["guide", "neml2025", "murtagh-ch41"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 8 hours for 5 days", "calc": null},
    "note": "With metronidazole, or alone in the first trimester. Only when it spreads.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["guide", "murtagh-ch41"]
   }
  ],
  "noFirstLineVerdict": "Syringe warm saline under the flap, clean it out. Hot salt water 3 to 4 times a day. Dentist this week; today with trismus or a swollen floor of the mouth.",
  "sources": ["guide", "murtagh-ch41"],
  "short": "Pericoronitis",
  "weights": {"mouth": 1.1, "ear": 0.25},
  "signs": ["pericoronitis", "impacted wisdom tooth", "impacted third molar"],
  "look": [
   {"sys": "ent", "text": "Red flap over the last lower molar, pus; fingers between the teeth"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["gum-flap", 3],
   ["opens-less", 2],
   ["trismus", 2]
  ]
 }
});
