OPD_DATA.add("ddx", {
 "toothache": {
  "name": "Dental caries or pulpitis",
  "page": "dental-caries",
  "ask": [
   "For seconds with cold or sweets (pulp still alive), or throbbing for minutes to hours, waking at night (dying pulp)?",
   "Which tooth? Tap each one.",
   "Swelling, fever, trismus? Then an abscess.",
   "Upper molars, both cheeks, a blocked nose? Sinusitis.",
   "Pregnant? Dental care is safe and needed."
  ],
  "exam": ["teeth", "mouth-ears", "nodes"],
  "tests": [
   {"test": "xray-jaw", "supports": "At the dental unit", "against": ""}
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
    "role": "first-line",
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
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "avoid",
    "dose": {"text": "No antibiotic for a toothache without swelling or fever", "calc": null},
    "note": "It does not reach the pulp or stop the pain. The dentist opens, fills or takes out the tooth.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "msf-dental"]
   }
  ],
  "noFirstLineVerdict": "Dentist: at every hospital, not at a PHC or THC (HSS 2019). Filling, root treatment or extraction is the cure.",
  "sources": ["stg2024", "guide", "murtagh-ch41", "msf-dental"],
  "short": "Dental caries or pulpitis",
  "weights": {"mouth": 2.4, "headache": 0.1, "ear": 0.5},
  "signs": ["dental caries", "pulpitis", "deep cavity", "carious tooth"],
  "look": [
   {"sys": "ent", "text": "Cavity, black tooth; tap each one; gum beside it"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["caries", 3],
   ["tooth-tap", 2]
  ]
 }
});
