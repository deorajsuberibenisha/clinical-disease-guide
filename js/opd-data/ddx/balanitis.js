OPD_DATA.add("ddx", {
 "balanitis": {
  "name": "Balanitis (sore foreskin)",
  "page": "balanitis",
  "ask": [
   "Red, itchy or sore under the foreskin, with a smell or white patches?",
   "Diabetes, or thirst and passing a lot? Often the first sign.",
   "Can the foreskin be drawn back, and does it go forward again?",
   "A new partner? A sore or lump that does not heal (cancer)?"
  ],
  "exam": ["general", "penis", "nodes"],
  "tests": [
   {"test": "rbs", "supports": "Diabetes: test everyone", "against": ""},
   {"test": "urine-re", "supports": "Glucose; infection", "against": ""},
   {"test": "syphilis", "supports": "If there is a sore or a new partner, with an HIV test", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Thin layer under the foreskin twice daily for 2 weeks", "calc": null},
    "note": "Wash with plain or salt water every day, dry it, no soap. This guide's chapter names clotrimazole cream, which is not on the NEML; this is the cream that is.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "FLUCONAZOLE",
    "formulation": "Fluconazole 100mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "150 mg (one and a half tablets) once", "calc": null},
    "note": "When the cream is not enough. Not with medicines that disturb the heart rhythm (NEMF).",
    "link": "#/drug/fluconazole",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Fluconazole: NEMF pregnancy category C, and STG 2024 does not use it in pregnancy. Use the vaginal tablet for 6 nights."
     },
     "breastfeeding": {"action": "warn", "text": "Fluconazole: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025"],
  "short": "Balanitis",
  "weights": {"urine-symptoms": 0.5, "fever": -1, "rash-itch": 0.2},
  "signs": ["foreskin", "phimosis", "red glans", "balanitis"],
  "look": [
   {"sys": "abdomen", "text": "Under the foreskin: red, white patches, sores"}
  ],
  "first": [
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "who": "m",
  "finds": [
   ["glans-red", 3],
   ["tight-foreskin", 2]
  ]
 }
});
