OPD_DATA.add("infantPresentations", {
 "abdominal-pain": {
  "title": "Crying or belly pain",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "infant-colic",
    "tag": "Common",
    "clues": [
     {
      "text": "Evening crying, well between",
      "keywords": [
       "in the evening",
       "in the evenings",
       "every evening",
       "evening crying",
       "same time every day",
       "well between"
      ]
     },
     {
      "text": "Feeds and gains well",
      "keywords": [
       "gaining weight",
       "gaining well",
       "gains weight",
       "gains well",
       "feeding well",
       "feeds well",
       "sucking well",
       "sucks well",
       "growing well",
       "thriving"
      ]
     }
    ],
    "days": [
     {"from": 7, "add": 0.4},
     {"to": 1, "add": -0.6}
    ]
   },
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeding poorly or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "refusing feeds",
       "refuses to feed",
       "not feeding well"
      ]
     },
     {
      "text": "Fever, or cold",
      "keywords": ["fever", "febrile", "high temperature", "hot to touch", "rigors", "chills", "cold to touch", "cold body"]
     },
     {
      "text": "Drowsy, floppy or fits",
      "keywords": ["drowsy", "lethargic", "floppy", "fits", "convulsion", "convulsions", "moves less", "weak cry"]
     }
    ]
   },
   {
    "id": "volvulus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Green vomit",
      "keywords": [
       "green vomit",
       "green vomiting",
       "vomiting green",
       "vomits green",
       "vomited green",
       "bilious",
       "bile stained",
       "bile in vomit",
       "vomiting bile",
       "vomited bile",
       "greenish vomit",
       "greenish vomiting"
      ]
     },
     {
      "text": "Sudden",
      "keywords": ["sudden", "suddenly"]
     },
     {
      "text": "Blood in the stool",
      "keywords": [
       "blood in stool",
       "blood in stools",
       "blood in the stool",
       "bloody stool",
       "bloody stools",
       "blood and mucus",
       "mucus in stool"
      ]
     }
    ],
    "people": [
     {"toM": 1, "add": 0.4}
    ]
   },
   {
    "id": "infant-reflux",
    "tag": "Common",
    "clues": [
     {
      "text": "Milk comes up after feeds",
      "keywords": [
       "spitting up",
       "spits up",
       "spit up",
       "regurgitation",
       "regurgitates",
       "posseting",
       "milk comes up",
       "vomits milk",
       "vomiting milk",
       "vomiting after feeds",
       "vomits after feeds"
      ]
     },
     {
      "text": "Bottle or formula",
      "keywords": ["bottle", "bottle fed", "formula", "formula feed", "overfeeding"]
     }
    ]
   },
   {
    "id": "pyloric-stenosis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Forceful vomiting after every feed",
      "keywords": [
       "projectile",
       "projectile vomiting",
       "forceful vomiting",
       "vomits forcefully",
       "vomits after every feed",
       "vomiting after every feed"
      ]
     },
     {
      "text": "Hungry again at once",
      "keywords": ["hungry after vomiting", "hungry again", "always hungry", "feeds again"]
     },
     {
      "text": "Losing weight",
      "keywords": ["weight loss", "losing weight", "not gaining weight", "poor weight gain"]
     }
    ]
   },
   {
    "id": "stuck-hernia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Lump in the groin",
      "keywords": [
       "groin lump",
       "lump in groin",
       "lump in the groin",
       "groin swelling",
       "swelling in groin",
       "swelling in the groin",
       "inguinal swelling",
       "inguinal hernia",
       "hernia",
       "scrotal swelling"
      ]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited", "vomits", "vomit"]
     }
    ]
   },
   {
    "id": "newborn-obstruction",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "No stool, or a late first stool",
      "keywords": [
       "no meconium",
       "not passed meconium",
       "no stool",
       "not passed stool",
       "no stool since birth",
       "delayed meconium"
      ]
     },
     {
      "text": "Swollen belly",
      "keywords": ["distension", "distended", "swollen belly", "swollen abdomen", "abdominal distension"]
     },
     {
      "text": "Green vomit",
      "keywords": [
       "green vomit",
       "green vomiting",
       "vomiting green",
       "vomits green",
       "vomited green",
       "bilious",
       "bile stained",
       "bile in vomit",
       "vomiting bile",
       "vomited bile",
       "greenish vomit",
       "greenish vomiting"
      ]
     }
    ],
    "people": [
     {"toM": 0, "add": 0.6}
    ]
   },
   {
    "id": "nec",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Born early or small",
      "keywords": ["preterm", "premature", "born early", "low birth weight", "lbw"]
     },
     {
      "text": "Swollen belly",
      "keywords": ["distension", "distended", "swollen belly", "swollen abdomen", "abdominal distension"]
     },
     {
      "text": "Blood in the stool",
      "keywords": [
       "blood in stool",
       "blood in stools",
       "blood in the stool",
       "bloody stool",
       "bloody stools",
       "blood and mucus",
       "mucus in stool"
      ]
     }
    ],
    "said": [
     {
      "words": ["preterm", "premature", "born early", "low birth weight", "lbw"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "hirschsprung",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Late first stool",
      "keywords": ["delayed meconium", "passed meconium late", "meconium after", "not passed meconium"]
     },
     {
      "text": "Constipated from birth",
      "keywords": ["constipation", "constipated", "constipation since birth", "constipated since birth"]
     },
     {
      "text": "Swollen belly",
      "keywords": ["distension", "distended", "swollen belly", "swollen abdomen"]
     }
    ]
   },
   {
    "id": "uti",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "high temperature", "hot to touch", "rigors", "chills"]
     },
     {
      "text": "Yellow for long, or a weak stream",
      "keywords": ["jaundice", "jaundiced", "yellow", "weak stream", "dribbling", "smelly urine"]
     }
    ]
   },
   {
    "id": "milk-allergy",
    "tag": "Common",
    "clues": [
     {
      "text": "Formula or cow's milk",
      "keywords": ["formula", "formula feed", "bottle fed", "cow milk", "cows milk", "milk powder", "lactogen"]
     },
     {
      "text": "Eczema, or blood streaks in the stool",
      "keywords": ["eczema", "blood streaks", "streaks of blood", "blood streaked"]
     }
    ]
   },
   {
    "id": "testicular-torsion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Swollen or dark scrotum",
      "keywords": ["scrotal swelling", "swollen scrotum", "dark scrotum", "black scrotum", "testis", "testicular"]
     }
    ],
    "who": "m"
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall, or a bruise",
      "keywords": ["fall", "fell", "dropped", "bruise", "bruises", "bruising", "shaken", "injury"]
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "sepsis",
    "ddx": "newborn-sepsis",
    "text": "Serious infection: feeds less, fever or cold, moves less, fast breathing"
   },
   {"id": "volvulus", "ddx": "volvulus", "text": "Twisted bowel: green vomit, even once"},
   {
    "id": "obstruction",
    "ddx": "newborn-obstruction",
    "text": "Blocked bowel: no first stool, swollen belly, no opening at the anus"
   },
   {"id": "nec", "ddx": "nec", "text": "NEC: born early, swollen belly, blood in the stool"},
   {"id": "hernia", "ddx": "stuck-hernia", "text": "Stuck hernia: a groin lump that does not go back"},
   {
    "id": "pyloric",
    "ddx": "pyloric-stenosis",
    "text": "Pyloric stenosis: 2 to 8 weeks, forceful vomiting after feeds, hungry"
   },
   {"id": "abuse", "ddx": "injury-abuse", "text": "Shaking or injury: any bruise at this age"},
   {
    "id": "torsion",
    "ddx": "testicular-torsion",
    "who": "m",
    "text": "Testicular torsion: hard, dark or swollen scrotum"
   }
  ],
  "course": [
   {"from": 0, "to": 2, "text": "a baby who suddenly cries and will not settle is ill until shown otherwise"},
   {"from": 7, "text": "evening crying in a baby who feeds and gains well is usually colic"}
  ],
  "do": [
   {
    "text": "Undress the baby fully: groins, anus, navel, skin, fingers, toes and penis (a tight hair)",
    "lead": true
   },
   {"text": "Temperature, breaths for a full minute, SpO₂, weight", "lead": true},
   {"text": "Watch a feed", "lead": true},
   {"text": "RBS now if feeding poorly or drowsy"}
  ],
  "avoid": "Water, herbal drops, gripe water and butter tea; feeds while the bowel may be blocked",
  "approach": [
   {
    "title": "Ill or well?",
    "points": [
     "A baby cannot tell you about pain: crying, drawing up the legs and poor feeding are all you get.",
     "Any one IMNCI danger sign means first injections and referral today: feeding poorly, fits, 60 breaths a minute or more, severe indrawing, 37.5 °C or above, below 35.5 °C, or moving only when touched.",
     "Green vomit is a surgical emergency."
    ],
    "sources": ["imnci2025", "guide"]
   },
   {
    "title": "By age",
    "points": [
     "First week: blocked bowel, closed anus, volvulus, sepsis",
     "2 to 8 weeks: pyloric stenosis, stuck hernia, volvulus, UTI, colic, reflux",
     "Born early: NEC"
    ],
    "sources": ["guide", "stg2024"]
   }
  ],
  "alsoConsider": "Also consider: a hair wound round a toe, finger or the penis; ear infection; a scratched eye; meningitis; heart failure; a fast heart rhythm; a broken bone from birth; and hunger.",
  "moreWords": [
   "crying",
   "crying baby",
   "excessive crying",
   "excess crying",
   "cries a lot",
   "cries all the time",
   "cries all night",
   "crying all night",
   "continuous crying",
   "inconsolable crying",
   "inconsolable cry",
   "incessant crying",
   "crying excessively",
   "not settling",
   "colic",
   "colicky baby",
   "drawing up legs",
   "draws up legs",
   "drawing up the legs",
   "pulling up legs",
   "pulls up legs",
   "abdominal distension",
   "abdominal distention",
   "distension of abdomen",
   "distended abdomen",
   "swollen abdomen",
   "swollen belly",
   "swollen tummy",
   "swollen stomach",
   "swelling of abdomen",
   "swelling of the abdomen",
   "bloated abdomen",
   "abdomen distended",
   "belly swollen"
  ],
  "extraExam": [
   "general",
   "growth",
   "resp-look",
   "hydration",
   "fontanelle",
   "abd-look",
   "abdomen",
   "hernia-scars",
   "testes",
   "rectal",
   "skin"
  ],
  "siteDdx": {
   "upper": [
    {"id": "volvulus", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 2.2},
    {"id": "infant-colic", "weight": 2.2},
    {"id": "newborn-obstruction", "weight": 1.4},
    {"id": "nec", "weight": 1.0},
    {"id": "pyloric-stenosis", "weight": 1.5},
    {"id": "infant-reflux", "weight": 1.6},
    {"id": "hirschsprung", "weight": 0.9},
    {"id": "stuck-hernia", "weight": 1.5},
    {"id": "testicular-torsion", "weight": 0.8},
    {"id": "uti", "weight": 1.0},
    {"id": "milk-allergy", "weight": 0.9},
    {"id": "injury-abuse", "weight": 0.8}
   ],
   "ruq": [
    {"id": "volvulus", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 2.2},
    {"id": "infant-colic", "weight": 2.2},
    {"id": "newborn-obstruction", "weight": 1.4},
    {"id": "nec", "weight": 1.0},
    {"id": "pyloric-stenosis", "weight": 1.5},
    {"id": "infant-reflux", "weight": 1.6},
    {"id": "hirschsprung", "weight": 0.9},
    {"id": "stuck-hernia", "weight": 1.5},
    {"id": "testicular-torsion", "weight": 0.8},
    {"id": "uti", "weight": 1.0},
    {"id": "milk-allergy", "weight": 0.9},
    {"id": "injury-abuse", "weight": 0.8}
   ],
   "luq": [
    {"id": "volvulus", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 2.2},
    {"id": "infant-colic", "weight": 2.2},
    {"id": "newborn-obstruction", "weight": 1.4},
    {"id": "nec", "weight": 1.0},
    {"id": "pyloric-stenosis", "weight": 1.5},
    {"id": "infant-reflux", "weight": 1.6},
    {"id": "hirschsprung", "weight": 0.9},
    {"id": "stuck-hernia", "weight": 1.5},
    {"id": "testicular-torsion", "weight": 0.8},
    {"id": "uti", "weight": 1.0},
    {"id": "milk-allergy", "weight": 0.9},
    {"id": "injury-abuse", "weight": 0.8}
   ],
   "navel": [
    {"id": "volvulus", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 2.2},
    {"id": "infant-colic", "weight": 2.2},
    {"id": "newborn-obstruction", "weight": 1.4},
    {"id": "nec", "weight": 1.0},
    {"id": "pyloric-stenosis", "weight": 1.5},
    {"id": "infant-reflux", "weight": 1.6},
    {"id": "hirschsprung", "weight": 0.9},
    {"id": "stuck-hernia", "weight": 1.5},
    {"id": "testicular-torsion", "weight": 0.8},
    {"id": "uti", "weight": 1.0},
    {"id": "milk-allergy", "weight": 0.9},
    {"id": "injury-abuse", "weight": 0.8}
   ],
   "rlq": [
    {"id": "volvulus", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 2.2},
    {"id": "infant-colic", "weight": 2.2},
    {"id": "newborn-obstruction", "weight": 1.4},
    {"id": "nec", "weight": 1.0},
    {"id": "pyloric-stenosis", "weight": 1.5},
    {"id": "infant-reflux", "weight": 1.6},
    {"id": "hirschsprung", "weight": 0.9},
    {"id": "stuck-hernia", "weight": 1.5},
    {"id": "testicular-torsion", "weight": 0.8},
    {"id": "uti", "weight": 1.0},
    {"id": "milk-allergy", "weight": 0.9},
    {"id": "injury-abuse", "weight": 0.8}
   ],
   "llq": [
    {"id": "volvulus", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 2.2},
    {"id": "infant-colic", "weight": 2.2},
    {"id": "newborn-obstruction", "weight": 1.4},
    {"id": "nec", "weight": 1.0},
    {"id": "pyloric-stenosis", "weight": 1.5},
    {"id": "infant-reflux", "weight": 1.6},
    {"id": "hirschsprung", "weight": 0.9},
    {"id": "stuck-hernia", "weight": 1.5},
    {"id": "testicular-torsion", "weight": 0.8},
    {"id": "uti", "weight": 1.0},
    {"id": "milk-allergy", "weight": 0.9},
    {"id": "injury-abuse", "weight": 0.8}
   ],
   "lower": [
    {"id": "volvulus", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 2.2},
    {"id": "infant-colic", "weight": 2.2},
    {"id": "newborn-obstruction", "weight": 1.4},
    {"id": "nec", "weight": 1.0},
    {"id": "pyloric-stenosis", "weight": 1.5},
    {"id": "infant-reflux", "weight": 1.6},
    {"id": "hirschsprung", "weight": 0.9},
    {"id": "stuck-hernia", "weight": 1.5},
    {"id": "testicular-torsion", "weight": 0.8},
    {"id": "uti", "weight": 1.0},
    {"id": "milk-allergy", "weight": 0.9},
    {"id": "injury-abuse", "weight": 0.8}
   ],
   "loin": [
    {"id": "volvulus", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 2.2},
    {"id": "infant-colic", "weight": 2.2},
    {"id": "newborn-obstruction", "weight": 1.4},
    {"id": "nec", "weight": 1.0},
    {"id": "pyloric-stenosis", "weight": 1.5},
    {"id": "infant-reflux", "weight": 1.6},
    {"id": "hirschsprung", "weight": 0.9},
    {"id": "stuck-hernia", "weight": 1.5},
    {"id": "testicular-torsion", "weight": 0.8},
    {"id": "uti", "weight": 1.0},
    {"id": "milk-allergy", "weight": 0.9},
    {"id": "injury-abuse", "weight": 0.8}
   ]
  }
 }
});
