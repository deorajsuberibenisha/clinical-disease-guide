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
 }
});
