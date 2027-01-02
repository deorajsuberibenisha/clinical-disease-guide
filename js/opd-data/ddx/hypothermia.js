OPD_DATA.add("ddx", {
 "hypothermia": {
  "name": "Hypothermia",
  "page": "hypothermia-frostbite",
  "ask": [
   "Out in the cold, in water, drunk, alone at home?",
   "Shivering, or has it stopped?",
   "Under 35 °C on a low-reading thermometer?",
   "Sepsis, hypoglycaemia, hypothyroidism, a sedative behind it?"
  ],
  "exam": ["general", "pulse", "heart", "cns", "skin", "limb"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "ecg", "supports": "Slow, J waves", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "tsh", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "500 mL IV warmed to 40 to 42 °C, up to 2 L", "calc": null},
    "note": "Cold fluid cools them more.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Keep flat and move gently: a rough move can stop the heart. Wet clothes off, dry blankets, head covered, heat to the chest and not to the limbs. Warm sweet drinks only when awake. Under 32 °C or drowsy: refer now; bradycardia is treated by warming.",
  "sources": ["guide"],
  "short": "Hypothermia",
  "weights": {"consciousness": 0.4},
  "signs": ["hypothermia", "hypothermic"],
  "look": [
   {"sys": "general", "text": "Cold trunk, shivering or not; low-reading thermometer"},
   {"sys": "cvs", "text": "Bradycardia: feel for a full minute"},
   {"sys": "skin", "text": "Frostbite"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "ecg", "when": null},
   {"test": "rft", "when": null}
  ],
  "avoid": "Rubbing, alcohol, or a hot bath",
  "act": {
   "text": "Confused or drowsy, and found cold or wet: hypothermia. Flat and gentle, wet clothes off, dry blankets, heat to the chest only, RBS, feel the pulse for a full minute, refer now",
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
     "hypothermia",
     "hypothermic",
     "found in snow",
     "lost in the snow",
     "in the snow",
     "cold river",
     "fell in river",
     "cold body",
     "body cold",
     "slept outside",
     "shivering stopped",
     "temperature 34",
     "temp 34"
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
   ["very-slow", 2],
   ["slow", 3],
   ["dry-cold", 2],
   ["cold-hands", 2],
   ["drowsy", 2],
   ["irregular", 1]
  ]
 }
});
