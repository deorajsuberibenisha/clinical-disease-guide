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
 },
 "fever": {
  "title": "Fever, or cold to touch",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Moves less, drowsy or floppy",
      "keywords": ["drowsy", "floppy", "lethargic", "not active", "less active", "moves less", "sleepy", "not moving"]
     },
     {
      "text": "Fast or hard breathing",
      "keywords": ["fast breathing", "rapid breathing", "grunting", "indrawing", "difficulty breathing"]
     },
     {
      "text": "Risk at the birth",
      "keywords": [
       "preterm",
       "premature",
       "born early",
       "low birth weight",
       "waters broken",
       "prolonged rupture",
       "prom",
       "maternal fever",
       "mother had fever",
       "home delivery"
      ]
     }
    ]
   },
   {
    "id": "meningitis-encephalitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "High-pitched cry, or irritable",
      "keywords": ["high pitched cry", "irritable", "irritability", "inconsolable", "shrill cry"]
     },
     {
      "text": "Fits, or a bulging soft spot",
      "keywords": [
       "fits",
       "fit",
       "fitting",
       "convulsion",
       "convulsions",
       "seizure",
       "seizures",
       "had a fit",
       "jerking of limbs",
       "jerking movements",
       "febrile convulsion",
       "febrile seizure",
       "febrile fit",
       "bulging fontanelle",
       "staring",
       "stiffening"
      ]
     },
     {
      "text": "Drowsy",
      "keywords": ["drowsy", "lethargic", "unresponsive"]
     }
    ],
    "said": [
     {
      "words": [
       "bulging fontanelle",
       "high pitched cry",
       "fits",
       "fit",
       "fitting",
       "convulsion",
       "convulsions",
       "seizure",
       "seizures",
       "had a fit",
       "jerking of limbs",
       "jerking movements",
       "febrile convulsion",
       "febrile seizure",
       "febrile fit"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "uti",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Smelly urine, or a weak stream",
      "keywords": [
       "smelly urine",
       "foul smelling urine",
       "weak stream",
       "dribbling",
       "cries while passing urine",
       "crying on passing urine"
      ]
     },
     {
      "text": "Yellow for long",
      "keywords": ["jaundice", "jaundiced", "yellow"]
     }
    ],
    "people": [
     {"fromM": 1, "add": 0.4}
    ]
   },
   {
    "id": "newborn-local-infection",
    "tag": "Common",
    "clues": [
     {
      "text": "Pus or redness at the navel",
      "keywords": ["navel", "umbilicus", "umbilical", "cord", "umbilical discharge"]
     },
     {
      "text": "Pus spots on the skin",
      "keywords": ["pustules", "pus spots", "boil", "boils", "skin infection"]
     },
     {
      "text": "Sticky eyes",
      "keywords": ["sticky eyes", "eye discharge", "pus in eyes", "swollen eyes", "red eyes"]
     }
    ]
   },
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Blocked or runny nose",
      "keywords": [
       "runny nose",
       "running nose",
       "cough",
       "cold",
       "sneezing",
       "blocked nose",
       "nasal congestion",
       "nose block",
       "rhinorrhoea",
       "coryza",
       "noisy breathing"
      ]
     },
     {
      "text": "Others at home with a cold",
      "keywords": ["others with cold", "siblings with cold", "family has cold", "others at home"]
     }
    ]
   },
   {
    "id": "too-warm",
    "tag": "Common",
    "clues": [
     {
      "text": "Many layers, or near a heater",
      "keywords": [
       "wrapped",
       "overwrapped",
       "many clothes",
       "many layers",
       "blanket",
       "blankets",
       "heater",
       "bukhari",
       "swaddled"
      ]
     }
    ],
    "said": [
     {
      "words": ["overwrapped", "many layers", "many clothes", "heater", "bukhari"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "septic-arthritis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Does not move a limb",
      "keywords": [
       "not walking",
       "refuses to walk",
       "refusing to walk",
       "will not walk",
       "unable to walk",
       "not able to walk",
       "not bearing weight",
       "cannot walk",
       "limping",
       "limp",
       "not moving leg",
       "not moving the leg",
       "not moving arm",
       "not moving the arm",
       "not using arm",
       "not using the arm",
       "not using leg",
       "not moving limb",
       "not moving one arm",
       "not moving one leg",
       "cries on nappy change",
       "swollen leg",
       "swollen joint"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "not walking",
       "refuses to walk",
       "refusing to walk",
       "will not walk",
       "unable to walk",
       "not able to walk",
       "not bearing weight",
       "cannot walk",
       "limping",
       "limp",
       "not moving leg",
       "not moving the leg",
       "not moving arm",
       "not moving the arm",
       "not using arm",
       "not using the arm",
       "not using leg",
       "not moving limb",
       "not moving one arm",
       "not moving one leg"
      ],
      "add": 2.5
     }
    ]
   },
   {
    "id": "nec",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Born early",
      "keywords": ["preterm", "premature", "born early", "low birth weight"]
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
    ]
   },
   {
    "id": "dengue",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Mother with fever near the birth",
      "keywords": ["mother had fever", "mother has dengue", "mother had dengue", "maternal dengue", "dengue in family"]
     },
     {
      "text": "Spots or bleeding",
      "keywords": ["petechiae", "bleeding", "red spots", "spots"]
     }
    ]
   },
   {
    "id": "vaccine-fever",
    "tag": "Common",
    "clues": [
     {
      "text": "A vaccine in the last 2 days",
      "keywords": [
       "vaccine",
       "vaccination",
       "vaccinated",
       "immunised",
       "immunized",
       "immunisation",
       "immunization",
       "after injection at bhu",
       "dpt",
       "pentavalent",
       "mr vaccine"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "vaccine",
       "vaccination",
       "vaccinated",
       "immunised",
       "immunized",
       "immunisation",
       "immunization",
       "after injection at bhu",
       "dpt",
       "pentavalent",
       "mr vaccine"
      ],
      "add": 1.5
     }
    ],
    "fromM": 1.2
   }
  ],
  "danger": [
   {
    "id": "sepsis",
    "ddx": "newborn-sepsis",
    "text": "Serious infection: 37.5 °C or more, or below 35.5 °C, is enough on its own"
   },
   {
    "id": "meningitis",
    "ddx": "meningitis-encephalitis",
    "text": "Meningitis: high-pitched cry, fits, bulging soft spot; the neck stays soft"
   },
   {"id": "uti", "ddx": "uti", "text": "Urine infection: often a fever alone"},
   {"id": "joint", "ddx": "septic-arthritis", "text": "Pus in a joint: does not move one limb"},
   {"id": "nec", "ddx": "nec", "text": "NEC: born early, swollen belly, blood in the stool"}
  ],
  "course": [
   {
    "from": 0,
    "text": "under 2 months a fever, or a low temperature, is a serious infection until shown otherwise, however well the baby looks"
   }
  ],
  "do": [
   {"text": "Danger signs: feeds? fits? 60 breaths or more? severe indrawing? moves on his own?", "lead": true},
   {"text": "Undress: navel, skin, eyes, soft spot, joints; then wrap again", "lead": true},
   {
    "text": "Take the temperature again after 30 minutes in light clothes, but do not wait if there is any danger sign",
    "lead": true
   },
   {"text": "RBS now"},
   {"text": "On the way: warm, skin to skin, breastfeed or sugar water by tube"}
  ],
  "avoid": "Paracetamol in place of looking for the cause; cold sponging; sending home on syrup; ceftriaxone in a yellow or preterm baby",
  "approach": [
   {
    "title": "At this age",
    "points": [
     "A baby cannot show where the infection is. About 1 in 10 with a fever has a bacterial infection, most often of the urine.",
     "Any one IMNCI danger sign means first injections and referral today: feeding poorly, fits, 60 breaths a minute or more, severe indrawing, 37.5 °C or above, below 35.5 °C, or moving only when touched.",
     "Under 1 month: blood, urine and spinal fluid in hospital, even if well."
    ],
    "sources": ["imnci2025", "guide"]
   },
   {
    "title": "If the family cannot go",
    "points": ["Give the injections every day at the health centre and look again each day (IMNCI)."],
    "sources": ["imnci2025"]
   }
  ],
  "alsoConsider": "Also consider: herpes (blisters, fits, bleeding), malaria from the mother in a risk area, pneumonia, a dry baby who takes too little milk, and a cold room.",
  "moreWords": [
   "cold to touch",
   "low temperature",
   "hypothermia",
   "cold baby",
   "baby is cold",
   "body cold",
   "body hot",
   "hot body",
   "hot to touch"
  ],
  "extraExam": [
   "general",
   "growth",
   "resp-look",
   "chest",
   "cns",
   "neck-stiff",
   "fontanelle",
   "abd-look",
   "abdomen",
   "skin",
   "eyes",
   "ears",
   "msk"
  ]
 },
 "cough": {
  "title": "Cough or noisy breathing",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Fever, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch",
       "cold body"
      ]
     },
     {
      "text": "Moves less, drowsy or floppy",
      "keywords": ["drowsy", "floppy", "lethargic", "less active", "moves less", "sleepy"]
     }
    ]
   },
   {
    "id": "pneumonia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fast or hard breathing",
      "keywords": [
       "fast breathing",
       "rapid breathing",
       "difficulty breathing",
       "difficulty in breathing",
       "grunting",
       "indrawing",
       "chest indrawing",
       "breathless",
       "breathlessness",
       "shortness of breath"
      ]
     },
     {
      "text": "Fever",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia"
      ]
     },
     {
      "text": "Blue, or pauses in the breathing",
      "keywords": [
       "stops breathing",
       "stopped breathing",
       "apnoea",
       "apnea",
       "turned blue",
       "turns blue",
       "blue lips",
       "blue spell",
       "blue spells",
       "cyanosis",
       "cyanosed",
       "bluish lips"
      ]
     }
    ]
   },
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Blocked or runny nose",
      "keywords": [
       "runny nose",
       "running nose",
       "cold",
       "sneezing",
       "blocked nose",
       "nasal congestion",
       "nose block",
       "rhinorrhoea",
       "coryza",
       "noisy breathing",
       "noisy nose"
      ]
     },
     {
      "text": "Others at home with a cold",
      "keywords": ["others with cold", "siblings with cold", "family has cold", "others at home"]
     },
     {
      "text": "Feeds well",
      "keywords": ["feeding well", "feeds well", "sucking well", "active"]
     }
    ]
   },
   {
    "id": "bronchiolitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A cold first",
      "keywords": [
       "runny nose",
       "running nose",
       "cold",
       "sneezing",
       "blocked nose",
       "nasal congestion",
       "nose block",
       "rhinorrhoea",
       "coryza"
      ]
     },
     {
      "text": "Wheeze or fast breathing",
      "keywords": [
       "wheeze",
       "wheezing",
       "wheezy",
       "whistling",
       "whistling breathing",
       "chest tightness",
       "tight chest",
       "fast breathing",
       "rapid breathing",
       "difficulty breathing",
       "difficulty in breathing",
       "grunting",
       "indrawing",
       "chest indrawing",
       "breathless",
       "breathlessness",
       "shortness of breath"
      ]
     },
     {
      "text": "Pauses in the breathing",
      "keywords": [
       "stops breathing",
       "stopped breathing",
       "apnoea",
       "apnea",
       "turned blue",
       "turns blue",
       "blue lips",
       "blue spell",
       "blue spells",
       "cyanosis",
       "cyanosed",
       "bluish lips"
      ]
     }
    ]
   },
   {
    "id": "pertussis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Coughing bouts, going red or blue",
      "keywords": [
       "whoop",
       "whooping",
       "whooping cough",
       "paroxysmal",
       "paroxysms",
       "bouts of cough",
       "bouts of coughing",
       "coughing bouts",
       "cough in bouts",
       "vomits after cough",
       "vomiting after cough",
       "vomits after coughing",
       "vomiting after coughing",
       "post tussive",
       "turns red with cough",
       "turns blue with cough",
       "stops breathing",
       "stopped breathing",
       "apnoea",
       "apnea",
       "turned blue",
       "turns blue",
       "blue lips",
       "blue spell",
       "blue spells",
       "cyanosis",
       "cyanosed",
       "bluish lips"
      ]
     },
     {
      "text": "Someone at home with a long cough",
      "keywords": [
       "mother coughing",
       "father coughing",
       "others coughing",
       "family coughing",
       "sibling coughing",
       "coughing at home"
      ]
     }
    ],
    "days": [
     {"from": 7, "add": 0.4}
    ],
    "said": [
     {
      "words": [
       "whoop",
       "whooping",
       "whooping cough",
       "paroxysmal",
       "paroxysms",
       "bouts of cough",
       "bouts of coughing",
       "coughing bouts",
       "cough in bouts",
       "vomits after cough",
       "vomiting after cough",
       "vomits after coughing",
       "vomiting after coughing",
       "post tussive",
       "turns red with cough",
       "turns blue with cough"
      ],
      "add": 1.2
     }
    ]
   },
   {
    "id": "heart-failure",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sweats or tires with feeds",
      "keywords": [
       "sweating with feeds",
       "sweats with feeds",
       "sweats while feeding",
       "sweating while feeding",
       "sweating on feeding",
       "tires while feeding",
       "stops while feeding",
       "breathless on feeding",
       "breathless while feeding"
      ]
     },
     {
      "text": "Blue lips or tongue",
      "keywords": ["blue lips", "blue tongue", "blue baby", "cyanosis", "cyanosed", "bluish"]
     },
     {
      "text": "Not gaining weight",
      "keywords": ["not gaining weight", "poor weight gain"]
     }
    ],
    "said": [
     {
      "words": [
       "sweating with feeds",
       "sweats with feeds",
       "sweats while feeding",
       "sweating while feeding",
       "sweating on feeding",
       "tires while feeding",
       "stops while feeding",
       "breathless on feeding",
       "breathless while feeding",
       "blue tongue"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "laryngomalacia",
    "tag": "Common",
    "clues": [
     {
      "text": "A crowing noise since the first weeks",
      "keywords": [
       "stridor",
       "noisy breathing",
       "noise on breathing in",
       "noisy breathing in",
       "harsh breathing",
       "crowing",
       "since birth"
      ]
     },
     {
      "text": "Worse on the back or on crying",
      "keywords": ["on the back", "lying on back", "when crying", "on crying", "lying down"]
     }
    ],
    "said": [
     {
      "words": ["stridor", "noisy breathing", "noise on breathing in", "noisy breathing in", "harsh breathing"],
      "add": 1
     }
    ],
    "days": [
     {"from": 7, "add": 0.5}
    ]
   },
   {
    "id": "infant-reflux",
    "tag": "Common",
    "clues": [
     {
      "text": "Cough or choking with feeds, brings milk up",
      "keywords": [
       "after feeds",
       "with feeds",
       "during feeds",
       "while feeding",
       "regurgitation",
       "spits up",
       "spitting",
       "brings up milk",
       "milk from nose",
       "reflux"
      ]
     }
    ]
   }
  ],
  "danger": [
   {"id": "sepsis", "ddx": "newborn-sepsis", "text": "Serious infection: feeds less, hot or cold, moves less"},
   {
    "id": "pneumonia",
    "ddx": "pneumonia",
    "text": "Pneumonia: 60 breaths a minute or more, severe indrawing, grunting"
   },
   {
    "id": "pertussis",
    "ddx": "pertussis",
    "text": "Whooping cough: blue spells or pauses in the breathing, often without a whoop"
   },
   {"id": "heart", "ddx": "heart-failure", "text": "Heart defect: sweats with feeds, blue tongue, big liver"}
  ],
  "course": [
   {"from": 0, "text": "a cough is not common under 2 months; count the breaths for a full minute, twice"}
  ],
  "do": [
   {"text": "Count the breaths for a full minute; 60 or more: count again", "lead": true},
   {"text": "SpO₂, temperature, and watch a feed", "lead": true},
   {"text": "Feel the femoral pulses and the liver"},
   {"text": "Weight against the birth weight"}
  ],
  "avoid": "Cough syrup, vapour rub, nose sprays, honey, and smoke in the room",
  "approach": [
   {
    "title": "At this age",
    "points": [
     "Any one IMNCI danger sign means first injections and referral today: feeding poorly, fits, 60 breaths a minute or more, severe indrawing, 37.5 °C or above, below 35.5 °C, or moving only when touched.",
     "Bronchiolitis and whooping cough can show only as pauses in the breathing.",
     "A blocked nose alone, in a baby who feeds well: clear it with saline drops and see again in 2 days."
    ],
    "sources": ["imnci2025", "guide"]
   }
  ],
  "alsoConsider": "Also consider: milk going the wrong way (cough and blue spells with every feed: a hole between windpipe and gullet, or a cleft palate), chlamydia pneumonia (3 to 12 weeks, sticky eyes, no fever), a hernia of the diaphragm, and TB in the mother.",
  "moreWords": ["noisy breathing", "noisy breath", "stridor", "chesty", "blocked nose"],
  "extraExam": ["general", "growth", "resp-look", "chest", "heart", "jvp-legs", "nose-sinuses", "mouth-ears", "abdomen"]
 },
 "sore-throat": {
  "title": "Sore mouth, or refuses to suck",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Stopped feeding, or feeds less",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Fever, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch",
       "cold body"
      ]
     },
     {
      "text": "Drowsy, floppy, moves less",
      "keywords": ["drowsy", "floppy", "lethargic", "less active", "moves less", "sleepy"]
     }
    ]
   },
   {
    "id": "oral-candidiasis",
    "tag": "Common",
    "clues": [
     {
      "text": "White patches in the mouth",
      "keywords": ["white patches", "white patch", "thrush", "white tongue", "white coating", "candida"]
     },
     {
      "text": "Mother's nipples sore",
      "keywords": ["sore nipples", "nipple pain", "nipples sore", "cracked nipples"]
     },
     {
      "text": "Antibiotics, or nappy rash",
      "keywords": ["antibiotic", "antibiotics", "nappy rash", "diaper rash"]
     }
    ],
    "said": [
     {
      "words": ["white patches", "white patch", "thrush", "white tongue", "white coating"],
      "add": 2.5
     }
    ]
   },
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Blocked or runny nose",
      "keywords": [
       "runny nose",
       "running nose",
       "cough",
       "cold",
       "sneezing",
       "blocked nose",
       "nasal congestion",
       "nose block",
       "rhinorrhoea",
       "coryza"
      ]
     }
    ]
   },
   {
    "id": "tetanus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cannot open the mouth, or goes stiff",
      "keywords": [
       "cannot open mouth",
       "unable to open mouth",
       "jaw stiff",
       "locked jaw",
       "lockjaw",
       "stiff body",
       "body stiff",
       "spasms",
       "stiffness"
      ]
     },
     {
      "text": "Unclean cord, or mother not vaccinated",
      "keywords": ["home delivery", "cow dung", "ghee", "oil on cord", "unclean", "mother not vaccinated"]
     }
    ],
    "said": [
     {
      "words": [
       "cannot open mouth",
       "unable to open mouth",
       "jaw stiff",
       "locked jaw",
       "lockjaw",
       "spasms",
       "stiff body",
       "body stiff"
      ],
      "add": 3
     }
    ],
    "people": [
     {"toM": 1, "add": 0.3}
    ]
   },
   {
    "id": "mouth-ulcers",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Blisters on the mouth, skin or eyes",
      "keywords": ["blisters", "blister", "vesicles", "sores"]
     },
     {
      "text": "Mother with sores, or a cold sore at home",
      "keywords": ["herpes", "cold sore", "mother has sores", "genital sores"]
     }
    ],
    "said": [
     {
      "words": ["blisters", "blister", "vesicles", "herpes"],
      "add": 2.5
     }
    ],
    "people": [
     {"toM": 1.4, "add": 0.3}
    ]
   }
  ],
  "danger": [
   {
    "id": "sepsis",
    "ddx": "newborn-sepsis",
    "text": "Serious infection: a baby who stops sucking is ill until shown otherwise"
   },
   {
    "id": "tetanus",
    "ddx": "tetanus",
    "text": "Tetanus: sucked well, then cannot open the mouth, stiff on touch"
   },
   {"id": "herpes", "ddx": "mouth-ulcers", "text": "Newborn herpes: blisters on the mouth, eyes or skin"}
  ],
  "course": [
   {
    "from": 0,
    "text": "a baby cannot tell of a sore throat: refusing to suck is a danger sign first, and thrush second"
   }
  ],
  "do": [
   {"text": "Watch a feed: takes the breast, sucks, swallows?", "lead": true},
   {"text": "Temperature, breaths for a full minute, moves on his own?", "lead": true},
   {"text": "Look in the mouth: patches, palate, blisters; can it be opened?", "lead": true},
   {"text": "Weight; the mother's breasts and nipples"}
  ],
  "avoid": "Honey, butter or water in the mouth; antibiotics for thrush",
  "approach": [
   {
    "title": "At this age",
    "points": [
     "Not able to feed is an IMNCI danger sign: first injections and referral today.",
     "Feeds well with white patches: thrush. Treat the baby and the mother's nipples together.",
     "Feeds poorly but well and pink: check how the baby takes the breast, tongue-tie, a cleft in the palate and a blocked nose."
    ],
    "sources": ["imnci2025", "guide"]
   }
  ],
  "alsoConsider": "Also consider: a cleft palate, tongue-tie, a blocked nose, a baby put to the breast badly, low sugar, jaundice, and meningitis.",
  "moreWords": [
   "white patches in mouth",
   "white tongue",
   "oral thrush",
   "thrush",
   "refuses to suck",
   "refusing to suck",
   "sore mouth",
   "cannot open mouth"
  ],
  "extraExam": ["general", "mouth-ears", "growth", "hydration", "skin", "fontanelle", "motor", "abd-look"]
 },
 "headache": {
  "title": "Irritable, or a bulging or large head",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Fever, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch",
       "cold body"
      ]
     },
     {
      "text": "Drowsy, floppy, moves less",
      "keywords": ["drowsy", "floppy", "lethargic", "less active", "moves less", "sleepy"]
     }
    ]
   },
   {
    "id": "meningitis-encephalitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Irritable, high-pitched cry",
      "keywords": ["irritable", "irritability", "high pitched cry", "shrill cry", "cries when handled", "inconsolable"]
     },
     {
      "text": "Fits or staring",
      "keywords": [
       "fits",
       "fit",
       "fitting",
       "convulsion",
       "convulsions",
       "seizure",
       "seizures",
       "had a fit",
       "jerking of limbs",
       "jerking movements",
       "febrile convulsion",
       "febrile seizure",
       "febrile fit",
       "staring",
       "jerking"
      ]
     },
     {
      "text": "Bulging soft spot",
      "keywords": ["bulging fontanelle", "bulging fontanel", "bulging soft spot", "swollen soft spot", "stiff neck"]
     },
     {
      "text": "Fever",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia"
      ]
     }
    ]
   },
   {
    "id": "hydrocephalus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Large or fast-growing head",
      "keywords": [
       "large head",
       "big head",
       "head getting bigger",
       "head growing",
       "enlarging head",
       "increasing head size",
       "bulging fontanelle",
       "bulging fontanel",
       "bulging soft spot",
       "swollen soft spot",
       "sunset eyes",
       "eyes looking down"
      ]
     },
     {
      "text": "Eyes look down, or vomiting",
      "keywords": ["sunset eyes", "eyes looking down", "vomiting", "vomited", "vomits", "vomit"]
     },
     {
      "text": "Born early, or a lump on the back",
      "keywords": ["preterm", "premature", "born early", "spina bifida", "lump on back", "swelling on back"]
     }
    ],
    "said": [
     {
      "words": [
       "large head",
       "big head",
       "head getting bigger",
       "head growing",
       "enlarging head",
       "increasing head size",
       "sunset eyes"
      ],
      "add": 2.5
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall, or a bruise",
      "keywords": [
       "fall",
       "fell",
       "dropped",
       "bruise",
       "bruises",
       "bruising",
       "shaken",
       "injury",
       "swelling of head",
       "scalp swelling",
       "swelling on head"
      ]
     }
    ],
    "said": [
     {
      "words": ["fall", "fell", "dropped", "bruise", "bruises", "shaken"],
      "add": 2
     }
    ]
   },
   {
    "id": "infant-colic",
    "tag": "Common",
    "clues": [
     {
      "text": "Evening crying, well between",
      "keywords": ["in the evening", "every evening", "evening crying", "well between"]
     },
     {
      "text": "Feeds and gains well",
      "keywords": ["feeding well", "feeds well", "gaining weight", "gains well", "sucking well"]
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "meningitis",
    "ddx": "meningitis-encephalitis",
    "text": "Meningitis: irritable, high-pitched cry, fits, bulging soft spot; the neck is often soft"
   },
   {"id": "sepsis", "ddx": "newborn-sepsis", "text": "Serious infection: feeds less, hot or cold, moves less"},
   {"id": "head", "ddx": "hydrocephalus", "text": "Hydrocephalus: head size crossing the lines, eyes look down"},
   {"id": "injury", "ddx": "injury-abuse", "text": "Shaking or a fall: any bruise at this age"}
  ],
  "course": [
   {
    "from": 0,
    "text": "a baby cannot tell of a headache: a cry that is new, high or will not stop is a danger sign until explained"
   }
  ],
  "do": [
   {"text": "Feel the soft spot with the baby held up and calm", "lead": true},
   {"text": "Head size on the chart, against the size at birth", "lead": true},
   {"text": "Temperature, breaths for a full minute, RBS", "lead": true},
   {"text": "Undress fully: bruises, spine, navel, skin"}
  ],
  "avoid": "Colic drops, gripe water and sedatives",
  "approach": [
   {
    "title": "At this age",
    "points": [
     "Bulging soft spot with fever, poor feeding or fits: treat as meningitis, first injections now, then refer.",
     "Bulging while crying is normal: feel again when calm.",
     "A soft swelling of the scalp from birth that is well and pink usually goes by itself; pale, spreading or growing: refer today."
    ],
    "sources": ["imnci2025", "guide"]
   }
  ],
  "alsoConsider": "Also consider: swelling under the scalp from birth, low sugar or calcium, withdrawal from the mother's medicines, a broken bone from birth, vitamin K not given (bleeding in the brain), and hunger.",
  "moreWords": [
   "irritable",
   "irritability",
   "irritable baby",
   "large head",
   "big head",
   "bulging fontanelle",
   "bulging fontanel",
   "bulging soft spot",
   "head swelling",
   "swelling of head",
   "swelling on head",
   "scalp swelling",
   "high pitched cry",
   "shrill cry",
   "fell on head",
   "head injury"
  ],
  "extraExam": ["general", "growth", "fontanelle", "head-scalp", "cns", "motor", "neck-stiff", "eyes", "skin", "resp-look"]
 },
 "diarrhoea-vomiting": {
  "ages": ["infant"],
  "ddx": [
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Fever, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch",
       "cold body"
      ]
     },
     {
      "text": "Drowsy, floppy, moves less",
      "keywords": ["drowsy", "floppy", "lethargic", "less active", "moves less", "sleepy"]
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
     },
     {
      "text": "Swollen belly",
      "keywords": [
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
      ]
     }
    ],
    "said": [
     {
      "words": [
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
      ],
      "add": 2.5
     }
    ],
    "people": [
     {"toM": 1, "add": 0.3}
    ]
   },
   {
    "id": "infant-reflux",
    "tag": "Common",
    "clues": [
     {
      "text": "Milk comes up after feeds, no effort",
      "keywords": [
       "spitting up",
       "spits up",
       "spit up",
       "regurgitation",
       "regurgitates",
       "posseting",
       "milk comes up",
       "brings up milk",
       "vomits milk",
       "vomiting milk",
       "vomiting after feeds",
       "vomits after feeds",
       "after feeds"
      ]
     },
     {
      "text": "Gains well",
      "keywords": ["gaining weight", "gaining well", "feeding well", "feeds well", "active"]
     }
    ]
   },
   {
    "id": "pyloric-stenosis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Forceful after every feed",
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
      "text": "Losing weight, little stool",
      "keywords": [
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing",
       "little stool",
       "constipation"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "projectile",
       "projectile vomiting",
       "forceful vomiting",
       "vomits forcefully",
       "vomits after every feed",
       "vomiting after every feed"
      ],
      "add": 1.8
     }
    ],
    "people": [
     {"fromM": 0.4, "toM": 2, "add": 0.3}
    ]
   },
   {
    "id": "gastroenteritis",
    "tag": "Common",
    "clues": [
     {
      "text": "Watery, many times a day",
      "keywords": ["watery", "watery stool", "watery stools", "many times", "more than usual"]
     },
     {
      "text": "Bottle or formula",
      "keywords": ["bottle", "bottle fed", "formula", "formula feed"]
     },
     {
      "text": "Others ill",
      "keywords": ["others ill", "siblings ill", "family ill"]
     }
    ]
   },
   {
    "id": "normal-stools",
    "tag": "Common",
    "clues": [
     {
      "text": "Only the breast, yellow seedy stools",
      "keywords": [
       "breastfed",
       "breast fed",
       "breastfeeding",
       "breast milk",
       "exclusive",
       "exclusively breastfed",
       "yellow stool",
       "yellow stools",
       "seedy"
      ]
     },
     {
      "text": "Feeds and gains well",
      "keywords": ["feeding well", "feeds well", "gaining weight", "gaining well", "sucking well", "active"]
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
      "text": "Streaks of blood, eczema",
      "keywords": ["blood streaks", "streaks of blood", "blood streaked", "eczema", "mucus"]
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
      "keywords": [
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
      ]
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
      "keywords": [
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
      ]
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
    "id": "meningitis-encephalitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Irritable, high-pitched cry, or fits",
      "keywords": [
       "irritable",
       "high pitched cry",
       "shrill cry",
       "fits",
       "fit",
       "fitting",
       "convulsion",
       "convulsions",
       "seizure",
       "seizures",
       "had a fit",
       "jerking of limbs",
       "jerking movements",
       "febrile convulsion",
       "febrile seizure",
       "febrile fit"
      ]
     },
     {
      "text": "Bulging soft spot",
      "keywords": ["bulging fontanelle", "bulging fontanel", "bulging soft spot"]
     }
    ]
   },
   {
    "id": "uti",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia"
      ]
     },
     {
      "text": "Yellow for long, or a weak stream",
      "keywords": ["jaundice", "jaundiced", "yellow eyes", "weak stream", "dribbling"]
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
       "swelling of groin",
       "inguinal swelling",
       "inguinal hernia",
       "hernia"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "groin lump",
       "lump in groin",
       "lump in the groin",
       "groin swelling",
       "swelling in groin",
       "swelling in the groin",
       "swelling of groin",
       "inguinal swelling",
       "inguinal hernia",
       "hernia"
      ],
      "add": 2.5
     }
    ]
   },
   {
    "id": "hirschsprung",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Late first stool",
      "keywords": ["delayed meconium", "passed meconium late", "not passed meconium"]
     },
     {
      "text": "Constipated from birth, then foul loose stools",
      "keywords": ["constipation", "constipated", "constipation since birth", "foul", "explosive"]
     },
     {
      "text": "Swollen belly",
      "keywords": [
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
      ]
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "sepsis",
    "ddx": "newborn-sepsis",
    "text": "Serious infection: vomiting or loose stools can be the first sign"
   },
   {"id": "volvulus", "ddx": "volvulus", "text": "Twisted bowel: green vomit, even once"},
   {
    "id": "pyloric",
    "ddx": "pyloric-stenosis",
    "text": "Pyloric stenosis: 2 to 8 weeks, forceful after every feed, hungry"
   },
   {"id": "nec", "ddx": "nec", "text": "NEC: born early, swollen belly, blood in the stool"},
   {"id": "hernia", "ddx": "stuck-hernia", "text": "Stuck hernia: a groin lump that does not go back"}
  ],
  "course": [
   {"from": 0, "text": "a small baby dries out within hours; weigh against the last weight"}
  ],
  "do": [
   {"text": "Colour of the vomit: green goes to the surgeon today", "lead": true},
   {"text": "Eyes, skin pinch, soft spot, weight", "lead": true},
   {"text": "Watch a feed, and what comes up", "lead": true},
   {"text": "Undress: groins, anus, belly, navel"},
   {"text": "RBS if feeding poorly or drowsy"}
  ],
  "avoid": [
   {"text": "Ondansetron, loperamide, zinc and antibiotics by mouth at this age"},
   {"text": "Water, sugar water and stopping the breast"}
  ],
  "approach": [
   {
    "title": "At this age",
    "points": [
     "Any one IMNCI danger sign means first injections and referral today: feeding poorly, fits, 60 breaths a minute or more, severe indrawing, 37.5 °C or above, below 35.5 °C, or moving only when touched.",
     "Loose yellow seedy stools in a breastfed baby who gains weight are normal.",
     "Blood in the stool: refer, whatever the baby looks like."
    ],
    "sources": ["imnci2025", "guide"]
   }
  ],
  "alsoConsider": "Also consider: bleeding because vitamin K was not given, swallowed blood from birth or cracked nipples, an adrenal crisis (2 weeks old, dry, a large clitoris or dark scrotum), inborn errors, heart failure, and overfeeding.",
  "moreWords": [
   "spitting up",
   "spits up",
   "brings up milk",
   "vomiting milk",
   "green vomit",
   "loose motions",
   "passing stool many times"
  ],
  "extraExam": [
   "general",
   "growth",
   "hydration",
   "fontanelle",
   "abd-look",
   "abdomen",
   "hernia-scars",
   "rectal",
   "skin",
   "resp-look"
  ],
  "siteDdx": {
   "loose": [
    {"id": "gastroenteritis", "weight": 2.4},
    {"id": "normal-stools", "weight": 2.2},
    {"id": "newborn-sepsis", "weight": 2.1},
    {"id": "milk-allergy", "weight": 1.2},
    {"id": "uti", "weight": 0.7},
    {"id": "hirschsprung", "weight": 0.5},
    {"id": "nec", "weight": 0.5},
    {"id": "meningitis-encephalitis", "weight": 0.4}
   ],
   "vomit": [
    {"id": "infant-reflux", "weight": 2.3},
    {"id": "newborn-sepsis", "weight": 2.2},
    {"id": "volvulus", "weight": 1.7},
    {"id": "pyloric-stenosis", "weight": 1.6},
    {"id": "newborn-obstruction", "weight": 1.2},
    {"id": "gastroenteritis", "weight": 0.9},
    {"id": "milk-allergy", "weight": 0.9},
    {"id": "uti", "weight": 0.9},
    {"id": "meningitis-encephalitis", "weight": 0.9},
    {"id": "stuck-hernia", "weight": 0.8},
    {"id": "nec", "weight": 0.6},
    {"id": "hirschsprung", "weight": 0.5}
   ],
   "both": [
    {"id": "newborn-sepsis", "weight": 2.5},
    {"id": "gastroenteritis", "weight": 2.4},
    {"id": "milk-allergy", "weight": 1.0},
    {"id": "volvulus", "weight": 1.0},
    {"id": "uti", "weight": 0.8},
    {"id": "nec", "weight": 0.8},
    {"id": "meningitis-encephalitis", "weight": 0.6},
    {"id": "infant-reflux", "weight": 0.6},
    {"id": "hirschsprung", "weight": 0.5}
   ],
   "loose-blood": [
    {"id": "newborn-sepsis", "weight": 2.4},
    {"id": "milk-allergy", "weight": 1.8},
    {"id": "nec", "weight": 1.5},
    {"id": "volvulus", "weight": 1.4},
    {"id": "gastroenteritis", "weight": 1.4},
    {"id": "hirschsprung", "weight": 0.5}
   ],
   "blood": [
    {"id": "milk-allergy", "weight": 2.0},
    {"id": "volvulus", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 1.8},
    {"id": "nec", "weight": 1.6},
    {"id": "gastroenteritis", "weight": 0.7},
    {"id": "hirschsprung", "weight": 0.5}
   ]
  }
 },
 "urine-symptoms": {
  "title": "Urine problems",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "uti",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia"
      ]
     },
     {
      "text": "Yellow for long, not gaining",
      "keywords": [
       "jaundice",
       "jaundiced",
       "yellow",
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing"
      ]
     },
     {
      "text": "Smelly or cloudy urine",
      "keywords": ["smelly urine", "cloudy urine", "foul smelling urine"]
     }
    ]
   },
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Fever, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch",
       "cold body"
      ]
     },
     {
      "text": "Drowsy, floppy",
      "keywords": ["drowsy", "floppy", "lethargic", "less active", "moves less"]
     }
    ]
   },
   {
    "id": "urethral-valves",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Weak stream or dribbling",
      "keywords": [
       "weak stream",
       "poor stream",
       "dribbling",
       "dribbles",
       "dribbling of urine",
       "strains to pass urine",
       "straining to pass urine",
       "thin stream"
      ]
     },
     {
      "text": "Swollen belly, vomiting",
      "keywords": ["swollen belly", "distended", "vomiting", "swelling of abdomen"]
     }
    ],
    "who": "m",
    "said": [
     {
      "words": [
       "weak stream",
       "poor stream",
       "dribbling",
       "dribbles",
       "dribbling of urine",
       "strains to pass urine",
       "straining to pass urine",
       "thin stream"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "dry-baby",
    "tag": "Common",
    "clues": [
     {
      "text": "Few wet nappies",
      "keywords": ["few wet nappies", "less urine", "little urine", "not passing urine", "no urine", "dark urine"]
     },
     {
      "text": "Not gaining, or poor milk",
      "keywords": [
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing",
       "less milk",
       "poor milk",
       "little milk",
       "weight loss",
       "not enough milk"
      ]
     },
     {
      "text": "First weeks",
      "keywords": ["first baby", "day 3", "day 4", "day 5"]
     }
    ],
    "people": [
     {"toM": 0.5, "add": 0.5}
    ]
   },
   {
    "id": "urate-stain",
    "tag": "Common",
    "clues": [
     {
      "text": "Pink or orange stain",
      "keywords": [
       "pink stain",
       "orange stain",
       "pink urine",
       "red stain",
       "brick",
       "orange urine",
       "pink",
       "red spot in nappy",
       "red nappy"
      ]
     }
    ],
    "people": [
     {"toM": 0.4, "add": 0.8}
    ],
    "said": [
     {
      "words": ["pink stain", "orange stain", "pink urine", "red stain", "orange urine"],
      "add": 2
     }
    ]
   },
   {
    "id": "gastroenteritis",
    "tag": "Common",
    "clues": [
     {
      "text": "Loose stools or vomiting",
      "keywords": ["loose stool", "loose stools", "watery", "vomiting"]
     }
    ]
   },
   {
    "id": "testicular-torsion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Hard, dark or swollen scrotum",
      "keywords": [
       "scrotal swelling",
       "swollen scrotum",
       "swelling of scrotum",
       "testicular pain",
       "testis pain",
       "scrotal pain",
       "pain in testis",
       "swollen testis",
       "dark scrotum",
       "black scrotum",
       "hard testis"
      ]
     }
    ],
    "who": "m",
    "said": [
     {
      "words": [
       "scrotal swelling",
       "swollen scrotum",
       "swelling of scrotum",
       "testicular pain",
       "testis pain",
       "scrotal pain",
       "pain in testis",
       "swollen testis",
       "dark scrotum",
       "black scrotum"
      ],
      "add": 3
     }
    ]
   },
   {
    "id": "stuck-hernia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Lump in the groin",
      "keywords": ["groin lump", "lump in groin", "groin swelling", "inguinal swelling", "hernia", "scrotal swelling"]
     }
    ],
    "said": [
     {
      "words": ["groin lump", "lump in groin", "groin swelling", "inguinal swelling", "hernia"],
      "add": 2
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "sepsis",
    "ddx": "newborn-sepsis",
    "text": "Serious infection: a urine infection at this age is an infection of the blood"
   },
   {
    "id": "valves",
    "ddx": "urethral-valves",
    "who": "m",
    "text": "Valves: a boy with a weak stream or a full bladder"
   },
   {
    "id": "dry",
    "ddx": "dry-baby",
    "text": "Dry baby: no wet nappy for 12 hours, over 10% lighter than at birth"
   }
  ],
  "course": [
   {"from": 0, "text": "the first urine comes within 24 hours, later 6 or more wet nappies a day"}
  ],
  "do": [
   {"text": "Weigh against the birth weight; count wet nappies", "lead": true},
   {"text": "Temperature, soft spot, watch a feed", "lead": true},
   {"text": "Feel the bladder and kidneys; see him pass urine", "lead": true},
   {"text": "Clean-catch or catheter urine"}
  ],
  "avoid": "Water, sugar water and a urine bag for culture",
  "approach": [
   {
    "title": "At this age",
    "points": [
     "Any one IMNCI danger sign means first injections and referral today.",
     "Pink powder in the nappy of a well baby in the first week is urate, not blood.",
     "A little mucus or blood from the vagina in the first 2 weeks is from the mother's hormones and stops."
    ],
    "sources": ["imnci2025", "guide"]
   }
  ],
  "alsoConsider": "Also consider: an opening of the urethra in the wrong place (no circumcision, refer), swollen labia or a large clitoris (adrenal glands: check salts), a hydrocele, blood from a bleeding disorder or no vitamin K.",
  "moreWords": [
   "pink stain",
   "orange stain",
   "red stain in nappy",
   "pink urine",
   "weak stream",
   "dribbling of urine",
   "no wet nappy",
   "few wet nappies",
   "not passed urine",
   "scrotal swelling"
  ],
  "extraExam": ["general", "growth", "hydration", "fontanelle", "abdomen", "penis", "testes", "hernia-scars", "back"],
  "siteDdx": {
   "burn": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ],
   "freq": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ],
   "lots": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ],
   "blood": [
    {"id": "urate-stain", "weight": 1.8},
    {"id": "uti", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 1.5},
    {"id": "dry-baby", "weight": 0.8}
   ],
   "dark": [
    {"id": "dry-baby", "weight": 1.8},
    {"id": "uti", "weight": 1.5},
    {"id": "newborn-sepsis", "weight": 1.5},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.6}
   ],
   "flow": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ],
   "little": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ],
   "discharge": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ],
   "sore": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ],
   "itch": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ],
   "testis": [
    {"id": "testicular-torsion", "weight": 2.6},
    {"id": "stuck-hernia", "weight": 2.2},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.5}
   ],
   "burn-freq": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ],
   "burn-blood": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ],
   "burn-discharge": [
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "uti", "weight": 1.8},
    {"id": "urethral-valves", "weight": 1.1},
    {"id": "dry-baby", "weight": 1.2},
    {"id": "urate-stain", "weight": 0.8},
    {"id": "gastroenteritis", "weight": 0.5},
    {"id": "testicular-torsion", "weight": 0.4},
    {"id": "stuck-hernia", "weight": 0.4}
   ]
  }
 },
 "back-pain": {
  "title": "Lump, dimple or hair on the back",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "spina-bifida",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sac or swelling in the middle",
      "keywords": [
       "swelling on back",
       "lump on back",
       "swelling on the back",
       "lump on the back",
       "swelling over back",
       "cyst on back",
       "sac on back",
       "spina bifida",
       "meningocele"
      ]
     },
     {
      "text": "Hair, red mark or fat lump",
      "keywords": ["tuft of hair", "hair on back", "hairy patch", "red mark", "birthmark", "fatty lump"]
     },
     {
      "text": "Weak legs, or dribbles urine",
      "keywords": ["weak legs", "not moving legs", "dribbling", "dribbles"]
     }
    ],
    "said": [
     {
      "words": [
       "swelling on back",
       "lump on back",
       "swelling on the back",
       "lump on the back",
       "swelling over back",
       "cyst on back",
       "sac on back",
       "spina bifida",
       "meningocele",
       "tuft of hair",
       "hair on back",
       "hairy patch"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "simple-dimple",
    "tag": "Common",
    "clues": [
     {
      "text": "Small hole above the anus",
      "keywords": ["dimple", "small hole", "pit", "sacral dimple", "hole on back"]
     },
     {
      "text": "Well, moves both legs",
      "keywords": ["active", "moves legs", "feeding well", "well baby"]
     }
    ],
    "said": [
     {
      "words": ["dimple", "small hole", "sacral dimple", "pit"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "newborn-local-infection",
    "tag": "Common",
    "clues": [
     {
      "text": "Red, hot, or pus",
      "keywords": ["red", "pus", "hot", "boil", "abscess", "redness"]
     }
    ]
   },
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Fever, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch"
      ]
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall, or a bruise",
      "keywords": ["fall", "fell", "bruise", "bruises", "dropped"]
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "spine",
    "ddx": "spina-bifida",
    "text": "Open spine: a sac, a leak, weak legs; cover it and refer today"
   },
   {"id": "sepsis", "ddx": "newborn-sepsis", "text": "Serious infection: feeds less, hot or cold, moves less"}
  ],
  "course": [
   {
    "from": 0,
    "text": "a blue-grey flat mark over the bottom is normal: write it down, so that nobody takes it for a bruise"
   }
  ],
  "do": [
   {"text": "Look along the middle line from neck to anus", "lead": true},
   {"text": "Watch both legs move; look at the anus and the stream of urine", "lead": true},
   {"text": "Head size on the chart", "lead": true}
  ],
  "avoid": "A needle or a probe into any lump or hole on the back",
  "approach": [
   {
    "title": "Which dimple needs a scan?",
    "points": [
     "Over 2.5 cm from the anus, over 5 mm wide, or no floor seen",
     "More than one, or with hair, a red mark, a tail or a lump",
     "Weak legs or a weak stream"
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: a teratoma at the tailbone, a haemangioma, a broken collar bone or arm from birth, and fat necrosis (a hard lump under the skin in the first weeks).",
  "moreWords": [
   "swelling on back",
   "lump on back",
   "swelling on the back",
   "lump on the back",
   "swelling over back",
   "cyst on back",
   "sac on back",
   "spina bifida",
   "meningocele",
   "dimple",
   "sacral dimple",
   "hole on back",
   "tuft of hair",
   "hair on back",
   "hairy patch on back"
  ],
  "extraExam": ["general", "back", "motor", "fontanelle", "rectal", "skin"],
  "siteDdx": {
   "low": [
    {"id": "spina-bifida", "weight": 2.2},
    {"id": "simple-dimple", "weight": 1.6},
    {"id": "newborn-local-infection", "weight": 0.8},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "injury-abuse", "weight": 0.5}
   ],
   "leg": [
    {"id": "spina-bifida", "weight": 2.2},
    {"id": "simple-dimple", "weight": 1.6},
    {"id": "newborn-local-infection", "weight": 0.8},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "injury-abuse", "weight": 0.5}
   ],
   "upper": [
    {"id": "spina-bifida", "weight": 2.2},
    {"id": "simple-dimple", "weight": 1.6},
    {"id": "newborn-local-infection", "weight": 0.8},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "injury-abuse", "weight": 0.5}
   ],
   "tail": [
    {"id": "spina-bifida", "weight": 2.2},
    {"id": "simple-dimple", "weight": 1.6},
    {"id": "newborn-local-infection", "weight": 0.8},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "injury-abuse", "weight": 0.5}
   ],
   "injury": [
    {"id": "spina-bifida", "weight": 2.2},
    {"id": "simple-dimple", "weight": 1.6},
    {"id": "newborn-local-infection", "weight": 0.8},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "injury-abuse", "weight": 0.5}
   ]
  }
 },
 "joint-pain": {
  "title": "Does not move a limb, or a swollen joint",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "septic-arthritis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cries when it is moved, nappy change hurts",
      "keywords": [
       "not moving arm",
       "not moving leg",
       "not moving hand",
       "not moving limb",
       "does not move arm",
       "does not move leg",
       "not using arm",
       "not using hand",
       "refuses to move arm",
       "not moving right arm",
       "not moving left arm",
       "not moving right leg",
       "not moving left leg",
       "cries on moving",
       "cries when moved",
       "cries on touching",
       "pain on moving",
       "cannot move",
       "nappy change",
       "crying on nappy change"
      ]
     },
     {
      "text": "Fever, or feeds less",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Swollen or red",
      "keywords": ["swollen", "swelling", "red", "hot"]
     }
    ]
   },
   {
    "id": "limb-fracture",
    "tag": "Common",
    "clues": [
     {
      "text": "Hard birth, breech, big baby",
      "keywords": [
       "difficult delivery",
       "hard birth",
       "breech",
       "shoulder dystocia",
       "big baby",
       "forceps",
       "vacuum",
       "instrumental"
      ]
     },
     {
      "text": "Swollen or a lump on the collar bone",
      "keywords": ["swollen", "swelling", "lump on collar bone", "clavicle", "collar bone"]
     }
    ],
    "people": [
     {"toM": 0.5, "add": 0.4}
    ]
   },
   {
    "id": "birth-nerve",
    "tag": "Common",
    "clues": [
     {
      "text": "Still and turned in since birth",
      "keywords": [
       "since birth",
       "from birth",
       "after birth",
       "not moving arm since birth",
       "not moving arm from birth",
       "not moving hand since birth",
       "not moving hand from birth",
       "not moving leg since birth",
       "not moving leg from birth",
       "not moving limb since birth",
       "not moving limb from birth",
       "not moving right arm since birth",
       "not moving right arm from birth",
       "not moving left arm since birth",
       "not moving left arm from birth",
       "not moving right leg since birth",
       "not moving right leg from birth",
       "not moving left leg since birth",
       "not moving left leg from birth",
       "not moving one arm since birth",
       "not moving one arm from birth",
       "not using arm since birth",
       "not using arm from birth",
       "not using hand since birth",
       "not using hand from birth",
       "not using leg since birth",
       "not using leg from birth",
       "not using limb since birth",
       "not using limb from birth",
       "not using right arm since birth",
       "not using right arm from birth",
       "not using left arm since birth",
       "not using left arm from birth",
       "not using right leg since birth",
       "not using right leg from birth",
       "not using left leg since birth",
       "not using left leg from birth",
       "not using one arm since birth",
       "not using one arm from birth"
      ]
     },
     {
      "text": "Hard birth, stuck shoulders",
      "keywords": ["difficult delivery", "hard birth", "shoulder dystocia", "big baby", "forceps", "vacuum", "breech"]
     },
     {
      "text": "No pain",
      "keywords": ["no pain", "not crying", "feeding well", "active"]
     }
    ],
    "said": [
     {
      "words": [
       "since birth",
       "from birth",
       "after birth",
       "not moving arm since birth",
       "not moving arm from birth",
       "not moving hand since birth",
       "not moving hand from birth",
       "not moving leg since birth",
       "not moving leg from birth",
       "not moving limb since birth",
       "not moving limb from birth",
       "not moving right arm since birth",
       "not moving right arm from birth",
       "not moving left arm since birth",
       "not moving left arm from birth",
       "not moving right leg since birth",
       "not moving right leg from birth",
       "not moving left leg since birth",
       "not moving left leg from birth",
       "not moving one arm since birth",
       "not moving one arm from birth",
       "not using arm since birth",
       "not using arm from birth",
       "not using hand since birth",
       "not using hand from birth",
       "not using leg since birth",
       "not using leg from birth",
       "not using limb since birth",
       "not using limb from birth",
       "not using right arm since birth",
       "not using right arm from birth",
       "not using left arm since birth",
       "not using left arm from birth",
       "not using right leg since birth",
       "not using right leg from birth",
       "not using left leg since birth",
       "not using left leg from birth",
       "not using one arm since birth",
       "not using one arm from birth",
       "shoulder dystocia"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall, a bruise or no story",
      "keywords": ["fall", "fell", "dropped", "bruise", "bruises", "no history", "unknown"]
     }
    ]
   },
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Fever, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch",
       "cold body"
      ]
     },
     {
      "text": "Moves less, floppy",
      "keywords": ["floppy", "drowsy", "lethargic", "less active", "moves less"]
     }
    ]
   },
   {
    "id": "hip-dysplasia",
    "tag": "Common",
    "clues": [
     {
      "text": "One leg shorter, uneven folds, a click",
      "keywords": ["click", "clunk", "uneven folds", "one leg short", "leg shorter", "hip does not open", "asymmetrical folds"]
     },
     {
      "text": "Breech, or a relative",
      "keywords": ["breech", "family history"]
     }
    ],
    "said": [
     {
      "words": ["click", "clunk", "uneven folds", "one leg short", "leg shorter", "asymmetrical folds"],
      "add": 2.5
     }
    ]
   },
   {
    "id": "congenital-syphilis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Mother's test positive or not done",
      "keywords": ["vdrl", "syphilis", "tpha", "mother positive"]
     },
     {
      "text": "Snuffles, rash on palms and soles",
      "keywords": ["snuffles", "rash on palms", "rash on palms and soles", "peeling"]
     }
    ],
    "said": [
     {
      "words": ["vdrl", "syphilis", "tpha"],
      "add": 2
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "septic",
    "ddx": "septic-arthritis",
    "text": "Septic joint: the limb lies still, cries on a nappy change; often no fever"
   },
   {"id": "sepsis", "ddx": "newborn-sepsis", "text": "Serious infection: feeds less, hot or cold, moves less"},
   {"id": "abuse", "ddx": "injury-abuse", "text": "Harm: a break or bruise without a clear story"}
  ],
  "course": [
   {
    "from": 0,
    "text": "still since birth points to a nerve or a break; still after days of moving points to infection"
   }
  ],
  "do": [
   {"text": "Undress; watch all four limbs move; startle gently", "lead": true},
   {"text": "Feel the collar bones, arms, thighs and each joint", "lead": true},
   {"text": "Open both hips", "lead": true},
   {"text": "Temperature, a feed, breaths for a full minute"}
  ],
  "avoid": "Massage and pulling on the limb",
  "approach": [
   {
    "title": "At this age",
    "points": [
     "A limb that stops moving is an infection until shown otherwise, also without a fever.",
     "Weak since birth, hand still grips, no pain: a nerve from the birth."
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: a clubfoot, a cerebral bleed or stroke (one side weak), vitamin K not given (bleeding into a joint), and fragile bones.",
  "moreWords": [
   "not moving arm",
   "not moving leg",
   "not moving hand",
   "not moving limb",
   "does not move arm",
   "does not move leg",
   "not using arm",
   "not using hand",
   "refuses to move arm",
   "not moving right arm",
   "not moving left arm",
   "not moving right leg",
   "not moving left leg",
   "cries on moving",
   "cries when moved",
   "cries on touching",
   "pain on moving",
   "cannot move",
   "arm not moving",
   "leg not moving",
   "swollen joint",
   "swollen leg",
   "swollen arm",
   "hip click",
   "uneven folds",
   "one leg short"
  ],
  "extraExam": ["general", "limb", "msk", "motor", "skin", "joint"],
  "siteDdx": {
   "many": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "hot": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "knee": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "shoulder": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "elbow": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "hand": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "hip": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "foot": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "toe": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "heel": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "injury": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "knee-injury": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "foot-injury": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "hand-injury": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "hip-injury": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "shoulder-injury": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "elbow-injury": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "knee-hand": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "knee-foot": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "hand-foot": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "shoulder-hand": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "knee-shoulder": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "knee-elbow": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ],
   "shoulder-hip": [
    {"id": "septic-arthritis", "weight": 2.0},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "birth-nerve", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "newborn-sepsis", "weight": 1.4},
    {"id": "hip-dysplasia", "weight": 0.8},
    {"id": "congenital-syphilis", "weight": 0.4}
   ]
  }
 },
 "chest-pain": {
  "title": "Swollen breast, or a lump on the chest",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "newborn-breast",
    "tag": "Common",
    "clues": [
     {
      "text": "Both sides, soft",
      "keywords": ["both breasts", "both sides", "soft", "milk from breast", "milk from nipple"]
     },
     {
      "text": "Feeds well",
      "keywords": ["feeding well", "well baby", "active"]
     }
    ]
   },
   {
    "id": "breast-infection",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Red, hot or pus",
      "keywords": ["red", "redness", "hot", "pus", "warm"]
     },
     {
      "text": "One side, or was squeezed",
      "keywords": ["one side", "right breast", "left breast", "squeezed", "one breast"]
     },
     {
      "text": "Fever, or feeds less",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     }
    ],
    "said": [
     {
      "words": ["red", "redness", "pus", "abscess"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Fever, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch"
      ]
     }
    ]
   },
   {
    "id": "pneumonia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fast or hard breathing",
      "keywords": [
       "fast breathing",
       "rapid breathing",
       "difficulty breathing",
       "difficulty in breathing",
       "grunting",
       "indrawing",
       "chest indrawing",
       "breathless",
       "breathlessness",
       "shortness of breath",
       "chest indrawing"
      ]
     },
     {
      "text": "Cough",
      "keywords": ["cough"]
     }
    ],
    "said": [
     {
      "words": [
       "fast breathing",
       "rapid breathing",
       "difficulty breathing",
       "difficulty in breathing",
       "grunting",
       "indrawing",
       "chest indrawing",
       "breathless",
       "breathlessness",
       "shortness of breath",
       "chest indrawing"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "heart-failure",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sweats or tires on feeding",
      "keywords": ["sweating while feeding", "sweats while feeding", "tires on feeding", "sweating"]
     }
    ],
    "said": [
     {
      "words": ["sweating while feeding", "sweats while feeding"],
      "add": 1
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall, or a bruise",
      "keywords": ["fall", "fell", "bruise", "bruises", "dropped"]
     }
    ]
   }
  ],
  "danger": [
   {"id": "breast", "ddx": "breast-infection", "text": "Infected breast: red, hot, one side"},
   {"id": "sepsis", "ddx": "newborn-sepsis", "text": "Serious infection: feeds less, hot or cold, moves less"}
  ],
  "course": [
   {"from": 0, "text": "both breasts can swell in the first 2 weeks and give drops of milk, in boys too"}
  ],
  "do": [
   {"text": "Look and feel gently, never squeeze", "lead": true},
   {"text": "Temperature, a feed, breaths for a full minute", "lead": true},
   {"text": "Feel the collar bones: a lump there in week 2 is a healing break from birth"}
  ],
  "avoid": "Squeezing or massaging the breast",
  "approach": [
   {
    "title": "At this age",
    "points": [
     "A baby cannot tell of chest pain. Fast breathing, crying on a feed or sweating are looked up under breathlessness or cough."
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: a healing collar bone, a hollow or pigeon chest, the normal soft tip of the breastbone (a small lump that moves), and a haemangioma.",
  "moreWords": [
   "swollen breast",
   "swollen breasts",
   "breast swelling",
   "milk from breast",
   "lump on chest",
   "breast red",
   "red breast"
  ],
  "extraExam": ["general", "breasts", "chest-wall", "skin", "chest", "heart"],
  "siteDdx": {
   "tight": [
    {"id": "newborn-breast", "weight": 2.4},
    {"id": "breast-infection", "weight": 1.2},
    {"id": "pneumonia", "weight": 0.9},
    {"id": "newborn-sepsis", "weight": 1.0},
    {"id": "heart-failure", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.5}
   ],
   "breath": [
    {"id": "newborn-breast", "weight": 2.4},
    {"id": "breast-infection", "weight": 1.2},
    {"id": "pneumonia", "weight": 0.9},
    {"id": "newborn-sepsis", "weight": 1.0},
    {"id": "heart-failure", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.5}
   ],
   "burning": [
    {"id": "newborn-breast", "weight": 2.4},
    {"id": "breast-infection", "weight": 1.2},
    {"id": "pneumonia", "weight": 0.9},
    {"id": "newborn-sepsis", "weight": 1.0},
    {"id": "heart-failure", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.5}
   ],
   "sore": [
    {"id": "newborn-breast", "weight": 2.4},
    {"id": "breast-infection", "weight": 1.2},
    {"id": "pneumonia", "weight": 0.9},
    {"id": "newborn-sepsis", "weight": 1.0},
    {"id": "heart-failure", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.5}
   ],
   "injury": [
    {"id": "newborn-breast", "weight": 2.4},
    {"id": "breast-infection", "weight": 1.2},
    {"id": "pneumonia", "weight": 0.9},
    {"id": "newborn-sepsis", "weight": 1.0},
    {"id": "heart-failure", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.5}
   ],
   "breast": [
    {"id": "newborn-breast", "weight": 2.4},
    {"id": "breast-infection", "weight": 1.2},
    {"id": "pneumonia", "weight": 0.9},
    {"id": "newborn-sepsis", "weight": 1.0},
    {"id": "heart-failure", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.5}
   ]
  }
 },
 "breathlessness": {
  "title": "Fast or hard breathing",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "pneumonia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cough or fever",
      "keywords": [
       "cough",
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia"
      ]
     },
     {
      "text": "Grunts, or draws the chest in",
      "keywords": ["grunting", "chest indrawing", "indrawing", "flaring"]
     }
    ]
   },
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Fever, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch",
       "cold body"
      ]
     },
     {
      "text": "Drowsy, floppy",
      "keywords": ["drowsy", "floppy", "lethargic", "less active", "moves less"]
     }
    ]
   },
   {
    "id": "bronchiolitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Cold at home, runny nose",
      "keywords": ["runny nose", "cold", "siblings with cold", "brother has cold", "sister has cold", "blocked nose"]
     },
     {
      "text": "Wheeze or cough",
      "keywords": [
       "wheeze",
       "wheezing",
       "wheezy",
       "whistling",
       "whistling breathing",
       "chest tightness",
       "tight chest",
       "cough"
      ]
     }
    ],
    "people": [
     {"fromM": 0.7, "add": 0.4}
    ]
   },
   {
    "id": "wet-lung",
    "tag": "Common",
    "clues": [
     {
      "text": "Since the first hours",
      "keywords": ["since birth", "after birth", "from birth", "first day"]
     },
     {
      "text": "Operation birth, or born early",
      "keywords": ["caesarean", "cesarean", "c-section", "lscs", "operation birth", "preterm", "premature", "born early"]
     }
    ],
    "toM": 0.2,
    "people": [
     {"toM": 0.1, "add": 1}
    ]
   },
   {
    "id": "heart-failure",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sweats or tires on feeding",
      "keywords": [
       "sweating with feeds",
       "sweats with feeds",
       "sweats while feeding",
       "sweating while feeding",
       "sweating on feeding",
       "tires while feeding",
       "stops while feeding",
       "breathless on feeding",
       "breathless while feeding",
       "sweating"
      ]
     },
     {
      "text": "Blue or grey, and oxygen does not help",
      "keywords": ["blue", "blue lips", "bluish", "cyanosis", "blue baby", "grey", "turns blue", "oxygen does not help"]
     },
     {
      "text": "Not gaining weight, or a murmur",
      "keywords": [
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing",
       "murmur",
       "heart disease",
       "heart disease since birth",
       "congenital heart",
       "hole in heart",
       "hole in the heart",
       "vsd",
       "asd",
       "tof",
       "tetralogy",
       "known heart disease",
       "heart operation",
       "heart surgery"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "sweating with feeds",
       "sweats with feeds",
       "sweats while feeding",
       "sweating while feeding",
       "sweating on feeding",
       "tires while feeding",
       "stops while feeding",
       "breathless on feeding",
       "breathless while feeding"
      ],
      "add": 1.6
     },
     {
      "words": [
       "blue baby",
       "blue",
       "cyanosis",
       "bluish",
       "grey",
       "heart disease since birth",
       "congenital heart",
       "hole in heart",
       "hole in the heart",
       "vsd",
       "asd",
       "tof",
       "tetralogy",
       "known heart disease",
       "heart operation",
       "heart surgery"
      ],
      "add": 1.6
     }
    ]
   },
   {
    "id": "apnoea-early",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Stops breathing",
      "keywords": ["stops breathing", "stopped breathing", "apnoea", "apnea", "pauses"]
     },
     {
      "text": "Born early",
      "keywords": ["preterm", "premature", "born early", "34 weeks", "32 weeks", "35 weeks"]
     }
    ],
    "said": [
     {
      "words": ["stops breathing", "stopped breathing", "apnoea", "apnea"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "laryngomalacia",
    "tag": "Common",
    "clues": [
     {
      "text": "Noisy on breathing in, better on the tummy",
      "keywords": [
       "stridor",
       "noisy breathing",
       "noise on breathing in",
       "noisy breathing in",
       "harsh breathing",
       "noisy",
       "better on tummy",
       "noisy since birth"
      ]
     }
    ],
    "said": [
     {
      "words": ["stridor", "noisy breathing", "noise on breathing in", "noisy breathing in", "harsh breathing"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Blocked nose, feeds well",
      "keywords": ["blocked nose", "stuffy nose", "feeding well", "snuffles", "noisy nose"]
     }
    ],
    "said": [
     {
      "words": ["blocked nose", "stuffy nose"],
      "add": 1
     }
    ]
   },
   {
    "id": "normal-breathing",
    "tag": "Common",
    "clues": [
     {
      "text": "Uneven in sleep, pink, feeds well",
      "keywords": [
       "in sleep",
       "while sleeping",
       "during sleep",
       "irregular breathing",
       "uneven breathing",
       "feeding well",
       "pink"
      ]
     }
    ],
    "said": [
     {
      "words": ["irregular breathing", "uneven breathing"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "pertussis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bouts of cough, blue with it",
      "keywords": ["bouts of cough", "whoop", "coughing fits", "blue with cough", "mother has cough", "cough in family"]
     }
    ],
    "said": [
     {
      "words": ["bouts of cough", "whoop", "coughing fits"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "fast-heartbeat",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Racing heart, pale",
      "keywords": [
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast",
       "pale"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "infant-reflux",
    "tag": "Common",
    "clues": [
     {
      "text": "Brings up milk, chokes on feeds",
      "keywords": ["spits milk", "vomits milk", "regurgitation", "chokes on feeds", "choking on feeds", "milk from nose"]
     }
    ]
   },
   {
    "id": "pneumothorax",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sudden, after help at birth",
      "keywords": ["resuscitated", "bagged", "bag and mask", "cpap", "ventilator", "sudden"]
     }
    ],
    "toM": 1
   }
  ],
  "danger": [
   {
    "id": "sepsis",
    "ddx": "newborn-sepsis",
    "text": "Serious infection: 60 or more breaths a minute, chest drawn in, feeds less, hot or cold"
   },
   {
    "id": "heart",
    "ddx": "heart-failure",
    "text": "Heart: blue and oxygen does not help; grey with weak leg pulses in weeks 1 and 2"
   },
   {"id": "stops", "ddx": "apnoea-early", "text": "Stops breathing: over 20 seconds, or turns blue or limp"}
  ],
  "course": [
   {"from": 0, "text": "fast is 60 or more a minute, counted twice when calm"}
  ],
  "do": [
   {"text": "Count for a full minute, twice, calm", "lead": true},
   {"text": "SpO₂ of the right hand and one foot; grunt, indrawing, colour", "lead": true},
   {"text": "Watch a feed; temperature; RBS", "lead": true},
   {"text": "Heart rate, murmur, femoral pulses, liver edge"}
  ],
  "avoid": "Feeding by mouth over 60 breaths a minute; much oxygen in a baby born early",
  "approach": [
   {
    "title": "At this age",
    "points": [
     "60 breaths or more, strong indrawing or a grunt: first injections, warmth, oxygen, sugar, refer today.",
     "Only a blocked nose: drops of salt water before feeds, and see again in 2 days."
    ],
    "sources": ["imnci2025", "guide"]
   }
  ],
  "alsoConsider": "Also consider: a hole in the diaphragm (flat belly, heart sounds on the right), blocked back of the nose (pink when crying), milk in the lungs, acid blood from a disorder of birth, severe anaemia, and low sugar.",
  "moreWords": [
   "fast breathing",
   "hard breathing",
   "chest indrawing",
   "grunting",
   "noisy breathing",
   "irregular breathing",
   "blue baby",
   "stops breathing"
  ],
  "extraExam": ["general", "chest", "heart", "hydration", "abdomen", "fontanelle"],
  "siteDdx": {
   "sudden": [
    {"id": "pneumonia", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 1.7},
    {"id": "bronchiolitis", "weight": 1.4},
    {"id": "wet-lung", "weight": 1.0},
    {"id": "heart-failure", "weight": 1.2},
    {"id": "viral-uri-bronchitis", "weight": 1.0},
    {"id": "laryngomalacia", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "normal-breathing", "weight": 0.8},
    {"id": "pertussis", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "infant-reflux", "weight": 0.4},
    {"id": "pneumothorax", "weight": 0.3}
   ],
   "wheeze": [
    {"id": "pneumonia", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 1.7},
    {"id": "bronchiolitis", "weight": 1.4},
    {"id": "wet-lung", "weight": 1.0},
    {"id": "heart-failure", "weight": 1.2},
    {"id": "viral-uri-bronchitis", "weight": 1.0},
    {"id": "laryngomalacia", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "normal-breathing", "weight": 0.8},
    {"id": "pertussis", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "infant-reflux", "weight": 0.4},
    {"id": "pneumothorax", "weight": 0.3}
   ],
   "effort": [
    {"id": "pneumonia", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 1.7},
    {"id": "bronchiolitis", "weight": 1.4},
    {"id": "wet-lung", "weight": 1.0},
    {"id": "heart-failure", "weight": 1.2},
    {"id": "viral-uri-bronchitis", "weight": 1.0},
    {"id": "laryngomalacia", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "normal-breathing", "weight": 0.8},
    {"id": "pertussis", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "infant-reflux", "weight": 0.4},
    {"id": "pneumothorax", "weight": 0.3}
   ],
   "flat": [
    {"id": "pneumonia", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 1.7},
    {"id": "bronchiolitis", "weight": 1.4},
    {"id": "wet-lung", "weight": 1.0},
    {"id": "heart-failure", "weight": 1.2},
    {"id": "viral-uri-bronchitis", "weight": 1.0},
    {"id": "laryngomalacia", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "normal-breathing", "weight": 0.8},
    {"id": "pertussis", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "infant-reflux", "weight": 0.4},
    {"id": "pneumothorax", "weight": 0.3}
   ],
   "sigh": [
    {"id": "pneumonia", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 1.7},
    {"id": "bronchiolitis", "weight": 1.4},
    {"id": "wet-lung", "weight": 1.0},
    {"id": "heart-failure", "weight": 1.2},
    {"id": "viral-uri-bronchitis", "weight": 1.0},
    {"id": "laryngomalacia", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "normal-breathing", "weight": 0.8},
    {"id": "pertussis", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "infant-reflux", "weight": 0.4},
    {"id": "pneumothorax", "weight": 0.3}
   ],
   "noisy": [
    {"id": "laryngomalacia", "weight": 2.0},
    {"id": "viral-uri-bronchitis", "weight": 1.8},
    {"id": "pneumonia", "weight": 1.2},
    {"id": "newborn-sepsis", "weight": 1.2},
    {"id": "bronchiolitis", "weight": 1.0},
    {"id": "heart-failure", "weight": 0.4},
    {"id": "infant-reflux", "weight": 0.5},
    {"id": "pertussis", "weight": 0.5},
    {"id": "normal-breathing", "weight": 0.6}
   ],
   "injury": [
    {"id": "pneumonia", "weight": 1.8},
    {"id": "newborn-sepsis", "weight": 1.7},
    {"id": "bronchiolitis", "weight": 1.4},
    {"id": "wet-lung", "weight": 1.0},
    {"id": "heart-failure", "weight": 1.2},
    {"id": "viral-uri-bronchitis", "weight": 1.0},
    {"id": "laryngomalacia", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "normal-breathing", "weight": 0.8},
    {"id": "pertussis", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "infant-reflux", "weight": 0.4},
    {"id": "pneumothorax", "weight": 0.3}
   ]
  }
 },
 "dizziness": {
  "title": "Fit, or a blue or floppy spell",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Fever, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch",
       "cold body"
      ]
     },
     {
      "text": "Drowsy, floppy, moves less",
      "keywords": ["drowsy", "floppy", "lethargic", "less active", "moves less", "limp"]
     }
    ]
   },
   {
    "id": "newborn-fits",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Jerks or stiffens",
      "keywords": [
       "fits",
       "fit",
       "fitting",
       "convulsion",
       "convulsions",
       "seizure",
       "seizures",
       "had a fit",
       "jerking of limbs",
       "jerking movements",
       "febrile convulsion",
       "febrile seizure",
       "febrile fit",
       "jerking",
       "stiffening",
       "stiffens",
       "twitching"
      ]
     },
     {
      "text": "Lip smacking, cycling, eyes to one side",
      "keywords": ["lip smacking", "cycling", "eyes to one side", "staring", "eye deviation"]
     },
     {
      "text": "Hard birth, slow to cry",
      "keywords": ["birth asphyxia", "did not cry at birth", "difficult delivery", "resuscitated"]
     }
    ],
    "said": [
     {
      "words": [
       "fits",
       "fit",
       "fitting",
       "convulsion",
       "convulsions",
       "seizure",
       "seizures",
       "had a fit",
       "jerking of limbs",
       "jerking movements",
       "febrile convulsion",
       "febrile seizure",
       "febrile fit",
       "lip smacking",
       "cycling",
       "stiffening",
       "stiffens"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "low-sugar",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Jittery, sweaty, floppy",
      "keywords": ["jittery", "jitteriness", "trembling", "shaking", "sweating", "floppy"]
     },
     {
      "text": "Small, early, or mother with diabetes",
      "keywords": ["preterm", "premature", "low birth weight", "small baby", "mother diabetic", "diabetic mother", "gdm"]
     },
     {
      "text": "Not fed",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     }
    ],
    "people": [
     {"toM": 0.3, "add": 0.5}
    ],
    "said": [
     {
      "words": ["jittery", "jitteriness", "diabetic mother", "mother diabetic", "gdm"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "meningitis-encephalitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "High cry, irritable, bulging soft spot",
      "keywords": ["high pitched cry", "irritable", "shrill cry", "bulging fontanelle"]
     },
     {
      "text": "Fever or fits",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "fits",
       "fit",
       "fitting",
       "convulsion",
       "convulsions",
       "seizure",
       "seizures",
       "had a fit",
       "jerking of limbs",
       "jerking movements",
       "febrile convulsion",
       "febrile seizure",
       "febrile fit"
      ]
     }
    ],
    "said": [
     {
      "words": ["bulging fontanelle", "high pitched cry"],
      "add": 0.6
     }
    ]
   },
   {
    "id": "brief-spell",
    "tag": "Common",
    "clues": [
     {
      "text": "Under a minute, now normal",
      "keywords": ["few seconds", "less than a minute", "1 minute", "one minute", "now normal", "now well", "recovered"]
     },
     {
      "text": "Blue or pale, limp or stiff",
      "keywords": [
       "stops breathing",
       "stopped breathing",
       "apnoea",
       "apnea",
       "turned blue",
       "turns blue",
       "blue lips",
       "blue spell",
       "blue spells",
       "cyanosis",
       "cyanosed",
       "bluish lips",
       "pale",
       "limp",
       "floppy",
       "stiff"
      ]
     }
    ],
    "said": [
     {
      "words": ["now normal", "now well"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "normal-startle",
    "tag": "Common",
    "clues": [
     {
      "text": "Only in sleep, stops on holding",
      "keywords": ["in sleep", "while sleeping", "during sleep", "stops on holding", "stops when held", "startles", "startle"]
     },
     {
      "text": "Feeds well",
      "keywords": ["feeding well", "active", "well baby"]
     }
    ],
    "said": [
     {
      "words": ["in sleep", "while sleeping", "during sleep", "stops on holding", "stops when held", "startles", "startle"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "heart-failure",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Blue or grey",
      "keywords": ["blue", "blue lips", "grey", "cyanosis", "turns blue", "turned blue"]
     },
     {
      "text": "Tires on feeding, a murmur",
      "keywords": [
       "tires while feeding",
       "sweating while feeding",
       "murmur",
       "heart disease since birth",
       "congenital heart",
       "hole in heart",
       "hole in the heart",
       "vsd",
       "asd",
       "tof",
       "tetralogy",
       "known heart disease",
       "heart operation",
       "heart surgery"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "heart disease since birth",
       "congenital heart",
       "hole in heart",
       "hole in the heart",
       "vsd",
       "asd",
       "tof",
       "tetralogy",
       "known heart disease",
       "heart operation",
       "heart surgery"
      ],
      "add": 1.2
     }
    ]
   },
   {
    "id": "apnoea-early",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Stops breathing",
      "keywords": ["stops breathing", "stopped breathing", "apnoea", "apnea"]
     },
     {
      "text": "Born early",
      "keywords": ["preterm", "premature", "born early"]
     }
    ],
    "said": [
     {
      "words": ["stops breathing", "stopped breathing", "apnoea", "apnea"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "pertussis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Coughs, then blue",
      "keywords": ["cough", "coughing", "bouts of cough"]
     }
    ],
    "said": [
     {
      "words": ["cough", "coughing", "bouts of cough"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "infant-reflux",
    "tag": "Common",
    "clues": [
     {
      "text": "Milk in the mouth, after a feed",
      "keywords": [
       "after feed",
       "after feeding",
       "after feeds",
       "vomits milk",
       "spits milk",
       "milk from nose",
       "choking on feeds"
      ]
     }
    ],
    "said": [
     {
      "words": ["after feed", "after feeding", "after feeds"],
      "add": 1
     }
    ]
   },
   {
    "id": "fast-heartbeat",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Racing heart, pale",
      "keywords": [
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast",
       "pale"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "tetanus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cannot open the mouth, spasms on touch",
      "keywords": ["cannot open mouth", "lockjaw", "spasm", "spasms", "stiff on touch"]
     },
     {
      "text": "Home birth, cord treated with something",
      "keywords": ["home delivery", "home birth", "cord", "umbilical"]
     }
    ],
    "fromM": 0.1,
    "toM": 1.2,
    "said": [
     {
      "words": ["cannot open mouth", "lockjaw", "spasm", "spasms"],
      "add": 3
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall, a bruise, shaken, or no story",
      "keywords": ["fall", "fell", "dropped", "bruise", "bruises", "shaken"]
     }
    ],
    "said": [
     {
      "words": ["shaken", "dropped"],
      "add": 1.5
     }
    ]
   }
  ],
  "danger": [
   {"id": "fits", "ddx": "newborn-fits", "text": "Fits: jerks that go on when you hold the limb; sugar first"},
   {"id": "sepsis", "ddx": "newborn-sepsis", "text": "Serious infection: feeds less, hot or cold, floppy"},
   {"id": "harm", "ddx": "injury-abuse", "text": "Harm: bruise, tense soft spot, no story"}
  ],
  "course": [
   {
    "from": 0,
    "text": "days 1 to 3: hard birth, low sugar, bleeding; after day 3: infection, low calcium, tetanus, disorders of birth"
   }
  ],
  "do": [
   {"text": "RBS now", "lead": true},
   {"text": "Hold the limb: a jitter stops, a fit goes on; watch the eyes", "lead": true},
   {"text": "Temperature, soft spot, breaths, SpO₂ of hand and foot, femoral pulses", "lead": true},
   {"text": "Ask for a video; watch a feed"}
  ],
  "avoid": "Diazepam in the first 4 weeks; sending home the same hour after a blue spell",
  "approach": [
   {
    "title": "At this age",
    "points": [
     "Any fit, a blue or a floppy spell means admission today.",
     "Sugar, then the fit, then infection: treat for meningitis until it is excluded."
    ],
    "sources": ["imnci2025", "guide"]
   }
  ],
  "alsoConsider": "Also consider: bleeding in the head (no vitamin K), low calcium or sodium, a mother on opioids or sedatives, disorders of body chemistry, and spinal muscular atrophy (floppy, bright eyes).",
  "moreWords": [
   "blue spell",
   "blue spells",
   "floppy",
   "limp",
   "went limp",
   "jittery",
   "jerking",
   "stiffening",
   "twitching",
   "jerks in sleep",
   "turned blue"
  ],
  "extraExam": ["general", "fontanelle", "motor", "hydration", "heart", "chest", "cns", "skin"],
  "siteDdx": {
   "turning": [
    {"id": "newborn-fits", "weight": 1.4},
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "low-sugar", "weight": 1.2},
    {"id": "meningitis-encephalitis", "weight": 1.0},
    {"id": "brief-spell", "weight": 0.9},
    {"id": "normal-startle", "weight": 0.9},
    {"id": "heart-failure", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "infant-reflux", "weight": 0.6},
    {"id": "pertussis", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "tetanus", "weight": 0.3}
   ],
   "spinning": [
    {"id": "newborn-fits", "weight": 1.4},
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "low-sugar", "weight": 1.2},
    {"id": "meningitis-encephalitis", "weight": 1.0},
    {"id": "brief-spell", "weight": 0.9},
    {"id": "normal-startle", "weight": 0.9},
    {"id": "heart-failure", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "infant-reflux", "weight": 0.6},
    {"id": "pertussis", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "tetanus", "weight": 0.3}
   ],
   "standing": [
    {"id": "newborn-fits", "weight": 1.4},
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "low-sugar", "weight": 1.2},
    {"id": "meningitis-encephalitis", "weight": 1.0},
    {"id": "brief-spell", "weight": 0.9},
    {"id": "normal-startle", "weight": 0.9},
    {"id": "heart-failure", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "infant-reflux", "weight": 0.6},
    {"id": "pertussis", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "tetanus", "weight": 0.3}
   ],
   "faint": [
    {"id": "newborn-fits", "weight": 1.4},
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "low-sugar", "weight": 1.2},
    {"id": "meningitis-encephalitis", "weight": 1.0},
    {"id": "brief-spell", "weight": 0.9},
    {"id": "normal-startle", "weight": 0.9},
    {"id": "heart-failure", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "infant-reflux", "weight": 0.6},
    {"id": "pertussis", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "tetanus", "weight": 0.3}
   ],
   "unsteady": [
    {"id": "newborn-fits", "weight": 1.4},
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "low-sugar", "weight": 1.2},
    {"id": "meningitis-encephalitis", "weight": 1.0},
    {"id": "brief-spell", "weight": 0.9},
    {"id": "normal-startle", "weight": 0.9},
    {"id": "heart-failure", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "infant-reflux", "weight": 0.6},
    {"id": "pertussis", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "tetanus", "weight": 0.3}
   ],
   "injury": [
    {"id": "newborn-fits", "weight": 1.4},
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "low-sugar", "weight": 1.2},
    {"id": "meningitis-encephalitis", "weight": 1.0},
    {"id": "brief-spell", "weight": 0.9},
    {"id": "normal-startle", "weight": 0.9},
    {"id": "heart-failure", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "infant-reflux", "weight": 0.6},
    {"id": "pertussis", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "tetanus", "weight": 0.3}
   ],
   "stroke": [
    {"id": "newborn-fits", "weight": 1.4},
    {"id": "newborn-sepsis", "weight": 1.6},
    {"id": "low-sugar", "weight": 1.2},
    {"id": "meningitis-encephalitis", "weight": 1.0},
    {"id": "brief-spell", "weight": 0.9},
    {"id": "normal-startle", "weight": 0.9},
    {"id": "heart-failure", "weight": 0.7},
    {"id": "apnoea-early", "weight": 0.7},
    {"id": "infant-reflux", "weight": 0.6},
    {"id": "pertussis", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.4},
    {"id": "tetanus", "weight": 0.3}
   ]
  }
 },
 "rash-itch": {
  "title": "Rash or skin mark",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "newborn-rash",
    "tag": "Common",
    "clues": [
     {
      "text": "Blotches that move about, first days",
      "keywords": ["red blotches", "blotches", "moving about", "comes and goes", "come and go", "yellow dots", "white dots"]
     },
     {
      "text": "White dots or pimples on the face",
      "keywords": ["on face", "on the face", "nose", "cheeks", "pimples"]
     },
     {
      "text": "Feeds well",
      "keywords": ["feeding well", "active", "playful", "well baby"]
     }
    ],
    "said": [
     {
      "words": ["blotches", "white dots", "pimples", "comes and goes"],
      "add": 0.8
     },
     {
      "words": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck",
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "peeling",
       "peels",
       "skin peeling",
       "peeling skin",
       "skin coming off",
       "like a burn",
       "like burn",
       "scalded",
       "raw skin"
      ],
      "add": -1.5
     }
    ]
   },
   {
    "id": "nappy-rash",
    "tag": "Common",
    "clues": [
     {
      "text": "Under the nappy",
      "keywords": ["nappy", "diaper", "napkin", "nappy area", "diaper area", "nappy rash", "diaper rash", "buttocks"]
     },
     {
      "text": "Loose stools, white mouth",
      "keywords": ["loose stools", "white patches in mouth", "white tongue", "thrush"]
     }
    ],
    "said": [
     {
      "words": ["nappy", "diaper", "napkin", "nappy area", "diaper area", "nappy rash", "diaper rash"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "prickly-heat",
    "tag": "Common",
    "clues": [
     {
      "text": "Wrapped warm, heater, summer",
      "keywords": ["wrapped", "many clothes", "heater", "bukhari", "hot weather", "sweating"]
     },
     {
      "text": "Tiny bumps on neck and back",
      "keywords": ["tiny bumps", "tiny", "neck", "back", "forehead"]
     }
    ],
    "said": [
     {
      "words": ["wrapped", "hot weather", "sweating", "tiny bumps", "prickly heat"],
      "add": 1
     }
    ]
   },
   {
    "id": "seborrhoeic-dermatitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Greasy scale: scalp, brows, folds",
      "keywords": ["greasy", "yellow scale", "yellow scales", "cradle cap", "scalp", "eyebrows", "folds"]
     }
    ],
    "said": [
     {
      "words": ["cradle cap", "greasy", "yellow scale", "yellow scales"],
      "add": 2
     }
    ]
   },
   {
    "id": "birthmark",
    "tag": "Common",
    "clues": [
     {
      "text": "Since birth, or growing",
      "keywords": [
       "since birth",
       "from birth",
       "after birth",
       "not moving arm since birth",
       "not moving arm from birth",
       "not moving hand since birth",
       "not moving hand from birth",
       "not moving leg since birth",
       "not moving leg from birth",
       "not moving limb since birth",
       "not moving limb from birth",
       "not moving right arm since birth",
       "not moving right arm from birth",
       "not moving left arm since birth",
       "not moving left arm from birth",
       "not moving right leg since birth",
       "not moving right leg from birth",
       "not moving left leg since birth",
       "not moving left leg from birth",
       "not moving one arm since birth",
       "not moving one arm from birth",
       "not using arm since birth",
       "not using arm from birth",
       "not using hand since birth",
       "not using hand from birth",
       "not using leg since birth",
       "not using leg from birth",
       "not using limb since birth",
       "not using limb from birth",
       "not using right arm since birth",
       "not using right arm from birth",
       "not using left arm since birth",
       "not using left arm from birth",
       "not using right leg since birth",
       "not using right leg from birth",
       "not using left leg since birth",
       "not using left leg from birth",
       "not using one arm since birth",
       "not using one arm from birth",
       "birthmark",
       "birth mark",
       "growing"
      ]
     },
     {
      "text": "Blue-grey, back or buttocks",
      "keywords": ["blue patch", "blue patches", "bluish patch", "bluish", "grey patch", "blue marks", "blue mark"]
     },
     {
      "text": "Red, soft",
      "keywords": ["strawberry", "red lump", "soft red", "red mark"]
     }
    ],
    "said": [
     {
      "words": [
       "birthmark",
       "birth mark",
       "blue patch",
       "blue patches",
       "bluish patch",
       "blue marks",
       "blue mark",
       "strawberry",
       "since birth",
       "from birth",
       "after birth",
       "not moving arm since birth",
       "not moving arm from birth",
       "not moving hand since birth",
       "not moving hand from birth",
       "not moving leg since birth",
       "not moving leg from birth",
       "not moving limb since birth",
       "not moving limb from birth",
       "not moving right arm since birth",
       "not moving right arm from birth",
       "not moving left arm since birth",
       "not moving left arm from birth",
       "not moving right leg since birth",
       "not moving right leg from birth",
       "not moving left leg since birth",
       "not moving left leg from birth",
       "not moving one arm since birth",
       "not moving one arm from birth",
       "not using arm since birth",
       "not using arm from birth",
       "not using hand since birth",
       "not using hand from birth",
       "not using leg since birth",
       "not using leg from birth",
       "not using limb since birth",
       "not using limb from birth",
       "not using right arm since birth",
       "not using right arm from birth",
       "not using left arm since birth",
       "not using left arm from birth",
       "not using right leg since birth",
       "not using right leg from birth",
       "not using left leg since birth",
       "not using left leg from birth",
       "not using one arm since birth",
       "not using one arm from birth"
      ],
      "add": 2.4
     }
    ]
   },
   {
    "id": "newborn-local-infection",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pus spots",
      "keywords": ["pus", "pus filled", "pustules", "pus spots", "boils", "yellow crusts"]
     },
     {
      "text": "Red or smelly navel, sticky eyes",
      "keywords": ["red navel", "navel", "umbilicus", "sticky eyes", "cord"]
     }
    ],
    "said": [
     {
      "words": ["pus", "pus filled", "pustules", "pus spots", "boils", "yellow crusts"],
      "add": 2.2
     }
    ]
   },
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, or stopped",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck"
      ]
     },
     {
      "text": "Hot, or cold to touch",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch"
      ]
     },
     {
      "text": "Mottled, sleepy",
      "keywords": ["mottled", "sleepy", "lethargic", "less active"]
     }
    ],
    "said": [
     {
      "words": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck",
       "mottled",
       "cold to touch",
       "lethargic"
      ],
      "add": 1.6
     },
     {
      "words": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia"
      ],
      "add": 1
     }
    ]
   },
   {
    "id": "newborn-herpes",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Small blisters in a group, or raw spots",
      "keywords": ["blisters", "blister", "vesicles", "fluid filled", "water filled", "grouped"]
     },
     {
      "text": "Mother or a visitor with sores",
      "keywords": ["cold sore", "mother has sores", "genital sores", "herpes"]
     },
     {
      "text": "Sleepy, fits",
      "keywords": ["sleepy", "fits", "jerking", "lethargic"]
     }
    ],
    "said": [
     {
      "words": ["blisters", "blister", "vesicles", "fluid filled", "water filled", "cold sore", "herpes"],
      "add": 2.8
     }
    ]
   },
   {
    "id": "scalded-skin",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Red and peels in sheets",
      "keywords": [
       "peeling",
       "peels",
       "skin peeling",
       "peeling skin",
       "skin coming off",
       "like a burn",
       "like burn",
       "scalded",
       "raw skin",
       "large blisters"
      ]
     },
     {
      "text": "Cries when touched",
      "keywords": ["cries on touch", "cries when touched", "painful"]
     }
    ],
    "said": [
     {
      "words": ["like a burn", "like burn", "scalded", "raw skin", "skin coming off", "large blisters"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "newborn-bleeding",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Spots that do not fade, bruises",
      "keywords": [
       "purple spots",
       "purple rash",
       "purpura",
       "bruises",
       "bruise",
       "bruising",
       "petechiae",
       "do not fade",
       "does not fade",
       "not fading",
       "non blanching",
       "do not blanch",
       "does not blanch"
      ]
     },
     {
      "text": "Bleeds elsewhere, or no vitamin K",
      "keywords": [
       "nose bleed",
       "nosebleed",
       "bleeding gums",
       "gum bleeding",
       "epistaxis",
       "blood in mouth",
       "black stool",
       "blood in stool",
       "blood in urine",
       "cord bleeding",
       "bleeding from cord",
       "no vitamin k",
       "vitamin k not given",
       "home delivery"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "purple spots",
       "purple rash",
       "purpura",
       "bruises",
       "bruise",
       "bruising",
       "petechiae",
       "do not fade",
       "does not fade",
       "not fading",
       "non blanching",
       "do not blanch",
       "does not blanch",
       "cord bleeding",
       "bleeding from cord"
      ],
      "add": 2.8
     }
    ]
   },
   {
    "id": "scabies",
    "tag": "Common",
    "clues": [
     {
      "text": "Others at home itch",
      "keywords": [
       "family itching",
       "others itching",
       "others at home itching",
       "mother itching",
       "sister itching",
       "brother itching",
       "whole family itching",
       "hostel",
       "boarding school"
      ]
     },
     {
      "text": "Palms and soles",
      "keywords": ["palms", "soles", "palms and soles"]
     }
    ],
    "said": [
     {
      "words": [
       "family itching",
       "others itching",
       "others at home itching",
       "mother itching",
       "sister itching",
       "brother itching",
       "whole family itching",
       "hostel",
       "boarding school"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "eczema",
    "tag": "Common",
    "clues": [
     {
      "text": "Dry, red cheeks",
      "keywords": ["dry", "dry skin", "cheeks", "rough"]
     },
     {
      "text": "Eczema or asthma in the family",
      "keywords": ["family eczema", "asthma in family", "eczema in family", "mother has eczema", "father has asthma"]
     }
    ]
   },
   {
    "id": "congenital-syphilis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Palms and soles peel or blister, snuffles",
      "keywords": ["palms and soles", "palms", "soles", "blocked nose", "snuffles", "blood stained nose"]
     },
     {
      "text": "Mother's test positive, or not done",
      "keywords": ["mother syphilis", "vdrl positive", "rpr positive", "no antenatal care", "unbooked"]
     }
    ],
    "said": [
     {
      "words": ["mother syphilis", "vdrl positive", "rpr positive", "syphilis"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "chickenpox",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Mother or home with chickenpox",
      "keywords": ["mother chickenpox", "mother has chickenpox", "mother had chickenpox", "chickenpox", "chickenpox contact"]
     },
     {
      "text": "Blisters",
      "keywords": ["blisters", "vesicles", "fluid filled"]
     }
    ],
    "said": [
     {
      "words": ["mother chickenpox", "mother has chickenpox", "mother had chickenpox", "chickenpox"],
      "add": 3.6
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A bruise or a burn at this age",
      "keywords": ["bruise", "bruises", "burn", "burns", "fall", "fell"]
     },
     {
      "text": "No story, or it changes",
      "keywords": ["story changes", "does not know how"]
     }
    ],
    "said": [
     {
      "words": ["bruise", "bruises", "burn", "burns"],
      "add": 1.4
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "blister",
    "ddx": "newborn-herpes",
    "text": "Herpes: small blisters in a group, or any blister with a sick baby"
   },
   {
    "id": "sepsis",
    "ddx": "newborn-sepsis",
    "text": "Serious infection: feeds less, hot or cold, mottled, moves less"
   },
   {
    "id": "pus",
    "ddx": "newborn-local-infection",
    "text": "Pus spots: more than 10, or a red navel, is a serious infection"
   },
   {
    "id": "bleed",
    "ddx": "newborn-bleeding",
    "text": "Bleeding: spots that do not fade, bruises, a bleeding cord"
   },
   {"id": "peel", "ddx": "scalded-skin", "text": "Scalded skin: sore, red, comes off in sheets"}
  ],
  "course": [
   {"from": 0, "text": "half of all newborns get red blotches in the first days: normal if the baby feeds well"}
  ],
  "do": [
   {"text": "Undress the baby in a warm room; press the spots with a glass", "lead": true},
   {"text": "Does it feed as before? Temperature, breaths for a full minute", "lead": true},
   {"text": "Blisters, pus, purple, or peeling? If none and well: a normal rash", "lead": true},
   {"text": "Yellow skin too? In the first day, or palms and soles yellow: bilirubin now"},
   {"text": "Write birthmarks and blue-grey marks in the MCH book"}
  ],
  "avoid": "Oils, powders, herbal pastes, and steroid creams",
  "approach": [
   {
    "title": "Peeling at this age",
    "points": ["Dry peeling of hands and feet in a baby born late is normal", "Red, sore skin that slips off is not"],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: yellow skin (jaundice), milia, sucking blisters, subcutaneous fat necrosis, epidermolysis bullosa (blisters at each touch since birth), lupus of the newborn (ring rash, slow heart), zinc deficiency, and infection in the womb (rubella, CMV).",
  "moreWords": [
   "nappy rash",
   "diaper rash",
   "birthmark",
   "birth mark",
   "blue patches",
   "blue marks",
   "blisters on skin",
   "blisters on body",
   "purple spots",
   "bruises",
   "white dots on face",
   "pimples on face",
   "cradle cap",
   "pus spots",
   "skin peeling"
  ],
  "extraExam": ["general", "rash", "mouth-genitals", "scabies-places", "eyes", "abdomen"],
  "dropExam": ["skin"],
  "siteDdx": {
   "bumps": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "scaly": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "wheals": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "blisters": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "pus": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "spots": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "limb": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "purple": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "pale": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "dark": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "itch-only": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "face": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "bite": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "scalp": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "groin": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "anus": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "sun": [
    {"id": "newborn-rash", "weight": 2.6},
    {"id": "nappy-rash", "weight": 1.9},
    {"id": "prickly-heat", "weight": 1.5},
    {"id": "seborrhoeic-dermatitis", "weight": 1.4},
    {"id": "birthmark", "weight": 1.3},
    {"id": "newborn-local-infection", "weight": 1.5},
    {"id": "newborn-herpes", "weight": 0.6},
    {"id": "scalded-skin", "weight": 0.5},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "scabies", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.9},
    {"id": "eczema", "weight": 0.5},
    {"id": "congenital-syphilis", "weight": 0.4},
    {"id": "chickenpox", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ]
  }
 },
 "vaginal-discharge": {
  "title": "Vaginal discharge or bleeding in a baby girl",
  "ages": ["infant"],
  "ddx": [
   {
    "id": "normal-discharge",
    "tag": "Common",
    "clues": [
     {
      "text": "White mucus, or a few drops of blood",
      "keywords": ["white", "mucus", "few drops", "drops of blood", "spotting", "pink", "small amount"]
     },
     {
      "text": "Feeds well",
      "keywords": ["feeding well", "active", "well baby"]
     }
    ],
    "said": [
     {
      "words": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck",
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "pus",
       "foul smelling",
       "heavy bleeding"
      ],
      "add": -2
     }
    ]
   },
   {
    "id": "vaginitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Red under the nappy",
      "keywords": ["nappy", "diaper", "red", "redness", "rash"]
     }
    ],
    "said": [
     {
      "words": ["nappy", "diaper", "redness", "rash"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "newborn-bleeding",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bleeds elsewhere, or much",
      "keywords": [
       "cord bleeding",
       "bleeding from cord",
       "heavy bleeding",
       "bruises",
       "nose bleed",
       "blood in stool",
       "vomiting blood"
      ]
     },
     {
      "text": "No vitamin K",
      "keywords": ["no vitamin k", "vitamin k not given", "home delivery"]
     }
    ],
    "said": [
     {
      "words": ["cord bleeding", "bleeding from cord", "heavy bleeding", "bruises", "blood in stool", "vomiting blood"],
      "add": 2.8
     }
    ]
   },
   {
    "id": "newborn-sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Feeds less, hot or cold",
      "keywords": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck",
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch"
      ]
     },
     {
      "text": "Pus, foul smell",
      "keywords": ["pus", "foul smelling", "foul"]
     }
    ],
    "said": [
     {
      "words": [
       "not feeding",
       "poor feeding",
       "feeding poorly",
       "not sucking",
       "stopped feeding",
       "stopped sucking",
       "refusing feeds",
       "refusing to feed",
       "refuses to feed",
       "refusal of feeds",
       "not feeding well",
       "feeds less",
       "reduced feeding",
       "not taking feeds",
       "not breastfeeding",
       "sucks poorly",
       "refuses to suck",
       "refusing to suck",
       "not sucking well",
       "does not suck",
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cold to touch"
      ],
      "add": 2.4
     }
    ]
   },
   {
    "id": "uti",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever, cries on passing urine",
      "keywords": [
       "fever",
       "febrile",
       "high temperature",
       "fvr",
       "temp",
       "hot to touch",
       "body hot",
       "hot body",
       "body is hot",
       "pyrexia",
       "cries while passing urine",
       "cries on passing urine",
       "foul smelling urine"
      ]
     }
    ],
    "said": [
     {
      "words": ["cries while passing urine", "cries on passing urine", "foul smelling urine"],
      "add": 1
     }
    ]
   },
   {
    "id": "blocked-vagina",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bulging membrane or lump",
      "keywords": ["bulging", "lump", "swelling", "mass", "membrane"]
     },
     {
      "text": "Little urine, swollen belly",
      "keywords": ["less urine", "not passing urine", "swollen abdomen", "abdominal distension"]
     }
    ],
    "said": [
     {
      "words": ["bulging", "lump", "mass", "membrane"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bruise or tear",
      "keywords": ["bruise", "bruises", "tear", "injury"]
     }
    ],
    "said": [
     {
      "words": ["tear", "injury", "bruise", "bruises"],
      "add": 1.8
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "bleed",
    "ddx": "newborn-bleeding",
    "text": "Bleeding: much, or elsewhere too, or no vitamin K at birth"
   },
   {"id": "sepsis", "ddx": "newborn-sepsis", "text": "Serious infection: feeds less, hot or cold, pus"},
   {"id": "harm", "ddx": "injury-abuse", "text": "Harm: a tear or a bruise"}
  ],
  "course": [
   {
    "from": 0,
    "text": "mucus or a few drops of blood in the first 2 weeks come from the mother's hormones: normal"
   }
  ],
  "do": [
   {"text": "Look at the outside only; press nothing", "lead": true},
   {"text": "Feeds, temperature, bruises, cord", "lead": true},
   {"text": "Vitamin K given? See the MCH book", "lead": true}
  ],
  "avoid": "Cleaning or looking inside",
  "approach": [
   {
    "title": "At this age",
    "points": [
     "Swollen labia, white mucus and swollen breasts go together: all normal",
     "Bleeding after 2 weeks, or pus, is not normal"
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: genitals that do not look clearly like a girl's or a boy's (salt loss can kill in week 2: refer today), an ectopic ureter, chlamydia or gonorrhoea from the birth, and a tag of the hymen (normal).",
  "moreWords": ["vaginal bleeding", "bleeding from vagina", "bleeding pv", "blood in nappy", "blood in diaper"],
  "extraExam": ["general", "vulva", "breasts", "abdomen", "skin"],
  "dropExam": ["speculum", "bimanual"],
  "siteDdx": {
   "itchy": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "smell": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "yellow": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "blood": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "watery": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "pain": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "lump": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "clear": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "sore": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "down": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "wart": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "menopause": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "birth": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "urine-leak": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "object": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "assault": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "itchy-smell": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "itchy-yellow": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ],
   "smell-yellow": [
    {"id": "normal-discharge", "weight": 2.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "newborn-bleeding", "weight": 0.6},
    {"id": "newborn-sepsis", "weight": 0.8},
    {"id": "uti", "weight": 0.6},
    {"id": "blocked-vagina", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.3}
   ]
  }
 }
});
