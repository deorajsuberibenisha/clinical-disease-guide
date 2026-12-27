OPD_DATA.add("ddx", {
 "prolapse": {
  "name": "Pelvic organ prolapse",
  "page": "prolapse-adult",
  "ask": [
   "Something coming down, worse on standing and at the end of the day, better lying down?",
   "How many births; heavy loads, a long cough, constipation?",
   "Does she push it back to pass urine or stool? Can she pass urine?",
   "A sore on it, or bleeding?",
   "Does it trouble her? What has she tried?"
  ],
  "exam": ["general", "abdomen", "vulva", "speculum", "bimanual"],
  "tests": [
   {"test": "urine-re", "supports": "Infection", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "Urine left behind; hydronephrosis; a mass that pushes it down",
    "against": ""
   },
   {"test": "rft", "supports": "Kinked ureters, in a large one", "against": ""},
   {"test": "cervix-biopsy", "supports": "A sore that stays", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Pelvic floor exercises for 4 months or more, lighter loads, treat the cough and constipation. A ring pessary, looked at every 6 months; an operation when it troubles her: refer. A sore on it that stays needs a biopsy. Cannot pass urine: push it back, catheter, refer.",
  "sources": ["guide", "murtagh-ch97"],
  "short": "Pelvic organ prolapse",
  "weights": {"vaginal-discharge": 0.3},
  "signs": [
   "uterine prolapse",
   "uv prolapse",
   "uterovaginal prolapse",
   "vaginal prolapse",
   "prolapse of uterus",
   "cystocele",
   "rectocele",
   "procidentia",
   "cervix at the introitus",
   "cervix outside"
  ],
  "look": [
   {"sys": "abdomen", "text": "Ask her to strain, also standing; a sore on it; the bladder"}
  ],
  "first": [],
  "avoid": null,
  "who": "f",
  "finds": [
   ["comes-down", 3]
  ]
 }
});
