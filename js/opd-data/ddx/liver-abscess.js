OPD_DATA.add("ddx", {
 "liver-abscess": {
  "name": "Liver abscess (amoebic or pyogenic)",
  "page": "liverabscess-adult",
  "ask": [
   "Fever with right upper pain, worse on breathing or moving; pain in the right shoulder?",
   "Dysentery in the last weeks or months?",
   "Alcohol, diabetes, or gallstone disease?",
   "Weight loss and sweats for weeks?"
  ],
  "exam": ["general", "eyes", "abdomen", "chest"],
  "tests": [
   {
    "test": "ultrasound-abdomen",
    "supports": "One or more collections in the liver",
    "against": "A normal liver on ultrasound; repeat if the fever goes on"
   },
   {"test": "cbc", "supports": "High WBC, mild anaemia", "against": ""},
   {"test": "lft", "supports": "Raised ALP", "against": ""},
   {"test": "cxr", "supports": "A raised right diaphragm, or fluid at the right base", "against": ""},
   {"test": "blood-culture", "supports": "Grows the organism in a bacterial abscess", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "800 mg (2 tablets) 8-hourly for 7 to 10 days", "calc": null},
    "note": "Amoebic abscess. NEMF dose; this guide's chapter gives 750 mg 8-hourly. The medicine that clears amoebae from the bowel afterwards (diloxanide or paromomycin) is not on the NEML: ask the referral hospital.",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "If it may be bacterial, or you cannot tell: with metronidazole 500 mg IV 8-hourly (this guide's liver abscess chapter). Refer: over 5 cm needs draining. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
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
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily", "calc": null},
    "note": "Where only 250 mg vials are stocked. Give the first dose, then refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "500 mg (one 100 mL bottle) IV over 20 minutes, 8-hourly", "calc": null},
    "note": "With ceftriaxone, when it may be bacterial (this guide's liver abscess chapter).",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "neml2025"],
  "short": "Liver abscess",
  "weights": {"abdominal-pain": 0.9, "fever": 1.5, "chest-pain": 0.3},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Tender liver, or tender between the lower right ribs"},
   {"sys": "resp", "text": "Dull right base"}
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": null},
   {"test": "cbc", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["liver-tender", 3],
   ["ribs-right", 3],
   ["dull-right", 2],
   ["jaundice", 1],
   ["toxic", 1]
  ]
 }
});
