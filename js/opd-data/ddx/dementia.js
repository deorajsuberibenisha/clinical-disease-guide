OPD_DATA.add("ddx", {
 "dementia": {
  "name": "Dementia",
  "page": "dementia-adult",
  "ask": [
   "Slowly worse over months or years, attention normal?",
   "Lost on known ways, stove left on, money, medicines?",
   "Sudden step down, or worse in days: delirium on top?",
   "Low mood, deaf, poor vision, B12, thyroid, a fall, alcohol?"
  ],
  "exam": ["general", "cns", "gait", "motor", "ears", "eyes"],
  "tests": [
   {"test": "tsh", "supports": "", "against": ""},
   {"test": "vitamin-b12", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "syphilis", "supports": "", "against": ""},
   {"test": "hiv-rapid", "supports": "", "against": ""},
   {"test": "ct-head", "supports": "A fall, an anticoagulant, headache, gait change, or under 65", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No amitriptyline, promethazine, trihexyphenidyl or diazepam", "calc": null},
    "note": "They make the memory worse and bring on falls.",
    "link": "#/drug/amitriptyline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Three words, asked again after 3 minutes; a relative's account; then the treatable causes. Safety at home: stove, wandering, medicines. Support for the carer. Refer to psychiatry or neurology at JDWNRH to settle the diagnosis.",
  "sources": ["guide", "hss2019"],
  "short": "Dementia",
  "weights": {"consciousness": 0.9},
  "signs": ["dementia", "alzheimer", "alzheimers"],
  "look": [
   {"sys": "cns", "text": "Three words after 3 minutes; attention kept; gait"},
   {"sys": "ent", "text": "Hearing"},
   {"sys": "eyes", "text": "Vision"},
   {"sys": "nodes", "text": "Thyroid"}
  ],
  "first": [
   {"test": "tsh", "when": null},
   {"test": "vitamin-b12", "when": null},
   {"test": "cbc", "when": null},
   {"test": "rft", "when": null},
   {"test": "syphilis", "when": null},
   {"test": "hiv-rapid", "when": null},
   {"test": "ct-head", "when": "a fall, headache, gait change, or under 65"}
  ],
  "avoid": null,
  "finds": [
   ["disorientated", 2],
   ["shuffling", 1],
   ["confused", 1]
  ],
  "often": "test three words after 3 minutes, and the attention: months backwards"
 }
});
