OPD_DATA.add("ddx", {
 "kidney-stone": {
  "name": "Renal or ureteric colic (urolithiasis)",
  "page": "stones-adult",
  "ask": [
   "Sudden severe loin pain going to the groin, testis or labia; cannot keep still?",
   "Haematuria, or stones before?",
   "Fever or shaking chills? An infected obstructed kidney kills within hours.",
   "One kidney, pregnant, or passing no urine?",
   "Over 60 and the first attack? Look at the aorta."
  ],
  "exam": ["general", "abdomen", "loin", "testes"],
  "tests": [
   {
    "test": "urine-re",
    "supports": "Red cells",
    "against": "No red cells does not exclude a stone; pus cells suggest infection"
   },
   {
    "test": "ultrasound-abdomen",
    "supports": "A wide kidney (hydronephrosis), or the stone",
    "against": "A small ureter stone is often missed"
   },
   {"test": "rft", "supports": "Raised creatinine: refer", "against": ""},
   {"test": "xray-abdomen", "supports": "Most stones show", "against": ""},
   {"test": "ct-abdomen", "supports": "Best test for a stone", "against": ""},
   {"test": "pregnancy-test", "supports": "Before an NSAID or an X-ray", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DICLOFENAC SODIUM",
    "formulation": "Diclofenac sodium 25mg/mL for both IM and IV injection (3mL) ampoule",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "75 mg deep IM; a second 75 mg after 30 minutes if needed", "calc": null},
    "note": "The best first choice for stone pain (this guide's stones chapter). Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": "#/drug/diclofenac",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diclofenac: avoid in pregnancy, especially from 20 weeks (this guide's diclofenac card; NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: diclofenac is not recommended in moderate renal impairment."
     },
     {"belowCrcl": 30, "action": "hide", "text": "NEMF: diclofenac is not recommended in severe renal impairment."}
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, when needed", "calc": null},
    "note": "For pain at home (STG 2024). Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["stg2024", "guide"]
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
    "note": "When an NSAID does not suit, and in pregnancy.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "When an NSAID is not enough or does not suit.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "TAMSULOSIN",
    "formulation": "Tamsulosin 0.4mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.4 mg once daily for up to 4 weeks, for a 5 to 10 mm stone low in the ureter", "calc": null},
    "note": "After surgical advice (STG 2024). Under 5 mm most pass by themselves; over 10 mm, refer. Can cause dizziness on standing. Drink enough for 2.5 to 3 L a day.",
    "link": "#/drug/tamsulosin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "Fever with an obstructed kidney: after cultures, then urgent drainage at a referral hospital (this guide's stones chapter). Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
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
    "note": "Where only 250 mg vials are stocked. First dose now, then transfer for drainage. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Renal colic (urolithiasis)",
  "weights": {"abdominal-pain": 2.2, "urine-symptoms": 1.5, "back-pain": 1.4, "joint-pain": 0.1},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Tender loin, soft abdomen"},
   {"sys": "general", "text": "Restless"}
  ],
  "first": [
   {"test": "urine-re", "when": null},
   {"test": "ultrasound-abdomen", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Possible infected obstructed kidney: IV antibiotics (see Treatment), ultrasound, refer now",
   "words": ["pyonephrosis", "infected hydronephrosis"],
   "all": [
    ["fever", "febrile", "rigors", "chills", "shivering"],
    [
     "loin to groin",
     "renal colic",
     "ureteric colic",
     "kidney stone",
     "kidney stones",
     "renal stone",
     "renal stones",
     "ureteric stone",
     "ureteric calculus",
     "renal calculus",
     "hydronephrosis"
    ]
   ]
  },
  "finds": [
   ["loin-tender", 3],
   ["restless", 3],
   ["hot-testis", 1]
  ],
  "often": "the abdomen is soft; test the urine for blood"
 }
});
