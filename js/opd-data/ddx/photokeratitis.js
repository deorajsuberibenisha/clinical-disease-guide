OPD_DATA.add("ddx", {
 "photokeratitis": {
  "name": "Photokeratitis (snow blindness, arc eye)",
  "page": "photokeratitis",
  "ask": [
   "Snow, a high pass or welding, 6 to 12 hours before?",
   "Both eyes, very painful, streaming?",
   "Others of the group too?",
   "Metal grinding as well? Look for a foreign body."
  ],
  "exam": ["eyes"],
  "tests": [
   {"test": "fluorescein", "supports": "Fine dots all over both corneas", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 1% eye ointment (250mg) soft gelatin capsule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Inside the lower lid 3 times a day for 3 to 5 days", "calc": null},
    "note": "",
    "link": "#/drug/chloramphenicol_eye",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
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
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food", "calc": null},
    "note": "Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
   },
   {
    "formulary": "CYCLOPENTOLATE",
    "formulation": "Cyclopentolate 1% eye drop(5mL)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 drop in each eye, once", "calc": null},
    "note": "For the spasm. Never with a shallow anterior chamber or glaucoma. No driving until near vision is back. Stocked from DH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "LIGNOCAINE",
    "formulation": "Lignocaine 4% preservative free solution (5mL) vial",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No anaesthetic drops to take home", "calc": null},
    "note": "They stop the cornea healing and hide an ulcer.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Dark room, cold compresses. It heals in 1 to 2 days: see again after 24 hours. Next time: goggles or a welding mask.",
  "sources": ["guide", "murtagh-ch40"],
  "short": "Photokeratitis",
  "weights": {"eye": 0.4},
  "signs": ["photokeratitis", "snow blindness", "snow blind", "arc eye", "welders flash", "welding flash"],
  "look": [
   {"sys": "eyes", "text": "Both corneas: fine green dots"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["fine-dots", 3],
   ["red-both", 2]
  ]
 }
});
