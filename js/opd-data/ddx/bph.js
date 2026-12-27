OPD_DATA.add("ddx", {
 "bph": {
  "name": "Benign prostatic hyperplasia (BPH)",
  "page": "bph-adult",
  "ask": [
   "Slow to start, weak stream, dribbling, or never feeling empty?",
   "How many times at night, and how much does it trouble him?",
   "Burning or fever (infection)? Blood?",
   "Cold tablets, amitriptyline, dicyclomine, opioids? All make it worse.",
   "Bone pain or weight loss? Think of cancer."
  ],
  "exam": ["general", "abdomen", "rectal"],
  "tests": [
   {"test": "urine-re", "supports": "Infection, blood, glucose", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "How much urine is left after passing it, prostate size, hydronephrosis",
    "against": ""
   },
   {"test": "rft", "supports": "Back pressure on the kidneys", "against": ""},
   {
    "test": "psa",
    "supports": "Only after talking it over, or with a hard prostate",
    "against": "Raised by infection and retention too"
   }
  ],
  "treatment": [
   {
    "formulary": "TAMSULOSIN",
    "formulation": "Tamsulosin 0.4mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "0.4 mg once daily at night", "calc": null},
    "note": "When the symptoms trouble him. Works within days. Not for a man who faints, or whose BP falls on standing (NEMF); tell an eye surgeon before a cataract operation. STG 2024 leaves the start to a surgeon; this guide starts it after the basic checks.",
    "link": "#/drug/tamsulosin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024", "neml2025"]
   },
   {
    "formulary": "FINASTERIDE",
    "formulation": "Finasteride 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg once daily, with tamsulosin, for a large prostate", "calc": null},
    "note": "Takes 6 months to work, and halves the PSA. A pregnant woman must not touch broken tablets (NEMF).",
    "link": "#/drug/finasteride",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024", "neml2025"]
   },
   {
    "formulary": "DICYCLOMINE",
    "formulation": "Dicyclomine 10mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No dicyclomine, amitriptyline or cold tablets", "calc": null},
    "note": "They can stop the urine altogether.",
    "link": "#/drug/dicyclomine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Less to drink in the evening, less tea and alcohol, and time to empty twice. Refer if it troubles him, over 250 mL is left, or there is blood, infection or a raised creatinine.",
  "sources": ["stg2024", "guide", "murtagh-ch105"],
  "short": "Benign prostatic hyperplasia (BPH)",
  "weights": {"urine-symptoms": 2, "fever": -1, "abdominal-pain": 0.2},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Bladder above the pubis; prostate large and smooth"}
  ],
  "first": [
   {"test": "urine-re", "when": null},
   {"test": "ultrasound-abdomen", "when": "urine left in the bladder"}
  ],
  "avoid": null,
  "fromAge": 45,
  "who": "m",
  "finds": [
   ["prostate-large", 3],
   ["bladder", 2]
  ]
 }
});
