OPD_DATA.add("ddx", {
 "sexual-assault": {
  "name": "After a sexual assault",
  "page": "assault-medicolegal",
  "ask": [
   "Is she safe now? Who came with her?",
   "When was it? HIV medicine works within 72 hours and the emergency pill within 120, the sooner the better.",
   "What does she want: treatment, evidence, the police? Ask before each step.",
   "Injuries, bleeding, a hand round the neck?",
   "Last period; HIV, hepatitis B and tetanus vaccines?"
  ],
  "exam": ["general", "skin", "abdomen", "vulva"],
  "tests": [
   {"test": "hiv-rapid", "supports": "Before the HIV medicine, without delaying it; again later", "against": ""},
   {"test": "pregnancy-test", "supports": "Before the emergency pill", "against": ""},
   {"test": "syphilis", "supports": "Today, and again later", "against": ""},
   {"test": "hbsag", "supports": "Before the vaccine, without delaying it", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DOLUTEGRAVIR (DTG) + LAMIVUDINE (3TC) + TENOFOVIR (TDF)",
    "formulation": "Dolutegravir 50mg + Lamivudine 300mg + Tenofovir 300mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 tablet once a day for 28 days, the first one now", "calc": null},
    "note": "Within 72 hours, best within hours. The NEML stocks it at JDWNRH and the regional hospitals only: phone at once. Not if she already has HIV: then her HIV clinic.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 50, "action": "warn", "text": "Tenofovir can harm weak kidneys: ask the HIV team."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "LEVONORGESTREL",
    "formulation": "Levonorgestrel 1.5mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1.5 mg (1 tablet) once, as soon as possible", "calc": null},
    "note": "Best within 72 hours; up to 120 hours it still works, but less well (WHO, this guide's assault chapter). When the pregnancy test is negative.",
    "link": "#/drug/levonorgestrel_ec",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Levonorgestrel: it does nothing once she is pregnant (NEMF category X)."},
     "breastfeeding": {"action": "warn", "text": "Levonorgestrel: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {"text": "1 g (4 vials of 250 mg) deep IM once", "calc": null},
    "note": "With doxycycline and metronidazole, for gonorrhoea, chlamydia and trichomonas. This guide's assault chapter gives 500 mg; 1 g is the gonorrhoea dose used on this screen (WHO 2024).",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {"text": "100 mg twice daily for 7 days", "calc": null},
    "note": "With the ceftriaxone.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg twice daily for 7 days", "calc": null},
    "note": "With the other two. No alcohol during it and for 3 days after (NEMF).",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "HEPATITIS B VACCINE",
    "formulation": "Hepatitis B vaccine injection with vaccine vial monitor (10mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 mL (20 micrograms) IM into the upper arm now, at 1 month and at 6 months", "calc": null},
    "note": "Unless she has had all three doses.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "ERYTHROMYCIN STEARATE",
    "formulation": "Erythromycin stearate 250mg tablet",
    "classes": ["macrolide"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 tablets) 6-hourly for 7 days", "calc": null},
    "note": "Pregnant, in place of doxycycline. Not with simvastatin, ergotamine or other medicines that disturb the heart rhythm (NEMF).",
    "link": "#/drug/erythromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer the same day. Safety first, her consent for every step, injuries treated, notes in her own words. Under 18: child protection. See her again within 2 weeks.",
  "sources": ["guide", "neml2025"],
  "short": "Sexual assault",
  "weights": {"vaginal-discharge": 0.25},
  "signs": [
   "sexual assault",
   "sexually assaulted",
   "sexual abuse",
   "sexually abused",
   "sexual violence",
   "sexual harassment",
   "rape",
   "raped",
   "alleged rape",
   "alleged sexual assault",
   "rape victim",
   "molested",
   "forced sex",
   "forced intercourse",
   "forced to have sex"
  ],
  "look": [
   {"sys": "skin", "text": "Injuries, also of the neck, arms and thighs: draw them"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Today: is she safe, injuries, her consent for each step. HIV medicine works only within 72 hours: phone the hospital that keeps it now. Refer the same day",
   "words": [
    "sexual assault",
    "sexually assaulted",
    "sexual abuse",
    "sexually abused",
    "sexual violence",
    "sexual harassment",
    "rape",
    "raped",
    "alleged rape",
    "alleged sexual assault",
    "rape victim",
    "molested",
    "forced sex",
    "forced intercourse",
    "forced to have sex"
   ],
   "only": {
    "complaints": ["vaginal-discharge"]
   },
   "unless": ["years ago", "year ago", "months ago", "in childhood", "as a child"],
   "more": [
    {
     "text": "Under 18 with an infection from sex: think of abuse. See her alone, keep her safe, call child protection today, tests for HIV and syphilis",
     "toAge": 17,
     "only": {
      "complaints": ["vaginal-discharge"]
     },
     "words": [
      "wart on vulva",
      "wart on the vulva",
      "wart on vagina",
      "wart in vagina",
      "wart in the vagina",
      "wart on labia",
      "wart on genitals",
      "wart on the genitals",
      "wart on private part",
      "wart on private parts",
      "wart in private part",
      "wart in private parts",
      "wart at vagina",
      "warts on vulva",
      "warts on the vulva",
      "warts on vagina",
      "warts in vagina",
      "warts in the vagina",
      "warts on labia",
      "warts on genitals",
      "warts on the genitals",
      "warts on private part",
      "warts on private parts",
      "warts in private part",
      "warts in private parts",
      "warts at vagina",
      "genital wart",
      "genital warts",
      "vulval warts",
      "vaginal warts",
      "anogenital warts",
      "condyloma",
      "condylomata",
      "condyloma acuminata",
      "condylomata acuminata",
      "gonorrhoea",
      "gonorrhea",
      "chlamydia",
      "trichomonas",
      "trichomoniasis",
      "syphilis positive",
      "syphilis reactive",
      "genital herpes",
      "sti",
      "std",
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
      "cervix inflamed",
      "genital injury",
      "vaginal tear",
      "torn hymen",
      "bruises on thighs"
     ]
    }
   ]
  },
  "who": "f"
 }
});
