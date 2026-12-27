OPD_DATA.add("ddx", {
 "normal-discharge": {
  "name": "Physiological discharge (leucorrhoea)",
  "page": "vaginal-discharge-approach",
  "ask": [
   "Clear or white, no itch, no smell, no pain, no blood?",
   "More at mid-cycle, in pregnancy, on the pill, or with excitement?",
   "What worries her: weakness, infertility, an infection, the partner?",
   "Soap, washing inside, daily pads?",
   "Tired, low, or heavy periods?"
  ],
  "exam": ["general", "vulva", "speculum"],
  "tests": [
   {"test": "hb", "supports": "Tired or weak, and blaming the discharge", "against": ""},
   {"test": "pregnancy-test", "supports": "A late period, or more discharge than usual", "against": ""},
   {
    "test": "vaginal-swab",
    "supports": "Only when it is not clear that it is normal",
    "against": "Yeasts alone, without itch, are normal"
   }
  ],
  "treatment": [
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No antibiotic and no candidiasis tablet for a normal discharge", "calc": null},
    "note": "It does not help, and it harms the organisms that protect the vagina.",
    "link": "#/drug/metronidazole",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch97"]
   }
  ],
  "noFirstLineVerdict": "Explain that it is healthy: the vagina cleans itself, and the amount changes over the month, in pregnancy and on the pill. Water outside, nothing inside, cotton underwear. Tired or weak: look for the cause. Come back with itch, smell, blood or pain.",
  "sources": ["guide", "murtagh-ch97", "phuentsholing2022"],
  "short": "Physiological discharge",
  "weights": {"vaginal-discharge": 2.0},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Clear or white, healthy walls and cervix"}
  ],
  "first": [
   {
    "test": "hb",
    "when": "tired or weak",
    "needs": ["weakness", "body weakness", "weak", "tired", "fatigue", "dizzy", "dizziness", "pale", "heavy periods"]
   }
  ],
  "avoid": null,
  "against": [
   "itching",
   "itchy",
   "itch",
   "foul smell",
   "foul smelling",
   "fishy",
   "fishy smell",
   "bad smell",
   "blood stained",
   "bloody",
   "pus",
   "frothy",
   "curdy",
   "fever",
   "lower abdominal pain",
   "pelvic pain",
   "sore",
   "gush",
   "wet all the time",
   "growth on the cervix",
   "growth on cervix",
   "growth seen on the cervix",
   "growth seen on cervix",
   "growth in the cervix",
   "growth over the cervix",
   "growth at the cervix",
   "growth over cervix",
   "cervical growth",
   "cervical mass",
   "mass on the cervix",
   "mass on cervix",
   "ulcer on the cervix",
   "ulcer on cervix",
   "ulcerated cervix",
   "hard cervix",
   "cervix hard",
   "cervix ulcerated",
   "cauliflower growth",
   "fungating",
   "fungating mass",
   "fungating growth",
   "ca cervix",
   "carcinoma cervix",
   "cervical cancer",
   "cancer of the cervix",
   "cancer cervix",
   "endometrial cancer",
   "ca endometrium",
   "unhealthy cervix with growth"
  ],
  "who": "f",
  "finds": [
   ["healthy", 3]
  ]
 }
});
