OPD_DATA.add("ddx", {
 "eardrum-perforation": {
  "name": "Traumatic perforation of the eardrum",
  "page": "eardrum-perforation-barotrauma",
  "ask": [
   "Slap, blast, cotton bud, dive, head injury?",
   "Blood, sudden pain, dull hearing, ringing?",
   "Vertigo, facial palsy, clear fluid or great deafness? ENT today.",
   "Who did it? Safe at home?"
  ],
  "exam": ["ears", "hearing", "cranial", "balance"],
  "tests": [
   {"test": "audiogram", "supports": "At 2 months, or for a certificate", "against": ""},
   {"test": "ct-head", "supports": "After a head injury with blood or clear fluid", "against": ""}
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
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) 3 times a day for 7 days", "calc": null},
    "note": "Only when it becomes infected: pain, pus, fever.",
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
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "avoid",
    "dose": {"text": "No gentamicin in the ear, by injection or as drops", "calc": null},
    "note": "It can deafen for good, above all through a perforated tympanic membrane. The same for neomycin and polymyxin drops.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch39"]
   }
  ],
  "noFirstLineVerdict": "Keep it dry, nothing in the ear: no drops, no syringe, no swimming. 9 of 10 heal in 8 weeks. Look after 2 days, 1 and 2 months. A hole after 2 months: ENT. Write down what was seen, and who did it.",
  "sources": ["guide", "murtagh-ch39"],
  "short": "Traumatic perforation of the eardrum",
  "weights": {"ear": 0.8, "injury": 0.2},
  "signs": ["traumatic perforation", "ragged perforation"],
  "look": [
   {"sys": "ent", "text": "Ragged slit with blood; Weber to that side"},
   {"sys": "cns", "text": "Nystagmus, facial palsy"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["drum-torn", 3],
   ["fork-conductive", 2],
   ["hear-less", 1]
  ]
 }
});
