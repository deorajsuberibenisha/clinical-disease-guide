OPD_DATA.add("ddx", {
 "diphtheria": {
  "name": "Diphtheria",
  "page": "diphtheria",
  "ask": [
   "Not vaccinated, or vaccination status unknown?",
   "A grey-white membrane on the tonsils, throat or nose that sticks and bleeds if lifted?",
   "A swollen 'bull neck', hoarse voice or noisy breathing?",
   "A low fever, looking pale and unwell; contact with a case?"
  ],
  "exam": ["general", "mouth-ears", "neck", "nodes", "heart"],
  "tests": [
   {
    "test": "throat-swab",
    "supports": "Gram stain and culture (STG 2024): tell the laboratory diphtheria is suspected",
    "against": "Do not wait for the result to treat"
   },
   {"test": "cbc", "supports": "STG 2024 lists a CBC", "against": ""},
   {"test": "ecg", "supports": "Heart block or an arrhythmia from diphtheria myocarditis", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ERYTHROMYCIN STEARATE",
    "formulation": "Erythromycin stearate 250mg tablet",
    "classes": ["macrolide"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 tablets) four times daily for 14 days", "calc": null},
    "note": "STG 2024. Isolate the patient (droplet precautions), notify at once, and refer: antitoxin is the main treatment. Close contacts need a throat swab and antibiotics (this guide's diphtheria chapter).",
    "link": "#/drug/erythromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe renal impairment, maximum 1.5 g a day (risk to hearing)."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "BENZYLPENICILLIN (Penicillin G)",
    "formulation": "Benzylpenicillin 3g (5 million IU) powder for injection vial",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {
     "text": "1 to 2 million units (600 to 1,200 mg) IV 6-hourly until swallowing is easy, then oral penicillin to complete 14 days",
     "calc": null
    },
    "note": "This guide's diphtheria chapter. Stocked to PHC.",
    "link": "#/drug/benzylpenicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, a full first dose, then half that dose every 4 to 5 hours."
     },
     {
      "belowCrcl": 10,
      "action": "warn",
      "text": "NEMF: CrCl under 10, a full first dose, then half that dose every 8 to 10 hours."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Erythromycin is stocked from DH up. Isolate the patient, notify the district health officer and the Vaccine Preventable Disease Programme now (diphtheria antitoxin is not on the NEML 2025), give benzylpenicillin, and refer.",
  "sources": ["stg2024", "guide", "murtagh-ch61"],
  "short": "Diphtheria",
  "weights": {"sore-throat": 2, "fever": 1, "limb-weakness": 0.15},
  "signs": ["membrane", "pseudomembrane", "bull neck"],
  "look": [
   {"sys": "ent", "text": "Grey membrane that bleeds if lifted"},
   {"sys": "nodes", "text": "Swollen bull neck"},
   {"sys": "cvs", "text": "Irregular pulse"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Possible diphtheria: isolate, notify, start the antibiotic, and refer for antitoxin",
   "words": ["membrane", "pseudomembrane", "bull neck"]
  },
  "finds": [
   ["membrane", 3],
   ["bull", 3],
   ["irregular", 2],
   ["no-voice", 2]
  ]
 }
});
