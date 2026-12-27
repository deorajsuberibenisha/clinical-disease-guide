OPD_DATA.add("ddx", {
 "stye-chalazion": {
  "name": "Hordeolum (stye) or chalazion",
  "page": "eyelid-disorders",
  "ask": [
   "Painful, red and for days: a stye. Painless, firm and for weeks: a chalazion?",
   "Redness spreading over the lid, fever, pain on moving the eye?",
   "Again and again? Diabetes, blepharitis.",
   "Same place each time, lashes lost, over 50? Biopsy."
  ],
  "exam": ["eyes"],
  "tests": [
   {"test": "rbs", "supports": "Styes again and again", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 1% eye ointment (250mg) soft gelatin capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "On the lid once a day for 5 days", "calc": null},
    "note": "",
    "link": "#/drug/chloramphenicol_eye",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) 3 times a day for 5 days", "calc": null},
    "note": "Only when it is severe or the redness spreads.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["stg2024", "neml2025"]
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Warm compress for 10 minutes, 4 times a day, then gentle massage towards the lashes. Never squeeze. A chalazion that stays for weeks: refer for drainage.",
  "sources": ["stg2024", "guide", "murtagh-ch40"],
  "short": "Stye or chalazion",
  "weights": {"eye": 1},
  "signs": ["stye", "sty", "styes", "hordeolum", "chalazion", "chalazia", "meibomian cyst"],
  "look": [
   {"sys": "eyes", "text": "One tender point at the lash line, or a firm lump in the lid"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["lid-lump", 3],
   ["lid-swollen", 1]
  ]
 }
});
