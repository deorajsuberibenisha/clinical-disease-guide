OPD_DATA.add("ddx", {
 "pregnancy-breathless": {
  "name": "Physiological dyspnoea of pregnancy",
  "page": "heart-disease-pregnancy",
  "ask": [
   "Came slowly, from the first or middle months; fine at rest, and can talk while walking?",
   "Not normal: sudden, at rest, lying flat, at night, chest pain, palpitations, syncope, a cough, blood, unilateral leg swelling.",
   "A murmur, or rheumatic fever before?",
   "Hb this month? BP and urine protein today?"
  ],
  "exam": ["general", "heart", "jvp-legs", "chest", "calves"],
  "tests": [
   {"test": "hb", "supports": "", "against": "Under 11 g/dL: treat the anaemia"},
   {"test": "urine-re", "supports": "", "against": "Protein with hypertension: pre-eclampsia can fill the lungs"},
   {"test": "ecg", "supports": "", "against": "Abnormal: the heart or a pulmonary embolism"}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Say it only when the SpO₂, pulse, breathing rate, BP, chest, heart, legs and Hb are all normal. The body breathes more for two. See her again in 1 to 2 weeks, and at once with any sign that is not normal.",
  "sources": ["guide", "murtagh-ch38"],
  "short": "Physiological dyspnoea of pregnancy",
  "weights": {"breathlessness": 1.6},
  "signs": [],
  "look": [
   {"sys": "general", "text": "SpO₂, breathing rate, BP all normal"},
   {"sys": "cvs", "text": "No murmur, no raised JVP"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["murmur-flow", 1]
  ]
 }
});
