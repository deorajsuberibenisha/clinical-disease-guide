OPD_DATA.add("ddx", {
 "glomerulonephritis": {
  "name": "Glomerulonephritis",
  "page": "glomerular-adult",
  "ask": [
   "Cola or tea coloured, foamy urine, and less of it?",
   "Facial puffiness in the morning, pedal oedema, breathless?",
   "Sore throat or skin sores 2 to 6 weeks ago?",
   "Rash, arthralgia, haemoptysis, hepatitis B?"
  ],
  "exam": ["general", "heart", "jvp-legs", "chest", "abdomen", "skin"],
  "tests": [
   {"test": "urine-re", "supports": "Protein, red cells, casts", "against": ""},
   {"test": "rft", "supports": "Rising creatinine: refer the same day", "against": ""},
   {"test": "aso", "supports": "A recent streptococcal infection", "against": ""},
   {"test": "cbc", "supports": "Anaemia", "against": ""},
   {"test": "hbsag", "supports": "Hepatitis B can cause it", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Kidney size; no blockage", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "FUROSEMIDE",
    "formulation": "Furosemide 40mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "40 mg once daily, for swelling", "calc": null},
    "note": "Less salt, and fluids of 500 mL plus yesterday's urine (STG 2024). Weigh them every day. Check the potassium.",
    "link": "#/drug/furosemide",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Furosemide: NEMF pregnancy category C. Swelling and hypertension in pregnancy is pre-eclampsia until it is excluded."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "HYDRALAZINE",
    "formulation": "Hydralazine 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "25 mg twice daily, for hypertension", "calc": null},
    "note": "STG 2024 gives 25 to 50 mg a day. Not with marked tachycardia, cor pulmonale or a dissecting aneurysm; care with angina (NEMF).",
    "link": "#/drug/hydralazine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen or diclofenac", "calc": null},
    "note": "They harm the kidneys further.",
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
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Less salt, fluids of 500 mL plus yesterday's urine, BP and weight every day, and refer.",
  "sources": ["stg2024", "guide", "murtagh-ch64"],
  "short": "Glomerulonephritis",
  "weights": {"urine-symptoms": 0.9, "fever": 0, "headache": 0.2, "abdominal-pain": 0.2, "eye": 0.1, "mouth": 0.2},
  "signs": [],
  "look": [
   {"sys": "general", "text": "BP, facial puffiness"},
   {"sys": "cvs", "text": "Raised JVP, pedal oedema"},
   {"sys": "skin", "text": "Rash, old skin sores"}
  ],
  "first": [
   {"test": "urine-re", "when": null},
   {"test": "rft", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Possible nephritis: BP, urine protein, RFT and potassium today, and refer",
   "words": ["nephritis", "nephritic"],
   "all": [
    [
     "cola",
     "coke",
     "dark urine",
     "brown urine",
     "tea coloured urine",
     "smoky",
     "red urine",
     "blood in urine",
     "blood in the urine",
     "haematuria",
     "hematuria",
     "little urine",
     "less urine",
     "oliguria",
     "foamy",
     "frothy urine"
    ],
    [
     "facial swelling",
     "facial puffiness",
     "swelling of face",
     "swelling of the face",
     "puffy face",
     "puffy eyes",
     "swollen face",
     "face swelling",
     "periorbital swelling",
     "leg swelling",
     "swelling of legs",
     "swollen legs",
     "pedal oedema",
     "pedal edema",
     "breathless",
     "high bp"
    ]
   ],
   "only": {
    "complaints": ["urine-symptoms", "mouth"]
   }
  },
  "finds": [
   ["puffy", 3],
   ["raised", 2],
   ["oedema", 2],
   ["urine-dark", 2],
   ["purpura", 1]
  ]
 }
});
