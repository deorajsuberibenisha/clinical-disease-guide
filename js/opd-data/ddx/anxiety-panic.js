OPD_DATA.add("ddx", {
 "anxiety-panic": {
  "name": "Anxiety disorder or panic attack",
  "page": "anxiety-adult",
  "ask": [
   "Attacks that peak within 10 minutes: palpitations, breathlessness, tingling hands or mouth, fear of dying?",
   "Between them: worry on most days, poor sleep, tired, cannot relax?",
   "Sharp for seconds or tight all day, and not brought on by effort?",
   "Low mood, thoughts of suicide, a loss, debt, violence at home, ara?",
   "A first attack after 40, a thyroid, a pulse over 140? Look for a cause in the body first."
  ],
  "exam": ["general", "heart", "chest", "neck", "cns"],
  "tests": [
   {"test": "ecg", "supports": "", "against": "Do one, once, and show them that it is normal"},
   {"test": "tsh", "supports": "Hyperthyroidism", "against": ""},
   {"test": "cbc", "supports": "Anaemia", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "FLUOXETINE",
    "formulation": "Fluoxetine 20mg Capsule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "20 mg (1 capsule) each morning after food; review after 2 to 4 weeks, then for at least 6 months",
     "calc": null
    },
    "note": "For anxiety or attacks that come back, not for one attack. First explain: the alarm of the body, frightening but not dangerous; breathe in for 4 seconds, out for 6. It can feel worse in the first week. Under 30, see them within a week and ask about suicide.",
    "link": "#/drug/fluoxetine",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Fluoxetine: NEMF pregnancy category C. Talking treatment first; refer (STG 2024)."
     },
     "breastfeeding": {"action": "warn", "text": "Fluoxetine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: use fluoxetine with caution in renal impairment."}
    ],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "12.5 to 25 mg (half to 1 tablet) at night, up by 25 mg a week; usually 25 to 100 mg",
     "calc": null
    },
    "note": "When sleep is poor. Dangerous in overdose: give few tablets if there is any risk of suicide. Not after a recent MI or with a heart rhythm problem.",
    "link": "#/drug/amitriptyline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Amitriptyline: NEMF pregnancy category C; only when clearly needed."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg (1 tablet) when needed, for 2 to 3 days at most", "calc": null},
    "note": "Added only for severe restlessness (STG 2024). Not for panic attacks that come back, and never long term: it is hard to stop. No driving.",
    "link": "#/drug/diazepam",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Diazepam: NEMF pregnancy category D."},
     "breastfeeding": {"action": "warn", "text": "Diazepam: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 30, "action": "warn", "text": "NEMF: start with small doses in severe renal impairment."}
    ],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Explain: the alarm of the body, frightening but not dangerous. Breathe in for 4 seconds and out for 6, for 5 minutes. PEMA helpline 1098, day and night. See them again in a week.",
  "sources": ["stg2024", "guide", "neml2025", "murtagh-ch30"],
  "short": "Anxiety or panic attack",
  "weights": {
   "chest-pain": 1.5,
   "breathlessness": 1.3,
   "dizziness": 1.7,
   "snake-bite": 0.5,
   "animal-bite": 0.3,
   "limb-weakness": 1.1,
   "fits": 0.5
  },
  "signs": ["panic attack", "panic attacks", "fear of dying"],
  "look": [
   {"sys": "general", "text": "Tachypnoea, tremor, sweaty hands"},
   {"sys": "nodes", "text": "Goitre"}
  ],
  "first": [
   {"test": "tsh", "when": "if the pulse stays fast"}
  ],
  "avoid": null,
  "against": [
   "st elevation",
   "swollen calf",
   "coughing blood",
   "on exertion",
   "murmur",
   "fever",
   "febrile",
   "fvr",
   "temp",
   "high temp",
   "pyrexia",
   "puo",
   "fuo"
  ],
  "finds": [
   ["anxious", 3],
   ["sighs", 3],
   ["warm-sweaty", 1],
   ["fine-tremor", 1],
   ["fast", 1]
  ]
 }
});
