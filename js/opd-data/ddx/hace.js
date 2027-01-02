OPD_DATA.add("ddx", {
 "hace": {
  "name": "High-altitude cerebral oedema",
  "page": "altitude-adult",
  "ask": [
   "Over 2500 m, came up in the last days?",
   "Headache, vomiting, then unsteady or odd?",
   "Cannot walk heel to toe in a straight line?",
   "Breathless at rest too (high-altitude pulmonary oedema)?"
  ],
  "exam": ["general", "cns", "gait", "balance", "resp-look", "fundi"],
  "tests": [
   {"test": "rbs", "supports": "", "against": "Low: that is the cause"},
   {"test": "ct-head", "supports": "Only after the descent, when it does not clear", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "8 mg orally, IM or IV now, then 4 mg 4 times a day", "calc": null},
    "note": "Beside the descent, never in its place.",
    "link": null,
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Dexamethasone: the NEMF advises avoiding it in breastfeeding; this guide's card calls it compatible."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "To keep the SpO₂ over 90%", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Go down now, by 1000 m if possible, carried and never alone, also at night. Pressure bag only while descent is impossible. Ring for the helicopter when the road is closed.",
  "sources": ["stg2024", "guide"],
  "short": "High-altitude cerebral oedema",
  "weights": {"consciousness": 0.5},
  "signs": ["hace", "high altitude cerebral oedema", "high altitude cerebral edema"],
  "look": [
   {"sys": "cns", "text": "Heel to toe in a straight line: falls off"},
   {"sys": "eyes", "text": "Swollen discs"},
   {"sys": "resp", "text": "Crackles, breathless at rest"}
  ],
  "first": [
   {"test": "rbs", "when": null}
  ],
  "avoid": "Sleeping it off at the same altitude",
  "act": {
   "text": "Confused, drowsy or unsteady at altitude: cerebral oedema. Descend now, also at night, never alone; oxygen, treat (see Treatment), pressure bag only when descent is impossible",
   "words": [],
   "all": [
    [
     "confused",
     "confusion",
     "disoriented",
     "disorientation",
     "not oriented",
     "delirium",
     "delirious",
     "altered sensorium",
     "altered mental status",
     "altered behaviour",
     "altered consciousness",
     "encephalopathy",
     "drowsy",
     "drowsiness",
     "lethargic",
     "stupor",
     "obtunded",
     "hard to wake",
     "semi conscious",
     "semiconscious",
     "not fully conscious",
     "low gcs",
     "gcs low",
     "unconscious",
     "unresponsive",
     "coma",
     "comatose",
     "not waking",
     "not waking up",
     "not responding",
     "hallucinations",
     "hallucinating",
     "seeing things",
     "agitated",
     "abnormal behaviour",
     "staring"
    ],
    [
     "altitude",
     "high altitude",
     "trek",
     "trekking",
     "climbing",
     "high pass",
     "laya",
     "lunana",
     "base camp",
     "4000 m",
     "4500 m",
     "5000 m",
     "came from low altitude",
     "ams headache",
     "flew to paro"
    ]
   ],
   "only": {
    "complaints": ["consciousness"]
   }
  },
  "avoidOnly": {
   "complaints": ["consciousness"]
  },
  "finds": [
   ["heel-toe", 3],
   ["unsteady", 3],
   ["papilloedema", 2],
   ["confused", 2],
   ["drowsy", 2],
   ["crackles-bases", 1]
  ]
 }
});
