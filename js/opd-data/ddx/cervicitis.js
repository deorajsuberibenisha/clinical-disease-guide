OPD_DATA.add("ddx", {
 "cervicitis": {
  "name": "Cervicitis (gonorrhoea or chlamydia)",
  "page": "sti-adult",
  "ask": [
   "Yellow discharge, postcoital bleeding, or intermenstrual bleeding?",
   "Under 25, a new partner, or a partner with burning or a discharge?",
   "Lower abdominal pain, fever, or cervical motion tenderness? Then it is PID: 14 days of treatment.",
   "Pregnant?",
   "No speculum here? See the note under the ceftriaxone."
  ],
  "exam": ["general", "abdomen", "vulva", "speculum", "bimanual"],
  "tests": [
   {
    "test": "cervical-swab",
    "supports": "Gonorrhoea on the Gram stain",
    "against": "A clean smear does not rule it out, and says nothing about chlamydia"
   },
   {"test": "hiv-rapid", "supports": "Offer it to everyone with an STI", "against": ""},
   {"test": "syphilis", "supports": "With the HIV test", "against": ""},
   {"test": "pregnancy-test", "supports": "Changes the medicine", "against": ""},
   {"test": "cervical-screening", "supports": "Postcoital bleeding, or none in 5 years", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {"text": "1 g (4 vials of 250 mg) deep IM once", "calc": null},
    "note": "With doxycycline the same day: gonorrhoea and chlamydia together. For a cervix with pus or that bleeds when touched, a partner with an STI, or a high risk. No speculum: everyone with a visible discharge except plain candidiasis (STG 2024 leaves out no one). WHO 2024 gives 1 g; STG 2024 gives 250 mg. Mix with lignocaine 1%, never IV with it. No sex until 7 days after both are treated.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {"text": "100 mg twice daily for 7 days", "calc": null},
    "note": "With the ceftriaxone. Treat the partners of the last 2 months as well. No sex until 7 days after both are treated.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "ERYTHROMYCIN STEARATE",
    "formulation": "Erythromycin stearate 250mg tablet",
    "classes": ["macrolide"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 tablets) 6-hourly for 7 days", "calc": null},
    "note": "In place of doxycycline: pregnant, or doxycycline does not suit. The azithromycin tablet that the STG names is not on the NEML 2025. Not with simvastatin, ergotamine or other medicines that disturb the heart rhythm (NEMF).",
    "link": "#/drug/erythromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) 8-hourly for 7 days", "calc": null},
    "note": "For chlamydia in pregnancy when erythromycin does not suit or is not stocked.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer the same day for the injection that suits this patient, and treat the partners.",
  "sources": ["stg2024", "guide", "who-sti2021", "cdc-discharge2021", "phuentsholing2022"],
  "short": "Cervicitis (gonorrhoea, chlamydia)",
  "weights": {"vaginal-discharge": 1.9, "heavy-irregular-periods": 0.9},
  "signs": [
   "cervicitis",
   "pus from cervix",
   "pus from the cervix",
   "pus at the os",
   "pus at os",
   "mucopus",
   "mucopurulent",
   "bleeds on touch",
   "bleeds when touched",
   "friable cervix",
   "inflamed cervix",
   "cervix inflamed"
  ],
  "look": [
   {"sys": "abdomen", "text": "Pus at the cervix; bleeds when touched with a swab"}
  ],
  "first": [
   {"test": "cervical-swab", "when": "pus at the cervix"}
  ],
  "avoid": null,
  "who": "f",
  "finds": [
   ["cervix-pus", 3],
   ["cervix-bleeds", 3]
  ]
 }
});
