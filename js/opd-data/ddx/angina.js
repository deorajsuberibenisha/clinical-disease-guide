OPD_DATA.add("ddx", {
 "angina": {
  "name": "Angina (narrow heart arteries)",
  "page": "angina-adult",
  "ask": [
   "Tight or heavy on effort, on a hill, in the cold or with anger; gone within 5 minutes of rest?",
   "The same pattern for weeks? If it is new this month, worse, longer or at rest, treat it as a heart attack: refer now.",
   "Fainting on effort, or a murmur: a tight aortic valve?",
   "Pale, a fast heart, a thyroid: does something make the heart work too hard?",
   "Diabetes, high BP, smoking or chewed tobacco, a heart attack in the family?"
  ],
  "exam": ["general", "heart", "chest", "jvp-legs"],
  "tests": [
   {"test": "ecg", "supports": "ST changes, or an old heart attack", "against": "Often normal between attacks"},
   {"test": "cbc", "supports": "Anaemia can bring it on", "against": ""},
   {"test": "lipids", "supports": "Before the statin, if quick", "against": ""},
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "echo", "supports": "Weak heart muscle, or a tight valve", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 75mg enteric coated tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "75 mg (1 tablet) once a day after food", "calc": null},
    "note": "Not with an ulcer or bleeding.",
    "link": "#/drug/aspirin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 16},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ATORVASTATIN",
    "formulation": "Atorvastatin 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "40 mg (4 tablets of 10 mg) every evening; up to 80 mg", "calc": null},
    "note": "Not with active liver disease (NEMF).",
    "link": "#/drug/atorvastatin",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Atorvastatin: NEMF pregnancy category X."},
     "breastfeeding": {"action": "warn", "text": "Atorvastatin: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ISOSORBIDE DINITRATE",
    "formulation": "Isosorbide dinitrate 5mg sublingual tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "5 mg under the tongue, sitting, when the pain starts; again after 5 minutes", "calc": null},
    "note": "Still there 5 minutes after the second one: come at once, as for a heart attack. Also 15 minutes before a climb. Only with a systolic BP over 90. Not within 1 to 2 days of sildenafil or tadalafil, and not with a tight aortic valve.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Isosorbide dinitrate: NEMF pregnancy category C."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METOPROLOL SUCCINATE",
    "formulation": "Metoprolol succinate 25mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "25 to 50 mg (1 to 2 tablets) once a day; up every 1 to 2 weeks to 100 to 200 mg", "calc": null},
    "note": "To prevent attacks: aim for a resting pulse of 55 to 60. The NEMF starts at 100 mg. Not with asthma, a pulse under 50, heart block or a wet, failing heart (NEMF).",
    "link": "#/drug/metoprolol",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Metoprolol: NEMF pregnancy category C; ask the specialist."},
     "breastfeeding": {"action": "warn", "text": "Metoprolol passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "AMLODIPINE",
    "formulation": "Amlodipine 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg (1 tablet) once a day; up to 10 mg", "calc": null},
    "note": "When metoprolol does not suit, or added to it. Not in unstable angina or with a tight aortic valve (NEMF).",
    "link": "#/drug/amlodipine",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Amlodipine: NEMF pregnancy category C."},
     "breastfeeding": {"action": "warn", "text": "Amlodipine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or other NSAID", "calc": null},
    "note": "They raise the risk of a heart attack. Paracetamol for other pains.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "No heavy work or climbs until seen. Refer this week for an ECG, an echocardiogram and treatment; at once if it comes at rest.",
  "sources": ["guide", "neml2025", "stg2024", "murtagh-ch30"],
  "short": "Angina",
  "weights": {"chest-pain": 1.8, "breathlessness": 0.6},
  "signs": ["known angina", "stable angina"],
  "look": [
   {"sys": "cvs", "text": "Murmur of a tight aortic valve"},
   {"sys": "general", "text": "BP, pallor"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Angina that is new, worse or at rest: treat it as a heart attack. ECG now, refer now",
   "words": ["unstable angina", "crescendo angina", "angina at rest", "rest angina", "pain at rest"],
   "only": {
    "complaints": ["chest-pain", "breathlessness"]
   }
  },
  "finds": [
   ["murmur-as", 2],
   ["pallor", 1]
  ],
  "often": "the story makes the diagnosis; do an ECG"
 }
});
