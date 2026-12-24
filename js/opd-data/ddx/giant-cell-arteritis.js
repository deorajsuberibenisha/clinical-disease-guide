OPD_DATA.add("ddx", {
 "giant-cell-arteritis": {
  "name": "Giant cell (temporal) arteritis",
  "page": "pmr-gca-adult",
  "ask": [
   "Over 50, with a new headache, often over one temple?",
   "Scalp tender when combing the hair or lying on the pillow?",
   "Pain in the jaw or tongue on chewing that eases with rest (jaw claudication)?",
   "Blurred or double vision, or a brief loss of sight in one eye? This is an emergency.",
   "Aching and stiffness of the shoulders and hips in the mornings (polymyalgia), tiredness, weight loss or fever?"
  ],
  "exam": ["general", "head-scalp", "eyes", "fundi"],
  "tests": [
   {
    "test": "cbc",
    "supports": "A high ESR, often over 50",
    "against": "A normal ESR makes it less likely but does not exclude it (Murtagh)"
   },
   {"test": "crp", "supports": "A raised CRP", "against": "Normal CRP and ESR together make it unlikely"}
  ],
  "treatment": [
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "40 to 60 mg (2 to 3 tablets) once daily, starting today; continue for about 4 weeks before slowly reducing",
     "calc": null
    },
    "note": "Start on suspicion, before any result, and refer within 24 hours; the same day if vision is affected. Treatment usually lasts 2 years or more: protect the stomach and bones, and check the glucose and BP (this guide's PMR and GCA chapter).",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch45", "neml2025"]
   },
   {
    "formulary": "METHYLPREDNISOLONE SUCCINATE",
    "formulation": "Methylprednisolone succinate 500mg powder for injection vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "500 mg to 1 g IV once daily for 3 to 5 days, for loss of vision (specialist)", "calc": null},
    "note": "Then prednisolone by mouth. Stocked at NRH and RRH.",
    "link": "#/drug/methylprednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 75mg enteric coated tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "75 mg once daily, in selected patients (specialist decision)", "calc": null},
    "note": "Low-dose aspirin may reduce strokes and sight loss (Murtagh; this guide's chapter). Give stomach protection with the steroid.",
    "link": "#/drug/aspirin",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Aspirin: the NEMF lists pregnancy as a caution; avoid high doses late in pregnancy. Paracetamol is the safer choice."
     },
     "breastfeeding": {
      "action": "warn",
      "text": "Aspirin: the NEMF lists breastfeeding as a caution; use paracetamol or ibuprofen instead."
     },
     "minAgeY": 16
    },
    "renal": [],
    "sources": ["guide", "murtagh-ch45", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Prednisolone is stocked from DH up. If giant cell arteritis is likely, refer the same day so the steroid starts today; if vision is affected, transfer at once.",
  "sources": ["guide", "murtagh-ch45"],
  "short": "Giant cell arteritis",
  "weights": {"headache": 2},
  "signs": ["jaw claudication", "tender temple", "tender scalp"],
  "look": [
   {"sys": "head", "text": "Thick, tender temporal artery with a weak pulse"},
   {"sys": "eyes", "text": "Reduced vision"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "If giant cell arteritis is likely: start the steroid today (see Treatment), before the results, and refer within 24 hours",
   "words": ["jaw claudication", "tender temple", "tender scalp"]
  },
  "fromAge": 50,
  "finds": [
   ["artery", 3],
   ["scalp-sore", 2],
   ["jaw-sore", 1],
   ["acuity", 2]
  ]
 }
});
