OPD_DATA.add("ddx", {
 "methanol-poisoning": {
  "name": "Methanol or ethylene glycol poisoning",
  "page": "toxic-alcohol-poisoning",
  "ask": [
   "Spirit, sanitiser, antifreeze or cheap unknown alcohol, 12 to 24 hours ago?",
   "Drunk, then better, then headache, vomiting, abdominal pain?",
   "Vision blurred, like snow?",
   "Others who drank from the same bottle? Call them all in."
  ],
  "exam": ["general", "resp-look", "eyes", "fundi", "cns"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "rft", "supports": "Renal failure: ethylene glycol", "against": ""},
   {"test": "ecg", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM BICARBONATE",
    "formulation": "Sodium bicarbonate 7.5 % injection (25mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Fast deep (Kussmaul) breathing: 1 to 2 mEq/kg IV; the sum is for 1",
     "calc": {"mgPerKg": 1, "per": "dose", "roundTo": 5, "unit": "mEq", "perMl": 0.9}
    },
    "note": "And again on the way: the acid harms the eye and the brain.",
    "link": "#/drug/sodium_bicarbonate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "FOLINIC ACID (Leucovorin calcium)",
    "formulation": "Folinic acid 10mg/mL injection (5mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Methanol: 50 mg (1 vial) IV every 4 to 6 hours", "calc": null},
    "note": "JDWNRH only.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 100mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Drinks heavily: 100 mg (1 ampoule) IV, before or with the sugar", "calc": null},
    "note": "",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "500 mL at a time", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024"]
   },
   {
    "formulary": "CHARCOAL",
    "formulation": "Charcoal activated powder (450g) packet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No charcoal", "calc": null},
    "note": "It does not bind it, and it can be breathed in.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Alcohol, then blurred vision or fast deep (Kussmaul) breathing: methanol until shown otherwise. Refer now to JDWNRH for dialysis; ring first and ask about ethanol on the way. Its best antidote is not on the national list.",
  "sources": ["stg2024", "guide", "msd-poisons"],
  "short": "Methanol poisoning",
  "weights": {
   "poison": 1.4,
   "eye": 1.4,
   "diarrhoea-vomiting": 0.4,
   "headache": 0.2,
   "dizziness": 0.2,
   "abdominal-pain": 0.1,
   "consciousness": 0.3
  },
  "signs": ["methanol"],
  "look": [
   {"sys": "resp", "text": "Fast, deep (Kussmaul) breathing"},
   {"sys": "eyes", "text": "Vision, pupils that react slowly"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "rft", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Blurred vision after alcohol, or methanol (spirit, sanitiser, unknown alcohol) taken: methanol poisoning until shown otherwise. RBS, breathing rate; treat now (see Treatment); ring JDWNRH and refer now for dialysis",
   "words": [
    "methanol",
    "methylated spirit",
    "industrial spirit",
    "surgical spirit",
    "denatured spirit",
    "industrial alcohol",
    "adulterated alcohol",
    "illicit alcohol",
    "spurious liquor",
    "spurious alcohol",
    "sanitizer",
    "sanitiser",
    "hand rub",
    "antifreeze",
    "ethylene glycol",
    "home brewed alcohol",
    "homemade alcohol",
    "home made alcohol",
    "unknown alcohol",
    "bad ara"
   ],
   "only": {
    "complaints": ["poison"]
   },
   "sameAs": "toxic-optic-neuropathy",
   "more": [
    {
     "text": "Blurred vision after alcohol, or methanol (spirit, sanitiser, unknown alcohol) taken: methanol poisoning until shown otherwise. RBS, breathing rate; treat now (see Treatment); ring JDWNRH and refer now for dialysis",
     "only": {
      "complaints": ["poison", "eye", "diarrhoea-vomiting", "headache", "dizziness", "abdominal-pain", "fits"]
     },
     "words": [],
     "all": [
      [
       "alcohol",
       "ara",
       "spirit",
       "liquor",
       "whisky",
       "rum",
       "vodka",
       "drinking alcohol",
       "drank alcohol",
       "home brew",
       "methanol",
       "methylated spirit",
       "industrial spirit",
       "surgical spirit",
       "denatured spirit",
       "industrial alcohol",
       "adulterated alcohol",
       "illicit alcohol",
       "spurious liquor",
       "spurious alcohol",
       "sanitizer",
       "sanitiser",
       "hand rub",
       "antifreeze",
       "ethylene glycol",
       "home brewed alcohol",
       "homemade alcohol",
       "home made alcohol",
       "unknown alcohol",
       "bad ara"
      ],
      [
       "blurred vision",
       "blurring of vision",
       "blurry vision",
       "dim vision",
       "vision dim",
       "vision blurred",
       "loss of vision",
       "vision loss",
       "reduced vision",
       "poor vision",
       "cannot see",
       "can not see",
       "unable to see",
       "not able to see",
       "snowfield vision",
       "snow field",
       "vision is blurred",
       "vision is dim",
       "blindness",
       "blind",
       "bov",
       "dov"
      ]
     ],
     "settled": [
      "alcohol",
      "ara",
      "spirit",
      "liquor",
      "whisky",
      "rum",
      "vodka",
      "drinking alcohol",
      "drank alcohol",
      "home brew",
      "methanol",
      "methylated spirit",
      "industrial spirit",
      "surgical spirit",
      "denatured spirit",
      "industrial alcohol",
      "adulterated alcohol",
      "illicit alcohol",
      "spurious liquor",
      "spurious alcohol",
      "sanitizer",
      "sanitiser",
      "hand rub",
      "antifreeze",
      "ethylene glycol",
      "home brewed alcohol",
      "homemade alcohol",
      "home made alcohol",
      "unknown alcohol",
      "bad ara"
     ],
     "unless": [
      "alcohol daily",
      "daily alcohol",
      "drinks daily",
      "drinking daily",
      "drinks alcohol daily",
      "alcohol every day",
      "chronic alcohol",
      "chronic alcoholic",
      "alcohol for years",
      "alcoholic for years",
      "night blindness",
      "blind at night",
      "cannot see at night",
      "can not see at night",
      "poor vision at night"
     ],
     "sameAs": "toxic-optic-neuropathy"
    },
    {
     "text": "Drowsy or confused with poor vision or deep (Kussmaul) breathing after spirit or home-made alcohol: methanol. Treat now (see Treatment), refer now for dialysis; find who else drank it",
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
       "methanol",
       "spirit",
       "surgical spirit",
       "hand sanitiser",
       "blurred vision",
       "cannot see",
       "snow vision",
       "blind"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["deep-breathing", 3],
   ["pupils-wide", 2],
   ["confused", 1],
   ["drowsy", 1]
  ]
 }
});
