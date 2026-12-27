OPD_DATA.add("ddx", {
 "unfit-overweight": {
  "name": "Physical deconditioning or obesity",
  "page": "obesity-adult",
  "ask": [
   "Only on effort, never at rest, lying flat or at night?",
   "Less walking since an illness, a birth or a desk job? Weight up?",
   "Loud snoring, sleepy by day, a headache on waking? The breathing stops in sleep.",
   "Are all of these normal: SpO₂ at rest and after stairs, Hb, ECG, X-ray, peak flow? If not, look again."
  ],
  "exam": ["general", "chest", "heart"],
  "tests": [
   {"test": "hb", "supports": "", "against": "Low: treat the anaemia first"},
   {"test": "ecg", "supports": "", "against": "Abnormal: the heart"},
   {"test": "cxr", "supports": "", "against": "Abnormal: the lungs or the heart"},
   {"test": "tsh", "supports": "Hypothyroidism", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Only after the tests are normal. Walk until a little breathless, 10 minutes a day at first, a little more each week, up to 30 minutes on most days; smaller plates, half of it vegetables. See them again in 6 to 8 weeks: no better means look again.",
  "sources": ["guide", "murtagh-ch38"],
  "short": "Deconditioning or obesity",
  "weights": {"breathlessness": 0.5},
  "signs": [],
  "look": [
   {"sys": "general", "text": "BMI, neck size; SpO₂ after stairs"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["overweight", 3]
  ]
 }
});
