OPD_DATA.add("ddx", {
 "alcohol-intoxication": {
  "name": "Acute alcohol intoxication",
  "page": "alcohol-intoxication",
  "ask": [
   "What, how much, since when? Home-made or unknown spirit? Methanol.",
   "A fall or a fight? Head injury until examined.",
   "Tablets or poison as well?",
   "Drinks every day? Shaking begins 6 to 24 hours after the last drink."
  ],
  "exam": ["general", "head-scalp", "cns", "eyes", "chest"],
  "tests": [
   {"test": "rbs", "supports": "Low: treat now", "against": ""},
   {"test": "ct-head", "supports": "A head wound, or not waking up as expected", "against": ""},
   {"test": "ecg", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 25% solution for injection (100mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "RBS under 70: 50 mL IV over 5 to 10 minutes into a big vein, and check again after 10 minutes",
     "calc": null
    },
    "note": "",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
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
    "dose": {"text": "Vomiting or hypotension: 500 mL at a time", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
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
  "noFirstLineVerdict": "On the side, warm, RBS now, GCS and breathing every 30 minutes until awake. Not waking better hour by hour is not alcohol: CT head, methanol, tablets. Not to be sent home alone or to a cell.",
  "sources": ["guide", "stg2024"],
  "short": "Alcohol intoxication",
  "weights": {"poison": 2, "dizziness": 0.4, "consciousness": 0.9},
  "signs": [],
  "look": [
   {"sys": "head", "text": "Wound, blood behind the ear"},
   {"sys": "cns", "text": "GCS, hemiparesis"}
  ],
  "first": [
   {"test": "rbs", "when": null}
  ],
  "avoid": "Calling it alcohol without an RBS and a look at the head",
  "act": {
   "text": "Drunk: RBS now, on the side, warm, GCS every 30 minutes. A head wound, or not waking up hour by hour, is not alcohol: refer for CT",
   "words": [
    "alcohol intoxication",
    "intoxicated",
    "alcohol poisoning",
    "alcohol overdose",
    "ethanol poisoning",
    "heavily drunk",
    "dead drunk",
    "very drunk",
    "drunk and",
    "drank too much alcohol",
    "drank too much ara",
    "too much alcohol",
    "too much ara",
    "binge drinking",
    "smells of alcohol",
    "smelling of alcohol",
    "smell of alcohol",
    "under the influence of alcohol",
    "alcohol",
    "drunk",
    "found drunk"
   ],
   "only": {
    "complaints": ["poison"]
   },
   "unless": [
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
    "bad ara",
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
   ],
   "more": [
    {
     "text": "Drunk and drowsy or fallen: RBS now, look at the head, on the side, GCS every 30 minutes. Not waking up hour by hour is not alcohol: refer for CT",
     "only": {
      "complaints": ["dizziness", "fits"]
     },
     "words": [
      "alcohol intoxication",
      "intoxicated",
      "alcohol poisoning",
      "alcohol overdose",
      "ethanol poisoning",
      "heavily drunk",
      "dead drunk",
      "very drunk",
      "drunk and",
      "drank too much alcohol",
      "drank too much ara",
      "binge drinking",
      "smells of alcohol",
      "smelling of alcohol",
      "smell of alcohol",
      "under the influence of alcohol",
      "drunk"
     ],
     "unless": [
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
    },
    {
     "text": "Alcohol and drowsy, unconscious or a seizure: RBS now, look at the head, on the side, GCS every 30 minutes. Not waking up hour by hour is not alcohol: refer for CT",
     "only": {
      "complaints": ["dizziness", "fits"]
     },
     "all": [
      [
       "after drinking alcohol",
       "after alcohol",
       "after drinking ara",
       "after ara",
       "after drinking",
       "drank alcohol",
       "drank ara",
       "drinking alcohol today",
       "smell of alcohol",
       "alcohol smell",
       "under alcohol",
       "under influence of alcohol",
       "under the influence of alcohol"
      ],
      [
       "unconscious",
       "loss of consciousness",
       "loc",
       "unresponsive",
       "not waking",
       "not waking up",
       "drowsy",
       "confused",
       "not responding",
       "collapsed",
       "found on road",
       "found on the road",
       "fits",
       "seizure",
       "vomiting blood"
      ]
     ],
     "unless": [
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
    }
   ]
  },
  "finds": [
   ["alcohol-breath", 3],
   ["slurred", 2],
   ["unsteady", 2],
   ["drowsy", 1]
  ]
 }
});
