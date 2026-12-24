OPD_DATA.add("childPresentations", {
 "abdominal-pain": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "gastroenteritis",
    "tag": "Common",
    "clues": [
     {
      "text": "Loose stools",
      "keywords": [
       "loose stool",
       "loose stools",
       "loose motion",
       "loose motions",
       "diarrhoea",
       "diarrhea",
       "watery stool",
       "watery stools"
      ]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited", "vomits", "vomit"]
     },
     {
      "text": "Others ill, or outside food",
      "keywords": ["outside food", "food poisoning", "others ill", "party", "restaurant", "leftover", "stale food"]
     }
    ],
    "days": [
     {"to": 3, "add": 0.5},
     {"from": 28, "add": -1.5}
    ]
   },
   {
    "id": "constipation",
    "tag": "Common",
    "clues": [
     {
      "text": "Hard or rare stools",
      "keywords": ["constipation", "constipated", "hard stool", "hard stools", "straining", "not opened bowels", "no stool for"]
     },
     {
      "text": "Holds it in, soiling, or blood on the paper",
      "keywords": [
       "holding stool",
       "holds stool",
       "withholding",
       "soiling",
       "soiled pants",
       "painful stool",
       "painful stools",
       "large stool",
       "large stools",
       "fear of toilet"
      ]
     }
    ],
    "said": [
     {
      "words": ["hard stool", "hard stools", "constipated", "constipation", "holds stool", "holding stool"],
      "add": 1
     }
    ]
   },
   {
    "id": "appendicitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Began at the navel, then moved to the right lower side",
      "keywords": [
       "moved to the right",
       "moved to right",
       "shifted to the right",
       "shifted to right",
       "migrated",
       "migrating",
       "migratory",
       "moved to the rif",
       "shifted to rif",
       "moved to rif",
       "then moved"
      ]
     },
     {
      "text": "No appetite",
      "keywords": ["no appetite", "loss of appetite", "poor appetite", "anorexia", "lost appetite", "not eating"]
     },
     {
      "text": "Worse on coughing or walking",
      "keywords": [
       "worse on coughing",
       "worse on walking",
       "worse on movement",
       "worse with movement",
       "hurts to walk",
       "rovsing",
       "mcburney"
      ]
     },
     {
      "text": "Vomiting after the pain began",
      "keywords": ["vomiting", "vomited", "vomits", "vomit"]
     },
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "high temperature", "hot to touch", "rigors", "chills"]
     }
    ],
    "days": [
     {"to": 3, "add": 0.5},
     {"from": 28, "add": -2}
    ],
    "people": [
     {"toM": 23, "add": -1},
     {"fromM": 60, "add": 0.4}
    ]
   },
   {
    "id": "functional-pain",
    "tag": "Common",
    "clues": [
     {
      "text": "On and off for months",
      "keywords": ["on and off", "off and on", "comes and goes", "intermittent", "recurrent", "for years", "for months"]
     },
     {
      "text": "Around school or worry",
      "keywords": ["school", "exam", "exams", "boarding", "bullying", "bullied", "stress", "anxious", "worry"]
     },
     {
      "text": "Well between, growing well",
      "keywords": ["well between", "plays normally", "playing normally", "active between", "growing well"]
     }
    ],
    "fromM": 36,
    "days": [
     {"from": 28, "add": 1.2},
     {"to": 13, "add": -1.2}
    ]
   },
   {
    "id": "mesenteric-adenitis",
    "tag": "Common",
    "clues": [
     {
      "text": "A cold or sore throat before",
      "keywords": ["cold", "sore throat", "runny nose", "cough", "recent urti", "urti", "tonsillitis"]
     },
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "high temperature", "hot to touch", "rigors", "chills"]
     }
    ],
    "fromM": 24,
    "days": [
     {"from": 14, "add": -1}
    ]
   },
   {
    "id": "worms",
    "tag": "Common",
    "clues": [
     {
      "text": "Worms seen",
      "keywords": ["worm", "worms", "passed worm", "worms in stool"]
     },
     {
      "text": "On and off, around the navel",
      "keywords": ["on and off", "off and on", "comes and goes", "intermittent", "recurrent"]
     },
     {
      "text": "Barefoot, or raw vegetables, pork or beef",
      "keywords": ["barefoot", "raw vegetables", "raw meat", "undercooked", "night soil", "pork"]
     },
     {
      "text": "Itchy bottom, or no deworming",
      "keywords": ["itchy bottom", "anal itching", "itching of anus", "perianal itching", "not dewormed", "no deworming"]
     }
    ],
    "said": [
     {
      "words": [
       "worms in stool",
       "worm in stool",
       "passed worm",
       "passed worms",
       "passing worms",
       "worms in vomit",
       "vomited worm",
       "vomited worms",
       "roundworm",
       "round worm"
      ],
      "add": 1.5
     }
    ],
    "fromM": 12,
    "days": [
     {"from": 28, "add": 0.5}
    ]
   },
   {
    "id": "uti",
    "tag": "Common",
    "clues": [
     {
      "text": "Burning or frequent urine",
      "keywords": [
       "burning urine",
       "burning urination",
       "burning micturition",
       "dysuria",
       "painful urination",
       "frequency",
       "frequent urination",
       "urgency",
       "pain on passing urine",
       "burning on passing urine"
      ]
     },
     {
      "text": "Wetting again, or smelly urine",
      "keywords": [
       "bed wetting",
       "bedwetting",
       "wetting the bed",
       "wetting again",
       "smelly urine",
       "foul smelling urine",
       "cloudy urine",
       "crying on passing urine",
       "cries while passing urine",
       "cries when passing urine"
      ]
     },
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "high temperature", "hot to touch", "rigors", "chills"]
     }
    ],
    "said": [
     {
      "words": [
       "burning urine",
       "burning urination",
       "burning micturition",
       "dysuria",
       "pain on passing urine",
       "painful urination",
       "crying on passing urine",
       "cries while passing urine",
       "cries when passing urine",
       "smelly urine",
       "foul smelling urine"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "strep-pharyngitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Sore throat",
      "keywords": [
       "sore throat",
       "throat pain",
       "pain on swallowing",
       "painful swallowing",
       "tonsillitis",
       "refuses to swallow"
      ]
     },
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "high temperature", "hot to touch", "rigors", "chills"]
     }
    ],
    "said": [
     {
      "words": ["sore throat", "throat pain", "tonsillitis", "pain on swallowing", "painful swallowing"],
      "add": 1.5
     }
    ],
    "fromM": 24,
    "days": [
     {"from": 14, "add": -1}
    ]
   },
   {
    "id": "pneumonia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cough or breathlessness",
      "keywords": ["cough", "breathless", "breathlessness", "shortness of breath", "sputum"]
     },
     {
      "text": "Worse on breathing in",
      "keywords": ["pleuritic", "worse on breathing", "worse on deep breath", "worse with breathing"]
     },
     {
      "text": "Fast or hard breathing",
      "keywords": [
       "fast breathing",
       "rapid breathing",
       "difficulty breathing",
       "difficulty in breathing",
       "grunting",
       "indrawing",
       "chest indrawing"
      ]
     },
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "high temperature", "hot to touch", "rigors", "chills"]
     }
    ],
    "days": [
     {"from": 21, "add": -1}
    ]
   },
   {
    "id": "intussusception",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bouts of screaming, knees drawn up",
      "keywords": [
       "screaming",
       "screams",
       "bouts of crying",
       "crying in bouts",
       "crying on and off",
       "cries on and off",
       "drawing up legs",
       "draws up legs",
       "drawing up the legs",
       "draws up the legs",
       "pulls up legs",
       "pulling up legs",
       "knees drawn up",
       "legs drawn up"
      ]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited", "vomits", "vomit"]
     },
     {
      "text": "Blood or red jelly in the stool",
      "keywords": [
       "blood in stool",
       "blood in stools",
       "blood in the stool",
       "bloody stool",
       "bloody stools",
       "blood and mucus",
       "mucus in stool",
       "red currant",
       "redcurrant",
       "currant jelly",
       "red jelly",
       "jelly stool"
      ]
     },
     {
      "text": "Pale or floppy in the bouts",
      "keywords": ["pale", "pallor", "floppy", "limp", "lethargic", "listless"]
     }
    ],
    "said": [
     {
      "words": [
       "screaming",
       "screams",
       "bouts of crying",
       "crying in bouts",
       "crying on and off",
       "cries on and off",
       "drawing up legs",
       "draws up legs",
       "drawing up the legs",
       "draws up the legs",
       "pulls up legs",
       "pulling up legs",
       "knees drawn up",
       "legs drawn up"
      ],
      "add": 1
     }
    ],
    "people": [
     {"fromM": 2, "toM": 36, "add": 1.3},
     {"fromM": 60, "add": -0.8}
    ],
    "days": [
     {"to": 3, "add": 0.4},
     {"from": 14, "add": -1}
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
      "keywords": ["sudden", "suddenly", "sudden onset"]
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
     {"toM": 12, "add": 0.8}
    ],
    "days": [
     {"from": 14, "add": -0.5}
    ]
   },
   {
    "id": "bowel-obstruction",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited", "vomits", "vomit"]
     },
     {
      "text": "Swollen belly",
      "keywords": ["distension", "distention", "distended", "bloated abdomen", "swollen belly", "swollen abdomen"]
     },
     {
      "text": "No stool or flatus",
      "keywords": [
       "no stool or flatus",
       "no flatus",
       "not passing flatus",
       "not passing gas",
       "obstipation",
       "absolute constipation"
      ]
     },
     {
      "text": "Hernia, or an operation before",
      "keywords": [
       "hernia",
       "previous surgery",
       "past surgery",
       "laparotomy",
       "abdominal surgery",
       "scar",
       "groin lump",
       "previous operation"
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
    "days": [
     {"to": 3, "add": 0.4}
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
    ],
    "people": [
     {"toM": 24, "add": 0.7}
    ],
    "days": [
     {"from": 7, "add": -0.5}
    ]
   },
   {
    "id": "hsp",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Purple spots on the legs",
      "keywords": [
       "purple spots",
       "purpura",
       "purpuric",
       "rash on legs",
       "rash on the legs",
       "rash over legs",
       "rash over buttocks",
       "rash on buttocks",
       "spots on legs",
       "petechiae"
      ]
     },
     {
      "text": "Sore joints",
      "keywords": [
       "joint pain",
       "joint pains",
       "ankle pain",
       "knee pain",
       "swollen ankle",
       "swollen ankles",
       "swollen knee",
       "swollen joints",
       "limping"
      ]
     },
     {
      "text": "Red urine",
      "keywords": ["red urine", "dark urine", "blood in urine", "haematuria", "hematuria"]
     }
    ],
    "fromM": 24
   },
   {
    "id": "testicular-torsion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pain or swelling of the testis",
      "keywords": ["testicular pain", "testis pain", "testicular", "testis", "testicle", "scrotal", "scrotum"]
     },
     {
      "text": "Sudden, with vomiting",
      "keywords": ["sudden", "suddenly", "vomiting", "vomited", "vomits", "vomit"]
     }
    ],
    "who": "m",
    "days": [
     {"from": 4, "add": -0.6}
    ]
   },
   {
    "id": "dka",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Diabetes, or thirst with much urine",
      "keywords": ["diabetes", "diabetic", "dm", "t1dm", "t2dm", "polyuria", "polydipsia", "very thirsty", "thirsty"]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited", "vomits", "vomit"]
     },
     {
      "text": "Deep, fast breathing",
      "keywords": ["deep breathing", "fast breathing", "kussmaul", "acidotic breathing", "fruity breath"]
     },
     {
      "text": "Bed-wetting again, or weight loss",
      "keywords": [
       "bed wetting",
       "bedwetting",
       "wetting the bed",
       "weight loss",
       "lost weight",
       "passing much urine",
       "passing a lot of urine",
       "drinking a lot"
      ]
     }
    ],
    "fromM": 9
   },
   {
    "id": "enteric-fever",
    "tag": "Common",
    "clues": [
     {
      "text": "Fever for days, climbing",
      "keywords": ["step ladder", "stepladder", "fever for", "prolonged fever", "fever"]
     },
     {
      "text": "Constipation or loose stools",
      "keywords": ["constipation", "diarrhoea", "loose stools"]
     },
     {
      "text": "Unsafe water or outside food",
      "keywords": ["outside food", "unsafe water", "stream water", "untreated water", "typhoid contact"]
     }
    ],
    "days": [
     {"from": 4, "add": 0.6},
     {"to": 2, "add": -0.5}
    ]
   },
   {
    "id": "acute-hepatitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Yellow eyes or dark urine",
      "keywords": [
       "jaundice",
       "jaundiced",
       "icterus",
       "icteric",
       "yellow eyes",
       "yellowish eyes",
       "dark urine",
       "tea coloured urine"
      ]
     },
     {
      "text": "Nausea, tiredness, no appetite",
      "keywords": ["nausea", "tired", "tiredness", "fatigue", "no appetite", "loss of appetite", "poor appetite"]
     },
     {
      "text": "Others with yellow eyes",
      "keywords": ["jaundice at school", "contact with jaundice", "others with jaundice", "hepatitis"]
     }
    ]
   },
   {
    "id": "dysentery",
    "tag": "Common",
    "clues": [
     {
      "text": "Blood or mucus in the stool",
      "keywords": [
       "blood in stool",
       "blood in stools",
       "blood in the stool",
       "bloody stool",
       "bloody stools",
       "bloody diarrhoea",
       "blood and mucus",
       "mucus in stool",
       "dysentery"
      ]
     },
     {
      "text": "Loose stools",
      "keywords": [
       "loose stool",
       "loose stools",
       "loose motion",
       "loose motions",
       "diarrhoea",
       "diarrhea",
       "watery stool",
       "watery stools"
      ]
     },
     {
      "text": "Fever or shaking chills",
      "keywords": ["fever", "febrile", "rigors", "chills", "shivering", "high temperature"]
     },
     {
      "text": "Straining, small and often",
      "keywords": ["tenesmus", "urgency"]
     }
    ]
   },
   {
    "id": "amoebic-dysentery",
    "tag": "Common",
    "clues": [
     {
      "text": "Blood or mucus in the stool",
      "keywords": [
       "blood in stool",
       "blood in stools",
       "blood in the stool",
       "bloody stool",
       "bloody stools",
       "bloody diarrhoea",
       "blood and mucus",
       "mucus in stool",
       "dysentery"
      ]
     },
     {
      "text": "Came on slowly, or no better on an antibiotic",
      "keywords": ["gradual", "gradually", "no better", "not improved", "not improving", "after ciprofloxacin"]
     }
    ]
   },
   {
    "id": "pyelonephritis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever with shaking chills",
      "keywords": ["fever", "febrile", "rigors", "chills", "shivering"]
     },
     {
      "text": "Tender loin",
      "keywords": [
       "renal angle tender",
       "renal angle tenderness",
       "tender renal angle",
       "loin tenderness",
       "tender loin",
       "flank tenderness",
       "tender flank",
       "cva tenderness"
      ]
     },
     {
      "text": "Burning or frequent urine",
      "keywords": ["burning urine", "burning micturition", "burning urination", "dysuria", "frequency", "frequent urination"]
     }
    ]
   },
   {
    "id": "gastritis-ulcer",
    "tag": "Common",
    "clues": [
     {
      "text": "Burning or hunger pain, linked to meals",
      "keywords": [
       "burning pain",
       "burning sensation in the stomach",
       "burning sensation in stomach",
       "burning sensation in epigastrium",
       "burning sensation in the epigastrium",
       "burning sensation in abdomen",
       "burning sensation in the abdomen",
       "burning sensation in chest",
       "burning in the stomach",
       "burning in stomach",
       "burning in epigastrium",
       "burning in the epigastrium",
       "burning stomach",
       "burning type",
       "burning in nature",
       "burning in character",
       "burning character",
       "burning epigastric",
       "burning epigastrium",
       "epigastric burning",
       "stomach burning",
       "burning upper abdominal",
       "retrosternal burning",
       "heartburn",
       "gnawing",
       "hunger pain",
       "empty stomach",
       "after food",
       "after meals",
       "relieved by food",
       "relieved by antacid",
       "at night"
      ]
     },
     {
      "text": "Painkillers or steroids",
      "keywords": [
       "nsaid",
       "nsaids",
       "diclofenac",
       "ibuprofen",
       "aspirin",
       "painkiller",
       "painkillers",
       "brufen",
       "steroid",
       "prednisolone"
      ]
     },
     {
      "text": "On and off",
      "keywords": ["on and off", "off and on", "comes and goes", "intermittent", "recurrent", "for years"]
     },
     {
      "text": "Black stool or vomiting blood",
      "keywords": [
       "black stool",
       "black stools",
       "melaena",
       "melena",
       "vomiting blood",
       "haematemesis",
       "hematemesis",
       "coffee ground",
       "coffee grounds"
      ]
     }
    ],
    "fromM": 48,
    "days": [
     {"from": 28, "add": 0.4}
    ]
   },
   {
    "id": "peritonitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sudden and severe, then all over",
      "keywords": ["sudden severe", "severe sudden", "sudden onset", "suddenly", "worst pain"]
     },
     {
      "text": "Lies still; every movement hurts",
      "keywords": ["lying still", "lies still", "worse on movement", "worse with movement", "worse on coughing"]
     },
     {
      "text": "Fever or shaking chills",
      "keywords": ["fever", "febrile", "rigors", "chills", "shivering", "high temperature"]
     },
     {
      "text": "Swollen belly",
      "keywords": ["distension", "distended", "swollen belly", "swollen abdomen"]
     }
    ],
    "days": [
     {"from": 28, "add": -0.8}
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall, a blow or handlebars",
      "keywords": [
       "fall",
       "fell",
       "fell down",
       "kicked",
       "hit",
       "beaten",
       "handlebar",
       "handle bar",
       "bicycle",
       "cycle",
       "accident",
       "rta",
       "injury",
       "trauma"
      ]
     },
     {
      "text": "Bruises",
      "keywords": ["bruise", "bruises", "bruising"]
     }
    ]
   },
   {
    "id": "abdominal-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Weight loss",
      "keywords": ["weight loss", "lost weight", "losing weight"]
     },
     {
      "text": "Evening fever or night sweats",
      "keywords": ["night sweat", "night sweats", "evening fever"]
     },
     {
      "text": "TB before, or a contact",
      "keywords": ["tb", "tuberculosis", "tb contact"]
     },
     {
      "text": "Swelling that comes and goes, or fluid",
      "keywords": ["ascites", "subacute obstruction", "swelling comes and goes", "doughy"]
     },
     {
      "text": "HIV",
      "keywords": ["hiv", "plhiv"]
     },
     {
      "text": "Not gaining weight",
      "keywords": ["not gaining weight", "poor weight gain", "failure to thrive"]
     }
    ],
    "days": [
     {"to": 13, "add": -0.7},
     {"from": 28, "add": 1}
    ]
   },
   {
    "id": "abdominal-tumour",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A lump felt",
      "keywords": [
       "mass",
       "abdominal mass",
       "lump",
       "lump in the abdomen",
       "lump in abdomen",
       "lump in the belly",
       "lump in stomach"
      ]
     },
     {
      "text": "Weight loss, or pale",
      "keywords": ["weight loss", "lost weight", "losing weight", "pale", "pallor", "bone pain"]
     },
     {
      "text": "Red urine",
      "keywords": ["red urine", "blood in urine", "haematuria", "hematuria"]
     }
    ],
    "people": [
     {"toM": 72, "add": 0.4}
    ],
    "days": [
     {"to": 6, "add": -0.3},
     {"from": 28, "add": 0.5}
    ]
   },
   {
    "id": "nephrotic",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Swollen face, legs or belly",
      "keywords": [
       "puffy face",
       "facial puffiness",
       "swelling of face",
       "swollen face",
       "puffy eyes",
       "swelling of legs",
       "swollen legs",
       "leg swelling",
       "nephrotic",
       "nephrotic syndrome",
       "anasarca"
      ]
     },
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "high temperature", "hot to touch", "rigors", "chills"]
     }
    ],
    "fromM": 12
   },
   {
    "id": "swallowed-object",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Something swallowed",
      "keywords": ["swallowed", "swallow a coin", "swallowed coin", "coin", "button battery", "battery", "magnet", "magnets"]
     },
     {
      "text": "Drooling",
      "keywords": ["drooling", "drools"]
     }
    ],
    "people": [
     {"toM": 72, "add": 0.3}
    ]
   },
   {
    "id": "poisoning",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Wild mushrooms",
      "keywords": ["mushroom", "mushrooms"]
     },
     {
      "text": "Pesticide",
      "keywords": ["pesticide", "insecticide", "sprayed", "spraying", "weedicide", "rat poison"]
     },
     {
      "text": "Wild plants, roots or honey; tingling mouth",
      "keywords": [
       "aconite",
       "tshendu",
       "wild honey",
       "mad honey",
       "wild root",
       "wild roots",
       "wild plant",
       "wild plants",
       "tingling mouth"
      ]
     },
     {
      "text": "Medicines or kerosene within reach",
      "keywords": ["iron tablets", "kerosene", "ate tablets", "swallowed tablets", "took tablets", "bleach"]
     }
    ]
   },
   {
    "id": "krait-bite",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Drooping eyelids, double vision, or trouble swallowing",
      "keywords": [
       "drooping eyelids",
       "drooping eyelid",
       "ptosis",
       "double vision",
       "diplopia",
       "difficulty swallowing",
       "slurred speech",
       "weak neck"
      ]
     },
     {
      "text": "Woke with the pain; slept on the floor",
      "keywords": [
       "woke up with",
       "woke with",
       "slept on the floor",
       "sleeping on the floor",
       "slept on floor",
       "sleeps on the floor"
      ]
     },
     {
      "text": "Snake seen, or a bite",
      "keywords": ["snake", "snake bite", "snakebite", "bitten", "bite mark"]
     }
    ]
   },
   {
    "id": "kidney-stone",
    "tag": "Common",
    "clues": [
     {
      "text": "Loin to groin",
      "keywords": [
       "loin to groin",
       "to the groin",
       "to groin",
       "into the groin",
       "to the testis",
       "to the testicle",
       "to the labia"
      ]
     },
     {
      "text": "Blood in the urine",
      "keywords": ["blood in urine", "blood in the urine", "haematuria", "hematuria", "red urine"]
     },
     {
      "text": "Cannot keep still",
      "keywords": ["cannot keep still", "cannot lie still", "restless with pain", "rolling", "writhing", "colicky"]
     },
     {
      "text": "Stones before",
      "keywords": [
       "previous stone",
       "kidney stone",
       "kidney stones",
       "renal stone",
       "renal stones",
       "past stone",
       "stones before"
      ]
     }
    ],
    "fromM": 24
   },
   {
    "id": "pancreatitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Goes through to the back, easier leaning forward",
      "keywords": [
       "to the back",
       "to back",
       "through to the back",
       "radiating to back",
       "radiates to back",
       "leaning forward",
       "bending forward"
      ]
     },
     {
      "text": "Repeated vomiting",
      "keywords": [
       "repeated vomiting",
       "vomiting repeatedly",
       "persistent vomiting",
       "vomiting everything",
       "vomiting again and again",
       "cannot keep anything down"
      ]
     },
     {
      "text": "A blow to the belly, or mumps",
      "keywords": ["handlebar", "handle bar", "kicked", "fell", "injury", "trauma", "mumps"]
     }
    ],
    "fromM": 24
   },
   {
    "id": "biliary",
    "tag": "Common",
    "clues": [
     {
      "text": "After fatty food",
      "keywords": ["fatty food", "fatty meal", "fatty foods", "oily food", "after fatty", "after oily", "fried food"]
     },
     {
      "text": "Goes to the right shoulder or back",
      "keywords": ["right shoulder", "rt shoulder", "right scapula", "shoulder blade", "shoulder tip"]
     },
     {
      "text": "Fever or shaking chills",
      "keywords": ["fever", "febrile", "rigors", "chills", "shivering", "high temperature"]
     },
     {
      "text": "Yellow eyes or dark urine",
      "keywords": [
       "jaundice",
       "jaundiced",
       "icterus",
       "icteric",
       "yellow eyes",
       "yellowish eyes",
       "dark urine",
       "tea coloured urine"
      ]
     }
    ],
    "fromM": 24
   },
   {
    "id": "ovarian-cyst-torsion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sudden one-sided pain with vomiting",
      "keywords": ["sudden", "suddenly", "vomiting", "vomited", "vomits", "vomit"]
     },
     {
      "text": "Known cyst or mass",
      "keywords": ["ovarian cyst", "known cyst", "adnexal mass", "pelvic mass"]
     }
    ],
    "who": "f",
    "fromM": 24
   },
   {
    "id": "period-pain",
    "tag": "Common",
    "clues": [
     {
      "text": "With the period",
      "keywords": [
       "with periods",
       "during periods",
       "during period",
       "with period",
       "with her period",
       "with menses",
       "during menses",
       "every month",
       "every cycle",
       "cyclical",
       "menstruating"
      ]
     },
     {
      "text": "Every month, no period yet",
      "keywords": ["every month", "monthly", "no menarche", "periods not started"]
     }
    ],
    "who": "f",
    "fromM": 108
   },
   {
    "id": "ectopic-pregnancy",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Late or missed period, or a positive pregnancy test",
      "keywords": [
       "missed period",
       "missed periods",
       "missed her period",
       "missed my period",
       "late period",
       "period late",
       "period is late",
       "overdue period",
       "amenorrhoea",
       "amenorrhea",
       "pregnancy test positive",
       "positive pregnancy test",
       "upt positive",
       "positive upt",
       "pregnant"
      ]
     },
     {
      "text": "Bleeding",
      "keywords": ["bleeding", "spotting", "pv bleed", "pv bleeding", "vaginal bleeding"]
     },
     {
      "text": "Fainting, or pain at the shoulder tip",
      "keywords": ["fainted", "fainting", "faint", "collapse", "collapsed", "syncope", "passed out", "shoulder tip"]
     }
    ],
    "who": "f",
    "fromM": 120
   },
   {
    "id": "infant-colic",
    "tag": "Common",
    "clues": [
     {
      "text": "Evening crying, well between",
      "keywords": ["crying", "cries", "excessive crying", "cries in the evening", "evening crying", "colic", "inconsolable"]
     }
    ],
    "people": [
     {"fromM": 2, "toM": 5, "add": 1.6}
    ],
    "toM": 5,
    "said": [
     {
      "words": [
       "colic",
       "infant colic",
       "baby colic",
       "evening colic",
       "crying in the evening",
       "cries in the evening",
       "cries every evening",
       "evening crying"
      ],
      "add": 1.2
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
    ],
    "people": [
     {"fromM": 2, "toM": 12, "add": 0.6}
    ],
    "toM": 24
   }
  ],
  "danger": [
   {"id": "volvulus", "ddx": "volvulus", "text": "Twisted bowel: green vomit, at any age"},
   {
    "id": "intussusception",
    "ddx": "intussusception",
    "text": "Intussusception: 3 months to 3 years, bouts of screaming, pale, red jelly stool"
   },
   {
    "id": "appendicitis",
    "ddx": "appendicitis",
    "text": "Appendicitis: not eating, hurts to walk; often burst under 5"
   },
   {"id": "hernia", "ddx": "stuck-hernia", "text": "Stuck hernia: a groin lump that does not go back"},
   {
    "id": "torsion",
    "ddx": "testicular-torsion",
    "who": "m",
    "text": "Testicular torsion: he may say only that the belly hurts"
   },
   {"id": "peritonitis", "ddx": "peritonitis", "text": "Peritonitis: lies still, rigid, worse on every movement"},
   {"id": "pneumonia", "ddx": "pneumonia", "text": "Pneumonia: fever, fast breathing, soft abdomen"},
   {"id": "dka", "ddx": "dka", "text": "DKA: thirst, much urine, vomiting, deep breathing"},
   {"id": "hsp", "ddx": "hsp", "text": "HSP: purple spots on the legs and buttocks, sore ankles"},
   {"id": "injury", "ddx": "injury-abuse", "text": "Injury or abuse: bruises, or a story that does not fit"},
   {
    "id": "obstruction",
    "ddx": "bowel-obstruction",
    "text": "Bowel obstruction: vomiting, swollen belly, no stool"
   },
   {"id": "battery", "ddx": "swallowed-object", "text": "Swallowed battery or magnets: X-ray at once"},
   {"id": "tumour", "ddx": "abdominal-tumour", "text": "Tumour: a mass; feel it once and refer"}
  ],
  "course": [
   {"from": 0, "to": 3, "text": "rule out a surgical cause first; if unsure, examine again in 6 to 12 hours"},
   {"from": 4, "to": 27, "text": "think of a burst appendix or abscess, enteric fever, hepatitis, UTI"},
   {
    "from": 28,
    "text": "constipation and functional pain are commonest; look for poor growth, night pain, fever and blood"
   }
  ],
  "do": [
   {"text": "Undress the child: groins, genitals, skin and the nappy", "lead": true},
   {"text": "Weigh and plot; count the breaths; look in the throat", "lead": true},
   {
    "text": "Dip the urine",
    "test": "urine-re",
    "away": "Send the urine: a child with a UTI may have only belly pain"
   },
   {"text": "RBS when vomiting, drowsy or breathing deeply"},
   {"text": "Give pain relief by weight; it does not hide surgical signs"}
  ],
  "avoid": "Laxatives, enemas, albendazole and ondansetron while a surgical cause is possible",
  "approach": [
   {
    "title": "First look",
    "points": [
     "Watch before you touch. A child who runs, jumps or climbs on the couch is unlikely to have peritonitis.",
     "Warm hands, the child on the parent's lap, the sore place last. Feel again while the child is distracted.",
     "A young child cannot say where it hurts, and may point to the navel for a sore throat, a pneumonia or a torsion."
    ],
    "sources": ["guide", "who-pocket2013"]
   },
   {
    "title": "By age",
    "points": [
     "2 months to 3 years: intussusception, stuck hernia, volvulus, UTI, gastroenteritis",
     "3 to 5 years: gastroenteritis, constipation, UTI, pneumonia, HSP, appendicitis (often late)",
     "6 to 12 years: appendicitis, constipation, functional pain, mesenteric adenitis, torsion, and in girls the ovary and periods"
    ],
    "sources": ["guide"]
   },
   {
    "title": "Signs that it is not functional",
    "points": [
     "Pain away from the navel, or that wakes the child",
     "Weight loss or falling growth, fever, blood, green or repeated vomiting",
     "Yellow eyes, a mass, joint pain, a rash, sores at the anus"
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: malaria or dengue with fever (southern districts), giardiasis with long loose stools, inflammatory bowel disease, lactose intolerance, coeliac disease, sickle cell or thalassaemia, lead, migraine of the abdomen, and an enlarged spleen.",
  "moreWords": [
   "tummy hurts",
   "stomach hurts",
   "belly hurts",
   "holding his stomach",
   "holding her stomach",
   "clutching the abdomen",
   "crying with stomach pain",
   "crying on and off",
   "crying in bouts",
   "bouts of crying",
   "crying since",
   "crying continuously",
   "continuous crying",
   "excessive crying",
   "inconsolable crying",
   "crying inconsolably",
   "crying a lot",
   "cries a lot",
   "screaming in bouts",
   "screaming on and off",
   "bouts of screaming",
   "screaming attacks",
   "colic",
   "colicky pain",
   "screaming",
   "screams",
   "bouts of crying",
   "crying in bouts",
   "crying on and off",
   "cries on and off",
   "drawing up legs",
   "draws up legs",
   "drawing up the legs",
   "draws up the legs",
   "pulls up legs",
   "pulling up legs",
   "knees drawn up",
   "legs drawn up",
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
  "extraExam": ["general", "growth", "hydration", "abdomen", "hernia-scars", "testes", "rash", "mouth-ears", "chest"],
  "siteDdx": {
   "upper": [
    {"id": "gastritis-ulcer", "weight": 3.0},
    {"id": "functional-pain", "weight": 2.6},
    {"id": "acute-hepatitis", "weight": 2.2},
    {"id": "worms", "weight": 2.0},
    {"id": "pneumonia", "weight": 1.8},
    {"id": "gastroenteritis", "weight": 1.6},
    {"id": "pancreatitis", "weight": 1.6},
    {"id": "biliary", "weight": 1.2},
    {"id": "constipation", "weight": 1.0},
    {"id": "volvulus", "weight": 0.9},
    {"id": "dka", "weight": 0.9},
    {"id": "swallowed-object", "weight": 0.8},
    {"id": "intussusception", "weight": 0.8},
    {"id": "appendicitis", "weight": 0.6},
    {"id": "enteric-fever", "weight": 0.5},
    {"id": "injury-abuse", "weight": 0.8},
    {"id": "hsp", "weight": 0.8},
    {"id": "abdominal-tumour", "weight": 0.5},
    {"id": "poisoning", "weight": 0.5},
    {"id": "krait-bite", "weight": 0.4},
    {"id": "peritonitis", "weight": 0.5},
    {"id": "bowel-obstruction", "weight": 0.4},
    {"id": "milk-allergy", "weight": 0.4},
    {"id": "infant-colic", "weight": 0.4},
    {"id": "strep-pharyngitis", "weight": 0.5}
   ],
   "ruq": [
    {"id": "acute-hepatitis", "weight": 3.0},
    {"id": "biliary", "weight": 2.0},
    {"id": "pneumonia", "weight": 2.2},
    {"id": "pyelonephritis", "weight": 1.6},
    {"id": "intussusception", "weight": 1.5},
    {"id": "gastritis-ulcer", "weight": 1.2},
    {"id": "worms", "weight": 1.0},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "abdominal-tumour", "weight": 0.9},
    {"id": "appendicitis", "weight": 0.8},
    {"id": "enteric-fever", "weight": 0.7},
    {"id": "constipation", "weight": 0.5},
    {"id": "kidney-stone", "weight": 0.5},
    {"id": "functional-pain", "weight": 0.6},
    {"id": "nephrotic", "weight": 0.4},
    {"id": "abdominal-tb", "weight": 0.4}
   ],
   "luq": [
    {"id": "constipation", "weight": 2.4},
    {"id": "gastritis-ulcer", "weight": 2.0},
    {"id": "pneumonia", "weight": 2.0},
    {"id": "injury-abuse", "weight": 1.6},
    {"id": "kidney-stone", "weight": 1.2},
    {"id": "pyelonephritis", "weight": 1.4},
    {"id": "abdominal-tumour", "weight": 1.0},
    {"id": "functional-pain", "weight": 1.0},
    {"id": "pancreatitis", "weight": 1.2},
    {"id": "enteric-fever", "weight": 0.4}
   ],
   "navel": [
    {"id": "gastroenteritis", "weight": 3.0},
    {"id": "functional-pain", "weight": 2.8},
    {"id": "constipation", "weight": 2.5},
    {"id": "worms", "weight": 2.4},
    {"id": "appendicitis", "weight": 2.3},
    {"id": "mesenteric-adenitis", "weight": 1.8},
    {"id": "intussusception", "weight": 1.6},
    {"id": "strep-pharyngitis", "weight": 1.5},
    {"id": "hsp", "weight": 1.3},
    {"id": "enteric-fever", "weight": 1.2},
    {"id": "pneumonia", "weight": 1.2},
    {"id": "dysentery", "weight": 1.0},
    {"id": "dka", "weight": 1.0},
    {"id": "volvulus", "weight": 1.1},
    {"id": "bowel-obstruction", "weight": 1.2},
    {"id": "uti", "weight": 0.9},
    {"id": "stuck-hernia", "weight": 0.8},
    {"id": "testicular-torsion", "weight": 0.7},
    {"id": "peritonitis", "weight": 0.8},
    {"id": "injury-abuse", "weight": 0.7},
    {"id": "abdominal-tb", "weight": 0.8},
    {"id": "poisoning", "weight": 0.5},
    {"id": "krait-bite", "weight": 0.5},
    {"id": "swallowed-object", "weight": 0.6},
    {"id": "nephrotic", "weight": 0.6},
    {"id": "infant-colic", "weight": 0.5},
    {"id": "milk-allergy", "weight": 0.5},
    {"id": "amoebic-dysentery", "weight": 0.4},
    {"id": "abdominal-tumour", "weight": 0.5},
    {"id": "acute-hepatitis", "weight": 0.5}
   ],
   "rlq": [
    {"id": "appendicitis", "weight": 3.2},
    {"id": "mesenteric-adenitis", "weight": 2.4},
    {"id": "constipation", "weight": 1.6},
    {"id": "testicular-torsion", "weight": 1.4},
    {"id": "ovarian-cyst-torsion", "weight": 1.6},
    {"id": "uti", "weight": 1.3},
    {"id": "gastroenteritis", "weight": 1.1},
    {"id": "kidney-stone", "weight": 0.8},
    {"id": "stuck-hernia", "weight": 1.2},
    {"id": "enteric-fever", "weight": 0.9},
    {"id": "hsp", "weight": 0.8},
    {"id": "worms", "weight": 0.7},
    {"id": "abdominal-tb", "weight": 0.8},
    {"id": "intussusception", "weight": 0.7},
    {"id": "pneumonia", "weight": 0.6},
    {"id": "ectopic-pregnancy", "weight": 0.8},
    {"id": "period-pain", "weight": 0.7},
    {"id": "functional-pain", "weight": 0.6},
    {"id": "pyelonephritis", "weight": 0.6},
    {"id": "amoebic-dysentery", "weight": 0.4},
    {"id": "peritonitis", "weight": 0.7},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "llq": [
    {"id": "constipation", "weight": 3.0},
    {"id": "dysentery", "weight": 1.6},
    {"id": "testicular-torsion", "weight": 1.4},
    {"id": "ovarian-cyst-torsion", "weight": 1.6},
    {"id": "uti", "weight": 1.2},
    {"id": "stuck-hernia", "weight": 1.2},
    {"id": "kidney-stone", "weight": 0.8},
    {"id": "functional-pain", "weight": 1.0},
    {"id": "gastroenteritis", "weight": 1.0},
    {"id": "ectopic-pregnancy", "weight": 0.8},
    {"id": "period-pain", "weight": 0.7},
    {"id": "pyelonephritis", "weight": 0.6},
    {"id": "hsp", "weight": 0.6},
    {"id": "amoebic-dysentery", "weight": 0.5},
    {"id": "appendicitis", "weight": 0.5}
   ],
   "lower": [
    {"id": "uti", "weight": 3.0},
    {"id": "constipation", "weight": 2.6},
    {"id": "appendicitis", "weight": 1.8},
    {"id": "testicular-torsion", "weight": 1.5},
    {"id": "ovarian-cyst-torsion", "weight": 1.3},
    {"id": "period-pain", "weight": 1.5},
    {"id": "stuck-hernia", "weight": 1.3},
    {"id": "dysentery", "weight": 1.0},
    {"id": "gastroenteritis", "weight": 1.0},
    {"id": "mesenteric-adenitis", "weight": 1.0},
    {"id": "ectopic-pregnancy", "weight": 0.7},
    {"id": "functional-pain", "weight": 0.9},
    {"id": "kidney-stone", "weight": 0.5},
    {"id": "peritonitis", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.5},
    {"id": "abdominal-tumour", "weight": 0.4}
   ],
   "loin": [
    {"id": "pyelonephritis", "weight": 3.0},
    {"id": "kidney-stone", "weight": 2.2},
    {"id": "uti", "weight": 1.6},
    {"id": "injury-abuse", "weight": 1.5},
    {"id": "abdominal-tumour", "weight": 1.2},
    {"id": "constipation", "weight": 0.8},
    {"id": "pneumonia", "weight": 0.9},
    {"id": "appendicitis", "weight": 0.6},
    {"id": "testicular-torsion", "weight": 0.5}
   ]
  }
 },
 "fever": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Runny nose, cough or sneezing",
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
     },
     {
      "text": "Others at home with a cold",
      "keywords": [
       "others with cold",
       "family has cold",
       "siblings with cold",
       "brother has cold",
       "sister has cold",
       "others at home"
      ]
     }
    ],
    "days": [
     {"to": 4, "add": 0.4},
     {"from": 5, "to": 7, "add": -0.6},
     {"from": 8, "add": -1.4}
    ],
    "said": [
     {
      "words": ["rash", "rashes", "spots", "red spots", "skin rash", "spots on body", "rash on body", "rash all over"],
      "add": -1
     }
    ]
   },
   {
    "id": "ear-infection",
    "tag": "Common",
    "clues": [
     {
      "text": "Ear pain, discharge, or pulls the ear",
      "keywords": [
       "ear pain",
       "earache",
       "ear ache",
       "ear discharge",
       "discharge from ear",
       "discharge from the ear",
       "pus from ear",
       "pus from the ear",
       "pulling ear",
       "pulling at ear",
       "pulls ear",
       "pulling his ear",
       "pulling her ear",
       "rubbing ear"
      ]
     },
     {
      "text": "A cold before",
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
    ],
    "said": [
     {
      "words": [
       "ear pain",
       "earache",
       "ear ache",
       "ear discharge",
       "discharge from ear",
       "discharge from the ear",
       "pus from ear",
       "pus from the ear",
       "pulling ear",
       "pulling at ear",
       "pulls ear",
       "pulling his ear",
       "pulling her ear",
       "rubbing ear"
      ],
      "add": 2
     }
    ],
    "people": [
     {"fromM": 6, "toM": 36, "add": 0.4},
     {"fromM": 96, "add": -0.4}
    ],
    "days": [
     {"from": 10, "add": -0.8}
    ]
   },
   {
    "id": "uti",
    "tag": "Common",
    "clues": [
     {
      "text": "Pain on passing urine, or wets again",
      "keywords": [
       "burning urine",
       "burning urination",
       "burning micturition",
       "dysuria",
       "pain on passing urine",
       "crying on passing urine",
       "cries while passing urine",
       "smelly urine",
       "foul smelling urine",
       "frequent urine",
       "bed wetting"
      ]
     },
     {
      "text": "No runny nose or cough",
      "keywords": ["no cough", "no cold", "no runny nose", "no focus", "without focus"]
     }
    ],
    "said": [
     {
      "words": [
       "burning urine",
       "burning urination",
       "burning micturition",
       "dysuria",
       "pain on passing urine",
       "cries while passing urine",
       "crying on passing urine",
       "smelly urine"
      ],
      "add": 2
     }
    ],
    "people": [
     {"fromM": 2, "toM": 24, "add": 0.5},
     {"who": "f", "add": 0.2}
    ]
   },
   {
    "id": "pneumonia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cough or breathlessness",
      "keywords": ["cough", "sputum", "breathless", "breathlessness", "shortness of breath"]
     },
     {
      "text": "Pain on breathing",
      "keywords": ["pleuritic", "chest pain", "pain on breathing"]
     },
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
       "noisy breathing"
      ]
     }
    ],
    "people": [
     {"fromM": 2, "toM": 60, "add": 0.3}
    ],
    "days": [
     {"from": 21, "add": -0.7}
    ],
    "said": [
     {
      "words": [
       "fast breathing",
       "rapid breathing",
       "indrawing",
       "chest indrawing",
       "grunting",
       "difficulty breathing",
       "difficulty in breathing"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "gastroenteritis",
    "tag": "Common",
    "clues": [
     {
      "text": "Loose stools",
      "keywords": [
       "loose stool",
       "loose stools",
       "loose motion",
       "loose motions",
       "diarrhoea",
       "diarrhea",
       "watery stool",
       "watery stools"
      ]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited", "vomits", "vomit"]
     }
    ],
    "days": [
     {"to": 4, "add": 0.2},
     {"from": 10, "add": -1}
    ]
   },
   {
    "id": "strep-pharyngitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Sore throat",
      "keywords": ["sore throat", "throat pain", "pain on swallowing", "painful swallowing", "difficulty swallowing"]
     },
     {
      "text": "Swollen neck glands",
      "keywords": ["neck swelling", "swollen glands", "neck glands", "neck nodes"]
     }
    ],
    "said": [
     {
      "words": ["sore throat", "throat pain", "pain on swallowing", "painful swallowing", "tonsillitis"],
      "add": 1.5
     },
     {
      "words": ["sore throat 2 weeks", "sore throat 3 weeks", "sore throat last month", "past sore throat"],
      "add": -2.5
     }
    ],
    "fromM": 24,
    "people": [
     {"fromM": 60, "add": 0.3}
    ],
    "days": [
     {"from": 10, "add": -1}
    ]
   },
   {
    "id": "scrub-typhus",
    "tag": "Common",
    "clues": [
     {
      "text": "Field, forest or grass exposure",
      "keywords": ["field", "forest", "grass", "farm", "farming", "farmer", "firewood", "jungle", "trek", "trekking", "picnic"]
     },
     {
      "text": "Eschar (painless black scab)",
      "keywords": ["eschar", "black scab", "scab"]
     },
     {
      "text": "Swollen lymph nodes",
      "keywords": ["lymph node", "lymphadenopathy", "swollen gland"]
     },
     {
      "text": "No better on an antibiotic",
      "keywords": [
       "not better on antibiotic",
       "no response to antibiotic",
       "no improvement with antibiotics",
       "despite antibiotics",
       "given amoxicillin"
      ]
     }
    ],
    "days": [
     {"from": 5, "to": 20, "add": 0.9},
     {"to": 2, "add": -0.6}
    ]
   },
   {
    "id": "dengue",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Pain behind the eyes",
      "keywords": ["retro orbital", "retroorbital", "behind the eyes", "eye pain"]
     },
     {
      "text": "Severe body and joint aches",
      "keywords": ["myalgia", "body ache", "bodyache", "joint pain", "arthralgia", "backache"]
     },
     {
      "text": "Rash or bleeding",
      "keywords": ["rash", "petechiae", "bleeding", "epistaxis", "nose bleed", "melaena", "melena"]
     },
     {
      "text": "Southern district or travel to India",
      "keywords": ["phuentsholing", "gelephu", "samtse", "sarpang", "samdrup jongkhar", "india", "travel"]
     }
    ],
    "days": [
     {"to": 7, "add": 0.2},
     {"from": 11, "add": -1.5}
    ]
   },
   {
    "id": "malaria",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Malaria-risk area or travel",
      "keywords": [
       "samtse",
       "sarpang",
       "dagana",
       "pemagatshel",
       "samdrup jongkhar",
       "gelephu",
       "phuentsholing",
       "india",
       "assam",
       "travel"
      ]
     },
     {
      "text": "Chills, rigors and sweats in cycles",
      "keywords": ["chills", "rigor", "shivering", "sweating", "sweats", "alternate day"]
     },
     {
      "text": "Already took an antimalarial",
      "keywords": ["chloroquine", "coartem", "artemether", "antimalarial"]
     }
    ],
    "said": [
     {
      "words": ["malaria"],
      "add": 1.5
     },
     {
      "words": [
       "drowsy",
       "lethargic",
       "dark urine",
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
      "add": 0.5
     }
    ]
   },
   {
    "id": "enteric-fever",
    "tag": "Common",
    "clues": [
     {
      "text": "Fever rising step by step",
      "keywords": ["step ladder", "stepladder", "gradual", "gradually"]
     },
     {
      "text": "Abdominal pain, constipation or diarrhoea",
      "keywords": ["abdominal pain", "constipation", "diarrhoea", "diarrhea", "loose stool", "loose motion"]
     },
     {
      "text": "Dry cough",
      "keywords": ["dry cough"]
     },
     {
      "text": "Unsafe water or outside food",
      "keywords": ["street food", "outside food", "unsafe water", "unboiled", "stream water"]
     }
    ],
    "days": [
     {"from": 5, "add": 0.9},
     {"to": 2, "add": -0.6}
    ],
    "people": [
     {"toM": 24, "add": -0.6}
    ]
   },
   {
    "id": "meningitis-encephalitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Headache with neck stiffness or vomiting",
      "keywords": ["neck stiffness", "stiff neck", "photophobia", "vomiting", "severe headache"]
     },
     {
      "text": "Confusion, drowsiness or fits",
      "keywords": ["confusion", "confused", "drowsy", "drowsiness", "seizure", "fits", "convulsion", "altered"]
     },
     {
      "text": "Non-blanching rash",
      "keywords": ["purpura", "purpuric", "petechiae", "non blanching"]
     },
     {
      "text": "High-pitched cry, or irritable when handled",
      "keywords": ["high pitched cry", "irritable", "irritability", "not consolable", "inconsolable", "bulging fontanelle"]
     }
    ],
    "people": [
     {"fromM": 2, "toM": 24, "add": 0.3}
    ],
    "days": [
     {"from": 21, "add": -0.4}
    ]
   },
   {
    "id": "sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Drowsy, floppy, or not drinking",
      "keywords": [
       "not able to drink",
       "unable to drink",
       "cannot drink",
       "not drinking",
       "refuses to drink",
       "refusing to drink",
       "vomits everything",
       "vomiting everything",
       "vomits all feeds",
       "lethargic",
       "lethargy",
       "unconscious",
       "unresponsive",
       "not responding",
       "mottled",
       "cold hands",
       "cold hands and feet",
       "cold extremities",
       "very drowsy",
       "difficult to wake",
       "hard to wake",
       "not waking",
       "floppy",
       "limp and pale",
       "drowsy",
       "listless"
      ]
     },
     {
      "text": "Cold hands or mottled skin",
      "keywords": ["cold hands", "cold extremities", "cold hands and feet", "mottled"]
     },
     {
      "text": "Little urine",
      "keywords": ["little urine", "less urine", "not passed urine", "not passing urine", "reduced urine", "no urine"]
     }
    ],
    "said": [
     {
      "words": [
       "not able to drink",
       "unable to drink",
       "cannot drink",
       "not drinking",
       "refuses to drink",
       "refusing to drink",
       "vomits everything",
       "vomiting everything",
       "vomits all feeds",
       "lethargic",
       "lethargy",
       "unconscious",
       "unresponsive",
       "not responding",
       "mottled",
       "cold hands",
       "cold hands and feet",
       "cold extremities",
       "very drowsy",
       "difficult to wake",
       "hard to wake",
       "not waking",
       "floppy",
       "limp and pale"
      ],
      "add": 1.5
     }
    ],
    "days": [
     {"from": 10, "add": -0.6}
    ]
   },
   {
    "id": "febrile-convulsion",
    "tag": "Common",
    "clues": [
     {
      "text": "A fit with the fever",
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
       "febrile fit"
      ]
     }
    ],
    "fromM": 6,
    "toM": 72
   },
   {
    "id": "viral-rash",
    "tag": "Common",
    "clues": [
     {
      "text": "Rash",
      "keywords": ["rash", "rashes", "spots", "red spots", "skin rash", "spots on body", "rash on body", "rash all over"]
     },
     {
      "text": "Rash as the fever fell",
      "keywords": ["rash after fever", "rash as fever", "fever subsided", "fever gone", "fever settled"]
     }
    ],
    "people": [
     {"fromM": 6, "toM": 24, "add": 0.5}
    ],
    "days": [
     {"from": 10, "add": -1}
    ]
   },
   {
    "id": "measles-rubella",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Rash",
      "keywords": ["rash", "rashes", "spots", "red spots", "skin rash", "spots on body", "rash on body", "rash all over"]
     },
     {
      "text": "Red eyes",
      "keywords": ["red eyes", "red eye", "watery eyes", "conjunctivitis"]
     },
     {
      "text": "Cough or runny nose",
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
     },
     {
      "text": "Not vaccinated, or a contact",
      "keywords": ["not vaccinated", "unvaccinated", "vaccine missed", "not immunised", "not immunized", "contact with measles"]
     }
    ],
    "days": [
     {"from": 11, "add": -1}
    ]
   },
   {
    "id": "hfmd",
    "tag": "Common",
    "clues": [
     {
      "text": "Mouth sores",
      "keywords": ["mouth ulcer", "mouth ulcers", "mouth sores", "sores in mouth", "sore mouth", "not eating"]
     },
     {
      "text": "Blisters on the hands, feet or buttocks",
      "keywords": [
       "blisters on hands",
       "blisters on hands and feet",
       "rash on hands and feet",
       "rash on palms",
       "rash on palms and soles",
       "blisters on palms",
       "blisters on feet",
       "spots on hands",
       "rash on hands",
       "rash on buttocks"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "rash on palms",
       "rash on palms and soles",
       "blisters on hands",
       "blisters on hands and feet",
       "blisters on palms",
       "rash on hands and feet"
      ],
      "add": 2
     }
    ],
    "people": [
     {"fromM": 6, "toM": 60, "add": 0.3},
     {"fromM": 120, "add": -0.4}
    ],
    "days": [
     {"from": 10, "add": -1}
    ]
   },
   {
    "id": "chickenpox",
    "tag": "Common",
    "clues": [
     {
      "text": "Itchy blisters",
      "keywords": ["blisters", "blister", "vesicles", "itchy rash", "itchy spots", "fluid filled"]
     },
     {
      "text": "Contact with chickenpox",
      "keywords": ["contact with chickenpox", "contact with chicken pox", "others with chickenpox", "chickenpox in school"]
     }
    ],
    "days": [
     {"from": 10, "add": -1}
    ]
   },
   {
    "id": "septic-arthritis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Will not walk or use a limb",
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
       "not moving limb"
      ]
     },
     {
      "text": "One hot swollen joint",
      "keywords": [
       "knee swelling",
       "swollen knee",
       "swollen joint",
       "joint swelling",
       "hip pain",
       "swollen ankle",
       "hot joint",
       "leg pain"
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
       "not moving limb"
      ],
      "add": 2
     }
    ],
    "days": [
     {"from": 21, "add": -0.4}
    ]
   },
   {
    "id": "kawasaki",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Red eyes",
      "keywords": ["red eyes", "red eye"]
     },
     {
      "text": "Red cracked lips or tongue",
      "keywords": ["red lips", "cracked lips", "strawberry tongue"]
     },
     {
      "text": "Rash",
      "keywords": ["rash", "rashes", "spots", "red spots", "skin rash", "spots on body", "rash on body", "rash all over"]
     },
     {
      "text": "Swollen hands or feet",
      "keywords": ["swollen hands", "swollen feet", "swelling of hands", "swelling of feet", "peeling"]
     }
    ],
    "toM": 120,
    "people": [
     {"fromM": 6, "toM": 60, "add": 0.3}
    ],
    "days": [
     {"from": 5, "to": 21, "add": 0.8},
     {"to": 3, "add": -0.5}
    ]
   },
   {
    "id": "cellulitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Boil, sore or hot red skin",
      "keywords": ["boil", "boils", "abscess", "sore", "sores", "wound", "red swelling", "pus", "impetigo", "infected bite"]
     }
    ],
    "said": [
     {
      "words": ["boil", "boils", "abscess", "impetigo", "red swelling"],
      "add": 2.5
     }
    ]
   },
   {
    "id": "pyelonephritis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Shivering or loin pain",
      "keywords": ["rigors", "rigor", "shivering", "chills", "flank pain", "loin pain", "back pain"]
     },
     {
      "text": "Pain on passing urine",
      "keywords": ["burning urine", "burning urination", "burning micturition", "dysuria", "smelly urine"]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited", "vomits", "vomit"]
     }
    ]
   },
   {
    "id": "acute-hepatitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Yellow eyes or dark urine",
      "keywords": ["jaundice", "yellow eyes", "yellowish eyes", "yellow urine", "dark urine", "icterus"]
     },
     {
      "text": "Not eating, vomiting",
      "keywords": ["loss of appetite", "not eating", "vomiting", "nausea"]
     }
    ],
    "said": [
     {
      "words": ["jaundice", "yellow eyes", "yellowish eyes", "icterus"],
      "add": 2
     }
    ]
   },
   {
    "id": "leptospirosis",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Paddy, flood water, mud or animal urine",
      "keywords": ["paddy", "flood", "mud", "rat", "cattle", "pig", "irrigation", "drain"]
     },
     {
      "text": "Calf pain",
      "keywords": ["calf pain", "calf", "calves"]
     },
     {
      "text": "Red eyes without discharge",
      "keywords": ["red eye", "conjunctival", "suffusion"]
     },
     {
      "text": "Jaundice, dark or scanty urine",
      "keywords": ["jaundice", "yellow eyes", "icterus", "dark urine", "oliguria"]
     }
    ],
    "fromM": 48
   },
   {
    "id": "dysentery",
    "tag": "Common",
    "clues": [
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
      "words": [
       "blood in stool",
       "blood in stools",
       "blood in the stool",
       "bloody stool",
       "bloody stools",
       "blood and mucus",
       "mucus in stool"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "appendicitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pain in the right lower belly",
      "keywords": ["right lower", "right iliac", "rif", "rlq", "right lower abdominal pain", "pain moved to right"]
     },
     {
      "text": "Belly pain with vomiting",
      "keywords": ["abdominal pain", "stomach pain", "tummy pain", "belly pain"]
     }
    ],
    "fromM": 24,
    "days": [
     {"from": 14, "add": -0.6}
    ]
   },
   {
    "id": "rheumatic-fever",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Joint pain that moves",
      "keywords": ["joint pain", "joint pains", "migratory joint pain", "knee pain", "ankle pain", "swollen joints"]
     },
     {
      "text": "Sore throat weeks before",
      "keywords": [
       "sore throat 2 weeks",
       "sore throat 3 weeks",
       "sore throat 2 weeks back",
       "sore throat last month",
       "past sore throat"
      ]
     },
     {
      "text": "Breathless, or jerky movements",
      "keywords": ["breathless", "breathlessness", "palpitation", "palpitations", "jerky movements", "chorea"]
     }
    ],
    "fromM": 48,
    "said": [
     {
      "words": [
       "joint pain",
       "joint pains",
       "migratory joint pain",
       "knee pain",
       "ankle pain",
       "swollen joints",
       "chorea",
       "jerky movements"
      ],
      "add": 1
     },
     {
      "words": ["sore throat 2 weeks", "sore throat 3 weeks", "sore throat last month", "past sore throat"],
      "add": 1
     }
    ]
   },
   {
    "id": "pulmonary-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever or cough for 2 weeks or more",
      "keywords": ["2 weeks", "two weeks", "3 weeks", "three weeks", "1 month", "one month", "2 months"]
     },
     {
      "text": "Night sweats or weight loss",
      "keywords": ["night sweat", "weight loss", "lost weight", "losing weight"]
     },
     {
      "text": "TB contact",
      "keywords": [
       "tb contact",
       "contact with tb",
       "father has tb",
       "mother has tb",
       "family tb",
       "tb in family",
       "grandfather has tb",
       "grandmother has tb"
      ]
     },
     {
      "text": "Not gaining weight",
      "keywords": ["not gaining weight", "poor weight gain", "failure to thrive"]
     }
    ],
    "days": [
     {"from": 14, "add": 1.4},
     {"to": 7, "add": -0.6}
    ]
   },
   {
    "id": "leukaemia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pale and tired",
      "keywords": ["pale", "pallor", "paleness", "tired", "tiredness"]
     },
     {
      "text": "Bruises or bleeding",
      "keywords": ["bruise", "bruises", "bruising", "gum bleeding", "bleeding gums", "nose bleed", "petechiae"]
     },
     {
      "text": "Bone pain",
      "keywords": ["bone pain", "bone pains", "leg pain", "leg pains", "limping"]
     },
     {
      "text": "Fevers that come back",
      "keywords": ["recurrent fever", "repeated fever", "on and off"]
     }
    ],
    "days": [
     {"from": 10, "add": 0.8},
     {"to": 4, "add": -0.3}
    ]
   },
   {
    "id": "jia",
    "tag": "Common",
    "clues": [
     {
      "text": "Swollen joints",
      "keywords": ["swollen joints", "joint swelling", "joint pain", "joint pains", "morning stiffness", "stiff joints"]
     }
    ],
    "fromM": 12,
    "days": [
     {"from": 14, "add": 1},
     {"to": 7, "add": -0.4}
    ],
    "said": [
     {
      "words": ["morning stiffness", "stiff joints", "stiffness in the morning"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "mumps",
    "tag": "Common",
    "clues": [
     {
      "text": "Swelling at the angle of the jaw",
      "keywords": [
       "swelling below ear",
       "swelling below the ear",
       "cheek swelling",
       "swollen cheeks",
       "parotid",
       "jaw swelling",
       "swelling of face",
       "neck swelling"
      ]
     }
    ],
    "fromM": 12
   },
   {
    "id": "vaccine-fever",
    "tag": "Common",
    "clues": [
     {
      "text": "A vaccine in the last days",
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
      "add": 2.5
     }
    ],
    "toM": 84,
    "days": [
     {"from": 4, "add": -1}
    ]
   },
   {
    "id": "rabies-illness",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Dog or other animal bite in the last months",
      "keywords": [
       "dog bite",
       "dog bites",
       "dog bit",
       "dog bitten",
       "dog scratch",
       "puppy bite",
       "puppy bites",
       "puppy bit",
       "puppy bitten",
       "puppy scratch",
       "pup bite",
       "pup bites",
       "pup bit",
       "pup bitten",
       "pup scratch",
       "cat bite",
       "cat bites",
       "cat bit",
       "cat bitten",
       "cat scratch",
       "kitten bite",
       "kitten bites",
       "kitten bit",
       "kitten bitten",
       "kitten scratch",
       "monkey bite",
       "monkey bites",
       "monkey bit",
       "monkey bitten",
       "monkey scratch",
       "macaque bite",
       "macaque bites",
       "macaque bit",
       "macaque bitten",
       "macaque scratch",
       "langur bite",
       "langur bites",
       "langur bit",
       "langur bitten",
       "langur scratch",
       "rhesus monkey bite",
       "rhesus monkey bites",
       "rhesus monkey bit",
       "rhesus monkey bitten",
       "rhesus monkey scratch",
       "bat bite",
       "bat bites",
       "bat bit",
       "bat bitten",
       "bat scratch",
       "fox bite",
       "fox bites",
       "fox bit",
       "fox bitten",
       "fox scratch",
       "jackal bite",
       "jackal bites",
       "jackal bit",
       "jackal bitten",
       "jackal scratch",
       "animal bite",
       "animal bites",
       "animal bit",
       "animal bitten",
       "animal scratch",
       "wild animal bite",
       "wild animal bites",
       "wild animal bit",
       "wild animal bitten",
       "wild animal scratch",
       "bitten by dog",
       "bitten by puppy",
       "bitten by pup",
       "bitten by cat",
       "bitten by kitten",
       "bitten by monkey",
       "bitten by macaque",
       "bitten by langur",
       "bitten by rhesus monkey",
       "bitten by stray dog",
       "bitten by street dog",
       "bitten by pet dog",
       "bitten by bat",
       "bitten by fox",
       "bitten by jackal",
       "bitten by wild animal",
       "bitten by animal",
       "bitten by a dog",
       "bitten by a puppy",
       "bitten by a pup",
       "bitten by a cat",
       "bitten by a kitten",
       "bitten by a monkey",
       "bitten by a macaque",
       "bitten by a langur",
       "bitten by a rhesus monkey",
       "bitten by a stray dog",
       "bitten by a street dog",
       "bitten by a pet dog",
       "bitten by a bat",
       "bitten by a fox",
       "bitten by a jackal",
       "bitten by a wild animal",
       "bitten by a animal",
       "bitten by the dog",
       "bitten by the puppy",
       "bitten by the pup",
       "bitten by the cat",
       "bitten by the kitten",
       "bitten by the monkey",
       "bitten by the macaque",
       "bitten by the langur",
       "bitten by the rhesus monkey",
       "bitten by the stray dog",
       "bitten by the street dog",
       "bitten by the pet dog",
       "bitten by the bat",
       "bitten by the fox",
       "bitten by the jackal",
       "bitten by the wild animal",
       "bitten by the animal",
       "bit by dog",
       "bit by puppy",
       "bit by pup",
       "bit by cat",
       "bit by kitten",
       "bit by monkey",
       "bit by macaque",
       "bit by langur",
       "bit by rhesus monkey",
       "bit by stray dog",
       "bit by street dog",
       "bit by pet dog",
       "bit by bat",
       "bit by fox",
       "bit by jackal",
       "bit by wild animal",
       "bit by animal",
       "bit by a dog",
       "bit by a puppy",
       "bit by a pup",
       "bit by a cat",
       "bit by a kitten",
       "bit by a monkey",
       "bit by a macaque",
       "bit by a langur",
       "bit by a rhesus monkey",
       "bit by a stray dog",
       "bit by a street dog",
       "bit by a pet dog",
       "bit by a bat",
       "bit by a fox",
       "bit by a jackal",
       "bit by a wild animal",
       "bit by a animal",
       "bit by the dog",
       "bit by the puppy",
       "bit by the pup",
       "bit by the cat",
       "bit by the kitten",
       "bit by the monkey",
       "bit by the macaque",
       "bit by the langur",
       "bit by the rhesus monkey",
       "bit by the stray dog",
       "bit by the street dog",
       "bit by the pet dog",
       "bit by the bat",
       "bit by the fox",
       "bit by the jackal",
       "bit by the wild animal",
       "bit by the animal",
       "scratched by dog",
       "scratched by puppy",
       "scratched by pup",
       "scratched by cat",
       "scratched by kitten",
       "scratched by monkey",
       "scratched by macaque",
       "scratched by langur",
       "scratched by rhesus monkey",
       "scratched by stray dog",
       "scratched by street dog",
       "scratched by pet dog",
       "scratched by bat",
       "scratched by fox",
       "scratched by jackal",
       "scratched by wild animal",
       "scratched by animal",
       "scratched by a dog",
       "scratched by a puppy",
       "scratched by a pup",
       "scratched by a cat",
       "scratched by a kitten",
       "scratched by a monkey",
       "scratched by a macaque",
       "scratched by a langur",
       "scratched by a rhesus monkey",
       "scratched by a stray dog",
       "scratched by a street dog",
       "scratched by a pet dog",
       "scratched by a bat",
       "scratched by a fox",
       "scratched by a jackal",
       "scratched by a wild animal",
       "scratched by a animal",
       "scratched by the dog",
       "scratched by the puppy",
       "scratched by the pup",
       "scratched by the cat",
       "scratched by the kitten",
       "scratched by the monkey",
       "scratched by the macaque",
       "scratched by the langur",
       "scratched by the rhesus monkey",
       "scratched by the stray dog",
       "scratched by the street dog",
       "scratched by the pet dog",
       "scratched by the bat",
       "scratched by the fox",
       "scratched by the jackal",
       "scratched by the wild animal",
       "scratched by the animal",
       "rabies",
       "rabid",
       "rabid dog"
      ]
     },
     {
      "text": "Throat closes with water or a draught",
      "keywords": [
       "hydrophobia",
       "aerophobia",
       "fear of water",
       "afraid of water",
       "scared of water",
       "fear of air",
       "fear of wind",
       "aversion to water",
       "throat spasm",
       "throat spasms",
       "spasm of throat",
       "spasms of throat",
       "spasm of the throat",
       "spasms of the throat",
       "spasm on drinking",
       "spasms on drinking",
       "choking on water",
       "chokes on water",
       "cannot drink water",
       "can t drink water",
       "unable to drink water",
       "afraid to drink",
       "refuses water",
       "refusing water",
       "spasm on seeing water",
       "spasms on seeing water"
      ]
     }
    ],
    "said": [
     {
      "words": ["hydrophobia", "fear of water", "afraid of water", "aerophobia"],
      "add": 3
     }
    ]
   }
  ],
  "danger": [
   {"id": "sepsis", "ddx": "sepsis", "text": "Sepsis: drowsy, not drinking, cold hands, slow capillary refill"},
   {
    "id": "meningitis",
    "ddx": "meningitis-encephalitis",
    "text": "Meningitis: drowsy, irritable, stiff neck, bulging soft spot, spots that do not fade"
   },
   {"id": "pneumonia", "ddx": "pneumonia", "text": "Pneumonia: fast breathing, chest indrawing, grunting"},
   {"id": "malaria", "ddx": "malaria", "text": "Malaria: the south or India in the last months"},
   {
    "id": "severe-dengue",
    "ddx": "dengue",
    "text": "Severe dengue: belly pain, repeated vomiting, bleeding, drowsy as the fever falls"
   },
   {"id": "joint", "ddx": "septic-arthritis", "text": "Pus in a joint: will not walk or use a limb"},
   {
    "id": "measles",
    "ddx": "measles-rubella",
    "text": "Measles: red eyes, cough, then a rash from the face down"
   },
   {
    "id": "kawasaki",
    "ddx": "kawasaki",
    "minDays": 5,
    "text": "Kawasaki disease: 5 days or more, red eyes, red cracked lips, rash"
   },
   {"id": "leukaemia", "ddx": "leukaemia", "minDays": 7, "text": "Leukaemia: pale, bruises, bone pain, glands"},
   {
    "id": "tb",
    "ddx": "pulmonary-tb",
    "minDays": 14,
    "text": "TB: 2 weeks or more, not gaining weight, a contact at home"
   }
  ],
  "course": [
   {
    "from": 0,
    "to": 4,
    "text": "most are viral; look for the source in the ears, throat, chest, urine, skin and joints. See again on day 3 if still hot"
   },
   {
    "from": 5,
    "to": 13,
    "text": "past most viral fevers: test for scrub typhus, dengue, malaria and typhoid; think of Kawasaki disease and a urine infection; 7 days or more needs a hospital look"
   },
   {
    "from": 14,
    "text": "think of TB, typhoid, an abscess, bone infection, leukaemia and juvenile arthritis: refer"
   }
  ],
  "do": [
   {"text": "Danger signs first: drinks? vomits everything? fits? drowsy?", "lead": true},
   {"text": "Count the breaths for a full minute; feel the hands and the capillary refill", "lead": true},
   {"text": "Undress: ears, throat, all the skin, joints, soft spot", "lead": true},
   {"text": "Test the urine when no source is found, above all under 2 years"},
   {"text": "Malaria RDT if from a risk area, or after 7 days"}
  ],
  "avoid": "Aspirin; ibuprofen while dengue is possible; antibiotics without a source in a well child; cold baths",
  "approach": [
   {
    "title": "Ill or not?",
    "points": [
     "Any one IMNCI danger sign (cannot drink, vomits everything, fits, drowsy or unconscious) with a fever or a stiff neck is very severe febrile disease: first injection of antibiotic, sugar, malaria test if at risk, and refer.",
     "How the child looks after the paracetamol tells you more than the height of the fever. One who smiles, drinks and plays is rarely very ill.",
     "2 to 3 months old with 38 °C or more: urine, blood tests and a hospital look, even if well."
    ],
    "sources": ["imnci2025", "guide"]
   },
   {
    "title": "Find the source",
    "points": [
     "Ears, throat, chest, urine, skin, joints, belly, neck and soft spot, in every child.",
     "No source under 2 years: a urine infection is the most common hidden cause.",
     "Count the breaths before you wake or undress the child: fast is 50 or more from 2 to 11 months, 40 or more from 1 to 5 years."
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "title": "By the number of days",
    "points": [
     "1 to 4: viral infection, ear, throat, urine, chest, dengue, malaria",
     "5 to 13: scrub typhus, typhoid, dengue, Kawasaki disease, urine infection",
     "14 or more: TB, typhoid, abscess, bone infection, leukaemia, juvenile arthritis"
    ],
    "sources": ["guide"]
   },
   {
    "title": "Home care",
    "points": [
     "Light clothes, more drinks and feeds, paracetamol for discomfort.",
     "Come back at once if the child cannot drink, becomes drowsy, breathes fast, has a fit, bleeds, or gets a rash that does not fade.",
     "Come back on day 3 if the fever goes on."
    ],
    "sources": ["imnci2025"]
   }
  ],
  "alsoConsider": "Also consider: sinusitis, an abscess in the throat, a dental abscess, infectious mononucleosis, a drug fever, heat illness, HIV, brucellosis from raw milk, and a fever made of repeated colds.",
  "moreWords": ["body hot", "hot body", "hot to touch", "body is hot", "high fever", "low grade fever"],
  "extraExam": [
   "general",
   "hydration",
   "ears",
   "mouth-ears",
   "resp-look",
   "chest",
   "neck-stiff",
   "fontanelle",
   "skin",
   "abdomen",
   "nodes",
   "msk"
  ]
 },
 "cough": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Runny nose or sneezing",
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
       "sore throat"
      ]
     },
     {
      "text": "Others at home with a cold",
      "keywords": [
       "others with cold",
       "family has cold",
       "siblings with cold",
       "brother has cold",
       "sister has cold",
       "others at home"
      ]
     },
     {
      "text": "Plays and drinks",
      "keywords": ["playing", "playful", "active", "drinking well", "feeding well", "eating well"]
     }
    ],
    "days": [
     {"to": 10, "add": 0.3},
     {"from": 11, "to": 14, "add": -0.6},
     {"from": 15, "add": -1.4}
    ]
   },
   {
    "id": "pneumonia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever or shivering",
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
       "rigors",
       "chills"
      ]
     },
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
      "text": "Pain on breathing, or belly pain",
      "keywords": ["chest pain", "pain on breathing", "abdominal pain", "stomach pain"]
     }
    ],
    "said": [
     {
      "words": [
       "fast breathing",
       "rapid breathing",
       "indrawing",
       "chest indrawing",
       "grunting",
       "difficulty breathing",
       "difficulty in breathing"
      ],
      "add": 0.9
     }
    ],
    "days": [
     {"from": 21, "add": -0.8}
    ],
    "people": [
     {"fromM": 2, "toM": 60, "add": 0.3}
    ]
   },
   {
    "id": "bronchiolitis",
    "tag": "Common",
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
      "text": "Fast breathing or wheeze",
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
       "wheeze",
       "wheezing",
       "wheezy",
       "whistling",
       "whistling breathing",
       "chest tightness",
       "tight chest"
      ]
     },
     {
      "text": "Feeds less",
      "keywords": ["feeding less", "not feeding", "poor feeding", "taking less feeds", "not feeding well"]
     }
    ],
    "toM": 24,
    "people": [
     {"toM": 12, "add": 0.5}
    ],
    "days": [
     {"to": 7, "add": 0.3},
     {"from": 15, "add": -1}
    ]
   },
   {
    "id": "croup",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Barking cough or hoarse voice",
      "keywords": [
       "barking cough",
       "barky cough",
       "barking",
       "seal like cough",
       "hoarse cough",
       "hoarse voice",
       "hoarse cry",
       "hoarse",
       "hoarseness",
       "croup"
      ]
     },
     {
      "text": "Harsh noise on breathing in",
      "keywords": ["stridor", "noisy breathing", "noise on breathing in", "noisy breathing in", "harsh breathing"]
     },
     {
      "text": "Worse at night",
      "keywords": ["at night", "worse at night", "night time", "midnight", "woke at night"]
     }
    ],
    "fromM": 4,
    "toM": 96,
    "people": [
     {"fromM": 6, "toM": 48, "add": 0.3}
    ],
    "days": [
     {"to": 4, "add": 0.3},
     {"from": 8, "add": -1}
    ]
   },
   {
    "id": "viral-wheeze",
    "tag": "Common",
    "clues": [
     {
      "text": "Wheeze",
      "keywords": ["wheeze", "wheezing", "wheezy", "whistling", "whistling breathing", "chest tightness", "tight chest"]
     },
     {
      "text": "With a cold",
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
      "text": "The same before, with colds",
      "keywords": ["similar episode", "same before", "previous episodes", "recurrent", "again and again", "every cold"]
     }
    ],
    "fromM": 8,
    "toM": 72,
    "days": [
     {"from": 21, "add": -0.5}
    ],
    "said": [
     {
      "words": ["wheeze", "wheezing", "wheezy", "whistling", "whistling breathing", "chest tightness", "tight chest"],
      "add": 1
     }
    ]
   },
   {
    "id": "asthma",
    "tag": "Common",
    "clues": [
     {
      "text": "Wheeze or chest tightness",
      "keywords": ["wheeze", "wheezing", "wheezy", "chest tightness", "tight chest"]
     },
     {
      "text": "Worse at night or early morning",
      "keywords": ["at night", "nocturnal", "early morning", "night time"]
     },
     {
      "text": "Triggers: cold air, dust, exercise",
      "keywords": ["cold air", "dust", "exercise", "pollen"]
     },
     {
      "text": "Hay fever, eczema or asthma before",
      "keywords": ["hay fever", "eczema", "atopy", "allergic rhinitis", "asthma", "inhaler"]
     }
    ],
    "fromM": 18,
    "said": [
     {
      "words": ["asthma", "known asthma", "inhaler"],
      "add": 1.5
     }
    ],
    "people": [
     {"fromM": 60, "add": 0.6}
    ],
    "days": [
     {"from": 14, "add": 0.4}
    ]
   },
   {
    "id": "inhaled-object",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Choked, or sudden while eating or playing",
      "keywords": [
       "choking",
       "choked",
       "choked on",
       "choking episode",
       "foreign body",
       "inhaled a",
       "peanut",
       "peanuts",
       "bead",
       "beads",
       "seed",
       "playing with small",
       "sudden cough while eating",
       "coughing while eating"
      ]
     },
     {
      "text": "Wheeze or noise on one side",
      "keywords": ["one side wheeze", "unilateral wheeze", "noise on one side", "wheeze on one side"]
     }
    ],
    "fromM": 6,
    "people": [
     {"fromM": 9, "toM": 48, "add": 0.4}
    ]
   },
   {
    "id": "pertussis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bouts ending in a whoop or vomiting",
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
       "turns blue with cough"
      ]
     },
     {
      "text": "Not vaccinated",
      "keywords": ["not vaccinated", "unvaccinated", "vaccine missed", "not immunised", "not immunized"]
     },
     {
      "text": "Others with a long cough, or a baby at home",
      "keywords": ["others coughing", "family coughing", "coughing child", "baby at home", "contact with cough"]
     }
    ],
    "days": [
     {"from": 7, "add": 0.5},
     {"to": 5, "add": -0.4}
    ]
   },
   {
    "id": "pulmonary-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cough or fever for 2 weeks or more",
      "keywords": ["2 weeks", "two weeks", "3 weeks", "three weeks", "1 month", "one month", "2 months"]
     },
     {
      "text": "Not gaining, losing weight or night sweats",
      "keywords": [
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "weight loss",
       "lost weight",
       "losing weight",
       "night sweat",
       "night sweats",
       "not growing"
      ]
     },
     {
      "text": "TB contact",
      "keywords": [
       "tb contact",
       "contact with tb",
       "father has tb",
       "mother has tb",
       "family tb",
       "tb in family",
       "grandfather has tb",
       "grandmother has tb",
       "uncle has tb"
      ]
     },
     {
      "text": "Blood in the sputum",
      "keywords": ["haemoptysis", "hemoptysis", "blood in sputum", "coughing blood"]
     }
    ],
    "days": [
     {"from": 14, "add": 1.3},
     {"to": 7, "add": -0.7}
    ]
   },
   {
    "id": "wet-cough",
    "tag": "Common",
    "clues": [
     {
      "text": "Wet or rattling cough",
      "keywords": ["wet cough", "productive cough", "phlegm", "sputum", "rattling", "rattly chest", "rattling chest"]
     },
     {
      "text": "Every day for weeks",
      "keywords": ["4 weeks", "1 month", "2 months", "3 months", "months", "every day", "daily cough"]
     }
    ],
    "days": [
     {"from": 28, "add": 1.8},
     {"to": 14, "add": -1}
    ]
   },
   {
    "id": "postnasal-drip",
    "tag": "Common",
    "clues": [
     {
      "text": "Sneezing, itchy or blocked nose",
      "keywords": ["sneezing", "itchy nose", "blocked nose", "nasal congestion", "rhinitis", "allergy", "clear runny nose"]
     },
     {
      "text": "Snores, or an open mouth in sleep",
      "keywords": ["snoring", "snores", "mouth breathing", "mouth open", "adenoid", "adenoids"]
     },
     {
      "text": "Worse on lying down",
      "keywords": ["lying down", "on waking", "early morning", "throat clearing"]
     }
    ],
    "fromM": 18,
    "days": [
     {"from": 14, "add": 0.8},
     {"to": 7, "add": -0.3}
    ]
   },
   {
    "id": "acute-sinusitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Thick nose discharge",
      "keywords": [
       "thick discharge",
       "yellow discharge",
       "green discharge",
       "yellow nasal discharge",
       "green nasal discharge",
       "purulent discharge",
       "thick runny nose"
      ]
     },
     {
      "text": "Better, then worse again",
      "keywords": ["better then worse", "worse again", "got worse again"]
     },
     {
      "text": "Face pain or headache",
      "keywords": ["facial pain", "face pain", "headache"]
     }
    ],
    "fromM": 12,
    "days": [
     {"from": 10, "to": 60, "add": 0.8},
     {"to": 7, "add": -0.6}
    ],
    "said": [
     {
      "words": [
       "thick discharge",
       "yellow discharge",
       "green discharge",
       "yellow nasal discharge",
       "green nasal discharge",
       "purulent discharge",
       "sinusitis"
      ],
      "add": 0.8
     }
    ]
   },
   {
    "id": "heart-failure",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Tires or sweats with feeds",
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
      "text": "Known heart trouble, or blue lips",
      "keywords": [
       "heart disease",
       "hole in heart",
       "congenital heart",
       "chd",
       "vsd",
       "asd",
       "pda",
       "murmur",
       "blue lips",
       "rhd",
       "rheumatic"
      ]
     },
     {
      "text": "Swollen feet or face, or breathless on effort",
      "keywords": [
       "swollen feet",
       "leg swelling",
       "swelling of feet",
       "breathless on walking",
       "breathless on exertion",
       "breathless on running"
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
      "add": 2.5
     }
    ]
   },
   {
    "id": "measles-rubella",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Rash and red eyes",
      "keywords": ["rash", "red eyes"]
     },
     {
      "text": "Not vaccinated, or a contact",
      "keywords": ["not vaccinated", "unvaccinated", "measles"]
     }
    ],
    "said": [
     {
      "words": ["rash", "red eyes"],
      "add": 2
     }
    ]
   },
   {
    "id": "worms",
    "tag": "Common",
    "clues": [
     {
      "text": "Worms passed, barefoot, or an itchy bottom",
      "keywords": ["worms", "worm", "barefoot", "itchy bottom", "anal itching", "itching anus"]
     }
    ],
    "fromM": 12
   }
  ],
  "danger": [
   {
    "id": "pneumonia",
    "ddx": "pneumonia",
    "text": "Pneumonia: fast breathing (50 or more under 1 year, 40 from 1 year), indrawing, grunting"
   },
   {"id": "croup", "ddx": "croup", "text": "Croup: a harsh noise on breathing in at rest"},
   {"id": "object", "ddx": "inhaled-object", "text": "Inhaled object: a choking fit, wheeze on one side"},
   {"id": "asthma", "ddx": "asthma", "text": "Severe asthma: cannot talk or drink, silent chest, drowsy"},
   {
    "id": "pertussis",
    "ddx": "pertussis",
    "text": "Whooping cough: bouts, blue spells, a young or unvaccinated child"
   },
   {
    "id": "heart",
    "ddx": "heart-failure",
    "text": "Heart failure: sweats with feeds, big liver, poor weight gain"
   },
   {
    "id": "tb",
    "ddx": "pulmonary-tb",
    "minDays": 14,
    "text": "TB: 2 weeks or more, not gaining weight, a contact at home"
   }
  ],
  "course": [
   {
    "from": 0,
    "to": 13,
    "text": "most are colds, and last 1 to 2 weeks; fast breathing, indrawing or stridor changes that"
   },
   {
    "from": 14,
    "to": 27,
    "text": "2 weeks or more: test for TB (IMNCI), and think of whooping cough, asthma and an inhaled object"
   },
   {
    "from": 28,
    "text": "over 4 weeks is chronic: X-ray, growth card, TB test; asthma, allergic nose, long wet cough, an inhaled object"
   }
  ],
  "do": [
   {"text": "Count the breaths for a full minute while the child is calm, and measure SpO₂", "lead": true},
   {"text": "Look for indrawing; listen for stridor and wheeze", "lead": true},
   {"text": "Wheeze: salbutamol up to 3 times, 15 to 20 minutes apart, then count again", "lead": true},
   {"text": "Weight on the growth card"}
  ],
  "avoid": "Cough syrups, codeine and sedating antihistamines; antibiotics for a cold; honey under 1 year",
  "approach": [
   {
    "title": "Ill or not?",
    "points": [
     "Danger sign, stridor when calm, or SpO₂ below 90% is severe pneumonia or very severe disease: oxygen, first injections, refer.",
     "Indrawing or fast breathing is pneumonia. Fast is 50 or more from 2 to 11 months, 40 or more from 1 to 5 years.",
     "None of these: a cough or cold, no antibiotic."
    ],
    "sources": ["imnci2025"]
   },
   {
    "title": "What the cough sounds like",
    "points": [
     "Barking: croup",
     "Bouts with a whoop or vomiting: whooping cough",
     "At night or on running, with wheeze: asthma",
     "Wet every day for weeks: infected airways",
     "Sudden after choking: an inhaled object"
    ],
    "sources": ["guide"]
   },
   {
    "title": "Home care",
    "points": [
     "Breast milk, warm tea or ginger tea, saline drops for a blocked nose.",
     "No smoke in the room where the child sleeps.",
     "Come back at once with fast or hard breathing, or if the child cannot drink; otherwise in 5 days if no better."
    ],
    "sources": ["imnci2025"]
   }
  ],
  "alsoConsider": "Also consider: reflux or milk going the wrong way (cough with feeds), a tic or habit cough (stops in sleep), an abscess or fluid in the chest, cystic fibrosis, HIV with pneumocystis pneumonia, large glands pressing on the airway, and stomach worms passing through the lungs.",
  "moreWords": ["barking cough", "barky cough", "whooping cough", "coughing at night", "wet cough", "croup"],
  "extraExam": ["general", "growth", "resp-look", "chest", "nose-sinuses", "mouth-ears", "ears", "nodes", "hands", "heart"]
 },
 "sore-throat": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "viral-pharyngitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Runny nose, cough or hoarse voice",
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
       "hoarse",
       "hoarseness"
      ]
     },
     {
      "text": "Red eyes",
      "keywords": ["red eyes", "red eye", "watery eyes", "conjunctivitis"]
     },
     {
      "text": "Others at home ill",
      "keywords": ["others with cold", "family has cold", "siblings with cold", "others at home"]
     }
    ],
    "days": [
     {"to": 7, "add": 0.2},
     {"from": 11, "add": -1}
    ],
    "people": [
     {"toM": 36, "add": 0.4}
    ]
   },
   {
    "id": "strep-pharyngitis",
    "tag": "Common",
    "clues": [
     {
      "text": "High fever",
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
      "text": "Pus on the tonsils",
      "keywords": ["pus", "exudate", "white spots", "follicular", "white patch on tonsil", "pus on tonsils"]
     },
     {
      "text": "Tender glands in the neck, no cough",
      "keywords": ["tender glands", "swollen glands", "neck glands", "tender nodes", "lymph nodes", "no cough"]
     },
     {
      "text": "Rheumatic fever or RHD",
      "keywords": ["rheumatic", "rhd", "benzathine", "penidure"]
     }
    ],
    "fromM": 24,
    "people": [
     {"fromM": 60, "add": 0.7}
    ],
    "days": [
     {"from": 11, "add": -0.8}
    ]
   },
   {
    "id": "hfmd",
    "tag": "Common",
    "clues": [
     {
      "text": "Sores in the mouth",
      "keywords": [
       "mouth ulcer",
       "mouth ulcers",
       "mouth sores",
       "sores in mouth",
       "ulcers in mouth",
       "sore mouth",
       "bleeding gums",
       "swollen gums",
       "gum swelling"
      ]
     },
     {
      "text": "Spots on the palms, soles or buttocks",
      "keywords": [
       "blisters on hands",
       "blisters on hands and feet",
       "rash on hands and feet",
       "rash on palms",
       "rash on palms and soles",
       "blisters on palms",
       "blisters on feet",
       "spots on hands",
       "rash on hands",
       "rash on buttocks"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "rash on palms",
       "rash on palms and soles",
       "blisters on hands",
       "blisters on hands and feet",
       "blisters on palms",
       "rash on hands and feet"
      ],
      "add": 2
     }
    ],
    "people": [
     {"fromM": 6, "toM": 60, "add": 0.4}
    ],
    "days": [
     {"from": 10, "add": -1}
    ]
   },
   {
    "id": "mouth-ulcers",
    "tag": "Common",
    "clues": [
     {
      "text": "Ulcers, or sore bleeding gums",
      "keywords": [
       "mouth ulcer",
       "mouth ulcers",
       "mouth sores",
       "sores in mouth",
       "ulcers in mouth",
       "sore mouth",
       "bleeding gums",
       "swollen gums",
       "gum swelling"
      ]
     },
     {
      "text": "They come back",
      "keywords": ["again and again", "recurrent", "comes back", "keeps coming back", "every month"]
     },
     {
      "text": "Not eating or drinking",
      "keywords": ["not eating", "not drinking", "refuses food", "refusing food"]
     }
    ],
    "said": [
     {
      "words": [
       "mouth ulcer",
       "mouth ulcers",
       "mouth sores",
       "sores in mouth",
       "ulcers in mouth",
       "sore mouth",
       "bleeding gums",
       "swollen gums",
       "gum swelling"
      ],
      "add": 2.5
     }
    ]
   },
   {
    "id": "oral-candidiasis",
    "tag": "Common",
    "clues": [
     {
      "text": "White patches in the mouth",
      "keywords": ["white patches", "white patch in mouth", "thrush", "white tongue", "candida"]
     },
     {
      "text": "Antibiotic, inhaler or bottle",
      "keywords": [
       "antibiotic",
       "antibiotics",
       "inhaler",
       "budesonide",
       "beclometasone",
       "bottle fed",
       "formula",
       "dummy",
       "pacifier"
      ]
     },
     {
      "text": "HIV, diabetes or poor growth",
      "keywords": ["hiv", "diabetes", "not gaining weight", "malnutrition"]
     }
    ],
    "said": [
     {
      "words": ["white patches", "white patch in mouth", "thrush", "candida", "white tongue"],
      "add": 2.5
     }
    ],
    "people": [
     {"toM": 12, "add": 0.8}
    ]
   },
   {
    "id": "scarlet-fever",
    "tag": "Common",
    "clues": [
     {
      "text": "Fever and a rough red rash",
      "keywords": [
       "rash",
       "rashes",
       "spots",
       "red spots",
       "skin rash",
       "spots on body",
       "rash on body",
       "rash all over",
       "sandpaper",
       "rough skin"
      ]
     },
     {
      "text": "Red strawberry tongue",
      "keywords": ["strawberry tongue", "red tongue"]
     },
     {
      "text": "Skin peeling",
      "keywords": ["peeling", "skin peeling"]
     }
    ],
    "fromM": 24,
    "days": [
     {"from": 11, "add": -0.5}
    ]
   },
   {
    "id": "croup",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Barking cough or hoarse voice",
      "keywords": [
       "barking cough",
       "barky cough",
       "barking",
       "seal like cough",
       "hoarse cough",
       "hoarse voice",
       "hoarse cry",
       "hoarse",
       "hoarseness",
       "croup"
      ]
     },
     {
      "text": "Harsh noise on breathing in",
      "keywords": ["stridor", "noisy breathing", "noise on breathing in", "noisy breathing in", "harsh breathing"]
     }
    ],
    "fromM": 4,
    "toM": 96,
    "days": [
     {"from": 8, "add": -1}
    ]
   },
   {
    "id": "peritonsillar-abscess",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Worse on one side",
      "keywords": ["one side", "one sided", "unilateral", "left side", "right side"]
     },
     {
      "text": "Cannot open the mouth, or drools",
      "keywords": [
       "trismus",
       "cannot open mouth",
       "cannot open the mouth",
       "unable to open mouth",
       "unable to open the mouth",
       "drooling",
       "drools",
       "cannot swallow",
       "can t swallow",
       "unable to swallow",
       "not able to swallow",
       "cannot swallow saliva",
       "saliva dripping"
      ]
     },
     {
      "text": "Muffled voice or ear pain",
      "keywords": ["muffled voice", "muffled", "hot potato", "change in voice", "ear pain", "earache"]
     }
    ],
    "fromM": 36,
    "said": [
     {
      "words": [
       "trismus",
       "cannot open mouth",
       "unable to open mouth",
       "cannot open the mouth",
       "unable to open the mouth",
       "hot potato"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "deep-neck-abscess",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Neck stiff, tilted or swollen",
      "keywords": [
       "neck swelling",
       "swelling in neck",
       "swelling of neck",
       "swollen neck",
       "neck pain",
       "stiff neck",
       "neck stiffness",
       "head to one side",
       "tilted head",
       "cannot turn neck",
       "swelling under jaw",
       "swelling under the jaw",
       "swelling under the tongue"
      ]
     },
     {
      "text": "Drools or will not eat",
      "keywords": [
       "drooling",
       "drools",
       "cannot swallow",
       "can t swallow",
       "unable to swallow",
       "not able to swallow",
       "cannot swallow saliva",
       "saliva dripping",
       "not eating"
      ]
     },
     {
      "text": "Something sharp in the throat, or bad teeth",
      "keywords": ["fish bone", "bone stuck", "chicken bone", "toothbrush", "stick in mouth", "toothache", "tooth pain"]
     }
    ],
    "said": [
     {
      "words": [
       "cannot turn neck",
       "head to one side",
       "tilted head",
       "not moving neck",
       "neck swelling",
       "swollen neck",
       "swelling under jaw",
       "swelling under the tongue"
      ],
      "add": 2.2
     }
    ],
    "people": [
     {"toM": 72, "add": 0.4}
    ]
   },
   {
    "id": "epiglottitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Drooling, cannot swallow",
      "keywords": [
       "drooling",
       "drools",
       "cannot swallow",
       "can t swallow",
       "unable to swallow",
       "not able to swallow",
       "cannot swallow saliva",
       "saliva dripping"
      ]
     },
     {
      "text": "Harsh noise on breathing in, sits forward",
      "keywords": [
       "stridor",
       "noisy breathing",
       "noise on breathing in",
       "noisy breathing in",
       "harsh breathing",
       "sits forward",
       "sitting forward",
       "tripod",
       "cannot lie down"
      ]
     },
     {
      "text": "Fever that came on within hours",
      "keywords": ["sudden", "suddenly", "since morning", "few hours", "high fever"]
     }
    ],
    "fromM": 12,
    "days": [
     {"to": 1, "add": 0.5},
     {"from": 5, "add": -0.8}
    ]
   },
   {
    "id": "diphtheria",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Grey membrane",
      "keywords": ["membrane", "pseudomembrane", "grey patch", "gray patch"]
     },
     {
      "text": "Not vaccinated",
      "keywords": ["unvaccinated", "not vaccinated", "unimmunised", "unimmunized", "not immunised", "not immunized"]
     },
     {
      "text": "Swollen bull neck",
      "keywords": ["bull neck", "neck swelling", "swollen neck"]
     }
    ],
    "said": [
     {
      "words": ["membrane", "grey patch", "gray patch", "bull neck"],
      "add": 2
     }
    ]
   },
   {
    "id": "swallowed-object",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Something swallowed or stuck",
      "keywords": [
       "fish bone",
       "bone stuck",
       "chicken bone",
       "stuck in throat",
       "something stuck",
       "swallowed a",
       "coin",
       "swallowed coin",
       "battery",
       "button battery",
       "foreign body"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "fish bone",
       "bone stuck",
       "stuck in throat",
       "something stuck",
       "swallowed a",
       "coin",
       "battery",
       "button battery",
       "foreign body"
      ],
      "add": 3
     }
    ]
   },
   {
    "id": "infectious-mononucleosis",
    "tag": "Common",
    "clues": [
     {
      "text": "Very tired",
      "keywords": ["tired", "tiredness", "fatigue", "malaise", "lethargy", "exhausted"]
     },
     {
      "text": "Rash after amoxicillin",
      "keywords": ["rash after amoxicillin", "amoxicillin rash", "rash after antibiotic"]
     },
     {
      "text": "Glands at the back of the neck or all over, or a big spleen",
      "keywords": ["back of the neck", "posterior", "glands all over", "spleen", "splenomegaly"]
     }
    ],
    "fromM": 36,
    "days": [
     {"from": 7, "add": 0.5}
    ]
   },
   {
    "id": "measles-rubella",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Rash",
      "keywords": ["rash", "rashes", "spots", "red spots", "skin rash", "spots on body", "rash on body", "rash all over"]
     },
     {
      "text": "Red eyes, cough and runny nose",
      "keywords": ["red eyes", "red eye", "cough", "runny nose"]
     }
    ]
   },
   {
    "id": "kawasaki",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Red cracked lips or tongue",
      "keywords": ["red lips", "cracked lips", "strawberry tongue"]
     },
     {
      "text": "Red eyes",
      "keywords": ["red eyes", "red eye"]
     },
     {
      "text": "Rash, or swollen hands",
      "keywords": [
       "rash",
       "rashes",
       "spots",
       "red spots",
       "skin rash",
       "spots on body",
       "rash on body",
       "rash all over",
       "swollen hands",
       "swollen feet",
       "peeling"
      ]
     }
    ],
    "toM": 120,
    "days": [
     {"from": 5, "to": 21, "add": 0.8},
     {"to": 3, "add": -0.4}
    ],
    "said": [
     {
      "words": ["red lips", "cracked lips"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "mumps",
    "tag": "Common",
    "clues": [
     {
      "text": "Swelling at the angle of the jaw",
      "keywords": [
       "swelling below ear",
       "swelling below the ear",
       "cheek swelling",
       "swollen cheeks",
       "parotid",
       "jaw swelling"
      ]
     }
    ],
    "fromM": 12
   },
   {
    "id": "ear-infection",
    "tag": "Common",
    "clues": [
     {
      "text": "Ear pain",
      "keywords": ["ear pain", "earache", "ear ache", "pulling ear", "ear discharge"]
     }
    ]
   },
   {
    "id": "rabies-illness",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Dog or other animal bite in the last months",
      "keywords": [
       "dog bite",
       "dog bites",
       "dog bit",
       "dog bitten",
       "dog scratch",
       "puppy bite",
       "puppy bites",
       "puppy bit",
       "puppy bitten",
       "puppy scratch",
       "pup bite",
       "pup bites",
       "pup bit",
       "pup bitten",
       "pup scratch",
       "cat bite",
       "cat bites",
       "cat bit",
       "cat bitten",
       "cat scratch",
       "kitten bite",
       "kitten bites",
       "kitten bit",
       "kitten bitten",
       "kitten scratch",
       "monkey bite",
       "monkey bites",
       "monkey bit",
       "monkey bitten",
       "monkey scratch",
       "macaque bite",
       "macaque bites",
       "macaque bit",
       "macaque bitten",
       "macaque scratch",
       "langur bite",
       "langur bites",
       "langur bit",
       "langur bitten",
       "langur scratch",
       "rhesus monkey bite",
       "rhesus monkey bites",
       "rhesus monkey bit",
       "rhesus monkey bitten",
       "rhesus monkey scratch",
       "bat bite",
       "bat bites",
       "bat bit",
       "bat bitten",
       "bat scratch",
       "fox bite",
       "fox bites",
       "fox bit",
       "fox bitten",
       "fox scratch",
       "jackal bite",
       "jackal bites",
       "jackal bit",
       "jackal bitten",
       "jackal scratch",
       "animal bite",
       "animal bites",
       "animal bit",
       "animal bitten",
       "animal scratch",
       "wild animal bite",
       "wild animal bites",
       "wild animal bit",
       "wild animal bitten",
       "wild animal scratch",
       "bitten by dog",
       "bitten by puppy",
       "bitten by pup",
       "bitten by cat",
       "bitten by kitten",
       "bitten by monkey",
       "bitten by macaque",
       "bitten by langur",
       "bitten by rhesus monkey",
       "bitten by stray dog",
       "bitten by street dog",
       "bitten by pet dog",
       "bitten by bat",
       "bitten by fox",
       "bitten by jackal",
       "bitten by wild animal",
       "bitten by animal",
       "bitten by a dog",
       "bitten by a puppy",
       "bitten by a pup",
       "bitten by a cat",
       "bitten by a kitten",
       "bitten by a monkey",
       "bitten by a macaque",
       "bitten by a langur",
       "bitten by a rhesus monkey",
       "bitten by a stray dog",
       "bitten by a street dog",
       "bitten by a pet dog",
       "bitten by a bat",
       "bitten by a fox",
       "bitten by a jackal",
       "bitten by a wild animal",
       "bitten by a animal",
       "bitten by the dog",
       "bitten by the puppy",
       "bitten by the pup",
       "bitten by the cat",
       "bitten by the kitten",
       "bitten by the monkey",
       "bitten by the macaque",
       "bitten by the langur",
       "bitten by the rhesus monkey",
       "bitten by the stray dog",
       "bitten by the street dog",
       "bitten by the pet dog",
       "bitten by the bat",
       "bitten by the fox",
       "bitten by the jackal",
       "bitten by the wild animal",
       "bitten by the animal",
       "bit by dog",
       "bit by puppy",
       "bit by pup",
       "bit by cat",
       "bit by kitten",
       "bit by monkey",
       "bit by macaque",
       "bit by langur",
       "bit by rhesus monkey",
       "bit by stray dog",
       "bit by street dog",
       "bit by pet dog",
       "bit by bat",
       "bit by fox",
       "bit by jackal",
       "bit by wild animal",
       "bit by animal",
       "bit by a dog",
       "bit by a puppy",
       "bit by a pup",
       "bit by a cat",
       "bit by a kitten",
       "bit by a monkey",
       "bit by a macaque",
       "bit by a langur",
       "bit by a rhesus monkey",
       "bit by a stray dog",
       "bit by a street dog",
       "bit by a pet dog",
       "bit by a bat",
       "bit by a fox",
       "bit by a jackal",
       "bit by a wild animal",
       "bit by a animal",
       "bit by the dog",
       "bit by the puppy",
       "bit by the pup",
       "bit by the cat",
       "bit by the kitten",
       "bit by the monkey",
       "bit by the macaque",
       "bit by the langur",
       "bit by the rhesus monkey",
       "bit by the stray dog",
       "bit by the street dog",
       "bit by the pet dog",
       "bit by the bat",
       "bit by the fox",
       "bit by the jackal",
       "bit by the wild animal",
       "bit by the animal",
       "scratched by dog",
       "scratched by puppy",
       "scratched by pup",
       "scratched by cat",
       "scratched by kitten",
       "scratched by monkey",
       "scratched by macaque",
       "scratched by langur",
       "scratched by rhesus monkey",
       "scratched by stray dog",
       "scratched by street dog",
       "scratched by pet dog",
       "scratched by bat",
       "scratched by fox",
       "scratched by jackal",
       "scratched by wild animal",
       "scratched by animal",
       "scratched by a dog",
       "scratched by a puppy",
       "scratched by a pup",
       "scratched by a cat",
       "scratched by a kitten",
       "scratched by a monkey",
       "scratched by a macaque",
       "scratched by a langur",
       "scratched by a rhesus monkey",
       "scratched by a stray dog",
       "scratched by a street dog",
       "scratched by a pet dog",
       "scratched by a bat",
       "scratched by a fox",
       "scratched by a jackal",
       "scratched by a wild animal",
       "scratched by a animal",
       "scratched by the dog",
       "scratched by the puppy",
       "scratched by the pup",
       "scratched by the cat",
       "scratched by the kitten",
       "scratched by the monkey",
       "scratched by the macaque",
       "scratched by the langur",
       "scratched by the rhesus monkey",
       "scratched by the stray dog",
       "scratched by the street dog",
       "scratched by the pet dog",
       "scratched by the bat",
       "scratched by the fox",
       "scratched by the jackal",
       "scratched by the wild animal",
       "scratched by the animal",
       "rabies",
       "rabid",
       "rabid dog"
      ]
     },
     {
      "text": "Throat closes with water or a draught",
      "keywords": [
       "hydrophobia",
       "aerophobia",
       "fear of water",
       "afraid of water",
       "scared of water",
       "fear of air",
       "fear of wind",
       "aversion to water",
       "throat spasm",
       "throat spasms",
       "spasm of throat",
       "spasms of throat",
       "spasm of the throat",
       "spasms of the throat",
       "spasm on drinking",
       "spasms on drinking",
       "choking on water",
       "chokes on water",
       "cannot drink water",
       "can t drink water",
       "unable to drink water",
       "afraid to drink",
       "refuses water",
       "refusing water",
       "spasm on seeing water",
       "spasms on seeing water"
      ]
     }
    ],
    "said": [
     {
      "words": ["hydrophobia", "fear of water", "afraid of water", "aerophobia"],
      "add": 3
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "airway",
    "ddx": "epiglottitis",
    "text": "Epiglottitis: high fever, drooling, sits forward; do not look in the throat"
   },
   {
    "id": "deep",
    "ddx": "deep-neck-abscess",
    "text": "Abscess behind the throat: under 5 years, will not turn the neck"
   },
   {"id": "quinsy", "ddx": "peritonsillar-abscess", "text": "Quinsy: worse on one side, cannot open the mouth"},
   {"id": "diphtheria", "ddx": "diphtheria", "text": "Diphtheria: grey membrane, swollen neck, vaccines missed"},
   {
    "id": "object",
    "ddx": "swallowed-object",
    "text": "Something swallowed: a button battery burns within 2 hours"
   },
   {
    "id": "kawasaki",
    "ddx": "kawasaki",
    "minDays": 5,
    "text": "Kawasaki disease: 5 days of fever, red eyes, red cracked lips"
   }
  ],
  "course": [
   {
    "from": 0,
    "to": 6,
    "text": "most are viral and gone within a week; strep is likely from 5 years with fever, pus or tender glands and no cough"
   },
   {
    "from": 7,
    "text": "a week or more: think of glandular fever, a neck abscess, Kawasaki disease and a blood disorder"
   }
  ],
  "do": [
   {
    "text": "First look from the lap: drools, sits forward, noisy breathing? Then do not touch the throat",
    "lead": true
   },
   {"text": "Otherwise look with a good light: pus, membrane, ulcers, one side pushed in", "lead": true},
   {"text": "Feel the neck; can the child turn the head and open the mouth?", "lead": true},
   {"text": "Rheumatic fever before, or a murmur? Treat every sore throat"}
  ],
  "avoid": "Antibiotics for a sore throat with a cold; amoxicillin when glandular fever is likely; aspirin",
  "approach": [
   {
    "title": "Virus or strep?",
    "points": [
     "Runny nose, cough, hoarse voice, red eyes, mouth ulcers or under 3 years: a virus.",
     "Fever, pus on the tonsils, tender glands in front, no cough, 5 to 15 years: treat as strep for the full 10 days. Rheumatic heart disease is still seen in Bhutan.",
     "IMNCI and the STG do not ask for a swab."
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "title": "Home care",
    "points": [
     "Salt-water gargle 2 to 3 times a day when old enough; warm tea with sugar or ginger tea.",
     "Cool soft food and small sips.",
     "Come back at once if the child cannot drink, drools, or breathes noisily; otherwise in 3 days if no better."
    ],
    "sources": ["stg2024", "imnci2025"]
   }
  ],
  "alsoConsider": "Also consider: a tooth abscess, herpangina, leukaemia or low white cells (ulcers, pus and an ill child), a severe medicine rash, a burn from a chemical or hot drink, and reflux.",
  "moreWords": [
   "not eating due to throat pain",
   "crying on swallowing",
   "mouth ulcer",
   "mouth ulcers",
   "sore mouth",
   "mouth sores",
   "sores in mouth",
   "throat pain",
   "white patches in mouth",
   "white patch in mouth",
   "oral thrush",
   "drooling"
  ],
  "extraExam": ["general", "mouth-ears", "ears", "nodes", "neck", "resp-look", "skin", "heart", "hydration"]
 },
 "headache": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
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
      "text": "Cough, cold or sore throat",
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
       "sore throat"
      ]
     }
    ],
    "days": [
     {"to": 7, "add": 0.6},
     {"from": 11, "add": -1.3}
    ]
   },
   {
    "id": "tension-type-headache",
    "tag": "Common",
    "clues": [
     {
      "text": "Tight band or both sides",
      "keywords": ["band like", "tight band", "pressing", "both sides", "bilateral", "whole head", "heaviness"]
     },
     {
      "text": "School, worry, or little sleep",
      "keywords": [
       "school",
       "exam",
       "exams",
       "stress",
       "worry",
       "worried",
       "bullying",
       "little sleep",
       "poor sleep",
       "screen",
       "mobile"
      ]
     },
     {
      "text": "Goes on playing",
      "keywords": ["playing", "active", "goes on playing", "not disturbed"]
     }
    ],
    "fromM": 48,
    "days": [
     {"from": 14, "add": 0.6},
     {"to": 2, "add": -0.3}
    ]
   },
   {
    "id": "migraine",
    "tag": "Common",
    "clues": [
     {
      "text": "Throbbing, or with vomiting or dislike of light",
      "keywords": [
       "throbbing",
       "pulsating",
       "one sided",
       "one side",
       "aura",
       "zigzag",
       "nausea",
       "vomiting",
       "photophobia",
       "noise",
       "light hurts",
       "better after sleep",
       "better with sleep"
      ]
     },
     {
      "text": "Attacks that come back",
      "keywords": [
       "attacks",
       "recurrent",
       "on and off",
       "again and again",
       "similar episodes",
       "every week",
       "every month",
       "episodes"
      ]
     },
     {
      "text": "Family history, or travel sickness",
      "keywords": [
       "mother has migraine",
       "father has migraine",
       "family history",
       "migraine in family",
       "motion sickness",
       "travel sickness"
      ]
     }
    ],
    "fromM": 36,
    "days": [
     {"from": 14, "add": 0.4}
    ],
    "said": [
     {
      "words": ["migraine", "aura", "throbbing"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "meningitis-encephalitis",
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
      "text": "Stiff neck, or dislike of light",
      "keywords": ["neck stiffness", "stiff neck", "neck pain", "photophobia", "dislike of light"]
     },
     {
      "text": "Drowsy, confused or fits",
      "keywords": [
       "drowsy",
       "confused",
       "confusion",
       "sleepy",
       "lethargic",
       "unconscious",
       "altered sensorium",
       "not responding",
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
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited", "vomits", "vomit"]
     }
    ],
    "days": [
     {"from": 21, "add": -0.8}
    ]
   },
   {
    "id": "space-occupying-lesion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "On waking, with vomiting",
      "keywords": [
       "worse in the morning",
       "worse in morning",
       "morning headache",
       "early morning",
       "on waking",
       "wakes from sleep",
       "wakes him from sleep",
       "wakes her from sleep",
       "wakes at night",
       "woken from sleep",
       "vomiting in the morning",
       "morning vomiting",
       "projectile"
      ]
     },
     {
      "text": "New squint, or sight worse",
      "keywords": [
       "squint",
       "new squint",
       "double vision",
       "crossed eyes",
       "eyes crossed",
       "head tilt",
       "tilts head",
       "blurred vision",
       "vision loss"
      ]
     },
     {
      "text": "Unsteady or weak",
      "keywords": [
       "unsteady",
       "unsteady gait",
       "falls often",
       "falling often",
       "clumsy",
       "cannot walk straight",
       "staggering",
       "weakness of one side",
       "one sided weakness",
       "weakness"
      ]
     },
     {
      "text": "Getting worse over weeks",
      "keywords": ["getting worse", "worsening", "progressive", "increasing", "daily", "every day"]
     }
    ],
    "said": [
     {
      "words": [
       "squint",
       "new squint",
       "double vision",
       "crossed eyes",
       "eyes crossed",
       "head tilt",
       "tilts head",
       "blurred vision",
       "vision loss",
       "unsteady",
       "unsteady gait",
       "staggering",
       "morning headache",
       "vomiting in the morning",
       "worse in the morning"
      ],
      "add": 1.2
     }
    ],
    "people": [
     {"toM": 60, "add": 0.5}
    ],
    "days": [
     {"from": 14, "add": 0.6},
     {"to": 2, "add": -0.4}
    ]
   },
   {
    "id": "head-injury",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A blow or a fall",
      "keywords": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta"
      ]
     },
     {
      "text": "Vomiting, drowsy or passed out",
      "keywords": [
       "drowsy",
       "confused",
       "confusion",
       "sleepy",
       "lethargic",
       "unconscious",
       "altered sensorium",
       "not responding",
       "vomiting",
       "vomited",
       "passed out",
       "loss of consciousness",
       "blackout"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta"
      ],
      "add": 3
     }
    ]
   },
   {
    "id": "acute-sinusitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Thick nose discharge",
      "keywords": [
       "thick discharge",
       "yellow discharge",
       "green discharge",
       "yellow nasal discharge",
       "green nasal discharge",
       "purulent discharge",
       "blocked nose",
       "nasal discharge"
      ]
     },
     {
      "text": "Better, then worse again",
      "keywords": ["better then worse", "worse again", "got worse again"]
     },
     {
      "text": "Pain in the face, worse on bending",
      "keywords": ["facial pain", "face pain", "bending forward", "forehead pain", "cheek pain"]
     }
    ],
    "fromM": 48,
    "days": [
     {"from": 10, "to": 60, "add": 0.5}
    ],
    "said": [
     {
      "words": ["sinusitis", "thick discharge", "yellow nasal discharge", "green nasal discharge"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "glomerulonephritis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Puffy face, dark or little urine",
      "keywords": [
       "swelling of face",
       "facial swelling",
       "puffy face",
       "face swelling",
       "swollen face",
       "puffy eyes",
       "dark urine",
       "cola urine",
       "cola coloured urine",
       "red urine",
       "little urine",
       "less urine",
       "hypertension",
       "high bp"
      ]
     },
     {
      "text": "Sore throat or skin sores before",
      "keywords": ["sore throat", "skin sores", "skin infection", "boils", "scabies", "impetigo"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": [
       "swelling of face",
       "facial swelling",
       "puffy face",
       "face swelling",
       "swollen face",
       "puffy eyes",
       "dark urine",
       "cola urine",
       "cola coloured urine",
       "red urine",
       "little urine",
       "less urine",
       "hypertension",
       "high bp"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "eyesight",
    "tag": "Common",
    "clues": [
     {
      "text": "With reading or screens",
      "keywords": ["reading", "studying", "while studying", "screen", "mobile", "after school", "homework", "evening"]
     },
     {
      "text": "Cannot see the board",
      "keywords": [
       "cannot see the board",
       "cannot see board",
       "difficulty seeing board",
       "sits close to tv",
       "poor vision",
       "squeezes eyes",
       "glasses",
       "spectacles"
      ]
     }
    ],
    "fromM": 48,
    "said": [
     {
      "words": ["cannot see the board", "cannot see board", "difficulty seeing board", "sits close to tv", "poor vision"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "ear-infection",
    "tag": "Common",
    "clues": [
     {
      "text": "Ear pain",
      "keywords": ["ear pain", "earache", "ear ache", "ear discharge", "pulling ear"]
     }
    ]
   },
   {
    "id": "toothache",
    "tag": "Common",
    "clues": [
     {
      "text": "Tooth pain",
      "keywords": ["tooth pain", "toothache", "tooth ache", "dental", "swollen cheek", "gum swelling"]
     }
    ],
    "said": [
     {
      "words": ["tooth pain", "toothache", "tooth ache"],
      "add": 2
     }
    ]
   },
   {
    "id": "strep-pharyngitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Sore throat with fever",
      "keywords": ["sore throat", "throat pain", "pus on tonsils"]
     }
    ],
    "fromM": 24,
    "days": [
     {"from": 11, "add": -0.5}
    ]
   },
   {
    "id": "hydrocephalus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Has a shunt",
      "keywords": ["shunt", "vp shunt"]
     },
     {
      "text": "Large or growing head",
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
     }
    ],
    "said": [
     {
      "words": ["shunt", "vp shunt"],
      "add": 3
     }
    ]
   },
   {
    "id": "malaria",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever with shivering",
      "keywords": ["chills", "rigors", "shivering", "fever with chills"]
     },
     {
      "text": "Southern district or India",
      "keywords": ["samdrup jongkhar", "sarpang", "gelephu", "samtse", "phuentsholing", "india", "assam", "travel"]
     }
    ]
   },
   {
    "id": "dengue",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Fever, pain behind the eyes",
      "keywords": ["retro orbital", "pain behind eyes", "pain behind the eyes", "eye pain"]
     },
     {
      "text": "Body ache, rash or bleeding",
      "keywords": ["body ache", "bodyache", "joint pain", "rash", "bleeding", "gum bleeding"]
     }
    ],
    "fromM": 12
   },
   {
    "id": "scrub-typhus",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Fever for 5 days or more",
      "keywords": ["5 days", "6 days", "1 week", "7 days", "10 days"]
     },
     {
      "text": "Black scab, grass or forest",
      "keywords": ["eschar", "black scab", "tick", "grass", "forest", "farm", "cattle"]
     }
    ],
    "fromM": 12
   },
   {
    "id": "carbon-monoxide",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bukhari, charcoal or a heater in a closed room",
      "keywords": ["bukhari", "charcoal", "brazier", "heater", "stove", "generator", "closed room", "kerosene"]
     },
     {
      "text": "Others at home also ill",
      "keywords": [
       "others at home",
       "whole family",
       "family also",
       "others also",
       "roommate",
       "everyone at home",
       "also has headache",
       "also has a headache",
       "also have headache",
       "wife also",
       "husband also",
       "children also"
      ]
     },
     {
      "text": "Better outside",
      "keywords": ["better outside", "worse indoors"]
     }
    ],
    "said": [
     {
      "words": ["bukhari", "charcoal", "heater", "closed room"],
      "add": 2
     }
    ]
   },
   {
    "id": "neurocysticercosis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fits, well between",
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
       "febrile fit"
      ]
     },
     {
      "text": "Pork or tapeworm",
      "keywords": ["pork", "tapeworm", "pigs"]
     }
    ],
    "fromM": 36
   },
   {
    "id": "acute-mountain-sickness",
    "tag": "Common at altitude",
    "clues": [
     {
      "text": "Recent trip to high altitude",
      "keywords": [
       "altitude",
       "trek",
       "trekking",
       "laya",
       "lunana",
       "gasa",
       "merak",
       "sakteng",
       "chele la",
       "mountain",
       "high camp"
      ]
     },
     {
      "text": "Poor appetite, nausea, poor sleep or dizziness",
      "keywords": ["appetite", "nausea", "insomnia", "poor sleep", "dizzy", "dizziness"]
     }
    ],
    "said": [
     {
      "words": ["high altitude", "altitude", "trek", "trekking", "dochula", "laya", "lunana"],
      "add": 2
     }
    ]
   },
   {
    "id": "subarachnoid-haemorrhage",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sudden, worst ever",
      "keywords": [
       "sudden",
       "suddenly",
       "thunderclap",
       "worst headache",
       "worst ever",
       "worst of my life",
       "explosive",
       "instant"
      ]
     },
     {
      "text": "Collapse, a fit or vomiting at the start",
      "keywords": [
       "collapse",
       "collapsed",
       "fainted",
       "passed out",
       "loss of consciousness",
       "seizure",
       "had a fit",
       "fitting",
       "convulsion"
      ]
     },
     {
      "text": "Neck pain or stiffness",
      "keywords": ["neck pain", "neck stiffness", "stiff neck"]
     }
    ],
    "said": [
     {
      "words": ["worst ever", "worst headache", "thunderclap", "sudden severe"],
      "add": 2
     }
    ]
   },
   {
    "id": "medication-overuse-headache",
    "tag": "Common",
    "clues": [
     {
      "text": "Painkillers on most days",
      "keywords": [
       "painkiller",
       "painkillers",
       "analgesic",
       "analgesics",
       "codeine",
       "saridon",
       "combiflam",
       "ergotamine",
       "every day",
       "most days",
       "daily headache",
       "paracetamol daily",
       "daily paracetamol",
       "ibuprofen daily",
       "painkillers daily"
      ]
     }
    ],
    "fromM": 72,
    "days": [
     {"from": 28, "add": 0.8},
     {"to": 14, "add": -0.8}
    ]
   }
  ],
  "danger": [
   {
    "id": "meningitis",
    "ddx": "meningitis-encephalitis",
    "text": "Meningitis: fever, stiff neck, drowsy, vomiting"
   },
   {
    "id": "pressure",
    "ddx": "space-occupying-lesion",
    "text": "Brain tumour: on waking with vomiting, new squint, unsteady, getting worse"
   },
   {"id": "injury", "ddx": "head-injury", "text": "Head injury: ask in every child, and think of harm"},
   {"id": "bp", "ddx": "glomerulonephritis", "text": "High blood pressure: puffy face, dark urine; measure it"},
   {"id": "shunt", "ddx": "hydrocephalus", "text": "Blocked shunt: headache, vomiting or sleepy"},
   {"id": "bleed", "ddx": "subarachnoid-haemorrhage", "text": "Bleeding in the brain: sudden and the worst ever"}
  ],
  "course": [
   {"from": 0, "to": 6, "text": "most are part of a viral fever; look for meningitis and injury"},
   {"from": 7, "to": 27, "text": "a week or more: sinusitis, migraine, eyesight, BP; look at the fundi"},
   {
    "from": 28,
    "text": "over 4 weeks: well between attacks points to migraine or tension; steadily worse points to raised pressure"
   }
  ],
  "do": [
   {"text": "BP with a child's cuff, and temperature", "lead": true},
   {"text": "Walk heel to toe, finger to nose, eye movements, pupils", "lead": true},
   {"text": "Fundi: swollen discs mean referral today", "lead": true},
   {"text": "Sight of each eye; head size under 3 years; weight and height"},
   {"text": "A headache diary for 4 weeks when attacks come back"}
  ],
  "avoid": "Aspirin; codeine; painkillers on more than 2 days a week; a scan when everything is normal",
  "approach": [
   {
    "title": "When to scan (STG)",
    "points": [
     "Anything abnormal on examination of the nerves, gait, eyes or fundi",
     "Headache on waking or with vomiting, or getting steadily worse",
     "Pain at the back of the head",
     "Migraine without a family history",
     "Under 5 years, or a clear change in school work or behaviour"
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "title": "Home care",
    "points": [
     "Water, regular meals, 9 to 11 hours of sleep, less screen time, back to school early.",
     "Medicine at the start of the attack works best.",
     "Come back at once with vomiting on waking, drowsiness, a fit, a squint or unsteady walking."
    ],
    "sources": ["stg2024", "guide"]
   }
  ],
  "alsoConsider": "Also consider: anaemia, low sugar from missed meals, enteric fever, leptospirosis, sleep apnoea from large adenoids, idiopathic intracranial hypertension, a brain abscess (ear infection or blue heart disease), lead, and absence of sleep.",
  "moreWords": [
   "holding head",
   "holds his head",
   "holds her head",
   "head hurts",
   "head injury",
   "fell on head",
   "hit head",
   "large head",
   "big head"
  ],
  "extraExam": [
   "general",
   "arms-bp",
   "growth",
   "head-scalp",
   "eyes",
   "fundi",
   "cns",
   "cranial",
   "gait",
   "neck-stiff",
   "ears",
   "nose-sinuses",
   "mouth-ears",
   "skin"
  ]
 },
 "diarrhoea-vomiting": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "gastroenteritis",
    "tag": "Common",
    "clues": [
     {
      "text": "Others ill, or outside food",
      "keywords": [
       "others ill",
       "family ill",
       "siblings ill",
       "outside food",
       "picnic",
       "school",
       "friends ill",
       "unsafe water",
       "stream water"
      ]
     },
     {
      "text": "Fever or cramps",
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
       "cramps",
       "abdominal pain",
       "stomach pain"
      ]
     },
     {
      "text": "Bottle fed",
      "keywords": ["bottle", "bottle fed", "formula"]
     }
    ],
    "days": [
     {"to": 6, "add": 0.3},
     {"from": 14, "add": -1.2}
    ],
    "people": [
     {"toM": 60, "add": 0.3}
    ]
   },
   {
    "id": "dysentery",
    "tag": "Common",
    "clues": [
     {
      "text": "Blood or mucus in the stool",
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
      "text": "Small and often, with straining",
      "keywords": ["straining", "tenesmus", "small amounts", "frequent small"]
     }
    ],
    "days": [
     {"from": 14, "add": -0.8}
    ]
   },
   {
    "id": "amoebic-dysentery",
    "tag": "Common",
    "clues": [
     {
      "text": "No better on an antibiotic",
      "keywords": ["no better", "not improving", "not improved", "cotrimoxazole", "ciprofloxacin", "antibiotic"]
     },
     {
      "text": "Came on slowly, or comes back",
      "keywords": ["slowly", "gradual", "comes back", "recurrent", "on and off"]
     }
    ],
    "days": [
     {"from": 7, "add": 0.5}
    ]
   },
   {
    "id": "cholera",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Stools like rice water",
      "keywords": ["rice water", "rice watery", "rice water stool", "rice water stools", "large watery", "profuse"]
     },
     {
      "text": "Dry within hours",
      "keywords": ["leg cramps", "sunken eyes", "no urine", "not passing urine"]
     },
     {
      "text": "Others ill, or an outbreak",
      "keywords": ["outbreak", "others ill", "many ill", "india"]
     }
    ],
    "said": [
     {
      "words": ["rice water", "rice watery", "rice water stool", "rice water stools", "cholera"],
      "add": 3
     }
    ],
    "fromM": 24
   },
   {
    "id": "giardiasis",
    "tag": "Common",
    "clues": [
     {
      "text": "Greasy, foul stools",
      "keywords": ["greasy", "foul", "foul smelling", "floating", "pale stools", "bulky", "oily"]
     },
     {
      "text": "Wind and bloating",
      "keywords": ["bloating", "wind", "gas", "burping", "flatulence", "belching"]
     },
     {
      "text": "Stream water, or a crèche",
      "keywords": ["stream water", "unsafe water", "creche", "daycare", "tank water"]
     }
    ],
    "fromM": 6,
    "days": [
     {"from": 7, "add": 0.9},
     {"to": 3, "add": -0.4}
    ]
   },
   {
    "id": "worms",
    "tag": "Common",
    "clues": [
     {
      "text": "Worms seen, barefoot, or an itchy bottom",
      "keywords": ["worms", "worm", "barefoot", "itchy bottom", "anal itching", "itching anus"]
     }
    ],
    "fromM": 12,
    "days": [
     {"from": 14, "add": 0.3}
    ]
   },
   {
    "id": "toddler-diarrhoea",
    "tag": "Common",
    "clues": [
     {
      "text": "Well and growing",
      "keywords": ["playing", "active", "gaining weight", "growing well", "thriving", "well child", "eating well"]
     },
     {
      "text": "Bits of food in the stool",
      "keywords": ["undigested", "undigested food", "food in stool", "vegetables in stool"]
     },
     {
      "text": "Juice or sweet drinks",
      "keywords": ["juice", "sweet drinks", "frooti", "soft drinks"]
     }
    ],
    "fromM": 9,
    "toM": 66,
    "days": [
     {"from": 14, "add": 1.4},
     {"to": 7, "add": -1}
    ]
   },
   {
    "id": "lactose-intolerance",
    "tag": "Common",
    "clues": [
     {
      "text": "After milk",
      "keywords": ["after milk", "with milk", "milk"]
     },
     {
      "text": "After a bowel infection; frothy or sour stools",
      "keywords": ["after gastroenteritis", "frothy", "sour", "sore bottom", "nappy rash", "bloating"]
     }
    ],
    "days": [
     {"from": 7, "add": 0.6},
     {"to": 4, "add": -0.5}
    ]
   },
   {
    "id": "milk-allergy",
    "tag": "Common",
    "clues": [
     {
      "text": "Cow's milk or formula, with streaks of blood",
      "keywords": ["formula", "cow milk", "cows milk", "milk powder", "lactogen", "blood streaks", "streaks of blood"]
     },
     {
      "text": "Eczema or wheeze",
      "keywords": ["eczema", "wheeze", "atopy"]
     }
    ],
    "toM": 36,
    "days": [
     {"from": 7, "add": 0.5}
    ]
   },
   {
    "id": "constipation",
    "tag": "Common",
    "clues": [
     {
      "text": "Hard stools before, now leaking",
      "keywords": [
       "hard stool",
       "hard stools",
       "constipation",
       "constipated",
       "soiling",
       "leaking",
       "leaks",
       "stains underwear",
       "soils underwear"
      ]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": ["soiling", "hard stool", "hard stools", "constipation", "constipated", "stains underwear", "soils underwear"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "piles-fissure",
    "tag": "Common",
    "clues": [
     {
      "text": "Bright red, with pain on passing stool",
      "keywords": [
       "bright red",
       "fresh blood",
       "pain on passing stool",
       "painful defecation",
       "cries on passing stool",
       "on the paper"
      ]
     },
     {
      "text": "Hard stools",
      "keywords": ["hard stool", "hard stools", "constipation", "constipated"]
     }
    ],
    "said": [
     {
      "words": ["hard stool", "hard stools", "pain on passing stool", "painful defecation", "cries on passing stool"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "medicine-gut-upset",
    "tag": "Common",
    "clues": [
     {
      "text": "Antibiotic, iron or zinc",
      "keywords": [
       "antibiotic",
       "antibiotics",
       "amoxicillin",
       "iron syrup",
       "zinc",
       "after medicine",
       "after taking medicine",
       "cotrimoxazole"
      ]
     }
    ],
    "said": [
     {
      "words": ["after medicine", "after taking medicine", "after antibiotic", "after antibiotics"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "intussusception",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Screaming in bouts, pale between",
      "keywords": [
       "screaming",
       "screams",
       "bouts of crying",
       "crying in bouts",
       "crying on and off",
       "cries on and off",
       "drawing up legs",
       "draws up legs",
       "drawing up the legs",
       "draws up the legs",
       "pulls up legs",
       "pulling up legs",
       "knees drawn up",
       "legs drawn up"
      ]
     },
     {
      "text": "Blood like red jelly",
      "keywords": [
       "red jelly",
       "currant jelly",
       "jelly stool",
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
      "text": "Drowsy or limp",
      "keywords": ["drowsy", "lethargic", "limp", "pale"]
     }
    ],
    "people": [
     {"fromM": 3, "toM": 24, "add": 0.7},
     {"fromM": 72, "add": -0.6}
    ],
    "said": [
     {
      "words": [
       "screaming",
       "screams",
       "bouts of crying",
       "crying in bouts",
       "crying on and off",
       "cries on and off",
       "drawing up legs",
       "draws up legs",
       "drawing up the legs",
       "draws up the legs",
       "pulls up legs",
       "pulling up legs",
       "knees drawn up",
       "legs drawn up",
       "red jelly",
       "currant jelly",
       "jelly stool"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "appendicitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pain first, then vomiting",
      "keywords": ["abdominal pain", "stomach pain", "belly pain", "pain first"]
     },
     {
      "text": "Right lower side, or worse on walking",
      "keywords": ["right lower", "rif", "right iliac", "right side", "worse on walking", "walks bent", "cannot jump"]
     },
     {
      "text": "No appetite",
      "keywords": ["no appetite", "not eating", "loss of appetite"]
     }
    ],
    "fromM": 24,
    "days": [
     {"from": 7, "add": -0.6}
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
      "text": "Severe pain or swollen belly",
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
       "belly swollen",
       "severe abdominal pain",
       "severe pain"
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
      "add": 2.2
     }
    ]
   },
   {
    "id": "bowel-obstruction",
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
      "text": "Swollen belly, no stool or wind",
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
       "belly swollen",
       "no stool",
       "not passed stool",
       "no flatus",
       "not passing stool"
      ]
     },
     {
      "text": "Operation before, or a lump",
      "keywords": [
       "operation",
       "surgery",
       "scar",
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
      "add": 1.4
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
      "add": 3
     }
    ]
   },
   {
    "id": "dka",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Thirst and much urine, or bed-wetting again",
      "keywords": [
       "polyuria",
       "passing a lot of urine",
       "drinking a lot",
       "excessive thirst",
       "very thirsty",
       "thirst",
       "bed wetting",
       "diabetes",
       "diabetic",
       "fast breathing",
       "deep breathing"
      ]
     },
     {
      "text": "Losing weight, tired",
      "keywords": [
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing",
       "tired",
       "weak"
      ]
     },
     {
      "text": "Drowsy, or deep fast breathing",
      "keywords": ["drowsy", "fast breathing", "deep breathing", "sighing"]
     }
    ],
    "said": [
     {
      "words": [
       "polyuria",
       "passing a lot of urine",
       "drinking a lot",
       "excessive thirst",
       "bed wetting",
       "diabetes",
       "diabetic",
       "deep breathing"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "meningitis-encephalitis",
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
      "text": "Headache or stiff neck",
      "keywords": ["headache", "stiff neck", "neck stiffness", "photophobia"]
     },
     {
      "text": "Drowsy or fits",
      "keywords": [
       "drowsy",
       "confused",
       "confusion",
       "sleepy",
       "lethargic",
       "unconscious",
       "altered sensorium",
       "not responding",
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
      "words": ["stiff neck", "neck stiffness", "photophobia"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "space-occupying-lesion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "On waking, with headache",
      "keywords": [
       "worse in the morning",
       "worse in morning",
       "morning headache",
       "early morning",
       "on waking",
       "wakes from sleep",
       "wakes him from sleep",
       "wakes her from sleep",
       "wakes at night",
       "woken from sleep",
       "vomiting in the morning",
       "morning vomiting",
       "projectile",
       "headache"
      ]
     },
     {
      "text": "Unsteady, or a new squint",
      "keywords": [
       "squint",
       "new squint",
       "double vision",
       "crossed eyes",
       "eyes crossed",
       "head tilt",
       "tilts head",
       "blurred vision",
       "vision loss",
       "unsteady",
       "unsteady gait",
       "falls often",
       "falling often",
       "clumsy",
       "cannot walk straight",
       "staggering",
       "weakness of one side",
       "one sided weakness",
       "weakness"
      ]
     }
    ],
    "days": [
     {"from": 14, "add": 0.8},
     {"to": 3, "add": -0.3}
    ],
    "said": [
     {
      "words": [
       "squint",
       "new squint",
       "double vision",
       "crossed eyes",
       "eyes crossed",
       "head tilt",
       "tilts head",
       "blurred vision",
       "vision loss",
       "unsteady",
       "unsteady gait",
       "staggering",
       "morning vomiting",
       "vomiting in the morning",
       "worse in the morning"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "head-injury",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A blow or a fall",
      "keywords": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta"
      ]
     },
     {
      "text": "Drowsy or passed out",
      "keywords": [
       "drowsy",
       "confused",
       "confusion",
       "sleepy",
       "lethargic",
       "unconscious",
       "altered sensorium",
       "not responding",
       "passed out",
       "loss of consciousness"
      ]
     }
    ],
    "said": [
     {
      "words": ["head injury", "hit head", "fell on head", "fall", "fell"],
      "add": 2.5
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
      "text": "Pain or smell of the urine",
      "keywords": [
       "dysuria",
       "burning urine",
       "smelly urine",
       "cries on passing urine",
       "frequent urination",
       "pain on passing urine"
      ]
     }
    ],
    "people": [
     {"toM": 24, "add": 0.3}
    ],
    "said": [
     {
      "words": ["dysuria", "burning urine", "smelly urine", "cries on passing urine", "pain on passing urine"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "ear-infection",
    "tag": "Common",
    "clues": [
     {
      "text": "Ear pain, or a cold",
      "keywords": ["ear pain", "earache", "ear discharge", "pulling ear", "runny nose"]
     }
    ],
    "people": [
     {"toM": 36, "add": 0.2}
    ]
   },
   {
    "id": "pneumonia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cough or fast breathing",
      "keywords": ["cough", "fast breathing", "difficulty breathing", "chest indrawing", "indrawing"]
     }
    ]
   },
   {
    "id": "pertussis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Vomits after bouts of cough",
      "keywords": [
       "vomiting after cough",
       "vomits after cough",
       "vomiting after coughing",
       "vomits after coughing",
       "whoop",
       "bouts of cough"
      ]
     }
    ],
    "said": [
     {
      "words": ["vomiting after cough", "vomits after cough", "vomiting after coughing", "vomits after coughing", "whoop"],
      "add": 3
     }
    ]
   },
   {
    "id": "strep-pharyngitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Sore throat with fever",
      "keywords": ["sore throat", "throat pain"]
     }
    ],
    "fromM": 24
   },
   {
    "id": "acute-hepatitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Yellow eyes or dark urine",
      "keywords": ["jaundice", "yellow eyes", "yellow urine", "dark urine", "yellowish eyes"]
     },
     {
      "text": "No appetite, tired",
      "keywords": ["no appetite", "loss of appetite", "tired", "weak"]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": ["jaundice", "yellow eyes", "yellowish eyes", "dark urine"],
      "add": 2
     }
    ]
   },
   {
    "id": "poisoning",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Medicine, mushroom, plant, pesticide or kerosene",
      "keywords": [
       "poison",
       "poisoning",
       "pesticide",
       "insecticide",
       "kerosene",
       "mushroom",
       "mushrooms",
       "tablets",
       "ate medicine",
       "drank",
       "wild plant",
       "wild honey",
       "rat poison",
       "ingestion"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "poison",
       "poisoning",
       "pesticide",
       "insecticide",
       "kerosene",
       "mushroom",
       "mushrooms",
       "wild plant",
       "wild honey",
       "rat poison"
      ],
      "add": 3
     }
    ],
    "people": [
     {"fromM": 12, "toM": 60, "add": 0.3}
    ]
   },
   {
    "id": "swallowed-object",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Something swallowed",
      "keywords": ["swallowed a", "swallowed coin", "coin", "battery", "magnet", "magnets", "foreign body"]
     }
    ],
    "said": [
     {
      "words": ["swallowed a", "swallowed coin", "coin", "battery", "button battery", "magnet", "magnets"],
      "add": 2.5
     }
    ]
   },
   {
    "id": "migraine",
    "tag": "Common",
    "clues": [
     {
      "text": "Headache with it",
      "keywords": ["headache", "head ache", "throbbing"]
     },
     {
      "text": "Attacks, well between",
      "keywords": ["attacks", "recurrent", "on and off", "similar episodes", "every month"]
     }
    ],
    "fromM": 36,
    "days": [
     {"from": 14, "add": 0.3}
    ]
   },
   {
    "id": "cyclical-vomiting",
    "tag": "Common",
    "clues": [
     {
      "text": "The same attack, weeks apart",
      "keywords": ["similar episodes", "every month", "again and again", "recurrent", "attacks", "episodes", "cyclical"]
     },
     {
      "text": "Well between",
      "keywords": ["well between", "normal between", "fine between"]
     },
     {
      "text": "Migraine in the family",
      "keywords": ["migraine", "mother has migraine"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": ["cyclical", "similar episodes", "every month", "well between"],
      "add": 1
     }
    ]
   },
   {
    "id": "motion-sickness",
    "tag": "Common",
    "clues": [
     {
      "text": "In a car or bus",
      "keywords": ["car", "bus", "travelling", "while travelling", "in vehicle", "journey"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": [
       "in car",
       "in bus",
       "in the car",
       "in the bus",
       "while travelling",
       "in vehicle",
       "motion sickness",
       "travel sickness",
       "car sickness"
      ],
      "add": 3
     }
    ]
   },
   {
    "id": "enteric-fever",
    "tag": "Common",
    "clues": [
     {
      "text": "Fever for days",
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
      "text": "Unsafe water or outside food",
      "keywords": ["unsafe water", "outside food", "stream water"]
     }
    ],
    "fromM": 12,
    "days": [
     {"from": 5, "to": 28, "add": 0.5},
     {"to": 3, "add": -0.4}
    ]
   },
   {
    "id": "malaria",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever with shivering",
      "keywords": ["chills", "rigors", "shivering"]
     },
     {
      "text": "Southern district or India",
      "keywords": ["samdrup jongkhar", "sarpang", "gelephu", "samtse", "phuentsholing", "india", "assam", "travel"]
     }
    ]
   },
   {
    "id": "dengue",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Fever, then belly pain or bleeding",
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
      "text": "Body ache or rash",
      "keywords": ["body ache", "bodyache", "rash", "bleeding", "gum bleeding"]
     }
    ],
    "fromM": 12
   },
   {
    "id": "gastritis-ulcer",
    "tag": "Common",
    "clues": [
     {
      "text": "Burning in the upper belly",
      "keywords": ["burning", "epigastric", "epigastrium", "upper abdomen", "after spicy", "hunger pain"]
     },
     {
      "text": "Black stool, blood vomited, or ibuprofen",
      "keywords": ["black stool", "vomiting blood", "blood in vomit", "haematemesis", "ibuprofen", "painkillers"]
     }
    ],
    "fromM": 36
   },
   {
    "id": "hus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pale, little urine or puffy",
      "keywords": [
       "pale",
       "pallor",
       "little urine",
       "less urine",
       "no urine",
       "not passing urine",
       "puffy face",
       "facial swelling"
      ]
     },
     {
      "text": "Bloody stools a week before",
      "keywords": [
       "blood in stool",
       "blood in stools",
       "blood in the stool",
       "bloody stool",
       "bloody stools",
       "blood and mucus",
       "mucus in stool",
       "bloody diarrhoea",
       "bloody diarrhea",
       "dysentery"
      ]
     },
     {
      "text": "Bruises or red spots",
      "keywords": ["bruises", "bruising", "red spots", "petechiae"]
     }
    ],
    "days": [
     {"from": 4, "to": 21, "add": 0.4}
    ],
    "said": [
     {
      "words": ["pale", "pallor", "bruises", "bruising", "puffy face"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "hsp",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Raised purple spots on the legs",
      "keywords": ["purple spots", "purpura", "rash on legs", "rash on legs and buttocks", "rash on buttocks"]
     },
     {
      "text": "Sore joints or belly pain",
      "keywords": ["joint pain", "ankle pain", "knee pain", "abdominal pain", "stomach pain"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": ["purple spots", "purpura", "rash on legs", "rash on legs and buttocks"],
      "add": 2
     }
    ]
   },
   {
    "id": "malabsorption",
    "tag": "Common",
    "clues": [
     {
      "text": "Pale bulky stools",
      "keywords": ["bulky", "pale stools", "greasy", "foul"]
     },
     {
      "text": "Not growing, swollen belly",
      "keywords": [
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing",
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
      "text": "After wheat, or chest infections as well",
      "keywords": ["wheat", "repeated chest infection", "repeated pneumonia", "recurrent pneumonia"]
     }
    ],
    "fromM": 6,
    "days": [
     {"from": 28, "add": 1.2},
     {"to": 14, "add": -0.5}
    ]
   },
   {
    "id": "inflammatory-bowel-disease",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Blood for weeks",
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
      "text": "At night, or losing weight",
      "keywords": [
       "at night",
       "night time",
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
      "text": "Joints, mouth ulcers or sores at the anus",
      "keywords": ["joint pain", "mouth ulcers", "perianal", "anal fistula", "red eyes"]
     }
    ],
    "fromM": 48,
    "days": [
     {"from": 28, "add": 1.6},
     {"to": 14, "add": -0.4}
    ]
   },
   {
    "id": "hiv-diarrhoea",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "HIV in the child or mother",
      "keywords": ["hiv", "art", "positive mother"]
     },
     {
      "text": "Thrush, poor growth",
      "keywords": [
       "thrush",
       "oral thrush",
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing"
      ]
     }
    ],
    "days": [
     {"from": 14, "add": 0.5}
    ],
    "said": [
     {
      "words": ["hiv"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "abdominal-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Losing weight, evening fever",
      "keywords": [
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing",
       "evening fever",
       "night sweats"
      ]
     },
     {
      "text": "TB contact, or a swollen belly",
      "keywords": [
       "tb contact",
       "contact with tb",
       "father has tb",
       "mother has tb",
       "tb in family",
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
    "fromM": 12,
    "days": [
     {"from": 14, "add": 0.8},
     {"to": 7, "add": -0.3}
    ]
   }
  ],
  "danger": [
   {
    "id": "dry",
    "ddx": "gastroenteritis",
    "text": "Severe dehydration: drowsy, sunken eyes, skin pinch over 2 seconds, cannot drink"
   },
   {"id": "green", "ddx": "volvulus", "text": "Blocked or twisted bowel: green vomit, swollen belly"},
   {
    "id": "intussusception",
    "ddx": "intussusception",
    "text": "Intussusception: 3 months to 2 years, screams in bouts, pale, blood like jelly"
   },
   {
    "id": "appendix",
    "ddx": "appendicitis",
    "text": "Appendicitis: pain came first, will not jump; loose stools do not exclude it"
   },
   {
    "id": "dka",
    "ddx": "dka",
    "text": "Diabetes: vomiting with thirst, much urine or deep breathing; check the sugar"
   },
   {
    "id": "brain",
    "ddx": "space-occupying-lesion",
    "text": "Meningitis or raised pressure: vomiting without loose stools, headache, drowsy"
   },
   {"id": "hus", "ddx": "hus", "minDays": 3, "text": "HUS: pale with little urine a week after bloody stools"}
  ],
  "course": [
   {"from": 0, "to": 13, "text": "most are viral: vomiting stops in 1 to 2 days, loose stools within 7"},
   {
    "from": 14,
    "text": "14 days or more is persistent diarrhoea: weigh, stool test, HIV test, treat dehydration first; refer if dry or thin"
   }
  ],
  "do": [
   {
    "text": "Look at the child, the eyes, the drinking and the skin pinch: no, some or severe dehydration",
    "lead": true
   },
   {"text": "Weigh: fluids and zinc go by weight and age", "lead": true},
   {
    "text": "Vomiting without loose stools is not gastroenteritis until urine, sugar, ears, chest, neck and belly are clear",
    "lead": true
   },
   {"text": "Undress: groins, testes, purple spots"},
   {"text": "RBS when drowsy or breathing deeply"}
  ],
  "avoid": [
   {"text": "Loperamide and other medicines that stop the stool"},
   {"text": "Antibiotics for watery diarrhoea"},
   {"text": "Juice, sweet drinks and starving the child"}
  ],
  "approach": [
   {
    "title": "How dry? (IMNCI)",
    "points": [
     "Two of these are severe: drowsy, sunken eyes, cannot drink, skin pinch over 2 seconds: plan C, drip now.",
     "Two of these are some: restless, sunken eyes, drinks eagerly, slow skin pinch: plan B, ORS 75 mL/kg over 4 hours in the clinic.",
     "Neither: plan A, more fluids and food at home, and zinc for 14 days."
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "title": "Blood in the stool",
    "points": [
     "With fever or an ill child: dysentery, treat for 3 days and look again after 3 days.",
     "Under 2 years with screaming in bouts: intussusception, not dysentery.",
     "Bright red on a hard stool: a split at the anus."
    ],
    "sources": ["imnci2025", "guide"]
   },
   {
    "title": "Home care",
    "points": [
     "ORS by spoon or cup, one spoon every 1 to 2 minutes; after vomiting wait 10 minutes, then slower.",
     "Go on with the breast and usual food, one more meal a day for 2 weeks.",
     "Come back at once if the child cannot drink, gets worse, has a fever or passes blood; otherwise in 5 days if no better."
    ],
    "sources": ["imnci2025"]
   }
  ],
  "alsoConsider": "Also consider: rotavirus vaccine reaction, food allergy, kidney failure, an adrenal crisis (weak, dark skin folds), inborn errors in a small child who is ill on fasting, a Meckel pouch or polyp (much painless blood), pregnancy in an older girl, and vomiting brought on by the child or the carer.",
  "moreWords": [
   "loose motions",
   "vomiting after food",
   "vomiting after feeds",
   "spits up",
   "green vomit",
   "vomiting green",
   "not keeping anything down",
   "vomits everything",
   "blood in stool",
   "soiling"
  ],
  "extraExam": [
   "general",
   "hydration",
   "growth",
   "abdomen",
   "hernia-scars",
   "rectal",
   "mouth-ears",
   "ears",
   "chest",
   "skin",
   "neck-stiff",
   "testes"
  ],
  "siteDdx": {
   "loose": [
    {"id": "gastroenteritis", "weight": 3.4},
    {"id": "giardiasis", "weight": 1.4},
    {"id": "medicine-gut-upset", "weight": 1.2},
    {"id": "toddler-diarrhoea", "weight": 1.3},
    {"id": "dysentery", "weight": 0.8},
    {"id": "lactose-intolerance", "weight": 1.0},
    {"id": "worms", "weight": 0.8},
    {"id": "milk-allergy", "weight": 0.8},
    {"id": "constipation", "weight": 0.8},
    {"id": "uti", "weight": 0.7},
    {"id": "ear-infection", "weight": 0.6},
    {"id": "cholera", "weight": 0.8},
    {"id": "appendicitis", "weight": 0.6},
    {"id": "malabsorption", "weight": 0.6},
    {"id": "inflammatory-bowel-disease", "weight": 0.5},
    {"id": "amoebic-dysentery", "weight": 0.4},
    {"id": "enteric-fever", "weight": 0.6},
    {"id": "intussusception", "weight": 0.5},
    {"id": "hiv-diarrhoea", "weight": 0.5},
    {"id": "abdominal-tb", "weight": 0.4},
    {"id": "malaria", "weight": 0.4},
    {"id": "dengue", "weight": 0.4},
    {"id": "poisoning", "weight": 0.3},
    {"id": "hus", "weight": 0.3},
    {"id": "pneumonia", "weight": 0.4}
   ],
   "vomit": [
    {"id": "gastroenteritis", "weight": 2.4},
    {"id": "uti", "weight": 1.6},
    {"id": "appendicitis", "weight": 1.4},
    {"id": "strep-pharyngitis", "weight": 1.1},
    {"id": "meningitis-encephalitis", "weight": 1.2},
    {"id": "dka", "weight": 1.3},
    {"id": "intussusception", "weight": 1.2},
    {"id": "volvulus", "weight": 1.1},
    {"id": "bowel-obstruction", "weight": 1.0},
    {"id": "space-occupying-lesion", "weight": 1.0},
    {"id": "head-injury", "weight": 0.8},
    {"id": "pertussis", "weight": 0.7},
    {"id": "pneumonia", "weight": 0.9},
    {"id": "ear-infection", "weight": 1.0},
    {"id": "poisoning", "weight": 0.9},
    {"id": "migraine", "weight": 0.8},
    {"id": "cyclical-vomiting", "weight": 0.8},
    {"id": "motion-sickness", "weight": 0.7},
    {"id": "stuck-hernia", "weight": 0.9},
    {"id": "acute-hepatitis", "weight": 0.8},
    {"id": "gastritis-ulcer", "weight": 0.7},
    {"id": "swallowed-object", "weight": 0.6},
    {"id": "medicine-gut-upset", "weight": 0.7},
    {"id": "milk-allergy", "weight": 0.5},
    {"id": "constipation", "weight": 0.6},
    {"id": "dengue", "weight": 0.5},
    {"id": "malaria", "weight": 0.5},
    {"id": "enteric-fever", "weight": 0.4}
   ],
   "both": [
    {"id": "gastroenteritis", "weight": 3.8},
    {"id": "dysentery", "weight": 0.8},
    {"id": "uti", "weight": 0.9},
    {"id": "appendicitis", "weight": 0.9},
    {"id": "intussusception", "weight": 0.8},
    {"id": "cholera", "weight": 0.8},
    {"id": "dka", "weight": 0.7},
    {"id": "meningitis-encephalitis", "weight": 0.7},
    {"id": "poisoning", "weight": 0.7},
    {"id": "medicine-gut-upset", "weight": 0.8},
    {"id": "milk-allergy", "weight": 0.7},
    {"id": "ear-infection", "weight": 0.6},
    {"id": "volvulus", "weight": 0.6},
    {"id": "strep-pharyngitis", "weight": 0.4},
    {"id": "pneumonia", "weight": 0.5},
    {"id": "malaria", "weight": 0.5},
    {"id": "dengue", "weight": 0.5},
    {"id": "enteric-fever", "weight": 0.5},
    {"id": "giardiasis", "weight": 0.5},
    {"id": "acute-hepatitis", "weight": 0.4},
    {"id": "bowel-obstruction", "weight": 0.4},
    {"id": "hus", "weight": 0.3}
   ],
   "loose-blood": [
    {"id": "dysentery", "weight": 3.4},
    {"id": "intussusception", "weight": 1.6},
    {"id": "amoebic-dysentery", "weight": 1.3},
    {"id": "milk-allergy", "weight": 1.2},
    {"id": "gastroenteritis", "weight": 1.2},
    {"id": "inflammatory-bowel-disease", "weight": 1.0},
    {"id": "hus", "weight": 1.3},
    {"id": "hsp", "weight": 0.7},
    {"id": "piles-fissure", "weight": 0.6},
    {"id": "medicine-gut-upset", "weight": 0.4},
    {"id": "worms", "weight": 0.4},
    {"id": "abdominal-tb", "weight": 0.3},
    {"id": "volvulus", "weight": 0.4}
   ],
   "blood": [
    {"id": "piles-fissure", "weight": 2.6},
    {"id": "dysentery", "weight": 1.8},
    {"id": "intussusception", "weight": 1.7},
    {"id": "milk-allergy", "weight": 1.2},
    {"id": "constipation", "weight": 1.0},
    {"id": "inflammatory-bowel-disease", "weight": 0.9},
    {"id": "hsp", "weight": 0.8},
    {"id": "amoebic-dysentery", "weight": 0.6},
    {"id": "hus", "weight": 0.6},
    {"id": "worms", "weight": 0.4},
    {"id": "gastritis-ulcer", "weight": 0.5},
    {"id": "volvulus", "weight": 0.5}
   ]
  }
 },
 "urine-symptoms": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "uti",
    "tag": "Common",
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
      "text": "Pain low in the belly, or vomiting",
      "keywords": ["lower abdominal pain", "suprapubic", "abdominal pain", "vomiting", "belly pain"]
     },
     {
      "text": "Smelly or cloudy urine, or the same before",
      "keywords": ["smelly urine", "foul smelling urine", "cloudy urine", "pus cells", "recurrent", "uti before", "same before"]
     }
    ],
    "people": [
     {"toM": 24, "add": 0.4}
    ]
   },
   {
    "id": "vaginitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Discharge, itching or redness",
      "keywords": ["discharge", "itching", "itchy", "redness", "vulval itching", "itching private part", "soreness"]
     },
     {
      "text": "Burning on the outside",
      "keywords": ["burning outside", "sore vulva", "sore private part", "external burning"]
     },
     {
      "text": "Soap, tight pants, threadworms",
      "keywords": ["soap", "bubble bath", "tight pants", "threadworm", "worms", "anal itching", "itching at night"]
     }
    ],
    "who": "f",
    "people": [
     {"fromM": 24, "toM": 120, "add": 0.5}
    ]
   },
   {
    "id": "balanitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Red, sore or pus under the foreskin",
      "keywords": [
       "red foreskin",
       "pus from foreskin",
       "pus under foreskin",
       "swollen foreskin",
       "sore foreskin",
       "swelling of penis",
       "penile swelling",
       "redness of penis",
       "glans"
      ]
     },
     {
      "text": "Ballooning, or does not go back",
      "keywords": [
       "ballooning",
       "foreskin does not go back",
       "foreskin not retractable",
       "tight foreskin",
       "phimosis",
       "foreskin"
      ]
     }
    ],
    "who": "m",
    "said": [
     {
      "words": [
       "red foreskin",
       "pus from foreskin",
       "swollen foreskin",
       "sore foreskin",
       "swelling of penis",
       "penile swelling",
       "foreskin",
       "phimosis",
       "ballooning",
       "glans",
       "balanitis"
      ],
      "add": 1.8
     }
    ]
   },
   {
    "id": "bed-wetting",
    "tag": "Common",
    "clues": [
     {
      "text": "Wet at night, or by day",
      "keywords": [
       "bed wetting",
       "bedwetting",
       "wets bed",
       "wets the bed",
       "wetting bed",
       "wetting the bed",
       "enuresis",
       "nocturnal enuresis",
       "wets pants",
       "wets clothes",
       "day time wetting",
       "daytime wetting"
      ]
     },
     {
      "text": "Never dry, or others in the family",
      "keywords": ["never dry", "father had", "family history", "since birth", "primary"]
     },
     {
      "text": "Worry, a new school or baby",
      "keywords": ["new school", "new baby", "stress", "worry", "separation"]
     }
    ],
    "fromM": 48,
    "said": [
     {
      "words": [
       "bed wetting",
       "bedwetting",
       "wets bed",
       "wets the bed",
       "wetting bed",
       "wetting the bed",
       "enuresis",
       "nocturnal enuresis",
       "wets pants",
       "wets clothes",
       "day time wetting",
       "daytime wetting"
      ],
      "add": 3
     }
    ]
   },
   {
    "id": "constipation",
    "tag": "Common",
    "clues": [
     {
      "text": "Hard or rare stools",
      "keywords": ["constipation", "constipated", "hard stool", "hard stools", "soiling", "not passing stool"]
     }
    ]
   },
   {
    "id": "dka",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Thirst, or wet again after being dry",
      "keywords": [
       "polyuria",
       "passing a lot of urine",
       "drinking a lot",
       "excessive thirst",
       "very thirsty",
       "thirst",
       "bed wetting",
       "diabetes",
       "diabetic",
       "fast breathing",
       "deep breathing"
      ]
     },
     {
      "text": "Losing weight, tired",
      "keywords": [
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing",
       "tired",
       "weak"
      ]
     },
     {
      "text": "Vomiting or deep breathing",
      "keywords": ["vomiting", "deep breathing", "fast breathing", "drowsy"]
     }
    ],
    "said": [
     {
      "words": ["excessive thirst", "drinking a lot", "polydipsia", "diabetes", "diabetic", "weight loss", "losing weight"],
      "add": 2
     }
    ]
   },
   {
    "id": "pyelonephritis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever with shivering",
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
       "rigors",
       "chills"
      ]
     },
     {
      "text": "Loin or back pain",
      "keywords": ["loin pain", "flank pain", "back pain", "side pain"]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited"]
     }
    ]
   },
   {
    "id": "glomerulonephritis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Puffy face or little urine",
      "keywords": [
       "puffy face",
       "facial swelling",
       "swelling of face",
       "face swelling",
       "swollen face",
       "little urine",
       "less urine",
       "hypertension",
       "high bp"
      ]
     },
     {
      "text": "Cola or red urine",
      "keywords": [
       "cola urine",
       "cola coloured",
       "cola coloured urine",
       "red urine",
       "dark urine",
       "blood in urine",
       "haematuria"
      ]
     },
     {
      "text": "Sore throat or skin sores before",
      "keywords": ["sore throat", "skin sores", "skin infection", "boils", "scabies", "impetigo"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": [
       "puffy face",
       "facial swelling",
       "cola urine",
       "cola coloured",
       "cola coloured urine",
       "swelling of face",
       "face swelling"
      ],
      "add": 1.2
     }
    ]
   },
   {
    "id": "nephrotic",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Swollen face, belly, legs or scrotum",
      "keywords": [
       "puffy face",
       "puffy eyes",
       "facial swelling",
       "swelling of face",
       "swelling of legs",
       "leg swelling",
       "swollen legs",
       "abdominal distension",
       "whole body swelling",
       "swollen body",
       "generalised swelling"
      ]
     },
     {
      "text": "Foamy urine",
      "keywords": ["foamy", "frothy", "frothy urine", "foamy urine"]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": ["foamy", "frothy", "frothy urine", "foamy urine", "whole body swelling", "generalised swelling"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "kidney-stone",
    "tag": "Common",
    "clues": [
     {
      "text": "Loin to groin, in waves",
      "keywords": ["loin to groin", "colicky", "loin pain", "flank pain", "in waves"]
     },
     {
      "text": "Blood or a stone passed",
      "keywords": ["passed stone", "stone", "stones", "blood in urine"]
     }
    ],
    "fromM": 24
   },
   {
    "id": "urine-retention",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Full painful bladder",
      "keywords": ["full bladder", "bladder", "lower abdominal swelling", "unable to pass urine", "cannot pass urine"]
     },
     {
      "text": "Hard stools, or a sore vulva or foreskin",
      "keywords": ["constipation", "constipated", "sore", "hard stool"]
     },
     {
      "text": "Weak legs or back pain",
      "keywords": ["weak legs", "leg weakness", "back pain", "numb"]
     }
    ],
    "said": [
     {
      "words": ["unable to pass urine", "cannot pass urine", "urine retention", "retention"],
      "add": 1.5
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
      "text": "Since birth, or many infections",
      "keywords": ["since birth", "recurrent", "repeated uti", "not gaining weight"]
     }
    ],
    "who": "m",
    "people": [
     {"toM": 36, "add": 0.5}
    ],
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
      "add": 0.8
     }
    ]
   },
   {
    "id": "gastroenteritis",
    "tag": "Common",
    "clues": [
     {
      "text": "Loose stools, vomiting, not drinking",
      "keywords": ["loose stool", "loose stools", "diarrhoea", "diarrhea", "vomiting", "not drinking", "loose motion"]
     }
    ]
   },
   {
    "id": "coloured-urine",
    "tag": "Common",
    "clues": [
     {
      "text": "Beetroot, sweets, rifampicin or another medicine",
      "keywords": ["beetroot", "rifampicin", "att", "sweets", "after medicine", "after food"]
     },
     {
      "text": "Pale or yellow",
      "keywords": ["pale", "jaundice", "yellow", "yellow eyes"]
     },
     {
      "text": "Sore legs",
      "keywords": ["leg pain", "calf pain", "muscle pain"]
     }
    ]
   },
   {
    "id": "acute-hepatitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Yellow eyes",
      "keywords": ["yellow eyes", "jaundice", "yellowish eyes"]
     },
     {
      "text": "No appetite, tired, vomiting",
      "keywords": ["no appetite", "loss of appetite", "tired", "nausea", "vomiting"]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": ["yellow eyes", "jaundice", "yellowish eyes"],
      "add": 2
     }
    ]
   },
   {
    "id": "hsp",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Purple spots on the legs",
      "keywords": ["purple spots", "purpura", "rash on legs", "rash on buttocks", "rash on legs and buttocks"]
     },
     {
      "text": "Sore joints or belly pain",
      "keywords": ["joint pain", "abdominal pain", "knee pain", "ankle pain"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": ["purple spots", "purpura", "rash on legs", "rash on legs and buttocks"],
      "add": 2
     }
    ]
   },
   {
    "id": "hus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bloody stools a week before",
      "keywords": [
       "blood in stool",
       "blood in stools",
       "blood in the stool",
       "bloody stool",
       "bloody stools",
       "blood and mucus",
       "mucus in stool",
       "bloody diarrhoea",
       "dysentery"
      ]
     },
     {
      "text": "Pale",
      "keywords": ["pale", "pallor", "bruises"]
     }
    ],
    "said": [
     {
      "words": [
       "bloody diarrhoea",
       "dysentery",
       "blood in stool",
       "blood in stools",
       "blood in the stool",
       "bloody stool",
       "bloody stools",
       "blood and mucus",
       "mucus in stool"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "kidney-failure",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Little urine, swollen",
      "keywords": ["little urine", "less urine", "no urine", "swelling", "puffy face"]
     },
     {
      "text": "After loose stools, a bite or a medicine",
      "keywords": ["loose stools", "diarrhoea", "snake bite", "after medicine", "ibuprofen", "gentamicin"]
     },
     {
      "text": "Deep breathing or drowsy",
      "keywords": ["deep breathing", "fast breathing", "drowsy", "fits"]
     }
    ]
   },
   {
    "id": "abdominal-tumour",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A mass, or a growing belly",
      "keywords": ["abdominal mass", "lump in abdomen", "mass in abdomen", "lump in the abdomen", "growing belly"]
     },
     {
      "text": "Blood without pain",
      "keywords": ["painless", "without pain", "no pain"]
     }
    ],
    "toM": 120,
    "said": [
     {
      "words": ["abdominal mass", "lump in abdomen", "mass in abdomen", "lump in the abdomen"],
      "add": 2
     }
    ]
   },
   {
    "id": "leptospirosis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever, red or yellow eyes",
      "keywords": [
       "red eyes",
       "yellow eyes",
       "jaundice",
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
      "text": "Paddy, flood water, mud",
      "keywords": ["paddy", "flood", "flood water", "mud", "swimming", "river"]
     }
    ],
    "fromM": 24
   },
   {
    "id": "malaria",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever with shivering",
      "keywords": ["chills", "rigors", "shivering", "fever"]
     },
     {
      "text": "Southern district or India",
      "keywords": ["samdrup jongkhar", "sarpang", "gelephu", "samtse", "phuentsholing", "india", "assam", "travel"]
     }
    ]
   },
   {
    "id": "appendicitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Right lower side",
      "keywords": ["right lower", "right iliac", "rif", "right side"]
     },
     {
      "text": "Vomiting, not eating",
      "keywords": ["vomiting", "not eating", "no appetite"]
     }
    ],
    "fromM": 24
   },
   {
    "id": "testicular-torsion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sudden pain",
      "keywords": ["sudden", "suddenly", "since morning", "woke with pain"]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "nausea"]
     },
     {
      "text": "Testis high or swollen",
      "keywords": [
       "scrotal swelling",
       "swollen scrotum",
       "swelling of scrotum",
       "testicular pain",
       "testis pain",
       "scrotal pain",
       "pain in testis",
       "swollen testis"
      ]
     }
    ],
    "who": "m",
    "said": [
     {
      "words": ["painless", "no pain", "without pain", "not painful"],
      "add": -4
     }
    ]
   },
   {
    "id": "epididymo-orchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Swelling without pain, bigger by evening",
      "keywords": ["painless swelling", "no pain", "painless", "increases in evening", "bigger in evening"]
     },
     {
      "text": "Fever or burning urine",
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
       "dysuria",
       "burning urine"
      ]
     }
    ],
    "who": "m"
   },
   {
    "id": "stuck-hernia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Lump in the groin",
      "keywords": ["groin lump", "lump in groin", "groin swelling", "inguinal swelling", "hernia", "inguinal hernia"]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting"]
     }
    ],
    "who": "m",
    "said": [
     {
      "words": ["groin lump", "lump in groin", "groin swelling", "inguinal swelling", "hernia"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "worms",
    "tag": "Common",
    "clues": [
     {
      "text": "Itching at night, white threads",
      "keywords": ["itching at night", "anal itching", "itchy bottom", "worms", "threadworm", "white threads", "itching anus"]
     }
    ]
   },
   {
    "id": "genital-ulcer",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sores, blisters or warts",
      "keywords": [
       "genital sores",
       "genital ulcer",
       "genital ulcers",
       "sores on genitals",
       "genital warts",
       "blisters on genitals",
       "sores",
       "ulcer",
       "blisters",
       "warts"
      ]
     },
     {
      "text": "Something said, or afraid",
      "keywords": [
       "touched",
       "abuse",
       "abused",
       "sexual abuse",
       "assault",
       "bleeding from vagina",
       "sexually",
       "afraid",
       "fear"
      ]
     }
    ],
    "said": [
     {
      "words": ["genital sores", "genital ulcer", "genital warts", "blisters on genitals"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall astride, or a bruise or tear",
      "keywords": ["fall", "fell", "injury", "straddle", "bruise", "bruises", "bleeding from vagina", "tear"]
     },
     {
      "text": "Something said, afraid, or a changed story",
      "keywords": [
       "touched",
       "abuse",
       "abused",
       "sexual abuse",
       "assault",
       "bleeding from vagina",
       "sexually",
       "afraid",
       "behaviour change"
      ]
     }
    ],
    "said": [
     {
      "words": ["fall", "fell", "straddle", "sexual abuse", "abused", "assault", "touched"],
      "add": 2
     }
    ]
   }
  ],
  "danger": [
   {"id": "uti", "ddx": "uti", "text": "Kidney infection: fever without a cause under 2 years; test the urine"},
   {"id": "dka", "ddx": "dka", "text": "Diabetes: thirst, or wet again after being dry; RBS now"},
   {"id": "nephritis", "ddx": "glomerulonephritis", "text": "Nephritis: puffy face, cola urine; measure the BP"},
   {
    "id": "torsion",
    "ddx": "testicular-torsion",
    "who": "m",
    "text": "Testicular torsion: 6 hours to save the testis"
   },
   {"id": "valves", "ddx": "urethral-valves", "who": "m", "text": "Valves: a boy with a weak stream since birth"},
   {"id": "tumour", "ddx": "abdominal-tumour", "text": "Kidney tumour: a lump, or blood without pain"},
   {"id": "abuse", "ddx": "genital-ulcer", "text": "Abuse: sores, tears, or a story that does not fit"}
  ],
  "course": [
   {
    "from": 0,
    "text": "a child under 3 years cannot say it burns: look for fever, vomiting, crying on passing urine, and smell"
   }
  ],
  "do": [
   {"text": "Clean-catch urine, dipstick and microscopy, before any antibiotic", "lead": true},
   {"text": "BP with a child's cuff; look for a puffy face and swollen ankles", "lead": true},
   {"text": "Look at the genitals with the parent there; the belly for stool and bladder", "lead": true},
   {"text": "RBS with thirst, weight loss or new wetting"},
   {"text": "Low back and ankle jerks in wetting or retention"}
  ],
  "avoid": "A urine bag sample for culture; ciprofloxacin first; pulling the foreskin back",
  "approach": [
   {
    "title": "Bladder or kidney?",
    "points": [
     "Fever of 38 °C or more, vomiting or loin pain: the kidney. Treat for 7 to 14 days, and admit under 3 months or when vomiting.",
     "No fever, over 2 years: the bladder, 3 to 5 days.",
     "Every boy, every child under 2, and every second infection: ultrasound of the kidneys."
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "title": "Red or dark urine",
    "points": [
     "Cola colour with a puffy face and high BP: nephritis.",
     "Red with burning: infection. Red with no pain: feel for a mass, ultrasound.",
     "Dark with yellow eyes: hepatitis, or red cells breaking down."
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: hypercalciuria, a horseshoe or cystic kidney, schistosomiasis after travel, diabetes insipidus, drinking too much by habit, labial adhesions, urethral prolapse (a red ring that bleeds in a small girl), and lead or snake venom.",
  "moreWords": [
   "bed wetting",
   "bedwetting",
   "wets bed",
   "wets the bed",
   "wetting bed",
   "wetting the bed",
   "enuresis",
   "nocturnal enuresis",
   "wets pants",
   "wets clothes",
   "day time wetting",
   "daytime wetting",
   "cries on passing urine",
   "crying on passing urine",
   "crying while passing urine",
   "cries while passing urine",
   "smelly urine",
   "weak stream",
   "dribbling of urine",
   "foreskin",
   "phimosis",
   "itching private part",
   "sore private part",
   "scrotal swelling",
   "swelling of penis"
  ],
  "extraExam": [
   "general",
   "arms-bp",
   "growth",
   "abdomen",
   "loin",
   "penis",
   "testes",
   "vulva",
   "back",
   "face",
   "jvp-legs",
   "skin"
  ],
  "siteDdx": {
   "burn": [
    {"id": "uti", "weight": 3.0},
    {"id": "vaginitis", "weight": 2.2},
    {"id": "balanitis", "weight": 1.6},
    {"id": "constipation", "weight": 1.0},
    {"id": "pyelonephritis", "weight": 0.9},
    {"id": "worms", "weight": 0.7},
    {"id": "kidney-stone", "weight": 0.5},
    {"id": "appendicitis", "weight": 0.5},
    {"id": "genital-ulcer", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "freq": [
    {"id": "uti", "weight": 2.4},
    {"id": "constipation", "weight": 1.6},
    {"id": "dka", "weight": 1.6},
    {"id": "bed-wetting", "weight": 1.6},
    {"id": "vaginitis", "weight": 1.0},
    {"id": "kidney-stone", "weight": 0.4},
    {"id": "urethral-valves", "weight": 0.4}
   ],
   "lots": [
    {"id": "dka", "weight": 3.0},
    {"id": "bed-wetting", "weight": 1.4},
    {"id": "uti", "weight": 1.0},
    {"id": "kidney-failure", "weight": 0.5}
   ],
   "blood": [
    {"id": "uti", "weight": 2.2},
    {"id": "glomerulonephritis", "weight": 2.2},
    {"id": "kidney-stone", "weight": 1.2},
    {"id": "hsp", "weight": 0.8},
    {"id": "abdominal-tumour", "weight": 0.9},
    {"id": "coloured-urine", "weight": 1.0},
    {"id": "balanitis", "weight": 0.5},
    {"id": "injury-abuse", "weight": 0.5},
    {"id": "hus", "weight": 0.4}
   ],
   "dark": [
    {"id": "glomerulonephritis", "weight": 2.2},
    {"id": "gastroenteritis", "weight": 1.4},
    {"id": "acute-hepatitis", "weight": 1.6},
    {"id": "nephrotic", "weight": 1.4},
    {"id": "coloured-urine", "weight": 1.2},
    {"id": "hus", "weight": 0.5},
    {"id": "leptospirosis", "weight": 0.5},
    {"id": "malaria", "weight": 0.5},
    {"id": "hsp", "weight": 0.5}
   ],
   "flow": [
    {"id": "urethral-valves", "weight": 2.2},
    {"id": "urine-retention", "weight": 1.8},
    {"id": "constipation", "weight": 1.6},
    {"id": "uti", "weight": 1.2},
    {"id": "balanitis", "weight": 1.4},
    {"id": "vaginitis", "weight": 0.8}
   ],
   "little": [
    {"id": "gastroenteritis", "weight": 2.2},
    {"id": "urine-retention", "weight": 1.8},
    {"id": "glomerulonephritis", "weight": 1.4},
    {"id": "kidney-failure", "weight": 1.2},
    {"id": "nephrotic", "weight": 1.0},
    {"id": "hus", "weight": 0.8},
    {"id": "constipation", "weight": 0.6},
    {"id": "urethral-valves", "weight": 0.6}
   ],
   "discharge": [
    {"id": "vaginitis", "weight": 3.0},
    {"id": "balanitis", "weight": 2.0},
    {"id": "uti", "weight": 0.8},
    {"id": "genital-ulcer", "weight": 0.8},
    {"id": "injury-abuse", "weight": 0.8},
    {"id": "worms", "weight": 0.8}
   ],
   "sore": [
    {"id": "genital-ulcer", "weight": 2.6},
    {"id": "vaginitis", "weight": 1.2},
    {"id": "balanitis", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.2}
   ],
   "itch": [
    {"id": "vaginitis", "weight": 3.0},
    {"id": "worms", "weight": 2.2},
    {"id": "balanitis", "weight": 2.0},
    {"id": "uti", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "testis": [
    {"id": "testicular-torsion", "weight": 3.0},
    {"id": "epididymo-orchitis", "weight": 2.2},
    {"id": "stuck-hernia", "weight": 1.6},
    {"id": "hsp", "weight": 0.7},
    {"id": "nephrotic", "weight": 0.6},
    {"id": "kidney-stone", "weight": 0.3}
   ],
   "burn-freq": [
    {"id": "uti", "weight": 3.2},
    {"id": "vaginitis", "weight": 1.8},
    {"id": "constipation", "weight": 1.2},
    {"id": "balanitis", "weight": 1.2},
    {"id": "dka", "weight": 0.6},
    {"id": "pyelonephritis", "weight": 0.8},
    {"id": "bed-wetting", "weight": 0.4}
   ],
   "burn-blood": [
    {"id": "uti", "weight": 3.0},
    {"id": "kidney-stone", "weight": 1.4},
    {"id": "pyelonephritis", "weight": 0.9},
    {"id": "balanitis", "weight": 0.8},
    {"id": "injury-abuse", "weight": 0.6},
    {"id": "glomerulonephritis", "weight": 0.8}
   ],
   "burn-discharge": [
    {"id": "vaginitis", "weight": 3.0},
    {"id": "balanitis", "weight": 2.0},
    {"id": "uti", "weight": 1.4},
    {"id": "genital-ulcer", "weight": 0.8},
    {"id": "injury-abuse", "weight": 0.8}
   ]
  }
 },
 "back-pain": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "muscle-spine",
    "tag": "Common",
    "clues": [
     {
      "text": "After sport, a bag, loads or a small knock",
      "keywords": [
       "sport",
       "sports",
       "football",
       "playing",
       "heavy bag",
       "school bag",
       "carrying",
       "lifting",
       "long sitting",
       "after exercise"
      ]
     },
     {
      "text": "Better at rest, sleeps well",
      "keywords": ["better at rest", "better with rest", "relieved by rest", "sleeps well", "relieved with rest"]
     },
     {
      "text": "Plays as usual",
      "keywords": ["playing", "active", "plays normally"]
     }
    ],
    "fromM": 36,
    "people": [
     {"fromM": 120, "add": 0.6},
     {"toM": 59, "add": -1.2}
    ],
    "days": [
     {"from": 28, "add": -0.6}
    ],
    "said": [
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
      "add": -1.5
     }
    ]
   },
   {
    "id": "spondylolisthesis",
    "tag": "Common",
    "clues": [
     {
      "text": "Sport that bends the back",
      "keywords": ["gymnastics", "football", "dance", "dancing", "archery", "cricket", "volleyball", "wrestling"]
     },
     {
      "text": "Worse on bending back",
      "keywords": ["bending back", "bending backward", "leaning back", "arching", "worse on standing"]
     }
    ],
    "fromM": 84,
    "days": [
     {"from": 14, "add": 0.5}
    ]
   },
   {
    "id": "curved-spine",
    "tag": "Common",
    "clues": [
     {
      "text": "One shoulder higher, or a hump on one side",
      "keywords": [
       "curved",
       "curve",
       "curved back",
       "curved spine",
       "uneven shoulders",
       "one shoulder",
       "scoliosis",
       "bent spine",
       "round back",
       "hunch",
       "hunched"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "curved",
       "curve",
       "curved back",
       "curved spine",
       "uneven shoulders",
       "scoliosis",
       "bent spine",
       "round back",
       "hunched"
      ],
      "add": 2.5
     }
    ]
   },
   {
    "id": "spinal-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Evening fever or night sweats",
      "keywords": [
       "evening fever",
       "night sweat",
       "night sweats",
       "fever",
       "febrile",
       "rigors",
       "chills",
       "shivering",
       "high temperature"
      ]
     },
     {
      "text": "Weight loss",
      "keywords": ["weight loss", "lost weight", "losing weight", "loss of appetite"]
     },
     {
      "text": "TB before, or a contact",
      "keywords": ["tb", "tuberculosis", "tb contact", "contact with tb", "hiv", "plhiv"]
     },
     {
      "text": "Night pain, or a hump",
      "keywords": ["night pain", "pain at night", "worse at night", "hump", "gibbus", "kyphosis", "deformity"]
     }
    ],
    "days": [
     {"from": 21, "add": 1}
    ],
    "said": [
     {
      "words": ["hump", "gibbus", "tb contact", "father has tb", "mother has tb"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "spinal-infection",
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
      "text": "Will not sit, stand or bend",
      "keywords": [
       "refuses to walk",
       "refuses to sit",
       "not walking",
       "will not walk",
       "cannot sit",
       "stiff back",
       "cannot bend",
       "refuses to stand",
       "limping"
      ]
     },
     {
      "text": "A boil or skin sore, or raw milk",
      "keywords": ["boil", "boils", "skin infection", "wound", "raw milk", "yak", "cattle"]
     }
    ],
    "people": [
     {"toM": 60, "add": 0.8}
    ],
    "said": [
     {
      "words": ["refuses to walk", "refuses to sit", "will not walk", "stiff back", "refuses to stand"],
      "add": 1
     }
    ]
   },
   {
    "id": "spinal-cancer",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "At night, getting worse",
      "keywords": ["at night", "night pain", "wakes at night", "wakes from sleep", "getting worse", "worsening", "progressive"]
     },
     {
      "text": "Pale, tired, bruises, losing weight",
      "keywords": [
       "pale",
       "pallor",
       "tired",
       "bruises",
       "bleeding gums",
       "no appetite",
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
      "text": "A mass in the belly",
      "keywords": ["abdominal mass", "lump in abdomen", "mass in abdomen"]
     }
    ],
    "days": [
     {"from": 14, "add": 0.7}
    ],
    "people": [
     {"toM": 60, "add": 0.6}
    ]
   },
   {
    "id": "leukaemia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pale, bruises or bleeding",
      "keywords": ["pale", "pallor", "bruises", "bruising", "gum bleeding", "bleeding gums", "petechiae"]
     },
     {
      "text": "Fever, or bone pain at night",
      "keywords": ["bone pain", "leg pain", "night pain", "fever"]
     }
    ],
    "days": [
     {"from": 10, "add": 0.4}
    ]
   },
   {
    "id": "cauda-equina",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Weak legs, or wet and soiled again",
      "keywords": [
       "weak legs",
       "leg weakness",
       "weakness of legs",
       "weakness of both legs",
       "cannot walk",
       "unable to walk",
       "not walking",
       "numb legs",
       "numbness",
       "leaking urine",
       "passing urine without knowing",
       "bed wetting",
       "soiling",
       "not passing urine"
      ]
     },
     {
      "text": "Numb legs or bottom",
      "keywords": ["numb", "numbness", "tingling"]
     }
    ],
    "said": [
     {
      "words": [
       "weak legs",
       "leg weakness",
       "weakness of legs",
       "weakness of both legs",
       "cannot walk",
       "unable to walk",
       "not walking",
       "numb legs",
       "numbness",
       "leaking urine",
       "passing urine without knowing",
       "bed wetting",
       "soiling",
       "not passing urine"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "spinal-injury",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall from a height, or a vehicle",
      "keywords": ["fall", "fell", "fallen", "accident", "rta", "hit by", "tree", "roof", "stairs"]
     },
     {
      "text": "Weak, numb or tingling",
      "keywords": ["weak", "numb", "tingling", "cannot move"]
     }
    ]
   },
   {
    "id": "pyelonephritis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever with shivering",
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
       "chills",
       "rigors"
      ]
     },
     {
      "text": "Burning, or smelly urine",
      "keywords": ["dysuria", "burning urine", "smelly urine", "frequent urination", "pain on passing urine"]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited"]
     }
    ]
   },
   {
    "id": "kidney-stone",
    "tag": "Common",
    "clues": [
     {
      "text": "Loin to groin, in waves",
      "keywords": ["loin to groin", "colicky", "in waves", "loin pain", "flank pain"]
     },
     {
      "text": "Blood in the urine",
      "keywords": ["blood in urine", "red urine", "haematuria"]
     }
    ],
    "fromM": 24
   },
   {
    "id": "pneumonia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cough or fast breathing",
      "keywords": ["cough", "fast breathing", "difficulty breathing"]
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
    "id": "meningitis-encephalitis",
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
      "text": "Stiff neck, headache or drowsy",
      "keywords": ["neck stiffness", "stiff neck", "headache", "drowsy", "vomiting"]
     }
    ]
   },
   {
    "id": "axial-spondyloarthritis",
    "tag": "Common",
    "clues": [
     {
      "text": "Stiff in the morning, better on moving",
      "keywords": ["morning stiffness", "stiff in the morning", "better on moving", "better with movement"]
     },
     {
      "text": "Sore heels, red eye or a relative",
      "keywords": ["heel pain", "red eye", "psoriasis", "father has", "family history"]
     }
    ],
    "fromM": 72,
    "days": [
     {"from": 42, "add": 0.8}
    ]
   },
   {
    "id": "constipation",
    "tag": "Common",
    "clues": [
     {
      "text": "Hard or rare stools",
      "keywords": ["constipation", "constipated", "hard stool", "hard stools"]
     }
    ]
   },
   {
    "id": "period-pain",
    "tag": "Common",
    "clues": [
     {
      "text": "With the period",
      "keywords": ["period", "periods", "menses", "menstruation"]
     }
    ],
    "who": "f",
    "fromM": 108
   },
   {
    "id": "dengue",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Fever, body ache",
      "keywords": ["body ache", "bodyache", "fever"]
     },
     {
      "text": "Pain behind the eyes, rash",
      "keywords": ["retro orbital", "pain behind eyes", "rash", "bleeding"]
     }
    ],
    "fromM": 12
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bruises, or a story that does not fit",
      "keywords": ["bruise", "bruises", "beaten", "hit", "kicked", "abuse"]
     }
    ]
   },
   {
    "id": "chronic-pain",
    "tag": "Common",
    "clues": [
     {
      "text": "Pain in many places",
      "keywords": ["whole body pain", "pain in many places", "body ache", "headache", "abdominal pain"]
     },
     {
      "text": "Poor sleep, worry, school missed",
      "keywords": ["poor sleep", "worry", "stress", "school", "not going to school", "bullying"]
     }
    ],
    "fromM": 84,
    "days": [
     {"from": 90, "add": 1.4},
     {"to": 28, "add": -0.6}
    ]
   }
  ],
  "danger": [
   {"id": "cord", "ddx": "cauda-equina", "text": "Pressed cord: weak legs, wet or soiled again; today"},
   {"id": "infection", "ddx": "spinal-infection", "text": "Infection: fever, will not sit, stand or bend"},
   {"id": "tb", "ddx": "spinal-tb", "text": "TB of the spine: weeks of pain, a hump, weight loss, TB at home"},
   {
    "id": "tumour",
    "ddx": "spinal-cancer",
    "text": "Tumour or leukaemia: at night, getting worse, pale, bruises"
   },
   {"id": "kidney", "ddx": "pyelonephritis", "text": "Kidney infection: fever, vomiting, tender loin"}
  ],
  "course": [
   {
    "from": 0,
    "to": 27,
    "text": "under 5 years back pain is never put down to posture: look for infection, a tumour or an injury"
   },
   {"from": 28, "text": "over 4 weeks: X-ray, blood count and film, CRP; think of TB"}
  ],
  "do": [
   {"text": "Watch the child walk, sit, pick a toy up from the floor", "lead": true},
   {"text": "Tap each vertebra; look for a hump, a curve, hair or a dimple", "lead": true},
   {"text": "Legs: power, reflexes, walk on heels and toes; ask about urine and stool", "lead": true},
   {"text": "Feel the belly and the loins; test the urine"},
   {"text": "Weight and height on the card"}
  ],
  "avoid": "Putting it down to growing or to the school bag before looking for red flags",
  "approach": [
   {
    "title": "Red flags in a child",
    "points": [
     "Under 5 years, or over 4 weeks",
     "At night, or getting worse; fever; weight loss; pale or bruised",
     "Weak legs, numb, wet or soiled again",
     "Stiff: cannot bend; a new curve that hurts"
    ],
    "sources": ["guide"]
   },
   {
    "title": "School bag and sport",
    "points": [
     "A bag under a tenth of the child's weight, on both shoulders.",
     "Move, play, swim; no bed rest. Better within 2 to 4 weeks, or come back."
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: a kidney abscess, pancreatitis, sickle cell disease, Scheuermann round back (stiff, teenagers), Guillain-Barré illness (back and leg pain, then weakness), shingles, and a tethered cord.",
  "moreWords": [
   "will not sit",
   "refuses to sit",
   "stiff back",
   "curved back",
   "curved spine",
   "scoliosis",
   "hump on back",
   "uneven shoulders"
  ],
  "extraExam": ["general", "growth", "back", "leg-nerves", "gait", "abdomen", "loin", "skin", "nodes", "chest"],
  "siteDdx": {
   "low": [
    {"id": "muscle-spine", "weight": 2.6},
    {"id": "spondylolisthesis", "weight": 1.4},
    {"id": "pyelonephritis", "weight": 1.4},
    {"id": "spinal-infection", "weight": 1.1},
    {"id": "spinal-tb", "weight": 1.1},
    {"id": "spinal-cancer", "weight": 0.9},
    {"id": "constipation", "weight": 0.9},
    {"id": "kidney-stone", "weight": 0.8},
    {"id": "period-pain", "weight": 0.8},
    {"id": "cauda-equina", "weight": 0.5},
    {"id": "axial-spondyloarthritis", "weight": 0.5},
    {"id": "curved-spine", "weight": 0.5},
    {"id": "spinal-injury", "weight": 0.5},
    {"id": "leukaemia", "weight": 0.5},
    {"id": "chronic-pain", "weight": 0.5},
    {"id": "injury-abuse", "weight": 0.3},
    {"id": "dengue", "weight": 0.3}
   ],
   "leg": [
    {"id": "cauda-equina", "weight": 1.8},
    {"id": "spinal-cancer", "weight": 1.4},
    {"id": "spinal-infection", "weight": 1.4},
    {"id": "muscle-spine", "weight": 1.6},
    {"id": "spinal-tb", "weight": 1.2},
    {"id": "spondylolisthesis", "weight": 1.0},
    {"id": "leukaemia", "weight": 0.9},
    {"id": "spinal-injury", "weight": 0.6}
   ],
   "upper": [
    {"id": "muscle-spine", "weight": 2.4},
    {"id": "curved-spine", "weight": 1.6},
    {"id": "spinal-tb", "weight": 1.5},
    {"id": "pneumonia", "weight": 1.4},
    {"id": "spinal-cancer", "weight": 1.0},
    {"id": "spinal-infection", "weight": 1.0},
    {"id": "pyelonephritis", "weight": 0.5},
    {"id": "meningitis-encephalitis", "weight": 0.5},
    {"id": "leukaemia", "weight": 0.5},
    {"id": "spinal-injury", "weight": 0.5}
   ],
   "tail": [
    {"id": "spinal-injury", "weight": 2.0},
    {"id": "muscle-spine", "weight": 1.6},
    {"id": "axial-spondyloarthritis", "weight": 0.8},
    {"id": "spinal-infection", "weight": 0.8},
    {"id": "spinal-cancer", "weight": 0.6},
    {"id": "constipation", "weight": 0.9},
    {"id": "injury-abuse", "weight": 0.8}
   ],
   "injury": [
    {"id": "spinal-injury", "weight": 3.0},
    {"id": "muscle-spine", "weight": 1.8},
    {"id": "injury-abuse", "weight": 1.2},
    {"id": "spinal-cancer", "weight": 0.4}
   ]
  }
 },
 "joint-pain": {
  "title": "Joint pain or limp",
  "ages": ["child"],
  "ddx": [
   {
    "id": "transient-synovitis",
    "tag": "Common",
    "clues": [
     {
      "text": "A cold 1 to 2 weeks before",
      "keywords": [
       "cold last week",
       "after cold",
       "cough last week",
       "recent cold",
       "runny nose",
       "urti",
       "viral fever last week",
       "had cold"
      ]
     },
     {
      "text": "Limps but walks, no fever",
      "keywords": ["limp", "limping", "limps", "no fever", "walking with limp"]
     }
    ],
    "fromM": 30,
    "toM": 130,
    "people": [
     {"fromM": 36, "toM": 120, "add": 0.5}
    ],
    "days": [
     {"to": 7, "add": 0.3},
     {"from": 14, "add": -1}
    ]
   },
   {
    "id": "septic-arthritis",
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
      "text": "Will not stand or move it at all",
      "keywords": [
       "limp",
       "limping",
       "limps",
       "refuses to walk",
       "not walking",
       "will not walk",
       "refuses to stand",
       "cannot walk",
       "unable to walk",
       "not bearing weight",
       "unable to bear weight",
       "cannot bear weight",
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
       "cannot move"
      ]
     },
     {
      "text": "Hot, swollen, or one sore spot on a bone",
      "keywords": ["swollen", "swelling", "hot", "red", "warm", "bone pain", "shin pain", "tender bone", "swollen leg"]
     }
    ],
    "said": [
     {
      "words": [
       "refuses to walk",
       "will not walk",
       "refuses to stand",
       "not bearing weight",
       "unable to bear weight",
       "cries on moving",
       "cries when moved"
      ],
      "add": 0.8
     }
    ],
    "days": [
     {"from": 21, "add": -0.8}
    ]
   },
   {
    "id": "limb-fracture",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall or a blow",
      "keywords": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta",
       "twisted",
       "jumped",
       "trampoline",
       "cycle",
       "bicycle"
      ]
     },
     {
      "text": "Cannot stand on it or use it",
      "keywords": [
       "limp",
       "limping",
       "limps",
       "refuses to walk",
       "not walking",
       "will not walk",
       "refuses to stand",
       "cannot walk",
       "unable to walk",
       "not bearing weight",
       "unable to bear weight",
       "cannot bear weight",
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
       "cannot move"
      ]
     },
     {
      "text": "Swollen or bent",
      "keywords": ["swollen", "swelling", "bent", "deformed", "deformity"]
     }
    ],
    "said": [
     {
      "words": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta"
      ],
      "add": 1
     }
    ]
   },
   {
    "id": "sprain",
    "tag": "Common",
    "clues": [
     {
      "text": "Twisted while playing",
      "keywords": ["twisted", "sprain", "sprained", "while playing", "football"]
     },
     {
      "text": "Walks on it",
      "keywords": ["walking", "able to walk", "can walk"]
     }
    ],
    "fromM": 48
   },
   {
    "id": "pulled-elbow",
    "tag": "Common",
    "clues": [
     {
      "text": "Pulled or lifted by the hand",
      "keywords": [
       "pulled by hand",
       "pulled by arm",
       "pulled arm",
       "pulled hand",
       "lifted by hand",
       "lifted by arm",
       "lifted by hands",
       "swung by arms",
       "swung",
       "jerked arm",
       "pulled elbow",
       "held by hand"
      ]
     },
     {
      "text": "Stopped using the arm at once",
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
       "cannot move"
      ]
     }
    ],
    "fromM": 6,
    "toM": 72,
    "said": [
     {
      "words": [
       "pulled by hand",
       "pulled by arm",
       "pulled arm",
       "pulled hand",
       "lifted by hand",
       "lifted by arm",
       "lifted by hands",
       "swung by arms",
       "swung",
       "jerked arm",
       "pulled elbow",
       "held by hand"
      ],
      "add": 3
     }
    ]
   },
   {
    "id": "rheumatic-fever",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Moves from joint to joint",
      "keywords": ["joint to joint", "moving from", "migrating", "migratory", "one joint after another", "shifting", "flitting"]
     },
     {
      "text": "Sore throat or skin sores weeks before",
      "keywords": ["sore throat", "throat pain", "skin sores", "scabies", "boils"]
     },
     {
      "text": "Breathless, a murmur, or jerky movements",
      "keywords": ["breathless", "breathlessness", "chest pain", "murmur", "jerky", "jerky movements", "palpitation"]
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
    ],
    "fromM": 36,
    "people": [
     {"fromM": 60, "add": 0.5}
    ],
    "said": [
     {
      "words": ["joint to joint", "migratory", "migrating", "shifting", "flitting", "jerky movements", "rheumatic"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "jia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Over 6 weeks",
      "keywords": ["6 weeks", "2 months", "3 months", "months"]
     },
     {
      "text": "Stiff in the morning",
      "keywords": ["morning stiffness", "stiff in the morning", "stiffness"]
     },
     {
      "text": "Swollen, little pain, red eye",
      "keywords": ["swollen", "swelling", "red eye", "eye pain", "rash"]
     }
    ],
    "fromM": 9,
    "days": [
     {"from": 42, "add": 1.6},
     {"to": 14, "add": -0.5}
    ]
   },
   {
    "id": "hsp",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Purple spots on legs and buttocks",
      "keywords": ["purple spots", "purpura", "rash on legs", "rash on buttocks", "rash on legs and buttocks"]
     },
     {
      "text": "Belly pain",
      "keywords": ["abdominal pain", "stomach pain", "belly pain"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": ["purple spots", "purpura", "rash on legs", "rash on buttocks", "rash on legs and buttocks"],
      "add": 2.5
     }
    ]
   },
   {
    "id": "leukaemia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pale, tired, bruises or bleeding",
      "keywords": ["pale", "pallor", "bruises", "bruising", "gum bleeding", "bleeding gums", "nose bleed", "tired", "petechiae"]
     },
     {
      "text": "Night pain, or pain out of proportion",
      "keywords": ["night pain", "at night", "wakes at night", "bone pain", "severe pain"]
     },
     {
      "text": "Fever, losing weight",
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
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing"
      ]
     }
    ],
    "days": [
     {"from": 10, "add": 0.3}
    ],
    "said": [
     {
      "words": ["pale", "pallor", "bruises", "bruising", "gum bleeding", "bleeding gums", "petechiae"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "growing-pains",
    "tag": "Common",
    "clues": [
     {
      "text": "Evening or night, gone by morning",
      "keywords": [
       "in the evening",
       "evening",
       "at night",
       "night time",
       "every night",
       "gone by morning",
       "fine in the morning",
       "normal in the morning"
      ]
     },
     {
      "text": "Both legs",
      "keywords": ["both legs", "both knees", "both calves", "both sides"]
     },
     {
      "text": "Runs and plays by day",
      "keywords": ["playing", "active", "plays normally", "running", "playing normally"]
     }
    ],
    "fromM": 30,
    "days": [
     {"from": 14, "add": 0.7},
     {"to": 3, "add": -0.4}
    ]
   },
   {
    "id": "perthes",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Limps for weeks, little pain",
      "keywords": ["limp", "limping", "limps"]
     },
     {
      "text": "Knee or thigh pain",
      "keywords": ["knee pain", "thigh pain"]
     }
    ],
    "fromM": 36,
    "toM": 132,
    "days": [
     {"from": 14, "add": 1.3},
     {"to": 6, "add": -0.4}
    ]
   },
   {
    "id": "slipped-hip",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Limps",
      "keywords": [
       "limp",
       "limping",
       "limps",
       "refuses to walk",
       "not walking",
       "will not walk",
       "refuses to stand",
       "cannot walk",
       "unable to walk",
       "not bearing weight",
       "unable to bear weight",
       "cannot bear weight"
      ],
      "told": true
     },
     {
      "text": "Foot turned out, or the hip sore on turning",
      "keywords": ["foot turned out", "leg turned out", "turned out", "externally rotated", "internal rotation"]
     },
     {
      "text": "Heavy build",
      "keywords": ["obese", "overweight", "obesity", "heavy build"]
     }
    ],
    "fromM": 108,
    "people": [
     {"fromM": 120, "add": 0.8}
    ],
    "said": [
     {
      "words": ["foot turned out", "leg turned out", "obese", "overweight"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "kneecap-pain",
    "tag": "Common",
    "clues": [
     {
      "text": "Runs and jumps; a bump below the kneecap",
      "keywords": [
       "football",
       "running",
       "jumping",
       "sport",
       "sports",
       "bump below knee",
       "lump below knee",
       "swelling below knee",
       "stairs",
       "squatting"
      ]
     }
    ],
    "fromM": 96,
    "days": [
     {"from": 14, "add": 0.4}
    ],
    "said": [
     {
      "words": ["bump below knee", "lump below knee", "swelling below knee"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "heel-pain",
    "tag": "Common",
    "clues": [
     {
      "text": "After football or running",
      "keywords": ["football", "running", "sport", "sports", "playing"]
     },
     {
      "text": "Both heels",
      "keywords": ["both heels"]
     }
    ],
    "fromM": 84
   },
   {
    "id": "viral-arthritis",
    "tag": "Common",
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
      "text": "Rash",
      "keywords": ["rash", "rashes", "spots", "red spots", "skin rash", "spots on body", "rash on body", "rash all over"]
     },
     {
      "text": "South, India, or others ill",
      "keywords": [
       "gelephu",
       "sarpang",
       "samtse",
       "phuentsholing",
       "samdrup jongkhar",
       "india",
       "assam",
       "others ill",
       "mosquito"
      ]
     }
    ],
    "days": [
     {"to": 14, "add": 0.3},
     {"from": 42, "add": -1.2}
    ]
   },
   {
    "id": "dengue",
    "tag": "Seasonal",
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
      "text": "Pain behind the eyes, rash or bleeding",
      "keywords": ["retro orbital", "pain behind eyes", "pain behind the eyes", "rash", "bleeding"]
     }
    ],
    "fromM": 12
   },
   {
    "id": "haemarthrosis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bleeds or bruises easily, or known",
      "keywords": ["haemophilia", "hemophilia", "bleeds easily", "bruises easily", "bleeding disorder", "bleeding for long"]
     },
     {
      "text": "Swollen fast after a small knock",
      "keywords": ["swollen quickly", "sudden swelling", "small knock", "minor injury", "swelling after"]
     }
    ],
    "who": "m",
    "said": [
     {
      "words": ["haemophilia", "hemophilia", "bleeds easily", "bleeding disorder"],
      "add": 2.5
     }
    ]
   },
   {
    "id": "joint-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Swollen for weeks",
      "keywords": ["weeks", "months", "1 month", "2 months"]
     },
     {
      "text": "TB contact, not gaining weight, night sweats",
      "keywords": [
       "tb contact",
       "father has tb",
       "mother has tb",
       "tb in family",
       "night sweats",
       "evening fever",
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing"
      ]
     }
    ],
    "days": [
     {"from": 21, "add": 0.8},
     {"to": 10, "add": -0.4}
    ]
   },
   {
    "id": "bone-tumour",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Worse at night, getting worse",
      "keywords": ["night pain", "at night", "getting worse", "worsening"]
     },
     {
      "text": "A hard lump",
      "keywords": ["hard lump", "hard swelling", "lump on bone", "bony swelling"]
     }
    ],
    "fromM": 60,
    "days": [
     {"from": 21, "add": 0.8}
    ],
    "said": [
     {
      "words": ["hard lump", "hard swelling", "lump on bone", "bony swelling"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "cellulitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Red skin that spreads",
      "keywords": ["red skin", "redness", "spreading", "red"]
     },
     {
      "text": "A wound, a bite or a boil",
      "keywords": ["wound", "bite", "boil", "insect bite", "thorn"]
     }
    ]
   },
   {
    "id": "osteomalacia",
    "tag": "Common",
    "clues": [
     {
      "text": "Bowed legs, thick wrists, late to walk",
      "keywords": [
       "bowed legs",
       "bow legs",
       "bow leg",
       "bent legs",
       "knock knees",
       "late walking",
       "not walking yet",
       "thick wrists",
       "wide wrists"
      ]
     }
    ],
    "fromM": 6,
    "said": [
     {
      "words": ["bowed legs", "bow legs", "bow leg", "bent legs", "knock knees", "thick wrists", "wide wrists"],
      "add": 2.8
     }
    ]
   },
   {
    "id": "reactive-arthritis",
    "tag": "Common",
    "clues": [
     {
      "text": "Loose stools weeks before",
      "keywords": ["loose stools", "diarrhoea", "dysentery", "loose stool"]
     },
     {
      "text": "Red eyes or burning urine",
      "keywords": ["red eyes", "burning urine", "dysuria"]
     }
    ],
    "fromM": 36,
    "said": [
     {
      "words": ["loose stools", "diarrhoea", "dysentery"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "lupus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Rash on the cheeks, mouth ulcers, hair loss",
      "keywords": ["butterfly rash", "rash on cheeks", "rash on face", "malar rash", "mouth ulcers", "hair loss", "hair fall"]
     }
    ],
    "fromM": 84,
    "said": [
     {
      "words": ["butterfly rash", "rash on cheeks", "malar rash", "hair loss"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "kawasaki",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Red eyes, red cracked lips, swollen hands",
      "keywords": ["red eyes", "cracked lips", "red lips", "swollen hands", "swollen feet"]
     },
     {
      "text": "Fever for 5 days",
      "keywords": ["5 days", "6 days", "7 days", "1 week"]
     }
    ],
    "toM": 120
   },
   {
    "id": "sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Very ill, drowsy, cold hands",
      "keywords": ["drowsy", "very ill", "cold hands", "cold hands and feet", "lethargic", "not responding"]
     }
    ],
    "said": [
     {
      "words": ["drowsy", "cold hands and feet", "lethargic"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "scrub-typhus",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Fever and a black scab",
      "keywords": ["eschar", "black scab", "tick"]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": ["eschar", "black scab"],
      "add": 2
     }
    ]
   },
   {
    "id": "appendicitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Walks bent, right-sided belly pain",
      "keywords": ["right lower", "right iliac", "abdominal pain", "walks bent", "stomach pain"]
     }
    ],
    "fromM": 24
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bruises, or a story that does not fit",
      "keywords": ["bruise", "bruises", "beaten", "hit", "abuse", "no history", "unknown injury"]
     }
    ],
    "people": [
     {"toM": 18, "add": 0.7}
    ]
   }
  ],
  "danger": [
   {
    "id": "septic",
    "ddx": "septic-arthritis",
    "text": "Infected joint or bone: fever, will not stand, cries when it is moved, one sore spot on a bone"
   },
   {"id": "leukaemia", "ddx": "leukaemia", "text": "Leukaemia: pale, bruises, pain at night"},
   {
    "id": "slip",
    "ddx": "slipped-hip",
    "minAgeM": 108,
    "text": "Slipped hip: over 9 years, limp, foot turned out"
   },
   {
    "id": "rf",
    "ddx": "rheumatic-fever",
    "text": "Rheumatic fever: joint after joint, a sore throat before; listen to the heart"
   },
   {
    "id": "abuse",
    "ddx": "injury-abuse",
    "text": "Harm: a break in a child who does not walk yet, or a story that does not fit"
   }
  ],
  "course": [
   {
    "from": 0,
    "to": 13,
    "text": "fever with one joint is a septic joint until shown otherwise; after a cold and without fever, an irritable hip"
   },
   {
    "from": 14,
    "to": 41,
    "text": "2 weeks or more: X-ray both hips, blood count and film, CRP; Perthes, TB, leukaemia"
   },
   {
    "from": 42,
    "text": "6 weeks or more with a swollen joint is juvenile arthritis: eyes checked by the eye doctor"
   }
  ],
  "do": [
   {"text": "Watch the child walk, run and rise from the floor", "lead": true},
   {"text": "Knee pain: always turn the hip as well", "lead": true},
   {"text": "Temperature; press each bone end to end; compare both sides", "lead": true},
   {"text": "Look at the whole skin, the throat, and listen to the heart"},
   {"text": "Blood count with film, and CRP, with fever or over 2 weeks"}
  ],
  "avoid": "Steroids or injections into a joint before a diagnosis; ibuprofen while dengue is possible; the name growing pains when something is abnormal",
  "approach": [
   {
    "title": "Septic hip? (Kocher)",
    "points": [
     "Fever, will not stand on it, ESR over 40, white cells over 12: two or more, ultrasound and a needle by the surgeon today.",
     "CRP over 20 adds to the risk.",
     "None of them: ibuprofen, rest, and see again in 24 to 48 hours."
    ],
    "sources": ["guide"]
   },
   {
    "title": "Limp by age",
    "points": [
     "1 to 3 years: septic joint, toddler's fracture, a hip that was never in place",
     "4 to 9 years: irritable hip, Perthes, leukaemia, rheumatic fever from 5 years",
     "10 years or more: slipped hip, sport, a stress fracture, arthritis"
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: a thorn, nail or tight shoe (look at the sole), infection of a disc, appendicitis or a psoas abscess, a hernia or torsion, sickle cell disease, dermatomyositis (weak thighs, purple eyelids), Guillain-Barré illness, scurvy, and serum sickness after a medicine.",
  "moreWords": [
   "limp",
   "limping",
   "limps",
   "refuses to walk",
   "not walking",
   "will not walk",
   "refuses to stand",
   "cannot walk",
   "unable to walk",
   "not bearing weight",
   "unable to bear weight",
   "cannot bear weight",
   "pulled arm",
   "pulled elbow",
   "not moving arm",
   "not using arm",
   "not using hand",
   "not moving leg",
   "growing pains",
   "leg pain",
   "leg pains",
   "legs pain",
   "pain in legs",
   "pain in leg",
   "bone pain",
   "shin pain",
   "thigh pain",
   "bow legs",
   "bowed legs",
   "arm pain"
  ],
  "extraExam": ["general", "gait", "msk", "joint", "limb", "skin", "heart", "abdomen", "nodes", "mouth-ears", "growth"],
  "siteDdx": {
   "many": [
    {"id": "viral-arthritis", "weight": 2.2},
    {"id": "rheumatic-fever", "weight": 1.9},
    {"id": "jia", "weight": 1.6},
    {"id": "growing-pains", "weight": 1.2},
    {"id": "leukaemia", "weight": 1.2},
    {"id": "hsp", "weight": 1.2},
    {"id": "dengue", "weight": 1.0},
    {"id": "septic-arthritis", "weight": 0.8},
    {"id": "reactive-arthritis", "weight": 0.7},
    {"id": "osteomalacia", "weight": 0.6},
    {"id": "lupus", "weight": 0.5},
    {"id": "kawasaki", "weight": 0.4},
    {"id": "scrub-typhus", "weight": 0.4},
    {"id": "sepsis", "weight": 0.4}
   ],
   "hot": [
    {"id": "septic-arthritis", "weight": 3.2},
    {"id": "jia", "weight": 1.2},
    {"id": "rheumatic-fever", "weight": 1.2},
    {"id": "cellulitis", "weight": 1.2},
    {"id": "haemarthrosis", "weight": 1.0},
    {"id": "transient-synovitis", "weight": 0.8},
    {"id": "joint-tb", "weight": 0.7},
    {"id": "reactive-arthritis", "weight": 0.6},
    {"id": "leukaemia", "weight": 0.5},
    {"id": "limb-fracture", "weight": 0.6}
   ],
   "knee": [
    {"id": "septic-arthritis", "weight": 1.6},
    {"id": "kneecap-pain", "weight": 1.5},
    {"id": "transient-synovitis", "weight": 1.1},
    {"id": "jia", "weight": 1.3},
    {"id": "limb-fracture", "weight": 1.1},
    {"id": "sprain", "weight": 1.2},
    {"id": "perthes", "weight": 0.9},
    {"id": "slipped-hip", "weight": 0.9},
    {"id": "growing-pains", "weight": 1.1},
    {"id": "rheumatic-fever", "weight": 1.1},
    {"id": "viral-arthritis", "weight": 1.0},
    {"id": "haemarthrosis", "weight": 0.8},
    {"id": "leukaemia", "weight": 0.8},
    {"id": "hsp", "weight": 0.7},
    {"id": "joint-tb", "weight": 0.7},
    {"id": "bone-tumour", "weight": 0.6},
    {"id": "reactive-arthritis", "weight": 0.5},
    {"id": "osteomalacia", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.4},
    {"id": "cellulitis", "weight": 0.5}
   ],
   "shoulder": [
    {"id": "limb-fracture", "weight": 1.8},
    {"id": "septic-arthritis", "weight": 1.5},
    {"id": "sprain", "weight": 1.2},
    {"id": "jia", "weight": 1.0},
    {"id": "viral-arthritis", "weight": 0.9},
    {"id": "cellulitis", "weight": 0.9},
    {"id": "rheumatic-fever", "weight": 0.7},
    {"id": "haemarthrosis", "weight": 0.6},
    {"id": "leukaemia", "weight": 0.5},
    {"id": "hsp", "weight": 0.5},
    {"id": "joint-tb", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.5},
    {"id": "bone-tumour", "weight": 0.4}
   ],
   "elbow": [
    {"id": "pulled-elbow", "weight": 2.4},
    {"id": "limb-fracture", "weight": 1.8},
    {"id": "septic-arthritis", "weight": 1.5},
    {"id": "sprain", "weight": 1.2},
    {"id": "jia", "weight": 1.0},
    {"id": "viral-arthritis", "weight": 0.9},
    {"id": "cellulitis", "weight": 0.9},
    {"id": "rheumatic-fever", "weight": 0.7},
    {"id": "haemarthrosis", "weight": 0.6},
    {"id": "leukaemia", "weight": 0.5},
    {"id": "hsp", "weight": 0.5},
    {"id": "joint-tb", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.5},
    {"id": "bone-tumour", "weight": 0.4}
   ],
   "hand": [
    {"id": "limb-fracture", "weight": 1.8},
    {"id": "septic-arthritis", "weight": 1.5},
    {"id": "sprain", "weight": 1.2},
    {"id": "jia", "weight": 1.0},
    {"id": "viral-arthritis", "weight": 0.9},
    {"id": "cellulitis", "weight": 0.9},
    {"id": "rheumatic-fever", "weight": 0.7},
    {"id": "haemarthrosis", "weight": 0.6},
    {"id": "leukaemia", "weight": 0.5},
    {"id": "hsp", "weight": 0.5},
    {"id": "joint-tb", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.5},
    {"id": "bone-tumour", "weight": 0.4}
   ],
   "hip": [
    {"id": "transient-synovitis", "weight": 2.4},
    {"id": "septic-arthritis", "weight": 1.8},
    {"id": "perthes", "weight": 1.4},
    {"id": "slipped-hip", "weight": 1.1},
    {"id": "limb-fracture", "weight": 1.2},
    {"id": "leukaemia", "weight": 0.9},
    {"id": "jia", "weight": 0.9},
    {"id": "growing-pains", "weight": 0.6},
    {"id": "joint-tb", "weight": 0.6},
    {"id": "rheumatic-fever", "weight": 0.6},
    {"id": "hsp", "weight": 0.4},
    {"id": "osteomalacia", "weight": 0.4},
    {"id": "appendicitis", "weight": 0.5},
    {"id": "injury-abuse", "weight": 0.5},
    {"id": "bone-tumour", "weight": 0.4},
    {"id": "haemarthrosis", "weight": 0.4},
    {"id": "sprain", "weight": 0.4},
    {"id": "viral-arthritis", "weight": 0.4},
    {"id": "scrub-typhus", "weight": 0.2}
   ],
   "foot": [
    {"id": "hsp", "weight": 0.8},
    {"id": "heel-pain", "weight": 0.7},
    {"id": "limb-fracture", "weight": 1.8},
    {"id": "septic-arthritis", "weight": 1.5},
    {"id": "sprain", "weight": 1.2},
    {"id": "jia", "weight": 1.0},
    {"id": "viral-arthritis", "weight": 0.9},
    {"id": "cellulitis", "weight": 0.9},
    {"id": "rheumatic-fever", "weight": 0.7},
    {"id": "haemarthrosis", "weight": 0.6},
    {"id": "leukaemia", "weight": 0.5},
    {"id": "joint-tb", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.5},
    {"id": "bone-tumour", "weight": 0.4}
   ],
   "toe": [
    {"id": "limb-fracture", "weight": 1.8},
    {"id": "septic-arthritis", "weight": 1.5},
    {"id": "sprain", "weight": 1.2},
    {"id": "jia", "weight": 1.0},
    {"id": "viral-arthritis", "weight": 0.9},
    {"id": "cellulitis", "weight": 0.9},
    {"id": "rheumatic-fever", "weight": 0.7},
    {"id": "haemarthrosis", "weight": 0.6},
    {"id": "leukaemia", "weight": 0.5},
    {"id": "hsp", "weight": 0.5},
    {"id": "joint-tb", "weight": 0.4},
    {"id": "injury-abuse", "weight": 0.5},
    {"id": "bone-tumour", "weight": 0.4}
   ],
   "heel": [
    {"id": "heel-pain", "weight": 2.4},
    {"id": "sprain", "weight": 1.2},
    {"id": "limb-fracture", "weight": 1.0},
    {"id": "jia", "weight": 0.8},
    {"id": "cellulitis", "weight": 0.6},
    {"id": "leukaemia", "weight": 0.4}
   ],
   "injury": [
    {"id": "limb-fracture", "weight": 3.0},
    {"id": "sprain", "weight": 2.0},
    {"id": "injury-abuse", "weight": 1.1},
    {"id": "haemarthrosis", "weight": 0.9},
    {"id": "septic-arthritis", "weight": 0.7},
    {"id": "bone-tumour", "weight": 0.3}
   ],
   "knee-injury": [
    {"id": "limb-fracture", "weight": 3.0},
    {"id": "sprain", "weight": 2.0},
    {"id": "injury-abuse", "weight": 1.1},
    {"id": "haemarthrosis", "weight": 0.9},
    {"id": "septic-arthritis", "weight": 0.7},
    {"id": "bone-tumour", "weight": 0.3},
    {"id": "kneecap-pain", "weight": 0.8}
   ],
   "foot-injury": [
    {"id": "limb-fracture", "weight": 3.0},
    {"id": "sprain", "weight": 2.0},
    {"id": "injury-abuse", "weight": 1.1},
    {"id": "haemarthrosis", "weight": 0.9},
    {"id": "septic-arthritis", "weight": 0.7},
    {"id": "bone-tumour", "weight": 0.3}
   ],
   "hand-injury": [
    {"id": "limb-fracture", "weight": 3.0},
    {"id": "sprain", "weight": 2.0},
    {"id": "injury-abuse", "weight": 1.1},
    {"id": "haemarthrosis", "weight": 0.9},
    {"id": "septic-arthritis", "weight": 0.7},
    {"id": "bone-tumour", "weight": 0.3}
   ],
   "hip-injury": [
    {"id": "limb-fracture", "weight": 3.0},
    {"id": "sprain", "weight": 2.0},
    {"id": "injury-abuse", "weight": 1.1},
    {"id": "haemarthrosis", "weight": 0.9},
    {"id": "septic-arthritis", "weight": 0.7},
    {"id": "bone-tumour", "weight": 0.3},
    {"id": "slipped-hip", "weight": 1.4},
    {"id": "transient-synovitis", "weight": 0.6}
   ],
   "shoulder-injury": [
    {"id": "limb-fracture", "weight": 3.0},
    {"id": "sprain", "weight": 2.0},
    {"id": "injury-abuse", "weight": 1.1},
    {"id": "haemarthrosis", "weight": 0.9},
    {"id": "septic-arthritis", "weight": 0.7},
    {"id": "bone-tumour", "weight": 0.3}
   ],
   "elbow-injury": [
    {"id": "limb-fracture", "weight": 3.0},
    {"id": "pulled-elbow", "weight": 1.8},
    {"id": "sprain", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.0},
    {"id": "haemarthrosis", "weight": 0.7},
    {"id": "septic-arthritis", "weight": 0.5}
   ],
   "knee-hand": [
    {"id": "viral-arthritis", "weight": 2.2},
    {"id": "rheumatic-fever", "weight": 1.9},
    {"id": "jia", "weight": 1.6},
    {"id": "growing-pains", "weight": 1.2},
    {"id": "leukaemia", "weight": 1.2},
    {"id": "hsp", "weight": 1.2},
    {"id": "dengue", "weight": 1.0},
    {"id": "septic-arthritis", "weight": 0.8},
    {"id": "reactive-arthritis", "weight": 0.7},
    {"id": "osteomalacia", "weight": 0.6},
    {"id": "lupus", "weight": 0.5},
    {"id": "kawasaki", "weight": 0.4},
    {"id": "scrub-typhus", "weight": 0.4},
    {"id": "sepsis", "weight": 0.4}
   ],
   "knee-foot": [
    {"id": "viral-arthritis", "weight": 2.2},
    {"id": "rheumatic-fever", "weight": 1.9},
    {"id": "jia", "weight": 1.6},
    {"id": "growing-pains", "weight": 1.2},
    {"id": "leukaemia", "weight": 1.2},
    {"id": "hsp", "weight": 1.2},
    {"id": "dengue", "weight": 1.0},
    {"id": "septic-arthritis", "weight": 0.8},
    {"id": "reactive-arthritis", "weight": 0.7},
    {"id": "osteomalacia", "weight": 0.6},
    {"id": "lupus", "weight": 0.5},
    {"id": "kawasaki", "weight": 0.4},
    {"id": "scrub-typhus", "weight": 0.4},
    {"id": "sepsis", "weight": 0.4}
   ],
   "hand-foot": [
    {"id": "viral-arthritis", "weight": 2.2},
    {"id": "rheumatic-fever", "weight": 1.9},
    {"id": "jia", "weight": 1.6},
    {"id": "growing-pains", "weight": 1.2},
    {"id": "leukaemia", "weight": 1.2},
    {"id": "hsp", "weight": 1.2},
    {"id": "dengue", "weight": 1.0},
    {"id": "septic-arthritis", "weight": 0.8},
    {"id": "reactive-arthritis", "weight": 0.7},
    {"id": "osteomalacia", "weight": 0.6},
    {"id": "lupus", "weight": 0.5},
    {"id": "kawasaki", "weight": 0.4},
    {"id": "scrub-typhus", "weight": 0.4},
    {"id": "sepsis", "weight": 0.4}
   ],
   "shoulder-hand": [
    {"id": "viral-arthritis", "weight": 2.2},
    {"id": "rheumatic-fever", "weight": 1.9},
    {"id": "jia", "weight": 1.6},
    {"id": "growing-pains", "weight": 1.2},
    {"id": "leukaemia", "weight": 1.2},
    {"id": "hsp", "weight": 1.2},
    {"id": "dengue", "weight": 1.0},
    {"id": "septic-arthritis", "weight": 0.8},
    {"id": "reactive-arthritis", "weight": 0.7},
    {"id": "osteomalacia", "weight": 0.6},
    {"id": "lupus", "weight": 0.5},
    {"id": "kawasaki", "weight": 0.4},
    {"id": "scrub-typhus", "weight": 0.4},
    {"id": "sepsis", "weight": 0.4}
   ],
   "knee-shoulder": [
    {"id": "viral-arthritis", "weight": 2.2},
    {"id": "rheumatic-fever", "weight": 1.9},
    {"id": "jia", "weight": 1.6},
    {"id": "growing-pains", "weight": 1.2},
    {"id": "leukaemia", "weight": 1.2},
    {"id": "hsp", "weight": 1.2},
    {"id": "dengue", "weight": 1.0},
    {"id": "septic-arthritis", "weight": 0.8},
    {"id": "reactive-arthritis", "weight": 0.7},
    {"id": "osteomalacia", "weight": 0.6},
    {"id": "lupus", "weight": 0.5},
    {"id": "kawasaki", "weight": 0.4},
    {"id": "scrub-typhus", "weight": 0.4},
    {"id": "sepsis", "weight": 0.4}
   ],
   "knee-elbow": [
    {"id": "viral-arthritis", "weight": 2.2},
    {"id": "rheumatic-fever", "weight": 1.9},
    {"id": "jia", "weight": 1.6},
    {"id": "growing-pains", "weight": 1.2},
    {"id": "leukaemia", "weight": 1.2},
    {"id": "hsp", "weight": 1.2},
    {"id": "dengue", "weight": 1.0},
    {"id": "septic-arthritis", "weight": 0.8},
    {"id": "reactive-arthritis", "weight": 0.7},
    {"id": "osteomalacia", "weight": 0.6},
    {"id": "lupus", "weight": 0.5},
    {"id": "kawasaki", "weight": 0.4},
    {"id": "scrub-typhus", "weight": 0.4},
    {"id": "sepsis", "weight": 0.4}
   ],
   "shoulder-hip": [
    {"id": "viral-arthritis", "weight": 2.2},
    {"id": "rheumatic-fever", "weight": 1.9},
    {"id": "jia", "weight": 1.6},
    {"id": "growing-pains", "weight": 1.2},
    {"id": "leukaemia", "weight": 1.2},
    {"id": "hsp", "weight": 1.2},
    {"id": "dengue", "weight": 1.0},
    {"id": "septic-arthritis", "weight": 0.8},
    {"id": "reactive-arthritis", "weight": 0.7},
    {"id": "osteomalacia", "weight": 0.6},
    {"id": "lupus", "weight": 0.5},
    {"id": "kawasaki", "weight": 0.4},
    {"id": "scrub-typhus", "weight": 0.4},
    {"id": "sepsis", "weight": 0.4}
   ]
  }
 },
 "chest-pain": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "chest-wall-pain",
    "tag": "Common",
    "clues": [
     {
      "text": "Sore on pressing or moving",
      "keywords": [
       "pain on pressing",
       "sore to press",
       "on moving",
       "on movement",
       "tender chest",
       "pain on touch",
       "on touching"
      ]
     },
     {
      "text": "Seconds to minutes, at rest",
      "keywords": ["few seconds", "few minutes", "seconds", "comes and goes", "at rest", "stabbing"]
     },
     {
      "text": "After sport, coughing or a load",
      "keywords": ["after football", "after sports", "after coughing", "carrying", "lifting", "heavy bag"]
     }
    ],
    "fromM": 36,
    "said": [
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
       "pyrexia",
       "fainted",
       "faint",
       "collapsed",
       "collapse",
       "passed out",
       "blackout",
       "blacked out",
       "lost consciousness",
       "loss of consciousness",
       "syncope",
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast"
      ],
      "add": -1.5
     }
    ]
   },
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Cough and cold",
      "keywords": ["cough", "runny nose", "cold", "sore throat"]
     }
    ]
   },
   {
    "id": "pneumonia",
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
      "text": "Cough",
      "keywords": ["cough"]
     },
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
       "shortness of breath"
      ],
      "add": 0.6
     }
    ]
   },
   {
    "id": "asthma",
    "tag": "Common",
    "clues": [
     {
      "text": "Wheeze, or tight on running",
      "keywords": [
       "wheeze",
       "wheezing",
       "wheezy",
       "whistling",
       "whistling breathing",
       "chest tightness",
       "tight chest",
       "on exertion",
       "on running",
       "while running",
       "when running",
       "during exercise",
       "while playing football",
       "during sports",
       "on climbing",
       "on effort",
       "with exercise",
       "during football"
      ]
     },
     {
      "text": "At night, or has had it before",
      "keywords": ["night cough", "cough at night", "asthma", "inhaler", "known asthmatic", "eczema"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": [
       "wheeze",
       "wheezing",
       "wheezy",
       "whistling",
       "whistling breathing",
       "chest tightness",
       "tight chest",
       "asthma",
       "inhaler"
      ],
      "add": 0.8
     }
    ]
   },
   {
    "id": "gord",
    "tag": "Common",
    "clues": [
     {
      "text": "Burning, after food or lying down",
      "keywords": ["burning", "after food", "after eating", "lying down", "sour", "acid"]
     },
     {
      "text": "Swallowed something, or a dry tablet",
      "keywords": ["swallowed", "tablet stuck", "pain on swallowing"]
     }
    ],
    "fromM": 36
   },
   {
    "id": "anxiety-panic",
    "tag": "Common",
    "clues": [
     {
      "text": "Worry, school, a loss",
      "keywords": ["worry", "worried", "stress", "exam", "exams", "bullying", "school", "afraid", "death in family"]
     },
     {
      "text": "Tingling, cannot get a full breath",
      "keywords": ["tingling", "full breath", "hyperventilation", "sighing", "numb fingers"]
     }
    ],
    "fromM": 72
   },
   {
    "id": "pleural-effusion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever for days, not better on treatment",
      "keywords": [
       "not better",
       "not improving",
       "on antibiotics",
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
      "text": "One side, worse on breathing in",
      "keywords": ["one side", "right side", "left side", "on breathing in", "deep breath", "on breathing"]
     },
     {
      "text": "Losing weight, TB contact",
      "keywords": [
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing",
       "tb contact",
       "night sweats"
      ]
     }
    ],
    "days": [
     {"from": 7, "add": 0.6}
    ],
    "said": [
     {
      "words": ["empyema", "fluid in chest", "fluid in the chest", "pleural effusion"],
      "add": 2
     }
    ]
   },
   {
    "id": "pneumothorax",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sudden, on one side",
      "keywords": ["sudden", "suddenly", "one side", "right side", "left side"]
     },
     {
      "text": "Then hard to breathe",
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
      "text": "Asthma, or tall and thin",
      "keywords": ["asthma", "tall and thin", "tall"]
     }
    ],
    "fromM": 60,
    "people": [
     {"fromM": 120, "add": 0.3}
    ],
    "said": [
     {
      "words": ["sudden", "suddenly"],
      "add": 0.8,
      "unless": [
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast"
      ]
     }
    ]
   },
   {
    "id": "pericarditis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A virus in the last 2 weeks",
      "keywords": [
       "had cold",
       "after cold",
       "viral fever",
       "recent cold",
       "cold last week",
       "loose stools last week",
       "fever last week",
       "after fever"
      ]
     },
     {
      "text": "Better sitting forward, worse lying flat",
      "keywords": ["sitting forward", "leaning forward", "worse lying", "lying flat", "worse on lying"]
     },
     {
      "text": "Breathless, pale, very tired, racing heart",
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
       "very tired",
       "pale",
       "cold hands",
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast"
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
       "heart beats fast",
       "leaning forward",
       "sitting forward"
      ],
      "add": 0.8
     }
    ]
   },
   {
    "id": "rheumatic-fever",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sore, swollen joints",
      "keywords": ["joint pain", "knee pain", "ankle pain", "joint swelling"]
     },
     {
      "text": "Sore throat weeks before",
      "keywords": ["sore throat", "throat pain"]
     },
     {
      "text": "Breathless on effort, fever",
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
       "on exertion",
       "on running",
       "while running",
       "when running",
       "during exercise",
       "while playing football",
       "during sports",
       "on climbing",
       "on effort",
       "with exercise",
       "during football",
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
    ],
    "fromM": 48,
    "said": [
     {
      "words": ["joint pain", "joint swelling", "rheumatic"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "fast-heartbeat",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Racing heart that starts at once",
      "keywords": [
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast"
      ]
     },
     {
      "text": "Fainted or pale with it",
      "keywords": [
       "fainted",
       "faint",
       "collapsed",
       "collapse",
       "passed out",
       "blackout",
       "blacked out",
       "lost consciousness",
       "loss of consciousness",
       "syncope",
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
      "add": 2.4
     }
    ]
   },
   {
    "id": "child-heart",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "On running or climbing",
      "keywords": [
       "on exertion",
       "on running",
       "while running",
       "when running",
       "during exercise",
       "while playing football",
       "during sports",
       "on climbing",
       "on effort",
       "with exercise",
       "during football"
      ]
     },
     {
      "text": "Fainted",
      "keywords": [
       "fainted",
       "faint",
       "collapsed",
       "collapse",
       "passed out",
       "blackout",
       "blacked out",
       "lost consciousness",
       "loss of consciousness",
       "syncope"
      ]
     },
     {
      "text": "Blue, squats, a murmur, or a death in the family",
      "keywords": [
       "blue lips",
       "blue",
       "cyanosis",
       "turns blue",
       "bluish",
       "bluish lips",
       "squatting",
       "squats",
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
       "heart surgery",
       "sudden death in family",
       "sudden death in the family",
       "brother died suddenly",
       "sister died suddenly",
       "father died suddenly",
       "family sudden death",
       "murmur"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "on exertion",
       "on running",
       "while running",
       "when running",
       "during exercise",
       "while playing football",
       "during sports",
       "on climbing",
       "on effort",
       "with exercise",
       "during football"
      ],
      "add": 1.2
     },
     {
      "words": [
       "fainted",
       "faint",
       "collapsed",
       "collapse",
       "passed out",
       "blackout",
       "blacked out",
       "lost consciousness",
       "loss of consciousness",
       "syncope",
       "blue lips",
       "blue",
       "cyanosis",
       "turns blue",
       "bluish",
       "bluish lips",
       "squatting",
       "squats",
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
       "heart surgery",
       "sudden death in family",
       "sudden death in the family",
       "brother died suddenly",
       "sister died suddenly",
       "father died suddenly",
       "family sudden death"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "chest-injury",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall, a blow or a vehicle",
      "keywords": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta",
       "kicked",
       "horn",
       "handlebar"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta",
       "kicked",
       "horn",
       "handlebar"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "inhaled-object",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Choked, then coughs",
      "keywords": [
       "choking",
       "choked",
       "choked on",
       "choking episode",
       "foreign body",
       "inhaled a",
       "peanut",
       "peanuts",
       "bead",
       "beads",
       "seed",
       "playing with small",
       "sudden cough while eating",
       "coughing while eating"
      ]
     }
    ],
    "toM": 96,
    "said": [
     {
      "words": [
       "choking",
       "choked",
       "choked on",
       "choking episode",
       "foreign body",
       "inhaled a",
       "peanut",
       "peanuts",
       "bead",
       "beads",
       "seed",
       "playing with small",
       "sudden cough while eating",
       "coughing while eating"
      ],
      "add": 1.5
     }
    ]
   },
   {
    "id": "swallowed-object",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Swallowed a coin, battery or bone",
      "keywords": ["swallowed", "coin", "battery", "fish bone", "bone stuck"]
     },
     {
      "text": "Drools, cannot swallow",
      "keywords": ["drooling", "cannot swallow", "unable to swallow", "pain on swallowing"]
     }
    ],
    "said": [
     {
      "words": ["swallowed", "coin", "battery"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "pulmonary-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Weeks of cough or fever",
      "keywords": ["weeks", "months", "evening fever", "night sweats"]
     },
     {
      "text": "TB contact, not gaining weight",
      "keywords": [
       "tb contact",
       "father has tb",
       "mother has tb",
       "tb in family",
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing"
      ]
     }
    ],
    "days": [
     {"from": 14, "add": 0.6}
    ]
   },
   {
    "id": "shingles",
    "tag": "Common",
    "clues": [
     {
      "text": "Blisters in a band",
      "keywords": ["blisters", "rash", "vesicles", "one side rash"]
     }
    ],
    "fromM": 6,
    "said": [
     {
      "words": ["blisters", "vesicles"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "breast-bud",
    "tag": "Common",
    "clues": [
     {
      "text": "A sore button under the nipple",
      "keywords": ["breast", "nipple", "breast lump", "lump under nipple", "breast pain", "breast swelling", "lump in breast"]
     }
    ],
    "fromM": 84,
    "said": [
     {
      "words": ["breast", "nipple", "breast lump", "lump under nipple", "breast pain", "breast swelling"],
      "add": 3
     }
    ]
   },
   {
    "id": "kawasaki",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever 5 days, red eyes, red lips",
      "keywords": ["red eyes", "cracked lips", "red lips", "kawasaki"]
     }
    ],
    "toM": 120,
    "said": [
     {
      "words": ["kawasaki"],
      "add": 1
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bruises, or a story that does not fit",
      "keywords": ["bruise", "bruises", "beaten", "hit", "abuse"]
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "heart",
    "ddx": "child-heart",
    "text": "Heart: pain or a faint while running, a murmur, a sudden death in the family"
   },
   {
    "id": "inflamed",
    "ddx": "pericarditis",
    "text": "Inflamed heart: after a virus, pale, very tired, racing heart"
   },
   {"id": "lung", "ddx": "pneumothorax", "text": "Collapsed lung: sudden, one side, hard to breathe"},
   {"id": "pus", "ddx": "pleural-effusion", "text": "Pus round the lung: pneumonia not better after 2 days"},
   {"id": "battery", "ddx": "swallowed-object", "text": "Battery in the gullet: chest pain, drools; X-ray now"}
  ],
  "course": [
   {
    "from": 0,
    "text": "only about 1 child in 100 with chest pain has a heart cause; the story finds it: running, a faint, a racing heart, the family"
   }
  ],
  "do": [
   {
    "text": "Ask: does it come with running? a faint? a racing heart? a sudden death in the family?",
    "lead": true
   },
   {"text": "Press the chest wall: the same pain?", "lead": true},
   {"text": "Heart rate, murmur, femoral pulses, BP; SpO₂ and breaths for a full minute", "lead": true},
   {"text": "ECG only with one of those answers, or abnormal signs"},
   {"text": "Chest X-ray with fever, one-sided signs, an injury or a swallowed object"}
  ],
  "avoid": "Telling the family it is the heart, or not the heart, before those four questions",
  "approach": [
   {
    "title": "When to look at the heart",
    "points": [
     "Pain on effort, a faint, a racing heart",
     "Known heart disease, Kawasaki or rheumatic fever before",
     "Sudden death under 50 in the family",
     "Murmur, late femoral pulses, big liver, or a fast heart at rest"
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: a hollow chest (pectus), sickle cell disease, a lump of the rib, leukaemia, pancreatitis, an abscess under the diaphragm, pulmonary embolism (rare), and vaping or stimulant drugs in older children.",
  "moreWords": ["breast lump", "lump under nipple", "breast swelling", "heart pain"],
  "extraExam": ["general", "heart", "arms-bp", "chest", "chest-wall", "jvp-legs", "abdomen", "growth", "skin"],
  "siteDdx": {
   "tight": [
    {"id": "asthma", "weight": 2.0},
    {"id": "chest-wall-pain", "weight": 1.8},
    {"id": "child-heart", "weight": 1.6},
    {"id": "fast-heartbeat", "weight": 1.0},
    {"id": "anxiety-panic", "weight": 1.2},
    {"id": "pericarditis", "weight": 1.0},
    {"id": "inhaled-object", "weight": 0.5},
    {"id": "gord", "weight": 0.7},
    {"id": "viral-uri-bronchitis", "weight": 0.8},
    {"id": "rheumatic-fever", "weight": 0.8},
    {"id": "pneumonia", "weight": 0.7},
    {"id": "kawasaki", "weight": 0.2}
   ],
   "breath": [
    {"id": "chest-wall-pain", "weight": 2.0},
    {"id": "pneumonia", "weight": 1.9},
    {"id": "pleural-effusion", "weight": 1.4},
    {"id": "pericarditis", "weight": 1.1},
    {"id": "pneumothorax", "weight": 1.1},
    {"id": "viral-uri-bronchitis", "weight": 1.0},
    {"id": "pulmonary-tb", "weight": 0.6},
    {"id": "anxiety-panic", "weight": 0.5},
    {"id": "asthma", "weight": 0.5}
   ],
   "burning": [
    {"id": "gord", "weight": 2.4},
    {"id": "swallowed-object", "weight": 1.0},
    {"id": "chest-wall-pain", "weight": 1.2},
    {"id": "shingles", "weight": 0.8},
    {"id": "viral-uri-bronchitis", "weight": 0.7},
    {"id": "anxiety-panic", "weight": 0.4}
   ],
   "sore": [
    {"id": "chest-wall-pain", "weight": 3.0},
    {"id": "chest-injury", "weight": 0.9},
    {"id": "shingles", "weight": 0.7},
    {"id": "breast-bud", "weight": 0.7},
    {"id": "viral-uri-bronchitis", "weight": 0.7},
    {"id": "pneumonia", "weight": 0.5},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "injury": [
    {"id": "chest-injury", "weight": 3.0},
    {"id": "chest-wall-pain", "weight": 1.6},
    {"id": "pneumothorax", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.2}
   ],
   "breast": [
    {"id": "breast-bud", "weight": 3.0},
    {"id": "chest-wall-pain", "weight": 1.2},
    {"id": "chest-injury", "weight": 0.5},
    {"id": "shingles", "weight": 0.4}
   ]
  }
 },
 "breathlessness": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "pneumonia",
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
      "text": "Cough",
      "keywords": ["cough"]
     },
     {
      "text": "Grunts, or draws the chest in",
      "keywords": ["grunting", "indrawing", "chest indrawing", "flaring"]
     }
    ]
   },
   {
    "id": "bronchiolitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Cold for 2 to 3 days, then wheeze",
      "keywords": [
       "runny nose",
       "cold",
       "blocked nose",
       "wheeze",
       "wheezing",
       "wheezy",
       "whistling",
       "whistling breathing",
       "chest tightness",
       "tight chest"
      ]
     },
     {
      "text": "Feeds less",
      "keywords": ["feeding less", "not feeding", "poor feeding", "refusing feeds"]
     }
    ],
    "toM": 24,
    "people": [
     {"toM": 12, "add": 0.8}
    ],
    "said": [
     {
      "words": ["wheeze", "wheezing", "wheezy", "whistling", "whistling breathing", "chest tightness", "tight chest"],
      "add": 0.6
     }
    ]
   },
   {
    "id": "viral-wheeze",
    "tag": "Common",
    "clues": [
     {
      "text": "Wheeze with a cold",
      "keywords": ["wheeze", "wheezing", "wheezy", "whistling", "whistling breathing", "chest tightness", "tight chest"]
     },
     {
      "text": "Cold or fever",
      "keywords": ["runny nose", "cold", "fever"]
     }
    ],
    "fromM": 10,
    "toM": 72,
    "said": [
     {
      "words": ["wheeze", "wheezing", "wheezy", "whistling", "whistling breathing", "chest tightness", "tight chest"],
      "add": 0.6
     }
    ]
   },
   {
    "id": "asthma",
    "tag": "Common",
    "clues": [
     {
      "text": "Wheeze",
      "keywords": ["wheeze", "wheezing", "wheezy", "whistling", "whistling breathing", "chest tightness", "tight chest"]
     },
     {
      "text": "Had it before, at night, on running",
      "keywords": [
       "asthma",
       "inhaler",
       "known asthmatic",
       "night cough",
       "cough at night",
       "recurrent",
       "again and again",
       "on exertion",
       "on running",
       "while running",
       "when running",
       "during exercise",
       "while playing football",
       "during sports",
       "on climbing",
       "on effort",
       "with exercise",
       "during football"
      ]
     },
     {
      "text": "Eczema, or relatives with asthma",
      "keywords": ["eczema", "allergy", "father has asthma", "mother has asthma", "family history"]
     }
    ],
    "fromM": 24,
    "people": [
     {"fromM": 60, "add": 0.5}
    ],
    "said": [
     {
      "words": [
       "wheeze",
       "wheezing",
       "wheezy",
       "whistling",
       "whistling breathing",
       "chest tightness",
       "tight chest",
       "asthma",
       "inhaler"
      ],
      "add": 1
     }
    ]
   },
   {
    "id": "croup",
    "tag": "Common",
    "clues": [
     {
      "text": "Barking cough, hoarse",
      "keywords": [
       "barking cough",
       "barky cough",
       "barking",
       "seal like cough",
       "hoarse cough",
       "hoarse voice",
       "hoarse cry",
       "hoarse",
       "hoarseness",
       "croup"
      ]
     },
     {
      "text": "Noise on breathing in, at night",
      "keywords": ["stridor", "noisy breathing", "noise on breathing in", "noisy breathing in", "harsh breathing", "at night"]
     }
    ],
    "fromM": 4,
    "toM": 84,
    "said": [
     {
      "words": [
       "barking cough",
       "barky cough",
       "barking",
       "seal like cough",
       "hoarse cough",
       "hoarse voice",
       "hoarse cry",
       "hoarse",
       "hoarseness",
       "croup"
      ],
      "add": 1.4
     }
    ]
   },
   {
    "id": "inhaled-object",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Choked, or was playing with small things",
      "keywords": [
       "choking",
       "choked",
       "choked on",
       "choking episode",
       "foreign body",
       "inhaled a",
       "peanut",
       "peanuts",
       "bead",
       "beads",
       "seed",
       "playing with small",
       "sudden cough while eating",
       "coughing while eating"
      ]
     },
     {
      "text": "Sudden",
      "keywords": ["sudden", "suddenly"]
     }
    ],
    "toM": 120,
    "said": [
     {
      "words": [
       "choking",
       "choked",
       "choked on",
       "choking episode",
       "foreign body",
       "inhaled a",
       "peanut",
       "peanuts",
       "bead",
       "beads",
       "seed",
       "playing with small",
       "sudden cough while eating",
       "coughing while eating"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "anaphylaxis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "After food, a sting or a medicine",
      "keywords": [
       "after peanut",
       "after egg",
       "after food",
       "after eating",
       "after injection",
       "after medicine",
       "after antibiotic",
       "bee sting",
       "wasp sting",
       "insect bite",
       "after bite",
       "after sting",
       "after vaccine"
      ]
     },
     {
      "text": "Hives or swollen lips",
      "keywords": [
       "swollen lips",
       "lip swelling",
       "swelling of lips",
       "swollen face",
       "facial swelling",
       "hives",
       "urticaria",
       "itchy rash",
       "itching all over",
       "swollen tongue"
      ]
     },
     {
      "text": "Vomiting or floppy",
      "keywords": ["vomiting", "floppy", "collapsed"]
     }
    ],
    "said": [
     {
      "words": [
       "swollen lips",
       "lip swelling",
       "swelling of lips",
       "swollen face",
       "facial swelling",
       "hives",
       "urticaria",
       "itchy rash",
       "itching all over",
       "swollen tongue",
       "after peanut",
       "after egg",
       "after food",
       "after eating",
       "after injection",
       "after medicine",
       "after antibiotic",
       "bee sting",
       "wasp sting",
       "insect bite",
       "after bite",
       "after sting",
       "after vaccine"
      ],
      "add": 1.8
     }
    ]
   },
   {
    "id": "heart-failure",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Tires, sweats, swollen legs or face",
      "keywords": [
       "sweating",
       "tires easily",
       "easily tired",
       "leg swelling",
       "swelling of legs",
       "puffy face",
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
      "text": "Worse lying flat",
      "keywords": ["lying flat", "worse lying", "sits up at night", "orthopnoea"]
     },
     {
      "text": "Known heart disease or murmur",
      "keywords": [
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
       "heart surgery",
       "murmur",
       "rheumatic"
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
       "heart surgery",
       "leg swelling",
       "swelling of legs",
       "lying flat",
       "orthopnoea",
       "rheumatic"
      ],
      "add": 1
     }
    ]
   },
   {
    "id": "child-heart",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Blue, or squats after play",
      "keywords": ["blue lips", "turns blue", "turned blue", "blue", "cyanosis", "bluish lips", "squats", "squatting"]
     },
     {
      "text": "On running, or fainted",
      "keywords": [
       "on exertion",
       "on running",
       "while running",
       "when running",
       "during exercise",
       "while playing football",
       "during sports",
       "on climbing",
       "on effort",
       "with exercise",
       "during football",
       "fainted",
       "faint",
       "collapsed",
       "collapse",
       "passed out",
       "blackout",
       "blacked out",
       "lost consciousness",
       "loss of consciousness",
       "syncope"
      ]
     },
     {
      "text": "Not growing, known heart disease",
      "keywords": [
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing",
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
       "turns blue",
       "squats",
       "squatting",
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
      "add": 1.4
     }
    ]
   },
   {
    "id": "rheumatic-fever",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sore joints",
      "keywords": ["joint pain", "knee pain", "ankle pain", "joint swelling"]
     },
     {
      "text": "Sore throat before",
      "keywords": ["sore throat", "throat pain"]
     }
    ],
    "fromM": 48,
    "said": [
     {
      "words": ["joint pain", "joint swelling", "rheumatic"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "pericarditis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A virus in the last 2 weeks",
      "keywords": [
       "had cold",
       "after cold",
       "viral fever",
       "cold last week",
       "fever last week",
       "after fever",
       "loose stools last week"
      ]
     },
     {
      "text": "Chest pain, racing heart, very tired",
      "keywords": [
       "chest pain",
       "very tired",
       "cold hands",
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast"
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
      "add": 0.8
     }
    ]
   },
   {
    "id": "fast-heartbeat",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Racing heart",
      "keywords": [
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast"
      ]
     },
     {
      "text": "Pale, fainted",
      "keywords": [
       "pale",
       "fainted",
       "faint",
       "collapsed",
       "collapse",
       "passed out",
       "blackout",
       "blacked out",
       "lost consciousness",
       "loss of consciousness",
       "syncope"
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
    "id": "anaemia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pale",
      "keywords": ["pale", "pallor", "looks pale", "paleness"]
     },
     {
      "text": "Tired, eats soil, much milk",
      "keywords": ["tired", "weakness", "eats soil", "eating soil", "pica", "cow milk"]
     },
     {
      "text": "Bleeding, worms, malaria",
      "keywords": ["bleeding", "worms", "malaria", "black stool"]
     }
    ],
    "said": [
     {
      "words": ["pale", "pallor", "looks pale", "paleness"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "dka",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Thirst, passes a lot of urine",
      "keywords": [
       "excessive thirst",
       "thirst",
       "polyuria",
       "passing a lot of urine",
       "drinking a lot",
       "bed wetting",
       "diabetes",
       "diabetic"
      ]
     },
     {
      "text": "Deep breathing, vomiting, belly pain",
      "keywords": ["deep breathing", "vomiting", "abdominal pain", "stomach pain"]
     },
     {
      "text": "Losing weight",
      "keywords": [
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing"
      ]
     }
    ],
    "fromM": 9,
    "said": [
     {
      "words": ["excessive thirst", "thirst", "polyuria", "deep breathing", "diabetes"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "pleural-effusion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Not better on treatment",
      "keywords": ["not better", "not improving", "on antibiotics"]
     },
     {
      "text": "One side hurts",
      "keywords": ["one side", "chest pain", "right side", "left side"]
     }
    ],
    "days": [
     {"from": 7, "add": 0.6}
    ],
    "said": [
     {
      "words": ["empyema", "fluid in chest", "pleural effusion"],
      "add": 2
     }
    ]
   },
   {
    "id": "pneumothorax",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sudden, one side",
      "keywords": ["sudden", "suddenly", "one side", "chest pain"]
     }
    ],
    "fromM": 60
   },
   {
    "id": "pulmonary-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Weeks of cough",
      "keywords": ["weeks", "months", "night sweats", "evening fever"]
     },
     {
      "text": "TB contact, not gaining weight",
      "keywords": [
       "tb contact",
       "father has tb",
       "mother has tb",
       "tb in family",
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing"
      ]
     }
    ],
    "days": [
     {"from": 14, "add": 0.8}
    ]
   },
   {
    "id": "epiglottitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Drools, sits forward, high fever",
      "keywords": ["drooling", "drools", "sitting forward", "high fever", "cannot swallow", "not swallowing"]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": ["drooling", "drools"],
      "add": 2.2
     }
    ]
   },
   {
    "id": "diphtheria",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Grey skin in the throat, swollen neck, no vaccines",
      "keywords": ["membrane", "grey patch", "swollen neck", "bull neck", "not vaccinated", "no vaccines"]
     }
    ],
    "fromM": 6,
    "said": [
     {
      "words": ["membrane", "bull neck"],
      "add": 2
     }
    ]
   },
   {
    "id": "deep-neck-abscess",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Stiff neck, drools, fever",
      "keywords": ["neck stiffness", "stiff neck", "neck swelling", "drooling", "cannot open mouth"]
     }
    ],
    "said": [
     {
      "words": ["neck swelling"],
      "add": 1
     }
    ]
   },
   {
    "id": "sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Drowsy, cold hands",
      "keywords": ["drowsy", "cold hands", "cold hands and feet", "lethargic", "not responding"]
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
    ],
    "said": [
     {
      "words": ["drowsy", "cold hands and feet", "lethargic"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "malaria",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Fever with shivering",
      "keywords": ["chills", "rigors", "shivering"]
     },
     {
      "text": "South or India",
      "keywords": ["samdrup jongkhar", "sarpang", "gelephu", "samtse", "phuentsholing", "india", "assam"]
     }
    ]
   },
   {
    "id": "poisoning",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Kerosene, tablets, pesticide",
      "keywords": ["kerosene", "poison", "pesticide", "swallowed", "tablets", "insecticide", "drank"]
     }
    ],
    "said": [
     {
      "words": ["kerosene", "poison", "pesticide", "insecticide"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "carbon-monoxide",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bukhari or charcoal in a closed room",
      "keywords": ["bukhari", "charcoal", "closed room", "heater", "smoke", "coal"]
     },
     {
      "text": "Others ill too",
      "keywords": ["others ill", "whole family", "family ill", "headache"]
     }
    ],
    "said": [
     {
      "words": ["bukhari", "charcoal", "heater"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "weak-breathing",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Weak legs or arms",
      "keywords": [
       "weak legs",
       "leg weakness",
       "weakness of legs",
       "cannot stand",
       "floppy",
       "weak cry",
       "cannot lift",
       "weakness"
      ]
     },
     {
      "text": "Drooping eyelids, choking",
      "keywords": ["drooping eyelids", "ptosis", "choking", "cannot swallow", "double vision"]
     }
    ],
    "said": [
     {
      "words": [
       "weak legs",
       "leg weakness",
       "weakness of legs",
       "cannot stand",
       "floppy",
       "weak cry",
       "cannot lift",
       "weakness",
       "drooping eyelids",
       "ptosis"
      ],
      "add": 1.6
     }
    ]
   },
   {
    "id": "krait-bite",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Slept on the floor, or a snake seen",
      "keywords": ["snake", "slept on floor", "sleeping on floor", "snake bite"]
     },
     {
      "text": "Drooping eyelids, belly pain",
      "keywords": ["drooping eyelids", "ptosis", "abdominal pain"]
     }
    ],
    "said": [
     {
      "words": ["snake", "snake bite", "slept on floor", "sleeping on floor"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "hape",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Came up in the last 4 days",
      "keywords": [
       "high altitude",
       "laya",
       "lunana",
       "merak",
       "sakteng",
       "trek",
       "trekking",
       "came from india",
       "came from phuentsholing",
       "went to pass",
       "high pass",
       "just arrived"
      ]
     },
     {
      "text": "Blue lips, worse at night",
      "keywords": ["blue lips", "worse at night"]
     }
    ],
    "said": [
     {
      "words": [
       "high altitude",
       "laya",
       "lunana",
       "merak",
       "sakteng",
       "trek",
       "trekking",
       "came from india",
       "came from phuentsholing",
       "went to pass",
       "high pass",
       "just arrived"
      ],
      "add": 2.2
     }
    ]
   },
   {
    "id": "kidney-failure",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Little urine, swollen",
      "keywords": ["little urine", "less urine", "no urine", "puffy face", "swelling"]
     }
    ],
    "said": [
     {
      "words": ["little urine", "less urine", "no urine"],
      "add": 1
     }
    ]
   },
   {
    "id": "pneumocystis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "HIV in mother or child",
      "keywords": ["hiv", "mother hiv", "mother has hiv", "hiv positive"]
     }
    ],
    "fromM": 2,
    "said": [
     {
      "words": ["hiv", "mother hiv", "hiv positive"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "chest-injury",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A fall, a blow or a vehicle",
      "keywords": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta"
      ],
      "add": 1.6
     }
    ]
   },
   {
    "id": "anxiety-panic",
    "tag": "Common",
    "clues": [
     {
      "text": "Sighs, tingling, cannot get a full breath",
      "keywords": ["full breath", "sighing", "sighs", "tingling", "numb fingers"]
     },
     {
      "text": "Worry, school",
      "keywords": ["worry", "worried", "stress", "exam", "exams", "school", "bullying", "afraid"]
     }
    ],
    "fromM": 72,
    "said": [
     {
      "words": ["full breath", "sighing", "sighs", "tingling"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "unfit-overweight",
    "tag": "Common",
    "clues": [
     {
      "text": "Overweight, only on running",
      "keywords": [
       "overweight",
       "obese",
       "obesity",
       "on exertion",
       "on running",
       "while running",
       "when running",
       "during exercise",
       "while playing football",
       "during sports",
       "on climbing",
       "on effort",
       "with exercise",
       "during football"
      ]
     }
    ],
    "fromM": 60,
    "said": [
     {
      "words": ["overweight", "obese", "obesity"],
      "add": 1
     }
    ]
   },
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Blocked nose, plays and drinks",
      "keywords": ["blocked nose", "runny nose", "playing", "drinking well", "active"]
     }
    ]
   },
   {
    "id": "pertussis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bouts of cough, whoop, vomits after it",
      "keywords": ["whoop", "whooping", "bouts of cough", "vomits after cough", "vomiting after cough", "coughing fits"]
     }
    ],
    "said": [
     {
      "words": ["whoop", "whooping", "bouts of cough", "coughing fits"],
      "add": 2
     }
    ]
   }
  ],
  "danger": [
   {"id": "tired", "ddx": "asthma", "text": "Tiring: quiet chest, drowsy, cannot drink or talk, SpO₂ under 90%"},
   {"id": "object", "ddx": "inhaled-object", "text": "Object in the airway: sudden, choked, one side wheezes"},
   {"id": "allergy", "ddx": "anaphylaxis", "text": "Severe allergy: hives, swollen lips, vomiting, floppy"},
   {"id": "heart", "ddx": "heart-failure", "text": "Heart: big liver, sweats on feeds, racing pulse, murmur"},
   {"id": "acid", "ddx": "dka", "text": "Diabetes: deep breathing with a clear chest; RBS"},
   {"id": "pale", "ddx": "anaemia", "text": "Severe anaemia: white palms"}
  ],
  "course": [
   {
    "from": 0,
    "to": 13,
    "text": "fast is 50 or more breaths a minute from 2 to 12 months, 40 or more from 1 to 5 years, over 30 from 5 years; count for a full minute, calm"
   },
   {"from": 14, "text": "2 weeks or more: chest X-ray, TB, heart, anaemia, an object in the lung"}
  ],
  "do": [
   {
    "text": "Look before you touch: colour, chest drawing in, noise, does the child drink or talk?",
    "lead": true
   },
   {
    "text": "SpO₂, breaths for a full minute, heart rate; oxygen under 90% (under 94% if very ill)",
    "lead": true
   },
   {"text": "Wheeze, crackles, one side quiet? Liver edge, femoral pulses, palms", "lead": true},
   {"text": "RBS when breathing is deep and the chest is clear"},
   {"text": "Leave the child on the parent's lap"}
  ],
  "avoid": "Looking into the throat with a noise on breathing in; sedation; laying a breathless child flat",
  "approach": [
   {
    "title": "What do you hear?",
    "points": [
     "Noise on breathing in: croup, an object, severe allergy, epiglottitis",
     "Wheeze: bronchiolitis under 1 year, viral wheeze, asthma; on one side only: an object",
     "Crackles and fever: pneumonia. One side dull: fluid. One side quiet: air",
     "Clear chest: anaemia, diabetes, the heart, poison, kidneys, worry"
    ],
    "sources": ["guide"]
   },
   {
    "title": "Refer now",
    "points": [
     "SpO₂ under 90%, chest indrawing under 1 year or with HIV, grunting",
     "Cannot drink, drowsy, fits, blue",
     "Not better after the first hour of treatment"
    ],
    "sources": ["imnci2025", "guide"]
   }
  ],
  "alsoConsider": "Also consider: big tonsils (snores), a vascular ring, cystic fibrosis, foam or powder breathed in, a chest mass, scoliosis, and long-standing lung damage after measles or TB.",
  "moreWords": ["fast breathing", "hard breathing", "difficulty in breathing", "chest indrawing", "grunting"],
  "extraExam": ["general", "chest", "heart", "jvp-legs", "neck", "mouth-ears", "abdomen", "growth", "skin", "hydration"],
  "siteDdx": {
   "sudden": [
    {"id": "asthma", "weight": 1.8},
    {"id": "inhaled-object", "weight": 1.9},
    {"id": "pneumonia", "weight": 1.6},
    {"id": "anaphylaxis", "weight": 1.3},
    {"id": "viral-wheeze", "weight": 1.2},
    {"id": "croup", "weight": 1.2},
    {"id": "pneumothorax", "weight": 0.8},
    {"id": "fast-heartbeat", "weight": 0.7},
    {"id": "poisoning", "weight": 0.7},
    {"id": "dka", "weight": 0.6},
    {"id": "heart-failure", "weight": 0.6},
    {"id": "bronchiolitis", "weight": 0.8},
    {"id": "anxiety-panic", "weight": 0.7},
    {"id": "carbon-monoxide", "weight": 0.5},
    {"id": "krait-bite", "weight": 0.4},
    {"id": "child-heart", "weight": 0.6},
    {"id": "sepsis", "weight": 0.6},
    {"id": "hape", "weight": 0.4},
    {"id": "malaria", "weight": 0.3},
    {"id": "pneumocystis", "weight": 0.3}
   ],
   "wheeze": [
    {"id": "asthma", "weight": 2.2},
    {"id": "viral-wheeze", "weight": 2.0},
    {"id": "bronchiolitis", "weight": 2.0},
    {"id": "inhaled-object", "weight": 1.2},
    {"id": "pneumonia", "weight": 1.2},
    {"id": "anaphylaxis", "weight": 0.8},
    {"id": "heart-failure", "weight": 0.6},
    {"id": "pulmonary-tb", "weight": 0.4},
    {"id": "pertussis", "weight": 0.3}
   ],
   "effort": [
    {"id": "asthma", "weight": 2.0},
    {"id": "anaemia", "weight": 1.8},
    {"id": "child-heart", "weight": 1.3},
    {"id": "heart-failure", "weight": 1.2},
    {"id": "unfit-overweight", "weight": 1.3},
    {"id": "pulmonary-tb", "weight": 0.8},
    {"id": "rheumatic-fever", "weight": 0.9},
    {"id": "pleural-effusion", "weight": 0.7},
    {"id": "anxiety-panic", "weight": 0.5},
    {"id": "pericarditis", "weight": 0.7}
   ],
   "flat": [
    {"id": "heart-failure", "weight": 2.2},
    {"id": "asthma", "weight": 1.8},
    {"id": "child-heart", "weight": 1.0},
    {"id": "pleural-effusion", "weight": 1.0},
    {"id": "pericarditis", "weight": 1.0},
    {"id": "viral-uri-bronchitis", "weight": 1.0},
    {"id": "kidney-failure", "weight": 0.8},
    {"id": "rheumatic-fever", "weight": 0.8},
    {"id": "weak-breathing", "weight": 0.4}
   ],
   "sigh": [
    {"id": "anxiety-panic", "weight": 2.6},
    {"id": "asthma", "weight": 1.2},
    {"id": "dka", "weight": 1.0},
    {"id": "anaemia", "weight": 0.8},
    {"id": "child-heart", "weight": 0.6},
    {"id": "fast-heartbeat", "weight": 0.6}
   ],
   "noisy": [
    {"id": "croup", "weight": 2.4},
    {"id": "inhaled-object", "weight": 1.9},
    {"id": "viral-uri-bronchitis", "weight": 1.0},
    {"id": "epiglottitis", "weight": 1.0},
    {"id": "anaphylaxis", "weight": 1.0},
    {"id": "deep-neck-abscess", "weight": 0.6},
    {"id": "diphtheria", "weight": 0.6},
    {"id": "asthma", "weight": 0.5}
   ],
   "injury": [
    {"id": "chest-injury", "weight": 3.0},
    {"id": "pneumothorax", "weight": 1.4},
    {"id": "inhaled-object", "weight": 0.6}
   ]
  }
 },
 "dizziness": {
  "title": "Dizziness, faint or unsteady",
  "ages": ["child"],
  "ddx": [
   {
    "id": "simple-faint",
    "tag": "Common",
    "clues": [
     {
      "text": "Standing, heat, hunger, blood, pain",
      "keywords": [
       "on standing",
       "standing long",
       "long standing",
       "assembly",
       "at assembly",
       "school assembly",
       "standing in line",
       "standing in sun",
       "hot day",
       "crowd",
       "blood test",
       "sight of blood",
       "after injection",
       "on getting up",
       "prayer",
       "standing",
       "empty stomach",
       "no breakfast",
       "hungry",
       "fasting"
      ]
     },
     {
      "text": "Pale, sweaty, vision grey, then slid down",
      "keywords": [
       "blurred vision",
       "vision grey",
       "vision black",
       "blackout of vision",
       "sweating",
       "nausea",
       "fainted",
       "faint",
       "collapsed",
       "collapse",
       "passed out",
       "blackout",
       "blacked out",
       "lost consciousness",
       "loss of consciousness",
       "syncope"
      ]
     },
     {
      "text": "Awake within a minute",
      "keywords": ["woke up", "awake within", "recovered", "few seconds", "1 minute", "one minute"]
     }
    ],
    "fromM": 48,
    "people": [
     {"fromM": 96, "add": 0.6}
    ],
    "said": [
     {
      "words": [
       "fainted",
       "faint",
       "collapsed",
       "collapse",
       "passed out",
       "blackout",
       "blacked out",
       "lost consciousness",
       "loss of consciousness",
       "syncope"
      ],
      "add": 1.2
     },
     {
      "words": [
       "on exertion",
       "on running",
       "while running",
       "when running",
       "during exercise",
       "while playing football",
       "during sports",
       "on climbing",
       "on effort",
       "with exercise",
       "during football",
       "sudden death in family",
       "sudden death in the family",
       "brother died suddenly",
       "sister died suddenly",
       "father died suddenly",
       "family sudden death"
      ],
      "add": -2.2
     }
    ]
   },
   {
    "id": "postural-hypotension",
    "tag": "Common",
    "clues": [
     {
      "text": "On getting up",
      "keywords": ["on getting up", "on standing", "getting up", "standing up"]
     },
     {
      "text": "Loose stools, vomiting, little to drink",
      "keywords": ["loose stools", "diarrhoea", "vomiting", "vomited", "vomits", "vomit", "not drinking", "less intake"]
     }
    ],
    "fromM": 36,
    "said": [
     {
      "words": ["loose stools", "diarrhoea", "not drinking", "less intake"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "anaemia",
    "tag": "Common",
    "clues": [
     {
      "text": "Pale, tired",
      "keywords": ["pale", "pallor", "tired", "weakness", "looks pale"]
     },
     {
      "text": "Heavy periods, worms, eats soil",
      "keywords": ["heavy periods", "worms", "eats soil", "pica", "bleeding", "black stool"]
     }
    ],
    "said": [
     {
      "words": ["pale", "pallor", "looks pale"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "ear-infection",
    "tag": "Common",
    "clues": [
     {
      "text": "Ear pain, or fever with a cold",
      "keywords": ["ear pain", "earache", "pulling ear", "ear discharge", "fever", "cold"]
     }
    ],
    "said": [
     {
      "words": ["ear pain", "earache", "pulling ear"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "ear-disease",
    "tag": "Common",
    "clues": [
     {
      "text": "Discharge, hears less",
      "keywords": ["ear discharge", "discharge from ear", "pus from ear", "hears less", "decreased hearing", "hearing loss"]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": ["ear discharge", "discharge from ear", "pus from ear", "decreased hearing", "hearing loss"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "benign-vertigo",
    "tag": "Common",
    "clues": [
     {
      "text": "Sudden, afraid, holds on, minutes",
      "keywords": [
       "afraid",
       "frightened",
       "holds on",
       "holding mother",
       "few minutes",
       "few seconds",
       "suddenly",
       "sudden",
       "clings"
      ]
     },
     {
      "text": "Plays at once after it",
      "keywords": ["playing", "plays normally", "normal in between", "normal after"]
     }
    ],
    "fromM": 12,
    "toM": 96,
    "people": [
     {"toM": 72, "add": 0.9}
    ]
   },
   {
    "id": "migraine",
    "tag": "Common",
    "clues": [
     {
      "text": "Headache with or after it",
      "keywords": [
       "throbbing",
       "pulsating",
       "one sided",
       "one side",
       "aura",
       "zigzag",
       "nausea",
       "vomiting",
       "photophobia",
       "noise",
       "light hurts",
       "better after sleep",
       "better with sleep",
       "headache"
      ]
     },
     {
      "text": "Light, noise, vomiting, relatives",
      "keywords": ["light", "noise", "mother has migraine", "family history"]
     }
    ],
    "fromM": 48,
    "people": [
     {"fromM": 84, "add": 0.6}
    ],
    "said": [
     {
      "words": ["headache", "migraine"],
      "add": 0.6
     }
    ]
   },
   {
    "id": "vestibular-neuritis",
    "tag": "Common",
    "clues": [
     {
      "text": "Spinning for hours to days",
      "keywords": [
       "spinning",
       "room spins",
       "room spinning",
       "vertigo",
       "head spinning",
       "everything spinning",
       "surroundings spinning",
       "giddiness",
       "giddy",
       "constant"
      ]
     },
     {
      "text": "After a cold, hears less",
      "keywords": ["cold last week", "after cold", "had cold", "hears less", "decreased hearing", "vomiting"]
     }
    ],
    "fromM": 36,
    "days": [
     {"from": 1, "to": 10, "add": 0.5}
    ]
   },
   {
    "id": "bppv",
    "tag": "Common",
    "clues": [
     {
      "text": "On turning in bed",
      "keywords": ["turning in bed", "turning head", "rolling over", "turning"]
     },
     {
      "text": "After a knock on the head",
      "keywords": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta"
      ]
     }
    ],
    "fromM": 60
   },
   {
    "id": "low-sugar",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Not eaten, ill, thin",
      "keywords": ["not eating", "not eaten", "empty stomach", "no breakfast", "fasting", "poor intake"]
     },
     {
      "text": "Insulin or tablets, alcohol",
      "keywords": ["insulin", "diabetic", "diabetes", "tablets", "drank alcohol"]
     },
     {
      "text": "Sweating, shaking, drowsy",
      "keywords": [
       "sweating",
       "shaking",
       "trembling",
       "drowsy",
       "confused",
       "confusion",
       "sleepy",
       "lethargic",
       "unconscious",
       "altered sensorium",
       "not responding"
      ]
     }
    ],
    "said": [
     {
      "words": ["insulin", "drank alcohol"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "epileptic-fit",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Jerks, stares, bit the tongue, wet",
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
       "stares",
       "blank look",
       "blank stare",
       "vacant stare",
       "jerking",
       "bit tongue",
       "tongue bite",
       "passed urine during",
       "wet himself",
       "wet herself",
       "twitching"
      ]
     },
     {
      "text": "Sleepy or confused after it",
      "keywords": ["sleepy after", "drowsy after", "confused after", "slept after", "confused"]
     }
    ],
    "said": [
     {
      "words": [
       "staring",
       "stares",
       "blank look",
       "blank stare",
       "vacant stare",
       "jerking",
       "bit tongue",
       "tongue bite",
       "passed urine during",
       "wet himself",
       "wet herself",
       "twitching",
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
    "id": "breath-holding",
    "tag": "Common",
    "clues": [
     {
      "text": "After crying, anger or pain",
      "keywords": [
       "after crying",
       "while crying",
       "when crying",
       "holds breath",
       "holding breath",
       "breath holding",
       "after scolding",
       "when angry",
       "after tantrum",
       "tantrum",
       "after hitting head",
       "after pain"
      ]
     },
     {
      "text": "Blue or pale, then limp",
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
       "stiff",
       "went limp"
      ]
     }
    ],
    "fromM": 5,
    "toM": 72,
    "said": [
     {
      "words": [
       "after crying",
       "while crying",
       "when crying",
       "holds breath",
       "holding breath",
       "breath holding",
       "after scolding",
       "when angry",
       "after tantrum",
       "tantrum",
       "after hitting head",
       "after pain"
      ],
      "add": 2.6
     }
    ]
   },
   {
    "id": "child-heart",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "While running or swimming",
      "keywords": [
       "on exertion",
       "on running",
       "while running",
       "when running",
       "during exercise",
       "while playing football",
       "during sports",
       "on climbing",
       "on effort",
       "with exercise",
       "during football",
       "swimming"
      ]
     },
     {
      "text": "No warning, or lying down",
      "keywords": ["without warning", "no warning", "lying down", "in sleep"]
     },
     {
      "text": "Known heart disease, or a sudden death in the family",
      "keywords": [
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
       "heart surgery",
       "sudden death in family",
       "sudden death in the family",
       "brother died suddenly",
       "sister died suddenly",
       "father died suddenly",
       "family sudden death",
       "murmur",
       "blue lips",
       "turns blue"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "on exertion",
       "on running",
       "while running",
       "when running",
       "during exercise",
       "while playing football",
       "during sports",
       "on climbing",
       "on effort",
       "with exercise",
       "during football",
       "sudden death in family",
       "sudden death in the family",
       "brother died suddenly",
       "sister died suddenly",
       "father died suddenly",
       "family sudden death",
       "fainted while running",
       "fainted while playing",
       "collapsed while running",
       "swimming"
      ],
      "add": 2.6
     },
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
    "id": "fast-heartbeat",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Racing heart before it",
      "keywords": [
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "fast heartbeat",
       "heart beating fast",
       "heart beats fast"
      ]
     },
     {
      "text": "Pale, chest pain",
      "keywords": ["pale", "chest pain"]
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
      "add": 2.2
     }
    ]
   },
   {
    "id": "slow-heartbeat",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "No warning, in sleep, or at a loud noise",
      "keywords": ["without warning", "no warning", "in sleep", "loud noise"]
     },
     {
      "text": "Took heart tablets",
      "keywords": ["heart tablets", "bp tablets", "grandmother tablets", "grandfather tablets"]
     }
    ],
    "fromM": 6
   },
   {
    "id": "after-virus-ataxia",
    "tag": "Common",
    "clues": [
     {
      "text": "Chickenpox or a virus weeks before",
      "keywords": [
       "chickenpox",
       "chicken pox",
       "after viral",
       "viral fever",
       "fever last week",
       "cold last week",
       "rash last week",
       "had fever"
      ]
     },
     {
      "text": "Drunken walk, but bright",
      "keywords": [
       "unsteady",
       "unsteady gait",
       "falls often",
       "falling often",
       "clumsy",
       "cannot walk straight",
       "staggering",
       "weakness of one side",
       "one sided weakness",
       "weakness",
       "playing",
       "active",
       "alert"
      ]
     }
    ],
    "fromM": 12,
    "toM": 144,
    "people": [
     {"toM": 84, "add": 0.4}
    ],
    "said": [
     {
      "words": ["chickenpox", "chicken pox"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "poisoning",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Tablets, syrup, alcohol, mushroom",
      "keywords": [
       "took tablets",
       "swallowed tablets",
       "sleeping tablets",
       "grandmother tablets",
       "grandfather tablets",
       "syrup",
       "antihistamine",
       "cough syrup",
       "alcohol",
       "drank alcohol",
       "ara",
       "cannabis",
       "kerosene",
       "pesticide",
       "mushroom",
       "poison",
       "after medicine"
      ]
     },
     {
      "text": "Sudden, drowsy, odd behaviour",
      "keywords": [
       "sudden",
       "suddenly",
       "odd behaviour",
       "drowsy",
       "confused",
       "confusion",
       "sleepy",
       "lethargic",
       "unconscious",
       "altered sensorium",
       "not responding"
      ]
     }
    ],
    "people": [
     {"fromM": 12, "toM": 60, "add": 0.6}
    ],
    "said": [
     {
      "words": [
       "took tablets",
       "swallowed tablets",
       "sleeping tablets",
       "grandmother tablets",
       "grandfather tablets",
       "syrup",
       "antihistamine",
       "cough syrup",
       "alcohol",
       "drank alcohol",
       "ara",
       "cannabis",
       "kerosene",
       "pesticide",
       "mushroom",
       "poison",
       "after medicine"
      ],
      "add": 1.8
     }
    ]
   },
   {
    "id": "medicine-dizziness",
    "tag": "Common",
    "clues": [
     {
      "text": "A new medicine",
      "keywords": [
       "after medicine",
       "new medicine",
       "started medicine",
       "phenytoin",
       "valproate",
       "carbamazepine",
       "streptomycin",
       "amikacin",
       "gentamicin",
       "antihistamine"
      ]
     }
    ],
    "said": [
     {
      "words": ["phenytoin", "valproate", "carbamazepine", "streptomycin", "amikacin"],
      "add": 1.5
     }
    ]
   },
   {
    "id": "space-occupying-lesion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Unsteady, worse over weeks",
      "keywords": [
       "unsteady",
       "unsteady gait",
       "falls often",
       "falling often",
       "clumsy",
       "cannot walk straight",
       "staggering",
       "weakness of one side",
       "one sided weakness",
       "weakness",
       "getting worse",
       "worsening",
       "clumsy",
       "falls often"
      ]
     },
     {
      "text": "Headache or vomiting in the morning",
      "keywords": [
       "worse in the morning",
       "worse in morning",
       "morning headache",
       "early morning",
       "on waking",
       "wakes from sleep",
       "wakes him from sleep",
       "wakes her from sleep",
       "wakes at night",
       "woken from sleep",
       "vomiting in the morning",
       "morning vomiting",
       "projectile"
      ]
     },
     {
      "text": "New squint, double vision",
      "keywords": ["squint", "double vision", "head tilt"]
     }
    ],
    "days": [
     {"from": 14, "add": 0.9}
    ],
    "said": [
     {
      "words": [
       "worse in the morning",
       "worse in morning",
       "morning headache",
       "early morning",
       "on waking",
       "wakes from sleep",
       "wakes him from sleep",
       "wakes her from sleep",
       "wakes at night",
       "woken from sleep",
       "vomiting in the morning",
       "morning vomiting",
       "projectile",
       "squint",
       "double vision"
      ],
      "add": 1
     }
    ]
   },
   {
    "id": "head-injury",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A blow to the head",
      "keywords": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta"
      ]
     },
     {
      "text": "Vomits, drowsy, headache",
      "keywords": [
       "vomiting",
       "vomited",
       "vomits",
       "vomit",
       "drowsy",
       "confused",
       "confusion",
       "sleepy",
       "lethargic",
       "unconscious",
       "altered sensorium",
       "not responding",
       "headache"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "fall",
       "fell",
       "fallen",
       "head injury",
       "hit head",
       "hit his head",
       "hit her head",
       "injury",
       "accident",
       "knocked",
       "struck",
       "rta"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "meningitis-encephalitis",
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
      "text": "Stiff neck, drowsy, odd",
      "keywords": [
       "neck stiffness",
       "stiff neck",
       "neck pain",
       "photophobia",
       "dislike of light",
       "drowsy",
       "confused",
       "confusion",
       "sleepy",
       "lethargic",
       "unconscious",
       "altered sensorium",
       "not responding",
       "confused",
       "headache"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "neck stiffness",
       "stiff neck",
       "neck pain",
       "photophobia",
       "dislike of light",
       "drowsy",
       "confused",
       "confusion",
       "sleepy",
       "lethargic",
       "unconscious",
       "altered sensorium",
       "not responding"
      ],
      "add": 1
     }
    ]
   },
   {
    "id": "stroke",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "One side weak, face or speech",
      "keywords": [
       "weak on one side",
       "weakness of one side",
       "one sided weakness",
       "one side weak",
       "weakness of right side",
       "weakness of left side",
       "right side weakness",
       "left side weakness",
       "face drooping",
       "facial deviation",
       "deviation of mouth",
       "mouth deviated",
       "cannot speak",
       "unable to speak",
       "slurred speech",
       "stroke",
       "hemiparesis",
       "hemiplegia"
      ],
      "told": true
     },
     {
      "text": "Heart disease, chickenpox, neck injury",
      "keywords": [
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
       "heart surgery",
       "chickenpox",
       "sickle",
       "neck injury"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "weak on one side",
       "weakness of one side",
       "one sided weakness",
       "one side weak",
       "weakness of right side",
       "weakness of left side",
       "right side weakness",
       "left side weakness",
       "face drooping",
       "facial deviation",
       "deviation of mouth",
       "mouth deviated",
       "cannot speak",
       "unable to speak",
       "slurred speech",
       "stroke",
       "hemiparesis",
       "hemiplegia"
      ],
      "add": 3
     }
    ]
   },
   {
    "id": "neurocysticercosis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pork, pigs, or a worm passed",
      "keywords": ["pork", "pigs", "pig", "worm", "tapeworm"]
     },
     {
      "text": "A fit or a headache",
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
       "headache"
      ]
     }
    ],
    "fromM": 24
   },
   {
    "id": "motion-sickness",
    "tag": "Common",
    "clues": [
     {
      "text": "In a car or bus",
      "keywords": ["car", "bus", "travel", "travelling", "in vehicle", "winding road"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": [
       "in car",
       "in bus",
       "while travelling",
       "travelling by bus",
       "travelling by car",
       "in vehicle",
       "winding road"
      ],
      "add": 2.4
     }
    ]
   },
   {
    "id": "anxiety-panic",
    "tag": "Common",
    "clues": [
     {
      "text": "Tingling, breathes fast, afraid",
      "keywords": ["tingling", "breathing fast", "afraid", "sighing", "numb fingers"]
     },
     {
      "text": "Exam, bullying, a loss; others at school too",
      "keywords": ["exam", "exams", "bullying", "worry", "stress", "others at school", "many students", "classmates"]
     }
    ],
    "fromM": 72,
    "said": [
     {
      "words": ["tingling", "exam", "exams", "classmates", "many students"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "gastroenteritis",
    "tag": "Common",
    "clues": [
     {
      "text": "Loose stools or vomiting",
      "keywords": ["loose stool", "loose stools", "diarrhoea", "watery stools"]
     }
    ],
    "said": [
     {
      "words": ["loose stool", "loose stools", "diarrhoea", "watery stools"],
      "add": 1
     }
    ]
   },
   {
    "id": "dka",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Thirst, passes a lot of urine, thin",
      "keywords": ["excessive thirst", "thirst", "polyuria", "passing a lot of urine", "weight loss", "losing weight"]
     },
     {
      "text": "Vomits, breathes deeply",
      "keywords": ["vomiting", "vomited", "vomits", "vomit", "deep breathing"]
     }
    ],
    "fromM": 9,
    "said": [
     {
      "words": ["excessive thirst", "thirst", "polyuria"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "carbon-monoxide",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bukhari or charcoal in a closed room",
      "keywords": ["bukhari", "charcoal", "closed room", "heater", "smoke"]
     },
     {
      "text": "Others ill, headache",
      "keywords": ["family ill", "others ill", "headache"]
     }
    ],
    "said": [
     {
      "words": ["bukhari", "charcoal", "heater"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "krait-bite",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Snake seen, or slept on the floor",
      "keywords": ["snake", "snake bite", "slept on floor", "sleeping on floor"]
     },
     {
      "text": "Drooping eyelids",
      "keywords": ["drooping eyelids", "ptosis", "double vision"]
     }
    ],
    "said": [
     {
      "words": ["snake", "snake bite", "drooping eyelids", "ptosis"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "acute-mountain-sickness",
    "tag": "Common",
    "clues": [
     {
      "text": "Came up in the last days",
      "keywords": [
       "high altitude",
       "laya",
       "lunana",
       "merak",
       "sakteng",
       "trek",
       "trekking",
       "came from india",
       "came from phuentsholing",
       "went to pass",
       "high pass",
       "just arrived"
      ]
     },
     {
      "text": "Headache, vomiting",
      "keywords": ["headache", "vomiting", "vomited", "vomits", "vomit"]
     }
    ],
    "fromM": 6,
    "said": [
     {
      "words": [
       "high altitude",
       "laya",
       "lunana",
       "merak",
       "sakteng",
       "trek",
       "trekking",
       "came from india",
       "came from phuentsholing",
       "went to pass",
       "high pass",
       "just arrived"
      ],
      "add": 2
     }
    ]
   },
   {
    "id": "heat-illness",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Hot day, sport, closed car",
      "keywords": ["hot day", "in the sun", "heat", "sun", "closed car"]
     }
    ],
    "said": [
     {
      "words": ["heat", "in the sun", "closed car"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "dengue",
    "tag": "Seasonal",
    "clues": [
     {
      "text": "Fever for days, now cold and weak",
      "keywords": ["fever", "bleeding", "retro orbital", "rash"]
     }
    ],
    "fromM": 12
   },
   {
    "id": "adrenal-crisis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Steroids stopped",
      "keywords": ["stopped steroid", "stopped steroids", "stopped prednisolone", "adrenal"]
     }
    ],
    "said": [
     {
      "words": ["stopped steroid", "stopped steroids", "stopped prednisolone"],
      "add": 2.6
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bruises, or a story that does not fit",
      "keywords": ["bruise", "bruises", "beaten", "shaken", "abuse"]
     }
    ],
    "people": [
     {"toM": 24, "add": 0.3}
    ]
   }
  ],
  "danger": [
   {
    "id": "heart",
    "ddx": "child-heart",
    "text": "Heart: faint while running or with no warning, a sudden death in the family"
   },
   {"id": "fit", "ddx": "epileptic-fit", "text": "Fit: jerks, stares, bit the tongue, sleepy after it"},
   {"id": "poison", "ddx": "poisoning", "text": "Poison: sudden, 1 to 5 years, drowsy or unsteady"},
   {
    "id": "tumour",
    "ddx": "space-occupying-lesion",
    "text": "Tumour: unsteady for weeks, vomits in the morning, squint"
   },
   {"id": "stroke", "ddx": "stroke", "text": "Stroke: one side weak, face or speech"},
   {"id": "sugar", "ddx": "low-sugar", "text": "Low sugar: not eaten, ill, sweaty, drowsy"}
  ],
  "course": [
   {
    "from": 0,
    "text": "a small child cannot say dizzy: look for falls, holding on, a sudden fright, vomiting, not wanting to walk"
   }
  ],
  "do": [
   {"text": "Ask someone who saw it, or see a video: before, during, after", "lead": true},
   {"text": "RBS now if drowsy, fitting, unsteady or not eating", "lead": true},
   {"text": "Pulse, murmur, BP lying and after 3 minutes standing; ECG once after any faint", "lead": true},
   {"text": "Walk heel to toe, finger to nose, eyes, ankle jerks; look in both ears", "lead": true},
   {"text": "Hb when pale"}
  ],
  "avoid": "Tablets for dizziness before a diagnosis; sport or swimming alone after a faint on effort",
  "approach": [
   {
    "title": "What does the family mean?",
    "points": [
     "Went pale and slid down, awake at once: a faint",
     "Jerked or stared, sleepy after it: a fit",
     "Room spins, holds on: ear, migraine, benign vertigo",
     "Walks like a drunk: poison, a virus, a tumour",
     "One side weak: stroke, or after a fit"
    ],
    "sources": ["guide"]
   },
   {
    "title": "Refer after a faint",
    "points": [
     "On effort, in water, lying down, with no warning or a racing heart",
     "Family: sudden death under 50",
     "Murmur or an abnormal ECG",
     "Hurt by the fall, or again and again"
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: spells of many children at one school (mass illness from worry: separate, reassure), Guillain-Barré illness, low potassium, vitamin B12 lack, a foreign body in the ear, pregnancy from the first periods on, and thyroid disease.",
  "moreWords": [
   "unsteady",
   "unsteady gait",
   "falls often",
   "falling often",
   "clumsy",
   "cannot walk straight",
   "staggering",
   "weakness of one side",
   "one sided weakness",
   "weakness",
   "breath holding",
   "holds breath",
   "staring spells",
   "clumsy",
   "falls often",
   "weak on one side",
   "one side weak",
   "blank stare"
  ],
  "extraExam": ["general", "standing-bp", "heart", "ears", "balance", "gait", "cns", "hydration", "head-scalp", "fundi"],
  "siteDdx": {
   "turning": [
    {"id": "benign-vertigo", "weight": 1.6},
    {"id": "bppv", "weight": 1.8},
    {"id": "ear-infection", "weight": 1.4},
    {"id": "vestibular-neuritis", "weight": 1.3},
    {"id": "migraine", "weight": 1.4},
    {"id": "ear-disease", "weight": 1.0},
    {"id": "space-occupying-lesion", "weight": 0.7},
    {"id": "postural-hypotension", "weight": 0.8},
    {"id": "motion-sickness", "weight": 0.4}
   ],
   "spinning": [
    {"id": "benign-vertigo", "weight": 1.9},
    {"id": "migraine", "weight": 1.8},
    {"id": "ear-infection", "weight": 1.5},
    {"id": "vestibular-neuritis", "weight": 1.4},
    {"id": "ear-disease", "weight": 1.0},
    {"id": "motion-sickness", "weight": 0.9},
    {"id": "space-occupying-lesion", "weight": 0.8},
    {"id": "poisoning", "weight": 0.7},
    {"id": "medicine-dizziness", "weight": 0.6},
    {"id": "bppv", "weight": 0.4},
    {"id": "anxiety-panic", "weight": 0.5},
    {"id": "epileptic-fit", "weight": 0.4},
    {"id": "head-injury", "weight": 0.4}
   ],
   "standing": [
    {"id": "simple-faint", "weight": 2.2},
    {"id": "postural-hypotension", "weight": 2.0},
    {"id": "anaemia", "weight": 1.8},
    {"id": "gastroenteritis", "weight": 0.9},
    {"id": "low-sugar", "weight": 1.0},
    {"id": "child-heart", "weight": 0.7},
    {"id": "anxiety-panic", "weight": 0.8},
    {"id": "fast-heartbeat", "weight": 0.5},
    {"id": "dengue", "weight": 0.4},
    {"id": "dka", "weight": 0.4},
    {"id": "adrenal-crisis", "weight": 0.1},
    {"id": "heat-illness", "weight": 0.5},
    {"id": "acute-mountain-sickness", "weight": 0.4}
   ],
   "faint": [
    {"id": "simple-faint", "weight": 2.4},
    {"id": "epileptic-fit", "weight": 1.6},
    {"id": "breath-holding", "weight": 1.5},
    {"id": "child-heart", "weight": 1.2},
    {"id": "low-sugar", "weight": 1.0},
    {"id": "fast-heartbeat", "weight": 0.7},
    {"id": "anaemia", "weight": 0.7},
    {"id": "slow-heartbeat", "weight": 0.6},
    {"id": "postural-hypotension", "weight": 0.9},
    {"id": "heat-illness", "weight": 0.4},
    {"id": "head-injury", "weight": 0.4},
    {"id": "poisoning", "weight": 0.5},
    {"id": "carbon-monoxide", "weight": 0.3},
    {"id": "anxiety-panic", "weight": 0.4}
   ],
   "unsteady": [
    {"id": "after-virus-ataxia", "weight": 1.8},
    {"id": "poisoning", "weight": 1.6},
    {"id": "space-occupying-lesion", "weight": 1.4},
    {"id": "ear-infection", "weight": 1.1},
    {"id": "benign-vertigo", "weight": 0.9},
    {"id": "medicine-dizziness", "weight": 0.9},
    {"id": "head-injury", "weight": 0.7},
    {"id": "meningitis-encephalitis", "weight": 0.8},
    {"id": "stroke", "weight": 0.6},
    {"id": "low-sugar", "weight": 0.6},
    {"id": "krait-bite", "weight": 0.4},
    {"id": "epileptic-fit", "weight": 0.5},
    {"id": "vestibular-neuritis", "weight": 0.8},
    {"id": "migraine", "weight": 0.6}
   ],
   "injury": [
    {"id": "head-injury", "weight": 3.0},
    {"id": "epileptic-fit", "weight": 0.8},
    {"id": "bppv", "weight": 0.7},
    {"id": "migraine", "weight": 0.5},
    {"id": "injury-abuse", "weight": 0.9}
   ],
   "stroke": [
    {"id": "stroke", "weight": 3.0},
    {"id": "epileptic-fit", "weight": 1.4},
    {"id": "migraine", "weight": 0.9},
    {"id": "space-occupying-lesion", "weight": 1.1},
    {"id": "meningitis-encephalitis", "weight": 0.9},
    {"id": "low-sugar", "weight": 0.8},
    {"id": "head-injury", "weight": 0.7},
    {"id": "neurocysticercosis", "weight": 0.7}
   ]
  }
 }
});
