OPD_DATA.add("ddx", {
 "cervix-womb-cancer": {
  "name": "Cancer of the cervix or womb",
  "page": "cervical-cancer-adult",
  "ask": [
   "Bleeding after sex, between periods, or after the menopause?",
   "A watery, bloody or foul discharge for weeks that treatment did not clear?",
   "When was her last HPV test or Pap smear?",
   "HIV, first sex young, many births, smoking or doma?",
   "Weight loss, back pain, a swollen leg, little urine?"
  ],
  "exam": ["general", "abdomen", "vulva", "speculum", "bimanual", "nodes"],
  "tests": [
   {
    "test": "cervix-biopsy",
    "supports": "A growth, an ulcer, or a cervix that is hard or bleeds when touched",
    "against": ""
   },
   {
    "test": "cervical-screening",
    "supports": "None in the last 5 years",
    "against": "Clear: does not rule out cancer in a cervix that looks wrong"
   },
   {
    "test": "ultrasound-abdomen",
    "supports": "A thick womb lining after the menopause; swollen kidneys",
    "against": ""
   },
   {"test": "cbc", "supports": "How much blood is lost", "against": ""},
   {"test": "rft", "supports": "A growth that blocks the ureters", "against": ""},
   {"test": "hiv-rapid", "supports": "It raises the risk", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TRANEXAMIC ACID",
    "formulation": "Tranexamic acid 250mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 g (4 tablets) every 8 hours while it bleeds, for up to 5 days", "calc": null},
    "note": "For bleeding on the way to the hospital. Not with a clot now or before. Bleeding hard: pack the vagina, IV line, refer now.",
    "link": null,
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Tranexamic acid: the NEMF advises care in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: tranexamic acid builds up in poor kidney function: give less."
     }
    ],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Refer for a biopsy: within 2 weeks, today if she bleeds hard. No antibiotic trial when the cervix looks wrong. Bleeding after the menopause: ultrasound and a gynaecologist, always.",
  "sources": ["guide", "murtagh-ch97"],
  "short": "Cancer of the cervix or womb",
  "weights": {"vaginal-discharge": 0.8},
  "signs": [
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
  "look": [
   {"sys": "abdomen", "text": "A growth, an ulcer or a hard cervix"},
   {"sys": "nodes", "text": "Groin and neck nodes"}
  ],
  "first": [
   {
    "test": "cbc",
    "when": "bleeding",
    "needs": ["bleeding", "bleeds", "bleed", "pmb", "blood stained", "pale"]
   }
  ],
  "avoid": null,
  "act": {
   "text": "A growth on the cervix, or bleeding after the menopause: refer for a biopsy and ultrasound within 2 weeks, today if she bleeds hard. Not an infection until that is done",
   "words": [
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
    "unhealthy cervix with growth",
    "postmenopausal bleeding",
    "postmenopausal bleed",
    "postmenopausal bleeding pv",
    "postmenopausal spotting",
    "post menopausal bleeding",
    "post menopausal bleed",
    "post menopausal bleeding pv",
    "post menopausal spotting",
    "post menopause bleeding",
    "post menopause bleed",
    "post menopause bleeding pv",
    "post menopause spotting",
    "postmenopause bleeding",
    "postmenopause bleed",
    "postmenopause bleeding pv",
    "postmenopause spotting",
    "bleeding after menopause",
    "bleeding after the menopause",
    "bleeding pv after menopause",
    "bleeding pv after the menopause",
    "spotting after menopause",
    "spotting after the menopause",
    "pmb"
   ],
   "only": {
    "complaints": ["vaginal-discharge"]
   },
   "more": [
    {
     "text": "Blood at this age, after the menopause: refer for a biopsy and ultrasound within 2 weeks, today if she bleeds hard. Not an infection until that is done",
     "fromAge": 56,
     "only": {
      "complaints": ["vaginal-discharge"]
     },
     "words": [
      "blood stained",
      "blood tinged",
      "bloody discharge",
      "brownish",
      "brown discharge",
      "spotting",
      "bleeding pv",
      "pv bleeding",
      "vaginal bleeding",
      "bleeding after sex",
      "bleeding after intercourse",
      "bleeding after sexual intercourse",
      "bleeding after coitus",
      "bleeding after contact",
      "bleed after sex",
      "bleed after intercourse",
      "bleed after sexual intercourse",
      "bleed after coitus",
      "bleed after contact",
      "bleeding on sex",
      "bleeding on intercourse",
      "bleeding on sexual intercourse",
      "bleeding on coitus",
      "bleeding on contact",
      "bleeding during sex",
      "bleeding during intercourse",
      "bleeding during sexual intercourse",
      "bleeding during coitus",
      "bleeding during contact",
      "bleeding with sex",
      "bleeding with intercourse",
      "bleeding with sexual intercourse",
      "bleeding with coitus",
      "bleeding with contact",
      "bleeds after sex",
      "bleeds after intercourse",
      "bleeds after sexual intercourse",
      "bleeds after coitus",
      "bleeds after contact",
      "spotting after sex",
      "spotting after intercourse",
      "spotting after sexual intercourse",
      "spotting after coitus",
      "spotting after contact",
      "blood after sex",
      "blood after intercourse",
      "blood after sexual intercourse",
      "blood after coitus",
      "blood after contact",
      "postcoital bleeding",
      "post coital bleeding",
      "post coital bleed",
      "postcoital bleed",
      "contact bleeding",
      "postcoital spotting"
     ]
    }
   ]
  },
  "who": "f"
 }
});
