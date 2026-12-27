OPD_DATA.add("ddx", {
 "preseptal-cellulitis": {
  "name": "Preseptal cellulitis",
  "page": "orbital-cellulitis",
  "ask": [
   "After a stye, a scratch or an insect bite?",
   "Under the lid: is the eye white, does it move without pain, is the vision normal? If not, it is orbital cellulitis.",
   "Fever, toxic?",
   "Diabetes?"
  ],
  "exam": ["general", "eyes", "nose-sinuses"],
  "tests": [
   {"test": "cbc", "supports": "Fever or toxic", "against": ""},
   {"test": "ct-sinuses", "supports": "The eye cannot be seen, or no better in 24 to 48 hours", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 to 7 days", "calc": null},
    "note": "Look again every day. Stocked from DH.",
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
    "formulary": "CEPHALEXIN",
    "formulation": "Cefalexin 250mg capsule",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 8 hours for 5 to 6 days", "calc": null},
    "note": "In place of cloxacillin. Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV every 12 hours", "calc": null},
    "note": "Toxic, vomiting, or the eye cannot be seen: treat as orbital, and refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV, once, before the journey", "calc": null},
    "note": "Where only 250 mg vials are stocked (PHC, DH). Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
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
  "noFirstLineVerdict": "No tablet for it is stocked here: refer the same day.",
  "sources": ["guide", "neml2025"],
  "short": "Preseptal cellulitis",
  "weights": {"eye": 0.3},
  "signs": ["preseptal cellulitis"],
  "look": [
   {"sys": "eyes", "text": "Lift the lid: eye white, moves freely, vision normal, no proptosis"}
  ],
  "first": [
   {"test": "ct-sinuses", "when": "the eye cannot be seen"}
  ],
  "avoid": null,
  "finds": [
   ["white-under", 3],
   ["lid-swollen", 2],
   ["hot-dry", 1]
  ]
 }
});
