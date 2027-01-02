OPD_DATA.add("ddx", {
 "compartment-syndrome": {
  "name": "Acute compartment syndrome",
  "page": "compartment-adult",
  "ask": [
   "Pain far worse than the injury, and rising despite medicine?",
   "Worse when you stretch the fingers or toes?",
   "A cast, a tight bandage, a burn all round, a crush?",
   "Numb, weak or cold beyond it? These come late."
  ],
  "exam": ["limb", "msk"],
  "tests": [
   {"test": "ck", "supports": "Muscle death; do not wait for it", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Severe pain. Watch the breathing and the BP.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Open the cast and every layer to the skin, limb level with the heart, nil by mouth, surgeon now: fasciotomy within 6 hours. A pulse does not exclude it.",
  "sources": ["guide", "murtagh-ch122"],
  "short": "Compartment syndrome",
  "weights": {"injury": 0.4, "limb-weakness": 0.25},
  "signs": ["compartment syndrome", "pain on passive stretch"],
  "look": [
   {"sys": "msk", "text": "Stretch the fingers or toes: far more pain; tight, hard"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Pain far worse than the injury, or worse on stretching the fingers or toes: compartment syndrome. Open the cast and every layer to the skin, limb level with the heart, surgeon now; a pulse does not exclude it",
   "words": [
    "compartment syndrome",
    "pain on passive stretch",
    "pain out of proportion",
    "pain on stretching",
    "pain on stretch",
    "pain on passive stretch",
    "tense swelling",
    "very tense",
    "compartment syndrome",
    "tight cast",
    "cast tight",
    "plaster tight",
    "tight plaster"
   ],
   "all": [
    ["cast", "plaster", "pop", "tight bandage"],
    [
     "severe pain",
     "pain increasing",
     "increasing pain",
     "numb",
     "swollen fingers",
     "swollen toes",
     "blue fingers",
     "blue toes",
     "cannot move fingers",
     "cannot move toes"
    ]
   ],
   "only": {
    "complaints": ["injury"]
   }
  },
  "finds": [
   ["stretch-pain", 3],
   ["tense-limb", 3],
   ["numb-beyond", 2],
   ["weak-beyond", 2],
   ["no-pulse", 1]
  ]
 }
});
