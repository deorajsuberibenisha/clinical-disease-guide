OPD_DATA.add("ddx", {
 "low-calcium": {
  "name": "Hypocalcaemia (tetany)",
  "page": "hypoparathyroidism",
  "ask": [
   "Tingling round the mouth and in the fingers, hands that cramp shut?",
   "Neck operation ever? Renal failure, little sun, bone pain?",
   "Tachypnoea with fear gives the same: slow it down and look again.",
   "Seizure, noisy breathing?"
  ],
  "exam": ["general", "motor", "cranial", "pulse", "neck"],
  "tests": [
   {"test": "calcium", "supports": "Low", "against": "Normal: overbreathing"},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "ecg", "supports": "Long QT", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CALCIUM GLUCONATE",
    "formulation": "Calcium gluconate 100mg/mL injection (10mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Spasm, seizure or long QT: 10 mL (1 ampoule) IV slowly over 10 minutes, once more if it goes on",
     "calc": null
    },
    "note": "On the ECG, into a big vein: it burns the skin if it leaks. Not with digoxin. Stocked from DH.",
    "link": "#/drug/calcium_gluconate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CALCIUM CARBONATE",
    "formulation": "Calcium carbonate 1250mg (elemental calcium 500mg) tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet (500 mg of calcium) twice daily with food", "calc": null},
    "note": "Mild, and after the injection. Not with renal calculi (NEMF).",
    "link": "#/drug/calcium_carbonate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Tap in front of the ear: the face twitches. BP cuff above the systolic for 3 minutes: the hand cramps. Refer for the cause and for vitamin D in its active form.",
  "sources": ["guide", "neml2025"],
  "short": "Hypocalcaemia (tetany)",
  "weights": {"limb-weakness": 0.7, "fits": 0.5},
  "signs": ["hypocalcaemia", "hypocalcemia", "low calcium", "chvostek", "trousseau", "carpopedal spasm", "tetany"],
  "look": [
   {"sys": "cns", "text": "Tap in front of the ear; BP cuff up for 3 minutes"},
   {"sys": "nodes", "text": "Scar of a neck operation"}
  ],
  "first": [
   {"test": "calcium", "when": null},
   {"test": "ecg", "when": "QT"},
   {"test": "rft", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Hands that cramp shut, with a seizure, noisy breathing, or after a neck operation: calcium and ECG now, treat at once (see Treatment), refer",
   "words": [],
   "all": [
    [
     "seizure",
     "seizures",
     "fits",
     "noisy breathing",
     "stridor",
     "neck surgery",
     "thyroid surgery",
     "thyroidectomy",
     "after thyroid operation"
    ]
   ],
   "sites": ["tetany"],
   "only": {
    "complaints": ["limb-weakness"]
   }
  },
  "finds": [
   ["trousseau", 3],
   ["chvostek", 3],
   ["fine-tremor", 1],
   ["stridor", 1],
   ["fits-now", 1]
  ]
 }
});
