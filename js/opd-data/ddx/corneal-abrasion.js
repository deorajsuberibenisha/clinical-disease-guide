OPD_DATA.add("ddx", {
 "corneal-abrasion": {
  "name": "Corneal abrasion",
  "page": "eye-injury",
  "ask": [
   "Fingernail, leaf, paper, a contact lens?",
   "Severe pain, watering, cannot open the eye?",
   "A thorn, husk or leaf? It may become an ulcer: see daily.",
   "Metal at speed? Look for an open globe."
  ],
  "exam": ["eyes"],
  "tests": [
   {"test": "fluorescein", "supports": "A green patch: this is the diagnosis", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 1% eye ointment (250mg) soft gelatin capsule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Inside the lower lid 3 to 4 times a day for 5 days", "calc": null},
    "note": "No pad needed. The STG pads for 24 hours; studies show no gain.",
    "link": "#/drug/chloramphenicol_eye",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 0.3% eye drop (5mL)",
    "classes": ["fluoroquinolone"],
    "role": "alternative",
    "dose": {"text": "1 drop 4 times a day for 5 days", "calc": null},
    "note": "Better after a contact lens.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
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
    "sources": ["stg2024", "neml2025"]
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
  "noFirstLineVerdict": "See again the next day, until it is healed.",
  "sources": ["stg2024", "guide", "murtagh-ch40"],
  "short": "Corneal abrasion",
  "weights": {"eye": 1.1},
  "signs": ["corneal abrasion", "abrasion of cornea", "scratched cornea"],
  "look": [
   {"sys": "eyes", "text": "Green patch with fluorescein; upper lid turned"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["scratch-stain", 3],
   ["red-one", 2]
  ]
 }
});
