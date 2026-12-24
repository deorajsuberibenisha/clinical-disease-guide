OPD_DATA.add("ddx", {
 "amoebic-dysentery": {
  "name": "Amoebic dysentery",
  "page": "amoebiasis",
  "ask": [
   "Blood and mucus that came on over days to weeks, with little or no fever?",
   "No better after 2 days of another antibiotic?",
   "Pain under the right ribs, or fever? Look for a liver abscess.",
   "Stream or untreated water, or someone at home with the same?"
  ],
  "exam": ["general", "hydration", "abdomen", "rectal"],
  "tests": [
   {
    "test": "stool-re",
    "supports": "Fresh stool, looked at within half an hour: moving amoebae with red cells inside. Send it on 3 days",
    "against": "Cysts alone do not prove it"
   },
   {"test": "ultrasound-abdomen", "supports": "Liver abscess, if the right upper side is tender", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg 8-hourly for 5 days", "calc": null},
    "note": "STG 2024. When amoebae are seen, or dysentery has not improved after 2 days of an antibiotic. If severe, this guide's chapter gives 500 to 750 mg 3 times a day for 7 to 10 days. No alcohol with it.",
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
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {"text": "200 to 400 mL after each loose stool, whatever else is given", "calc": null},
    "note": "One sachet in 1 L of boiled, cooled water, in small sips after vomiting. Go on eating.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 5mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroids while amoebae are possible", "calc": null},
    "note": "Steroids given to amoebic colitis can kill (this guide's ulcerative colitis chapter).",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch34"],
  "short": "Amoebic dysentery",
  "weights": {"diarrhoea-vomiting": 1, "abdominal-pain": 1, "fever": 0.6},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Tender liver; blood or mucus on the glove"}
  ],
  "first": [
   {"test": "stool-re", "when": null}
  ],
  "avoid": null,
  "against": [
   "melaena",
   "melena",
   "malena",
   "black stool",
   "black stools",
   "black motion",
   "black motions",
   "tarry stool",
   "tarry stools",
   "black tarry"
  ],
  "finds": [
   ["blood-mucus", 3],
   ["liver-tender", 1],
   ["rif-tender", 1]
  ]
 }
});
