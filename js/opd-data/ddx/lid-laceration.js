OPD_DATA.add("ddx", {
 "lid-laceration": {
  "name": "Eyelid laceration",
  "page": "eyelid-disorders",
  "ask": [
   "By what? Glass, metal, a bite?",
   "Through the margin, or near the inner corner (tear duct)?",
   "Vision normal? Every deep lid cut may hide an open globe.",
   "Last tetanus vaccine?"
  ],
  "exam": ["eyes", "general"],
  "tests": [],
  "treatment": [
   {
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 1% eye ointment (250mg) soft gelatin capsule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "On the wound 3 times a day", "calc": null},
    "note": "Then a gentle pad, no pressure.",
    "link": "#/drug/chloramphenicol_eye",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "If the last one was over 5 years ago, or it is not known. Under 3 doses ever: finish the course.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 days", "calc": null},
    "note": "The STG gives a systemic antibiotic and names none. A bite: see the bite screen. Stocked from DH.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Clean, cover, refer.",
  "sources": ["stg2024", "guide"],
  "short": "Eyelid laceration",
  "weights": {"eye": 0.1},
  "signs": [],
  "look": [
   {"sys": "eyes", "text": "Margin, inner corner, and the eyeball behind it"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["lid-cut", 3]
  ]
 }
});
