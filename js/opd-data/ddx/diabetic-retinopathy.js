OPD_DATA.add("ddx", {
 "diabetic-retinopathy": {
  "name": "Diabetic retinopathy or vitreous haemorrhage",
  "page": "diabetic-retinopathy",
  "ask": [
   "Years of diabetes, last HbA1c, last eye check?",
   "Sudden floaters, cobwebs or a red haze? Vitreous haemorrhage.",
   "BP, kidneys?",
   "Pregnant?"
  ],
  "exam": ["eyes", "fundi", "arms-bp"],
  "tests": [
   {"test": "rbs", "supports": "Every blurred vision", "against": ""},
   {"test": "hba1c", "supports": "Known diabetes", "against": ""},
   {"test": "eye-ultrasound", "supports": "The retina cannot be seen", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Sudden: eye team today, head up. Slow: refer within weeks. Sugar and BP under control; every person with diabetes has the retina checked once a year.",
  "sources": ["guide", "murtagh-ch65"],
  "short": "Diabetic retinopathy or vitreous haemorrhage",
  "weights": {"eye": 1},
  "signs": ["diabetic retinopathy", "retinopathy", "vitreous haemorrhage", "vitreous hemorrhage"],
  "look": [
   {"sys": "eyes", "text": "Red reflex; dots, blots and yellow spots on the retina"},
   {"sys": "cvs", "text": "BP"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "hba1c", "when": "known diabetes"}
  ],
  "avoid": null,
  "finds": [
   ["haemorrhage", 3],
   ["no-reflex", 2],
   ["acuity", 2]
  ]
 }
});
