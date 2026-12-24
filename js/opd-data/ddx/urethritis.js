OPD_DATA.add("ddx", {
 "urethritis": {
  "name": "Urethritis (gonorrhoea or chlamydia)",
  "page": "sti-adult",
  "ask": [
   "Discharge from the penis, or burning at the start of the stream? Thick and yellow suggests gonorrhoea; thin or clear, chlamydia.",
   "A new partner, or more than one, in the last 3 months? A partner with symptoms?",
   "Swollen or painful testis, sores, sore joints or red eyes?",
   "Treated already, and back again? Think of an untreated partner, trichomonas or a resistant germ, and refer.",
   "A woman with burning, but a clean urine test? Think of chlamydia."
  ],
  "exam": ["general", "penis", "testes", "nodes", "bimanual"],
  "tests": [
   {
    "test": "urine-re",
    "supports": "Pus cells without bacteria",
    "against": "Bacteria point to a bladder infection"
   },
   {
    "test": "urethral-swab",
    "supports": "Gonorrhoea on the Gram stain",
    "against": "A clean smear does not exclude chlamydia"
   },
   {"test": "hiv-rapid", "supports": "Offer it to everyone with an STI", "against": ""},
   {"test": "syphilis", "supports": "With the HIV test", "against": ""},
   {"test": "pregnancy-test", "supports": "Changes the medicine", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {"text": "1 g (4 vials of 250 mg) deep IM once", "calc": null},
    "note": "For gonorrhoea, and doxycycline with it for chlamydia: treat both the same day. WHO 2024 and this guide give 1 g; STG 2024 gives 250 mg. Mix with lignocaine 1%, never into a vein with it. No sex until 7 days after both are treated.",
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
    "note": "With the ceftriaxone. Treat the partners as well. No sex until 7 days after both are treated. No better after 7 days: refer (trichomonas, M. genitalium).",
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
    "note": "In place of doxycycline: pregnant, or doxycycline does not suit. Not with simvastatin, ergotamine or other medicines that disturb the heart rhythm (NEMF).",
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
    "note": "For chlamydia in pregnancy when erythromycin does not suit.",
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
   },
   {
    "formulary": "CEFIXIME",
    "formulation": "Cefixime 200mg tablet",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "800 mg (4 tablets) once", "calc": null},
    "note": "Only when the injection cannot be given. Stocked at RRH and NRH. Test again after treatment, because it fails more often.",
    "link": "#/drug/cefixime",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: smaller doses in poor kidney function; ask first."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "alternative",
    "dose": {"text": "240 mg (3 vials of 80 mg) deep IM once", "calc": null},
    "note": "Only when no cephalosporin can be given, and refer: the azithromycin 2 g that belongs with it is not on the NEML 2025 as a tablet.",
    "link": "#/drug/gentamicin",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Gentamicin: NEMF pregnancy category D."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer the same day for the injection that suits this patient, and treat the partners.",
  "sources": ["stg2024", "guide", "murtagh-ch108"],
  "short": "Urethritis (gonorrhoea, chlamydia)",
  "weights": {"urine-symptoms": 1.8, "fever": -1, "abdominal-pain": 0.2},
  "signs": [
   "urethral discharge",
   "penile discharge",
   "discharge from penis",
   "discharge from the penis",
   "pus from penis",
   "pus from the penis",
   "discharge per urethra",
   "gonorrhoea",
   "gonorrhea"
  ],
  "look": [
   {"sys": "abdomen", "text": "Discharge from the urethra"}
  ],
  "first": [
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["urethral-pus", 3]
  ]
 }
});
