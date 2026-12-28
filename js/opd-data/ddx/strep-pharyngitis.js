OPD_DATA.add("ddx", {
 "strep-pharyngitis": {
  "name": "Streptococcal tonsillopharyngitis (group A)",
  "page": "tonsillopharyngitis",
  "ask": [
   "Fever, tonsillar exudate, and tender anterior cervical nodes?",
   "No cough and no rhinorrhoea? Use the Centor score (see the approach).",
   "Rheumatic fever or rheumatic heart disease before? Then treat every streptococcal pharyngitis fully.",
   "Could it be infectious mononucleosis instead: a teenager or young adult, very tired, with lymph nodes at the back of the neck? Then avoid amoxicillin.",
   "How many throat infections this year? Frequent ones may need an ENT opinion on tonsillectomy."
  ],
  "exam": ["general", "mouth-ears", "nodes", "skin", "heart"],
  "tests": [
   {
    "test": "throat-swab",
    "supports": "Group A streptococcus grows",
    "against": "No growth makes strep unlikely. Seldom needed: healthy carriers also grow it"
   },
   {
    "test": "cbc",
    "supports": "Raised neutrophils fit a bacterial infection",
    "against": "Many lymphocytes, some atypical, point to infectious mononucleosis"
   }
  ],
  "treatment": [
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 capsules) three times daily for 10 days (STG 2024: 7 to 10 days)", "calc": null},
    "note": "The STG 2024 choice. Finish the course: it prevents rheumatic fever. Murtagh prefers penicillin V for tonsillitis, because if the illness is really infectious mononucleosis most patients get a widespread rash with amoxicillin (about half with penicillin). When infectious mononucleosis is likely, check a blood count before giving any antibiotic.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "PHENOXYMETHYLPENICILLIN (Penicillin V)",
    "formulation": "Phenoxymethylpenicillin 250mg tablet",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 tablets) twice daily for 10 days", "calc": null},
    "note": "The narrow-spectrum choice of Murtagh and this guide's tonsillitis chapter; stocked to PHC. The NEMF dose is 500 mg 6-hourly.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, give it every 12 to 16 hours."}
    ],
    "sources": ["guide", "murtagh-ch61", "neml2025"]
   },
   {
    "formulary": "BENZATHINE BENZYLPENICILLIN",
    "formulation": "Benzathine benzylpenicillin 44g (2.4 million IU) powder for injection (5mL) vial",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "1.2 million units (half of a 2.4 million unit vial) deep IM once", "calc": null},
    "note": "One injection in place of tablets when a 10-day course is unlikely to be finished, for example when the patient lives far away. Have adrenaline ready, as with any penicillin injection.",
    "link": "#/drug/benzathine_pen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch61", "neml2025"]
   },
   {
    "formulary": "ERYTHROMYCIN STEARATE",
    "formulation": "Erythromycin stearate 250mg tablet",
    "classes": ["macrolide"],
    "role": "alternative",
    "dose": {"text": "250 mg (1 tablet) four times daily for 10 days", "calc": null},
    "note": "For a penicillin allergy (the NEMF dose for respiratory infections in penicillin allergy). This guide's chapter and Murtagh use oral azithromycin, which is not on the NEML 2025. Stomach upset is common.",
    "link": "#/drug/erythromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "CEPHALEXIN",
    "formulation": "Cefalexin 250mg capsule",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) twice daily for 10 days", "calc": null},
    "note": "For a penicillin allergy that was not anaphylaxis (NEMF dose; Murtagh uses 1 g twice daily).",
    "link": "#/drug/cefalexin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 10,
      "action": "warn",
      "text": "CrCl under 10: 250 to 500 mg every 12 to 24 hours (this guide's cefalexin card)."
     }
    ],
    "sources": ["guide", "murtagh-ch61", "neml2025"]
   },
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "10 mg (2.5 mL) IM once, for very severe pain or dysphagia", "calc": null},
    "note": "Optional, alongside the antibiotic. Look for a peritonsillar abscess first.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Dexamethasone: the NEMF advises avoiding it in breastfeeding; this guide's card calls it compatible."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "murtagh-ch61"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch61"],
  "short": "Streptococcal pharyngitis",
  "weights": {"sore-throat": 2, "fever": 2, "cough": -1, "rash-itch": 0.2, "ear": 0.5},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Swollen tonsils with pus"},
   {"sys": "nodes", "text": "Tender nodes at the front of the neck"},
   {"sys": "cvs", "text": "Murmur of old rheumatic heart disease"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["tonsil-pus", 3],
   ["front-tender", 3],
   ["sandpaper", 2],
   ["palate-spots", 2],
   ["murmur-mr", 1]
  ]
 }
});
