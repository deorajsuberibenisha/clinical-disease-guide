OPD_DATA.add("ddx", {
 "painful-bladder": {
  "name": "Interstitial cystitis (bladder pain syndrome)",
  "page": "interstitial-cystitis",
  "ask": [
   "Pain that builds as the bladder fills and eases after passing urine?",
   "Months of it, with clean cultures?",
   "Worse with tea, coffee, chilli, sour fruit or alcohol?",
   "Over 40, or any blood? Exclude cancer first."
  ],
  "exam": ["general", "abdomen", "rectal", "bimanual"],
  "tests": [
   {"test": "urine-re", "supports": "Clean", "against": "Blood: refer for cystoscopy"},
   {"test": "urine-culture", "supports": "No growth, more than once", "against": ""},
   {"test": "urine-afb", "supports": "Excludes TB", "against": ""},
   {"test": "cystoscopy", "supports": "Excludes cancer", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "12.5 to 25 mg (half to 1 tablet) at night", "calc": null},
    "note": "Start low. Drowsiness, dry mouth, constipation. Not with a poor stream, glaucoma, heart block or a recent MI. Dangerous in overdose: small supplies.",
    "link": "#/drug/amitriptyline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Amitriptyline: NEMF pregnancy category C; only when clearly needed."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, when needed", "calc": null},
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
   }
  ],
  "noFirstLineVerdict": "Leave out what sets it off, train the bladder, and refer to exclude cancer. No more antibiotics without a positive culture.",
  "sources": ["guide", "murtagh-ch64"],
  "short": "Interstitial cystitis",
  "weights": {"urine-symptoms": 0.4, "fever": -2, "abdominal-pain": 0.3},
  "signs": [
   "better after passing urine",
   "relieved by passing urine",
   "relieved after passing urine",
   "relieved by voiding",
   "interstitial cystitis"
  ],
  "look": [],
  "first": [
   {"test": "urine-culture", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["suprapubic", 1]
  ],
  "often": "the urine test is clean too"
 }
});
