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
 }
});
