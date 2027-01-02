OPD_DATA.add("ddx", {
 "nerve-pressure": {
  "name": "Radial or peroneal nerve palsy (wrist drop, foot drop)",
  "page": "radial-peroneal-nerve-palsy",
  "ask": [
   "Wrist drop: slept on the arm, alcohol, crutches, tight plaster, broken humerus?",
   "Foot drop: sat cross-legged, squatted for hours, lost weight, plaster below the knee?",
   "Back pain down the leg, or the foot also cannot turn in? The L5 root.",
   "Thick nerve, numb patch? Leprosy. Battery work? Lead."
  ],
  "exam": ["motor", "sensory", "leg-nerves", "skin-nerves", "limb", "back"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "nerve-conduction", "supports": "No better after 3 weeks", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Take the pressure off: no cross-legged sitting, no crutch in the axilla, open a tight plaster now. Splint the wrist up, or the foot at a right angle. Physiotherapy. Most recover in 6 to 8 weeks; no better by then, or after an injury: refer.",
  "sources": ["guide", "murtagh-ch22"],
  "short": "Radial or peroneal nerve palsy",
  "weights": {"limb-weakness": 1.2},
  "signs": [
   "radial nerve palsy",
   "peroneal nerve palsy",
   "common peroneal nerve palsy",
   "saturday night palsy",
   "crutch palsy"
  ],
  "look": [
   {"sys": "cns", "text": "Wrist and fingers up; foot up and out, and turned in (spared)"},
   {"sys": "msk", "text": "Upper arm, outer side of the knee; plaster"},
   {"sys": "skin", "text": "Pale numb patch"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["wrist-drop", 3],
   ["foot-drop", 3],
   ["heel-weak", 2],
   ["toe-weak", 1]
  ]
 }
});
