OPD_DATA.add("ddx", {
 "missed-periods": {
  "name": "Missed periods: weight, stress, prolactin or early menopause",
  "page": "amenorrhoea-approach",
  "ask": [
   "Weight lost, hard training, exams, grief, a move or an illness?",
   "Milk from the breasts, headache, poor sight at the sides?",
   "Hot flushes or dryness before 40?",
   "Breastfeeding? Antipsychotic, metoclopramide, opioids, or the injection?",
   "Heavy bleeding at a birth, or an evacuation, before they stopped? Never had a period by 15?"
  ],
  "exam": ["general", "neck", "skin", "abdomen", "cns"],
  "tests": [
   {
    "test": "pregnancy-test",
    "supports": "Everyone. Clear, and the period still late: again after 1 week",
    "against": ""
   },
   {"test": "tsh", "supports": "Everyone after 3 months without a period", "against": ""},
   {
    "test": "fsh-prolactin",
    "supports": "After 3 months: high FSH, early menopause; high prolactin, a medicine or a tumour",
    "against": ""
   },
   {"test": "ultrasound-abdomen", "supports": "Never had a period, or pain each month", "against": ""},
   {"test": "rbs", "supports": "Weight loss with thirst", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Breastfeeding and the test clear: normal, explain. Else treat the cause: weight, meals, rest and stress first. A medicine that raises prolactin: ask the doctor who gave it, do not just stop it. Refer: no period for 6 months, no first period by 16 (by 14 without breasts), milk, headache with poor sight, or flushes before 40.",
  "sources": ["guide", "murtagh-ch94"],
  "short": "Weight, stress, prolactin or early menopause",
  "weights": {"heavy-irregular-periods": 0.3},
  "signs": [
   "galactorrhoea",
   "galactorrhea",
   "milk from breasts",
   "milk from breast",
   "prolactinoma",
   "hyperprolactinaemia",
   "hyperprolactinemia",
   "premature menopause",
   "early menopause",
   "anorexia nervosa"
  ],
  "look": [
   {"sys": "general", "text": "Weight and height"},
   {"sys": "skin", "text": "Milk from the breasts"},
   {"sys": "eyes", "text": "Sight at the sides"}
  ],
  "first": [
   {"test": "tsh", "when": "3 months without a period"},
   {"test": "fsh-prolactin", "when": "3 months without a period"}
  ],
  "avoid": null,
  "who": "f",
  "finds": [
   ["milk", 3],
   ["fields", 3],
   ["short", 1],
   ["wasted", 1],
   ["overweight", 1]
  ]
 }
});
