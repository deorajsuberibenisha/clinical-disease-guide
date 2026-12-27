OPD_DATA.add("ddx", {
 "valve-disease": {
  "name": "Valvular heart disease (rheumatic, or aortic stenosis)",
  "page": "valvular-heart-disease",
  "ask": [
   "Rheumatic fever or arthralgia as a child, or told of a murmur?",
   "Chest pain, syncope or breathlessness on effort: aortic stenosis?",
   "Pregnant, or planning to be? Refer now.",
   "Fever for days: the valve may be infected. Three blood cultures before any antibiotic.",
   "Irregular pulse, hemiparesis, or a stroke before?"
  ],
  "exam": ["general", "heart", "chest", "jvp-legs"],
  "tests": [
   {"test": "echo", "supports": "Which valve, and how bad", "against": "Normal excludes it"},
   {"test": "ecg", "supports": "Hypertrophic cardiomyopathy, AF", "against": ""},
   {"test": "cxr", "supports": "Large heart, fluid", "against": ""},
   {"test": "blood-culture", "supports": "Fever: infected valve", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "FUROSEMIDE",
    "formulation": "Furosemide 40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 to 40 mg (half to 1 tablet) each morning", "calc": null},
    "note": "For pedal oedema or pulmonary oedema. Go gently with aortic stenosis.",
    "link": "#/drug/furosemide",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Furosemide in pregnancy: only for fluid on the lungs or heart failure, with the specialist."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "BENZATHINE BENZYLPENICILLIN",
    "formulation": "Benzathine benzylpenicillin 44g (2.4 million IU) powder for injection (5mL) vial",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "1.2 million units (half of the 2.4 million vial) deep IM every 3 to 4 weeks", "calc": null},
    "note": "Rheumatic valve disease only: to stop the next attack, for years. Ask when the last one was given.",
    "link": "#/drug/benzathine_pen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide", "stg2024"]
   },
   {
    "formulary": "ISOSORBIDE DINITRATE",
    "formulation": "Isosorbide dinitrate 5mg sublingual tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No nitrate with aortic stenosis", "calc": null},
    "note": "The BP can fall suddenly.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer for an echocardiogram: within 2 weeks; today with syncope, breathlessness at rest, a fever or a pregnancy. No heavy work before it.",
  "sources": ["guide", "stg2024", "murtagh-ch30"],
  "short": "Valvular heart disease",
  "weights": {"chest-pain": 0.6, "breathlessness": 0.8, "dizziness": 0.4},
  "signs": [
   "murmur",
   "systolic murmur",
   "aortic stenosis",
   "mitral stenosis",
   "rheumatic heart disease",
   "rhd",
   "valve replacement"
  ],
  "look": [
   {"sys": "cvs", "text": "Murmur; slow, weak pulse"}
  ],
  "first": [
   {"test": "echo", "when": null}
  ],
  "avoid": "A nitrate when a murmur suggests aortic stenosis",
  "avoidOnly": {
   "complaints": ["chest-pain"]
  },
  "finds": [
   ["murmur-as", 3],
   ["murmur-ms", 3],
   ["murmur-ar", 3],
   ["murmur-mr", 3],
   ["slow-rising", 2],
   ["collapsing", 2],
   ["thrill", 2]
  ]
 }
});
