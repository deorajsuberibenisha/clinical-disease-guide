OPD_DATA.add("ddx", {
 "carbon-monoxide": {
  "name": "Carbon monoxide poisoning",
  "page": "carbon-monoxide",
  "ask": [
   "Others in the same house or room with headache, dizziness, vomiting or drowsiness?",
   "Worse indoors (often in the morning), better outside?",
   "A bukhari, charcoal brazier, gas or kerosene heater, or a generator in a closed room; or an engine running in a closed garage?",
   "Syncope, confusion, chest pain, or pregnant? These make it severe."
  ],
  "exam": ["general", "cns", "heart"],
  "tests": [
   {"test": "ecg", "supports": "Ischaemia or an arrhythmia in severe poisoning", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "100% oxygen at 15 L/min through a tight non-rebreather mask with a reservoir, until the symptoms have gone",
     "calc": null
    },
    "note": "Move everyone out of the room first. The pulse oximeter reads falsely normal. Refer after any loss of consciousness, with confusion or chest pain, or in pregnancy; check everyone else in the house, and keep the family out until the source is fixed (this guide's carbon monoxide chapter).",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For the headache, once the patient is on oxygen.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide"],
  "short": "Carbon monoxide poisoning",
  "weights": {"headache": 2, "breathlessness": 0.1, "dizziness": 1.1, "injury": 0.1, "poison": 1.4, "consciousness": 0.8},
  "signs": [],
  "look": [
   {"sys": "cns", "text": "Drowsy or confused"},
   {"sys": "general", "text": "SpO₂ can read falsely normal"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Fresh air and 100% oxygen now; check the others at home",
   "words": ["carbon monoxide", "charcoal", "brazier", "generator", "others at home", "whole family", "others also"],
   "all": [
    ["bukhari", "heater", "stove"],
    [
     "headache",
     "head ache",
     "ha",
     "ceph",
     "pain head",
     "migraine",
     "head",
     "closed room",
     "dizzy",
     "drowsy",
     "confused",
     "vomiting"
    ]
   ],
   "more": [
    {
     "text": "Headache, vomiting or drowsiness after smoke or a closed room: carbon monoxide. 100% oxygen now, whatever the SpO₂; ask who else was inside",
     "only": {
      "complaints": ["injury"]
     },
     "all": [
      [
       "closed room",
       "smoke",
       "smoke inhalation",
       "inhaled smoke",
       "house fire",
       "trapped in fire",
       "trapped in a fire"
      ],
      ["headache", "vomiting", "vomited", "drowsy", "confused", "dizzy"]
     ]
    },
    {
     "text": "Bukhari, charcoal or smoke in a closed room: carbon monoxide. Out to fresh air, 100% oxygen now whatever the SpO₂, check everybody in the house, RBS, refer now",
     "only": {
      "complaints": ["consciousness"]
     },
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
       "bukhari",
       "charcoal",
       "coal",
       "stove",
       "heater",
       "generator",
       "closed room",
       "gas geyser",
       "smoke",
       "fire in room",
       "fire in the room",
       "whole family",
       "others also dizzy",
       "carbon monoxide"
      ]
     ]
    }
   ],
   "notIn": ["injury"]
  },
  "finds": [
   ["confused", 2],
   ["drowsy", 2],
   ["fast-breathing", 1]
  ],
  "often": "SpO₂ reads falsely normal; ask about a stove or heater"
 }
});
