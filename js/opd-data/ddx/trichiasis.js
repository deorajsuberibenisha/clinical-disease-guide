OPD_DATA.add("ddx", {
 "trichiasis": {
  "name": "Trichiasis, entropion or ectropion",
  "page": "eyelid-malposition",
  "ask": [
   "Lashes that rub the eye? Plucks them out?",
   "Many sticky eyes in childhood (trachoma)? A scarred upper lid?",
   "Lid turned out, always watering? Facial palsy, leprosy?",
   "Can the eye close?"
  ],
  "exam": ["eyes", "cranial", "skin-nerves"],
  "tests": [
   {"test": "fluorescein", "supports": "Always: scratches of the cornea", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CARBOXYMETHYLCELLULOSE",
    "formulation": "Carboxymethyl cellulose 1% eye drop (10mL)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 to 2 drops every 3 to 4 hours when needed", "calc": null},
    "note": "Until the operation. Stocked from DH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 1% eye ointment (250mg) soft gelatin capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "At bedtime, while the cornea is scratched", "calc": null},
    "note": "Tape the lid shut at night if it does not close.",
    "link": "#/drug/chloramphenicol_eye",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer for lid surgery: soon when lashes touch the cornea, the same day when the cornea is cloudy.",
  "sources": ["guide"],
  "short": "Trichiasis, entropion or ectropion",
  "weights": {"eye": 0.3},
  "signs": ["trichiasis", "trachoma", "entropion", "ectropion"],
  "look": [
   {"sys": "eyes", "text": "Lashes on the cornea; scars under the upper lid"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["lashes-in", 3],
   ["scratch-stain", 2]
  ]
 }
});
