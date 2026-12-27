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
      "text": "Began at the umbilicus, then moved to the right lower side",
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
      "text": "A viral URTI or sore throat before",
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
      "text": "On and off, periumbilical",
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
      "text": "Tachypnoea or respiratory distress",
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
      "text": "Bilious vomiting",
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
      "text": "Abdominal distension",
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
      "text": "Bilious vomiting",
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
      "text": "Purpura on the legs",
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
      "text": "Arthralgia",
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
      "text": "Diabetes, or thirst with polyuria",
      "keywords": ["diabetes", "diabetic", "dm", "t1dm", "t2dm", "polyuria", "polydipsia", "very thirsty", "thirsty"]
     },
     {
      "text": "Vomiting",
      "keywords": ["vomiting", "vomited", "vomits", "vomit"]
     },
     {
      "text": "Deep (Kussmaul) breathing",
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
      "text": "Jaundice or dark urine",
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
      "text": "Others with jaundice",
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
      "text": "Analgesics or steroids",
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
      "text": "Melaena or haematemesis",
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
      "text": "Abdominal distension",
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
      "text": "Facial swelling, legs or abdomen",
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
      "text": "Ptosis, diplopia, or dysphagia",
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
      "text": "Haematuria",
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
      "text": "A blow to the abdomen, or mumps",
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
      "text": "Jaundice or dark urine",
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
    "fromM": 108,
    "said": [
     {
      "words": [
       "painful periods",
       "painful period",
       "period pain",
       "period pains",
       "painful menses",
       "dysmenorrhoea",
       "dysmenorrhea",
       "menstrual cramps",
       "menstrual pain",
       "pain during periods",
       "first day of period"
      ],
      "add": 3
     }
    ]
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
      "text": "Syncope, or pain at the shoulder tip",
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
   {"id": "volvulus", "ddx": "volvulus", "text": "Volvulus: bilious vomiting, at any age"},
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
   {"id": "hernia", "ddx": "stuck-hernia", "text": "Incarcerated hernia: a groin lump that does not go back"},
   {
    "id": "torsion",
    "ddx": "testicular-torsion",
    "who": "m",
    "text": "Testicular torsion: he may say only that the abdomen hurts"
   },
   {"id": "peritonitis", "ddx": "peritonitis", "text": "Peritonitis: lies still, rigid, worse on every movement"},
   {"id": "pneumonia", "ddx": "pneumonia", "text": "Pneumonia: fever, tachypnoea, soft abdomen"},
   {"id": "dka", "ddx": "dka", "text": "DKA: thirst, polyuria, vomiting, deep (Kussmaul) breathing"},
   {"id": "hsp", "ddx": "hsp", "text": "HSP: purpura on the legs and buttocks, sore ankles"},
   {"id": "injury", "ddx": "injury-abuse", "text": "Injury or abuse: bruises, or a story that does not fit"},
   {
    "id": "obstruction",
    "ddx": "bowel-obstruction",
    "text": "Bowel obstruction: vomiting, abdominal distension, no stool"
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
    "away": "Send the urine: a child with a UTI may have only abdominal pain"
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
     "A young child cannot say where it hurts, and may point to the umbilicus for a sore throat, a pneumonia or a torsion."
    ],
    "sources": ["guide", "who-pocket2013"]
   },
   {
    "title": "By age",
    "points": [
     "2 months to 3 years: intussusception, incarcerated hernia, volvulus, UTI, gastroenteritis",
     "3 to 5 years: gastroenteritis, constipation, UTI, pneumonia, HSP, appendicitis (often late)",
     "6 to 12 years: appendicitis, constipation, functional pain, mesenteric adenitis, torsion, and in girls the ovary and periods"
    ],
    "sources": ["guide"]
   },
   {
    "title": "Signs that it is not functional",
    "points": [
     "Pain away from the umbilicus, or that wakes the child",
     "Weight loss or falling growth, fever, blood, green or repeated vomiting",
     "Jaundice, a mass, joint pain, a rash, sores at the anus"
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: malaria or dengue with fever (southern districts), giardiasis with long loose stools, inflammatory bowel disease, lactose intolerance, coeliac disease, sickle cell or thalassaemia, lead, migraine of the abdomen, and splenomegaly.",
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
      "text": "Rhinorrhoea, cough or sneezing",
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
      "text": "Others at home with a viral URTI",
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
      "text": "A viral URTI before",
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
      "text": "No rhinorrhoea or cough",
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
      "text": "Tachypnoea or respiratory distress",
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
      "text": "Cervical lymphadenopathy",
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
      "text": "Confusion, drowsiness or seizures",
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
      "text": "Oliguria",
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
      "text": "A seizure with the fever",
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
      "text": "Cough or rhinorrhoea",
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
      "text": "Oral ulcers",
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
      "text": "Contact with varicella",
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
      "text": "Furuncle, sore or hot red skin",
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
      "text": "Jaundice or dark urine",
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
      "text": "Pain in the right lower abdomen",
      "keywords": ["right lower", "right iliac", "rif", "rlq", "right lower abdominal pain", "pain moved to right"]
     },
     {
      "text": "Abdominal pain with vomiting",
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
    "text": "Meningitis: drowsy, irritable, stiff neck, bulging fontanelle, non-blanching rash"
   },
   {"id": "pneumonia", "ddx": "pneumonia", "text": "Pneumonia: tachypnoea, chest indrawing, grunting"},
   {"id": "malaria", "ddx": "malaria", "text": "Malaria: the south or India in the last months"},
   {
    "id": "severe-dengue",
    "ddx": "dengue",
    "text": "Severe dengue: abdominal pain, repeated vomiting, bleeding, drowsy as the fever falls"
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
   {
    "id": "leukaemia",
    "ddx": "leukaemia",
    "minDays": 7,
    "text": "Leukaemia: pale, bruises, bone pain, lymph nodes"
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
    "to": 4,
    "text": "most are viral; look for the source in the ears, throat, chest, urine, skin and joints. See again on day 3 if still hot"
   },
   {
    "from": 5,
    "to": 13,
    "text": "past most viral fevers: test for scrub typhus, dengue, malaria and typhoid; think of Kawasaki disease and a UTI; 7 days or more needs a hospital look"
   },
   {
    "from": 14,
    "text": "think of TB, typhoid, an abscess, bone infection, leukaemia and juvenile arthritis: refer"
   }
  ],
  "do": [
   {"text": "Danger signs first: drinks? vomits everything? seizures? drowsy?", "lead": true},
   {"text": "Count the breaths for a full minute; feel the hands and the capillary refill", "lead": true},
   {"text": "Undress: ears, throat, all the skin, joints, fontanelle", "lead": true},
   {"text": "Test the urine when no source is found, above all under 2 years"},
   {"text": "Malaria RDT if from a risk area, or after 7 days"}
  ],
  "avoid": "Aspirin; ibuprofen while dengue is possible; antibiotics without a source in a well child; cold baths",
  "approach": [
   {
    "title": "Ill or not?",
    "points": [
     "Any one IMNCI danger sign (cannot drink, vomits everything, seizures, drowsy or unconscious) with a fever or a stiff neck is very severe febrile disease: first injection of antibiotic, sugar, malaria test if at risk, and refer.",
     "How the child looks after the paracetamol tells you more than the height of the fever. One who smiles, drinks and plays is rarely very ill.",
     "2 to 3 months old with 38 °C or more: urine, blood tests and a hospital look, even if well."
    ],
    "sources": ["imnci2025", "guide"]
   },
   {
    "title": "Find the source",
    "points": [
     "Ears, throat, chest, urine, skin, joints, abdomen, neck and fontanelle, in every child.",
     "No source under 2 years: a UTI is the most common hidden cause.",
     "Count the breaths before you wake or undress the child: fast is 50 or more from 2 to 11 months, 40 or more from 1 to 5 years."
    ],
    "sources": ["imnci2025", "stg2024"]
   },
   {
    "title": "By the number of days",
    "points": [
     "1 to 4: viral infection, ear, throat, urine, chest, dengue, malaria",
     "5 to 13: scrub typhus, typhoid, dengue, Kawasaki disease, UTI",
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
      "text": "Rhinorrhoea or sneezing",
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
      "text": "Others at home with a viral URTI",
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
      "text": "Tachypnoea or respiratory distress",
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
      "text": "Pain on breathing, or abdominal pain",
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
      "text": "A viral URTI first",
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
      "text": "Tachypnoea or wheeze",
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
      "text": "Harsh stridor",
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
      "text": "With a viral URTI",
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
      "text": "Haemoptysis",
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
      "text": "Known heart trouble, or central cyanosis",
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
    "text": "Pneumonia: tachypnoea (50 or more under 1 year, 40 from 1 year), indrawing, grunting"
   },
   {"id": "croup", "ddx": "croup", "text": "Croup: a harsh stridor at rest"},
   {"id": "object", "ddx": "inhaled-object", "text": "Inhaled object: a choking fit, wheeze on one side"},
   {"id": "asthma", "ddx": "asthma", "text": "Severe asthma: cannot talk or drink, silent chest, drowsy"},
   {
    "id": "pertussis",
    "ddx": "pertussis",
    "text": "Pertussis: bouts, cyanotic spells, a young or unvaccinated child"
   },
   {
    "id": "heart",
    "ddx": "heart-failure",
    "text": "Heart failure: sweats with feeds, hepatomegaly, poor weight gain"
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
    "text": "most are colds, and last 1 to 2 weeks; tachypnoea, indrawing or stridor changes that"
   },
   {
    "from": 14,
    "to": 27,
    "text": "2 weeks or more: test for TB (IMNCI), and think of pertussis, asthma and an inhaled object"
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
     "Indrawing or tachypnoea is pneumonia. Fast is 50 or more from 2 to 11 months, 40 or more from 1 to 5 years.",
     "None of these: a cough or cold, no antibiotic."
    ],
    "sources": ["imnci2025"]
   },
   {
    "title": "What the cough sounds like",
    "points": [
     "Barking: croup",
     "Bouts with a whoop or vomiting: pertussis",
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
  "alsoConsider": "Also consider: reflux or milk going the wrong way (cough with feeds), a tic or habit cough (stops in sleep), an abscess or fluid in the chest, cystic fibrosis, HIV with pneumocystis pneumonia, lymphadenopathy pressing on the airway, and stomach worms passing through the lungs.",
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
      "text": "Rhinorrhoea, cough or hoarse voice",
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
      "text": "Tender lymph nodes in the neck, no cough",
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
      "text": "Oral ulcers",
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
      "text": "Harsh stridor",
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
      "text": "Harsh stridor, sits forward",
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
      "text": "Lymph nodes at the back of the neck or all over, or splenomegaly",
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
      "text": "Red eyes, cough and rhinorrhoea",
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
   {
    "id": "quinsy",
    "ddx": "peritonsillar-abscess",
    "text": "Peritonsillar abscess: worse on one side, cannot open the mouth"
   },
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
    "text": "most are viral and gone within a week; strep is likely from 5 years with fever, pus or tender lymph nodes and no cough"
   },
   {
    "from": 7,
    "text": "a week or more: think of infectious mononucleosis, a neck abscess, Kawasaki disease and a blood disorder"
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
    "title": "Viral or streptococcal?",
    "points": [
     "Rhinorrhoea, cough, hoarse voice, red eyes, mouth ulcers or under 3 years: a virus.",
     "Fever, pus on the tonsils, tender lymph nodes in front, no cough, 5 to 15 years: treat as strep for the full 10 days. Rheumatic heart disease is still seen in Bhutan.",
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
  "alsoConsider": "Also consider: a tooth abscess, herpangina, leukaemia or low white cells (ulcers, pus and an ill child), a severe drug eruption, a burn from a chemical or hot drink, and reflux.",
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
      "text": "Drowsy, confused or seizures",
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
      "text": "New squint, or vision worse",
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
      "text": "Facial puffiness, dark urine or oliguria",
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
      "text": "Eschar, grass or forest",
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
      "text": "Seizures, well between",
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
      "text": "Collapse, a seizure or vomiting at the start",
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
      "text": "Analgesics on most days",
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
   {"id": "bp", "ddx": "glomerulonephritis", "text": "Hypertension: facial puffiness, dark urine; measure it"},
   {"id": "shunt", "ddx": "hydrocephalus", "text": "Blocked shunt: headache, vomiting or sleepy"},
   {
    "id": "bleed",
    "ddx": "subarachnoid-haemorrhage",
    "text": "Intracranial haemorrhage: sudden and the worst ever"
   }
  ],
  "course": [
   {"from": 0, "to": 6, "text": "most are part of a viral fever; look for meningitis and injury"},
   {"from": 7, "to": 27, "text": "a week or more: sinusitis, migraine, vision, BP; look at the fundi"},
   {
    "from": 28,
    "text": "over 4 weeks: well between attacks points to migraine or tension; steadily worse points to raised pressure"
   }
  ],
  "do": [
   {"text": "BP with a child's cuff, and temperature", "lead": true},
   {"text": "Walk heel to toe, finger to nose, eye movements, pupils", "lead": true},
   {"text": "Fundi: swollen discs mean referral today", "lead": true},
   {"text": "Vision of each eye; head size under 3 years; weight and height"},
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
  "alsoConsider": "Also consider: anaemia, hypoglycaemia from missed meals, enteric fever, leptospirosis, sleep apnoea from large adenoids, idiopathic intracranial hypertension, a brain abscess (ear infection or blue heart disease), lead, and absence of sleep.",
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
      "text": "Bilious vomiting",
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
      "text": "Severe pain or abdominal distension",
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
      "text": "Bilious vomiting",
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
      "text": "Abdominal distension, no stool or flatus",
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
      "text": "Thirst and polyuria, or bed-wetting again",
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
      "text": "Drowsy, or deep (Kussmaul) breathing",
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
      "text": "Drowsy or seizures",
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
      "text": "Ear pain, or a viral URTI",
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
      "text": "Cough or tachypnoea",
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
      "text": "Jaundice or dark urine",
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
      "text": "Fever, then abdominal pain or bleeding",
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
      "text": "Burning in the upper abdomen",
      "keywords": ["burning", "epigastric", "epigastrium", "upper abdomen", "after spicy", "hunger pain"]
     },
     {
      "text": "Melaena, blood vomited, or ibuprofen",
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
      "text": "Pale, oliguria or puffy",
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
      "text": "Palpable purpura on the legs",
      "keywords": ["purple spots", "purpura", "rash on legs", "rash on legs and buttocks", "rash on buttocks"]
     },
     {
      "text": "Arthralgia or abdominal pain",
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
      "text": "Not growing, abdominal distension",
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
      "text": "Candidiasis, poor growth",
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
      "text": "TB contact, or abdominal distension",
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
   {
    "id": "green",
    "ddx": "volvulus",
    "text": "Intestinal obstruction or volvulus: bilious vomiting, abdominal distension"
   },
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
    "text": "Diabetes: vomiting with thirst, polyuria or deep (Kussmaul) breathing; check the sugar"
   },
   {
    "id": "brain",
    "ddx": "space-occupying-lesion",
    "text": "Meningitis or raised pressure: vomiting without loose stools, headache, drowsy"
   },
   {"id": "hus", "ddx": "hus", "minDays": 3, "text": "HUS: pale with oliguria a week after bloody stools"}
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
    "text": "Vomiting without loose stools is not gastroenteritis until urine, sugar, ears, chest, neck and abdomen are clear",
    "lead": true
   },
   {"text": "Undress: groins, testes, purpura"},
   {"text": "RBS when drowsy or breathing deeply"}
  ],
  "avoid": [
   {"text": "Loperamide and other medicines that stop the stool"},
   {"text": "Antibiotics for watery diarrhoea"},
   {"text": "Juice, sweet drinks and starving the child"}
  ],
  "approach": [
   {
    "title": "Degree of dehydration (IMNCI)",
    "points": [
     "Two of these are severe: drowsy, sunken eyes, cannot drink, skin pinch over 2 seconds: plan C, IV fluids now.",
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
  "alsoConsider": "Also consider: rotavirus vaccine reaction, food allergy, renal failure, an adrenal crisis (weak, dark skin folds), inborn errors in a small child who is ill on fasting, a Meckel pouch or polyp (much painless blood), pregnancy in an older girl, and vomiting brought on by the child or the carer.",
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
      "text": "Pain low in the abdomen, or vomiting",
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
    "id": "lichen-sclerosus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "White, thin skin, itch for months",
      "keywords": ["white skin", "white patch", "white patches", "for months", "months"]
     }
    ],
    "who": "f",
    "fromM": 24,
    "said": [
     {
      "words": ["white skin", "white patch", "white patches"],
      "add": 3
     }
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
      "text": "Vomiting or deep (Kussmaul) breathing",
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
      "text": "Facial puffiness or oliguria",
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
      "text": "Facial swelling, abdomen, legs or scrotum",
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
      "text": "Jaundice",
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
      "text": "Purpura on the legs",
      "keywords": ["purple spots", "purpura", "rash on legs", "rash on buttocks", "rash on legs and buttocks"]
     },
     {
      "text": "Arthralgia or abdominal pain",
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
      "text": "Oliguria, swollen",
      "keywords": ["little urine", "less urine", "no urine", "swelling", "puffy face"]
     },
     {
      "text": "After loose stools, a bite or a medicine",
      "keywords": ["loose stools", "diarrhoea", "snake bite", "after medicine", "ibuprofen", "gentamicin"]
     },
     {
      "text": "Deep (Kussmaul) breathing or drowsy",
      "keywords": ["deep breathing", "fast breathing", "drowsy", "fits"]
     }
    ]
   },
   {
    "id": "abdominal-tumour",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A mass, or an enlarging abdomen",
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
      "text": "Fever, red eyes or jaundice",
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
   {"id": "uti", "ddx": "uti", "text": "Pyelonephritis: fever without a cause under 2 years; test the urine"},
   {"id": "dka", "ddx": "dka", "text": "Diabetes: thirst, or wet again after being dry; RBS now"},
   {
    "id": "nephritis",
    "ddx": "glomerulonephritis",
    "text": "Nephritis: facial puffiness, cola urine; measure the BP"
   },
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
   {"text": "BP with a child's cuff; look for facial puffiness and ankle oedema", "lead": true},
   {"text": "Look at the genitals with the parent there; the abdomen for stool and bladder", "lead": true},
   {"text": "RBS with thirst, weight loss or new wetting"},
   {"text": "Low back and ankle jerks in wetting or retention"}
  ],
  "avoid": "A urine bag sample for culture; ciprofloxacin first; pulling the foreskin back",
  "approach": [
   {
    "title": "Cystitis or pyelonephritis?",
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
     "Cola colour with facial puffiness and hypertension: nephritis.",
     "Red with burning: infection. Red with no pain: feel for a mass, ultrasound.",
     "Dark with jaundice: hepatitis, or red cells breaking down."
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
   "itching of private part",
   "itching in private part",
   "itchy private part",
   "sore private part",
   "soreness of private part",
   "pain in private part",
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
    {"id": "injury-abuse", "weight": 0.4},
    {"id": "lichen-sclerosus", "weight": 0.3}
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
    {"id": "worms", "weight": 0.8},
    {"id": "lichen-sclerosus", "weight": 0.4}
   ],
   "sore": [
    {"id": "genital-ulcer", "weight": 2.6},
    {"id": "vaginitis", "weight": 1.2},
    {"id": "balanitis", "weight": 1.2},
    {"id": "injury-abuse", "weight": 1.2},
    {"id": "lichen-sclerosus", "weight": 0.6}
   ],
   "itch": [
    {"id": "vaginitis", "weight": 3.0},
    {"id": "worms", "weight": 2.2},
    {"id": "balanitis", "weight": 2.0},
    {"id": "uti", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.4},
    {"id": "lichen-sclerosus", "weight": 0.8}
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
      "text": "A furuncle or skin sore, or raw milk",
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
      "text": "A mass in the abdomen",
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
      "text": "Haematuria",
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
      "text": "Cough or tachypnoea",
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
   {"id": "cord", "ddx": "cauda-equina", "text": "Cord compression: weak legs, wet or soiled again; today"},
   {"id": "infection", "ddx": "spinal-infection", "text": "Infection: fever, will not sit, stand or bend"},
   {"id": "tb", "ddx": "spinal-tb", "text": "TB of the spine: weeks of pain, a hump, weight loss, TB at home"},
   {
    "id": "tumour",
    "ddx": "spinal-cancer",
    "text": "Tumour or leukaemia: at night, getting worse, pale, bruises"
   },
   {"id": "kidney", "ddx": "pyelonephritis", "text": "Pyelonephritis: fever, vomiting, tender loin"}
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
   {"text": "Feel the abdomen and the loins; test the urine"},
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
  "alsoConsider": "Also consider: a kidney abscess, pancreatitis, sickle cell disease, Scheuermann round back (stiff, teenagers), Guillain-Barré illness (back and leg pain, then weakness), herpes zoster, and a tethered cord.",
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
      "text": "A viral URTI 1 to 2 weeks before",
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
      "text": "Purpura on legs and buttocks",
      "keywords": ["purple spots", "purpura", "rash on legs", "rash on buttocks", "rash on legs and buttocks"]
     },
     {
      "text": "Abdominal pain",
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
      "text": "Runs and jumps; a bump below the patella",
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
      "text": "A wound, a bite or a furuncle",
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
      "text": "Fever and an eschar",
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
      "text": "Walks bent, right-sided abdominal pain",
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
    "text": "Septic arthritis or bone: fever, will not stand, cries when it is moved, one sore spot on a bone"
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
    "text": "fever with one joint is a septic joint until shown otherwise; after a viral URTI and without fever, an irritable hip"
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
      "text": "Tachypnoea or respiratory distress",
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
      "text": "Breathless, pale, very tired, palpitations",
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
      "text": "Palpitations that starts at once",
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
    "text": "Heart: pain or syncope while running, a murmur, a sudden death in the family"
   },
   {
    "id": "inflamed",
    "ddx": "pericarditis",
    "text": "Myocarditis: after a virus, pale, very tired, palpitations"
   },
   {"id": "lung", "ddx": "pneumothorax", "text": "Pneumothorax: sudden, one side, hard to breathe"},
   {"id": "pus", "ddx": "pleural-effusion", "text": "Empyema: pneumonia not better after 2 days"},
   {
    "id": "battery",
    "ddx": "swallowed-object",
    "text": "Battery in the oesophagus: chest pain, drools; X-ray now"
   }
  ],
  "course": [
   {
    "from": 0,
    "text": "only about 1 child in 100 with chest pain has a heart cause; the story finds it: running, syncope, palpitations, the family"
   }
  ],
  "do": [
   {"text": "Ask: does it come with running? syncope? palpitations? a sudden death in the family?", "lead": true},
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
     "Pain on effort, syncope, palpitations",
     "Known heart disease, Kawasaki or rheumatic fever before",
     "Sudden death under 50 in the family",
     "Murmur, late femoral pulses, hepatomegaly, or tachycardia at rest"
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
      "text": "Wheeze with a viral URTI",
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
      "text": "Stridor, at night",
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
      "text": "Urticaria or swollen lips",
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
      "text": "Tires, sweats, facial or pedal oedema",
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
      "text": "Arthralgia",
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
      "text": "Chest pain, palpitations, very tired",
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
      "text": "Palpitations",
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
      "text": "Deep (Kussmaul) breathing, vomiting, abdominal pain",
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
      "text": "Ptosis, choking",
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
      "text": "Ptosis, abdominal pain",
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
      "text": "Central cyanosis, worse at night",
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
      "text": "Oliguria, swollen",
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
   {"id": "allergy", "ddx": "anaphylaxis", "text": "Severe allergy: urticaria, swollen lips, vomiting, floppy"},
   {"id": "heart", "ddx": "heart-failure", "text": "Heart: hepatomegaly, sweats on feeds, tachycardia, murmur"},
   {"id": "acid", "ddx": "dka", "text": "Diabetes: deep (Kussmaul) breathing with a clear chest; RBS"},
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
     "Stridor: croup, an object, severe allergy, epiglottitis",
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
     "Cannot drink, drowsy, seizures, blue",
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
  "title": "Dizziness, syncope or unsteadiness",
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
      "text": "Ear pain, or fever with a viral URTI",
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
      "text": "After a viral URTI, hears less",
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
      "text": "Palpitations before it",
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
      "text": "Varicella or a virus weeks before",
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
      "text": "New squint, diplopia",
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
      "text": "Hemiparesis, face or speech",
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
      "text": "Heart disease, varicella, neck injury",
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
      "text": "A seizure or a headache",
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
      "text": "Ptosis",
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
   {"id": "stroke", "ddx": "stroke", "text": "Stroke: hemiparesis, face or speech"},
   {"id": "sugar", "ddx": "low-sugar", "text": "Hypoglycaemia: not eaten, ill, sweaty, drowsy"}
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
   {
    "text": "Pulse, murmur, BP lying and after 3 minutes standing; ECG once after any syncopal episode",
    "lead": true
   },
   {"text": "Walk heel to toe, finger to nose, eyes, ankle jerks; look in both ears", "lead": true},
   {"text": "Hb when pale"}
  ],
  "avoid": "Tablets for dizziness before a diagnosis; sport or swimming alone after a faint on effort",
  "approach": [
   {
    "title": "What does the family mean?",
    "points": [
     "Went pale and slid down, awake at once: syncope",
     "Jerked or stared, sleepy after it: a seizure",
     "Room spins, holds on: ear, migraine, benign vertigo",
     "Walks like a drunk: poison, a virus, a tumour",
     "Hemiparesis: stroke, or after a seizure"
    ],
    "sources": ["guide"]
   },
   {
    "title": "Refer after syncope",
    "points": [
     "On effort, in water, lying down, with no warning or palpitations",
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
   "blank stare",
   "dizziness, faint or unsteady"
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
 },
 "rash-itch": {
  "ages": ["child"],
  "ddx": [
   {
    "id": "scabies",
    "tag": "Common",
    "clues": [
     {
      "text": "Worse at night",
      "keywords": ["worse at night", "more at night", "at night", "cannot sleep", "wakes at night", "night itching"]
     },
     {
      "text": "Others at home, school or hostel itch",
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
      "text": "Finger webs, wrists, waist, buttocks or genitals",
      "keywords": [
       "finger webs",
       "finger web",
       "web spaces",
       "webspaces",
       "between the fingers",
       "between fingers",
       "wrist",
       "wrists",
       "waist",
       "belt line",
       "buttocks",
       "nipples",
       "around the nipples",
       "penis",
       "scrotum",
       "armpits",
       "axillae",
       "groin"
      ]
     },
     {
      "text": "Palms and soles of a baby",
      "keywords": ["palms and soles", "soles", "palms"]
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
      "add": 0.8
     }
    ]
   },
   {
    "id": "eczema",
    "tag": "Common",
    "clues": [
     {
      "text": "Folds, or a baby's cheeks, on and off",
      "keywords": [
       "elbow folds",
       "behind the knees",
       "behind knees",
       "flexures",
       "folds of elbow",
       "cheeks",
       "on and off",
       "since infancy",
       "neck folds"
      ]
     },
     {
      "text": "Asthma, hay fever, or eczema in the family",
      "keywords": [
       "asthma",
       "asthmatic",
       "hay fever",
       "allergic rhinitis",
       "atopic",
       "atopy",
       "eczema in the family",
       "known eczema",
       "eczema since childhood"
      ]
     },
     {
      "text": "Worse with soap, wool, sweat, cold or the bukhari",
      "keywords": ["worse with soap", "worse with wool", "worse in winter", "woollen", "winter", "bukhari"]
     },
     {
      "text": "Thick from scratching, or wet and oozing",
      "keywords": ["oozing", "weeping", "wet", "thickened", "thick from scratching", "lichenification"]
     }
    ],
    "said": [
     {
      "words": ["elbow folds", "behind the knees", "behind knees", "flexures", "eczema"],
      "add": 1
     }
    ]
   },
   {
    "id": "bites-stings",
    "tag": "Common",
    "clues": [
     {
      "text": "In a line or a group, new each morning",
      "keywords": [
       "in a line",
       "in a row",
       "in lines",
       "in groups",
       "clusters",
       "new each morning",
       "every morning",
       "on waking"
      ]
     },
     {
      "text": "Farm, forest, grass, leeches or ticks",
      "keywords": ["farm", "forest", "jungle", "grass", "field", "gardening", "leeches", "ticks", "trek", "woods"]
     },
     {
      "text": "A thin winding line that moves; barefoot on wet soil",
      "keywords": ["winding", "serpiginous", "moving line", "line that moves", "snake like", "barefoot", "beach", "wet soil"]
     },
     {
      "text": "Animals in the house, fleas",
      "keywords": ["fleas", "cat", "dog", "pets", "chickens"]
     },
     {
      "text": "Bite or sting",
      "keywords": [
       "insect bite",
       "mosquito",
       "mosquitoes",
       "flea",
       "bedbug",
       "bed bugs",
       "bee",
       "wasp",
       "hornet",
       "sting",
       "stung",
       "ant bite"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "insect bite",
       "mosquito",
       "mosquitoes",
       "bee",
       "wasp",
       "hornet",
       "sting",
       "stung",
       "many stings",
       "many bees",
       "many wasps",
       "many hornets",
       "swarm",
       "10 stings",
       "11 stings",
       "12 stings",
       "13 stings",
       "14 stings",
       "15 stings",
       "16 stings",
       "17 stings",
       "18 stings",
       "19 stings",
       "20 stings",
       "21 stings",
       "22 stings",
       "23 stings",
       "24 stings",
       "25 stings",
       "26 stings",
       "27 stings",
       "28 stings",
       "29 stings",
       "30 stings",
       "31 stings",
       "32 stings",
       "33 stings",
       "34 stings",
       "35 stings",
       "36 stings",
       "37 stings",
       "38 stings",
       "39 stings",
       "40 stings",
       "41 stings",
       "42 stings",
       "43 stings",
       "44 stings",
       "45 stings",
       "46 stings",
       "47 stings",
       "48 stings",
       "49 stings",
       "50 stings",
       "51 stings",
       "52 stings",
       "53 stings",
       "54 stings",
       "55 stings",
       "56 stings",
       "57 stings",
       "58 stings",
       "59 stings",
       "60 stings",
       "61 stings",
       "62 stings",
       "63 stings",
       "64 stings",
       "65 stings",
       "66 stings",
       "67 stings",
       "68 stings",
       "69 stings",
       "70 stings",
       "71 stings",
       "72 stings",
       "73 stings",
       "74 stings",
       "75 stings",
       "76 stings",
       "77 stings",
       "78 stings",
       "79 stings",
       "80 stings",
       "81 stings",
       "82 stings",
       "83 stings",
       "84 stings",
       "85 stings",
       "86 stings",
       "87 stings",
       "88 stings",
       "89 stings",
       "90 stings",
       "91 stings",
       "92 stings",
       "93 stings",
       "94 stings",
       "95 stings",
       "96 stings",
       "97 stings",
       "98 stings",
       "99 stings"
      ],
      "add": 1.2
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
      "add": -2
     }
    ]
   },
   {
    "id": "impetigo",
    "tag": "Common",
    "clues": [
     {
      "text": "Yellow or honey-coloured crusts",
      "keywords": [
       "honey coloured",
       "honey colored",
       "yellow crusts",
       "yellow crust",
       "golden crusts",
       "crusts",
       "crusted",
       "crusting"
      ]
     },
     {
      "text": "Began on a scratch, a bite, scabies or eczema",
      "keywords": ["scratched", "after scratching", "insect bite", "on scabies", "on eczema", "known eczema"]
     },
     {
      "text": "Others at home with sores",
      "keywords": ["others with sores", "children with sores", "child with sores"]
     },
     {
      "text": "Sores round the nose and mouth",
      "keywords": ["around mouth", "around the mouth", "around nose", "around the nose", "near nose", "sores on face"]
     }
    ],
    "said": [
     {
      "words": ["yellow crusts", "yellow crust", "honey coloured", "crusts", "crusted", "sores with pus", "pus filled"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "viral-rash",
    "tag": "Common",
    "clues": [
     {
      "text": "Fever fell, then the rash",
      "keywords": ["fever before", "after fever", "fever gone", "fever subsided", "rash after fever"]
     },
     {
      "text": "A viral URTI, others ill",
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
       "others ill",
       "school"
      ]
     },
     {
      "text": "Red cheeks, lace-like rash",
      "keywords": ["red cheeks", "slapped cheek", "lace like", "lacy"]
     }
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
      "add": 0.8
     },
     {
      "words": [
       "for weeks",
       "for months",
       "months",
       "itchy at night",
       "worse at night",
       "more at night",
       "at night",
       "cannot sleep",
       "wakes at night",
       "night itching"
      ],
      "add": -1.5
     }
    ]
   },
   {
    "id": "fungal-skin",
    "tag": "Common",
    "clues": [
     {
      "text": "A ring: raised scaly edge, clear in the middle",
      "keywords": [
       "ring",
       "rings",
       "clear centre",
       "clear center",
       "central clearing",
       "clearing in the middle",
       "raised edge scaly",
       "scaly edge",
       "ring at the edge",
       "active edge",
       "annular",
       "well defined edge",
       "spreading edge"
      ]
     },
     {
      "text": "Scalp: bald, scaly",
      "keywords": ["bald patch", "bald", "hair loss", "patchy hair loss", "broken hairs", "scaly scalp"]
     },
     {
      "text": "Animals, or others with it",
      "keywords": ["puppy", "kitten", "cat", "calf", "dog", "pets", "others at school"]
     },
     {
      "text": "A mixed or steroid cream was used",
      "keywords": [
       "mixed cream",
       "combination cream",
       "shop cream",
       "cream from shop",
       "cream from the shop",
       "cream from pharmacy",
       "cream from the pharmacy",
       "quadriderm",
       "panderm",
       "betnovate",
       "betamethasone",
       "clobetasol",
       "dermovate",
       "steroid cream",
       "skin lite",
       "fourderm",
       "candid b",
       "over the counter cream",
       "otc cream"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "ring",
       "rings",
       "ring shaped",
       "ringworm",
       "clear centre",
       "bald patch",
       "patchy hair loss",
       "hair loss",
       "loss of hair"
      ],
      "add": 1.4
     }
    ]
   },
   {
    "id": "urticaria",
    "tag": "Common",
    "clues": [
     {
      "text": "Each one is gone within a day, moves about",
      "keywords": [
       "gone within a day",
       "within a day",
       "gone by evening",
       "gone by morning",
       "moves about",
       "moving about",
       "changes place",
       "different places",
       "disappears",
       "comes and goes",
       "come and go",
       "appear and disappear"
      ]
     },
     {
      "text": "Food, a medicine, a sting or a viral URTI before it",
      "keywords": [
       "after eating",
       "after food",
       "after fish",
       "after egg",
       "after eggs",
       "after pork",
       "after mushrooms",
       "had a cold",
       "new medicine",
       "new medicines",
       "new tablet",
       "new tablets",
       "new drug",
       "after medicine",
       "after a medicine",
       "after taking medicine",
       "after taking tablets",
       "after taking tablet",
       "after tablets",
       "after antibiotics",
       "after antibiotic",
       "after an injection",
       "after injection",
       "started medicine",
       "started tablets",
       "started treatment",
       "traditional medicine",
       "herbal",
       "enalapril"
      ]
     },
     {
      "text": "With a viral URTI or fever",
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
      "text": "Wheals or urticaria",
      "keywords": ["wheals", "wheal", "hives", "urticaria", "welts"]
     }
    ],
    "said": [
     {
      "words": ["wheals", "wheal", "hives", "urticaria", "welts"],
      "add": 1.4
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
      "text": "Loose stools, or after antibiotics",
      "keywords": ["loose stools", "loose stool", "diarrhoea", "antibiotic", "antibiotics"]
     },
     {
      "text": "White patches in the mouth",
      "keywords": ["white patches in mouth", "white tongue", "oral thrush", "thrush"]
     }
    ],
    "toM": 36,
    "said": [
     {
      "words": ["nappy", "diaper", "napkin", "nappy area", "diaper area", "nappy rash", "diaper rash"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "chickenpox",
    "tag": "Common",
    "clues": [
     {
      "text": "Spots, blisters and crusts together",
      "keywords": [
       "different stages",
       "spots blisters and crusts",
       "crops",
       "in crops",
       "blisters",
       "vesicles",
       "fluid filled",
       "crusts"
      ]
     },
     {
      "text": "Trunk and face first, scalp and mouth too",
      "keywords": [
       "began on the trunk",
       "started on the trunk",
       "trunk first",
       "started on the chest",
       "began on the chest",
       "started on face",
       "in the scalp"
      ]
     },
     {
      "text": "Someone near has it, or never had it",
      "keywords": [
       "contact with chickenpox",
       "chickenpox contact",
       "roommate had chickenpox",
       "roommate has chickenpox",
       "friend has chickenpox",
       "brother has chickenpox",
       "sister has chickenpox",
       "child has chickenpox",
       "son has chickenpox",
       "daughter has chickenpox",
       "never had chickenpox",
       "chickenpox in hostel",
       "chickenpox in school"
      ]
     },
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "rigors", "chills", "shivering", "high temperature"]
     }
    ],
    "said": [
     {
      "words": ["different stages", "crops", "in crops", "chickenpox contact", "contact with chickenpox", "fluid filled"],
      "add": 1.4
     },
     {
      "words": ["months", "for months", "for weeks"],
      "add": -1.2
     }
    ]
   },
   {
    "id": "hfmd",
    "tag": "Common",
    "clues": [
     {
      "text": "Palms, soles, buttocks",
      "keywords": ["palms and soles", "palms", "soles", "hands and feet", "hand and foot", "buttocks"]
     },
     {
      "text": "Oral ulcers",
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
      "text": "Others at school or crèche",
      "keywords": ["others ill", "school", "creche", "daycare", "crèche"]
     }
    ],
    "toM": 132,
    "said": [
     {
      "words": ["hands and feet", "palms and soles"],
      "add": 1.2
     },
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
      "add": 1
     }
    ]
   },
   {
    "id": "prickly-heat",
    "tag": "Common",
    "clues": [
     {
      "text": "Hot weather, the south, heavy work or a fever",
      "keywords": [
       "hot weather",
       "hot and humid",
       "humid",
       "hot day",
       "phuentsholing",
       "gelephu",
       "samdrup jongkhar",
       "samtse",
       "sarpang",
       "sweating",
       "sweats a lot"
      ]
     },
     {
      "text": "Folds, back, under tight clothes",
      "keywords": ["in the folds", "folds", "under clothes", "tight clothes", "neck and back"]
     },
     {
      "text": "Tiny, prickling",
      "keywords": ["tiny bumps", "tiny", "prickling", "prickly", "pricking"]
     },
     {
      "text": "Wrapped warm",
      "keywords": ["wrapped", "many clothes", "overdressed", "warm clothes"]
     }
    ],
    "said": [
     {
      "words": ["tiny bumps", "prickly heat", "prickling", "hot weather", "sweating"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "molluscum-warts",
    "tag": "Common",
    "clues": [
     {
      "text": "Dimple in the middle",
      "keywords": ["dimple", "dimpled", "central dent", "umbilicated", "shiny bumps", "pearly", "molluscum"]
     },
     {
      "text": "Rough lump on hand or sole",
      "keywords": ["wart", "warts", "rough lump", "rough lumps"]
     },
     {
      "text": "For weeks, does not itch",
      "keywords": ["for weeks", "weeks", "months", "not itchy", "no itching"]
     }
    ],
    "said": [
     {
      "words": ["wart", "warts", "molluscum", "dimple", "dimpled", "umbilicated", "shiny bumps", "pearly"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "lice",
    "tag": "Common",
    "clues": [
     {
      "text": "Itchy scalp",
      "keywords": [
       "scalp",
       "hair loss",
       "bald patch",
       "bald",
       "dandruff",
       "head itching",
       "itchy scalp",
       "in hair",
       "in the hair"
      ]
     },
     {
      "text": "Behind the ears and at the nape",
      "keywords": ["behind the ears", "behind ears", "nape", "back of the neck", "back of neck"]
     },
     {
      "text": "School, hostel, monastery, shared combs or beds",
      "keywords": [
       "hostel",
       "boarding",
       "boarding school",
       "monastery",
       "dratshang",
       "shedra",
       "nunnery",
       "barracks",
       "army camp",
       "labour camp",
       "prison",
       "jail",
       "crowded",
       "shared comb",
       "shares comb",
       "shares bed",
       "school"
      ]
     },
     {
      "text": "Lice or nits seen",
      "keywords": ["lice", "louse", "nits"]
     }
    ],
    "fromM": 18,
    "said": [
     {
      "words": ["lice", "louse", "nits", "head itching", "itchy scalp", "itching of scalp"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "boil",
    "tag": "Common",
    "clues": [
     {
      "text": "A sore lump with a yellow head, soft in the middle",
      "keywords": ["yellow head", "white head", "fluctuant", "soft in the middle", "painful lump", "tender lump", "hot lump"]
     },
     {
      "text": "Neck, axilla, buttock, groin, inner thigh",
      "keywords": ["armpit", "axilla", "buttock", "buttocks", "inner thigh", "neck"]
     },
     {
      "text": "The same before",
      "keywords": ["recurrent", "again and again", "same before", "repeated"]
     },
     {
      "text": "Furuncle or abscess",
      "keywords": ["boil", "boils", "abscess", "furuncle", "pus"]
     }
    ],
    "said": [
     {
      "words": ["boil", "boils", "abscess", "furuncle"],
      "add": 2
     }
    ]
   },
   {
    "id": "cellulitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Red, hot, spreading, no clear edge",
      "keywords": [
       "spreading",
       "spreading redness",
       "red spreading",
       "red and hot",
       "hot and red",
       "red hot",
       "warm and red",
       "hot to touch",
       "red and swollen",
       "erythema"
      ]
     },
     {
      "text": "Hot swollen eyelid",
      "keywords": ["swollen eyelids", "round the eye", "around the eye", "eyelid red"]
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
      "text": "A bite or wound before",
      "keywords": ["wound", "cut", "thorn", "insect bite", "scratch"]
     }
    ],
    "said": [
     {
      "words": [
       "red and hot",
       "hot and red",
       "spreading redness",
       "swollen eyelid",
       "swelling around eye",
       "red swollen",
       "red and swollen",
       "swollen and red",
       "swollen leg",
       "swollen arm"
      ],
      "add": 1.4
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
      "add": 0.8
     }
    ]
   },
   {
    "id": "pale-patches",
    "tag": "Common",
    "clues": [
     {
      "text": "Pale patches on the cheeks",
      "keywords": ["pale patches", "white patches", "pale patch", "white patch", "cheeks", "light patches"]
     },
     {
      "text": "A little scaly, worse in summer",
      "keywords": ["scaly", "dry", "summer", "after sun"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": ["pale patches", "white patches", "pale patch", "white patch", "light patches"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "contact-dermatitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Watch, ring, shoe, hair dye, new soap or cream, a plant",
      "keywords": [
       "watch",
       "watch strap",
       "ring",
       "necklace",
       "earring",
       "earrings",
       "belt buckle",
       "belt",
       "slippers",
       "sandals",
       "shoes",
       "hair dye",
       "henna",
       "perfume",
       "deodorant",
       "balm",
       "adhesive",
       "plaster",
       "new soap",
       "new cream",
       "new shampoo",
       "cosmetic",
       "cosmetics",
       "nickel",
       "plant",
       "poison ivy",
       "nettle",
       "after weeding"
      ]
     },
     {
      "text": "Sharp shape, only where it touched",
      "keywords": [
       "only where it touched",
       "sharp edge",
       "shape of",
       "straight line",
       "in a line",
       "linear",
       "streaks",
       "under the strap"
      ]
     },
     {
      "text": "The same before with the same thing",
      "keywords": ["same before", "each time", "every time"]
     },
     {
      "text": "Licks the lips; shoe, elastic, plant",
      "keywords": ["licks lips", "lip licking", "shoes", "slippers", "elastic", "plant", "plants", "henna", "plaster"]
     }
    ],
    "said": [
     {
      "words": ["licks lips", "lip licking", "only where it touched", "henna", "earring"],
      "add": 1
     }
    ]
   },
   {
    "id": "seborrhoeic-dermatitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Greasy scale on the scalp",
      "keywords": ["greasy", "yellow scale", "yellow scales", "cradle cap", "scalp"]
     },
     {
      "text": "Brows, behind the ears, folds",
      "keywords": ["eyebrows", "behind ears", "behind the ears", "folds"]
     },
     {
      "text": "Does not itch",
      "keywords": ["not itchy", "no itching", "feeding well", "playful"]
     }
    ],
    "toM": 12,
    "said": [
     {
      "words": ["cradle cap", "greasy", "yellow scale", "yellow scales", "scalp"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "medicine-rash",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A new medicine in the last weeks",
      "keywords": [
       "new medicine",
       "after medicine",
       "after a medicine",
       "after taking medicine",
       "after antibiotic",
       "after antibiotics",
       "after amoxicillin",
       "amoxicillin",
       "cotrimoxazole",
       "co trimoxazole",
       "carbamazepine",
       "phenytoin",
       "phenobarbitone",
       "on treatment for fits"
      ]
     },
     {
      "text": "One round dark patch that comes back at the same place",
      "keywords": [
       "same place",
       "same spot",
       "same site",
       "one dark patch",
       "one round patch",
       "one dark round patch",
       "dark round patch",
       "single dark patch",
       "fixed drug eruption"
      ]
     },
     {
      "text": "Both sides, began on the trunk",
      "keywords": ["both sides", "symmetrical", "symmetric", "began on the trunk", "started on the trunk", "trunk first"]
     },
     {
      "text": "The same after a medicine before",
      "keywords": [
       "last time after taking",
       "previous reaction",
       "reaction before",
       "drug allergy before",
       "same after tablets"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "new medicine",
       "after medicine",
       "after a medicine",
       "after taking medicine",
       "after antibiotic",
       "after antibiotics",
       "after amoxicillin",
       "amoxicillin",
       "cotrimoxazole",
       "co trimoxazole",
       "carbamazepine",
       "phenytoin",
       "phenobarbitone",
       "on treatment for fits"
      ],
      "add": 1.4
     }
    ]
   },
   {
    "id": "anaphylaxis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Short of breath, wheeze or a tight throat",
      "keywords": [
       "breathless",
       "breathlessness",
       "difficulty breathing",
       "short of breath",
       "wheeze",
       "wheezing",
       "hoarse",
       "hoarse voice",
       "tight throat",
       "throat tightness",
       "throat swelling",
       "swollen tongue",
       "tongue swelling",
       "noisy breathing",
       "stridor"
      ]
     },
     {
      "text": "Hypotension, syncope or vomiting",
      "keywords": [
       "low bp",
       "hypotension",
       "bp 80",
       "bp 70",
       "bp 60",
       "fainted",
       "collapsed",
       "vomiting",
       "vomited",
       "vomits",
       "vomit"
      ]
     },
     {
      "text": "Minutes after food, a sting or a medicine",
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
      "text": "Urticaria, swollen lips",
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
     }
    ],
    "said": [
     {
      "words": ["swollen lips", "lip swelling", "swollen tongue", "wheeze", "difficulty breathing", "hoarse"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "meningitis-encephalitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever, very ill within hours",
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
       "very ill"
      ]
     },
     {
      "text": "Does not fade on pressing",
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
      "text": "Drowsy, irritable, stiff neck",
      "keywords": ["drowsy", "irritable", "stiff neck", "neck stiffness", "headache", "vomiting"]
     }
    ],
    "said": [
     {
      "words": [
       "do not fade",
       "does not fade",
       "not fading",
       "non blanching",
       "do not blanch",
       "does not blanch",
       "purple spots",
       "purple rash",
       "purpura",
       "petechiae"
      ],
      "add": 1.4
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
      "add": 0.8
     }
    ]
   },
   {
    "id": "sepsis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Danger sign: drowsy, will not drink, cold hands",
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
       "limp and pale"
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
      "add": 1.4
     }
    ]
   },
   {
    "id": "measles-rubella",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Red, watery eyes",
      "keywords": ["red eyes", "red eye", "eyes red", "conjunctivitis", "watery eyes", "eye discharge"]
     },
     {
      "text": "Cough or rhinorrhoea",
      "keywords": ["cough", "runny nose", "coryza"]
     },
     {
      "text": "From the face down",
      "keywords": [
       "from the face down",
       "started on the face",
       "began on the face",
       "behind the ears first",
       "face then body",
       "face first"
      ]
     },
     {
      "text": "Not vaccinated, travel, or a case near",
      "keywords": [
       "outbreak",
       "cases in village",
       "others with same rash",
       "contact with measles",
       "measles contact",
       "not vaccinated",
       "unvaccinated",
       "never vaccinated",
       "vaccine not taken",
       "from india",
       "travel to india",
       "travelled to india"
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
     }
    ],
    "fromM": 4,
    "said": [
     {
      "words": ["red eyes", "from the face down", "started on the face", "measles contact", "not vaccinated"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "scarlet-fever",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sore throat",
      "keywords": ["sore throat", "throat pain"]
     },
     {
      "text": "Rough red skin, red tongue",
      "keywords": ["sandpaper", "rough rash", "rough skin", "strawberry tongue", "red tongue", "red all over"]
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
    "fromM": 24,
    "said": [
     {
      "words": ["sandpaper", "rough rash", "strawberry tongue", "sore throat", "throat pain"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "kawasaki",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever for 5 days or more",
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
      "text": "Red eyes, red cracked lips",
      "keywords": ["red eyes", "red lips", "cracked lips", "strawberry tongue"]
     },
     {
      "text": "Swollen or peeling hands and feet",
      "keywords": ["swollen hands", "swollen feet", "peeling fingers", "peeling of fingers", "swelling of hands"]
     }
    ],
    "toM": 120,
    "days": [
     {"from": 5, "to": 21, "add": 0.4}
    ],
    "said": [
     {
      "words": ["cracked lips", "red lips", "peeling fingers", "swollen hands"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "hsp",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Raised, on legs and buttocks",
      "keywords": ["legs and buttocks", "on legs", "on the legs", "buttocks", "both legs", "raised purple"]
     },
     {
      "text": "Abdominal pain, arthralgia",
      "keywords": ["abdominal pain", "stomach pain", "joint pain", "ankle swelling", "knee pain", "ankle pain"]
     },
     {
      "text": "Purpura",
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
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": ["legs and buttocks", "raised purple", "abdominal pain", "joint pain", "ankle swelling"],
      "add": 1.4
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
      "add": -1.2
     },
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
       "does not blanch"
      ],
      "add": -1.6,
      "unless": [
       "legs",
       "buttocks",
       "on legs",
       "legs and buttocks",
       "both legs",
       "joint pain",
       "abdominal pain",
       "ankle swelling",
       "raised purple"
      ]
     }
    ]
   },
   {
    "id": "bleeding-rash",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bruises and small red spots, well",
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
      "text": "Bleeding nose or gums",
      "keywords": [
       "nose bleed",
       "nosebleed",
       "bleeding gums",
       "gum bleeding",
       "epistaxis",
       "blood in mouth",
       "black stool",
       "blood in stool",
       "blood in urine"
      ]
     },
     {
      "text": "A virus some weeks before",
      "keywords": ["after cold", "after fever", "viral fever", "had cold", "cold 2 weeks back", "fever 2 weeks back"]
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
       "does not blanch"
      ],
      "add": 1.4
     },
     {
      "words": [
       "nose bleed",
       "nosebleed",
       "bleeding gums",
       "gum bleeding",
       "epistaxis",
       "blood in mouth",
       "black stool",
       "blood in stool",
       "blood in urine"
      ],
      "add": 1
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
      "add": -1
     }
    ]
   },
   {
    "id": "leukaemia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pale, tired",
      "keywords": ["pale", "tired", "weak", "looks pale"]
     },
     {
      "text": "Bruises or bleeding",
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
       "does not blanch",
       "nose bleed",
       "nosebleed",
       "bleeding gums",
       "gum bleeding",
       "epistaxis",
       "blood in mouth",
       "black stool",
       "blood in stool",
       "blood in urine"
      ]
     },
     {
      "text": "Bone pain, fever again and again",
      "keywords": ["bone pain", "leg pain", "limping", "fever on and off", "recurrent fever"]
     }
    ],
    "said": [
     {
      "words": ["bone pain", "pale"],
      "add": 1
     }
    ]
   },
   {
    "id": "severe-medicine-rash",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Antiepileptics, co-trimoxazole, an analgesic",
      "keywords": [
       "new medicine",
       "after medicine",
       "after a medicine",
       "after taking medicine",
       "after antibiotic",
       "after antibiotics",
       "after amoxicillin",
       "amoxicillin",
       "cotrimoxazole",
       "co trimoxazole",
       "carbamazepine",
       "phenytoin",
       "phenobarbitone",
       "on treatment for fits"
      ]
     },
     {
      "text": "Painful mouth, eyes or genitals",
      "keywords": [
       "mouth ulcer",
       "mouth ulcers",
       "mouth sores",
       "sores in mouth",
       "ulcers in mouth",
       "sore mouth",
       "bleeding gums",
       "swollen gums",
       "gum swelling",
       "red eyes",
       "sore eyes",
       "sore lips"
      ]
     },
     {
      "text": "Skin hurts or peels",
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
       "painful skin",
       "skin painful",
       "painful rash"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "peeling",
       "peels",
       "skin peeling",
       "peeling skin",
       "skin coming off",
       "like a burn",
       "like burn",
       "scalded",
       "raw skin",
       "painful skin",
       "painful rash",
       "skin painful"
      ],
      "add": 1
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
       "raw skin"
      ]
     },
     {
      "text": "Cries when touched",
      "keywords": ["painful skin", "skin painful", "cries on touch", "cries when touched", "sore skin", "painful"]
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
    "toM": 84,
    "said": [
     {
      "words": [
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
      "add": 1.8
     }
    ]
   },
   {
    "id": "skin-herpes",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Back at the same place",
      "keywords": ["same place", "same spot", "same site", "comes back", "again and again", "recurrent"]
     },
     {
      "text": "On the lip or by the nose, tingling before",
      "keywords": ["on the lip", "on the lips", "lip", "lips", "tingling", "tingles", "near the nose", "around the mouth"]
     },
     {
      "text": "In a group",
      "keywords": ["in a group", "grouped", "cluster", "clustered"]
     },
     {
      "text": "On eczema: painful sores, fever",
      "keywords": ["punched out sores", "known eczema", "eczema"]
     }
    ],
    "said": [
     {
      "words": ["on the lip", "cold sore"],
      "add": 1.2
     },
     {
      "words": ["punched out sores", "eczema herpeticum"],
      "add": 3.4
     }
    ]
   },
   {
    "id": "dengue",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever days before",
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
      "text": "Pain behind the eyes",
      "keywords": ["retro orbital", "retroorbital", "behind the eyes", "eye pain"]
     },
     {
      "text": "Southern district or travel to India",
      "keywords": ["phuentsholing", "gelephu", "samtse", "sarpang", "samdrup jongkhar", "india", "travel"]
     },
     {
      "text": "Abdominal pain, vomiting, bleeding",
      "keywords": [
       "abdominal pain",
       "vomiting",
       "nose bleed",
       "nosebleed",
       "bleeding gums",
       "gum bleeding",
       "epistaxis",
       "blood in mouth",
       "black stool",
       "blood in stool",
       "blood in urine"
      ]
     }
    ],
    "said": [
     {
      "words": ["phuentsholing", "gelephu", "samtse", "sarpang", "samdrup jongkhar", "dengue in"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "scrub-typhus",
    "tag": "Don't miss",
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
      "text": "Fever for 5 days or more",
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
    "days": [
     {"from": 5, "to": 30, "add": 0.4}
    ],
    "said": [
     {
      "words": ["eschar", "black scab", "scab"],
      "add": 2
     }
    ]
   },
   {
    "id": "psoriasis",
    "tag": "Common",
    "clues": [
     {
      "text": "Elbows, knees, scalp, lower back",
      "keywords": ["elbows", "knees", "elbows and knees", "scalp", "lower back", "extensor", "extensors", "hairline"]
     },
     {
      "text": "Thick, red, silver scale",
      "keywords": [
       "silvery",
       "silver scale",
       "silver scales",
       "thick scale",
       "thick scales",
       "thick plaques",
       "thick red patches",
       "bleeds when scratched"
      ]
     },
     {
      "text": "Pitted nails, or sore, stiff joints",
      "keywords": [
       "pitted nails",
       "nail pitting",
       "pitting of nails",
       "lifting nails",
       "joint pain",
       "stiff joints",
       "swollen fingers"
      ]
     },
     {
      "text": "Small drops after a sore throat",
      "keywords": ["after sore throat", "drops", "drop like"]
     }
    ],
    "fromM": 36,
    "said": [
     {
      "words": ["silver scale", "silvery", "thick scale"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "pityriasis-rosea",
    "tag": "Common",
    "clues": [
     {
      "text": "One bigger patch first",
      "keywords": [
       "one large patch first",
       "one big patch first",
       "large patch first",
       "single patch first",
       "one patch first",
       "bigger patch first",
       "started with one patch",
       "began with one patch"
      ]
     },
     {
      "text": "Ovals along the ribs, like a fir tree",
      "keywords": ["ovals", "oval", "oval patches", "fir tree", "along the ribs", "scale inside the edge", "collarette"]
     },
     {
      "text": "On the trunk, not the face",
      "keywords": ["on the back", "trunk", "on the trunk", "chest and back"]
     }
    ],
    "fromM": 60,
    "said": [
     {
      "words": ["one bigger patch first", "one big patch first", "oval", "oval patches", "fir tree", "herald"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "pityriasis-versicolor",
    "tag": "Common",
    "clues": [
     {
      "text": "Chest, back, neck, upper arms; fine scale",
      "keywords": ["chest", "back", "chest and back", "upper arms", "upper back", "fine scale", "scales on scratching"]
     },
     {
      "text": "Worse in the hot, sweaty season",
      "keywords": ["summer", "hot season", "sweating", "sweats a lot", "hot weather", "humid"]
     },
     {
      "text": "The same last year",
      "keywords": ["every year", "every summer", "last year", "recurs"]
     }
    ],
    "fromM": 96
   },
   {
    "id": "vitiligo-dark-marks",
    "tag": "Common",
    "clues": [
     {
      "text": "Milk white, sharp edge",
      "keywords": ["milk white", "milky white", "white hair", "both hands", "around the eyes", "around the mouth"]
     },
     {
      "text": "White marks since birth, seizures",
      "keywords": ["since birth", "fits"]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": ["milk white", "milky white"],
      "add": 2
     }
    ]
   },
   {
    "id": "birthmark",
    "tag": "Common",
    "clues": [
     {
      "text": "Since birth, or grew in the first weeks",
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
       "birth mark"
      ]
     },
     {
      "text": "Red, soft, growing",
      "keywords": ["strawberry", "growing", "red lump", "soft red"]
     },
     {
      "text": "Milk-coffee or blue-grey spots",
      "keywords": ["brown spots", "coffee coloured", "blue patch", "blue patches", "bluish patch"]
     }
    ],
    "said": [
     {
      "words": [
       "birthmark",
       "birth mark",
       "strawberry",
       "blue patch",
       "blue patches",
       "bluish patch",
       "coffee coloured",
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
      "add": 2.6
     }
    ]
   },
   {
    "id": "sun-rash",
    "tag": "Common",
    "clues": [
     {
      "text": "Face, neck and backs of the hands, clear under the clothes",
      "keywords": [
       "v of neck",
       "v of the neck",
       "v of the chest",
       "back of hands",
       "backs of hands",
       "backs of the hands",
       "back of the hands",
       "dorsum of hands",
       "sun exposed",
       "exposed areas",
       "after working in the sun",
       "working in the sun",
       "worked in the sun",
       "after sun",
       "in the sun",
       "worse in the sun",
       "after sun exposure"
      ]
     },
     {
      "text": "Each spring, or after plant juice",
      "keywords": ["every spring", "each spring", "every summer", "lime juice", "plant juice"]
     },
     {
      "text": "Snow or high up",
      "keywords": ["snow", "glacier", "high altitude", "trek"]
     }
    ],
    "fromM": 12
   },
   {
    "id": "shingles",
    "tag": "Common",
    "clues": [
     {
      "text": "One side only, in a band",
      "keywords": ["band", "in a band", "band like", "one side", "one sided", "left side of", "right side of", "dermatomal"]
     },
     {
      "text": "Pain or burning, often before the blisters",
      "keywords": [
       "painful rash",
       "painful rashes",
       "painful red rash",
       "rash painful",
       "rash is painful",
       "painful spots",
       "painful blisters",
       "blisters painful",
       "rash with pain",
       "rash and pain",
       "pain and rash",
       "rash hurts",
       "sore rash",
       "burning rash",
       "rash burning",
       "rash with burning",
       "burning pain",
       "burning",
       "pain before the rash",
       "pain first"
      ]
     },
     {
      "text": "Varicella before",
      "keywords": ["had chickenpox", "chickenpox last year", "chickenpox before"]
     }
    ],
    "fromM": 6,
    "said": [
     {
      "words": ["in a band", "band", "one side only"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "worms",
    "tag": "Common",
    "clues": [
     {
      "text": "Itchy bottom at night",
      "keywords": [
       "itchy anus",
       "itching anus",
       "anal itching",
       "itchy bottom",
       "perianal itching",
       "around the anus",
       "round the anus"
      ]
     },
     {
      "text": "Worms seen",
      "keywords": ["worm", "worms", "passed worm", "worms in stool"]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": [
       "itchy anus",
       "itching anus",
       "anal itching",
       "itchy bottom",
       "perianal itching",
       "around the anus",
       "worms in stool"
      ],
      "add": 2.4
     }
    ]
   },
   {
    "id": "leprosy",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "No feeling in the patch",
      "keywords": [
       "no feeling",
       "numb",
       "numbness",
       "loss of sensation",
       "no sensation",
       "reduced sensation",
       "decreased sensation",
       "cannot feel",
       "does not feel",
       "sensation reduced",
       "sensation decreased",
       "anaesthetic",
       "anesthetic",
       "hypoaesthetic"
      ]
     },
     {
      "text": "Thick nerve, weak hand or foot, painless burns",
      "keywords": ["thick nerve", "weak hand", "claw hand", "foot drop", "painless burn", "painless burns", "painless wounds"]
     },
     {
      "text": "Months or years, does not itch",
      "keywords": ["for months", "for years", "does not itch", "not itchy"]
     },
     {
      "text": "Someone near treated for it",
      "keywords": ["leprosy in the family", "leprosy contact", "leprosy in the village"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": ["numb", "numbness", "no feeling", "loss of sensation", "leprosy contact", "leprosy in the family"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "skin-leishmaniasis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "A warm valley, India, sandflies",
      "keywords": [
       "mongar",
       "trashigang",
       "trashiyangtse",
       "lhuentse",
       "samdrup jongkhar",
       "samtse",
       "sarpang",
       "chukha",
       "sandfly",
       "sandflies",
       "sand fly",
       "india"
      ]
     },
     {
      "text": "Painless, raised edge, for weeks",
      "keywords": ["painless", "raised edge", "does not hurt", "volcano"]
     },
     {
      "text": "Did not heal on antibiotics",
      "keywords": [
       "did not clear with antibiotics",
       "no better with antibiotics",
       "not better with antibiotics",
       "antibiotics did not help",
       "did not heal with antibiotics",
       "failed antibiotics"
      ]
     }
    ],
    "said": [
     {
      "words": ["volcano", "did not heal on antibiotics", "sandfly", "raised edge"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "inside-itch",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Jaundice, dark urine, pale stools",
      "keywords": ["yellow eyes", "jaundice", "dark urine", "pale stool", "pale stools"]
     },
     {
      "text": "Pale, thin, lymphadenopathy",
      "keywords": [
       "pale",
       "weight loss",
       "losing weight",
       "lost weight",
       "not gaining weight",
       "poor weight gain",
       "failure to thrive",
       "not growing",
       "neck lump",
       "swollen glands"
      ]
     },
     {
      "text": "Nothing to see on the skin",
      "keywords": ["no rash", "nothing to see"]
     }
    ],
    "said": [
     {
      "words": ["yellow eyes", "jaundice", "pale stool", "pale stools"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "acute-hepatitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Jaundice, dark urine",
      "keywords": ["yellow eyes", "jaundice", "dark urine"]
     },
     {
      "text": "Tired, vomits, will not eat",
      "keywords": ["vomiting", "not eating", "tired", "poor appetite"]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": ["yellow eyes", "jaundice"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "infectious-mononucleosis",
    "tag": "Common",
    "clues": [
     {
      "text": "Rash after amoxicillin",
      "keywords": ["after amoxicillin", "amoxicillin rash", "rash after amoxicillin"]
     },
     {
      "text": "Sore throat, lymph nodes, tired",
      "keywords": ["sore throat", "swollen glands", "tired", "neck glands"]
     }
    ],
    "fromM": 24
   },
   {
    "id": "lupus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Rash on the cheeks, or worse in the sun",
      "keywords": ["malar rash", "worse in the sun", "photosensitive", "sun sensitive", "discoid"]
     },
     {
      "text": "Mouth ulcers or hair loss",
      "keywords": ["mouth ulcer", "mouth ulcers", "oral ulcer", "oral ulcers", "hair loss", "hair fall", "alopecia"]
     },
     {
      "text": "Arthralgia, tired",
      "keywords": ["joint pain", "tired", "joint swelling"]
     }
    ],
    "fromM": 60,
    "said": [
     {
      "words": ["malar rash", "butterfly rash", "butterfly"],
      "add": 1
     }
    ]
   },
   {
    "id": "genital-ulcer",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sores or lumps on the genitals",
      "keywords": [
       "genital sores",
       "sores on genitals",
       "sore on genitals",
       "genital ulcer",
       "genital ulcers",
       "genital warts",
       "blisters on genitals",
       "warts on genitals"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "genital sores",
       "sores on genitals",
       "sore on genitals",
       "genital ulcer",
       "genital ulcers",
       "genital warts",
       "blisters on genitals",
       "warts on genitals"
      ],
      "add": 2.4
     }
    ]
   },
   {
    "id": "vaginitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Vulva red, sore, itchy",
      "keywords": ["vulva", "vulval itching", "private part", "private parts", "itching private part", "genital itching"]
     }
    ],
    "who": "f",
    "fromM": 12,
    "said": [
     {
      "words": ["vulva", "vulval itching", "private part", "private parts", "itching private part", "genital itching"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "balanitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Foreskin red, sore",
      "keywords": ["foreskin", "penis", "glans", "itchy penis"]
     }
    ],
    "who": "m",
    "fromM": 6,
    "said": [
     {
      "words": ["foreskin", "penis", "glans", "itchy penis"],
      "add": 2
     }
    ]
   },
   {
    "id": "piles-fissure",
    "tag": "Common",
    "clues": [
     {
      "text": "Pain or blood on passing stool",
      "keywords": ["blood on stool", "pain on passing stool", "hard stool", "hard stools", "constipation"]
     }
    ],
    "fromM": 6
   },
   {
    "id": "flesh-eating",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pain far worse than it looks",
      "keywords": ["pain out of proportion", "severe pain", "very painful", "pain far worse", "worse than it looks"]
     },
     {
      "text": "Purple, black, blistered or numb skin",
      "keywords": [
       "purple skin",
       "skin purple",
       "black skin",
       "skin black",
       "skin turning black",
       "turning black",
       "dusky",
       "blisters",
       "numb skin",
       "skin numb",
       "bullae"
      ]
     },
     {
      "text": "Very ill, hypotension",
      "keywords": ["low bp", "hypotension", "bp 80", "bp 70", "bp 90", "confused", "very ill", "toxic"]
     }
    ],
    "said": [
     {
      "words": ["pain out of proportion", "purple skin", "black skin", "skin turning black"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "injury-abuse",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bruises in odd places, burns, marks of a stick or hand",
      "keywords": [
       "beaten",
       "hit",
       "slap mark",
       "stick mark",
       "belt",
       "burn",
       "burns",
       "cigarette",
       "ears bruised",
       "bruises on back",
       "bruises on buttocks"
      ]
     },
     {
      "text": "Story changes, or came late",
      "keywords": ["story changes", "does not know how", "no history of injury"]
     }
    ],
    "said": [
     {
      "words": ["beaten", "slap mark", "stick mark", "belt", "cigarette", "bruises on back", "bruises on buttocks"],
      "add": 2
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "spots",
    "ddx": "meningitis-encephalitis",
    "text": "Meningococcal: fever and non-blanching rash (glass test)"
   },
   {
    "id": "allergy",
    "ddx": "anaphylaxis",
    "text": "Severe allergy: urticaria with swollen lips, wheeze, vomiting or floppy"
   },
   {
    "id": "peel",
    "ddx": "scalded-skin",
    "text": "Scalded skin or SJS: sore red skin that peels; painful mouth or eyes"
   },
   {
    "id": "blood",
    "ddx": "leukaemia",
    "text": "Leukaemia: bruises with pallor, bone pain, lymphadenopathy or splenomegaly"
   },
   {"id": "kd", "ddx": "kawasaki", "text": "Kawasaki: fever 5 days, red eyes, red lips, swollen hands"},
   {"id": "harm", "ddx": "injury-abuse", "text": "Harm: bruises or burns that do not fit the story or the age"}
  ],
  "course": [
   {"from": 0, "text": "most sudden rashes with a fever are viruses; press every red spot with a glass"},
   {"from": 14, "text": "weeks of itch: scabies, eczema, bites; look at the whole family"}
  ],
  "do": [
   {"text": "Take all the clothes off; press the spots with a glass: do they fade?", "lead": true},
   {"text": "Is the child ill? Temperature, breathing, hands warm, plays or drowsy", "lead": true},
   {"text": "Mouth, eyes, scalp, palms, soles, nappy area", "lead": true},
   {"text": "Vaccine card: measles. New medicine in the last 8 weeks? Who else at home itches?"},
   {"text": "Purpura: blood count and film today"}
  ],
  "avoid": "A strong or mixed steroid cream before you know what it is",
  "approach": [
   {
    "title": "By age",
    "points": [
     "Under 1 year: nappy rash, seborrhoeic dermatitis, eczema, roseola, scabies on palms and soles",
     "1 to 5 years: viruses, bites, impetigo, hand, foot and mouth",
     "School age: scabies, tinea, lice, varicella, molluscum"
    ],
    "sources": ["guide"]
   },
   {
    "title": "School",
    "points": [
     "Varicella: until all spots are crusted",
     "Measles: 4 days after the rash begins; tell the health officer the same day",
     "Impetigo: 48 hours of treatment",
     "Scabies: after the first treatment. Lice, tinea, molluscum: no need to stay home"
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: anthrax (painless black sore after a dead animal), skin TB, zinc deficiency (raw skin round mouth and anus with loose stools), HIV, erythema multiforme (target spots after herpes labialis), erythema nodosum, drug allergy to herbal pastes, Langerhans cell disease (greasy rash that bleeds), ichthyosis, cat scratch, and mpox.",
  "moreWords": [
   "nappy rash",
   "diaper rash",
   "hair loss",
   "patchy hair loss",
   "loss of hair",
   "hair fall",
   "bald patch",
   "bald patches",
   "cradle cap",
   "ringworm",
   "impetigo",
   "boils",
   "birthmark",
   "birth mark",
   "white patches",
   "pale patches",
   "white patch on face",
   "itchy scalp",
   "head itching",
   "itching of scalp",
   "head lice",
   "hives",
   "wheals",
   "blisters on skin",
   "blisters on body",
   "bruises",
   "easy bruising",
   "purple spots",
   "warts",
   "skin sores",
   "sores on skin",
   "sores on body",
   "insect bite",
   "insect bites",
   "bee sting",
   "wasp sting",
   "hornet sting"
  ],
  "extraExam": [
   "general",
   "rash",
   "scabies-places",
   "mouth-genitals",
   "scalp-nails",
   "nodes",
   "eyes",
   "skin-nerves",
   "growth"
  ],
  "dropExam": ["skin"],
  "siteDdx": {
   "bumps": [
    {"id": "scabies", "weight": 3.2},
    {"id": "bites-stings", "weight": 2.9},
    {"id": "eczema", "weight": 1.8},
    {"id": "molluscum-warts", "weight": 1.3},
    {"id": "prickly-heat", "weight": 1.3},
    {"id": "urticaria", "weight": 1.1},
    {"id": "chickenpox", "weight": 1.0},
    {"id": "viral-rash", "weight": 0.9},
    {"id": "impetigo", "weight": 0.9},
    {"id": "pityriasis-rosea", "weight": 0.4}
   ],
   "scaly": [
    {"id": "fungal-skin", "weight": 3.0},
    {"id": "eczema", "weight": 2.9},
    {"id": "pale-patches", "weight": 1.3},
    {"id": "seborrhoeic-dermatitis", "weight": 1.2},
    {"id": "psoriasis", "weight": 0.9},
    {"id": "pityriasis-rosea", "weight": 0.7},
    {"id": "contact-dermatitis", "weight": 0.9},
    {"id": "impetigo", "weight": 0.6},
    {"id": "pityriasis-versicolor", "weight": 0.5},
    {"id": "leprosy", "weight": 0.5}
   ],
   "wheals": [
    {"id": "urticaria", "weight": 3.4},
    {"id": "bites-stings", "weight": 2.0},
    {"id": "anaphylaxis", "weight": 1.1},
    {"id": "medicine-rash", "weight": 0.9},
    {"id": "viral-rash", "weight": 0.7},
    {"id": "hsp", "weight": 0.4}
   ],
   "blisters": [
    {"id": "chickenpox", "weight": 2.8},
    {"id": "impetigo", "weight": 2.0},
    {"id": "hfmd", "weight": 1.9},
    {"id": "bites-stings", "weight": 1.3},
    {"id": "contact-dermatitis", "weight": 0.9},
    {"id": "scalded-skin", "weight": 1.0},
    {"id": "skin-herpes", "weight": 1.1},
    {"id": "severe-medicine-rash", "weight": 0.8},
    {"id": "shingles", "weight": 0.8},
    {"id": "scabies", "weight": 0.8}
   ],
   "pus": [
    {"id": "impetigo", "weight": 3.0},
    {"id": "boil", "weight": 2.3},
    {"id": "cellulitis", "weight": 1.8},
    {"id": "scabies", "weight": 1.6},
    {"id": "bites-stings", "weight": 0.9},
    {"id": "scrub-typhus", "weight": 0.4},
    {"id": "skin-leishmaniasis", "weight": 0.4},
    {"id": "flesh-eating", "weight": 0.3},
    {"id": "fungal-skin", "weight": 0.4}
   ],
   "spots": [
    {"id": "viral-rash", "weight": 2.8},
    {"id": "measles-rubella", "weight": 1.4},
    {"id": "urticaria", "weight": 0.8},
    {"id": "medicine-rash", "weight": 1.1},
    {"id": "scarlet-fever", "weight": 1.1},
    {"id": "meningitis-encephalitis", "weight": 0.9},
    {"id": "bleeding-rash", "weight": 1.0},
    {"id": "dengue", "weight": 0.9},
    {"id": "hsp", "weight": 0.9},
    {"id": "kawasaki", "weight": 0.8},
    {"id": "chickenpox", "weight": 0.9},
    {"id": "sepsis", "weight": 0.6},
    {"id": "scrub-typhus", "weight": 0.5},
    {"id": "leukaemia", "weight": 0.5},
    {"id": "infectious-mononucleosis", "weight": 0.4}
   ],
   "limb": [
    {"id": "cellulitis", "weight": 3.0},
    {"id": "bites-stings", "weight": 1.8},
    {"id": "boil", "weight": 1.0},
    {"id": "flesh-eating", "weight": 0.6},
    {"id": "contact-dermatitis", "weight": 0.4}
   ],
   "purple": [
    {"id": "bleeding-rash", "weight": 2.4},
    {"id": "hsp", "weight": 2.0},
    {"id": "meningitis-encephalitis", "weight": 1.4},
    {"id": "leukaemia", "weight": 1.1},
    {"id": "injury-abuse", "weight": 1.1},
    {"id": "dengue", "weight": 0.7},
    {"id": "sepsis", "weight": 0.6}
   ],
   "pale": [
    {"id": "pale-patches", "weight": 2.9},
    {"id": "vitiligo-dark-marks", "weight": 1.1},
    {"id": "fungal-skin", "weight": 0.9},
    {"id": "pityriasis-versicolor", "weight": 0.8},
    {"id": "leprosy", "weight": 0.8},
    {"id": "birthmark", "weight": 0.6},
    {"id": "eczema", "weight": 0.6}
   ],
   "dark": [
    {"id": "eczema", "weight": 1.0},
    {"id": "birthmark", "weight": 1.6},
    {"id": "bites-stings", "weight": 0.9},
    {"id": "fungal-skin", "weight": 0.7},
    {"id": "vitiligo-dark-marks", "weight": 0.8},
    {"id": "medicine-rash", "weight": 0.6},
    {"id": "injury-abuse", "weight": 0.5}
   ],
   "itch-only": [
    {"id": "scabies", "weight": 2.0},
    {"id": "eczema", "weight": 1.6},
    {"id": "worms", "weight": 0.9},
    {"id": "inside-itch", "weight": 1.0},
    {"id": "lice", "weight": 0.8},
    {"id": "urticaria", "weight": 0.8},
    {"id": "prickly-heat", "weight": 0.6},
    {"id": "acute-hepatitis", "weight": 0.5}
   ],
   "face": [
    {"id": "eczema", "weight": 1.8},
    {"id": "impetigo", "weight": 1.8},
    {"id": "pale-patches", "weight": 1.6},
    {"id": "viral-rash", "weight": 1.4},
    {"id": "contact-dermatitis", "weight": 1.0},
    {"id": "measles-rubella", "weight": 0.7},
    {"id": "cellulitis", "weight": 0.7},
    {"id": "fungal-skin", "weight": 0.8},
    {"id": "bites-stings", "weight": 0.8},
    {"id": "skin-herpes", "weight": 0.6},
    {"id": "lupus", "weight": 0.3},
    {"id": "sun-rash", "weight": 0.5},
    {"id": "birthmark", "weight": 0.5},
    {"id": "molluscum-warts", "weight": 0.7}
   ],
   "bite": [
    {"id": "bites-stings", "weight": 3.6},
    {"id": "cellulitis", "weight": 1.4},
    {"id": "urticaria", "weight": 0.9},
    {"id": "anaphylaxis", "weight": 0.9},
    {"id": "scrub-typhus", "weight": 0.6},
    {"id": "impetigo", "weight": 0.8}
   ],
   "scalp": [
    {"id": "lice", "weight": 2.6},
    {"id": "fungal-skin", "weight": 2.6},
    {"id": "seborrhoeic-dermatitis", "weight": 1.8},
    {"id": "eczema", "weight": 0.9},
    {"id": "impetigo", "weight": 0.9},
    {"id": "psoriasis", "weight": 0.8},
    {"id": "boil", "weight": 0.5}
   ],
   "groin": [
    {"id": "nappy-rash", "weight": 2.6},
    {"id": "scabies", "weight": 1.4},
    {"id": "fungal-skin", "weight": 1.0},
    {"id": "vaginitis", "weight": 1.0},
    {"id": "balanitis", "weight": 1.0},
    {"id": "worms", "weight": 0.6},
    {"id": "genital-ulcer", "weight": 0.5},
    {"id": "molluscum-warts", "weight": 0.5},
    {"id": "impetigo", "weight": 0.5},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "anus": [
    {"id": "worms", "weight": 3.0},
    {"id": "nappy-rash", "weight": 1.4},
    {"id": "piles-fissure", "weight": 1.0},
    {"id": "scabies", "weight": 0.8},
    {"id": "eczema", "weight": 0.4},
    {"id": "genital-ulcer", "weight": 0.3},
    {"id": "injury-abuse", "weight": 0.4}
   ],
   "sun": [
    {"id": "sun-rash", "weight": 2.8},
    {"id": "eczema", "weight": 0.8},
    {"id": "lupus", "weight": 0.7},
    {"id": "pale-patches", "weight": 0.7},
    {"id": "viral-rash", "weight": 0.5}
   ]
  }
 },
 "vaginal-discharge": {
  "title": "Vaginal discharge, itch or bleeding in a girl",
  "ages": ["child"],
  "ddx": [
   {
    "id": "vaginitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Soap, tight clothes, wiping back to front",
      "keywords": ["soap", "bubble bath", "tight pants", "tights", "nylon", "wiping", "shampoo"]
     },
     {
      "text": "Red, sore, burns on passing urine",
      "keywords": ["burning", "sore", "soreness", "redness", "red", "pain on passing urine", "burning micturition"]
     },
     {
      "text": "Itch",
      "keywords": ["itchy", "itching", "itch"]
     }
    ],
    "said": [
     {
      "words": ["itching", "itchy", "burning", "soreness", "redness"],
      "add": 0.6
     },
     {
      "words": [
       "blood stained",
       "bloodstained",
       "bloody",
       "blood",
       "bleeding",
       "spotting",
       "brown discharge",
       "blood stained discharge",
       "bloody discharge",
       "foul smelling",
       "foul smell",
       "bad smell",
       "foul",
       "smelly",
       "offensive",
       "smells bad",
       "fishy smell"
      ],
      "add": -1
     }
    ]
   },
   {
    "id": "worms",
    "tag": "Common",
    "clues": [
     {
      "text": "Itches at night",
      "keywords": ["at night", "night itching", "worse at night", "cannot sleep"]
     },
     {
      "text": "Round the anus; worms seen",
      "keywords": ["itchy anus", "anal itching", "itchy bottom", "worm", "worms", "around the anus"]
     },
     {
      "text": "Others at home itch",
      "keywords": ["brother itching", "sister itching", "family itching", "others itching"]
     }
    ],
    "fromM": 12,
    "said": [
     {
      "words": ["at night", "night itching", "worse at night", "itchy anus", "anal itching", "itchy bottom", "worm", "worms"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "forgotten-tampon",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Foul smell",
      "keywords": ["foul smelling", "foul smell", "bad smell", "foul", "smelly", "offensive", "smells bad", "fishy smell"]
     },
     {
      "text": "Blood-stained",
      "keywords": [
       "blood stained",
       "bloodstained",
       "bloody",
       "blood",
       "bleeding",
       "spotting",
       "brown discharge",
       "blood stained discharge",
       "bloody discharge"
      ]
     },
     {
      "text": "Comes back after treatment",
      "keywords": [
       "comes back",
       "recurrent",
       "again and again",
       "not better",
       "not improving",
       "after antibiotics",
       "persistent"
      ]
     },
     {
      "text": "Put something in",
      "keywords": [
       "foreign body",
       "bead",
       "toilet paper",
       "tissue paper",
       "put something",
       "inserted",
       "something inside",
       "something left inside",
       "toy",
       "seed",
       "cotton"
      ]
     }
    ],
    "fromM": 18,
    "said": [
     {
      "words": ["foul smelling", "foul smell", "bad smell", "foul", "smelly", "offensive", "smells bad", "fishy smell"],
      "add": 1.4
     },
     {
      "words": ["blood stained", "bloodstained", "bloody", "blood stained discharge", "bloody discharge"],
      "add": 0.8
     },
     {
      "words": [
       "foreign body",
       "bead",
       "toilet paper",
       "tissue paper",
       "put something",
       "inserted",
       "something inside",
       "something left inside",
       "toy",
       "seed",
       "cotton",
       "battery"
      ],
      "add": 2.5
     }
    ]
   },
   {
    "id": "strep-vulva",
    "tag": "Common",
    "clues": [
     {
      "text": "Pus, bright red, sudden",
      "keywords": ["pus", "yellow", "green", "yellowish", "greenish", "bright red", "sudden"]
     },
     {
      "text": "Sore throat or skin sores before",
      "keywords": ["sore throat", "throat pain", "scarlet fever", "impetigo", "skin sores"]
     },
     {
      "text": "Loose stools with blood before",
      "keywords": ["loose stools", "dysentery", "blood in stool"]
     }
    ],
    "fromM": 18,
    "said": [
     {
      "words": ["pus", "yellow", "green", "yellowish", "greenish", "yellow discharge", "green discharge"],
      "add": 1.2
     },
     {
      "words": ["sore throat", "throat pain", "scarlet fever"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "normal-discharge",
    "tag": "Common",
    "clues": [
     {
      "text": "Breast buds already",
      "keywords": [
       "breast",
       "breasts",
       "breast bud",
       "breast buds",
       "breast development",
       "pubic hair",
       "growing fast",
       "grown fast",
       "tall for age"
      ]
     },
     {
      "text": "Clear or white, no smell, no itch",
      "keywords": ["clear", "white", "no smell", "no itching", "not itchy", "mucus"]
     }
    ],
    "fromM": 96,
    "people": [
     {"fromM": 108, "add": 0.8}
    ],
    "said": [
     {
      "words": ["clear", "no smell", "no itching"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "uti",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Burning, often, wets again",
      "keywords": [
       "burning micturition",
       "burning urine",
       "pain on passing urine",
       "frequency",
       "frequent urination",
       "bed wetting"
      ]
     },
     {
      "text": "Fever, abdomen or loin pain",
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
       "abdominal pain",
       "loin pain",
       "vomiting"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "burning micturition",
       "frequency",
       "frequent urination",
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
      "add": 0.8
     }
    ]
   },
   {
    "id": "sexual-assault",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "She says so, or somebody saw it",
      "keywords": [
       "touched",
       "abuse",
       "abused",
       "sexual abuse",
       "assault",
       "bleeding from vagina",
       "sexually",
       "raped",
       "rape",
       "molested",
       "someone touched",
       "touched by",
       "uncle",
       "hurt by"
      ]
     },
     {
      "text": "Fear, changed behaviour, pain on sitting",
      "keywords": [
       "afraid",
       "fearful",
       "behaviour change",
       "changed behaviour",
       "nightmares",
       "withdrawn",
       "pain on sitting",
       "bed wetting"
      ]
     },
     {
      "text": "Discharge with sores, warts or a tear",
      "keywords": ["sores", "warts", "tear", "injury", "bruise", "bruises", "pus"]
     }
    ],
    "said": [
     {
      "words": [
       "touched",
       "abuse",
       "abused",
       "sexual abuse",
       "assault",
       "bleeding from vagina",
       "sexually",
       "raped",
       "rape",
       "molested",
       "someone touched",
       "touched by",
       "uncle",
       "hurt by"
      ],
      "add": 4
     },
     {
      "words": ["sores", "warts", "tear", "bruise", "bruises", "behaviour change", "withdrawn", "gonorrhoea"],
      "add": 1
     }
    ]
   },
   {
    "id": "straddle-injury",
    "tag": "Common",
    "clues": [
     {
      "text": "Fell astride",
      "keywords": ["fell on", "fell astride", "straddle", "bicycle", "cycle", "fence", "fall", "fell"]
     },
     {
      "text": "Blood or a bruise",
      "keywords": [
       "blood stained",
       "bloodstained",
       "bloody",
       "blood",
       "bleeding",
       "spotting",
       "brown discharge",
       "blood stained discharge",
       "bloody discharge",
       "bruise",
       "swelling"
      ]
     }
    ],
    "fromM": 18,
    "said": [
     {
      "words": ["fell on", "fell astride", "straddle", "bicycle", "cycle", "fence", "fall", "fell"],
      "add": 2.2
     }
    ]
   },
   {
    "id": "urethral-prolapse",
    "tag": "Common",
    "clues": [
     {
      "text": "Spots of blood, no pain",
      "keywords": [
       "blood stained",
       "bloodstained",
       "bloody",
       "blood",
       "bleeding",
       "spotting",
       "brown discharge",
       "blood stained discharge",
       "bloody discharge",
       "no pain",
       "painless"
      ]
     },
     {
      "text": "A red ring or lump",
      "keywords": ["red lump", "red ring", "lump", "swelling", "mass"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": ["red lump", "red ring", "lump", "mass"],
      "add": 1
     }
    ]
   },
   {
    "id": "early-puberty",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Breasts or hair before 8",
      "keywords": [
       "breast",
       "breasts",
       "breast bud",
       "breast buds",
       "breast development",
       "pubic hair",
       "growing fast",
       "grown fast",
       "tall for age"
      ]
     },
     {
      "text": "Bleeds like a period",
      "keywords": [
       "blood stained",
       "bloodstained",
       "bloody",
       "blood",
       "bleeding",
       "spotting",
       "brown discharge",
       "blood stained discharge",
       "bloody discharge",
       "period",
       "periods",
       "monthly"
      ]
     },
     {
      "text": "Headache, poor vision",
      "keywords": ["headache", "poor vision", "blurred vision"]
     }
    ],
    "toM": 96,
    "said": [
     {
      "words": [
       "breast",
       "breasts",
       "breast bud",
       "breast buds",
       "breast development",
       "pubic hair",
       "growing fast",
       "grown fast",
       "tall for age",
       "period",
       "periods",
       "monthly"
      ],
      "add": 1.8
     }
    ]
   },
   {
    "id": "thrush",
    "tag": "Common",
    "clues": [
     {
      "text": "In nappies, on antibiotics or steroids",
      "keywords": ["nappy", "diaper", "antibiotic", "antibiotics", "steroid", "prednisolone"]
     },
     {
      "text": "Thirst, polyuria",
      "keywords": ["thirst", "thirsty", "polyuria", "diabetes", "diabetic"]
     },
     {
      "text": "White curds",
      "keywords": ["curdy", "curd like", "curds", "thick white"]
     }
    ],
    "said": [
     {
      "words": ["curdy", "curd like", "curds", "antibiotics", "nappy", "diaper"],
      "add": 0.6
     }
    ]
   },
   {
    "id": "diabetes",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Thirst, polyuria, bed wetting",
      "keywords": [
       "thirst",
       "thirsty",
       "excessive thirst",
       "drinking a lot",
       "polyuria",
       "passing a lot of urine",
       "bed wetting"
      ]
     },
     {
      "text": "Losing weight, tired",
      "keywords": ["weight loss", "losing weight", "lost weight", "tired"]
     },
     {
      "text": "Candidiasis that comes back",
      "keywords": ["recurrent", "comes back", "curdy"]
     }
    ],
    "said": [
     {
      "words": ["thirst", "thirsty", "excessive thirst", "drinking a lot", "polyuria"],
      "add": 2.8
     }
    ]
   },
   {
    "id": "joined-labia",
    "tag": "Common",
    "clues": [
     {
      "text": "Labia stuck together",
      "keywords": ["stuck together", "labia joined", "joined", "fused", "no opening", "closed"]
     },
     {
      "text": "Dribbles after passing urine",
      "keywords": ["dribbling", "dribbles"]
     }
    ],
    "toM": 84,
    "said": [
     {
      "words": ["stuck together", "labia joined", "fused", "no opening", "closed"],
      "add": 2.6
     }
    ]
   },
   {
    "id": "lichen-sclerosus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "White, thin skin",
      "keywords": ["white skin", "white patch", "white patches", "thin skin"]
     },
     {
      "text": "Itch for months, pain on passing stool",
      "keywords": ["for months", "months", "pain on passing stool", "constipation"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": ["white skin", "white patch", "white patches"],
      "add": 2
     }
    ]
   },
   {
    "id": "genital-ulcer",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sores or blisters",
      "keywords": ["sores", "sore on", "ulcer", "ulcers", "blisters"]
     }
    ],
    "said": [
     {
      "words": ["ulcer", "ulcers", "blisters", "sores"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "genital-warts",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Small lumps like cauliflower",
      "keywords": ["wart", "warts", "lumps", "cauliflower", "growth", "growths"]
     }
    ],
    "said": [
     {
      "words": ["wart", "warts", "cauliflower"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "scabies",
    "tag": "Common",
    "clues": [
     {
      "text": "Itch elsewhere too, others at home",
      "keywords": ["whole body itching", "hands itching", "family itching", "others itching", "finger webs"]
     }
    ],
    "said": [
     {
      "words": ["whole body itching", "finger webs", "family itching"],
      "add": 1
     }
    ]
   },
   {
    "id": "eczema",
    "tag": "Common",
    "clues": [
     {
      "text": "Dry, itchy skin elsewhere",
      "keywords": ["eczema", "dry skin", "elbow folds", "asthma"]
     }
    ]
   },
   {
    "id": "bleeding-rash",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bleeds or bruises elsewhere",
      "keywords": ["nose bleed", "bleeding gums", "bruises on legs", "bruising", "petechiae"]
     }
    ],
    "said": [
     {
      "words": ["nose bleed", "bleeding gums", "petechiae"],
      "add": 1.2
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "harm",
    "ddx": "sexual-assault",
    "text": "Abuse: she says so, a tear, sores, warts, gonorrhoea, or fear"
   },
   {
    "id": "object",
    "ddx": "forgotten-tampon",
    "text": "Something inside: foul or blood-stained; a battery is an emergency"
   },
   {
    "id": "puberty",
    "ddx": "early-puberty",
    "text": "Early puberty: bleeding with breasts or hair before 8 years"
   },
   {"id": "sugar", "ddx": "diabetes", "text": "Diabetes: candidiasis out of nappies, thirst, losing weight"}
  ],
  "course": [
   {
    "from": 0,
    "text": "most sore vulvas before puberty come from soap, wiping and tight clothes, not from candidiasis or an infection"
   },
   {
    "from": 21,
    "text": "not better after 3 weeks of water-only washing: look for something inside, worms, white skin"
   }
  ],
  "do": [
   {"text": "Mother or a trusted woman stays; explain each step; stop when she says stop", "lead": true},
   {"text": "Look only: frog legs on the lap, or knees to chest. No speculum, no finger", "lead": true},
   {"text": "Look at breasts, skin, throat and round the anus too", "lead": true},
   {"text": "Urine test when it burns; sticky tape at the anus in the morning for worms"},
   {"text": "Swab from the opening only with pus, or when it does not clear"}
  ],
  "avoid": "Antifungal cream or antibiotics by habit; a speculum; soap, bubble bath and antiseptics on the vulva",
  "approach": [
   {
    "title": "Water-only plan for every vulvitis",
    "points": [
     "Sit in warm plain water 10 minutes a day; no soap or shampoo in it",
     "Wipe front to back; knees apart on the toilet",
     "Cotton underwear, loose, none at night",
     "Soft paraffin or zinc cream on the outside",
     "See again in 2 to 3 weeks"
    ],
    "sources": ["guide"]
   },
   {
    "title": "If abuse is possible",
    "points": [
     "One calm question, her own words written down",
     "Senior doctor and One-Stop Crisis Centre before a full examination",
     "She stays until it is safe to go home",
     "Report: police or child welfare officer; helpline 1098"
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: a tumour of the vagina (a lump like grapes, bleeding, under 5 years: refer this week), an ectopic ureter (always wet), an imperforate hymen (12 years, monthly abdominal pain, no period), psoriasis, zinc deficiency, Crohn disease, and a stool infection (Shigella).",
  "moreWords": [
   "vulval itching",
   "itching of vulva",
   "itching vulva",
   "sore vulva",
   "vulval soreness",
   "vulva red",
   "redness of vulva",
   "red vulva",
   "vaginal bleeding",
   "bleeding from vagina",
   "bleeding pv",
   "labia stuck together",
   "labia joined"
  ],
  "extraExam": ["general", "vulva", "abdomen", "breasts", "skin", "mouth-ears", "growth"],
  "dropExam": ["speculum", "bimanual"],
  "siteLabels": {
   "blood": "Blood-stained, or bleeds",
   "pain": "Abdominal pain or fever",
   "lump": "A lump, sores, or stuck together"
  },
  "siteDdx": {
   "itchy": [
    {"id": "vaginitis", "weight": 3.0},
    {"id": "worms", "weight": 2.2},
    {"id": "thrush", "weight": 1.0},
    {"id": "eczema", "weight": 0.7},
    {"id": "scabies", "weight": 0.8},
    {"id": "lichen-sclerosus", "weight": 0.8},
    {"id": "strep-vulva", "weight": 0.6},
    {"id": "diabetes", "weight": 0.4},
    {"id": "sexual-assault", "weight": 0.4}
   ],
   "smell": [
    {"id": "forgotten-tampon", "weight": 3.0},
    {"id": "vaginitis", "weight": 1.8},
    {"id": "strep-vulva", "weight": 1.2},
    {"id": "sexual-assault", "weight": 0.9},
    {"id": "uti", "weight": 0.7},
    {"id": "worms", "weight": 0.6}
   ],
   "yellow": [
    {"id": "strep-vulva", "weight": 2.4},
    {"id": "vaginitis", "weight": 2.1},
    {"id": "forgotten-tampon", "weight": 1.6},
    {"id": "sexual-assault", "weight": 1.1},
    {"id": "worms", "weight": 0.7}
   ],
   "blood": [
    {"id": "forgotten-tampon", "weight": 2.3},
    {"id": "straddle-injury", "weight": 1.5},
    {"id": "sexual-assault", "weight": 1.4},
    {"id": "early-puberty", "weight": 1.3},
    {"id": "urethral-prolapse", "weight": 1.2},
    {"id": "strep-vulva", "weight": 1.1},
    {"id": "lichen-sclerosus", "weight": 0.8},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "bleeding-rash", "weight": 0.5},
    {"id": "uti", "weight": 0.5}
   ],
   "watery": [
    {"id": "vaginitis", "weight": 2.0},
    {"id": "normal-discharge", "weight": 1.6},
    {"id": "uti", "weight": 1.0},
    {"id": "joined-labia", "weight": 0.7}
   ],
   "pain": [
    {"id": "uti", "weight": 2.6},
    {"id": "vaginitis", "weight": 1.4},
    {"id": "strep-vulva", "weight": 1.0},
    {"id": "forgotten-tampon", "weight": 0.8},
    {"id": "sexual-assault", "weight": 0.8},
    {"id": "diabetes", "weight": 0.6}
   ],
   "lump": [
    {"id": "joined-labia", "weight": 1.6},
    {"id": "genital-warts", "weight": 1.5},
    {"id": "urethral-prolapse", "weight": 1.5},
    {"id": "genital-ulcer", "weight": 1.4},
    {"id": "sexual-assault", "weight": 1.0},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "lichen-sclerosus", "weight": 0.7},
    {"id": "straddle-injury", "weight": 0.7}
   ],
   "clear": [
    {"id": "normal-discharge", "weight": 2.2},
    {"id": "vaginitis", "weight": 2.0},
    {"id": "early-puberty", "weight": 0.7},
    {"id": "worms", "weight": 0.5}
   ],
   "sore": [
    {"id": "vaginitis", "weight": 3.0},
    {"id": "uti", "weight": 1.5},
    {"id": "strep-vulva", "weight": 1.2},
    {"id": "lichen-sclerosus", "weight": 0.8},
    {"id": "worms", "weight": 0.8},
    {"id": "sexual-assault", "weight": 0.6},
    {"id": "genital-ulcer", "weight": 0.5}
   ],
   "wart": [
    {"id": "genital-warts", "weight": 3.0},
    {"id": "sexual-assault", "weight": 1.6},
    {"id": "genital-ulcer", "weight": 0.5}
   ],
   "down": [
    {"id": "urethral-prolapse", "weight": 2.4},
    {"id": "joined-labia", "weight": 0.8},
    {"id": "vaginitis", "weight": 1.0},
    {"id": "genital-warts", "weight": 0.8},
    {"id": "sexual-assault", "weight": 0.6}
   ],
   "menopause": [
    {"id": "vaginitis", "weight": 2.4},
    {"id": "worms", "weight": 1.4}
   ],
   "birth": [
    {"id": "sexual-assault", "weight": 2.4},
    {"id": "vaginitis", "weight": 1.4}
   ],
   "urine-leak": [
    {"id": "uti", "weight": 1.8},
    {"id": "joined-labia", "weight": 1.4},
    {"id": "vaginitis", "weight": 1.4},
    {"id": "sexual-assault", "weight": 0.6}
   ],
   "object": [
    {"id": "forgotten-tampon", "weight": 3.6},
    {"id": "sexual-assault", "weight": 0.9},
    {"id": "vaginitis", "weight": 0.8}
   ],
   "assault": [
    {"id": "sexual-assault", "weight": 4.0},
    {"id": "straddle-injury", "weight": 0.8},
    {"id": "genital-ulcer", "weight": 0.6}
   ],
   "itchy-smell": [
    {"id": "vaginitis", "weight": 2.6},
    {"id": "forgotten-tampon", "weight": 2.0},
    {"id": "worms", "weight": 1.6},
    {"id": "strep-vulva", "weight": 1.1},
    {"id": "sexual-assault", "weight": 0.6}
   ],
   "itchy-yellow": [
    {"id": "vaginitis", "weight": 2.6},
    {"id": "strep-vulva", "weight": 2.0},
    {"id": "worms", "weight": 1.6},
    {"id": "forgotten-tampon", "weight": 1.0},
    {"id": "sexual-assault", "weight": 0.7}
   ],
   "smell-yellow": [
    {"id": "forgotten-tampon", "weight": 2.6},
    {"id": "strep-vulva", "weight": 2.2},
    {"id": "vaginitis", "weight": 1.8},
    {"id": "sexual-assault", "weight": 1.0}
   ]
  }
 },
 "snake-bite": {
  "title": "Snake bite in a child",
  "ages": ["child"],
  "ddx": [
   {
    "id": "no-venom",
    "tag": "Common",
    "clues": [
     {
      "text": "No marks, or only scratches",
      "keywords": ["scratch", "scratches", "no fang marks", "no bite marks", "no marks", "skin not broken"]
     },
     {
      "text": "No swelling, no bleeding, lids normal",
      "keywords": [
       "no swelling",
       "no bleeding",
       "no ptosis",
       "no drooping",
       "no signs",
       "no neurological signs",
       "no neuro deficit"
      ]
     },
     {
      "text": "Snake said to be harmless",
      "keywords": [
       "rat snake",
       "wolf snake",
       "python",
       "kukri",
       "non poisonous",
       "non venomous",
       "nonpoisonous",
       "nonvenomous",
       "harmless",
       "not poisonous",
       "not venomous"
      ]
     },
     {
      "text": "Over 12 hours, and still well",
      "keywords": [
       "still well",
       "feels well",
       "feeling well",
       "remains well",
       "clotting test normal",
       "wbct normal",
       "wbct negative",
       "20wbct negative",
       "20wbct normal",
       "blood clotted"
      ]
     }
    ],
    "days": [
     {"from": 3, "add": -1.5}
    ]
   },
   {
    "id": "pit-viper-bite",
    "tag": "Common",
    "clues": [
     {
      "text": "In a tree or a bush, picking or cutting",
      "keywords": [
       "tree",
       "trees",
       "fruit tree",
       "orange tree",
       "picking oranges",
       "orange",
       "oranges",
       "orchard",
       "cardamom",
       "bush",
       "bushes",
       "cutting grass",
       "cutting branches",
       "firewood",
       "forest",
       "jungle",
       "climbing",
       "picking",
       "betel nut",
       "areca"
      ]
     },
     {
      "text": "Green snake, or a short thick one",
      "keywords": ["green", "greenish", "short and thick", "thick snake", "triangular head", "viper"]
     },
     {
      "text": "Pain at once, swelling spreads",
      "keywords": [
       "pain at once",
       "immediate pain",
       "severe pain",
       "burning pain",
       "swelling spreading",
       "spreading swelling",
       "swelling is spreading",
       "tender nodes",
       "tender lymph nodes",
       "swollen nodes"
      ]
     }
    ]
   },
   {
    "id": "russells-viper-bite",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "In a paddy field, or cutting grass",
      "keywords": [
       "paddy",
       "paddy field",
       "paddy fields",
       "rice field",
       "rice fields",
       "in the field",
       "in the fields",
       "harvesting",
       "ploughing",
       "transplanting",
       "planting rice",
       "cutting grass"
      ]
     },
     {
      "text": "Thick, brown, chain of spots, loud hiss",
      "keywords": ["loud hiss", "hissing", "hissed", "chain", "spots on the back", "thick brown"]
     },
     {
      "text": "Fainted, vomited or bled early",
      "keywords": ["fainted", "collapsed", "low bp", "vomiting", "vomited", "bleeding gums"]
     }
    ]
   },
   {
    "id": "krait-bite",
    "tag": "Don't miss",
    "said": [
     {
      "words": [
       "thimphu",
       "paro",
       "haa",
       "bumthang",
       "jakar",
       "gasa",
       "laya",
       "lunana",
       "ura",
       "trongsa",
       "merak",
       "sakteng",
       "phobjikha",
       "lingshi",
       "chapcha",
       "high altitude",
       "in the mountains"
      ],
      "unless": [
       "gelephu",
       "gelephug",
       "sarpang",
       "samtse",
       "phuentsholing",
       "phuntsholing",
       "samdrup jongkhar",
       "jongkhar",
       "panbang",
       "manas",
       "nganglam",
       "jomotsangkha",
       "jomotshangkha",
       "daifam",
       "lhamoizingkha",
       "lhamoyzingkha",
       "sipsu",
       "tashicholing",
       "gomtu",
       "pasakha",
       "umling",
       "chuzagang",
       "tareythang",
       "deothang",
       "dewathang",
       "samrang",
       "the south",
       "southern bhutan",
       "border area",
       "plains"
      ],
      "add": -1.2
     },
     {
      "words": [
       "ptosis",
       "drooping eyelid",
       "drooping eyelids",
       "eyelids drooping",
       "drooping of eyelids",
       "drooping of the eyelids"
      ],
      "unless": ["krait"],
      "add": -3
     },
     {
      "words": ["swelling", "swollen", "blister", "blisters", "black skin", "skin black"],
      "unless": [
       "knee pain",
       "knee pains",
       "joint pain",
       "joint pains",
       "joints pain",
       "joints pains",
       "back pain",
       "back pains",
       "low back pain",
       "low back pains",
       "chest pain",
       "chest pains",
       "abdominal pain",
       "abdominal pains",
       "abdomen pain",
       "abdomen pains",
       "belly pain",
       "belly pains",
       "stomach pain",
       "stomach pains",
       "epigastric pain",
       "epigastric pains",
       "head pain",
       "head pains",
       "neck pain",
       "neck pains",
       "shoulder pain",
       "shoulder pains",
       "hip pain",
       "hip pains",
       "ear pain",
       "ear pains",
       "eye pain",
       "eye pains",
       "throat pain",
       "throat pains",
       "tooth pain",
       "tooth pains",
       "period pain",
       "period pains",
       "swelling of lips",
       "swollen lips",
       "lips swollen",
       "lip swelling",
       "swelling of face",
       "swelling of the face",
       "swollen face",
       "face swollen",
       "facial swelling",
       "swollen tongue",
       "swelling of tongue",
       "tongue swollen",
       "swollen eyes",
       "swollen eyelids",
       "eyelid swelling",
       "abdominal pain",
       "pain abdomen",
       "pain in abdomen",
       "pain in the abdomen",
       "belly pain",
       "stomach pain",
       "epigastric pain",
       "chest pain",
       "joint pain",
       "joint pains",
       "back pain",
       "body pain",
       "sore throat",
       "pain on stretching",
       "pain on passive stretch",
       "swelling settled",
       "swelling subsided",
       "no swelling"
      ],
      "add": -0.9
     }
    ],
    "clues": [
     {
      "text": "Asleep on the floor, or at night indoors",
      "keywords": [
       "slept on the floor",
       "slept on floor",
       "sleeping on the floor",
       "sleeping on floor",
       "sleeps on the floor",
       "sleeps on floor",
       "on the floor",
       "asleep",
       "while sleeping",
       "while asleep",
       "in sleep",
       "during sleep",
       "in bed",
       "woke with",
       "woke up with",
       "woke from sleep",
       "woke up",
       "bitten at night",
       "bit at night",
       "bite at night",
       "at night",
       "in the night",
       "last night",
       "midnight",
       "in the dark"
      ]
     },
     {
      "text": "Abdominal pain, vomiting",
      "keywords": [
       "abdominal pain",
       "pain abdomen",
       "pain in abdomen",
       "pain in the abdomen",
       "belly pain",
       "stomach pain",
       "abdominal cramps",
       "abdominal colic",
       "vomiting",
       "vomited",
       "vomits",
       "epigastric pain"
      ]
     },
     {
      "text": "In the south, below about 500 m",
      "keywords": [
       "gelephu",
       "gelephug",
       "sarpang",
       "samtse",
       "phuentsholing",
       "phuntsholing",
       "samdrup jongkhar",
       "jongkhar",
       "panbang",
       "manas",
       "nganglam",
       "jomotsangkha",
       "jomotshangkha",
       "daifam",
       "lhamoizingkha",
       "lhamoyzingkha",
       "sipsu",
       "tashicholing",
       "gomtu",
       "pasakha",
       "umling",
       "chuzagang",
       "tareythang",
       "deothang",
       "dewathang",
       "samrang",
       "the south",
       "southern bhutan",
       "border area",
       "plains"
      ]
     },
     {
      "text": "Painless, or no mark",
      "keywords": ["no pain", "painless", "not painful", "no mark", "no marks", "no bite mark", "no bite marks"]
     },
     {
      "text": "Ptosis, diplopia, weak neck",
      "keywords": [
       "ptosis",
       "drooping of both eyelid",
       "drooping of both eyelids",
       "drooping of both eyes",
       "drooping of both eye lids",
       "drooping of both eye",
       "drooping of the both eyelid",
       "drooping of the both eyelids",
       "drooping of the both eyes",
       "drooping of the both eye lids",
       "drooping of the both eye",
       "drooping of upper eyelid",
       "drooping of upper eyelids",
       "drooping of upper eyes",
       "drooping of upper eye lids",
       "drooping of upper eye",
       "drooping of both upper eyelid",
       "drooping of both upper eyelids",
       "drooping of both upper eyes",
       "drooping of both upper eye lids",
       "drooping of both upper eye",
       "drooping of left eyelid",
       "drooping of left eyelids",
       "drooping of left eyes",
       "drooping of left eye lids",
       "drooping of left eye",
       "drooping of right eyelid",
       "drooping of right eyelids",
       "drooping of right eyes",
       "drooping of right eye lids",
       "drooping of right eye",
       "drooping of one eyelid",
       "drooping of one eyelids",
       "drooping of one eyes",
       "drooping of one eye lids",
       "drooping of one eye",
       "eye lids drooping",
       "eye lid drooping",
       "drooping eye lids",
       "drooping of eye lids",
       "eyelids droopy",
       "lids drooping",
       "drooping lids",
       "both eyelids drooping",
       "drooping eyelid",
       "drooping eyelids",
       "drooping of eyelid",
       "drooping of eyelids",
       "drooping of the eyelids",
       "drooping of the eyelid",
       "drooping of eyes",
       "drooping eyes",
       "droopy eyelids",
       "droopy eyes",
       "eyelid drooping",
       "eyelids drooping",
       "eyelids are drooping",
       "eyelids droop",
       "eyelids drooped",
       "eyes drooping",
       "eyes are drooping",
       "eyelid droop",
       "heavy eyelids",
       "eyelids heavy",
       "eyelids are heavy",
       "heaviness of eyelids",
       "eyes feel heavy",
       "heavy eyes",
       "eyes heavy",
       "double vision",
       "vision double",
       "sees two",
       "seeing two",
       "diplopia",
       "sees double",
       "seeing double",
       "eyes do not move",
       "cannot move eyes",
       "ophthalmoplegia",
       "weak neck",
       "neck weak",
       "neck weakness",
       "weakness of neck",
       "neck is weak",
       "broken neck sign",
       "head drop",
       "head drops",
       "cannot lift head",
       "cannot lift the head",
       "cannot lift his head",
       "cannot lift her head",
       "can t lift head",
       "unable to lift head",
       "unable to lift the head",
       "unable to lift his head",
       "unable to lift her head",
       "cannot hold head up",
       "unable to hold head",
       "neck flop",
       "floppy",
       "neck floppy",
       "difficulty swallowing",
       "difficulty in swallowing",
       "trouble swallowing",
       "difficulty to swallow",
       "unable to swallow",
       "cannot swallow",
       "can t swallow",
       "not able to swallow",
       "dysphagia",
       "drooling",
       "pooling of saliva",
       "pooling of secretions",
       "choking",
       "slurred speech",
       "slurring of speech",
       "speech slurred",
       "nasal voice",
       "voice change",
       "difficulty speaking",
       "difficulty in speaking",
       "unable to speak",
       "cannot speak",
       "cannot talk",
       "unable to protrude tongue",
       "tongue heavy",
       "heavy tongue"
      ]
     }
    ],
    "days": [
     {"from": 3, "add": -1.2}
    ]
   },
   {
    "id": "cobra-bite",
    "tag": "Don't miss",
    "said": [
     {
      "words": [
       "thimphu",
       "paro",
       "haa",
       "bumthang",
       "jakar",
       "gasa",
       "laya",
       "lunana",
       "ura",
       "trongsa",
       "merak",
       "sakteng",
       "phobjikha",
       "lingshi",
       "chapcha",
       "high altitude",
       "in the mountains"
      ],
      "unless": [
       "gelephu",
       "gelephug",
       "sarpang",
       "samtse",
       "phuentsholing",
       "phuntsholing",
       "samdrup jongkhar",
       "jongkhar",
       "panbang",
       "manas",
       "nganglam",
       "jomotsangkha",
       "jomotshangkha",
       "daifam",
       "lhamoizingkha",
       "lhamoyzingkha",
       "sipsu",
       "tashicholing",
       "gomtu",
       "pasakha",
       "umling",
       "chuzagang",
       "tareythang",
       "deothang",
       "dewathang",
       "samrang",
       "the south",
       "southern bhutan",
       "border area",
       "plains"
      ],
      "add": -1.2
     }
    ],
    "clues": [
     {
      "text": "Hood, or a black snake",
      "keywords": ["hood", "hooded", "spread its hood", "black snake", "stood up"]
     },
     {
      "text": "In the fields or near water",
      "keywords": [
       "paddy",
       "paddy field",
       "paddy fields",
       "rice field",
       "rice fields",
       "in the field",
       "in the fields",
       "harvesting",
       "ploughing",
       "transplanting",
       "planting rice",
       "wading",
       "river",
       "stream",
       "pond",
       "fishing",
       "in the water",
       "swimming",
       "near water",
       "irrigation channel"
      ]
     },
     {
      "text": "Skin darkens, blisters early",
      "keywords": ["blister", "blisters", "black skin", "skin black", "blackish", "necrosis"]
     },
     {
      "text": "In the south, below about 500 m",
      "keywords": [
       "gelephu",
       "gelephug",
       "sarpang",
       "samtse",
       "phuentsholing",
       "phuntsholing",
       "samdrup jongkhar",
       "jongkhar",
       "panbang",
       "manas",
       "nganglam",
       "jomotsangkha",
       "jomotshangkha",
       "daifam",
       "lhamoizingkha",
       "lhamoyzingkha",
       "sipsu",
       "tashicholing",
       "gomtu",
       "pasakha",
       "umling",
       "chuzagang",
       "tareythang",
       "deothang",
       "dewathang",
       "samrang",
       "the south",
       "southern bhutan",
       "border area",
       "plains"
      ]
     },
     {
      "text": "Ptosis, dysarthria",
      "keywords": [
       "ptosis",
       "drooping of both eyelid",
       "drooping of both eyelids",
       "drooping of both eyes",
       "drooping of both eye lids",
       "drooping of both eye",
       "drooping of the both eyelid",
       "drooping of the both eyelids",
       "drooping of the both eyes",
       "drooping of the both eye lids",
       "drooping of the both eye",
       "drooping of upper eyelid",
       "drooping of upper eyelids",
       "drooping of upper eyes",
       "drooping of upper eye lids",
       "drooping of upper eye",
       "drooping of both upper eyelid",
       "drooping of both upper eyelids",
       "drooping of both upper eyes",
       "drooping of both upper eye lids",
       "drooping of both upper eye",
       "drooping of left eyelid",
       "drooping of left eyelids",
       "drooping of left eyes",
       "drooping of left eye lids",
       "drooping of left eye",
       "drooping of right eyelid",
       "drooping of right eyelids",
       "drooping of right eyes",
       "drooping of right eye lids",
       "drooping of right eye",
       "drooping of one eyelid",
       "drooping of one eyelids",
       "drooping of one eyes",
       "drooping of one eye lids",
       "drooping of one eye",
       "eye lids drooping",
       "eye lid drooping",
       "drooping eye lids",
       "drooping of eye lids",
       "eyelids droopy",
       "lids drooping",
       "drooping lids",
       "both eyelids drooping",
       "drooping eyelid",
       "drooping eyelids",
       "drooping of eyelid",
       "drooping of eyelids",
       "drooping of the eyelids",
       "drooping of the eyelid",
       "drooping of eyes",
       "drooping eyes",
       "droopy eyelids",
       "droopy eyes",
       "eyelid drooping",
       "eyelids drooping",
       "eyelids are drooping",
       "eyelids droop",
       "eyelids drooped",
       "eyes drooping",
       "eyes are drooping",
       "eyelid droop",
       "heavy eyelids",
       "eyelids heavy",
       "eyelids are heavy",
       "heaviness of eyelids",
       "eyes feel heavy",
       "heavy eyes",
       "eyes heavy",
       "double vision",
       "vision double",
       "sees two",
       "seeing two",
       "diplopia",
       "sees double",
       "seeing double",
       "eyes do not move",
       "cannot move eyes",
       "ophthalmoplegia",
       "difficulty swallowing",
       "difficulty in swallowing",
       "trouble swallowing",
       "difficulty to swallow",
       "unable to swallow",
       "cannot swallow",
       "can t swallow",
       "not able to swallow",
       "dysphagia",
       "drooling",
       "pooling of saliva",
       "pooling of secretions",
       "choking",
       "slurred speech",
       "slurring of speech",
       "speech slurred",
       "nasal voice",
       "voice change",
       "difficulty speaking",
       "difficulty in speaking",
       "unable to speak",
       "cannot speak",
       "cannot talk",
       "unable to protrude tongue",
       "tongue heavy",
       "heavy tongue"
      ]
     }
    ],
    "days": [
     {"from": 4, "add": -0.4}
    ]
   },
   {
    "id": "unknown-biter",
    "tag": "Common",
    "clues": [
     {
      "text": "Dark, wood pile, long grass or bedding",
      "keywords": ["wood pile", "woodpile", "firewood", "long grass", "under the bed", "bedding", "grain store", "in the dark"]
     },
     {
      "text": "A dog, cat, bat or wild animal possible",
      "keywords": ["dog", "cat", "bat", "monkey", "rat", "wild animal", "bear", "stray"]
     }
    ]
   },
   {
    "id": "bites-stings",
    "tag": "Common",
    "onlyHere": true,
    "clues": [
     {
      "text": "In a line or a group, new each morning",
      "keywords": [
       "in a line",
       "in a row",
       "in lines",
       "in groups",
       "clusters",
       "new each morning",
       "every morning",
       "on waking"
      ]
     },
     {
      "text": "New bed, guest house, travel, old mattress",
      "keywords": ["guest house", "hotel", "new bed", "mattress", "new room", "slept outside", "camping", "after travel"]
     },
     {
      "text": "Farm, forest, grass, leeches or ticks",
      "keywords": ["farm", "forest", "jungle", "grass", "field", "gardening", "leeches", "ticks", "trek", "woods"]
     }
    ]
   },
   {
    "id": "antivenom-reaction",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Antivenom in the last hours",
      "keywords": ["antivenom", "anti venom", "asv", "anti snake venom", "vials given"]
     },
     {
      "text": "Asthma or an allergy",
      "keywords": ["asthma", "asthmatic", "eczema", "allergy", "allergic"]
     },
     {
      "text": "Antivenom or horse serum before",
      "keywords": ["antivenom before", "asv before", "previous antivenom", "horse serum"]
     }
    ],
    "days": [
     {"from": 2, "add": -0.1}
    ]
   },
   {
    "id": "bite-kidney",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Hypotension or heavy bleeding first",
      "keywords": ["low bp", "shock", "fainted", "collapsed", "heavy bleeding"]
     },
     {
      "text": "Ibuprofen, diclofenac or herbs",
      "keywords": ["ibuprofen", "brufen", "diclofenac", "painkiller", "painkillers", "herbs", "herbal"]
     },
     {
      "text": "Puffy, breathless, vomiting",
      "keywords": ["puffy", "swollen face", "facial puffiness", "hiccups", "drowsy"]
     },
     {
      "text": "Renal disease or diabetes",
      "keywords": ["ckd", "kidney disease", "diabetes", "diabetic"]
     }
    ],
    "days": [
     {"from": 1, "to": 3.99, "add": 0.5},
     {"from": 4, "add": 1}
    ]
   },
   {
    "id": "tight-limb",
    "tag": "Don't miss",
    "said": [
     {
      "words": [
       "tied a",
       "tied around",
       "tied round",
       "tied the",
       "tied at",
       "tied above",
       "tied on",
       "rag tied",
       "rubber tied",
       "handkerchief tied",
       "band on",
       "tight cloth",
       "tourniquet",
       "tourniquet on",
       "tourniquet applied",
       "tight band",
       "band tied",
       "ligature",
       "ligature applied",
       "ligated",
       "rope tied",
       "rope",
       "string tied",
       "cloth tied",
       "tied with",
       "tied with a cloth",
       "tied with cloth",
       "tied with rope",
       "tied a cloth",
       "tied a rope",
       "tied above",
       "tied above the bite",
       "tied tightly",
       "tied tight",
       "tightly tied",
       "leg tied",
       "arm tied",
       "hand tied",
       "foot tied",
       "limb tied",
       "tied the leg",
       "tied the limb",
       "tied his leg",
       "tied her leg",
       "tied the arm",
       "has been tied",
       "was tied",
       "is tied",
       "bandage tied",
       "tight bandage",
       "tight cloth",
       "tight rope"
      ],
      "unless": [
       "band removed",
       "tourniquet removed",
       "ligature removed",
       "tourniquet released",
       "band released",
       "rope removed",
       "cloth removed",
       "already removed",
       "removed the tourniquet",
       "removed the band"
      ],
      "add": 2
     }
    ],
    "clues": [
     {
      "text": "A tourniquet is or was on",
      "keywords": [
       "tied a",
       "tied around",
       "tied round",
       "tied the",
       "tied at",
       "tied above",
       "tied on",
       "rag tied",
       "rubber tied",
       "handkerchief tied",
       "band on",
       "tight cloth",
       "tourniquet",
       "tourniquet on",
       "tourniquet applied",
       "tight band",
       "band tied",
       "ligature",
       "ligature applied",
       "ligated",
       "rope tied",
       "rope",
       "string tied",
       "cloth tied",
       "tied with",
       "tied with a cloth",
       "tied with cloth",
       "tied with rope",
       "tied a cloth",
       "tied a rope",
       "tied above",
       "tied above the bite",
       "tied tightly",
       "tied tight",
       "tightly tied",
       "leg tied",
       "arm tied",
       "hand tied",
       "foot tied",
       "limb tied",
       "tied the leg",
       "tied the limb",
       "tied his leg",
       "tied her leg",
       "tied the arm",
       "has been tied",
       "was tied",
       "is tied",
       "bandage tied",
       "tight bandage",
       "tight cloth",
       "tight rope",
       "band removed",
       "tourniquet removed",
       "ligature removed",
       "tourniquet released",
       "band released",
       "rope removed",
       "cloth removed",
       "already removed",
       "removed the tourniquet",
       "removed the band"
      ]
     },
     {
      "text": "Pain on stretching the fingers or toes",
      "keywords": [
       "compartment syndrome",
       "possible compartment syndrome",
       "pain on stretching",
       "pain on stretch",
       "pain on passive stretch",
       "pain on passive stretching",
       "painful to stretch",
       "severe pain on stretching",
       "pain when toes are moved",
       "pain when fingers are moved",
       "pain on moving the toes",
       "pain on moving the fingers",
       "pain on moving toes",
       "pain on moving fingers"
      ]
     },
     {
      "text": "Cold, numb or no pulse",
      "keywords": ["cold", "numb", "numbness", "no pulse", "pulses absent", "pulseless", "pale"]
     }
    ]
   },
   {
    "id": "dead-bite",
    "tag": "Common",
    "clues": [
     {
      "text": "Cut, sucked, burnt or covered with paste",
      "keywords": [
       "cut",
       "cuts",
       "incision",
       "sucked",
       "burnt",
       "burned",
       "black stone",
       "herbs",
       "herbal",
       "paste",
       "local healer",
       "healer",
       "traditional treatment",
       "local treatment"
      ]
     },
     {
      "text": "Diabetes",
      "keywords": ["diabetes", "diabetic", "dm", "t2dm"]
     },
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "chills", "rigors"]
     }
    ],
    "days": [
     {"to": 0.5, "add": -0.3},
     {"from": 2, "to": 3.99, "add": 0.8},
     {"from": 4, "add": 1.8}
    ]
   },
   {
    "id": "serum-sickness",
    "tag": "Common",
    "clues": [
     {
      "text": "Antivenom 1 to 12 days ago",
      "keywords": ["antivenom", "anti venom", "asv", "anti snake venom", "vials given"]
     },
     {
      "text": "Arthralgia",
      "keywords": [
       "joint pain",
       "joint pains",
       "joints painful",
       "painful joints",
       "sore joints",
       "arthralgia",
       "swollen joints"
      ]
     },
     {
      "text": "Fever or an itchy rash",
      "keywords": ["fever", "febrile", "rash", "itching", "itchy", "hives"]
     }
    ],
    "days": [
     {"to": 1, "add": -0.25},
     {"from": 4, "to": 15, "add": 1.5}
    ]
   },
   {
    "id": "venom-eye",
    "tag": "Common",
    "onlyHere": true,
    "clues": [
     {
      "text": "Burning, watering, cannot open the eye",
      "keywords": [
       "burning",
       "watering",
       "tearing",
       "cannot open the eye",
       "cannot open eye",
       "red eye",
       "eye red",
       "blurred vision",
       "photophobia"
      ]
     }
    ]
   },
   {
    "id": "cellulitis",
    "tag": "Common",
    "onlyHere": true,
    "clues": [
     {
      "text": "Redness that starts after 2 to 3 days",
      "keywords": ["redness spreading", "red and hot", "hot and red", "redness after 2 days", "redness after 3 days"]
     },
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "chills", "rigors"]
     },
     {
      "text": "Diabetes",
      "keywords": ["diabetes", "diabetic", "dm"]
     }
    ],
    "days": [
     {"from": 3, "add": 0.3}
    ]
   },
   {
    "id": "anxiety-panic",
    "tag": "Common",
    "onlyHere": true,
    "clues": [
     {
      "text": "Frightened, tachypnoea, tingling",
      "keywords": ["frightened", "scared", "anxious", "panic", "tingling", "hyperventilating", "crying"]
     }
    ]
   },
   {
    "id": "anaphylaxis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Hornet, bee or wasp seen",
      "keywords": ["hornet", "wasp", "bee", "bees", "ants"]
     }
    ]
   },
   {
    "id": "weak-breathing",
    "tag": "Don't miss",
    "onlyHere": true,
    "clues": [
     {
      "text": "Weakness that climbed over days",
      "keywords": ["going up", "over days", "ascending", "tingling in the feet"]
     },
     {
      "text": "The same before, worse in the evening",
      "keywords": ["same before", "worse in the evening", "myasthenia"]
     }
    ]
   },
   {
    "id": "poisoning",
    "tag": "Don't miss",
    "onlyHere": true,
    "clues": [
     {
      "text": "Pesticide: drooling, miosis, sweating",
      "keywords": ["pesticide", "insecticide", "spraying", "sprayed", "small pupils", "sweating a lot"]
     },
     {
      "text": "Mushrooms, wild plants, tinned food",
      "keywords": ["mushroom", "mushrooms", "wild plant", "wild plants", "tinned food", "aconite"]
     }
    ]
   },
   {
    "id": "stroke",
    "tag": "Don't miss",
    "onlyHere": true,
    "said": [
     {
      "words": [
       "slurred speech",
       "slurring of speech",
       "speech slurred",
       "slurred",
       "cannot speak",
       "unable to speak",
       "dysarthria",
       "double vision",
       "diplopia",
       "cannot stand without help",
       "cannot stand without support",
       "unable to stand",
       "not able to stand",
       "cannot sit without support",
       "cannot sit up"
      ],
      "unless": [
       "weakness of one side",
       "weakness on one side",
       "one sided weakness",
       "one side weak",
       "hemiplegia",
       "hemiparesis",
       "facial deviation",
       "deviation of mouth",
       "deviation of the mouth",
       "mouth deviation",
       "mouth deviated",
       "aphasia",
       "right sided weakness",
       "right side weakness",
       "right side weak",
       "right arm weak",
       "right arm weakness",
       "right leg weak",
       "right leg weakness",
       "left sided weakness",
       "left side weakness",
       "left side weak",
       "left arm weak",
       "left arm weakness",
       "left leg weak",
       "left leg weakness",
       "weakness of right side",
       "weakness of right arm",
       "weakness of right leg",
       "weakness of right hand",
       "weakness of left side",
       "weakness of left arm",
       "weakness of left leg",
       "weakness of left hand",
       "weakness in right side",
       "weakness in right arm",
       "weakness in right leg",
       "weakness in right hand",
       "weakness in left side",
       "weakness in left arm",
       "weakness in left leg",
       "weakness in left hand"
      ],
      "add": -3
     }
    ],
    "clues": [
     {
      "text": "Hemiparesis, sudden",
      "keywords": [
       "one side weak",
       "weakness of one side",
       "right sided weakness",
       "left sided weakness",
       "facial deviation",
       "hemiparesis",
       "hemiplegia"
      ]
     },
     {
      "text": "Hypertension, diabetes or irregular pulse",
      "keywords": ["high bp", "hypertension", "htn", "atrial fibrillation"]
     }
    ]
   },
   {
    "id": "flesh-eating",
    "tag": "Don't miss",
    "onlyHere": true,
    "said": [
     {
      "words": ["black skin", "skin black", "skin turning black", "skin turned black", "skin necrosis"],
      "unless": ["out of proportion", "crackling skin", "necrotising", "necrotizing", "purple skin", "skin purple"],
      "add": -3
     }
    ],
    "clues": [
     {
      "text": "Pain far past the bite, crackling, very ill",
      "keywords": ["out of proportion", "crackling", "crepitus", "purple skin", "skin purple", "septic", "sepsis"]
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "krait",
    "ddx": "krait-bite",
    "sites": ["none", "swell", "nerve", "shock", "unseen"],
    "text": "Krait bite: no pain, often no mark; abdominal pain, then ptosis"
   },
   {
    "id": "awake",
    "sites": ["nerve"],
    "text": "Paralysed but awake: looks unconscious or dead, hears everything. Talk to them"
   },
   {
    "id": "head-bleed",
    "ddx": "russells-viper-bite",
    "sites": ["bleed", "shock", "swell", "urine"],
    "text": "Intracranial haemorrhage: bad headache, drowsy, a seizure, hemiparesis"
   },
   {
    "id": "reaction",
    "ddx": "antivenom-reaction",
    "words": ["antivenom", "anti venom", "asv", "antisnake venom", "anti snake venom", "antivenin"],
    "text": "Anaphylaxis from the antivenom: urticaria, wheeze, vomiting, hypotension"
   },
   {
    "id": "band",
    "ddx": "tight-limb",
    "sites": ["none", "swell", "dead", "tight", "unseen"],
    "text": "Tourniquet: the limb can die below it, and they can collapse when it comes off"
   },
   {
    "id": "kidney",
    "ddx": "bite-kidney",
    "sites": ["bleed", "shock", "urine", "dead", "serum", "drip"],
    "text": "Renal failure: dark urine, or less every hour"
   },
   {
    "id": "tight-limb",
    "ddx": "tight-limb",
    "sites": ["swell", "dead", "tight"],
    "text": "Compartment syndrome: tense, far more pain on stretching the fingers or toes"
   },
   {
    "id": "keelback",
    "ddx": "no-venom",
    "sites": ["none", "bleed"],
    "text": "Red-necked keelback: called harmless, bleeds badly hours later"
   },
   {
    "id": "rabies",
    "ddx": "unknown-biter",
    "sites": ["unseen"],
    "text": "Rabies: a dog, cat, bat, monkey or wild animal may have bitten"
   },
   {
    "id": "scrub",
    "ddx": "unknown-biter",
    "sites": ["unseen"],
    "text": "Scrub typhus: an eschar, and a fever days later"
   },
   {
    "id": "flesh",
    "ddx": "flesh-eating",
    "words": [
     "black skin",
     "skin black",
     "skin is black",
     "skin turned black",
     "skin turning black",
     "blackening",
     "blackish",
     "blackish discoloration",
     "blackish discolouration",
     "black discoloration",
     "black discolouration",
     "necrosis",
     "necrotic",
     "dead skin",
     "gangrene",
     "gangrenous",
     "blister",
     "blisters",
     "blistering",
     "bulla",
     "bullae",
     "pus",
     "infected",
     "wound infected",
     "infected wound",
     "wound is infected",
     "ulcer",
     "non healing wound",
     "wound not healing",
     "sloughing",
     "slough",
     "foul smell from wound",
     "foul smelling wound",
     "discharge from wound",
     "discharge from the wound",
     "abscess",
     "black finger",
     "black toe",
     "black foot",
     "black leg",
     "black hand",
     "finger black",
     "toe black",
     "toes black",
     "fingers black",
     "foot black",
     "leg black",
     "hand black",
     "black wound",
     "wound black"
    ],
    "text": "Necrotising fasciitis: pain far past the bite, crackling skin, very ill"
   },
   {
    "id": "cornea",
    "ddx": "venom-eye",
    "words": [
     "spat by snake",
     "spat by cobra",
     "spat by black snake",
     "spat by king cobra",
     "spat by a snake",
     "spat by a cobra",
     "spat by a black snake",
     "spat by a king cobra",
     "spat by the snake",
     "spat by the cobra",
     "spat by the black snake",
     "spat by the king cobra",
     "spat at by snake",
     "spat at by cobra",
     "spat at by black snake",
     "spat at by king cobra",
     "spat at by a snake",
     "spat at by a cobra",
     "spat at by a black snake",
     "spat at by a king cobra",
     "spat at by the snake",
     "spat at by the cobra",
     "spat at by the black snake",
     "spat at by the king cobra",
     "spit by snake",
     "spit by cobra",
     "spit by black snake",
     "spit by king cobra",
     "spit by a snake",
     "spit by a cobra",
     "spit by a black snake",
     "spit by a king cobra",
     "spit by the snake",
     "spit by the cobra",
     "spit by the black snake",
     "spit by the king cobra",
     "sprayed by snake",
     "sprayed by cobra",
     "sprayed by black snake",
     "sprayed by king cobra",
     "sprayed by a snake",
     "sprayed by a cobra",
     "sprayed by a black snake",
     "sprayed by a king cobra",
     "sprayed by the snake",
     "sprayed by the cobra",
     "sprayed by the black snake",
     "sprayed by the king cobra",
     "venom ophthalmia",
     "cobra spit",
     "snake spit",
     "cobra spat",
     "snake spat",
     "spitting cobra",
     "venom in",
     "venom into",
     "venom entered",
     "splashed with venom",
     "hit by venom"
    ],
    "text": "Corneal ulcer: pain that stays, blurred vision, cannot open the eye"
   },
   {
    "id": "bite-too",
    "ddx": "venom-eye",
    "words": [
     "spat by snake",
     "spat by cobra",
     "spat by black snake",
     "spat by king cobra",
     "spat by a snake",
     "spat by a cobra",
     "spat by a black snake",
     "spat by a king cobra",
     "spat by the snake",
     "spat by the cobra",
     "spat by the black snake",
     "spat by the king cobra",
     "spat at by snake",
     "spat at by cobra",
     "spat at by black snake",
     "spat at by king cobra",
     "spat at by a snake",
     "spat at by a cobra",
     "spat at by a black snake",
     "spat at by a king cobra",
     "spat at by the snake",
     "spat at by the cobra",
     "spat at by the black snake",
     "spat at by the king cobra",
     "spit by snake",
     "spit by cobra",
     "spit by black snake",
     "spit by king cobra",
     "spit by a snake",
     "spit by a cobra",
     "spit by a black snake",
     "spit by a king cobra",
     "spit by the snake",
     "spit by the cobra",
     "spit by the black snake",
     "spit by the king cobra",
     "sprayed by snake",
     "sprayed by cobra",
     "sprayed by black snake",
     "sprayed by king cobra",
     "sprayed by a snake",
     "sprayed by a cobra",
     "sprayed by a black snake",
     "sprayed by a king cobra",
     "sprayed by the snake",
     "sprayed by the cobra",
     "sprayed by the black snake",
     "sprayed by the king cobra",
     "venom ophthalmia",
     "cobra spit",
     "snake spit",
     "cobra spat",
     "snake spat",
     "spitting cobra",
     "venom in",
     "venom into",
     "venom entered",
     "splashed with venom",
     "hit by venom"
    ],
    "text": "A bite as well: look for marks and ptosis"
   }
  ],
  "course": [
   {
    "from": 0,
    "to": 1,
    "sites": ["none"],
    "text": "signs can start hours later; watch for 24 hours from the bite"
   },
   {
    "from": 1.01,
    "sites": ["none"],
    "text": "past 24 hours with a normal clotting test and no signs: home, with what to come back for"
   },
   {
    "from": 0,
    "sites": ["eye"],
    "text": "the pain settles in a day or two if the cornea is whole; look at it again tomorrow"
   },
   {
    "from": 0,
    "sites": ["nerve"],
    "text": "paralysis can last days and wears off fully if the breathing is supported"
   },
   {
    "from": 0,
    "sites": ["serum"],
    "text": "serum sickness comes 1 to 12 days after antivenom, about day 7"
   },
   {
    "from": 0,
    "sites": ["dead"],
    "text": "skin necrosis shows from day 2 to 5; pus and fever mean infection"
   },
   {
    "from": 0,
    "to": 1,
    "text": "the first day decides: eyelids, swelling, and whether the blood clots, every 6 hours"
   },
   {
    "from": 1.01,
    "to": 3.99,
    "text": "bleeding, kidneys and skin necrosis now; no clotting test yet: do it today"
   },
   {"from": 4, "text": "late trouble: dead or infected skin, kidneys, serum sickness after antivenom"}
  ],
  "do": [
   {
    "text": "Same antivenom, same 10 vials as an adult; the venom is spread through a smaller body, so signs come faster and are worse",
    "lead": true,
    "notSites": ["eye", "serum"],
    "to": 3
   },
   {
    "text": "A small child cannot say that the eyes are double or the throat is tight: look at the lids, the drooling, the cry, the grip and the neck. Every hour",
    "notSites": ["eye", "serum"]
   },
   {
    "text": "Wash the eye now, lids held open, with plenty of water or saline; then look at the cornea",
    "lead": true,
    "sites": ["eye"],
    "named": true
   },
   {
    "text": "Airway, breathing, BP; lying flat, limb splinted, no walking; rings and tight clothes off",
    "lead": true,
    "notSites": ["eye"],
    "to": 2
   },
   {
    "text": "Airway, breathing, BP, temperature; then the whole limb, the gums and the urine",
    "lead": true,
    "notSites": ["eye"],
    "from": 2.01
   },
   {
    "text": "Stay beside the infusion for 2 hours: skin, breathing, pulse and BP",
    "lead": true,
    "sites": ["drip", "itch", "reaction"],
    "named": true,
    "words": ["antivenom", "anti venom", "asv", "antisnake venom", "anti snake venom", "antivenin"]
   },
   {
    "text": "Phone 112 and the hospital now; from a PHC, move them early to a hospital with antivenom",
    "lead": true,
    "notSites": ["eye", "serum"],
    "to": 3
   },
   {
    "text": "Ask the child to look up at a toy: do both lids lift fully? Lift the head, count in one breath. Every hour",
    "notSites": ["eye", "serum"]
   },
   {
    "text": "Repeat the clotting test every 6 hours; one early clot does not clear them",
    "notSites": ["eye", "serum"],
    "to": 3
   },
   {
    "text": "Mark the edge of the swelling with a pen and the time; look at the urine: dark, red, or little?",
    "notSites": ["eye", "serum"]
   },
   {
    "text": "Krait or cobra named: move to a hospital with antivenom now, before any sign; start it at the first heavy eyelid",
    "words": ["krait", "cobra"],
    "notSites": ["eye", "nerve", "drip", "reaction", "serum"],
    "to": 1
   },
   {
    "text": "Watch for at least 24 hours, even if the snake is called harmless",
    "notSites": ["eye", "serum", "dead"],
    "to": 1
   },
   {
    "text": "Perhaps a dog, cat, bat or wild animal: wash for 15 minutes with soap, and follow the rabies steps too",
    "sites": ["unseen"],
    "named": true
   },
   {
    "text": "Which day was the antivenom? Look at the urine",
    "sites": ["serum"],
    "named": true
   },
   {
    "text": "Ask: where, when, doing what, what was seen, how they feel now; what was done already",
    "notSites": ["eye", "serum"]
   },
   {
    "text": "Stain the cornea, cover the eye, refer for a slit lamp",
    "sites": ["eye"],
    "named": true
   }
  ],
  "avoid": [
   {
    "text": "Steroid eye drops",
    "sites": ["eye"],
    "named": true
   },
   {
    "text": "Antivenom in the eye",
    "sites": ["eye"],
    "named": true
   },
   {
    "text": "Rubbing the eye",
    "sites": ["eye"],
    "named": true
   },
   {
    "text": "Food or drink when swallowing is weak, and anything that makes them sleepy",
    "sites": ["nerve"],
    "named": true
   },
   {
    "text": "IM injections while the blood does not clot, unless it is for anaphylaxis",
    "sites": ["bleed"],
    "named": true
   },
   {
    "text": "Taking the tourniquet off before the team is ready",
    "words": [
     "tied a",
     "tied around",
     "tied round",
     "tied the",
     "tied at",
     "tied above",
     "tied on",
     "rag tied",
     "rubber tied",
     "handkerchief tied",
     "band on",
     "tight cloth",
     "tourniquet",
     "tourniquet on",
     "tourniquet applied",
     "tight band",
     "band tied",
     "ligature",
     "ligature applied",
     "ligated",
     "rope tied",
     "rope",
     "string tied",
     "cloth tied",
     "tied with",
     "tied with a cloth",
     "tied with cloth",
     "tied with rope",
     "tied a cloth",
     "tied a rope",
     "tied above",
     "tied above the bite",
     "tied tightly",
     "tied tight",
     "tightly tied",
     "leg tied",
     "arm tied",
     "hand tied",
     "foot tied",
     "limb tied",
     "tied the leg",
     "tied the limb",
     "tied his leg",
     "tied her leg",
     "tied the arm",
     "has been tied",
     "was tied",
     "is tied",
     "bandage tied",
     "tight bandage",
     "tight cloth",
     "tight rope"
    ],
    "unless": [
     "band removed",
     "tourniquet removed",
     "ligature removed",
     "tourniquet released",
     "band released",
     "rope removed",
     "cloth removed",
     "already removed",
     "removed the tourniquet",
     "removed the band"
    ]
   },
   {
    "text": "A cut into a swollen limb before the blood clots",
    "sites": ["swell", "tight", "dead"],
    "named": true
   },
   {
    "text": "Antivenom for a bite with no signs of venom",
    "sites": ["none", "unseen"]
   },
   {
    "text": "Cutting, sucking, ice, black stone, herbs, or a new tourniquet",
    "notSites": ["eye", "serum"]
   },
   {
    "text": "Ibuprofen, diclofenac and aspirin",
    "notSites": ["eye"]
   },
   {
    "text": "A test dose, or antivenom into the muscle or the bite",
    "notSites": ["eye", "none", "serum"]
   }
  ],
  "approach": [
   {
    "title": "What is different in a child",
    "points": [
     "The antivenom dose is the same as for an adult: 10 vials. Only the fluid round it is less.",
     "Adrenaline under the skin before it: 0.005 mL/kg, at most 0.25 mL. For anaphylaxis: 0.01 mL/kg into the thigh.",
     "Abdominal pain or vomiting at dawn after sleeping on the floor: look at the eyelids before you think of worms.",
     "The child may hide the bite for fear of being scolded, or be too young to tell. Look at feet, hands, between the toes and in the hair.",
     "A normal first clotting test and a playing child do not clear it: 24 hours, tests every 6 hours."
    ],
    "sources": ["snakebite-bt2024", "who-snake2016", "guide"]
   },
   {
    "title": "Who gets antivenom (any one of these)",
    "points": [
     "Ptosis, diplopia, dysphagia or speaking, a weak neck, weak limbs or respiratory muscle weakness.",
     "Blood that does not clot at 20 minutes, INR over 1.2, or platelets under 100,000; bleeding away from the bite.",
     "Shock, or irregular pulse.",
     "Dark urine, oliguria, or a rising creatinine.",
     "Swelling past one large joint in 24 hours, or over half the limb in 48 hours, with no tourniquet on.",
     "Not for: a mark alone, mild local swelling, or a tender node alone."
    ],
    "sources": ["snakebite-bt2024", "stg2024", "who-snake2016"]
   },
   {
    "title": "First aid, and the tourniquet",
    "points": [
     "Lie still, splint the limb, carry the patient. Rings, shoes and tight clothes off.",
     "A firm pad over the bite only when a cobra or a krait is possible, someone is trained to do it, and the road is long.",
     "A tourniquet already on stays on until IV access, adrenaline and antivenom are ready. Then release it, watching for a sudden collapse. Write down when it was tied, and tell the hospital.",
     "Leave the snake alone. A photo is enough; a dead snake can still bite."
    ],
    "sources": ["snakebite-bt2024", "who-snake2016", "murtagh-ch119"]
   },
   {
    "title": "When to refer, and practice tips",
    "points": [
     "PHC: splint, clotting test, IV access, pen mark; ring 112 and the hospital, and refer. Someone with no signs goes too, early, while still well. Stay only if staff are awake all night and transport is ready.",
     "Hospital, refer up: respiratory muscle weakness or nerve signs getting worse, bleeding after enough antivenom, falling urine, black skin or compartment syndrome, heart or renal disease, near term.",
     "Journey: on the left side, limb splinted and level with the body, IV line in, bag and mask and adrenaline in the vehicle, a health worker who can use them. Note: time of the bite, clotting test, pen marks, vials given.",
     "Home after 24 hours only if the last clotting test is normal, the swelling has stopped and there are no nerve signs. Viper bites with blood that did not clot stayed 3 to 7 days in Nepal.",
     "Come back for bleeding, heavy eyelids, dark urine, or fever with sore joints. See them at 7 days. Tired for months after a viper bite: think of the pituitary."
    ],
    "sources": ["snakebite-bt2024", "who-snake2016", "bijukchhe2025", "bhatt2020"]
   }
  ],
  "alsoConsider": "Also consider: a centipede, scorpion or spider, a thorn or a wire scratch, a rat bite at night, syncope from fear, a pesticide or tablets swallowed, tick paralysis, tetanus, and scrub typhus when an eschar and a fever come later.",
  "extraExam": ["general", "bite-limb", "bleeding-points", "cns", "chest", "heart", "eyes"],
  "dropExam": ["skin", "rash", "mouth-genitals", "neck"],
  "likelyFrom": [0.5, 0.85],
  "testsFrom": [
   {"from": 0, "score": 1.5}
  ],
  "siteDdx": {
   "none": [
    {"id": "no-venom", "weight": 3.6},
    {"id": "krait-bite", "weight": 2.8},
    {"id": "pit-viper-bite", "weight": 1.6},
    {"id": "cobra-bite", "weight": 1.5},
    {"id": "russells-viper-bite", "weight": 1.3},
    {"id": "bites-stings", "weight": 1.2},
    {"id": "unknown-biter", "weight": 1.0},
    {"id": "anxiety-panic", "weight": 0.4},
    {"id": "bite-kidney", "weight": 0.15},
    {"id": "antivenom-reaction", "weight": 0.12},
    {"id": "tight-limb", "weight": 0.12}
   ],
   "swell": [
    {"id": "pit-viper-bite", "weight": 3.4},
    {"id": "cobra-bite", "weight": 2.6},
    {"id": "russells-viper-bite", "weight": 2.3},
    {"id": "tight-limb", "weight": 1.5},
    {"id": "cellulitis", "weight": 1.3},
    {"id": "bites-stings", "weight": 1.2},
    {"id": "unknown-biter", "weight": 1.0},
    {"id": "dead-bite", "weight": 0.8},
    {"id": "no-venom", "weight": 0.6},
    {"id": "krait-bite", "weight": 0.4},
    {"id": "flesh-eating", "weight": 0.3},
    {"id": "bite-kidney", "weight": 0.15},
    {"id": "antivenom-reaction", "weight": 0.12}
   ],
   "bleed": [
    {"id": "pit-viper-bite", "weight": 3.4},
    {"id": "russells-viper-bite", "weight": 3.1},
    {"id": "unknown-biter", "weight": 0.8},
    {"id": "cobra-bite", "weight": 0.4},
    {"id": "no-venom", "weight": 0.4},
    {"id": "krait-bite", "weight": 0.2},
    {"id": "bite-kidney", "weight": 0.15},
    {"id": "antivenom-reaction", "weight": 0.12},
    {"id": "tight-limb", "weight": 0.12}
   ],
   "nerve": [
    {"id": "krait-bite", "weight": 3.5},
    {"id": "cobra-bite", "weight": 3.2},
    {"id": "russells-viper-bite", "weight": 2.1},
    {"id": "weak-breathing", "weight": 1.0},
    {"id": "poisoning", "weight": 0.9},
    {"id": "stroke", "weight": 0.7},
    {"id": "unknown-biter", "weight": 0.6},
    {"id": "anxiety-panic", "weight": 0.5},
    {"id": "pit-viper-bite", "weight": 0.2},
    {"id": "bite-kidney", "weight": 0.15},
    {"id": "antivenom-reaction", "weight": 0.12},
    {"id": "tight-limb", "weight": 0.12}
   ],
   "shock": [
    {"id": "russells-viper-bite", "weight": 3.3},
    {"id": "antivenom-reaction", "weight": 2.8},
    {"id": "cobra-bite", "weight": 2.1},
    {"id": "pit-viper-bite", "weight": 1.9},
    {"id": "anaphylaxis", "weight": 1.7},
    {"id": "anxiety-panic", "weight": 1.5},
    {"id": "krait-bite", "weight": 0.9},
    {"id": "unknown-biter", "weight": 0.8},
    {"id": "bite-kidney", "weight": 0.3},
    {"id": "no-venom", "weight": 0.3},
    {"id": "tight-limb", "weight": 0.12}
   ],
   "urine": [
    {"id": "bite-kidney", "weight": 3.6},
    {"id": "russells-viper-bite", "weight": 3.0},
    {"id": "krait-bite", "weight": 1.6},
    {"id": "bites-stings", "weight": 1.2},
    {"id": "pit-viper-bite", "weight": 1.0},
    {"id": "unknown-biter", "weight": 0.7},
    {"id": "cobra-bite", "weight": 0.5},
    {"id": "tight-limb", "weight": 0.4},
    {"id": "antivenom-reaction", "weight": 0.12}
   ],
   "dead": [
    {"id": "dead-bite", "weight": 3.6},
    {"id": "cobra-bite", "weight": 2.2},
    {"id": "pit-viper-bite", "weight": 2.1},
    {"id": "tight-limb", "weight": 1.5},
    {"id": "flesh-eating", "weight": 1.2},
    {"id": "russells-viper-bite", "weight": 1.0},
    {"id": "cellulitis", "weight": 0.9},
    {"id": "unknown-biter", "weight": 0.5},
    {"id": "bite-kidney", "weight": 0.15},
    {"id": "antivenom-reaction", "weight": 0.12},
    {"id": "krait-bite", "weight": 0.1}
   ],
   "eye": [
    {"id": "venom-eye", "weight": 4.0},
    {"id": "cobra-bite", "weight": 0.8}
   ],
   "unseen": [
    {"id": "unknown-biter", "weight": 3.4},
    {"id": "krait-bite", "weight": 2.5},
    {"id": "pit-viper-bite", "weight": 2.2},
    {"id": "bites-stings", "weight": 2.0},
    {"id": "no-venom", "weight": 1.9},
    {"id": "cobra-bite", "weight": 1.5},
    {"id": "russells-viper-bite", "weight": 1.3},
    {"id": "cellulitis", "weight": 0.4},
    {"id": "anxiety-panic", "weight": 0.3},
    {"id": "dead-bite", "weight": 0.3},
    {"id": "anaphylaxis", "weight": 0.3},
    {"id": "bite-kidney", "weight": 0.15},
    {"id": "antivenom-reaction", "weight": 0.12},
    {"id": "tight-limb", "weight": 0.12}
   ],
   "tight": [
    {"id": "tight-limb", "weight": 3.5},
    {"id": "pit-viper-bite", "weight": 2.6},
    {"id": "cobra-bite", "weight": 2.2},
    {"id": "russells-viper-bite", "weight": 1.8},
    {"id": "dead-bite", "weight": 1.2},
    {"id": "flesh-eating", "weight": 0.8},
    {"id": "cellulitis", "weight": 0.6},
    {"id": "bite-kidney", "weight": 0.3},
    {"id": "krait-bite", "weight": 0.2},
    {"id": "antivenom-reaction", "weight": 0.12},
    {"id": "unknown-biter", "weight": 0.1}
   ],
   "drip": [
    {"id": "antivenom-reaction", "weight": 2.7},
    {"id": "russells-viper-bite", "weight": 2.5},
    {"id": "pit-viper-bite", "weight": 2.5},
    {"id": "krait-bite", "weight": 2.4},
    {"id": "cobra-bite", "weight": 2.4},
    {"id": "bite-kidney", "weight": 0.6},
    {"id": "serum-sickness", "weight": 0.5},
    {"id": "dead-bite", "weight": 0.4},
    {"id": "tight-limb", "weight": 0.3},
    {"id": "unknown-biter", "weight": 0.1}
   ],
   "itch": [
    {"id": "anaphylaxis", "weight": 2.6},
    {"id": "antivenom-reaction", "weight": 2.4},
    {"id": "bites-stings", "weight": 2.2},
    {"id": "unknown-biter", "weight": 1.5},
    {"id": "no-venom", "weight": 1.2},
    {"id": "pit-viper-bite", "weight": 1.0},
    {"id": "krait-bite", "weight": 0.8},
    {"id": "cobra-bite", "weight": 0.8},
    {"id": "russells-viper-bite", "weight": 0.8},
    {"id": "serum-sickness", "weight": 0.4},
    {"id": "anxiety-panic", "weight": 0.4},
    {"id": "bite-kidney", "weight": 0.15},
    {"id": "tight-limb", "weight": 0.12}
   ],
   "reaction": [
    {"id": "antivenom-reaction", "weight": 4.0},
    {"id": "anaphylaxis", "weight": 1.5},
    {"id": "russells-viper-bite", "weight": 1.4},
    {"id": "pit-viper-bite", "weight": 1.4},
    {"id": "krait-bite", "weight": 1.4},
    {"id": "cobra-bite", "weight": 1.4},
    {"id": "serum-sickness", "weight": 0.5},
    {"id": "bite-kidney", "weight": 0.3},
    {"id": "tight-limb", "weight": 0.12}
   ],
   "serum": [
    {"id": "serum-sickness", "weight": 3.8},
    {"id": "dead-bite", "weight": 1.2},
    {"id": "bite-kidney", "weight": 1.0},
    {"id": "cellulitis", "weight": 0.8},
    {"id": "pit-viper-bite", "weight": 0.4},
    {"id": "russells-viper-bite", "weight": 0.4},
    {"id": "antivenom-reaction", "weight": 0.3},
    {"id": "cobra-bite", "weight": 0.3},
    {"id": "krait-bite", "weight": 0.2},
    {"id": "tight-limb", "weight": 0.1}
   ]
  }
 },
 "animal-bite": {
  "title": "Animal bite in a child",
  "ages": ["child"],
  "ddx": [
   {
    "id": "rabies-cat3",
    "tag": "Don't miss",
    "said": [
     {
      "words": [
       "human",
       "human bite",
       "human bites",
       "person bite",
       "bitten by human",
       "bitten by person",
       "bitten by man",
       "bitten by woman",
       "bitten by boy",
       "bitten by girl",
       "bitten by child",
       "bitten by student",
       "bitten by patient",
       "bitten by husband",
       "bitten by wife",
       "bitten by partner",
       "bitten by brother",
       "bitten by sister",
       "bitten by son",
       "bitten by daughter",
       "bitten by friend",
       "bitten by drunk man",
       "bitten by drunk person",
       "bitten by someone",
       "bitten by somebody",
       "bitten by a human",
       "bitten by a person",
       "bitten by a man",
       "bitten by a woman",
       "bitten by a boy",
       "bitten by a girl",
       "bitten by a child",
       "bitten by a student",
       "bitten by a patient",
       "bitten by a husband",
       "bitten by a wife",
       "bitten by a partner",
       "bitten by a brother",
       "bitten by a sister",
       "bitten by a son",
       "bitten by a daughter",
       "bitten by a friend",
       "bitten by a drunk man",
       "bitten by a drunk person",
       "bitten by a someone",
       "bitten by a somebody",
       "bitten by another human",
       "bitten by another person",
       "bitten by another man",
       "bitten by another woman",
       "bitten by another boy",
       "bitten by another girl",
       "bitten by another child",
       "bitten by another student",
       "bitten by another patient",
       "bitten by another husband",
       "bitten by another wife",
       "bitten by another partner",
       "bitten by another brother",
       "bitten by another sister",
       "bitten by another son",
       "bitten by another daughter",
       "bitten by another friend",
       "bitten by another drunk man",
       "bitten by another drunk person",
       "bitten by another someone",
       "bitten by another somebody",
       "bitten by his human",
       "bitten by his person",
       "bitten by his man",
       "bitten by his woman",
       "bitten by his boy",
       "bitten by his girl",
       "bitten by his child",
       "bitten by his student",
       "bitten by his patient",
       "bitten by his husband",
       "bitten by his wife",
       "bitten by his partner",
       "bitten by his brother",
       "bitten by his sister",
       "bitten by his son",
       "bitten by his daughter",
       "bitten by his friend",
       "bitten by his drunk man",
       "bitten by his drunk person",
       "bitten by his someone",
       "bitten by his somebody",
       "bitten by her human",
       "bitten by her person",
       "bitten by her man",
       "bitten by her woman",
       "bitten by her boy",
       "bitten by her girl",
       "bitten by her child",
       "bitten by her student",
       "bitten by her patient",
       "bitten by her husband",
       "bitten by her wife",
       "bitten by her partner",
       "bitten by her brother",
       "bitten by her sister",
       "bitten by her son",
       "bitten by her daughter",
       "bitten by her friend",
       "bitten by her drunk man",
       "bitten by her drunk person",
       "bitten by her someone",
       "bitten by her somebody",
       "bit by human",
       "bit by person",
       "bit by man",
       "bit by woman",
       "bit by boy",
       "bit by girl",
       "bit by child",
       "bit by student",
       "bit by patient",
       "bit by husband",
       "bit by wife",
       "bit by partner",
       "bit by brother",
       "bit by sister",
       "bit by son",
       "bit by daughter",
       "bit by friend",
       "bit by drunk man",
       "bit by drunk person",
       "bit by someone",
       "bit by somebody",
       "bit by a human",
       "bit by a person",
       "bit by a man",
       "bit by a woman",
       "bit by a boy",
       "bit by a girl",
       "bit by a child",
       "bit by a student",
       "bit by a patient",
       "bit by a husband",
       "bit by a wife",
       "bit by a partner",
       "bit by a brother",
       "bit by a sister",
       "bit by a son",
       "bit by a daughter",
       "bit by a friend",
       "bit by a drunk man",
       "bit by a drunk person",
       "bit by a someone",
       "bit by a somebody",
       "bit by another human",
       "bit by another person",
       "bit by another man",
       "bit by another woman",
       "bit by another boy",
       "bit by another girl",
       "bit by another child",
       "bit by another student",
       "bit by another patient",
       "bit by another husband",
       "bit by another wife",
       "bit by another partner",
       "bit by another brother",
       "bit by another sister",
       "bit by another son",
       "bit by another daughter",
       "bit by another friend",
       "bit by another drunk man",
       "bit by another drunk person",
       "bit by another someone",
       "bit by another somebody",
       "bit by his human",
       "bit by his person",
       "bit by his man",
       "bit by his woman",
       "bit by his boy",
       "bit by his girl",
       "bit by his child",
       "bit by his student",
       "bit by his patient",
       "bit by his husband",
       "bit by his wife",
       "bit by his partner",
       "bit by his brother",
       "bit by his sister",
       "bit by his son",
       "bit by his daughter",
       "bit by his friend",
       "bit by his drunk man",
       "bit by his drunk person",
       "bit by his someone",
       "bit by his somebody",
       "bit by her human",
       "bit by her person",
       "bit by her man",
       "bit by her woman",
       "bit by her boy",
       "bit by her girl",
       "bit by her child",
       "bit by her student",
       "bit by her patient",
       "bit by her husband",
       "bit by her wife",
       "bit by her partner",
       "bit by her brother",
       "bit by her sister",
       "bit by her son",
       "bit by her daughter",
       "bit by her friend",
       "bit by her drunk man",
       "bit by her drunk person",
       "bit by her someone",
       "bit by her somebody",
       "bite by human",
       "bite by person",
       "bite by man",
       "bite by woman",
       "bite by boy",
       "bite by girl",
       "bite by child",
       "bite by student",
       "bite by patient",
       "bite by husband",
       "bite by wife",
       "bite by partner",
       "bite by brother",
       "bite by sister",
       "bite by son",
       "bite by daughter",
       "bite by friend",
       "bite by drunk man",
       "bite by drunk person",
       "bite by someone",
       "bite by somebody",
       "bite by a human",
       "bite by a person",
       "bite by a man",
       "bite by a woman",
       "bite by a boy",
       "bite by a girl",
       "bite by a child",
       "bite by a student",
       "bite by a patient",
       "bite by a husband",
       "bite by a wife",
       "bite by a partner",
       "bite by a brother",
       "bite by a sister",
       "bite by a son",
       "bite by a daughter",
       "bite by a friend",
       "bite by a drunk man",
       "bite by a drunk person",
       "bite by a someone",
       "bite by a somebody",
       "bite by another human",
       "bite by another person",
       "bite by another man",
       "bite by another woman",
       "bite by another boy",
       "bite by another girl",
       "bite by another child",
       "bite by another student",
       "bite by another patient",
       "bite by another husband",
       "bite by another wife",
       "bite by another partner",
       "bite by another brother",
       "bite by another sister",
       "bite by another son",
       "bite by another daughter",
       "bite by another friend",
       "bite by another drunk man",
       "bite by another drunk person",
       "bite by another someone",
       "bite by another somebody",
       "bite by his human",
       "bite by his person",
       "bite by his man",
       "bite by his woman",
       "bite by his boy",
       "bite by his girl",
       "bite by his child",
       "bite by his student",
       "bite by his patient",
       "bite by his husband",
       "bite by his wife",
       "bite by his partner",
       "bite by his brother",
       "bite by his sister",
       "bite by his son",
       "bite by his daughter",
       "bite by his friend",
       "bite by his drunk man",
       "bite by his drunk person",
       "bite by his someone",
       "bite by his somebody",
       "bite by her human",
       "bite by her person",
       "bite by her man",
       "bite by her woman",
       "bite by her boy",
       "bite by her girl",
       "bite by her child",
       "bite by her student",
       "bite by her patient",
       "bite by her husband",
       "bite by her wife",
       "bite by her partner",
       "bite by her brother",
       "bite by her sister",
       "bite by her son",
       "bite by her daughter",
       "bite by her friend",
       "bite by her drunk man",
       "bite by her drunk person",
       "bite by her someone",
       "bite by her somebody",
       "bite of human",
       "bite of person",
       "bite of man",
       "bite of woman",
       "bite of child",
       "bite of a human",
       "bite of a person",
       "bite of a man",
       "bite of a woman",
       "bite of a child",
       "bite of another human",
       "bite of another person",
       "bite of another man",
       "bite of another woman",
       "bite of another child",
       "bite from human",
       "bite from person",
       "bite from man",
       "bite from woman",
       "bite from child",
       "bite from a human",
       "bite from a person",
       "bite from a man",
       "bite from a woman",
       "bite from a child",
       "bite from another human",
       "bite from another person",
       "bite from another man",
       "bite from another woman",
       "bite from another child",
       "hand by a man",
       "hand by a woman",
       "hand by a person",
       "hand by a child",
       "hand by a husband",
       "hand by a wife",
       "hand by another man",
       "hand by another woman",
       "hand by another person",
       "hand by another child",
       "hand by another husband",
       "hand by another wife",
       "hand by his man",
       "hand by his woman",
       "hand by his person",
       "hand by his child",
       "hand by his husband",
       "hand by his wife",
       "hand by her man",
       "hand by her woman",
       "hand by her person",
       "hand by her child",
       "hand by her husband",
       "hand by her wife",
       "finger by a man",
       "finger by a woman",
       "finger by a person",
       "finger by a child",
       "finger by a husband",
       "finger by a wife",
       "finger by another man",
       "finger by another woman",
       "finger by another person",
       "finger by another child",
       "finger by another husband",
       "finger by another wife",
       "finger by his man",
       "finger by his woman",
       "finger by his person",
       "finger by his child",
       "finger by his husband",
       "finger by his wife",
       "finger by her man",
       "finger by her woman",
       "finger by her person",
       "finger by her child",
       "finger by her husband",
       "finger by her wife",
       "arm by a man",
       "arm by a woman",
       "arm by a person",
       "arm by a child",
       "arm by a husband",
       "arm by a wife",
       "arm by another man",
       "arm by another woman",
       "arm by another person",
       "arm by another child",
       "arm by another husband",
       "arm by another wife",
       "arm by his man",
       "arm by his woman",
       "arm by his person",
       "arm by his child",
       "arm by his husband",
       "arm by his wife",
       "arm by her man",
       "arm by her woman",
       "arm by her person",
       "arm by her child",
       "arm by her husband",
       "arm by her wife",
       "ear by a man",
       "ear by a woman",
       "ear by a person",
       "ear by a child",
       "ear by a husband",
       "ear by a wife",
       "ear by another man",
       "ear by another woman",
       "ear by another person",
       "ear by another child",
       "ear by another husband",
       "ear by another wife",
       "ear by his man",
       "ear by his woman",
       "ear by his person",
       "ear by his child",
       "ear by his husband",
       "ear by his wife",
       "ear by her man",
       "ear by her woman",
       "ear by her person",
       "ear by her child",
       "ear by her husband",
       "ear by her wife",
       "breast by a man",
       "breast by a woman",
       "breast by a person",
       "breast by a child",
       "breast by a husband",
       "breast by a wife",
       "breast by another man",
       "breast by another woman",
       "breast by another person",
       "breast by another child",
       "breast by another husband",
       "breast by another wife",
       "breast by his man",
       "breast by his woman",
       "breast by his person",
       "breast by his child",
       "breast by his husband",
       "breast by his wife",
       "breast by her man",
       "breast by her woman",
       "breast by her person",
       "breast by her child",
       "breast by her husband",
       "breast by her wife",
       "cheek by a man",
       "cheek by a woman",
       "cheek by a person",
       "cheek by a child",
       "cheek by a husband",
       "cheek by a wife",
       "cheek by another man",
       "cheek by another woman",
       "cheek by another person",
       "cheek by another child",
       "cheek by another husband",
       "cheek by another wife",
       "cheek by his man",
       "cheek by his woman",
       "cheek by his person",
       "cheek by his child",
       "cheek by his husband",
       "cheek by his wife",
       "cheek by her man",
       "cheek by her woman",
       "cheek by her person",
       "cheek by her child",
       "cheek by her husband",
       "cheek by her wife",
       "fight bite",
       "clenched fist injury",
       "closed fist injury",
       "punched in the teeth",
       "punched someone in the mouth",
       "punched him in the mouth",
       "punched on the teeth",
       "tooth cut on knuckle",
       "cut on knuckle by tooth",
       "knuckle cut by tooth",
       "rat bite",
       "rat bites",
       "rat bit",
       "rat bitten",
       "rat scratch",
       "rat nibble",
       "rat attack",
       "mouse bite",
       "mouse bites",
       "mouse bit",
       "mouse bitten",
       "mouse scratch",
       "mouse nibble",
       "mouse attack",
       "squirrel bite",
       "squirrel bites",
       "squirrel bit",
       "squirrel bitten",
       "squirrel scratch",
       "squirrel nibble",
       "squirrel attack",
       "rodent bite",
       "rodent bites",
       "rodent bit",
       "rodent bitten",
       "rodent scratch",
       "rodent nibble",
       "rodent attack",
       "rabbit bite",
       "rabbit bites",
       "rabbit bit",
       "rabbit bitten",
       "rabbit scratch",
       "rabbit nibble",
       "rabbit attack",
       "bandicoot bite",
       "bandicoot bites",
       "bandicoot bit",
       "bandicoot bitten",
       "bandicoot scratch",
       "bandicoot nibble",
       "bandicoot attack",
       "bitten by rat",
       "bitten by mouse",
       "bitten by squirrel",
       "bitten by rodent",
       "bitten by rabbit",
       "bitten by bandicoot",
       "bitten by a rat",
       "bitten by a mouse",
       "bitten by a squirrel",
       "bitten by a rodent",
       "bitten by a rabbit",
       "bitten by a bandicoot",
       "bitten by the rat",
       "bitten by the mouse",
       "bitten by the squirrel",
       "bitten by the rodent",
       "bitten by the rabbit",
       "bitten by the bandicoot",
       "biten by rat",
       "biten by mouse",
       "biten by squirrel",
       "biten by rodent",
       "biten by rabbit",
       "biten by bandicoot",
       "biten by a rat",
       "biten by a mouse",
       "biten by a squirrel",
       "biten by a rodent",
       "biten by a rabbit",
       "biten by a bandicoot",
       "biten by the rat",
       "biten by the mouse",
       "biten by the squirrel",
       "biten by the rodent",
       "biten by the rabbit",
       "biten by the bandicoot",
       "bit by rat",
       "bit by mouse",
       "bit by squirrel",
       "bit by rodent",
       "bit by rabbit",
       "bit by bandicoot",
       "bit by a rat",
       "bit by a mouse",
       "bit by a squirrel",
       "bit by a rodent",
       "bit by a rabbit",
       "bit by a bandicoot",
       "bit by the rat",
       "bit by the mouse",
       "bit by the squirrel",
       "bit by the rodent",
       "bit by the rabbit",
       "bit by the bandicoot",
       "bite by rat",
       "bite by mouse",
       "bite by squirrel",
       "bite by rodent",
       "bite by rabbit",
       "bite by bandicoot",
       "bite by a rat",
       "bite by a mouse",
       "bite by a squirrel",
       "bite by a rodent",
       "bite by a rabbit",
       "bite by a bandicoot",
       "bite by the rat",
       "bite by the mouse",
       "bite by the squirrel",
       "bite by the rodent",
       "bite by the rabbit",
       "bite by the bandicoot",
       "bite of rat",
       "bite of mouse",
       "bite of squirrel",
       "bite of rodent",
       "bite of rabbit",
       "bite of bandicoot",
       "bite of a rat",
       "bite of a mouse",
       "bite of a squirrel",
       "bite of a rodent",
       "bite of a rabbit",
       "bite of a bandicoot",
       "bite of the rat",
       "bite of the mouse",
       "bite of the squirrel",
       "bite of the rodent",
       "bite of the rabbit",
       "bite of the bandicoot",
       "bite from rat",
       "bite from mouse",
       "bite from squirrel",
       "bite from rodent",
       "bite from rabbit",
       "bite from bandicoot",
       "bite from a rat",
       "bite from a mouse",
       "bite from a squirrel",
       "bite from a rodent",
       "bite from a rabbit",
       "bite from a bandicoot",
       "bite from the rat",
       "bite from the mouse",
       "bite from the squirrel",
       "bite from the rodent",
       "bite from the rabbit",
       "bite from the bandicoot",
       "scratched by rat",
       "scratched by mouse",
       "scratched by squirrel",
       "scratched by rodent",
       "scratched by rabbit",
       "scratched by bandicoot",
       "scratched by a rat",
       "scratched by a mouse",
       "scratched by a squirrel",
       "scratched by a rodent",
       "scratched by a rabbit",
       "scratched by a bandicoot",
       "scratched by the rat",
       "scratched by the mouse",
       "scratched by the squirrel",
       "scratched by the rodent",
       "scratched by the rabbit",
       "scratched by the bandicoot",
       "nibbled by rat",
       "nibbled by mouse",
       "nibbled by squirrel",
       "nibbled by rodent",
       "nibbled by rabbit",
       "nibbled by bandicoot",
       "nibbled by a rat",
       "nibbled by a mouse",
       "nibbled by a squirrel",
       "nibbled by a rodent",
       "nibbled by a rabbit",
       "nibbled by a bandicoot",
       "nibbled by the rat",
       "nibbled by the mouse",
       "nibbled by the squirrel",
       "nibbled by the rodent",
       "nibbled by the rabbit",
       "nibbled by the bandicoot",
       "attacked by rat",
       "attacked by mouse",
       "attacked by squirrel",
       "attacked by rodent",
       "attacked by rabbit",
       "attacked by bandicoot",
       "attacked by a rat",
       "attacked by a mouse",
       "attacked by a squirrel",
       "attacked by a rodent",
       "attacked by a rabbit",
       "attacked by a bandicoot",
       "attacked by the rat",
       "attacked by the mouse",
       "attacked by the squirrel",
       "attacked by the rodent",
       "attacked by the rabbit",
       "attacked by the bandicoot"
      ],
      "unless": [
       "dog",
       "puppy",
       "pup",
       "dogs",
       "cat",
       "kitten",
       "cats",
       "monkey",
       "monkeys",
       "macaque",
       "macaques",
       "langur",
       "bat",
       "bats",
       "fox",
       "foxes",
       "jackal",
       "jackals",
       "wolf",
       "wolves",
       "mongoose",
       "wild dog",
       "wild dogs",
       "dhole",
       "wild cat",
       "wild animal",
       "wild animals",
       "leopard cat",
       "civet",
       "otter",
       "bear",
       "black bear",
       "himalayan bear",
       "leopard",
       "snow leopard",
       "tiger",
       "boar",
       "wild boar",
       "wild pig",
       "elephant",
       "bull",
       "yak",
       "buffalo",
       "gaur",
       "rhino",
       "bears",
       "elephants",
       "boars",
       "cow",
       "horse"
      ],
      "add": -7
     },
     {
      "words": [
       "arv taken before",
       "arv taken earlier",
       "arv taken last year",
       "arv taken last month",
       "arv taken previously",
       "arv taken in the past",
       "arv taken years ago",
       "arv taken months ago",
       "arv taken 2 years ago",
       "arv taken 1 year ago",
       "arv completed before",
       "arv completed earlier",
       "arv completed last year",
       "arv completed last month",
       "arv completed previously",
       "arv completed in the past",
       "arv completed years ago",
       "arv completed months ago",
       "arv completed 2 years ago",
       "arv completed 1 year ago",
       "arv received before",
       "arv received earlier",
       "arv received last year",
       "arv received last month",
       "arv received previously",
       "arv received in the past",
       "arv received years ago",
       "arv received months ago",
       "arv received 2 years ago",
       "arv received 1 year ago",
       "arv course before",
       "arv course earlier",
       "arv course last year",
       "arv course last month",
       "arv course previously",
       "arv course in the past",
       "arv course years ago",
       "arv course months ago",
       "arv course 2 years ago",
       "arv course 1 year ago",
       "arv before",
       "arv earlier",
       "arv last year",
       "arv last month",
       "arv previously",
       "arv in the past",
       "arv years ago",
       "arv months ago",
       "arv 2 years ago",
       "arv 1 year ago",
       "rabies vaccine taken before",
       "rabies vaccine taken earlier",
       "rabies vaccine taken last year",
       "rabies vaccine taken last month",
       "rabies vaccine taken previously",
       "rabies vaccine taken in the past",
       "rabies vaccine taken years ago",
       "rabies vaccine taken months ago",
       "rabies vaccine taken 2 years ago",
       "rabies vaccine taken 1 year ago",
       "rabies vaccine completed before",
       "rabies vaccine completed earlier",
       "rabies vaccine completed last year",
       "rabies vaccine completed last month",
       "rabies vaccine completed previously",
       "rabies vaccine completed in the past",
       "rabies vaccine completed years ago",
       "rabies vaccine completed months ago",
       "rabies vaccine completed 2 years ago",
       "rabies vaccine completed 1 year ago",
       "rabies vaccine received before",
       "rabies vaccine received earlier",
       "rabies vaccine received last year",
       "rabies vaccine received last month",
       "rabies vaccine received previously",
       "rabies vaccine received in the past",
       "rabies vaccine received years ago",
       "rabies vaccine received months ago",
       "rabies vaccine received 2 years ago",
       "rabies vaccine received 1 year ago",
       "rabies vaccine course before",
       "rabies vaccine course earlier",
       "rabies vaccine course last year",
       "rabies vaccine course last month",
       "rabies vaccine course previously",
       "rabies vaccine course in the past",
       "rabies vaccine course years ago",
       "rabies vaccine course months ago",
       "rabies vaccine course 2 years ago",
       "rabies vaccine course 1 year ago",
       "rabies vaccine before",
       "rabies vaccine earlier",
       "rabies vaccine last year",
       "rabies vaccine last month",
       "rabies vaccine previously",
       "rabies vaccine in the past",
       "rabies vaccine years ago",
       "rabies vaccine months ago",
       "rabies vaccine 2 years ago",
       "rabies vaccine 1 year ago",
       "anti rabies vaccine taken before",
       "anti rabies vaccine taken earlier",
       "anti rabies vaccine taken last year",
       "anti rabies vaccine taken last month",
       "anti rabies vaccine taken previously",
       "anti rabies vaccine taken in the past",
       "anti rabies vaccine taken years ago",
       "anti rabies vaccine taken months ago",
       "anti rabies vaccine taken 2 years ago",
       "anti rabies vaccine taken 1 year ago",
       "anti rabies vaccine completed before",
       "anti rabies vaccine completed earlier",
       "anti rabies vaccine completed last year",
       "anti rabies vaccine completed last month",
       "anti rabies vaccine completed previously",
       "anti rabies vaccine completed in the past",
       "anti rabies vaccine completed years ago",
       "anti rabies vaccine completed months ago",
       "anti rabies vaccine completed 2 years ago",
       "anti rabies vaccine completed 1 year ago",
       "anti rabies vaccine received before",
       "anti rabies vaccine received earlier",
       "anti rabies vaccine received last year",
       "anti rabies vaccine received last month",
       "anti rabies vaccine received previously",
       "anti rabies vaccine received in the past",
       "anti rabies vaccine received years ago",
       "anti rabies vaccine received months ago",
       "anti rabies vaccine received 2 years ago",
       "anti rabies vaccine received 1 year ago",
       "anti rabies vaccine course before",
       "anti rabies vaccine course earlier",
       "anti rabies vaccine course last year",
       "anti rabies vaccine course last month",
       "anti rabies vaccine course previously",
       "anti rabies vaccine course in the past",
       "anti rabies vaccine course years ago",
       "anti rabies vaccine course months ago",
       "anti rabies vaccine course 2 years ago",
       "anti rabies vaccine course 1 year ago",
       "anti rabies vaccine before",
       "anti rabies vaccine earlier",
       "anti rabies vaccine last year",
       "anti rabies vaccine last month",
       "anti rabies vaccine previously",
       "anti rabies vaccine in the past",
       "anti rabies vaccine years ago",
       "anti rabies vaccine months ago",
       "anti rabies vaccine 2 years ago",
       "anti rabies vaccine 1 year ago",
       "rabies course taken before",
       "rabies course taken earlier",
       "rabies course taken last year",
       "rabies course taken last month",
       "rabies course taken previously",
       "rabies course taken in the past",
       "rabies course taken years ago",
       "rabies course taken months ago",
       "rabies course taken 2 years ago",
       "rabies course taken 1 year ago",
       "rabies course completed before",
       "rabies course completed earlier",
       "rabies course completed last year",
       "rabies course completed last month",
       "rabies course completed previously",
       "rabies course completed in the past",
       "rabies course completed years ago",
       "rabies course completed months ago",
       "rabies course completed 2 years ago",
       "rabies course completed 1 year ago",
       "rabies course received before",
       "rabies course received earlier",
       "rabies course received last year",
       "rabies course received last month",
       "rabies course received previously",
       "rabies course received in the past",
       "rabies course received years ago",
       "rabies course received months ago",
       "rabies course received 2 years ago",
       "rabies course received 1 year ago",
       "rabies course course before",
       "rabies course course earlier",
       "rabies course course last year",
       "rabies course course last month",
       "rabies course course previously",
       "rabies course course in the past",
       "rabies course course years ago",
       "rabies course course months ago",
       "rabies course course 2 years ago",
       "rabies course course 1 year ago",
       "rabies course before",
       "rabies course earlier",
       "rabies course last year",
       "rabies course last month",
       "rabies course previously",
       "rabies course in the past",
       "rabies course years ago",
       "rabies course months ago",
       "rabies course 2 years ago",
       "rabies course 1 year ago",
       "took arv",
       "took anti rabies vaccine",
       "took rabies vaccine",
       "took rabies vaccination",
       "took rabies pep",
       "took rabies course",
       "took full arv",
       "took full anti rabies vaccine",
       "took full rabies vaccine",
       "took full rabies vaccination",
       "took full rabies pep",
       "took full rabies course",
       "had arv",
       "had anti rabies vaccine",
       "had rabies vaccine",
       "had rabies vaccination",
       "had rabies pep",
       "had rabies course",
       "had full arv",
       "had full anti rabies vaccine",
       "had full rabies vaccine",
       "had full rabies vaccination",
       "had full rabies pep",
       "had full rabies course",
       "received arv",
       "received anti rabies vaccine",
       "received rabies vaccine",
       "received rabies vaccination",
       "received rabies pep",
       "received rabies course",
       "received full arv",
       "received full anti rabies vaccine",
       "received full rabies vaccine",
       "received full rabies vaccination",
       "received full rabies pep",
       "received full rabies course",
       "completed arv",
       "completed anti rabies vaccine",
       "completed rabies vaccine",
       "completed rabies vaccination",
       "completed rabies pep",
       "completed rabies course",
       "completed full arv",
       "completed full anti rabies vaccine",
       "completed full rabies vaccine",
       "completed full rabies vaccination",
       "completed full rabies pep",
       "completed full rabies course",
       "previous arv",
       "previous anti rabies vaccine",
       "previous rabies vaccine",
       "previous rabies vaccination",
       "previous rabies pep",
       "previous rabies course",
       "previous full arv",
       "previous full anti rabies vaccine",
       "previous full rabies vaccine",
       "previous full rabies vaccination",
       "previous full rabies pep",
       "previous full rabies course",
       "past arv",
       "past anti rabies vaccine",
       "past rabies vaccine",
       "past rabies vaccination",
       "past rabies pep",
       "past rabies course",
       "past full arv",
       "past full anti rabies vaccine",
       "past full rabies vaccine",
       "past full rabies vaccination",
       "past full rabies pep",
       "past full rabies course",
       "earlier arv",
       "earlier anti rabies vaccine",
       "earlier rabies vaccine",
       "earlier rabies vaccination",
       "earlier rabies pep",
       "earlier rabies course",
       "earlier full arv",
       "earlier full anti rabies vaccine",
       "earlier full rabies vaccine",
       "earlier full rabies vaccination",
       "earlier full rabies pep",
       "earlier full rabies course",
       "patient vaccinated against rabies",
       "patient vaccinated for rabies",
       "patient was vaccinated against rabies",
       "patient was vaccinated for rabies",
       "patient is vaccinated against rabies",
       "patient is vaccinated for rabies",
       "patient has been vaccinated against rabies",
       "patient has been vaccinated for rabies",
       "he vaccinated against rabies",
       "he vaccinated for rabies",
       "he was vaccinated against rabies",
       "he was vaccinated for rabies",
       "he is vaccinated against rabies",
       "he is vaccinated for rabies",
       "he has been vaccinated against rabies",
       "he has been vaccinated for rabies",
       "she vaccinated against rabies",
       "she vaccinated for rabies",
       "she was vaccinated against rabies",
       "she was vaccinated for rabies",
       "she is vaccinated against rabies",
       "she is vaccinated for rabies",
       "she has been vaccinated against rabies",
       "she has been vaccinated for rabies",
       "i vaccinated against rabies",
       "i vaccinated for rabies",
       "i was vaccinated against rabies",
       "i was vaccinated for rabies",
       "i is vaccinated against rabies",
       "i is vaccinated for rabies",
       "i has been vaccinated against rabies",
       "i has been vaccinated for rabies",
       "has a rabies card",
       "pre exposure vaccine",
       "pre exposure prophylaxis",
       "bitten before and vaccinated"
      ],
      "add": -1.5
     }
    ],
    "clues": [
     {
      "text": "Head, face, neck or genitals, or many bites",
      "keywords": [
       "on face",
       "on cheek",
       "on nose",
       "on ear",
       "on eyelid",
       "on lip",
       "on lips",
       "on forehead",
       "on head",
       "on scalp",
       "on neck",
       "on throat",
       "on genitals",
       "on genital",
       "on penis",
       "on scrotum",
       "on vulva",
       "on the face",
       "on the cheek",
       "on the nose",
       "on the ear",
       "on the eyelid",
       "on the lip",
       "on the lips",
       "on the forehead",
       "on the head",
       "on the scalp",
       "on the neck",
       "on the throat",
       "on the genitals",
       "on the genital",
       "on the penis",
       "on the scrotum",
       "on the vulva",
       "on his face",
       "on his cheek",
       "on his nose",
       "on his ear",
       "on his eyelid",
       "on his lip",
       "on his lips",
       "on his forehead",
       "on his head",
       "on his scalp",
       "on his neck",
       "on his throat",
       "on his genitals",
       "on his genital",
       "on his penis",
       "on his scrotum",
       "on his vulva",
       "on her face",
       "on her cheek",
       "on her nose",
       "on her ear",
       "on her eyelid",
       "on her lip",
       "on her lips",
       "on her forehead",
       "on her head",
       "on her scalp",
       "on her neck",
       "on her throat",
       "on her genitals",
       "on her genital",
       "on her penis",
       "on her scrotum",
       "on her vulva",
       "on my face",
       "on my cheek",
       "on my nose",
       "on my ear",
       "on my eyelid",
       "on my lip",
       "on my lips",
       "on my forehead",
       "on my head",
       "on my scalp",
       "on my neck",
       "on my throat",
       "on my genitals",
       "on my genital",
       "on my penis",
       "on my scrotum",
       "on my vulva",
       "on left face",
       "on left cheek",
       "on left nose",
       "on left ear",
       "on left eyelid",
       "on left lip",
       "on left lips",
       "on left forehead",
       "on left head",
       "on left scalp",
       "on left neck",
       "on left throat",
       "on left genitals",
       "on left genital",
       "on left penis",
       "on left scrotum",
       "on left vulva",
       "on right face",
       "on right cheek",
       "on right nose",
       "on right ear",
       "on right eyelid",
       "on right lip",
       "on right lips",
       "on right forehead",
       "on right head",
       "on right scalp",
       "on right neck",
       "on right throat",
       "on right genitals",
       "on right genital",
       "on right penis",
       "on right scrotum",
       "on right vulva",
       "over face",
       "over cheek",
       "over nose",
       "over ear",
       "over eyelid",
       "over lip",
       "over lips",
       "over forehead",
       "over head",
       "over scalp",
       "over neck",
       "over throat",
       "over genitals",
       "over genital",
       "over penis",
       "over scrotum",
       "over vulva",
       "over the face",
       "over the cheek",
       "over the nose",
       "over the ear",
       "over the eyelid",
       "over the lip",
       "over the lips",
       "over the forehead",
       "over the head",
       "over the scalp",
       "over the neck",
       "over the throat",
       "over the genitals",
       "over the genital",
       "over the penis",
       "over the scrotum",
       "over the vulva",
       "over his face",
       "over his cheek",
       "over his nose",
       "over his ear",
       "over his eyelid",
       "over his lip",
       "over his lips",
       "over his forehead",
       "over his head",
       "over his scalp",
       "over his neck",
       "over his throat",
       "over his genitals",
       "over his genital",
       "over his penis",
       "over his scrotum",
       "over his vulva",
       "over her face",
       "over her cheek",
       "over her nose",
       "over her ear",
       "over her eyelid",
       "over her lip",
       "over her lips",
       "over her forehead",
       "over her head",
       "over her scalp",
       "over her neck",
       "over her throat",
       "over her genitals",
       "over her genital",
       "over her penis",
       "over her scrotum",
       "over her vulva",
       "over my face",
       "over my cheek",
       "over my nose",
       "over my ear",
       "over my eyelid",
       "over my lip",
       "over my lips",
       "over my forehead",
       "over my head",
       "over my scalp",
       "over my neck",
       "over my throat",
       "over my genitals",
       "over my genital",
       "over my penis",
       "over my scrotum",
       "over my vulva",
       "over left face",
       "over left cheek",
       "over left nose",
       "over left ear",
       "over left eyelid",
       "over left lip",
       "over left lips",
       "over left forehead",
       "over left head",
       "over left scalp",
       "over left neck",
       "over left throat",
       "over left genitals",
       "over left genital",
       "over left penis",
       "over left scrotum",
       "over left vulva",
       "over right face",
       "over right cheek",
       "over right nose",
       "over right ear",
       "over right eyelid",
       "over right lip",
       "over right lips",
       "over right forehead",
       "over right head",
       "over right scalp",
       "over right neck",
       "over right throat",
       "over right genitals",
       "over right genital",
       "over right penis",
       "over right scrotum",
       "over right vulva",
       "to face",
       "to cheek",
       "to nose",
       "to ear",
       "to eyelid",
       "to lip",
       "to lips",
       "to forehead",
       "to head",
       "to scalp",
       "to neck",
       "to throat",
       "to genitals",
       "to genital",
       "to penis",
       "to scrotum",
       "to vulva",
       "to the face",
       "to the cheek",
       "to the nose",
       "to the ear",
       "to the eyelid",
       "to the lip",
       "to the lips",
       "to the forehead",
       "to the head",
       "to the scalp",
       "to the neck",
       "to the throat",
       "to the genitals",
       "to the genital",
       "to the penis",
       "to the scrotum",
       "to the vulva",
       "to his face",
       "to his cheek",
       "to his nose",
       "to his ear",
       "to his eyelid",
       "to his lip",
       "to his lips",
       "to his forehead",
       "to his head",
       "to his scalp",
       "to his neck",
       "to his throat",
       "to his genitals",
       "to his genital",
       "to his penis",
       "to his scrotum",
       "to his vulva",
       "to her face",
       "to her cheek",
       "to her nose",
       "to her ear",
       "to her eyelid",
       "to her lip",
       "to her lips",
       "to her forehead",
       "to her head",
       "to her scalp",
       "to her neck",
       "to her throat",
       "to her genitals",
       "to her genital",
       "to her penis",
       "to her scrotum",
       "to her vulva",
       "to my face",
       "to my cheek",
       "to my nose",
       "to my ear",
       "to my eyelid",
       "to my lip",
       "to my lips",
       "to my forehead",
       "to my head",
       "to my scalp",
       "to my neck",
       "to my throat",
       "to my genitals",
       "to my genital",
       "to my penis",
       "to my scrotum",
       "to my vulva",
       "to left face",
       "to left cheek",
       "to left nose",
       "to left ear",
       "to left eyelid",
       "to left lip",
       "to left lips",
       "to left forehead",
       "to left head",
       "to left scalp",
       "to left neck",
       "to left throat",
       "to left genitals",
       "to left genital",
       "to left penis",
       "to left scrotum",
       "to left vulva",
       "to right face",
       "to right cheek",
       "to right nose",
       "to right ear",
       "to right eyelid",
       "to right lip",
       "to right lips",
       "to right forehead",
       "to right head",
       "to right scalp",
       "to right neck",
       "to right throat",
       "to right genitals",
       "to right genital",
       "to right penis",
       "to right scrotum",
       "to right vulva",
       "laceration of face",
       "laceration of cheek",
       "laceration of nose",
       "laceration of ear",
       "laceration of eyelid",
       "laceration of lip",
       "laceration of lips",
       "laceration of forehead",
       "laceration of head",
       "laceration of scalp",
       "laceration of neck",
       "laceration of throat",
       "laceration of genitals",
       "laceration of genital",
       "laceration of penis",
       "laceration of scrotum",
       "laceration of vulva",
       "laceration of the face",
       "laceration of the cheek",
       "laceration of the nose",
       "laceration of the ear",
       "laceration of the eyelid",
       "laceration of the lip",
       "laceration of the lips",
       "laceration of the forehead",
       "laceration of the head",
       "laceration of the scalp",
       "laceration of the neck",
       "laceration of the throat",
       "laceration of the genitals",
       "laceration of the genital",
       "laceration of the penis",
       "laceration of the scrotum",
       "laceration of the vulva",
       "laceration of his face",
       "laceration of his cheek",
       "laceration of his nose",
       "laceration of his ear",
       "laceration of his eyelid",
       "laceration of his lip",
       "laceration of his lips",
       "laceration of his forehead",
       "laceration of his head",
       "laceration of his scalp",
       "laceration of his neck",
       "laceration of his throat",
       "laceration of his genitals",
       "laceration of his genital",
       "laceration of his penis",
       "laceration of his scrotum",
       "laceration of his vulva",
       "laceration of her face",
       "laceration of her cheek",
       "laceration of her nose",
       "laceration of her ear",
       "laceration of her eyelid",
       "laceration of her lip",
       "laceration of her lips",
       "laceration of her forehead",
       "laceration of her head",
       "laceration of her scalp",
       "laceration of her neck",
       "laceration of her throat",
       "laceration of her genitals",
       "laceration of her genital",
       "laceration of her penis",
       "laceration of her scrotum",
       "laceration of her vulva",
       "laceration of my face",
       "laceration of my cheek",
       "laceration of my nose",
       "laceration of my ear",
       "laceration of my eyelid",
       "laceration of my lip",
       "laceration of my lips",
       "laceration of my forehead",
       "laceration of my head",
       "laceration of my scalp",
       "laceration of my neck",
       "laceration of my throat",
       "laceration of my genitals",
       "laceration of my genital",
       "laceration of my penis",
       "laceration of my scrotum",
       "laceration of my vulva",
       "laceration of left face",
       "laceration of left cheek",
       "laceration of left nose",
       "laceration of left ear",
       "laceration of left eyelid",
       "laceration of left lip",
       "laceration of left lips",
       "laceration of left forehead",
       "laceration of left head",
       "laceration of left scalp",
       "laceration of left neck",
       "laceration of left throat",
       "laceration of left genitals",
       "laceration of left genital",
       "laceration of left penis",
       "laceration of left scrotum",
       "laceration of left vulva",
       "laceration of right face",
       "laceration of right cheek",
       "laceration of right nose",
       "laceration of right ear",
       "laceration of right eyelid",
       "laceration of right lip",
       "laceration of right lips",
       "laceration of right forehead",
       "laceration of right head",
       "laceration of right scalp",
       "laceration of right neck",
       "laceration of right throat",
       "laceration of right genitals",
       "laceration of right genital",
       "laceration of right penis",
       "laceration of right scrotum",
       "laceration of right vulva",
       "wound of face",
       "wound of cheek",
       "wound of nose",
       "wound of ear",
       "wound of eyelid",
       "wound of lip",
       "wound of lips",
       "wound of forehead",
       "wound of head",
       "wound of scalp",
       "wound of neck",
       "wound of throat",
       "wound of genitals",
       "wound of genital",
       "wound of penis",
       "wound of scrotum",
       "wound of vulva",
       "wound of the face",
       "wound of the cheek",
       "wound of the nose",
       "wound of the ear",
       "wound of the eyelid",
       "wound of the lip",
       "wound of the lips",
       "wound of the forehead",
       "wound of the head",
       "wound of the scalp",
       "wound of the neck",
       "wound of the throat",
       "wound of the genitals",
       "wound of the genital",
       "wound of the penis",
       "wound of the scrotum",
       "wound of the vulva",
       "wound of his face",
       "wound of his cheek",
       "wound of his nose",
       "wound of his ear",
       "wound of his eyelid",
       "wound of his lip",
       "wound of his lips",
       "wound of his forehead",
       "wound of his head",
       "wound of his scalp",
       "wound of his neck",
       "wound of his throat",
       "wound of his genitals",
       "wound of his genital",
       "wound of his penis",
       "wound of his scrotum",
       "wound of his vulva",
       "wound of her face",
       "wound of her cheek",
       "wound of her nose",
       "wound of her ear",
       "wound of her eyelid",
       "wound of her lip",
       "wound of her lips",
       "wound of her forehead",
       "wound of her head",
       "wound of her scalp",
       "wound of her neck",
       "wound of her throat",
       "wound of her genitals",
       "wound of her genital",
       "wound of her penis",
       "wound of her scrotum",
       "wound of her vulva",
       "wound of my face",
       "wound of my cheek",
       "wound of my nose",
       "wound of my ear",
       "wound of my eyelid",
       "wound of my lip",
       "wound of my lips",
       "wound of my forehead",
       "wound of my head",
       "wound of my scalp",
       "wound of my neck",
       "wound of my throat",
       "wound of my genitals",
       "wound of my genital",
       "wound of my penis",
       "wound of my scrotum",
       "wound of my vulva",
       "wound of left face",
       "wound of left cheek",
       "wound of left nose",
       "wound of left ear",
       "wound of left eyelid",
       "wound of left lip",
       "wound of left lips",
       "wound of left forehead",
       "wound of left head",
       "wound of left scalp",
       "wound of left neck",
       "wound of left throat",
       "wound of left genitals",
       "wound of left genital",
       "wound of left penis",
       "wound of left scrotum",
       "wound of left vulva",
       "wound of right face",
       "wound of right cheek",
       "wound of right nose",
       "wound of right ear",
       "wound of right eyelid",
       "wound of right lip",
       "wound of right lips",
       "wound of right forehead",
       "wound of right head",
       "wound of right scalp",
       "wound of right neck",
       "wound of right throat",
       "wound of right genitals",
       "wound of right genital",
       "wound of right penis",
       "wound of right scrotum",
       "wound of right vulva",
       "wounds of face",
       "wounds of cheek",
       "wounds of nose",
       "wounds of ear",
       "wounds of eyelid",
       "wounds of lip",
       "wounds of lips",
       "wounds of forehead",
       "wounds of head",
       "wounds of scalp",
       "wounds of neck",
       "wounds of throat",
       "wounds of genitals",
       "wounds of genital",
       "wounds of penis",
       "wounds of scrotum",
       "wounds of vulva",
       "wounds of the face",
       "wounds of the cheek",
       "wounds of the nose",
       "wounds of the ear",
       "wounds of the eyelid",
       "wounds of the lip",
       "wounds of the lips",
       "wounds of the forehead",
       "wounds of the head",
       "wounds of the scalp",
       "wounds of the neck",
       "wounds of the throat",
       "wounds of the genitals",
       "wounds of the genital",
       "wounds of the penis",
       "wounds of the scrotum",
       "wounds of the vulva",
       "wounds of his face",
       "wounds of his cheek",
       "wounds of his nose",
       "wounds of his ear",
       "wounds of his eyelid",
       "wounds of his lip",
       "wounds of his lips",
       "wounds of his forehead",
       "wounds of his head",
       "wounds of his scalp",
       "wounds of his neck",
       "wounds of his throat",
       "wounds of his genitals",
       "wounds of his genital",
       "wounds of his penis",
       "wounds of his scrotum",
       "wounds of his vulva",
       "wounds of her face",
       "wounds of her cheek",
       "wounds of her nose",
       "wounds of her ear",
       "wounds of her eyelid",
       "wounds of her lip",
       "wounds of her lips",
       "wounds of her forehead",
       "wounds of her head",
       "wounds of her scalp",
       "wounds of her neck",
       "wounds of her throat",
       "wounds of her genitals",
       "wounds of her genital",
       "wounds of her penis",
       "wounds of her scrotum",
       "wounds of her vulva",
       "wounds of my face",
       "wounds of my cheek",
       "wounds of my nose",
       "wounds of my ear",
       "wounds of my eyelid",
       "wounds of my lip",
       "wounds of my lips",
       "wounds of my forehead",
       "wounds of my head",
       "wounds of my scalp",
       "wounds of my neck",
       "wounds of my throat",
       "wounds of my genitals",
       "wounds of my genital",
       "wounds of my penis",
       "wounds of my scrotum",
       "wounds of my vulva",
       "wounds of left face",
       "wounds of left cheek",
       "wounds of left nose",
       "wounds of left ear",
       "wounds of left eyelid",
       "wounds of left lip",
       "wounds of left lips",
       "wounds of left forehead",
       "wounds of left head",
       "wounds of left scalp",
       "wounds of left neck",
       "wounds of left throat",
       "wounds of left genitals",
       "wounds of left genital",
       "wounds of left penis",
       "wounds of left scrotum",
       "wounds of left vulva",
       "wounds of right face",
       "wounds of right cheek",
       "wounds of right nose",
       "wounds of right ear",
       "wounds of right eyelid",
       "wounds of right lip",
       "wounds of right lips",
       "wounds of right forehead",
       "wounds of right head",
       "wounds of right scalp",
       "wounds of right neck",
       "wounds of right throat",
       "wounds of right genitals",
       "wounds of right genital",
       "wounds of right penis",
       "wounds of right scrotum",
       "wounds of right vulva",
       "torn face",
       "torn cheek",
       "torn nose",
       "torn ear",
       "torn eyelid",
       "torn lip",
       "torn lips",
       "torn forehead",
       "torn head",
       "torn scalp",
       "torn neck",
       "torn throat",
       "torn genitals",
       "torn genital",
       "torn penis",
       "torn scrotum",
       "torn vulva",
       "torn the face",
       "torn the cheek",
       "torn the nose",
       "torn the ear",
       "torn the eyelid",
       "torn the lip",
       "torn the lips",
       "torn the forehead",
       "torn the head",
       "torn the scalp",
       "torn the neck",
       "torn the throat",
       "torn the genitals",
       "torn the genital",
       "torn the penis",
       "torn the scrotum",
       "torn the vulva",
       "torn his face",
       "torn his cheek",
       "torn his nose",
       "torn his ear",
       "torn his eyelid",
       "torn his lip",
       "torn his lips",
       "torn his forehead",
       "torn his head",
       "torn his scalp",
       "torn his neck",
       "torn his throat",
       "torn his genitals",
       "torn his genital",
       "torn his penis",
       "torn his scrotum",
       "torn his vulva",
       "torn her face",
       "torn her cheek",
       "torn her nose",
       "torn her ear",
       "torn her eyelid",
       "torn her lip",
       "torn her lips",
       "torn her forehead",
       "torn her head",
       "torn her scalp",
       "torn her neck",
       "torn her throat",
       "torn her genitals",
       "torn her genital",
       "torn her penis",
       "torn her scrotum",
       "torn her vulva",
       "torn my face",
       "torn my cheek",
       "torn my nose",
       "torn my ear",
       "torn my eyelid",
       "torn my lip",
       "torn my lips",
       "torn my forehead",
       "torn my head",
       "torn my scalp",
       "torn my neck",
       "torn my throat",
       "torn my genitals",
       "torn my genital",
       "torn my penis",
       "torn my scrotum",
       "torn my vulva",
       "torn left face",
       "torn left cheek",
       "torn left nose",
       "torn left ear",
       "torn left eyelid",
       "torn left lip",
       "torn left lips",
       "torn left forehead",
       "torn left head",
       "torn left scalp",
       "torn left neck",
       "torn left throat",
       "torn left genitals",
       "torn left genital",
       "torn left penis",
       "torn left scrotum",
       "torn left vulva",
       "torn right face",
       "torn right cheek",
       "torn right nose",
       "torn right ear",
       "torn right eyelid",
       "torn right lip",
       "torn right lips",
       "torn right forehead",
       "torn right head",
       "torn right scalp",
       "torn right neck",
       "torn right throat",
       "torn right genitals",
       "torn right genital",
       "torn right penis",
       "torn right scrotum",
       "torn right vulva",
       "bite face",
       "bite cheek",
       "bite nose",
       "bite ear",
       "bite eyelid",
       "bite lip",
       "bite lips",
       "bite forehead",
       "bite head",
       "bite scalp",
       "bite neck",
       "bite throat",
       "bite genitals",
       "bite genital",
       "bite penis",
       "bite scrotum",
       "bite vulva",
       "bite his face",
       "bite his cheek",
       "bite his nose",
       "bite his ear",
       "bite his eyelid",
       "bite his lip",
       "bite his lips",
       "bite his forehead",
       "bite his head",
       "bite his scalp",
       "bite his neck",
       "bite his throat",
       "bite his genitals",
       "bite his genital",
       "bite his penis",
       "bite his scrotum",
       "bite his vulva",
       "bite her face",
       "bite her cheek",
       "bite her nose",
       "bite her ear",
       "bite her eyelid",
       "bite her lip",
       "bite her lips",
       "bite her forehead",
       "bite her head",
       "bite her scalp",
       "bite her neck",
       "bite her throat",
       "bite her genitals",
       "bite her genital",
       "bite her penis",
       "bite her scrotum",
       "bite her vulva",
       "bite my face",
       "bite my cheek",
       "bite my nose",
       "bite my ear",
       "bite my eyelid",
       "bite my lip",
       "bite my lips",
       "bite my forehead",
       "bite my head",
       "bite my scalp",
       "bite my neck",
       "bite my throat",
       "bite my genitals",
       "bite my genital",
       "bite my penis",
       "bite my scrotum",
       "bite my vulva",
       "bite left face",
       "bite left cheek",
       "bite left nose",
       "bite left ear",
       "bite left eyelid",
       "bite left lip",
       "bite left lips",
       "bite left forehead",
       "bite left head",
       "bite left scalp",
       "bite left neck",
       "bite left throat",
       "bite left genitals",
       "bite left genital",
       "bite left penis",
       "bite left scrotum",
       "bite left vulva",
       "bite right face",
       "bite right cheek",
       "bite right nose",
       "bite right ear",
       "bite right eyelid",
       "bite right lip",
       "bite right lips",
       "bite right forehead",
       "bite right head",
       "bite right scalp",
       "bite right neck",
       "bite right throat",
       "bite right genitals",
       "bite right genital",
       "bite right penis",
       "bite right scrotum",
       "bite right vulva",
       "bites face",
       "bites cheek",
       "bites nose",
       "bites ear",
       "bites eyelid",
       "bites lip",
       "bites lips",
       "bites forehead",
       "bites head",
       "bites scalp",
       "bites neck",
       "bites throat",
       "bites genitals",
       "bites genital",
       "bites penis",
       "bites scrotum",
       "bites vulva",
       "bites his face",
       "bites his cheek",
       "bites his nose",
       "bites his ear",
       "bites his eyelid",
       "bites his lip",
       "bites his lips",
       "bites his forehead",
       "bites his head",
       "bites his scalp",
       "bites his neck",
       "bites his throat",
       "bites his genitals",
       "bites his genital",
       "bites his penis",
       "bites his scrotum",
       "bites his vulva",
       "bites her face",
       "bites her cheek",
       "bites her nose",
       "bites her ear",
       "bites her eyelid",
       "bites her lip",
       "bites her lips",
       "bites her forehead",
       "bites her head",
       "bites her scalp",
       "bites her neck",
       "bites her throat",
       "bites her genitals",
       "bites her genital",
       "bites her penis",
       "bites her scrotum",
       "bites her vulva",
       "bites my face",
       "bites my cheek",
       "bites my nose",
       "bites my ear",
       "bites my eyelid",
       "bites my lip",
       "bites my lips",
       "bites my forehead",
       "bites my head",
       "bites my scalp",
       "bites my neck",
       "bites my throat",
       "bites my genitals",
       "bites my genital",
       "bites my penis",
       "bites my scrotum",
       "bites my vulva",
       "bites left face",
       "bites left cheek",
       "bites left nose",
       "bites left ear",
       "bites left eyelid",
       "bites left lip",
       "bites left lips",
       "bites left forehead",
       "bites left head",
       "bites left scalp",
       "bites left neck",
       "bites left throat",
       "bites left genitals",
       "bites left genital",
       "bites left penis",
       "bites left scrotum",
       "bites left vulva",
       "bites right face",
       "bites right cheek",
       "bites right nose",
       "bites right ear",
       "bites right eyelid",
       "bites right lip",
       "bites right lips",
       "bites right forehead",
       "bites right head",
       "bites right scalp",
       "bites right neck",
       "bites right throat",
       "bites right genitals",
       "bites right genital",
       "bites right penis",
       "bites right scrotum",
       "bites right vulva",
       "bit face",
       "bit cheek",
       "bit nose",
       "bit ear",
       "bit eyelid",
       "bit lip",
       "bit lips",
       "bit forehead",
       "bit head",
       "bit scalp",
       "bit neck",
       "bit throat",
       "bit genitals",
       "bit genital",
       "bit penis",
       "bit scrotum",
       "bit vulva",
       "bit his face",
       "bit his cheek",
       "bit his nose",
       "bit his ear",
       "bit his eyelid",
       "bit his lip",
       "bit his lips",
       "bit his forehead",
       "bit his head",
       "bit his scalp",
       "bit his neck",
       "bit his throat",
       "bit his genitals",
       "bit his genital",
       "bit his penis",
       "bit his scrotum",
       "bit his vulva",
       "bit her face",
       "bit her cheek",
       "bit her nose",
       "bit her ear",
       "bit her eyelid",
       "bit her lip",
       "bit her lips",
       "bit her forehead",
       "bit her head",
       "bit her scalp",
       "bit her neck",
       "bit her throat",
       "bit her genitals",
       "bit her genital",
       "bit her penis",
       "bit her scrotum",
       "bit her vulva",
       "bit my face",
       "bit my cheek",
       "bit my nose",
       "bit my ear",
       "bit my eyelid",
       "bit my lip",
       "bit my lips",
       "bit my forehead",
       "bit my head",
       "bit my scalp",
       "bit my neck",
       "bit my throat",
       "bit my genitals",
       "bit my genital",
       "bit my penis",
       "bit my scrotum",
       "bit my vulva",
       "bit left face",
       "bit left cheek",
       "bit left nose",
       "bit left ear",
       "bit left eyelid",
       "bit left lip",
       "bit left lips",
       "bit left forehead",
       "bit left head",
       "bit left scalp",
       "bit left neck",
       "bit left throat",
       "bit left genitals",
       "bit left genital",
       "bit left penis",
       "bit left scrotum",
       "bit left vulva",
       "bit right face",
       "bit right cheek",
       "bit right nose",
       "bit right ear",
       "bit right eyelid",
       "bit right lip",
       "bit right lips",
       "bit right forehead",
       "bit right head",
       "bit right scalp",
       "bit right neck",
       "bit right throat",
       "bit right genitals",
       "bit right genital",
       "bit right penis",
       "bit right scrotum",
       "bit right vulva",
       "bitten face",
       "bitten cheek",
       "bitten nose",
       "bitten ear",
       "bitten eyelid",
       "bitten lip",
       "bitten lips",
       "bitten forehead",
       "bitten head",
       "bitten scalp",
       "bitten neck",
       "bitten throat",
       "bitten genitals",
       "bitten genital",
       "bitten penis",
       "bitten scrotum",
       "bitten vulva",
       "bitten his face",
       "bitten his cheek",
       "bitten his nose",
       "bitten his ear",
       "bitten his eyelid",
       "bitten his lip",
       "bitten his lips",
       "bitten his forehead",
       "bitten his head",
       "bitten his scalp",
       "bitten his neck",
       "bitten his throat",
       "bitten his genitals",
       "bitten his genital",
       "bitten his penis",
       "bitten his scrotum",
       "bitten his vulva",
       "bitten her face",
       "bitten her cheek",
       "bitten her nose",
       "bitten her ear",
       "bitten her eyelid",
       "bitten her lip",
       "bitten her lips",
       "bitten her forehead",
       "bitten her head",
       "bitten her scalp",
       "bitten her neck",
       "bitten her throat",
       "bitten her genitals",
       "bitten her genital",
       "bitten her penis",
       "bitten her scrotum",
       "bitten her vulva",
       "bitten my face",
       "bitten my cheek",
       "bitten my nose",
       "bitten my ear",
       "bitten my eyelid",
       "bitten my lip",
       "bitten my lips",
       "bitten my forehead",
       "bitten my head",
       "bitten my scalp",
       "bitten my neck",
       "bitten my throat",
       "bitten my genitals",
       "bitten my genital",
       "bitten my penis",
       "bitten my scrotum",
       "bitten my vulva",
       "bitten left face",
       "bitten left cheek",
       "bitten left nose",
       "bitten left ear",
       "bitten left eyelid",
       "bitten left lip",
       "bitten left lips",
       "bitten left forehead",
       "bitten left head",
       "bitten left scalp",
       "bitten left neck",
       "bitten left throat",
       "bitten left genitals",
       "bitten left genital",
       "bitten left penis",
       "bitten left scrotum",
       "bitten left vulva",
       "bitten right face",
       "bitten right cheek",
       "bitten right nose",
       "bitten right ear",
       "bitten right eyelid",
       "bitten right lip",
       "bitten right lips",
       "bitten right forehead",
       "bitten right head",
       "bitten right scalp",
       "bitten right neck",
       "bitten right throat",
       "bitten right genitals",
       "bitten right genital",
       "bitten right penis",
       "bitten right scrotum",
       "bitten right vulva",
       "face bite",
       "face bites",
       "face wound",
       "face laceration",
       "face torn",
       "cheek bite",
       "cheek bites",
       "cheek wound",
       "cheek laceration",
       "cheek torn",
       "nose bite",
       "nose bites",
       "nose wound",
       "nose laceration",
       "nose torn",
       "ear bite",
       "ear bites",
       "ear wound",
       "ear laceration",
       "ear torn",
       "eyelid bite",
       "eyelid bites",
       "eyelid wound",
       "eyelid laceration",
       "eyelid torn",
       "lip bite",
       "lip bites",
       "lip wound",
       "lip laceration",
       "lip torn",
       "lips bite",
       "lips bites",
       "lips wound",
       "lips laceration",
       "lips torn",
       "forehead bite",
       "forehead bites",
       "forehead wound",
       "forehead laceration",
       "forehead torn",
       "head bite",
       "head bites",
       "head wound",
       "head laceration",
       "head torn",
       "scalp bite",
       "scalp bites",
       "scalp wound",
       "scalp laceration",
       "scalp torn",
       "neck bite",
       "neck bites",
       "neck wound",
       "neck laceration",
       "neck torn",
       "throat bite",
       "throat bites",
       "throat wound",
       "throat laceration",
       "throat torn",
       "genitals bite",
       "genitals bites",
       "genitals wound",
       "genitals laceration",
       "genitals torn",
       "genital bite",
       "genital bites",
       "genital wound",
       "genital laceration",
       "genital torn",
       "penis bite",
       "penis bites",
       "penis wound",
       "penis laceration",
       "penis torn",
       "scrotum bite",
       "scrotum bites",
       "scrotum wound",
       "scrotum laceration",
       "scrotum torn",
       "vulva bite",
       "vulva bites",
       "vulva wound",
       "vulva laceration",
       "vulva torn",
       "multiple bites",
       "many bites",
       "several bites",
       "multiple bite wounds",
       "bitten many times",
       "bitten several times",
       "multiple bite marks",
       "multiple wounds",
       "many wounds",
       "several wounds"
      ]
     },
     {
      "text": "Animal sick, strange or dead since, or bit others",
      "keywords": [
       "rabid",
       "rabid dog",
       "rabid cat",
       "rabid animal",
       "mad dog",
       "suspected rabies",
       "confirmed rabies",
       "rabies confirmed",
       "rabies positive",
       "dog died",
       "dog dead",
       "dog drooling",
       "dog found dead",
       "dog killed",
       "dog paralysed",
       "dog sick",
       "dog ill",
       "dog aggressive",
       "dog behaving strangely",
       "dog strange",
       "dog has died",
       "dog has dead",
       "dog has drooling",
       "dog has found dead",
       "dog has killed",
       "dog has paralysed",
       "dog has sick",
       "dog has ill",
       "dog has aggressive",
       "dog has behaving strangely",
       "dog has strange",
       "dog is died",
       "dog is dead",
       "dog is drooling",
       "dog is found dead",
       "dog is killed",
       "dog is paralysed",
       "dog is sick",
       "dog is ill",
       "dog is aggressive",
       "dog is behaving strangely",
       "dog is strange",
       "dog was died",
       "dog was dead",
       "dog was drooling",
       "dog was found dead",
       "dog was killed",
       "dog was paralysed",
       "dog was sick",
       "dog was ill",
       "dog was aggressive",
       "dog was behaving strangely",
       "dog was strange",
       "dog later died",
       "dog later dead",
       "dog later drooling",
       "dog later found dead",
       "dog later killed",
       "dog later paralysed",
       "dog later sick",
       "dog later ill",
       "dog later aggressive",
       "dog later behaving strangely",
       "dog later strange",
       "cat died",
       "cat dead",
       "cat drooling",
       "cat found dead",
       "cat killed",
       "cat paralysed",
       "cat sick",
       "cat ill",
       "cat aggressive",
       "cat behaving strangely",
       "cat strange",
       "cat has died",
       "cat has dead",
       "cat has drooling",
       "cat has found dead",
       "cat has killed",
       "cat has paralysed",
       "cat has sick",
       "cat has ill",
       "cat has aggressive",
       "cat has behaving strangely",
       "cat has strange",
       "cat is died",
       "cat is dead",
       "cat is drooling",
       "cat is found dead",
       "cat is killed",
       "cat is paralysed",
       "cat is sick",
       "cat is ill",
       "cat is aggressive",
       "cat is behaving strangely",
       "cat is strange",
       "cat was died",
       "cat was dead",
       "cat was drooling",
       "cat was found dead",
       "cat was killed",
       "cat was paralysed",
       "cat was sick",
       "cat was ill",
       "cat was aggressive",
       "cat was behaving strangely",
       "cat was strange",
       "cat later died",
       "cat later dead",
       "cat later drooling",
       "cat later found dead",
       "cat later killed",
       "cat later paralysed",
       "cat later sick",
       "cat later ill",
       "cat later aggressive",
       "cat later behaving strangely",
       "cat later strange",
       "puppy died",
       "puppy dead",
       "puppy drooling",
       "puppy found dead",
       "puppy killed",
       "puppy paralysed",
       "puppy sick",
       "puppy ill",
       "puppy aggressive",
       "puppy behaving strangely",
       "puppy strange",
       "puppy has died",
       "puppy has dead",
       "puppy has drooling",
       "puppy has found dead",
       "puppy has killed",
       "puppy has paralysed",
       "puppy has sick",
       "puppy has ill",
       "puppy has aggressive",
       "puppy has behaving strangely",
       "puppy has strange",
       "puppy is died",
       "puppy is dead",
       "puppy is drooling",
       "puppy is found dead",
       "puppy is killed",
       "puppy is paralysed",
       "puppy is sick",
       "puppy is ill",
       "puppy is aggressive",
       "puppy is behaving strangely",
       "puppy is strange",
       "puppy was died",
       "puppy was dead",
       "puppy was drooling",
       "puppy was found dead",
       "puppy was killed",
       "puppy was paralysed",
       "puppy was sick",
       "puppy was ill",
       "puppy was aggressive",
       "puppy was behaving strangely",
       "puppy was strange",
       "puppy later died",
       "puppy later dead",
       "puppy later drooling",
       "puppy later found dead",
       "puppy later killed",
       "puppy later paralysed",
       "puppy later sick",
       "puppy later ill",
       "puppy later aggressive",
       "puppy later behaving strangely",
       "puppy later strange",
       "animal died",
       "animal dead",
       "animal drooling",
       "animal found dead",
       "animal killed",
       "animal paralysed",
       "animal sick",
       "animal ill",
       "animal aggressive",
       "animal behaving strangely",
       "animal strange",
       "animal has died",
       "animal has dead",
       "animal has drooling",
       "animal has found dead",
       "animal has killed",
       "animal has paralysed",
       "animal has sick",
       "animal has ill",
       "animal has aggressive",
       "animal has behaving strangely",
       "animal has strange",
       "animal is died",
       "animal is dead",
       "animal is drooling",
       "animal is found dead",
       "animal is killed",
       "animal is paralysed",
       "animal is sick",
       "animal is ill",
       "animal is aggressive",
       "animal is behaving strangely",
       "animal is strange",
       "animal was died",
       "animal was dead",
       "animal was drooling",
       "animal was found dead",
       "animal was killed",
       "animal was paralysed",
       "animal was sick",
       "animal was ill",
       "animal was aggressive",
       "animal was behaving strangely",
       "animal was strange",
       "animal later died",
       "animal later dead",
       "animal later drooling",
       "animal later found dead",
       "animal later killed",
       "animal later paralysed",
       "animal later sick",
       "animal later ill",
       "animal later aggressive",
       "animal later behaving strangely",
       "animal later strange",
       "cow died",
       "cow dead",
       "cow drooling",
       "cow found dead",
       "cow killed",
       "cow paralysed",
       "cow sick",
       "cow ill",
       "cow aggressive",
       "cow behaving strangely",
       "cow strange",
       "cow has died",
       "cow has dead",
       "cow has drooling",
       "cow has found dead",
       "cow has killed",
       "cow has paralysed",
       "cow has sick",
       "cow has ill",
       "cow has aggressive",
       "cow has behaving strangely",
       "cow has strange",
       "cow is died",
       "cow is dead",
       "cow is drooling",
       "cow is found dead",
       "cow is killed",
       "cow is paralysed",
       "cow is sick",
       "cow is ill",
       "cow is aggressive",
       "cow is behaving strangely",
       "cow is strange",
       "cow was died",
       "cow was dead",
       "cow was drooling",
       "cow was found dead",
       "cow was killed",
       "cow was paralysed",
       "cow was sick",
       "cow was ill",
       "cow was aggressive",
       "cow was behaving strangely",
       "cow was strange",
       "cow later died",
       "cow later dead",
       "cow later drooling",
       "cow later found dead",
       "cow later killed",
       "cow later paralysed",
       "cow later sick",
       "cow later ill",
       "cow later aggressive",
       "cow later behaving strangely",
       "cow later strange",
       "it died",
       "it dead",
       "it drooling",
       "it found dead",
       "it killed",
       "it paralysed",
       "it sick",
       "it ill",
       "it aggressive",
       "it behaving strangely",
       "it strange",
       "it has died",
       "it has dead",
       "it has drooling",
       "it has found dead",
       "it has killed",
       "it has paralysed",
       "it has sick",
       "it has ill",
       "it has aggressive",
       "it has behaving strangely",
       "it has strange",
       "it is died",
       "it is dead",
       "it is drooling",
       "it is found dead",
       "it is killed",
       "it is paralysed",
       "it is sick",
       "it is ill",
       "it is aggressive",
       "it is behaving strangely",
       "it is strange",
       "it was died",
       "it was dead",
       "it was drooling",
       "it was found dead",
       "it was killed",
       "it was paralysed",
       "it was sick",
       "it was ill",
       "it was aggressive",
       "it was behaving strangely",
       "it was strange",
       "it later died",
       "it later dead",
       "it later drooling",
       "it later found dead",
       "it later killed",
       "it later paralysed",
       "it later sick",
       "it later ill",
       "it later aggressive",
       "it later behaving strangely",
       "it later strange",
       "bit cow",
       "bit cows",
       "bit cattle",
       "bit goat",
       "bit goats",
       "bit pigs",
       "bit livestock",
       "bit a cow",
       "bit a child",
       "bitten cow",
       "bitten cows",
       "bitten cattle",
       "bitten goat",
       "bitten goats",
       "bitten pigs",
       "bitten livestock",
       "bitten a cow",
       "bitten a child",
       "attacked cow",
       "attacked cows",
       "attacked cattle",
       "attacked goat",
       "attacked goats",
       "attacked pigs",
       "attacked livestock",
       "attacked a cow",
       "attacked a child",
       "also bit cow",
       "also bit cows",
       "also bit cattle",
       "also bit goat",
       "also bit goats",
       "also bit pigs",
       "also bit livestock",
       "also bit a cow",
       "also bit a child",
       "bit 2 other people",
       "bit 2 other persons",
       "bit 2 more people",
       "bit 3 other people",
       "bit 3 other persons",
       "bit 3 more people",
       "bit 4 other people",
       "bit 4 other persons",
       "bit 4 more people",
       "bit 5 other people",
       "bit 5 other persons",
       "bit 5 more people",
       "bit two other people",
       "bit two other persons",
       "bit two more people",
       "bit three other people",
       "bit three other persons",
       "bit three more people",
       "bit many other people",
       "bit many other persons",
       "bit many more people",
       "bit several other people",
       "bit several other persons",
       "bit several more people",
       "bitten 2 other people",
       "bitten 2 other persons",
       "bitten 2 more people",
       "bitten 3 other people",
       "bitten 3 other persons",
       "bitten 3 more people",
       "bitten 4 other people",
       "bitten 4 other persons",
       "bitten 4 more people",
       "bitten 5 other people",
       "bitten 5 other persons",
       "bitten 5 more people",
       "bitten two other people",
       "bitten two other persons",
       "bitten two more people",
       "bitten three other people",
       "bitten three other persons",
       "bitten three more people",
       "bitten many other people",
       "bitten many other persons",
       "bitten many more people",
       "bitten several other people",
       "bitten several other persons",
       "bitten several more people",
       "attacked 2 other people",
       "attacked 2 other persons",
       "attacked 2 more people",
       "attacked 3 other people",
       "attacked 3 other persons",
       "attacked 3 more people",
       "attacked 4 other people",
       "attacked 4 other persons",
       "attacked 4 more people",
       "attacked 5 other people",
       "attacked 5 other persons",
       "attacked 5 more people",
       "attacked two other people",
       "attacked two other persons",
       "attacked two more people",
       "attacked three other people",
       "attacked three other persons",
       "attacked three more people",
       "attacked many other people",
       "attacked many other persons",
       "attacked many more people",
       "attacked several other people",
       "attacked several other persons",
       "attacked several more people",
       "bit two people",
       "bit two persons",
       "bit two others",
       "bit two dogs",
       "bit two animals",
       "bit three people",
       "bit three persons",
       "bit three others",
       "bit three dogs",
       "bit three animals",
       "bit four people",
       "bit four persons",
       "bit four others",
       "bit four dogs",
       "bit four animals",
       "bit five people",
       "bit five persons",
       "bit five others",
       "bit five dogs",
       "bit five animals",
       "bit many people",
       "bit many persons",
       "bit many others",
       "bit many dogs",
       "bit many animals",
       "bit several people",
       "bit several persons",
       "bit several others",
       "bit several dogs",
       "bit several animals",
       "bit other people",
       "bit other persons",
       "bit other others",
       "bit other dogs",
       "bit other animals",
       "bit 2 people",
       "bit 2 persons",
       "bit 2 others",
       "bit 2 dogs",
       "bit 2 animals",
       "bit 3 people",
       "bit 3 persons",
       "bit 3 others",
       "bit 3 dogs",
       "bit 3 animals",
       "bit 4 people",
       "bit 4 persons",
       "bit 4 others",
       "bit 4 dogs",
       "bit 4 animals",
       "bit 5 people",
       "bit 5 persons",
       "bit 5 others",
       "bit 5 dogs",
       "bit 5 animals",
       "bitten two people",
       "bitten two persons",
       "bitten two others",
       "bitten two dogs",
       "bitten two animals",
       "bitten three people",
       "bitten three persons",
       "bitten three others",
       "bitten three dogs",
       "bitten three animals",
       "bitten four people",
       "bitten four persons",
       "bitten four others",
       "bitten four dogs",
       "bitten four animals",
       "bitten five people",
       "bitten five persons",
       "bitten five others",
       "bitten five dogs",
       "bitten five animals",
       "bitten many people",
       "bitten many persons",
       "bitten many others",
       "bitten many dogs",
       "bitten many animals",
       "bitten several people",
       "bitten several persons",
       "bitten several others",
       "bitten several dogs",
       "bitten several animals",
       "bitten other people",
       "bitten other persons",
       "bitten other others",
       "bitten other dogs",
       "bitten other animals",
       "bitten 2 people",
       "bitten 2 persons",
       "bitten 2 others",
       "bitten 2 dogs",
       "bitten 2 animals",
       "bitten 3 people",
       "bitten 3 persons",
       "bitten 3 others",
       "bitten 3 dogs",
       "bitten 3 animals",
       "bitten 4 people",
       "bitten 4 persons",
       "bitten 4 others",
       "bitten 4 dogs",
       "bitten 4 animals",
       "bitten 5 people",
       "bitten 5 persons",
       "bitten 5 others",
       "bitten 5 dogs",
       "bitten 5 animals",
       "attacked two people",
       "attacked two persons",
       "attacked two others",
       "attacked two dogs",
       "attacked two animals",
       "attacked three people",
       "attacked three persons",
       "attacked three others",
       "attacked three dogs",
       "attacked three animals",
       "attacked four people",
       "attacked four persons",
       "attacked four others",
       "attacked four dogs",
       "attacked four animals",
       "attacked five people",
       "attacked five persons",
       "attacked five others",
       "attacked five dogs",
       "attacked five animals",
       "attacked many people",
       "attacked many persons",
       "attacked many others",
       "attacked many dogs",
       "attacked many animals",
       "attacked several people",
       "attacked several persons",
       "attacked several others",
       "attacked several dogs",
       "attacked several animals",
       "attacked other people",
       "attacked other persons",
       "attacked other others",
       "attacked other dogs",
       "attacked other animals",
       "attacked 2 people",
       "attacked 2 persons",
       "attacked 2 others",
       "attacked 2 dogs",
       "attacked 2 animals",
       "attacked 3 people",
       "attacked 3 persons",
       "attacked 3 others",
       "attacked 3 dogs",
       "attacked 3 animals",
       "attacked 4 people",
       "attacked 4 persons",
       "attacked 4 others",
       "attacked 4 dogs",
       "attacked 4 animals",
       "attacked 5 people",
       "attacked 5 persons",
       "attacked 5 others",
       "attacked 5 dogs",
       "attacked 5 animals",
       "bit others",
       "bitten others",
       "unprovoked bite",
       "unprovoked"
      ]
     },
     {
      "text": "Stray, missing or never vaccinated",
      "keywords": [
       "ran away",
       "missing",
       "not found",
       "disappeared",
       "not traceable",
       "cannot be found",
       "stray",
       "street dog",
       "unknown dog",
       "not vaccinated",
       "unvaccinated"
      ]
     },
     {
      "text": "Immunosuppression",
      "keywords": [
       "hiv",
       "plhiv",
       "on steroids",
       "on prednisolone",
       "chemotherapy",
       "transplant",
       "immunocompromised",
       "immunosuppressed",
       "low immunity",
       "weak immunity"
      ]
     }
    ],
    "days": [
     {"from": 30, "add": -0.5}
    ]
   },
   {
    "id": "bite-wound",
    "tag": "Common",
    "said": [
     {
      "words": [
       "hand",
       "finger",
       "fingers",
       "thumb",
       "knuckle",
       "knuckles",
       "wrist",
       "palm",
       "foot",
       "toe",
       "toes",
       "heel",
       "ankle",
       "face",
       "cheek",
       "nose",
       "ear",
       "eyelid",
       "lip",
       "lips",
       "forehead",
       "head",
       "scalp",
       "neck",
       "throat",
       "genitals",
       "genital",
       "penis",
       "scrotum",
       "vulva"
      ],
      "add": -0.8
     },
     {
      "words": [
       "puncture",
       "punctures",
       "punctured",
       "puncture wound",
       "puncture wounds",
       "deep",
       "deep bite",
       "deep wound",
       "crush",
       "crushed"
      ],
      "add": -0.8
     },
     {
      "words": ["cat", "kitten"],
      "add": -0.8
     },
     {
      "words": [
       "diabetes",
       "diabetic",
       "dm",
       "t2dm",
       "hiv",
       "plhiv",
       "on steroids",
       "on prednisolone",
       "steroids",
       "chemotherapy",
       "cancer",
       "transplant",
       "no spleen",
       "splenectomy",
       "spleen removed",
       "cirrhosis",
       "liver disease",
       "alcoholic",
       "heavy alcohol",
       "immunocompromised",
       "immunosuppressed"
      ],
      "add": -0.8
     }
    ],
    "clues": [
     {
      "text": "On the hand, foot, face or genitals",
      "keywords": [
       "hand",
       "finger",
       "fingers",
       "thumb",
       "knuckle",
       "knuckles",
       "wrist",
       "palm",
       "foot",
       "toe",
       "toes",
       "heel",
       "ankle",
       "face",
       "cheek",
       "nose",
       "ear",
       "eyelid",
       "lip",
       "lips",
       "forehead",
       "head",
       "scalp",
       "neck",
       "throat",
       "genitals",
       "genital",
       "penis",
       "scrotum",
       "vulva"
      ]
     },
     {
      "text": "Deep, a puncture or crushed",
      "keywords": [
       "puncture",
       "punctures",
       "punctured",
       "puncture wound",
       "puncture wounds",
       "deep",
       "deep bite",
       "deep wound",
       "crush",
       "crushed"
      ]
     },
     {
      "text": "Cat",
      "keywords": ["cat", "kitten"]
     },
     {
      "text": "Diabetes, immunosuppression, liver disease, no spleen",
      "keywords": [
       "diabetes",
       "diabetic",
       "dm",
       "t2dm",
       "hiv",
       "plhiv",
       "on steroids",
       "on prednisolone",
       "steroids",
       "chemotherapy",
       "cancer",
       "transplant",
       "no spleen",
       "splenectomy",
       "spleen removed",
       "cirrhosis",
       "liver disease",
       "alcoholic",
       "heavy alcohol",
       "immunocompromised",
       "immunosuppressed"
      ]
     }
    ],
    "days": [
     {"from": 5, "add": -1}
    ]
   },
   {
    "id": "rabies-cat2",
    "tag": "Common",
    "said": [
     {
      "words": [
       "human",
       "human bite",
       "human bites",
       "person bite",
       "bitten by human",
       "bitten by person",
       "bitten by man",
       "bitten by woman",
       "bitten by boy",
       "bitten by girl",
       "bitten by child",
       "bitten by student",
       "bitten by patient",
       "bitten by husband",
       "bitten by wife",
       "bitten by partner",
       "bitten by brother",
       "bitten by sister",
       "bitten by son",
       "bitten by daughter",
       "bitten by friend",
       "bitten by drunk man",
       "bitten by drunk person",
       "bitten by someone",
       "bitten by somebody",
       "bitten by a human",
       "bitten by a person",
       "bitten by a man",
       "bitten by a woman",
       "bitten by a boy",
       "bitten by a girl",
       "bitten by a child",
       "bitten by a student",
       "bitten by a patient",
       "bitten by a husband",
       "bitten by a wife",
       "bitten by a partner",
       "bitten by a brother",
       "bitten by a sister",
       "bitten by a son",
       "bitten by a daughter",
       "bitten by a friend",
       "bitten by a drunk man",
       "bitten by a drunk person",
       "bitten by a someone",
       "bitten by a somebody",
       "bitten by another human",
       "bitten by another person",
       "bitten by another man",
       "bitten by another woman",
       "bitten by another boy",
       "bitten by another girl",
       "bitten by another child",
       "bitten by another student",
       "bitten by another patient",
       "bitten by another husband",
       "bitten by another wife",
       "bitten by another partner",
       "bitten by another brother",
       "bitten by another sister",
       "bitten by another son",
       "bitten by another daughter",
       "bitten by another friend",
       "bitten by another drunk man",
       "bitten by another drunk person",
       "bitten by another someone",
       "bitten by another somebody",
       "bitten by his human",
       "bitten by his person",
       "bitten by his man",
       "bitten by his woman",
       "bitten by his boy",
       "bitten by his girl",
       "bitten by his child",
       "bitten by his student",
       "bitten by his patient",
       "bitten by his husband",
       "bitten by his wife",
       "bitten by his partner",
       "bitten by his brother",
       "bitten by his sister",
       "bitten by his son",
       "bitten by his daughter",
       "bitten by his friend",
       "bitten by his drunk man",
       "bitten by his drunk person",
       "bitten by his someone",
       "bitten by his somebody",
       "bitten by her human",
       "bitten by her person",
       "bitten by her man",
       "bitten by her woman",
       "bitten by her boy",
       "bitten by her girl",
       "bitten by her child",
       "bitten by her student",
       "bitten by her patient",
       "bitten by her husband",
       "bitten by her wife",
       "bitten by her partner",
       "bitten by her brother",
       "bitten by her sister",
       "bitten by her son",
       "bitten by her daughter",
       "bitten by her friend",
       "bitten by her drunk man",
       "bitten by her drunk person",
       "bitten by her someone",
       "bitten by her somebody",
       "bit by human",
       "bit by person",
       "bit by man",
       "bit by woman",
       "bit by boy",
       "bit by girl",
       "bit by child",
       "bit by student",
       "bit by patient",
       "bit by husband",
       "bit by wife",
       "bit by partner",
       "bit by brother",
       "bit by sister",
       "bit by son",
       "bit by daughter",
       "bit by friend",
       "bit by drunk man",
       "bit by drunk person",
       "bit by someone",
       "bit by somebody",
       "bit by a human",
       "bit by a person",
       "bit by a man",
       "bit by a woman",
       "bit by a boy",
       "bit by a girl",
       "bit by a child",
       "bit by a student",
       "bit by a patient",
       "bit by a husband",
       "bit by a wife",
       "bit by a partner",
       "bit by a brother",
       "bit by a sister",
       "bit by a son",
       "bit by a daughter",
       "bit by a friend",
       "bit by a drunk man",
       "bit by a drunk person",
       "bit by a someone",
       "bit by a somebody",
       "bit by another human",
       "bit by another person",
       "bit by another man",
       "bit by another woman",
       "bit by another boy",
       "bit by another girl",
       "bit by another child",
       "bit by another student",
       "bit by another patient",
       "bit by another husband",
       "bit by another wife",
       "bit by another partner",
       "bit by another brother",
       "bit by another sister",
       "bit by another son",
       "bit by another daughter",
       "bit by another friend",
       "bit by another drunk man",
       "bit by another drunk person",
       "bit by another someone",
       "bit by another somebody",
       "bit by his human",
       "bit by his person",
       "bit by his man",
       "bit by his woman",
       "bit by his boy",
       "bit by his girl",
       "bit by his child",
       "bit by his student",
       "bit by his patient",
       "bit by his husband",
       "bit by his wife",
       "bit by his partner",
       "bit by his brother",
       "bit by his sister",
       "bit by his son",
       "bit by his daughter",
       "bit by his friend",
       "bit by his drunk man",
       "bit by his drunk person",
       "bit by his someone",
       "bit by his somebody",
       "bit by her human",
       "bit by her person",
       "bit by her man",
       "bit by her woman",
       "bit by her boy",
       "bit by her girl",
       "bit by her child",
       "bit by her student",
       "bit by her patient",
       "bit by her husband",
       "bit by her wife",
       "bit by her partner",
       "bit by her brother",
       "bit by her sister",
       "bit by her son",
       "bit by her daughter",
       "bit by her friend",
       "bit by her drunk man",
       "bit by her drunk person",
       "bit by her someone",
       "bit by her somebody",
       "bite by human",
       "bite by person",
       "bite by man",
       "bite by woman",
       "bite by boy",
       "bite by girl",
       "bite by child",
       "bite by student",
       "bite by patient",
       "bite by husband",
       "bite by wife",
       "bite by partner",
       "bite by brother",
       "bite by sister",
       "bite by son",
       "bite by daughter",
       "bite by friend",
       "bite by drunk man",
       "bite by drunk person",
       "bite by someone",
       "bite by somebody",
       "bite by a human",
       "bite by a person",
       "bite by a man",
       "bite by a woman",
       "bite by a boy",
       "bite by a girl",
       "bite by a child",
       "bite by a student",
       "bite by a patient",
       "bite by a husband",
       "bite by a wife",
       "bite by a partner",
       "bite by a brother",
       "bite by a sister",
       "bite by a son",
       "bite by a daughter",
       "bite by a friend",
       "bite by a drunk man",
       "bite by a drunk person",
       "bite by a someone",
       "bite by a somebody",
       "bite by another human",
       "bite by another person",
       "bite by another man",
       "bite by another woman",
       "bite by another boy",
       "bite by another girl",
       "bite by another child",
       "bite by another student",
       "bite by another patient",
       "bite by another husband",
       "bite by another wife",
       "bite by another partner",
       "bite by another brother",
       "bite by another sister",
       "bite by another son",
       "bite by another daughter",
       "bite by another friend",
       "bite by another drunk man",
       "bite by another drunk person",
       "bite by another someone",
       "bite by another somebody",
       "bite by his human",
       "bite by his person",
       "bite by his man",
       "bite by his woman",
       "bite by his boy",
       "bite by his girl",
       "bite by his child",
       "bite by his student",
       "bite by his patient",
       "bite by his husband",
       "bite by his wife",
       "bite by his partner",
       "bite by his brother",
       "bite by his sister",
       "bite by his son",
       "bite by his daughter",
       "bite by his friend",
       "bite by his drunk man",
       "bite by his drunk person",
       "bite by his someone",
       "bite by his somebody",
       "bite by her human",
       "bite by her person",
       "bite by her man",
       "bite by her woman",
       "bite by her boy",
       "bite by her girl",
       "bite by her child",
       "bite by her student",
       "bite by her patient",
       "bite by her husband",
       "bite by her wife",
       "bite by her partner",
       "bite by her brother",
       "bite by her sister",
       "bite by her son",
       "bite by her daughter",
       "bite by her friend",
       "bite by her drunk man",
       "bite by her drunk person",
       "bite by her someone",
       "bite by her somebody",
       "bite of human",
       "bite of person",
       "bite of man",
       "bite of woman",
       "bite of child",
       "bite of a human",
       "bite of a person",
       "bite of a man",
       "bite of a woman",
       "bite of a child",
       "bite of another human",
       "bite of another person",
       "bite of another man",
       "bite of another woman",
       "bite of another child",
       "bite from human",
       "bite from person",
       "bite from man",
       "bite from woman",
       "bite from child",
       "bite from a human",
       "bite from a person",
       "bite from a man",
       "bite from a woman",
       "bite from a child",
       "bite from another human",
       "bite from another person",
       "bite from another man",
       "bite from another woman",
       "bite from another child",
       "hand by a man",
       "hand by a woman",
       "hand by a person",
       "hand by a child",
       "hand by a husband",
       "hand by a wife",
       "hand by another man",
       "hand by another woman",
       "hand by another person",
       "hand by another child",
       "hand by another husband",
       "hand by another wife",
       "hand by his man",
       "hand by his woman",
       "hand by his person",
       "hand by his child",
       "hand by his husband",
       "hand by his wife",
       "hand by her man",
       "hand by her woman",
       "hand by her person",
       "hand by her child",
       "hand by her husband",
       "hand by her wife",
       "finger by a man",
       "finger by a woman",
       "finger by a person",
       "finger by a child",
       "finger by a husband",
       "finger by a wife",
       "finger by another man",
       "finger by another woman",
       "finger by another person",
       "finger by another child",
       "finger by another husband",
       "finger by another wife",
       "finger by his man",
       "finger by his woman",
       "finger by his person",
       "finger by his child",
       "finger by his husband",
       "finger by his wife",
       "finger by her man",
       "finger by her woman",
       "finger by her person",
       "finger by her child",
       "finger by her husband",
       "finger by her wife",
       "arm by a man",
       "arm by a woman",
       "arm by a person",
       "arm by a child",
       "arm by a husband",
       "arm by a wife",
       "arm by another man",
       "arm by another woman",
       "arm by another person",
       "arm by another child",
       "arm by another husband",
       "arm by another wife",
       "arm by his man",
       "arm by his woman",
       "arm by his person",
       "arm by his child",
       "arm by his husband",
       "arm by his wife",
       "arm by her man",
       "arm by her woman",
       "arm by her person",
       "arm by her child",
       "arm by her husband",
       "arm by her wife",
       "ear by a man",
       "ear by a woman",
       "ear by a person",
       "ear by a child",
       "ear by a husband",
       "ear by a wife",
       "ear by another man",
       "ear by another woman",
       "ear by another person",
       "ear by another child",
       "ear by another husband",
       "ear by another wife",
       "ear by his man",
       "ear by his woman",
       "ear by his person",
       "ear by his child",
       "ear by his husband",
       "ear by his wife",
       "ear by her man",
       "ear by her woman",
       "ear by her person",
       "ear by her child",
       "ear by her husband",
       "ear by her wife",
       "breast by a man",
       "breast by a woman",
       "breast by a person",
       "breast by a child",
       "breast by a husband",
       "breast by a wife",
       "breast by another man",
       "breast by another woman",
       "breast by another person",
       "breast by another child",
       "breast by another husband",
       "breast by another wife",
       "breast by his man",
       "breast by his woman",
       "breast by his person",
       "breast by his child",
       "breast by his husband",
       "breast by his wife",
       "breast by her man",
       "breast by her woman",
       "breast by her person",
       "breast by her child",
       "breast by her husband",
       "breast by her wife",
       "cheek by a man",
       "cheek by a woman",
       "cheek by a person",
       "cheek by a child",
       "cheek by a husband",
       "cheek by a wife",
       "cheek by another man",
       "cheek by another woman",
       "cheek by another person",
       "cheek by another child",
       "cheek by another husband",
       "cheek by another wife",
       "cheek by his man",
       "cheek by his woman",
       "cheek by his person",
       "cheek by his child",
       "cheek by his husband",
       "cheek by his wife",
       "cheek by her man",
       "cheek by her woman",
       "cheek by her person",
       "cheek by her child",
       "cheek by her husband",
       "cheek by her wife",
       "fight bite",
       "clenched fist injury",
       "closed fist injury",
       "punched in the teeth",
       "punched someone in the mouth",
       "punched him in the mouth",
       "punched on the teeth",
       "tooth cut on knuckle",
       "cut on knuckle by tooth",
       "knuckle cut by tooth",
       "rat bite",
       "rat bites",
       "rat bit",
       "rat bitten",
       "rat scratch",
       "rat nibble",
       "rat attack",
       "mouse bite",
       "mouse bites",
       "mouse bit",
       "mouse bitten",
       "mouse scratch",
       "mouse nibble",
       "mouse attack",
       "squirrel bite",
       "squirrel bites",
       "squirrel bit",
       "squirrel bitten",
       "squirrel scratch",
       "squirrel nibble",
       "squirrel attack",
       "rodent bite",
       "rodent bites",
       "rodent bit",
       "rodent bitten",
       "rodent scratch",
       "rodent nibble",
       "rodent attack",
       "rabbit bite",
       "rabbit bites",
       "rabbit bit",
       "rabbit bitten",
       "rabbit scratch",
       "rabbit nibble",
       "rabbit attack",
       "bandicoot bite",
       "bandicoot bites",
       "bandicoot bit",
       "bandicoot bitten",
       "bandicoot scratch",
       "bandicoot nibble",
       "bandicoot attack",
       "bitten by rat",
       "bitten by mouse",
       "bitten by squirrel",
       "bitten by rodent",
       "bitten by rabbit",
       "bitten by bandicoot",
       "bitten by a rat",
       "bitten by a mouse",
       "bitten by a squirrel",
       "bitten by a rodent",
       "bitten by a rabbit",
       "bitten by a bandicoot",
       "bitten by the rat",
       "bitten by the mouse",
       "bitten by the squirrel",
       "bitten by the rodent",
       "bitten by the rabbit",
       "bitten by the bandicoot",
       "biten by rat",
       "biten by mouse",
       "biten by squirrel",
       "biten by rodent",
       "biten by rabbit",
       "biten by bandicoot",
       "biten by a rat",
       "biten by a mouse",
       "biten by a squirrel",
       "biten by a rodent",
       "biten by a rabbit",
       "biten by a bandicoot",
       "biten by the rat",
       "biten by the mouse",
       "biten by the squirrel",
       "biten by the rodent",
       "biten by the rabbit",
       "biten by the bandicoot",
       "bit by rat",
       "bit by mouse",
       "bit by squirrel",
       "bit by rodent",
       "bit by rabbit",
       "bit by bandicoot",
       "bit by a rat",
       "bit by a mouse",
       "bit by a squirrel",
       "bit by a rodent",
       "bit by a rabbit",
       "bit by a bandicoot",
       "bit by the rat",
       "bit by the mouse",
       "bit by the squirrel",
       "bit by the rodent",
       "bit by the rabbit",
       "bit by the bandicoot",
       "bite by rat",
       "bite by mouse",
       "bite by squirrel",
       "bite by rodent",
       "bite by rabbit",
       "bite by bandicoot",
       "bite by a rat",
       "bite by a mouse",
       "bite by a squirrel",
       "bite by a rodent",
       "bite by a rabbit",
       "bite by a bandicoot",
       "bite by the rat",
       "bite by the mouse",
       "bite by the squirrel",
       "bite by the rodent",
       "bite by the rabbit",
       "bite by the bandicoot",
       "bite of rat",
       "bite of mouse",
       "bite of squirrel",
       "bite of rodent",
       "bite of rabbit",
       "bite of bandicoot",
       "bite of a rat",
       "bite of a mouse",
       "bite of a squirrel",
       "bite of a rodent",
       "bite of a rabbit",
       "bite of a bandicoot",
       "bite of the rat",
       "bite of the mouse",
       "bite of the squirrel",
       "bite of the rodent",
       "bite of the rabbit",
       "bite of the bandicoot",
       "bite from rat",
       "bite from mouse",
       "bite from squirrel",
       "bite from rodent",
       "bite from rabbit",
       "bite from bandicoot",
       "bite from a rat",
       "bite from a mouse",
       "bite from a squirrel",
       "bite from a rodent",
       "bite from a rabbit",
       "bite from a bandicoot",
       "bite from the rat",
       "bite from the mouse",
       "bite from the squirrel",
       "bite from the rodent",
       "bite from the rabbit",
       "bite from the bandicoot",
       "scratched by rat",
       "scratched by mouse",
       "scratched by squirrel",
       "scratched by rodent",
       "scratched by rabbit",
       "scratched by bandicoot",
       "scratched by a rat",
       "scratched by a mouse",
       "scratched by a squirrel",
       "scratched by a rodent",
       "scratched by a rabbit",
       "scratched by a bandicoot",
       "scratched by the rat",
       "scratched by the mouse",
       "scratched by the squirrel",
       "scratched by the rodent",
       "scratched by the rabbit",
       "scratched by the bandicoot",
       "nibbled by rat",
       "nibbled by mouse",
       "nibbled by squirrel",
       "nibbled by rodent",
       "nibbled by rabbit",
       "nibbled by bandicoot",
       "nibbled by a rat",
       "nibbled by a mouse",
       "nibbled by a squirrel",
       "nibbled by a rodent",
       "nibbled by a rabbit",
       "nibbled by a bandicoot",
       "nibbled by the rat",
       "nibbled by the mouse",
       "nibbled by the squirrel",
       "nibbled by the rodent",
       "nibbled by the rabbit",
       "nibbled by the bandicoot",
       "attacked by rat",
       "attacked by mouse",
       "attacked by squirrel",
       "attacked by rodent",
       "attacked by rabbit",
       "attacked by bandicoot",
       "attacked by a rat",
       "attacked by a mouse",
       "attacked by a squirrel",
       "attacked by a rodent",
       "attacked by a rabbit",
       "attacked by a bandicoot",
       "attacked by the rat",
       "attacked by the mouse",
       "attacked by the squirrel",
       "attacked by the rodent",
       "attacked by the rabbit",
       "attacked by the bandicoot"
      ],
      "unless": [
       "dog",
       "puppy",
       "pup",
       "dogs",
       "cat",
       "kitten",
       "cats",
       "monkey",
       "monkeys",
       "macaque",
       "macaques",
       "langur",
       "bat",
       "bats",
       "fox",
       "foxes",
       "jackal",
       "jackals",
       "wolf",
       "wolves",
       "mongoose",
       "wild dog",
       "wild dogs",
       "dhole",
       "wild cat",
       "wild animal",
       "wild animals",
       "leopard cat",
       "civet",
       "otter",
       "bear",
       "black bear",
       "himalayan bear",
       "leopard",
       "snow leopard",
       "tiger",
       "boar",
       "wild boar",
       "wild pig",
       "elephant",
       "bull",
       "yak",
       "buffalo",
       "gaur",
       "rhino",
       "bears",
       "elephants",
       "boars",
       "cow",
       "horse"
      ],
      "add": -7
     },
     {
      "words": [
       "bat",
       "bats",
       "fox",
       "foxes",
       "jackal",
       "jackals",
       "wolf",
       "wolves",
       "mongoose",
       "wild dog",
       "wild dogs",
       "dhole",
       "wild cat",
       "wild animal",
       "wild animals",
       "leopard cat",
       "civet",
       "otter"
      ],
      "unless": ["raw meat", "carcass", "meat"],
      "add": -2.5
     },
     {
      "words": [
       "arv taken before",
       "arv taken earlier",
       "arv taken last year",
       "arv taken last month",
       "arv taken previously",
       "arv taken in the past",
       "arv taken years ago",
       "arv taken months ago",
       "arv taken 2 years ago",
       "arv taken 1 year ago",
       "arv completed before",
       "arv completed earlier",
       "arv completed last year",
       "arv completed last month",
       "arv completed previously",
       "arv completed in the past",
       "arv completed years ago",
       "arv completed months ago",
       "arv completed 2 years ago",
       "arv completed 1 year ago",
       "arv received before",
       "arv received earlier",
       "arv received last year",
       "arv received last month",
       "arv received previously",
       "arv received in the past",
       "arv received years ago",
       "arv received months ago",
       "arv received 2 years ago",
       "arv received 1 year ago",
       "arv course before",
       "arv course earlier",
       "arv course last year",
       "arv course last month",
       "arv course previously",
       "arv course in the past",
       "arv course years ago",
       "arv course months ago",
       "arv course 2 years ago",
       "arv course 1 year ago",
       "arv before",
       "arv earlier",
       "arv last year",
       "arv last month",
       "arv previously",
       "arv in the past",
       "arv years ago",
       "arv months ago",
       "arv 2 years ago",
       "arv 1 year ago",
       "rabies vaccine taken before",
       "rabies vaccine taken earlier",
       "rabies vaccine taken last year",
       "rabies vaccine taken last month",
       "rabies vaccine taken previously",
       "rabies vaccine taken in the past",
       "rabies vaccine taken years ago",
       "rabies vaccine taken months ago",
       "rabies vaccine taken 2 years ago",
       "rabies vaccine taken 1 year ago",
       "rabies vaccine completed before",
       "rabies vaccine completed earlier",
       "rabies vaccine completed last year",
       "rabies vaccine completed last month",
       "rabies vaccine completed previously",
       "rabies vaccine completed in the past",
       "rabies vaccine completed years ago",
       "rabies vaccine completed months ago",
       "rabies vaccine completed 2 years ago",
       "rabies vaccine completed 1 year ago",
       "rabies vaccine received before",
       "rabies vaccine received earlier",
       "rabies vaccine received last year",
       "rabies vaccine received last month",
       "rabies vaccine received previously",
       "rabies vaccine received in the past",
       "rabies vaccine received years ago",
       "rabies vaccine received months ago",
       "rabies vaccine received 2 years ago",
       "rabies vaccine received 1 year ago",
       "rabies vaccine course before",
       "rabies vaccine course earlier",
       "rabies vaccine course last year",
       "rabies vaccine course last month",
       "rabies vaccine course previously",
       "rabies vaccine course in the past",
       "rabies vaccine course years ago",
       "rabies vaccine course months ago",
       "rabies vaccine course 2 years ago",
       "rabies vaccine course 1 year ago",
       "rabies vaccine before",
       "rabies vaccine earlier",
       "rabies vaccine last year",
       "rabies vaccine last month",
       "rabies vaccine previously",
       "rabies vaccine in the past",
       "rabies vaccine years ago",
       "rabies vaccine months ago",
       "rabies vaccine 2 years ago",
       "rabies vaccine 1 year ago",
       "anti rabies vaccine taken before",
       "anti rabies vaccine taken earlier",
       "anti rabies vaccine taken last year",
       "anti rabies vaccine taken last month",
       "anti rabies vaccine taken previously",
       "anti rabies vaccine taken in the past",
       "anti rabies vaccine taken years ago",
       "anti rabies vaccine taken months ago",
       "anti rabies vaccine taken 2 years ago",
       "anti rabies vaccine taken 1 year ago",
       "anti rabies vaccine completed before",
       "anti rabies vaccine completed earlier",
       "anti rabies vaccine completed last year",
       "anti rabies vaccine completed last month",
       "anti rabies vaccine completed previously",
       "anti rabies vaccine completed in the past",
       "anti rabies vaccine completed years ago",
       "anti rabies vaccine completed months ago",
       "anti rabies vaccine completed 2 years ago",
       "anti rabies vaccine completed 1 year ago",
       "anti rabies vaccine received before",
       "anti rabies vaccine received earlier",
       "anti rabies vaccine received last year",
       "anti rabies vaccine received last month",
       "anti rabies vaccine received previously",
       "anti rabies vaccine received in the past",
       "anti rabies vaccine received years ago",
       "anti rabies vaccine received months ago",
       "anti rabies vaccine received 2 years ago",
       "anti rabies vaccine received 1 year ago",
       "anti rabies vaccine course before",
       "anti rabies vaccine course earlier",
       "anti rabies vaccine course last year",
       "anti rabies vaccine course last month",
       "anti rabies vaccine course previously",
       "anti rabies vaccine course in the past",
       "anti rabies vaccine course years ago",
       "anti rabies vaccine course months ago",
       "anti rabies vaccine course 2 years ago",
       "anti rabies vaccine course 1 year ago",
       "anti rabies vaccine before",
       "anti rabies vaccine earlier",
       "anti rabies vaccine last year",
       "anti rabies vaccine last month",
       "anti rabies vaccine previously",
       "anti rabies vaccine in the past",
       "anti rabies vaccine years ago",
       "anti rabies vaccine months ago",
       "anti rabies vaccine 2 years ago",
       "anti rabies vaccine 1 year ago",
       "rabies course taken before",
       "rabies course taken earlier",
       "rabies course taken last year",
       "rabies course taken last month",
       "rabies course taken previously",
       "rabies course taken in the past",
       "rabies course taken years ago",
       "rabies course taken months ago",
       "rabies course taken 2 years ago",
       "rabies course taken 1 year ago",
       "rabies course completed before",
       "rabies course completed earlier",
       "rabies course completed last year",
       "rabies course completed last month",
       "rabies course completed previously",
       "rabies course completed in the past",
       "rabies course completed years ago",
       "rabies course completed months ago",
       "rabies course completed 2 years ago",
       "rabies course completed 1 year ago",
       "rabies course received before",
       "rabies course received earlier",
       "rabies course received last year",
       "rabies course received last month",
       "rabies course received previously",
       "rabies course received in the past",
       "rabies course received years ago",
       "rabies course received months ago",
       "rabies course received 2 years ago",
       "rabies course received 1 year ago",
       "rabies course course before",
       "rabies course course earlier",
       "rabies course course last year",
       "rabies course course last month",
       "rabies course course previously",
       "rabies course course in the past",
       "rabies course course years ago",
       "rabies course course months ago",
       "rabies course course 2 years ago",
       "rabies course course 1 year ago",
       "rabies course before",
       "rabies course earlier",
       "rabies course last year",
       "rabies course last month",
       "rabies course previously",
       "rabies course in the past",
       "rabies course years ago",
       "rabies course months ago",
       "rabies course 2 years ago",
       "rabies course 1 year ago",
       "took arv",
       "took anti rabies vaccine",
       "took rabies vaccine",
       "took rabies vaccination",
       "took rabies pep",
       "took rabies course",
       "took full arv",
       "took full anti rabies vaccine",
       "took full rabies vaccine",
       "took full rabies vaccination",
       "took full rabies pep",
       "took full rabies course",
       "had arv",
       "had anti rabies vaccine",
       "had rabies vaccine",
       "had rabies vaccination",
       "had rabies pep",
       "had rabies course",
       "had full arv",
       "had full anti rabies vaccine",
       "had full rabies vaccine",
       "had full rabies vaccination",
       "had full rabies pep",
       "had full rabies course",
       "received arv",
       "received anti rabies vaccine",
       "received rabies vaccine",
       "received rabies vaccination",
       "received rabies pep",
       "received rabies course",
       "received full arv",
       "received full anti rabies vaccine",
       "received full rabies vaccine",
       "received full rabies vaccination",
       "received full rabies pep",
       "received full rabies course",
       "completed arv",
       "completed anti rabies vaccine",
       "completed rabies vaccine",
       "completed rabies vaccination",
       "completed rabies pep",
       "completed rabies course",
       "completed full arv",
       "completed full anti rabies vaccine",
       "completed full rabies vaccine",
       "completed full rabies vaccination",
       "completed full rabies pep",
       "completed full rabies course",
       "previous arv",
       "previous anti rabies vaccine",
       "previous rabies vaccine",
       "previous rabies vaccination",
       "previous rabies pep",
       "previous rabies course",
       "previous full arv",
       "previous full anti rabies vaccine",
       "previous full rabies vaccine",
       "previous full rabies vaccination",
       "previous full rabies pep",
       "previous full rabies course",
       "past arv",
       "past anti rabies vaccine",
       "past rabies vaccine",
       "past rabies vaccination",
       "past rabies pep",
       "past rabies course",
       "past full arv",
       "past full anti rabies vaccine",
       "past full rabies vaccine",
       "past full rabies vaccination",
       "past full rabies pep",
       "past full rabies course",
       "earlier arv",
       "earlier anti rabies vaccine",
       "earlier rabies vaccine",
       "earlier rabies vaccination",
       "earlier rabies pep",
       "earlier rabies course",
       "earlier full arv",
       "earlier full anti rabies vaccine",
       "earlier full rabies vaccine",
       "earlier full rabies vaccination",
       "earlier full rabies pep",
       "earlier full rabies course",
       "patient vaccinated against rabies",
       "patient vaccinated for rabies",
       "patient was vaccinated against rabies",
       "patient was vaccinated for rabies",
       "patient is vaccinated against rabies",
       "patient is vaccinated for rabies",
       "patient has been vaccinated against rabies",
       "patient has been vaccinated for rabies",
       "he vaccinated against rabies",
       "he vaccinated for rabies",
       "he was vaccinated against rabies",
       "he was vaccinated for rabies",
       "he is vaccinated against rabies",
       "he is vaccinated for rabies",
       "he has been vaccinated against rabies",
       "he has been vaccinated for rabies",
       "she vaccinated against rabies",
       "she vaccinated for rabies",
       "she was vaccinated against rabies",
       "she was vaccinated for rabies",
       "she is vaccinated against rabies",
       "she is vaccinated for rabies",
       "she has been vaccinated against rabies",
       "she has been vaccinated for rabies",
       "i vaccinated against rabies",
       "i vaccinated for rabies",
       "i was vaccinated against rabies",
       "i was vaccinated for rabies",
       "i is vaccinated against rabies",
       "i is vaccinated for rabies",
       "i has been vaccinated against rabies",
       "i has been vaccinated for rabies",
       "has a rabies card",
       "pre exposure vaccine",
       "pre exposure prophylaxis",
       "bitten before and vaccinated"
      ],
      "add": -1.5
     },
     {
      "words": [
       "no blood",
       "no bleeding",
       "did not bleed",
       "without blood",
       "not bleeding",
       "only a scratch",
       "graze",
       "grazed"
      ],
      "add": 1.4,
      "unless": ["bite", "bitten", "bit", "bat", "jackal", "bear", "leopard"]
     }
    ],
    "clues": [
     {
      "text": "Raw meat or carcass of an animal with rabies",
      "keywords": ["raw meat", "carcass", "slaughtered", "butchered", "skinned"]
     },
     {
      "text": "Immunosuppression: RIG too",
      "keywords": [
       "hiv",
       "plhiv",
       "on steroids",
       "on prednisolone",
       "chemotherapy",
       "transplant",
       "immunocompromised",
       "immunosuppressed",
       "low immunity",
       "weak immunity"
      ]
     }
    ]
   },
   {
    "id": "rabies-cat1",
    "tag": "Common",
    "said": [
     {
      "words": [
       "human",
       "human bite",
       "human bites",
       "person bite",
       "bitten by human",
       "bitten by person",
       "bitten by man",
       "bitten by woman",
       "bitten by boy",
       "bitten by girl",
       "bitten by child",
       "bitten by student",
       "bitten by patient",
       "bitten by husband",
       "bitten by wife",
       "bitten by partner",
       "bitten by brother",
       "bitten by sister",
       "bitten by son",
       "bitten by daughter",
       "bitten by friend",
       "bitten by drunk man",
       "bitten by drunk person",
       "bitten by someone",
       "bitten by somebody",
       "bitten by a human",
       "bitten by a person",
       "bitten by a man",
       "bitten by a woman",
       "bitten by a boy",
       "bitten by a girl",
       "bitten by a child",
       "bitten by a student",
       "bitten by a patient",
       "bitten by a husband",
       "bitten by a wife",
       "bitten by a partner",
       "bitten by a brother",
       "bitten by a sister",
       "bitten by a son",
       "bitten by a daughter",
       "bitten by a friend",
       "bitten by a drunk man",
       "bitten by a drunk person",
       "bitten by a someone",
       "bitten by a somebody",
       "bitten by another human",
       "bitten by another person",
       "bitten by another man",
       "bitten by another woman",
       "bitten by another boy",
       "bitten by another girl",
       "bitten by another child",
       "bitten by another student",
       "bitten by another patient",
       "bitten by another husband",
       "bitten by another wife",
       "bitten by another partner",
       "bitten by another brother",
       "bitten by another sister",
       "bitten by another son",
       "bitten by another daughter",
       "bitten by another friend",
       "bitten by another drunk man",
       "bitten by another drunk person",
       "bitten by another someone",
       "bitten by another somebody",
       "bitten by his human",
       "bitten by his person",
       "bitten by his man",
       "bitten by his woman",
       "bitten by his boy",
       "bitten by his girl",
       "bitten by his child",
       "bitten by his student",
       "bitten by his patient",
       "bitten by his husband",
       "bitten by his wife",
       "bitten by his partner",
       "bitten by his brother",
       "bitten by his sister",
       "bitten by his son",
       "bitten by his daughter",
       "bitten by his friend",
       "bitten by his drunk man",
       "bitten by his drunk person",
       "bitten by his someone",
       "bitten by his somebody",
       "bitten by her human",
       "bitten by her person",
       "bitten by her man",
       "bitten by her woman",
       "bitten by her boy",
       "bitten by her girl",
       "bitten by her child",
       "bitten by her student",
       "bitten by her patient",
       "bitten by her husband",
       "bitten by her wife",
       "bitten by her partner",
       "bitten by her brother",
       "bitten by her sister",
       "bitten by her son",
       "bitten by her daughter",
       "bitten by her friend",
       "bitten by her drunk man",
       "bitten by her drunk person",
       "bitten by her someone",
       "bitten by her somebody",
       "bit by human",
       "bit by person",
       "bit by man",
       "bit by woman",
       "bit by boy",
       "bit by girl",
       "bit by child",
       "bit by student",
       "bit by patient",
       "bit by husband",
       "bit by wife",
       "bit by partner",
       "bit by brother",
       "bit by sister",
       "bit by son",
       "bit by daughter",
       "bit by friend",
       "bit by drunk man",
       "bit by drunk person",
       "bit by someone",
       "bit by somebody",
       "bit by a human",
       "bit by a person",
       "bit by a man",
       "bit by a woman",
       "bit by a boy",
       "bit by a girl",
       "bit by a child",
       "bit by a student",
       "bit by a patient",
       "bit by a husband",
       "bit by a wife",
       "bit by a partner",
       "bit by a brother",
       "bit by a sister",
       "bit by a son",
       "bit by a daughter",
       "bit by a friend",
       "bit by a drunk man",
       "bit by a drunk person",
       "bit by a someone",
       "bit by a somebody",
       "bit by another human",
       "bit by another person",
       "bit by another man",
       "bit by another woman",
       "bit by another boy",
       "bit by another girl",
       "bit by another child",
       "bit by another student",
       "bit by another patient",
       "bit by another husband",
       "bit by another wife",
       "bit by another partner",
       "bit by another brother",
       "bit by another sister",
       "bit by another son",
       "bit by another daughter",
       "bit by another friend",
       "bit by another drunk man",
       "bit by another drunk person",
       "bit by another someone",
       "bit by another somebody",
       "bit by his human",
       "bit by his person",
       "bit by his man",
       "bit by his woman",
       "bit by his boy",
       "bit by his girl",
       "bit by his child",
       "bit by his student",
       "bit by his patient",
       "bit by his husband",
       "bit by his wife",
       "bit by his partner",
       "bit by his brother",
       "bit by his sister",
       "bit by his son",
       "bit by his daughter",
       "bit by his friend",
       "bit by his drunk man",
       "bit by his drunk person",
       "bit by his someone",
       "bit by his somebody",
       "bit by her human",
       "bit by her person",
       "bit by her man",
       "bit by her woman",
       "bit by her boy",
       "bit by her girl",
       "bit by her child",
       "bit by her student",
       "bit by her patient",
       "bit by her husband",
       "bit by her wife",
       "bit by her partner",
       "bit by her brother",
       "bit by her sister",
       "bit by her son",
       "bit by her daughter",
       "bit by her friend",
       "bit by her drunk man",
       "bit by her drunk person",
       "bit by her someone",
       "bit by her somebody",
       "bite by human",
       "bite by person",
       "bite by man",
       "bite by woman",
       "bite by boy",
       "bite by girl",
       "bite by child",
       "bite by student",
       "bite by patient",
       "bite by husband",
       "bite by wife",
       "bite by partner",
       "bite by brother",
       "bite by sister",
       "bite by son",
       "bite by daughter",
       "bite by friend",
       "bite by drunk man",
       "bite by drunk person",
       "bite by someone",
       "bite by somebody",
       "bite by a human",
       "bite by a person",
       "bite by a man",
       "bite by a woman",
       "bite by a boy",
       "bite by a girl",
       "bite by a child",
       "bite by a student",
       "bite by a patient",
       "bite by a husband",
       "bite by a wife",
       "bite by a partner",
       "bite by a brother",
       "bite by a sister",
       "bite by a son",
       "bite by a daughter",
       "bite by a friend",
       "bite by a drunk man",
       "bite by a drunk person",
       "bite by a someone",
       "bite by a somebody",
       "bite by another human",
       "bite by another person",
       "bite by another man",
       "bite by another woman",
       "bite by another boy",
       "bite by another girl",
       "bite by another child",
       "bite by another student",
       "bite by another patient",
       "bite by another husband",
       "bite by another wife",
       "bite by another partner",
       "bite by another brother",
       "bite by another sister",
       "bite by another son",
       "bite by another daughter",
       "bite by another friend",
       "bite by another drunk man",
       "bite by another drunk person",
       "bite by another someone",
       "bite by another somebody",
       "bite by his human",
       "bite by his person",
       "bite by his man",
       "bite by his woman",
       "bite by his boy",
       "bite by his girl",
       "bite by his child",
       "bite by his student",
       "bite by his patient",
       "bite by his husband",
       "bite by his wife",
       "bite by his partner",
       "bite by his brother",
       "bite by his sister",
       "bite by his son",
       "bite by his daughter",
       "bite by his friend",
       "bite by his drunk man",
       "bite by his drunk person",
       "bite by his someone",
       "bite by his somebody",
       "bite by her human",
       "bite by her person",
       "bite by her man",
       "bite by her woman",
       "bite by her boy",
       "bite by her girl",
       "bite by her child",
       "bite by her student",
       "bite by her patient",
       "bite by her husband",
       "bite by her wife",
       "bite by her partner",
       "bite by her brother",
       "bite by her sister",
       "bite by her son",
       "bite by her daughter",
       "bite by her friend",
       "bite by her drunk man",
       "bite by her drunk person",
       "bite by her someone",
       "bite by her somebody",
       "bite of human",
       "bite of person",
       "bite of man",
       "bite of woman",
       "bite of child",
       "bite of a human",
       "bite of a person",
       "bite of a man",
       "bite of a woman",
       "bite of a child",
       "bite of another human",
       "bite of another person",
       "bite of another man",
       "bite of another woman",
       "bite of another child",
       "bite from human",
       "bite from person",
       "bite from man",
       "bite from woman",
       "bite from child",
       "bite from a human",
       "bite from a person",
       "bite from a man",
       "bite from a woman",
       "bite from a child",
       "bite from another human",
       "bite from another person",
       "bite from another man",
       "bite from another woman",
       "bite from another child",
       "hand by a man",
       "hand by a woman",
       "hand by a person",
       "hand by a child",
       "hand by a husband",
       "hand by a wife",
       "hand by another man",
       "hand by another woman",
       "hand by another person",
       "hand by another child",
       "hand by another husband",
       "hand by another wife",
       "hand by his man",
       "hand by his woman",
       "hand by his person",
       "hand by his child",
       "hand by his husband",
       "hand by his wife",
       "hand by her man",
       "hand by her woman",
       "hand by her person",
       "hand by her child",
       "hand by her husband",
       "hand by her wife",
       "finger by a man",
       "finger by a woman",
       "finger by a person",
       "finger by a child",
       "finger by a husband",
       "finger by a wife",
       "finger by another man",
       "finger by another woman",
       "finger by another person",
       "finger by another child",
       "finger by another husband",
       "finger by another wife",
       "finger by his man",
       "finger by his woman",
       "finger by his person",
       "finger by his child",
       "finger by his husband",
       "finger by his wife",
       "finger by her man",
       "finger by her woman",
       "finger by her person",
       "finger by her child",
       "finger by her husband",
       "finger by her wife",
       "arm by a man",
       "arm by a woman",
       "arm by a person",
       "arm by a child",
       "arm by a husband",
       "arm by a wife",
       "arm by another man",
       "arm by another woman",
       "arm by another person",
       "arm by another child",
       "arm by another husband",
       "arm by another wife",
       "arm by his man",
       "arm by his woman",
       "arm by his person",
       "arm by his child",
       "arm by his husband",
       "arm by his wife",
       "arm by her man",
       "arm by her woman",
       "arm by her person",
       "arm by her child",
       "arm by her husband",
       "arm by her wife",
       "ear by a man",
       "ear by a woman",
       "ear by a person",
       "ear by a child",
       "ear by a husband",
       "ear by a wife",
       "ear by another man",
       "ear by another woman",
       "ear by another person",
       "ear by another child",
       "ear by another husband",
       "ear by another wife",
       "ear by his man",
       "ear by his woman",
       "ear by his person",
       "ear by his child",
       "ear by his husband",
       "ear by his wife",
       "ear by her man",
       "ear by her woman",
       "ear by her person",
       "ear by her child",
       "ear by her husband",
       "ear by her wife",
       "breast by a man",
       "breast by a woman",
       "breast by a person",
       "breast by a child",
       "breast by a husband",
       "breast by a wife",
       "breast by another man",
       "breast by another woman",
       "breast by another person",
       "breast by another child",
       "breast by another husband",
       "breast by another wife",
       "breast by his man",
       "breast by his woman",
       "breast by his person",
       "breast by his child",
       "breast by his husband",
       "breast by his wife",
       "breast by her man",
       "breast by her woman",
       "breast by her person",
       "breast by her child",
       "breast by her husband",
       "breast by her wife",
       "cheek by a man",
       "cheek by a woman",
       "cheek by a person",
       "cheek by a child",
       "cheek by a husband",
       "cheek by a wife",
       "cheek by another man",
       "cheek by another woman",
       "cheek by another person",
       "cheek by another child",
       "cheek by another husband",
       "cheek by another wife",
       "cheek by his man",
       "cheek by his woman",
       "cheek by his person",
       "cheek by his child",
       "cheek by his husband",
       "cheek by his wife",
       "cheek by her man",
       "cheek by her woman",
       "cheek by her person",
       "cheek by her child",
       "cheek by her husband",
       "cheek by her wife",
       "fight bite",
       "clenched fist injury",
       "closed fist injury",
       "punched in the teeth",
       "punched someone in the mouth",
       "punched him in the mouth",
       "punched on the teeth",
       "tooth cut on knuckle",
       "cut on knuckle by tooth",
       "knuckle cut by tooth",
       "rat bite",
       "rat bites",
       "rat bit",
       "rat bitten",
       "rat scratch",
       "rat nibble",
       "rat attack",
       "mouse bite",
       "mouse bites",
       "mouse bit",
       "mouse bitten",
       "mouse scratch",
       "mouse nibble",
       "mouse attack",
       "squirrel bite",
       "squirrel bites",
       "squirrel bit",
       "squirrel bitten",
       "squirrel scratch",
       "squirrel nibble",
       "squirrel attack",
       "rodent bite",
       "rodent bites",
       "rodent bit",
       "rodent bitten",
       "rodent scratch",
       "rodent nibble",
       "rodent attack",
       "rabbit bite",
       "rabbit bites",
       "rabbit bit",
       "rabbit bitten",
       "rabbit scratch",
       "rabbit nibble",
       "rabbit attack",
       "bandicoot bite",
       "bandicoot bites",
       "bandicoot bit",
       "bandicoot bitten",
       "bandicoot scratch",
       "bandicoot nibble",
       "bandicoot attack",
       "bitten by rat",
       "bitten by mouse",
       "bitten by squirrel",
       "bitten by rodent",
       "bitten by rabbit",
       "bitten by bandicoot",
       "bitten by a rat",
       "bitten by a mouse",
       "bitten by a squirrel",
       "bitten by a rodent",
       "bitten by a rabbit",
       "bitten by a bandicoot",
       "bitten by the rat",
       "bitten by the mouse",
       "bitten by the squirrel",
       "bitten by the rodent",
       "bitten by the rabbit",
       "bitten by the bandicoot",
       "biten by rat",
       "biten by mouse",
       "biten by squirrel",
       "biten by rodent",
       "biten by rabbit",
       "biten by bandicoot",
       "biten by a rat",
       "biten by a mouse",
       "biten by a squirrel",
       "biten by a rodent",
       "biten by a rabbit",
       "biten by a bandicoot",
       "biten by the rat",
       "biten by the mouse",
       "biten by the squirrel",
       "biten by the rodent",
       "biten by the rabbit",
       "biten by the bandicoot",
       "bit by rat",
       "bit by mouse",
       "bit by squirrel",
       "bit by rodent",
       "bit by rabbit",
       "bit by bandicoot",
       "bit by a rat",
       "bit by a mouse",
       "bit by a squirrel",
       "bit by a rodent",
       "bit by a rabbit",
       "bit by a bandicoot",
       "bit by the rat",
       "bit by the mouse",
       "bit by the squirrel",
       "bit by the rodent",
       "bit by the rabbit",
       "bit by the bandicoot",
       "bite by rat",
       "bite by mouse",
       "bite by squirrel",
       "bite by rodent",
       "bite by rabbit",
       "bite by bandicoot",
       "bite by a rat",
       "bite by a mouse",
       "bite by a squirrel",
       "bite by a rodent",
       "bite by a rabbit",
       "bite by a bandicoot",
       "bite by the rat",
       "bite by the mouse",
       "bite by the squirrel",
       "bite by the rodent",
       "bite by the rabbit",
       "bite by the bandicoot",
       "bite of rat",
       "bite of mouse",
       "bite of squirrel",
       "bite of rodent",
       "bite of rabbit",
       "bite of bandicoot",
       "bite of a rat",
       "bite of a mouse",
       "bite of a squirrel",
       "bite of a rodent",
       "bite of a rabbit",
       "bite of a bandicoot",
       "bite of the rat",
       "bite of the mouse",
       "bite of the squirrel",
       "bite of the rodent",
       "bite of the rabbit",
       "bite of the bandicoot",
       "bite from rat",
       "bite from mouse",
       "bite from squirrel",
       "bite from rodent",
       "bite from rabbit",
       "bite from bandicoot",
       "bite from a rat",
       "bite from a mouse",
       "bite from a squirrel",
       "bite from a rodent",
       "bite from a rabbit",
       "bite from a bandicoot",
       "bite from the rat",
       "bite from the mouse",
       "bite from the squirrel",
       "bite from the rodent",
       "bite from the rabbit",
       "bite from the bandicoot",
       "scratched by rat",
       "scratched by mouse",
       "scratched by squirrel",
       "scratched by rodent",
       "scratched by rabbit",
       "scratched by bandicoot",
       "scratched by a rat",
       "scratched by a mouse",
       "scratched by a squirrel",
       "scratched by a rodent",
       "scratched by a rabbit",
       "scratched by a bandicoot",
       "scratched by the rat",
       "scratched by the mouse",
       "scratched by the squirrel",
       "scratched by the rodent",
       "scratched by the rabbit",
       "scratched by the bandicoot",
       "nibbled by rat",
       "nibbled by mouse",
       "nibbled by squirrel",
       "nibbled by rodent",
       "nibbled by rabbit",
       "nibbled by bandicoot",
       "nibbled by a rat",
       "nibbled by a mouse",
       "nibbled by a squirrel",
       "nibbled by a rodent",
       "nibbled by a rabbit",
       "nibbled by a bandicoot",
       "nibbled by the rat",
       "nibbled by the mouse",
       "nibbled by the squirrel",
       "nibbled by the rodent",
       "nibbled by the rabbit",
       "nibbled by the bandicoot",
       "attacked by rat",
       "attacked by mouse",
       "attacked by squirrel",
       "attacked by rodent",
       "attacked by rabbit",
       "attacked by bandicoot",
       "attacked by a rat",
       "attacked by a mouse",
       "attacked by a squirrel",
       "attacked by a rodent",
       "attacked by a rabbit",
       "attacked by a bandicoot",
       "attacked by the rat",
       "attacked by the mouse",
       "attacked by the squirrel",
       "attacked by the rodent",
       "attacked by the rabbit",
       "attacked by the bandicoot"
      ],
      "unless": [
       "dog",
       "puppy",
       "pup",
       "dogs",
       "cat",
       "kitten",
       "cats",
       "monkey",
       "monkeys",
       "macaque",
       "macaques",
       "langur",
       "bat",
       "bats",
       "fox",
       "foxes",
       "jackal",
       "jackals",
       "wolf",
       "wolves",
       "mongoose",
       "wild dog",
       "wild dogs",
       "dhole",
       "wild cat",
       "wild animal",
       "wild animals",
       "leopard cat",
       "civet",
       "otter",
       "bear",
       "black bear",
       "himalayan bear",
       "leopard",
       "snow leopard",
       "tiger",
       "boar",
       "wild boar",
       "wild pig",
       "elephant",
       "bull",
       "yak",
       "buffalo",
       "gaur",
       "rhino",
       "bears",
       "elephants",
       "boars",
       "cow",
       "horse"
      ],
      "add": -7
     }
    ],
    "clues": [
     {
      "text": "Only fed, touched or drank the milk",
      "keywords": ["fed", "touched", "petted", "milk", "curd", "butter"]
     }
    ]
   },
   {
    "id": "rabies-before",
    "tag": "Common",
    "onlyHere": true,
    "said": [
     {
      "words": [
       "human",
       "human bite",
       "human bites",
       "person bite",
       "bitten by human",
       "bitten by person",
       "bitten by man",
       "bitten by woman",
       "bitten by boy",
       "bitten by girl",
       "bitten by child",
       "bitten by student",
       "bitten by patient",
       "bitten by husband",
       "bitten by wife",
       "bitten by partner",
       "bitten by brother",
       "bitten by sister",
       "bitten by son",
       "bitten by daughter",
       "bitten by friend",
       "bitten by drunk man",
       "bitten by drunk person",
       "bitten by someone",
       "bitten by somebody",
       "bitten by a human",
       "bitten by a person",
       "bitten by a man",
       "bitten by a woman",
       "bitten by a boy",
       "bitten by a girl",
       "bitten by a child",
       "bitten by a student",
       "bitten by a patient",
       "bitten by a husband",
       "bitten by a wife",
       "bitten by a partner",
       "bitten by a brother",
       "bitten by a sister",
       "bitten by a son",
       "bitten by a daughter",
       "bitten by a friend",
       "bitten by a drunk man",
       "bitten by a drunk person",
       "bitten by a someone",
       "bitten by a somebody",
       "bitten by another human",
       "bitten by another person",
       "bitten by another man",
       "bitten by another woman",
       "bitten by another boy",
       "bitten by another girl",
       "bitten by another child",
       "bitten by another student",
       "bitten by another patient",
       "bitten by another husband",
       "bitten by another wife",
       "bitten by another partner",
       "bitten by another brother",
       "bitten by another sister",
       "bitten by another son",
       "bitten by another daughter",
       "bitten by another friend",
       "bitten by another drunk man",
       "bitten by another drunk person",
       "bitten by another someone",
       "bitten by another somebody",
       "bitten by his human",
       "bitten by his person",
       "bitten by his man",
       "bitten by his woman",
       "bitten by his boy",
       "bitten by his girl",
       "bitten by his child",
       "bitten by his student",
       "bitten by his patient",
       "bitten by his husband",
       "bitten by his wife",
       "bitten by his partner",
       "bitten by his brother",
       "bitten by his sister",
       "bitten by his son",
       "bitten by his daughter",
       "bitten by his friend",
       "bitten by his drunk man",
       "bitten by his drunk person",
       "bitten by his someone",
       "bitten by his somebody",
       "bitten by her human",
       "bitten by her person",
       "bitten by her man",
       "bitten by her woman",
       "bitten by her boy",
       "bitten by her girl",
       "bitten by her child",
       "bitten by her student",
       "bitten by her patient",
       "bitten by her husband",
       "bitten by her wife",
       "bitten by her partner",
       "bitten by her brother",
       "bitten by her sister",
       "bitten by her son",
       "bitten by her daughter",
       "bitten by her friend",
       "bitten by her drunk man",
       "bitten by her drunk person",
       "bitten by her someone",
       "bitten by her somebody",
       "bit by human",
       "bit by person",
       "bit by man",
       "bit by woman",
       "bit by boy",
       "bit by girl",
       "bit by child",
       "bit by student",
       "bit by patient",
       "bit by husband",
       "bit by wife",
       "bit by partner",
       "bit by brother",
       "bit by sister",
       "bit by son",
       "bit by daughter",
       "bit by friend",
       "bit by drunk man",
       "bit by drunk person",
       "bit by someone",
       "bit by somebody",
       "bit by a human",
       "bit by a person",
       "bit by a man",
       "bit by a woman",
       "bit by a boy",
       "bit by a girl",
       "bit by a child",
       "bit by a student",
       "bit by a patient",
       "bit by a husband",
       "bit by a wife",
       "bit by a partner",
       "bit by a brother",
       "bit by a sister",
       "bit by a son",
       "bit by a daughter",
       "bit by a friend",
       "bit by a drunk man",
       "bit by a drunk person",
       "bit by a someone",
       "bit by a somebody",
       "bit by another human",
       "bit by another person",
       "bit by another man",
       "bit by another woman",
       "bit by another boy",
       "bit by another girl",
       "bit by another child",
       "bit by another student",
       "bit by another patient",
       "bit by another husband",
       "bit by another wife",
       "bit by another partner",
       "bit by another brother",
       "bit by another sister",
       "bit by another son",
       "bit by another daughter",
       "bit by another friend",
       "bit by another drunk man",
       "bit by another drunk person",
       "bit by another someone",
       "bit by another somebody",
       "bit by his human",
       "bit by his person",
       "bit by his man",
       "bit by his woman",
       "bit by his boy",
       "bit by his girl",
       "bit by his child",
       "bit by his student",
       "bit by his patient",
       "bit by his husband",
       "bit by his wife",
       "bit by his partner",
       "bit by his brother",
       "bit by his sister",
       "bit by his son",
       "bit by his daughter",
       "bit by his friend",
       "bit by his drunk man",
       "bit by his drunk person",
       "bit by his someone",
       "bit by his somebody",
       "bit by her human",
       "bit by her person",
       "bit by her man",
       "bit by her woman",
       "bit by her boy",
       "bit by her girl",
       "bit by her child",
       "bit by her student",
       "bit by her patient",
       "bit by her husband",
       "bit by her wife",
       "bit by her partner",
       "bit by her brother",
       "bit by her sister",
       "bit by her son",
       "bit by her daughter",
       "bit by her friend",
       "bit by her drunk man",
       "bit by her drunk person",
       "bit by her someone",
       "bit by her somebody",
       "bite by human",
       "bite by person",
       "bite by man",
       "bite by woman",
       "bite by boy",
       "bite by girl",
       "bite by child",
       "bite by student",
       "bite by patient",
       "bite by husband",
       "bite by wife",
       "bite by partner",
       "bite by brother",
       "bite by sister",
       "bite by son",
       "bite by daughter",
       "bite by friend",
       "bite by drunk man",
       "bite by drunk person",
       "bite by someone",
       "bite by somebody",
       "bite by a human",
       "bite by a person",
       "bite by a man",
       "bite by a woman",
       "bite by a boy",
       "bite by a girl",
       "bite by a child",
       "bite by a student",
       "bite by a patient",
       "bite by a husband",
       "bite by a wife",
       "bite by a partner",
       "bite by a brother",
       "bite by a sister",
       "bite by a son",
       "bite by a daughter",
       "bite by a friend",
       "bite by a drunk man",
       "bite by a drunk person",
       "bite by a someone",
       "bite by a somebody",
       "bite by another human",
       "bite by another person",
       "bite by another man",
       "bite by another woman",
       "bite by another boy",
       "bite by another girl",
       "bite by another child",
       "bite by another student",
       "bite by another patient",
       "bite by another husband",
       "bite by another wife",
       "bite by another partner",
       "bite by another brother",
       "bite by another sister",
       "bite by another son",
       "bite by another daughter",
       "bite by another friend",
       "bite by another drunk man",
       "bite by another drunk person",
       "bite by another someone",
       "bite by another somebody",
       "bite by his human",
       "bite by his person",
       "bite by his man",
       "bite by his woman",
       "bite by his boy",
       "bite by his girl",
       "bite by his child",
       "bite by his student",
       "bite by his patient",
       "bite by his husband",
       "bite by his wife",
       "bite by his partner",
       "bite by his brother",
       "bite by his sister",
       "bite by his son",
       "bite by his daughter",
       "bite by his friend",
       "bite by his drunk man",
       "bite by his drunk person",
       "bite by his someone",
       "bite by his somebody",
       "bite by her human",
       "bite by her person",
       "bite by her man",
       "bite by her woman",
       "bite by her boy",
       "bite by her girl",
       "bite by her child",
       "bite by her student",
       "bite by her patient",
       "bite by her husband",
       "bite by her wife",
       "bite by her partner",
       "bite by her brother",
       "bite by her sister",
       "bite by her son",
       "bite by her daughter",
       "bite by her friend",
       "bite by her drunk man",
       "bite by her drunk person",
       "bite by her someone",
       "bite by her somebody",
       "bite of human",
       "bite of person",
       "bite of man",
       "bite of woman",
       "bite of child",
       "bite of a human",
       "bite of a person",
       "bite of a man",
       "bite of a woman",
       "bite of a child",
       "bite of another human",
       "bite of another person",
       "bite of another man",
       "bite of another woman",
       "bite of another child",
       "bite from human",
       "bite from person",
       "bite from man",
       "bite from woman",
       "bite from child",
       "bite from a human",
       "bite from a person",
       "bite from a man",
       "bite from a woman",
       "bite from a child",
       "bite from another human",
       "bite from another person",
       "bite from another man",
       "bite from another woman",
       "bite from another child",
       "hand by a man",
       "hand by a woman",
       "hand by a person",
       "hand by a child",
       "hand by a husband",
       "hand by a wife",
       "hand by another man",
       "hand by another woman",
       "hand by another person",
       "hand by another child",
       "hand by another husband",
       "hand by another wife",
       "hand by his man",
       "hand by his woman",
       "hand by his person",
       "hand by his child",
       "hand by his husband",
       "hand by his wife",
       "hand by her man",
       "hand by her woman",
       "hand by her person",
       "hand by her child",
       "hand by her husband",
       "hand by her wife",
       "finger by a man",
       "finger by a woman",
       "finger by a person",
       "finger by a child",
       "finger by a husband",
       "finger by a wife",
       "finger by another man",
       "finger by another woman",
       "finger by another person",
       "finger by another child",
       "finger by another husband",
       "finger by another wife",
       "finger by his man",
       "finger by his woman",
       "finger by his person",
       "finger by his child",
       "finger by his husband",
       "finger by his wife",
       "finger by her man",
       "finger by her woman",
       "finger by her person",
       "finger by her child",
       "finger by her husband",
       "finger by her wife",
       "arm by a man",
       "arm by a woman",
       "arm by a person",
       "arm by a child",
       "arm by a husband",
       "arm by a wife",
       "arm by another man",
       "arm by another woman",
       "arm by another person",
       "arm by another child",
       "arm by another husband",
       "arm by another wife",
       "arm by his man",
       "arm by his woman",
       "arm by his person",
       "arm by his child",
       "arm by his husband",
       "arm by his wife",
       "arm by her man",
       "arm by her woman",
       "arm by her person",
       "arm by her child",
       "arm by her husband",
       "arm by her wife",
       "ear by a man",
       "ear by a woman",
       "ear by a person",
       "ear by a child",
       "ear by a husband",
       "ear by a wife",
       "ear by another man",
       "ear by another woman",
       "ear by another person",
       "ear by another child",
       "ear by another husband",
       "ear by another wife",
       "ear by his man",
       "ear by his woman",
       "ear by his person",
       "ear by his child",
       "ear by his husband",
       "ear by his wife",
       "ear by her man",
       "ear by her woman",
       "ear by her person",
       "ear by her child",
       "ear by her husband",
       "ear by her wife",
       "breast by a man",
       "breast by a woman",
       "breast by a person",
       "breast by a child",
       "breast by a husband",
       "breast by a wife",
       "breast by another man",
       "breast by another woman",
       "breast by another person",
       "breast by another child",
       "breast by another husband",
       "breast by another wife",
       "breast by his man",
       "breast by his woman",
       "breast by his person",
       "breast by his child",
       "breast by his husband",
       "breast by his wife",
       "breast by her man",
       "breast by her woman",
       "breast by her person",
       "breast by her child",
       "breast by her husband",
       "breast by her wife",
       "cheek by a man",
       "cheek by a woman",
       "cheek by a person",
       "cheek by a child",
       "cheek by a husband",
       "cheek by a wife",
       "cheek by another man",
       "cheek by another woman",
       "cheek by another person",
       "cheek by another child",
       "cheek by another husband",
       "cheek by another wife",
       "cheek by his man",
       "cheek by his woman",
       "cheek by his person",
       "cheek by his child",
       "cheek by his husband",
       "cheek by his wife",
       "cheek by her man",
       "cheek by her woman",
       "cheek by her person",
       "cheek by her child",
       "cheek by her husband",
       "cheek by her wife",
       "fight bite",
       "clenched fist injury",
       "closed fist injury",
       "punched in the teeth",
       "punched someone in the mouth",
       "punched him in the mouth",
       "punched on the teeth",
       "tooth cut on knuckle",
       "cut on knuckle by tooth",
       "knuckle cut by tooth",
       "rat bite",
       "rat bites",
       "rat bit",
       "rat bitten",
       "rat scratch",
       "rat nibble",
       "rat attack",
       "mouse bite",
       "mouse bites",
       "mouse bit",
       "mouse bitten",
       "mouse scratch",
       "mouse nibble",
       "mouse attack",
       "squirrel bite",
       "squirrel bites",
       "squirrel bit",
       "squirrel bitten",
       "squirrel scratch",
       "squirrel nibble",
       "squirrel attack",
       "rodent bite",
       "rodent bites",
       "rodent bit",
       "rodent bitten",
       "rodent scratch",
       "rodent nibble",
       "rodent attack",
       "rabbit bite",
       "rabbit bites",
       "rabbit bit",
       "rabbit bitten",
       "rabbit scratch",
       "rabbit nibble",
       "rabbit attack",
       "bandicoot bite",
       "bandicoot bites",
       "bandicoot bit",
       "bandicoot bitten",
       "bandicoot scratch",
       "bandicoot nibble",
       "bandicoot attack",
       "bitten by rat",
       "bitten by mouse",
       "bitten by squirrel",
       "bitten by rodent",
       "bitten by rabbit",
       "bitten by bandicoot",
       "bitten by a rat",
       "bitten by a mouse",
       "bitten by a squirrel",
       "bitten by a rodent",
       "bitten by a rabbit",
       "bitten by a bandicoot",
       "bitten by the rat",
       "bitten by the mouse",
       "bitten by the squirrel",
       "bitten by the rodent",
       "bitten by the rabbit",
       "bitten by the bandicoot",
       "biten by rat",
       "biten by mouse",
       "biten by squirrel",
       "biten by rodent",
       "biten by rabbit",
       "biten by bandicoot",
       "biten by a rat",
       "biten by a mouse",
       "biten by a squirrel",
       "biten by a rodent",
       "biten by a rabbit",
       "biten by a bandicoot",
       "biten by the rat",
       "biten by the mouse",
       "biten by the squirrel",
       "biten by the rodent",
       "biten by the rabbit",
       "biten by the bandicoot",
       "bit by rat",
       "bit by mouse",
       "bit by squirrel",
       "bit by rodent",
       "bit by rabbit",
       "bit by bandicoot",
       "bit by a rat",
       "bit by a mouse",
       "bit by a squirrel",
       "bit by a rodent",
       "bit by a rabbit",
       "bit by a bandicoot",
       "bit by the rat",
       "bit by the mouse",
       "bit by the squirrel",
       "bit by the rodent",
       "bit by the rabbit",
       "bit by the bandicoot",
       "bite by rat",
       "bite by mouse",
       "bite by squirrel",
       "bite by rodent",
       "bite by rabbit",
       "bite by bandicoot",
       "bite by a rat",
       "bite by a mouse",
       "bite by a squirrel",
       "bite by a rodent",
       "bite by a rabbit",
       "bite by a bandicoot",
       "bite by the rat",
       "bite by the mouse",
       "bite by the squirrel",
       "bite by the rodent",
       "bite by the rabbit",
       "bite by the bandicoot",
       "bite of rat",
       "bite of mouse",
       "bite of squirrel",
       "bite of rodent",
       "bite of rabbit",
       "bite of bandicoot",
       "bite of a rat",
       "bite of a mouse",
       "bite of a squirrel",
       "bite of a rodent",
       "bite of a rabbit",
       "bite of a bandicoot",
       "bite of the rat",
       "bite of the mouse",
       "bite of the squirrel",
       "bite of the rodent",
       "bite of the rabbit",
       "bite of the bandicoot",
       "bite from rat",
       "bite from mouse",
       "bite from squirrel",
       "bite from rodent",
       "bite from rabbit",
       "bite from bandicoot",
       "bite from a rat",
       "bite from a mouse",
       "bite from a squirrel",
       "bite from a rodent",
       "bite from a rabbit",
       "bite from a bandicoot",
       "bite from the rat",
       "bite from the mouse",
       "bite from the squirrel",
       "bite from the rodent",
       "bite from the rabbit",
       "bite from the bandicoot",
       "scratched by rat",
       "scratched by mouse",
       "scratched by squirrel",
       "scratched by rodent",
       "scratched by rabbit",
       "scratched by bandicoot",
       "scratched by a rat",
       "scratched by a mouse",
       "scratched by a squirrel",
       "scratched by a rodent",
       "scratched by a rabbit",
       "scratched by a bandicoot",
       "scratched by the rat",
       "scratched by the mouse",
       "scratched by the squirrel",
       "scratched by the rodent",
       "scratched by the rabbit",
       "scratched by the bandicoot",
       "nibbled by rat",
       "nibbled by mouse",
       "nibbled by squirrel",
       "nibbled by rodent",
       "nibbled by rabbit",
       "nibbled by bandicoot",
       "nibbled by a rat",
       "nibbled by a mouse",
       "nibbled by a squirrel",
       "nibbled by a rodent",
       "nibbled by a rabbit",
       "nibbled by a bandicoot",
       "nibbled by the rat",
       "nibbled by the mouse",
       "nibbled by the squirrel",
       "nibbled by the rodent",
       "nibbled by the rabbit",
       "nibbled by the bandicoot",
       "attacked by rat",
       "attacked by mouse",
       "attacked by squirrel",
       "attacked by rodent",
       "attacked by rabbit",
       "attacked by bandicoot",
       "attacked by a rat",
       "attacked by a mouse",
       "attacked by a squirrel",
       "attacked by a rodent",
       "attacked by a rabbit",
       "attacked by a bandicoot",
       "attacked by the rat",
       "attacked by the mouse",
       "attacked by the squirrel",
       "attacked by the rodent",
       "attacked by the rabbit",
       "attacked by the bandicoot"
      ],
      "unless": [
       "dog",
       "puppy",
       "pup",
       "dogs",
       "cat",
       "kitten",
       "cats",
       "monkey",
       "monkeys",
       "macaque",
       "macaques",
       "langur",
       "bat",
       "bats",
       "fox",
       "foxes",
       "jackal",
       "jackals",
       "wolf",
       "wolves",
       "mongoose",
       "wild dog",
       "wild dogs",
       "dhole",
       "wild cat",
       "wild animal",
       "wild animals",
       "leopard cat",
       "civet",
       "otter",
       "bear",
       "black bear",
       "himalayan bear",
       "leopard",
       "snow leopard",
       "tiger",
       "boar",
       "wild boar",
       "wild pig",
       "elephant",
       "bull",
       "yak",
       "buffalo",
       "gaur",
       "rhino",
       "bears",
       "elephants",
       "boars",
       "cow",
       "horse"
      ],
      "add": -7
     }
    ],
    "clues": [
     {
      "text": "A card or a record",
      "keywords": ["card", "record", "documented", "vaccination card"]
     }
    ]
   },
   {
    "id": "bite-infected",
    "tag": "Common",
    "clues": [
     {
      "text": "Pus, or redness that spreads",
      "keywords": ["pus", "spreading", "red streak", "red streaks", "foul smell"]
     },
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "chills", "rigors", "shivering", "high temperature"]
     },
     {
      "text": "Cat, or on the hand",
      "keywords": ["cat", "kitten", "hand", "finger", "fingers", "thumb", "knuckle", "knuckles", "wrist", "palm"]
     },
     {
      "text": "Diabetes, immunosuppression, liver disease, no spleen",
      "keywords": [
       "diabetes",
       "diabetic",
       "dm",
       "t2dm",
       "hiv",
       "plhiv",
       "on steroids",
       "on prednisolone",
       "steroids",
       "chemotherapy",
       "cancer",
       "transplant",
       "no spleen",
       "splenectomy",
       "spleen removed",
       "cirrhosis",
       "liver disease",
       "alcoholic",
       "heavy alcohol",
       "immunocompromised",
       "immunosuppressed"
      ]
     }
    ],
    "days": [
     {"to": 0.4, "add": -0.3},
     {"from": 1, "to": 14, "add": 0.6}
    ]
   },
   {
    "id": "bite-deep",
    "tag": "Don't miss",
    "said": [
     {
      "words": [
       "cannot bend finger",
       "cannot bend fingers",
       "cannot bend thumb",
       "cannot bend toe",
       "cannot bend index finger",
       "cannot bend middle finger",
       "cannot bend ring finger",
       "cannot bend little finger",
       "cannot bend the finger",
       "cannot bend the fingers",
       "cannot bend the thumb",
       "cannot bend the toe",
       "cannot bend the index finger",
       "cannot bend the middle finger",
       "cannot bend the ring finger",
       "cannot bend the little finger",
       "cannot bend his finger",
       "cannot bend his fingers",
       "cannot bend his thumb",
       "cannot bend his toe",
       "cannot bend his index finger",
       "cannot bend his middle finger",
       "cannot bend his ring finger",
       "cannot bend his little finger",
       "cannot bend her finger",
       "cannot bend her fingers",
       "cannot bend her thumb",
       "cannot bend her toe",
       "cannot bend her index finger",
       "cannot bend her middle finger",
       "cannot bend her ring finger",
       "cannot bend her little finger",
       "cannot straighten finger",
       "cannot straighten fingers",
       "cannot straighten thumb",
       "cannot straighten toe",
       "cannot straighten index finger",
       "cannot straighten middle finger",
       "cannot straighten ring finger",
       "cannot straighten little finger",
       "cannot straighten the finger",
       "cannot straighten the fingers",
       "cannot straighten the thumb",
       "cannot straighten the toe",
       "cannot straighten the index finger",
       "cannot straighten the middle finger",
       "cannot straighten the ring finger",
       "cannot straighten the little finger",
       "cannot straighten his finger",
       "cannot straighten his fingers",
       "cannot straighten his thumb",
       "cannot straighten his toe",
       "cannot straighten his index finger",
       "cannot straighten his middle finger",
       "cannot straighten his ring finger",
       "cannot straighten his little finger",
       "cannot straighten her finger",
       "cannot straighten her fingers",
       "cannot straighten her thumb",
       "cannot straighten her toe",
       "cannot straighten her index finger",
       "cannot straighten her middle finger",
       "cannot straighten her ring finger",
       "cannot straighten her little finger",
       "cannot flex finger",
       "cannot flex fingers",
       "cannot flex thumb",
       "cannot flex toe",
       "cannot flex index finger",
       "cannot flex middle finger",
       "cannot flex ring finger",
       "cannot flex little finger",
       "cannot flex the finger",
       "cannot flex the fingers",
       "cannot flex the thumb",
       "cannot flex the toe",
       "cannot flex the index finger",
       "cannot flex the middle finger",
       "cannot flex the ring finger",
       "cannot flex the little finger",
       "cannot flex his finger",
       "cannot flex his fingers",
       "cannot flex his thumb",
       "cannot flex his toe",
       "cannot flex his index finger",
       "cannot flex his middle finger",
       "cannot flex his ring finger",
       "cannot flex his little finger",
       "cannot flex her finger",
       "cannot flex her fingers",
       "cannot flex her thumb",
       "cannot flex her toe",
       "cannot flex her index finger",
       "cannot flex her middle finger",
       "cannot flex her ring finger",
       "cannot flex her little finger",
       "cannot extend finger",
       "cannot extend fingers",
       "cannot extend thumb",
       "cannot extend toe",
       "cannot extend index finger",
       "cannot extend middle finger",
       "cannot extend ring finger",
       "cannot extend little finger",
       "cannot extend the finger",
       "cannot extend the fingers",
       "cannot extend the thumb",
       "cannot extend the toe",
       "cannot extend the index finger",
       "cannot extend the middle finger",
       "cannot extend the ring finger",
       "cannot extend the little finger",
       "cannot extend his finger",
       "cannot extend his fingers",
       "cannot extend his thumb",
       "cannot extend his toe",
       "cannot extend his index finger",
       "cannot extend his middle finger",
       "cannot extend his ring finger",
       "cannot extend his little finger",
       "cannot extend her finger",
       "cannot extend her fingers",
       "cannot extend her thumb",
       "cannot extend her toe",
       "cannot extend her index finger",
       "cannot extend her middle finger",
       "cannot extend her ring finger",
       "cannot extend her little finger",
       "cannot move finger",
       "cannot move fingers",
       "cannot move thumb",
       "cannot move toe",
       "cannot move index finger",
       "cannot move middle finger",
       "cannot move ring finger",
       "cannot move little finger",
       "cannot move the finger",
       "cannot move the fingers",
       "cannot move the thumb",
       "cannot move the toe",
       "cannot move the index finger",
       "cannot move the middle finger",
       "cannot move the ring finger",
       "cannot move the little finger",
       "cannot move his finger",
       "cannot move his fingers",
       "cannot move his thumb",
       "cannot move his toe",
       "cannot move his index finger",
       "cannot move his middle finger",
       "cannot move his ring finger",
       "cannot move his little finger",
       "cannot move her finger",
       "cannot move her fingers",
       "cannot move her thumb",
       "cannot move her toe",
       "cannot move her index finger",
       "cannot move her middle finger",
       "cannot move her ring finger",
       "cannot move her little finger",
       "can t bend finger",
       "can t bend fingers",
       "can t bend thumb",
       "can t bend toe",
       "can t bend index finger",
       "can t bend middle finger",
       "can t bend ring finger",
       "can t bend little finger",
       "can t bend the finger",
       "can t bend the fingers",
       "can t bend the thumb",
       "can t bend the toe",
       "can t bend the index finger",
       "can t bend the middle finger",
       "can t bend the ring finger",
       "can t bend the little finger",
       "can t bend his finger",
       "can t bend his fingers",
       "can t bend his thumb",
       "can t bend his toe",
       "can t bend his index finger",
       "can t bend his middle finger",
       "can t bend his ring finger",
       "can t bend his little finger",
       "can t bend her finger",
       "can t bend her fingers",
       "can t bend her thumb",
       "can t bend her toe",
       "can t bend her index finger",
       "can t bend her middle finger",
       "can t bend her ring finger",
       "can t bend her little finger",
       "can t straighten finger",
       "can t straighten fingers",
       "can t straighten thumb",
       "can t straighten toe",
       "can t straighten index finger",
       "can t straighten middle finger",
       "can t straighten ring finger",
       "can t straighten little finger",
       "can t straighten the finger",
       "can t straighten the fingers",
       "can t straighten the thumb",
       "can t straighten the toe",
       "can t straighten the index finger",
       "can t straighten the middle finger",
       "can t straighten the ring finger",
       "can t straighten the little finger",
       "can t straighten his finger",
       "can t straighten his fingers",
       "can t straighten his thumb",
       "can t straighten his toe",
       "can t straighten his index finger",
       "can t straighten his middle finger",
       "can t straighten his ring finger",
       "can t straighten his little finger",
       "can t straighten her finger",
       "can t straighten her fingers",
       "can t straighten her thumb",
       "can t straighten her toe",
       "can t straighten her index finger",
       "can t straighten her middle finger",
       "can t straighten her ring finger",
       "can t straighten her little finger",
       "can t flex finger",
       "can t flex fingers",
       "can t flex thumb",
       "can t flex toe",
       "can t flex index finger",
       "can t flex middle finger",
       "can t flex ring finger",
       "can t flex little finger",
       "can t flex the finger",
       "can t flex the fingers",
       "can t flex the thumb",
       "can t flex the toe",
       "can t flex the index finger",
       "can t flex the middle finger",
       "can t flex the ring finger",
       "can t flex the little finger",
       "can t flex his finger",
       "can t flex his fingers",
       "can t flex his thumb",
       "can t flex his toe",
       "can t flex his index finger",
       "can t flex his middle finger",
       "can t flex his ring finger",
       "can t flex his little finger",
       "can t flex her finger",
       "can t flex her fingers",
       "can t flex her thumb",
       "can t flex her toe",
       "can t flex her index finger",
       "can t flex her middle finger",
       "can t flex her ring finger",
       "can t flex her little finger",
       "can t extend finger",
       "can t extend fingers",
       "can t extend thumb",
       "can t extend toe",
       "can t extend index finger",
       "can t extend middle finger",
       "can t extend ring finger",
       "can t extend little finger",
       "can t extend the finger",
       "can t extend the fingers",
       "can t extend the thumb",
       "can t extend the toe",
       "can t extend the index finger",
       "can t extend the middle finger",
       "can t extend the ring finger",
       "can t extend the little finger",
       "can t extend his finger",
       "can t extend his fingers",
       "can t extend his thumb",
       "can t extend his toe",
       "can t extend his index finger",
       "can t extend his middle finger",
       "can t extend his ring finger",
       "can t extend his little finger",
       "can t extend her finger",
       "can t extend her fingers",
       "can t extend her thumb",
       "can t extend her toe",
       "can t extend her index finger",
       "can t extend her middle finger",
       "can t extend her ring finger",
       "can t extend her little finger",
       "can t move finger",
       "can t move fingers",
       "can t move thumb",
       "can t move toe",
       "can t move index finger",
       "can t move middle finger",
       "can t move ring finger",
       "can t move little finger",
       "can t move the finger",
       "can t move the fingers",
       "can t move the thumb",
       "can t move the toe",
       "can t move the index finger",
       "can t move the middle finger",
       "can t move the ring finger",
       "can t move the little finger",
       "can t move his finger",
       "can t move his fingers",
       "can t move his thumb",
       "can t move his toe",
       "can t move his index finger",
       "can t move his middle finger",
       "can t move his ring finger",
       "can t move his little finger",
       "can t move her finger",
       "can t move her fingers",
       "can t move her thumb",
       "can t move her toe",
       "can t move her index finger",
       "can t move her middle finger",
       "can t move her ring finger",
       "can t move her little finger",
       "unable to bend finger",
       "unable to bend fingers",
       "unable to bend thumb",
       "unable to bend toe",
       "unable to bend index finger",
       "unable to bend middle finger",
       "unable to bend ring finger",
       "unable to bend little finger",
       "unable to bend the finger",
       "unable to bend the fingers",
       "unable to bend the thumb",
       "unable to bend the toe",
       "unable to bend the index finger",
       "unable to bend the middle finger",
       "unable to bend the ring finger",
       "unable to bend the little finger",
       "unable to bend his finger",
       "unable to bend his fingers",
       "unable to bend his thumb",
       "unable to bend his toe",
       "unable to bend his index finger",
       "unable to bend his middle finger",
       "unable to bend his ring finger",
       "unable to bend his little finger",
       "unable to bend her finger",
       "unable to bend her fingers",
       "unable to bend her thumb",
       "unable to bend her toe",
       "unable to bend her index finger",
       "unable to bend her middle finger",
       "unable to bend her ring finger",
       "unable to bend her little finger",
       "unable to straighten finger",
       "unable to straighten fingers",
       "unable to straighten thumb",
       "unable to straighten toe",
       "unable to straighten index finger",
       "unable to straighten middle finger",
       "unable to straighten ring finger",
       "unable to straighten little finger",
       "unable to straighten the finger",
       "unable to straighten the fingers",
       "unable to straighten the thumb",
       "unable to straighten the toe",
       "unable to straighten the index finger",
       "unable to straighten the middle finger",
       "unable to straighten the ring finger",
       "unable to straighten the little finger",
       "unable to straighten his finger",
       "unable to straighten his fingers",
       "unable to straighten his thumb",
       "unable to straighten his toe",
       "unable to straighten his index finger",
       "unable to straighten his middle finger",
       "unable to straighten his ring finger",
       "unable to straighten his little finger",
       "unable to straighten her finger",
       "unable to straighten her fingers",
       "unable to straighten her thumb",
       "unable to straighten her toe",
       "unable to straighten her index finger",
       "unable to straighten her middle finger",
       "unable to straighten her ring finger",
       "unable to straighten her little finger",
       "unable to flex finger",
       "unable to flex fingers",
       "unable to flex thumb",
       "unable to flex toe",
       "unable to flex index finger",
       "unable to flex middle finger",
       "unable to flex ring finger",
       "unable to flex little finger",
       "unable to flex the finger",
       "unable to flex the fingers",
       "unable to flex the thumb",
       "unable to flex the toe",
       "unable to flex the index finger",
       "unable to flex the middle finger",
       "unable to flex the ring finger",
       "unable to flex the little finger",
       "unable to flex his finger",
       "unable to flex his fingers",
       "unable to flex his thumb",
       "unable to flex his toe",
       "unable to flex his index finger",
       "unable to flex his middle finger",
       "unable to flex his ring finger",
       "unable to flex his little finger",
       "unable to flex her finger",
       "unable to flex her fingers",
       "unable to flex her thumb",
       "unable to flex her toe",
       "unable to flex her index finger",
       "unable to flex her middle finger",
       "unable to flex her ring finger",
       "unable to flex her little finger",
       "unable to extend finger",
       "unable to extend fingers",
       "unable to extend thumb",
       "unable to extend toe",
       "unable to extend index finger",
       "unable to extend middle finger",
       "unable to extend ring finger",
       "unable to extend little finger",
       "unable to extend the finger",
       "unable to extend the fingers",
       "unable to extend the thumb",
       "unable to extend the toe",
       "unable to extend the index finger",
       "unable to extend the middle finger",
       "unable to extend the ring finger",
       "unable to extend the little finger",
       "unable to extend his finger",
       "unable to extend his fingers",
       "unable to extend his thumb",
       "unable to extend his toe",
       "unable to extend his index finger",
       "unable to extend his middle finger",
       "unable to extend his ring finger",
       "unable to extend his little finger",
       "unable to extend her finger",
       "unable to extend her fingers",
       "unable to extend her thumb",
       "unable to extend her toe",
       "unable to extend her index finger",
       "unable to extend her middle finger",
       "unable to extend her ring finger",
       "unable to extend her little finger",
       "unable to move finger",
       "unable to move fingers",
       "unable to move thumb",
       "unable to move toe",
       "unable to move index finger",
       "unable to move middle finger",
       "unable to move ring finger",
       "unable to move little finger",
       "unable to move the finger",
       "unable to move the fingers",
       "unable to move the thumb",
       "unable to move the toe",
       "unable to move the index finger",
       "unable to move the middle finger",
       "unable to move the ring finger",
       "unable to move the little finger",
       "unable to move his finger",
       "unable to move his fingers",
       "unable to move his thumb",
       "unable to move his toe",
       "unable to move his index finger",
       "unable to move his middle finger",
       "unable to move his ring finger",
       "unable to move his little finger",
       "unable to move her finger",
       "unable to move her fingers",
       "unable to move her thumb",
       "unable to move her toe",
       "unable to move her index finger",
       "unable to move her middle finger",
       "unable to move her ring finger",
       "unable to move her little finger",
       "not able to bend finger",
       "not able to bend fingers",
       "not able to bend thumb",
       "not able to bend toe",
       "not able to bend index finger",
       "not able to bend middle finger",
       "not able to bend ring finger",
       "not able to bend little finger",
       "not able to bend the finger",
       "not able to bend the fingers",
       "not able to bend the thumb",
       "not able to bend the toe",
       "not able to bend the index finger",
       "not able to bend the middle finger",
       "not able to bend the ring finger",
       "not able to bend the little finger",
       "not able to bend his finger",
       "not able to bend his fingers",
       "not able to bend his thumb",
       "not able to bend his toe",
       "not able to bend his index finger",
       "not able to bend his middle finger",
       "not able to bend his ring finger",
       "not able to bend his little finger",
       "not able to bend her finger",
       "not able to bend her fingers",
       "not able to bend her thumb",
       "not able to bend her toe",
       "not able to bend her index finger",
       "not able to bend her middle finger",
       "not able to bend her ring finger",
       "not able to bend her little finger",
       "not able to straighten finger",
       "not able to straighten fingers",
       "not able to straighten thumb",
       "not able to straighten toe",
       "not able to straighten index finger",
       "not able to straighten middle finger",
       "not able to straighten ring finger",
       "not able to straighten little finger",
       "not able to straighten the finger",
       "not able to straighten the fingers",
       "not able to straighten the thumb",
       "not able to straighten the toe",
       "not able to straighten the index finger",
       "not able to straighten the middle finger",
       "not able to straighten the ring finger",
       "not able to straighten the little finger",
       "not able to straighten his finger",
       "not able to straighten his fingers",
       "not able to straighten his thumb",
       "not able to straighten his toe",
       "not able to straighten his index finger",
       "not able to straighten his middle finger",
       "not able to straighten his ring finger",
       "not able to straighten his little finger",
       "not able to straighten her finger",
       "not able to straighten her fingers",
       "not able to straighten her thumb",
       "not able to straighten her toe",
       "not able to straighten her index finger",
       "not able to straighten her middle finger",
       "not able to straighten her ring finger",
       "not able to straighten her little finger",
       "not able to flex finger",
       "not able to flex fingers",
       "not able to flex thumb",
       "not able to flex toe",
       "not able to flex index finger",
       "not able to flex middle finger",
       "not able to flex ring finger",
       "not able to flex little finger",
       "not able to flex the finger",
       "not able to flex the fingers",
       "not able to flex the thumb",
       "not able to flex the toe",
       "not able to flex the index finger",
       "not able to flex the middle finger",
       "not able to flex the ring finger",
       "not able to flex the little finger",
       "not able to flex his finger",
       "not able to flex his fingers",
       "not able to flex his thumb",
       "not able to flex his toe",
       "not able to flex his index finger",
       "not able to flex his middle finger",
       "not able to flex his ring finger",
       "not able to flex his little finger",
       "not able to flex her finger",
       "not able to flex her fingers",
       "not able to flex her thumb",
       "not able to flex her toe",
       "not able to flex her index finger",
       "not able to flex her middle finger",
       "not able to flex her ring finger",
       "not able to flex her little finger",
       "not able to extend finger",
       "not able to extend fingers",
       "not able to extend thumb",
       "not able to extend toe",
       "not able to extend index finger",
       "not able to extend middle finger",
       "not able to extend ring finger",
       "not able to extend little finger",
       "not able to extend the finger",
       "not able to extend the fingers",
       "not able to extend the thumb",
       "not able to extend the toe",
       "not able to extend the index finger",
       "not able to extend the middle finger",
       "not able to extend the ring finger",
       "not able to extend the little finger",
       "not able to extend his finger",
       "not able to extend his fingers",
       "not able to extend his thumb",
       "not able to extend his toe",
       "not able to extend his index finger",
       "not able to extend his middle finger",
       "not able to extend his ring finger",
       "not able to extend his little finger",
       "not able to extend her finger",
       "not able to extend her fingers",
       "not able to extend her thumb",
       "not able to extend her toe",
       "not able to extend her index finger",
       "not able to extend her middle finger",
       "not able to extend her ring finger",
       "not able to extend her little finger",
       "not able to move finger",
       "not able to move fingers",
       "not able to move thumb",
       "not able to move toe",
       "not able to move index finger",
       "not able to move middle finger",
       "not able to move ring finger",
       "not able to move little finger",
       "not able to move the finger",
       "not able to move the fingers",
       "not able to move the thumb",
       "not able to move the toe",
       "not able to move the index finger",
       "not able to move the middle finger",
       "not able to move the ring finger",
       "not able to move the little finger",
       "not able to move his finger",
       "not able to move his fingers",
       "not able to move his thumb",
       "not able to move his toe",
       "not able to move his index finger",
       "not able to move his middle finger",
       "not able to move his ring finger",
       "not able to move his little finger",
       "not able to move her finger",
       "not able to move her fingers",
       "not able to move her thumb",
       "not able to move her toe",
       "not able to move her index finger",
       "not able to move her middle finger",
       "not able to move her ring finger",
       "not able to move her little finger",
       "pain on bending finger",
       "pain on bending fingers",
       "pain on bending thumb",
       "pain on bending the finger",
       "pain on bending the fingers",
       "pain on bending the thumb",
       "pain on straightening finger",
       "pain on straightening fingers",
       "pain on straightening thumb",
       "pain on straightening the finger",
       "pain on straightening the fingers",
       "pain on straightening the thumb",
       "pain on moving finger",
       "pain on moving fingers",
       "pain on moving thumb",
       "pain on moving the finger",
       "pain on moving the fingers",
       "pain on moving the thumb",
       "pain on extending finger",
       "pain on extending fingers",
       "pain on extending thumb",
       "pain on extending the finger",
       "pain on extending the fingers",
       "pain on extending the thumb",
       "difficulty in bending finger",
       "difficulty in bending fingers",
       "difficulty in bending thumb",
       "difficulty in bending the finger",
       "difficulty in bending the fingers",
       "difficulty in bending the thumb",
       "difficulty in straightening finger",
       "difficulty in straightening fingers",
       "difficulty in straightening thumb",
       "difficulty in straightening the finger",
       "difficulty in straightening the fingers",
       "difficulty in straightening the thumb",
       "difficulty in moving finger",
       "difficulty in moving fingers",
       "difficulty in moving thumb",
       "difficulty in moving the finger",
       "difficulty in moving the fingers",
       "difficulty in moving the thumb",
       "difficulty in extending finger",
       "difficulty in extending fingers",
       "difficulty in extending thumb",
       "difficulty in extending the finger",
       "difficulty in extending the fingers",
       "difficulty in extending the thumb",
       "difficulty bending finger",
       "difficulty bending fingers",
       "difficulty bending thumb",
       "difficulty bending the finger",
       "difficulty bending the fingers",
       "difficulty bending the thumb",
       "difficulty straightening finger",
       "difficulty straightening fingers",
       "difficulty straightening thumb",
       "difficulty straightening the finger",
       "difficulty straightening the fingers",
       "difficulty straightening the thumb",
       "difficulty moving finger",
       "difficulty moving fingers",
       "difficulty moving thumb",
       "difficulty moving the finger",
       "difficulty moving the fingers",
       "difficulty moving the thumb",
       "difficulty extending finger",
       "difficulty extending fingers",
       "difficulty extending thumb",
       "difficulty extending the finger",
       "difficulty extending the fingers",
       "difficulty extending the thumb",
       "finger held bent",
       "finger bent",
       "finger is held bent",
       "finger stuck",
       "tendon seen",
       "tendon cut",
       "tendon exposed",
       "tendon visible",
       "cut tendon",
       "tendon injury",
       "bone seen",
       "bone exposed",
       "bone visible",
       "exposed bone",
       "open joint",
       "joint open",
       "into the joint",
       "joint swollen",
       "joint swollen and hot",
       "swollen joint",
       "hot swollen joint",
       "knuckle swollen",
       "swollen knuckle",
       "whole finger swollen",
       "finger swollen like a sausage",
       "crepitus",
       "gas in tissue"
      ],
      "add": 1.4
     }
    ],
    "clues": [
     {
      "text": "Over a knuckle or a joint",
      "keywords": [
       "over the joint",
       "over joint",
       "near the joint",
       "over the knuckle",
       "over knuckle",
       "on the knuckle",
       "knuckle",
       "knuckles",
       "over the knee",
       "over the elbow",
       "over the wrist",
       "over the ankle",
       "fight bite",
       "clenched fist injury",
       "closed fist injury",
       "punched in the teeth",
       "punched someone in the mouth",
       "punched him in the mouth",
       "punched on the teeth",
       "tooth cut on knuckle",
       "cut on knuckle by tooth",
       "knuckle cut by tooth"
      ]
     },
     {
      "text": "A finger will not bend or straighten",
      "keywords": [
       "cannot bend finger",
       "cannot bend fingers",
       "cannot bend thumb",
       "cannot bend toe",
       "cannot bend index finger",
       "cannot bend middle finger",
       "cannot bend ring finger",
       "cannot bend little finger",
       "cannot bend the finger",
       "cannot bend the fingers",
       "cannot bend the thumb",
       "cannot bend the toe",
       "cannot bend the index finger",
       "cannot bend the middle finger",
       "cannot bend the ring finger",
       "cannot bend the little finger",
       "cannot bend his finger",
       "cannot bend his fingers",
       "cannot bend his thumb",
       "cannot bend his toe",
       "cannot bend his index finger",
       "cannot bend his middle finger",
       "cannot bend his ring finger",
       "cannot bend his little finger",
       "cannot bend her finger",
       "cannot bend her fingers",
       "cannot bend her thumb",
       "cannot bend her toe",
       "cannot bend her index finger",
       "cannot bend her middle finger",
       "cannot bend her ring finger",
       "cannot bend her little finger",
       "cannot straighten finger",
       "cannot straighten fingers",
       "cannot straighten thumb",
       "cannot straighten toe",
       "cannot straighten index finger",
       "cannot straighten middle finger",
       "cannot straighten ring finger",
       "cannot straighten little finger",
       "cannot straighten the finger",
       "cannot straighten the fingers",
       "cannot straighten the thumb",
       "cannot straighten the toe",
       "cannot straighten the index finger",
       "cannot straighten the middle finger",
       "cannot straighten the ring finger",
       "cannot straighten the little finger",
       "cannot straighten his finger",
       "cannot straighten his fingers",
       "cannot straighten his thumb",
       "cannot straighten his toe",
       "cannot straighten his index finger",
       "cannot straighten his middle finger",
       "cannot straighten his ring finger",
       "cannot straighten his little finger",
       "cannot straighten her finger",
       "cannot straighten her fingers",
       "cannot straighten her thumb",
       "cannot straighten her toe",
       "cannot straighten her index finger",
       "cannot straighten her middle finger",
       "cannot straighten her ring finger",
       "cannot straighten her little finger",
       "cannot flex finger",
       "cannot flex fingers",
       "cannot flex thumb",
       "cannot flex toe",
       "cannot flex index finger",
       "cannot flex middle finger",
       "cannot flex ring finger",
       "cannot flex little finger",
       "cannot flex the finger",
       "cannot flex the fingers",
       "cannot flex the thumb",
       "cannot flex the toe",
       "cannot flex the index finger",
       "cannot flex the middle finger",
       "cannot flex the ring finger",
       "cannot flex the little finger",
       "cannot flex his finger",
       "cannot flex his fingers",
       "cannot flex his thumb",
       "cannot flex his toe",
       "cannot flex his index finger",
       "cannot flex his middle finger",
       "cannot flex his ring finger",
       "cannot flex his little finger",
       "cannot flex her finger",
       "cannot flex her fingers",
       "cannot flex her thumb",
       "cannot flex her toe",
       "cannot flex her index finger",
       "cannot flex her middle finger",
       "cannot flex her ring finger",
       "cannot flex her little finger",
       "cannot extend finger",
       "cannot extend fingers",
       "cannot extend thumb",
       "cannot extend toe",
       "cannot extend index finger",
       "cannot extend middle finger",
       "cannot extend ring finger",
       "cannot extend little finger",
       "cannot extend the finger",
       "cannot extend the fingers",
       "cannot extend the thumb",
       "cannot extend the toe",
       "cannot extend the index finger",
       "cannot extend the middle finger",
       "cannot extend the ring finger",
       "cannot extend the little finger",
       "cannot extend his finger",
       "cannot extend his fingers",
       "cannot extend his thumb",
       "cannot extend his toe",
       "cannot extend his index finger",
       "cannot extend his middle finger",
       "cannot extend his ring finger",
       "cannot extend his little finger",
       "cannot extend her finger",
       "cannot extend her fingers",
       "cannot extend her thumb",
       "cannot extend her toe",
       "cannot extend her index finger",
       "cannot extend her middle finger",
       "cannot extend her ring finger",
       "cannot extend her little finger",
       "cannot move finger",
       "cannot move fingers",
       "cannot move thumb",
       "cannot move toe",
       "cannot move index finger",
       "cannot move middle finger",
       "cannot move ring finger",
       "cannot move little finger",
       "cannot move the finger",
       "cannot move the fingers",
       "cannot move the thumb",
       "cannot move the toe",
       "cannot move the index finger",
       "cannot move the middle finger",
       "cannot move the ring finger",
       "cannot move the little finger",
       "cannot move his finger",
       "cannot move his fingers",
       "cannot move his thumb",
       "cannot move his toe",
       "cannot move his index finger",
       "cannot move his middle finger",
       "cannot move his ring finger",
       "cannot move his little finger",
       "cannot move her finger",
       "cannot move her fingers",
       "cannot move her thumb",
       "cannot move her toe",
       "cannot move her index finger",
       "cannot move her middle finger",
       "cannot move her ring finger",
       "cannot move her little finger",
       "can t bend finger",
       "can t bend fingers",
       "can t bend thumb",
       "can t bend toe",
       "can t bend index finger",
       "can t bend middle finger",
       "can t bend ring finger",
       "can t bend little finger",
       "can t bend the finger",
       "can t bend the fingers",
       "can t bend the thumb",
       "can t bend the toe",
       "can t bend the index finger",
       "can t bend the middle finger",
       "can t bend the ring finger",
       "can t bend the little finger",
       "can t bend his finger",
       "can t bend his fingers",
       "can t bend his thumb",
       "can t bend his toe",
       "can t bend his index finger",
       "can t bend his middle finger",
       "can t bend his ring finger",
       "can t bend his little finger",
       "can t bend her finger",
       "can t bend her fingers",
       "can t bend her thumb",
       "can t bend her toe",
       "can t bend her index finger",
       "can t bend her middle finger",
       "can t bend her ring finger",
       "can t bend her little finger",
       "can t straighten finger",
       "can t straighten fingers",
       "can t straighten thumb",
       "can t straighten toe",
       "can t straighten index finger",
       "can t straighten middle finger",
       "can t straighten ring finger",
       "can t straighten little finger",
       "can t straighten the finger",
       "can t straighten the fingers",
       "can t straighten the thumb",
       "can t straighten the toe",
       "can t straighten the index finger",
       "can t straighten the middle finger",
       "can t straighten the ring finger",
       "can t straighten the little finger",
       "can t straighten his finger",
       "can t straighten his fingers",
       "can t straighten his thumb",
       "can t straighten his toe",
       "can t straighten his index finger",
       "can t straighten his middle finger",
       "can t straighten his ring finger",
       "can t straighten his little finger",
       "can t straighten her finger",
       "can t straighten her fingers",
       "can t straighten her thumb",
       "can t straighten her toe",
       "can t straighten her index finger",
       "can t straighten her middle finger",
       "can t straighten her ring finger",
       "can t straighten her little finger",
       "can t flex finger",
       "can t flex fingers",
       "can t flex thumb",
       "can t flex toe",
       "can t flex index finger",
       "can t flex middle finger",
       "can t flex ring finger",
       "can t flex little finger",
       "can t flex the finger",
       "can t flex the fingers",
       "can t flex the thumb",
       "can t flex the toe",
       "can t flex the index finger",
       "can t flex the middle finger",
       "can t flex the ring finger",
       "can t flex the little finger",
       "can t flex his finger",
       "can t flex his fingers",
       "can t flex his thumb",
       "can t flex his toe",
       "can t flex his index finger",
       "can t flex his middle finger",
       "can t flex his ring finger",
       "can t flex his little finger",
       "can t flex her finger",
       "can t flex her fingers",
       "can t flex her thumb",
       "can t flex her toe",
       "can t flex her index finger",
       "can t flex her middle finger",
       "can t flex her ring finger",
       "can t flex her little finger",
       "can t extend finger",
       "can t extend fingers",
       "can t extend thumb",
       "can t extend toe",
       "can t extend index finger",
       "can t extend middle finger",
       "can t extend ring finger",
       "can t extend little finger",
       "can t extend the finger",
       "can t extend the fingers",
       "can t extend the thumb",
       "can t extend the toe",
       "can t extend the index finger",
       "can t extend the middle finger",
       "can t extend the ring finger",
       "can t extend the little finger",
       "can t extend his finger",
       "can t extend his fingers",
       "can t extend his thumb",
       "can t extend his toe",
       "can t extend his index finger",
       "can t extend his middle finger",
       "can t extend his ring finger",
       "can t extend his little finger",
       "can t extend her finger",
       "can t extend her fingers",
       "can t extend her thumb",
       "can t extend her toe",
       "can t extend her index finger",
       "can t extend her middle finger",
       "can t extend her ring finger",
       "can t extend her little finger",
       "can t move finger",
       "can t move fingers",
       "can t move thumb",
       "can t move toe",
       "can t move index finger",
       "can t move middle finger",
       "can t move ring finger",
       "can t move little finger",
       "can t move the finger",
       "can t move the fingers",
       "can t move the thumb",
       "can t move the toe",
       "can t move the index finger",
       "can t move the middle finger",
       "can t move the ring finger",
       "can t move the little finger",
       "can t move his finger",
       "can t move his fingers",
       "can t move his thumb",
       "can t move his toe",
       "can t move his index finger",
       "can t move his middle finger",
       "can t move his ring finger",
       "can t move his little finger",
       "can t move her finger",
       "can t move her fingers",
       "can t move her thumb",
       "can t move her toe",
       "can t move her index finger",
       "can t move her middle finger",
       "can t move her ring finger",
       "can t move her little finger",
       "unable to bend finger",
       "unable to bend fingers",
       "unable to bend thumb",
       "unable to bend toe",
       "unable to bend index finger",
       "unable to bend middle finger",
       "unable to bend ring finger",
       "unable to bend little finger",
       "unable to bend the finger",
       "unable to bend the fingers",
       "unable to bend the thumb",
       "unable to bend the toe",
       "unable to bend the index finger",
       "unable to bend the middle finger",
       "unable to bend the ring finger",
       "unable to bend the little finger",
       "unable to bend his finger",
       "unable to bend his fingers",
       "unable to bend his thumb",
       "unable to bend his toe",
       "unable to bend his index finger",
       "unable to bend his middle finger",
       "unable to bend his ring finger",
       "unable to bend his little finger",
       "unable to bend her finger",
       "unable to bend her fingers",
       "unable to bend her thumb",
       "unable to bend her toe",
       "unable to bend her index finger",
       "unable to bend her middle finger",
       "unable to bend her ring finger",
       "unable to bend her little finger",
       "unable to straighten finger",
       "unable to straighten fingers",
       "unable to straighten thumb",
       "unable to straighten toe",
       "unable to straighten index finger",
       "unable to straighten middle finger",
       "unable to straighten ring finger",
       "unable to straighten little finger",
       "unable to straighten the finger",
       "unable to straighten the fingers",
       "unable to straighten the thumb",
       "unable to straighten the toe",
       "unable to straighten the index finger",
       "unable to straighten the middle finger",
       "unable to straighten the ring finger",
       "unable to straighten the little finger",
       "unable to straighten his finger",
       "unable to straighten his fingers",
       "unable to straighten his thumb",
       "unable to straighten his toe",
       "unable to straighten his index finger",
       "unable to straighten his middle finger",
       "unable to straighten his ring finger",
       "unable to straighten his little finger",
       "unable to straighten her finger",
       "unable to straighten her fingers",
       "unable to straighten her thumb",
       "unable to straighten her toe",
       "unable to straighten her index finger",
       "unable to straighten her middle finger",
       "unable to straighten her ring finger",
       "unable to straighten her little finger",
       "unable to flex finger",
       "unable to flex fingers",
       "unable to flex thumb",
       "unable to flex toe",
       "unable to flex index finger",
       "unable to flex middle finger",
       "unable to flex ring finger",
       "unable to flex little finger",
       "unable to flex the finger",
       "unable to flex the fingers",
       "unable to flex the thumb",
       "unable to flex the toe",
       "unable to flex the index finger",
       "unable to flex the middle finger",
       "unable to flex the ring finger",
       "unable to flex the little finger",
       "unable to flex his finger",
       "unable to flex his fingers",
       "unable to flex his thumb",
       "unable to flex his toe",
       "unable to flex his index finger",
       "unable to flex his middle finger",
       "unable to flex his ring finger",
       "unable to flex his little finger",
       "unable to flex her finger",
       "unable to flex her fingers",
       "unable to flex her thumb",
       "unable to flex her toe",
       "unable to flex her index finger",
       "unable to flex her middle finger",
       "unable to flex her ring finger",
       "unable to flex her little finger",
       "unable to extend finger",
       "unable to extend fingers",
       "unable to extend thumb",
       "unable to extend toe",
       "unable to extend index finger",
       "unable to extend middle finger",
       "unable to extend ring finger",
       "unable to extend little finger",
       "unable to extend the finger",
       "unable to extend the fingers",
       "unable to extend the thumb",
       "unable to extend the toe",
       "unable to extend the index finger",
       "unable to extend the middle finger",
       "unable to extend the ring finger",
       "unable to extend the little finger",
       "unable to extend his finger",
       "unable to extend his fingers",
       "unable to extend his thumb",
       "unable to extend his toe",
       "unable to extend his index finger",
       "unable to extend his middle finger",
       "unable to extend his ring finger",
       "unable to extend his little finger",
       "unable to extend her finger",
       "unable to extend her fingers",
       "unable to extend her thumb",
       "unable to extend her toe",
       "unable to extend her index finger",
       "unable to extend her middle finger",
       "unable to extend her ring finger",
       "unable to extend her little finger",
       "unable to move finger",
       "unable to move fingers",
       "unable to move thumb",
       "unable to move toe",
       "unable to move index finger",
       "unable to move middle finger",
       "unable to move ring finger",
       "unable to move little finger",
       "unable to move the finger",
       "unable to move the fingers",
       "unable to move the thumb",
       "unable to move the toe",
       "unable to move the index finger",
       "unable to move the middle finger",
       "unable to move the ring finger",
       "unable to move the little finger",
       "unable to move his finger",
       "unable to move his fingers",
       "unable to move his thumb",
       "unable to move his toe",
       "unable to move his index finger",
       "unable to move his middle finger",
       "unable to move his ring finger",
       "unable to move his little finger",
       "unable to move her finger",
       "unable to move her fingers",
       "unable to move her thumb",
       "unable to move her toe",
       "unable to move her index finger",
       "unable to move her middle finger",
       "unable to move her ring finger",
       "unable to move her little finger",
       "not able to bend finger",
       "not able to bend fingers",
       "not able to bend thumb",
       "not able to bend toe",
       "not able to bend index finger",
       "not able to bend middle finger",
       "not able to bend ring finger",
       "not able to bend little finger",
       "not able to bend the finger",
       "not able to bend the fingers",
       "not able to bend the thumb",
       "not able to bend the toe",
       "not able to bend the index finger",
       "not able to bend the middle finger",
       "not able to bend the ring finger",
       "not able to bend the little finger",
       "not able to bend his finger",
       "not able to bend his fingers",
       "not able to bend his thumb",
       "not able to bend his toe",
       "not able to bend his index finger",
       "not able to bend his middle finger",
       "not able to bend his ring finger",
       "not able to bend his little finger",
       "not able to bend her finger",
       "not able to bend her fingers",
       "not able to bend her thumb",
       "not able to bend her toe",
       "not able to bend her index finger",
       "not able to bend her middle finger",
       "not able to bend her ring finger",
       "not able to bend her little finger",
       "not able to straighten finger",
       "not able to straighten fingers",
       "not able to straighten thumb",
       "not able to straighten toe",
       "not able to straighten index finger",
       "not able to straighten middle finger",
       "not able to straighten ring finger",
       "not able to straighten little finger",
       "not able to straighten the finger",
       "not able to straighten the fingers",
       "not able to straighten the thumb",
       "not able to straighten the toe",
       "not able to straighten the index finger",
       "not able to straighten the middle finger",
       "not able to straighten the ring finger",
       "not able to straighten the little finger",
       "not able to straighten his finger",
       "not able to straighten his fingers",
       "not able to straighten his thumb",
       "not able to straighten his toe",
       "not able to straighten his index finger",
       "not able to straighten his middle finger",
       "not able to straighten his ring finger",
       "not able to straighten his little finger",
       "not able to straighten her finger",
       "not able to straighten her fingers",
       "not able to straighten her thumb",
       "not able to straighten her toe",
       "not able to straighten her index finger",
       "not able to straighten her middle finger",
       "not able to straighten her ring finger",
       "not able to straighten her little finger",
       "not able to flex finger",
       "not able to flex fingers",
       "not able to flex thumb",
       "not able to flex toe",
       "not able to flex index finger",
       "not able to flex middle finger",
       "not able to flex ring finger",
       "not able to flex little finger",
       "not able to flex the finger",
       "not able to flex the fingers",
       "not able to flex the thumb",
       "not able to flex the toe",
       "not able to flex the index finger",
       "not able to flex the middle finger",
       "not able to flex the ring finger",
       "not able to flex the little finger",
       "not able to flex his finger",
       "not able to flex his fingers",
       "not able to flex his thumb",
       "not able to flex his toe",
       "not able to flex his index finger",
       "not able to flex his middle finger",
       "not able to flex his ring finger",
       "not able to flex his little finger",
       "not able to flex her finger",
       "not able to flex her fingers",
       "not able to flex her thumb",
       "not able to flex her toe",
       "not able to flex her index finger",
       "not able to flex her middle finger",
       "not able to flex her ring finger",
       "not able to flex her little finger",
       "not able to extend finger",
       "not able to extend fingers",
       "not able to extend thumb",
       "not able to extend toe",
       "not able to extend index finger",
       "not able to extend middle finger",
       "not able to extend ring finger",
       "not able to extend little finger",
       "not able to extend the finger",
       "not able to extend the fingers",
       "not able to extend the thumb",
       "not able to extend the toe",
       "not able to extend the index finger",
       "not able to extend the middle finger",
       "not able to extend the ring finger",
       "not able to extend the little finger",
       "not able to extend his finger",
       "not able to extend his fingers",
       "not able to extend his thumb",
       "not able to extend his toe",
       "not able to extend his index finger",
       "not able to extend his middle finger",
       "not able to extend his ring finger",
       "not able to extend his little finger",
       "not able to extend her finger",
       "not able to extend her fingers",
       "not able to extend her thumb",
       "not able to extend her toe",
       "not able to extend her index finger",
       "not able to extend her middle finger",
       "not able to extend her ring finger",
       "not able to extend her little finger",
       "not able to move finger",
       "not able to move fingers",
       "not able to move thumb",
       "not able to move toe",
       "not able to move index finger",
       "not able to move middle finger",
       "not able to move ring finger",
       "not able to move little finger",
       "not able to move the finger",
       "not able to move the fingers",
       "not able to move the thumb",
       "not able to move the toe",
       "not able to move the index finger",
       "not able to move the middle finger",
       "not able to move the ring finger",
       "not able to move the little finger",
       "not able to move his finger",
       "not able to move his fingers",
       "not able to move his thumb",
       "not able to move his toe",
       "not able to move his index finger",
       "not able to move his middle finger",
       "not able to move his ring finger",
       "not able to move his little finger",
       "not able to move her finger",
       "not able to move her fingers",
       "not able to move her thumb",
       "not able to move her toe",
       "not able to move her index finger",
       "not able to move her middle finger",
       "not able to move her ring finger",
       "not able to move her little finger",
       "pain on bending finger",
       "pain on bending fingers",
       "pain on bending thumb",
       "pain on bending the finger",
       "pain on bending the fingers",
       "pain on bending the thumb",
       "pain on straightening finger",
       "pain on straightening fingers",
       "pain on straightening thumb",
       "pain on straightening the finger",
       "pain on straightening the fingers",
       "pain on straightening the thumb",
       "pain on moving finger",
       "pain on moving fingers",
       "pain on moving thumb",
       "pain on moving the finger",
       "pain on moving the fingers",
       "pain on moving the thumb",
       "pain on extending finger",
       "pain on extending fingers",
       "pain on extending thumb",
       "pain on extending the finger",
       "pain on extending the fingers",
       "pain on extending the thumb",
       "difficulty in bending finger",
       "difficulty in bending fingers",
       "difficulty in bending thumb",
       "difficulty in bending the finger",
       "difficulty in bending the fingers",
       "difficulty in bending the thumb",
       "difficulty in straightening finger",
       "difficulty in straightening fingers",
       "difficulty in straightening thumb",
       "difficulty in straightening the finger",
       "difficulty in straightening the fingers",
       "difficulty in straightening the thumb",
       "difficulty in moving finger",
       "difficulty in moving fingers",
       "difficulty in moving thumb",
       "difficulty in moving the finger",
       "difficulty in moving the fingers",
       "difficulty in moving the thumb",
       "difficulty in extending finger",
       "difficulty in extending fingers",
       "difficulty in extending thumb",
       "difficulty in extending the finger",
       "difficulty in extending the fingers",
       "difficulty in extending the thumb",
       "difficulty bending finger",
       "difficulty bending fingers",
       "difficulty bending thumb",
       "difficulty bending the finger",
       "difficulty bending the fingers",
       "difficulty bending the thumb",
       "difficulty straightening finger",
       "difficulty straightening fingers",
       "difficulty straightening thumb",
       "difficulty straightening the finger",
       "difficulty straightening the fingers",
       "difficulty straightening the thumb",
       "difficulty moving finger",
       "difficulty moving fingers",
       "difficulty moving thumb",
       "difficulty moving the finger",
       "difficulty moving the fingers",
       "difficulty moving the thumb",
       "difficulty extending finger",
       "difficulty extending fingers",
       "difficulty extending thumb",
       "difficulty extending the finger",
       "difficulty extending the fingers",
       "difficulty extending the thumb",
       "finger held bent",
       "finger bent",
       "finger is held bent",
       "finger stuck",
       "tendon seen",
       "tendon cut",
       "tendon exposed",
       "tendon visible",
       "cut tendon",
       "tendon injury",
       "bone seen",
       "bone exposed",
       "bone visible",
       "exposed bone",
       "open joint",
       "joint open",
       "into the joint",
       "joint swollen",
       "joint swollen and hot",
       "swollen joint",
       "hot swollen joint",
       "knuckle swollen",
       "swollen knuckle",
       "whole finger swollen",
       "finger swollen like a sausage",
       "crepitus",
       "gas in tissue"
      ]
     },
     {
      "text": "Cat or human teeth on the hand",
      "keywords": [
       "cat bite on hand",
       "cat bite on finger",
       "cat bite on the hand",
       "cat bite on the finger",
       "fight bite",
       "clenched fist injury",
       "closed fist injury",
       "punched in the teeth",
       "punched someone in the mouth",
       "punched him in the mouth",
       "punched on the teeth",
       "tooth cut on knuckle",
       "cut on knuckle by tooth",
       "knuckle cut by tooth"
      ]
     }
    ],
    "days": [
     {"from": 1, "to": 14, "add": 0.2}
    ]
   },
   {
    "id": "human-bite",
    "tag": "Common",
    "onlyHere": true,
    "said": [
     {
      "words": [
       "bite",
       "bites",
       "bit",
       "bitten",
       "biten",
       "byte",
       "attack",
       "attacked",
       "scratch",
       "scratches",
       "scratched",
       "lick",
       "licked",
       "saliva",
       "wound",
       "mauled",
       "gored",
       "rabies",
       "rabid",
       "arv",
       "contact",
       "touched",
       "fed",
       "milk",
       "hydrophobia",
       "aerophobia",
       "fear of water",
       "afraid of water",
       "scared of water",
       "fear of air",
       "fear of wind",
       "aversion to water"
      ],
      "unless": [
       "human",
       "human bite",
       "human bites",
       "person bite",
       "bitten by human",
       "bitten by person",
       "bitten by man",
       "bitten by woman",
       "bitten by boy",
       "bitten by girl",
       "bitten by child",
       "bitten by student",
       "bitten by patient",
       "bitten by husband",
       "bitten by wife",
       "bitten by partner",
       "bitten by brother",
       "bitten by sister",
       "bitten by son",
       "bitten by daughter",
       "bitten by friend",
       "bitten by drunk man",
       "bitten by drunk person",
       "bitten by someone",
       "bitten by somebody",
       "bitten by a human",
       "bitten by a person",
       "bitten by a man",
       "bitten by a woman",
       "bitten by a boy",
       "bitten by a girl",
       "bitten by a child",
       "bitten by a student",
       "bitten by a patient",
       "bitten by a husband",
       "bitten by a wife",
       "bitten by a partner",
       "bitten by a brother",
       "bitten by a sister",
       "bitten by a son",
       "bitten by a daughter",
       "bitten by a friend",
       "bitten by a drunk man",
       "bitten by a drunk person",
       "bitten by a someone",
       "bitten by a somebody",
       "bitten by another human",
       "bitten by another person",
       "bitten by another man",
       "bitten by another woman",
       "bitten by another boy",
       "bitten by another girl",
       "bitten by another child",
       "bitten by another student",
       "bitten by another patient",
       "bitten by another husband",
       "bitten by another wife",
       "bitten by another partner",
       "bitten by another brother",
       "bitten by another sister",
       "bitten by another son",
       "bitten by another daughter",
       "bitten by another friend",
       "bitten by another drunk man",
       "bitten by another drunk person",
       "bitten by another someone",
       "bitten by another somebody",
       "bitten by his human",
       "bitten by his person",
       "bitten by his man",
       "bitten by his woman",
       "bitten by his boy",
       "bitten by his girl",
       "bitten by his child",
       "bitten by his student",
       "bitten by his patient",
       "bitten by his husband",
       "bitten by his wife",
       "bitten by his partner",
       "bitten by his brother",
       "bitten by his sister",
       "bitten by his son",
       "bitten by his daughter",
       "bitten by his friend",
       "bitten by his drunk man",
       "bitten by his drunk person",
       "bitten by his someone",
       "bitten by his somebody",
       "bitten by her human",
       "bitten by her person",
       "bitten by her man",
       "bitten by her woman",
       "bitten by her boy",
       "bitten by her girl",
       "bitten by her child",
       "bitten by her student",
       "bitten by her patient",
       "bitten by her husband",
       "bitten by her wife",
       "bitten by her partner",
       "bitten by her brother",
       "bitten by her sister",
       "bitten by her son",
       "bitten by her daughter",
       "bitten by her friend",
       "bitten by her drunk man",
       "bitten by her drunk person",
       "bitten by her someone",
       "bitten by her somebody",
       "bit by human",
       "bit by person",
       "bit by man",
       "bit by woman",
       "bit by boy",
       "bit by girl",
       "bit by child",
       "bit by student",
       "bit by patient",
       "bit by husband",
       "bit by wife",
       "bit by partner",
       "bit by brother",
       "bit by sister",
       "bit by son",
       "bit by daughter",
       "bit by friend",
       "bit by drunk man",
       "bit by drunk person",
       "bit by someone",
       "bit by somebody",
       "bit by a human",
       "bit by a person",
       "bit by a man",
       "bit by a woman",
       "bit by a boy",
       "bit by a girl",
       "bit by a child",
       "bit by a student",
       "bit by a patient",
       "bit by a husband",
       "bit by a wife",
       "bit by a partner",
       "bit by a brother",
       "bit by a sister",
       "bit by a son",
       "bit by a daughter",
       "bit by a friend",
       "bit by a drunk man",
       "bit by a drunk person",
       "bit by a someone",
       "bit by a somebody",
       "bit by another human",
       "bit by another person",
       "bit by another man",
       "bit by another woman",
       "bit by another boy",
       "bit by another girl",
       "bit by another child",
       "bit by another student",
       "bit by another patient",
       "bit by another husband",
       "bit by another wife",
       "bit by another partner",
       "bit by another brother",
       "bit by another sister",
       "bit by another son",
       "bit by another daughter",
       "bit by another friend",
       "bit by another drunk man",
       "bit by another drunk person",
       "bit by another someone",
       "bit by another somebody",
       "bit by his human",
       "bit by his person",
       "bit by his man",
       "bit by his woman",
       "bit by his boy",
       "bit by his girl",
       "bit by his child",
       "bit by his student",
       "bit by his patient",
       "bit by his husband",
       "bit by his wife",
       "bit by his partner",
       "bit by his brother",
       "bit by his sister",
       "bit by his son",
       "bit by his daughter",
       "bit by his friend",
       "bit by his drunk man",
       "bit by his drunk person",
       "bit by his someone",
       "bit by his somebody",
       "bit by her human",
       "bit by her person",
       "bit by her man",
       "bit by her woman",
       "bit by her boy",
       "bit by her girl",
       "bit by her child",
       "bit by her student",
       "bit by her patient",
       "bit by her husband",
       "bit by her wife",
       "bit by her partner",
       "bit by her brother",
       "bit by her sister",
       "bit by her son",
       "bit by her daughter",
       "bit by her friend",
       "bit by her drunk man",
       "bit by her drunk person",
       "bit by her someone",
       "bit by her somebody",
       "bite by human",
       "bite by person",
       "bite by man",
       "bite by woman",
       "bite by boy",
       "bite by girl",
       "bite by child",
       "bite by student",
       "bite by patient",
       "bite by husband",
       "bite by wife",
       "bite by partner",
       "bite by brother",
       "bite by sister",
       "bite by son",
       "bite by daughter",
       "bite by friend",
       "bite by drunk man",
       "bite by drunk person",
       "bite by someone",
       "bite by somebody",
       "bite by a human",
       "bite by a person",
       "bite by a man",
       "bite by a woman",
       "bite by a boy",
       "bite by a girl",
       "bite by a child",
       "bite by a student",
       "bite by a patient",
       "bite by a husband",
       "bite by a wife",
       "bite by a partner",
       "bite by a brother",
       "bite by a sister",
       "bite by a son",
       "bite by a daughter",
       "bite by a friend",
       "bite by a drunk man",
       "bite by a drunk person",
       "bite by a someone",
       "bite by a somebody",
       "bite by another human",
       "bite by another person",
       "bite by another man",
       "bite by another woman",
       "bite by another boy",
       "bite by another girl",
       "bite by another child",
       "bite by another student",
       "bite by another patient",
       "bite by another husband",
       "bite by another wife",
       "bite by another partner",
       "bite by another brother",
       "bite by another sister",
       "bite by another son",
       "bite by another daughter",
       "bite by another friend",
       "bite by another drunk man",
       "bite by another drunk person",
       "bite by another someone",
       "bite by another somebody",
       "bite by his human",
       "bite by his person",
       "bite by his man",
       "bite by his woman",
       "bite by his boy",
       "bite by his girl",
       "bite by his child",
       "bite by his student",
       "bite by his patient",
       "bite by his husband",
       "bite by his wife",
       "bite by his partner",
       "bite by his brother",
       "bite by his sister",
       "bite by his son",
       "bite by his daughter",
       "bite by his friend",
       "bite by his drunk man",
       "bite by his drunk person",
       "bite by his someone",
       "bite by his somebody",
       "bite by her human",
       "bite by her person",
       "bite by her man",
       "bite by her woman",
       "bite by her boy",
       "bite by her girl",
       "bite by her child",
       "bite by her student",
       "bite by her patient",
       "bite by her husband",
       "bite by her wife",
       "bite by her partner",
       "bite by her brother",
       "bite by her sister",
       "bite by her son",
       "bite by her daughter",
       "bite by her friend",
       "bite by her drunk man",
       "bite by her drunk person",
       "bite by her someone",
       "bite by her somebody",
       "bite of human",
       "bite of person",
       "bite of man",
       "bite of woman",
       "bite of child",
       "bite of a human",
       "bite of a person",
       "bite of a man",
       "bite of a woman",
       "bite of a child",
       "bite of another human",
       "bite of another person",
       "bite of another man",
       "bite of another woman",
       "bite of another child",
       "bite from human",
       "bite from person",
       "bite from man",
       "bite from woman",
       "bite from child",
       "bite from a human",
       "bite from a person",
       "bite from a man",
       "bite from a woman",
       "bite from a child",
       "bite from another human",
       "bite from another person",
       "bite from another man",
       "bite from another woman",
       "bite from another child",
       "hand by a man",
       "hand by a woman",
       "hand by a person",
       "hand by a child",
       "hand by a husband",
       "hand by a wife",
       "hand by another man",
       "hand by another woman",
       "hand by another person",
       "hand by another child",
       "hand by another husband",
       "hand by another wife",
       "hand by his man",
       "hand by his woman",
       "hand by his person",
       "hand by his child",
       "hand by his husband",
       "hand by his wife",
       "hand by her man",
       "hand by her woman",
       "hand by her person",
       "hand by her child",
       "hand by her husband",
       "hand by her wife",
       "finger by a man",
       "finger by a woman",
       "finger by a person",
       "finger by a child",
       "finger by a husband",
       "finger by a wife",
       "finger by another man",
       "finger by another woman",
       "finger by another person",
       "finger by another child",
       "finger by another husband",
       "finger by another wife",
       "finger by his man",
       "finger by his woman",
       "finger by his person",
       "finger by his child",
       "finger by his husband",
       "finger by his wife",
       "finger by her man",
       "finger by her woman",
       "finger by her person",
       "finger by her child",
       "finger by her husband",
       "finger by her wife",
       "arm by a man",
       "arm by a woman",
       "arm by a person",
       "arm by a child",
       "arm by a husband",
       "arm by a wife",
       "arm by another man",
       "arm by another woman",
       "arm by another person",
       "arm by another child",
       "arm by another husband",
       "arm by another wife",
       "arm by his man",
       "arm by his woman",
       "arm by his person",
       "arm by his child",
       "arm by his husband",
       "arm by his wife",
       "arm by her man",
       "arm by her woman",
       "arm by her person",
       "arm by her child",
       "arm by her husband",
       "arm by her wife",
       "ear by a man",
       "ear by a woman",
       "ear by a person",
       "ear by a child",
       "ear by a husband",
       "ear by a wife",
       "ear by another man",
       "ear by another woman",
       "ear by another person",
       "ear by another child",
       "ear by another husband",
       "ear by another wife",
       "ear by his man",
       "ear by his woman",
       "ear by his person",
       "ear by his child",
       "ear by his husband",
       "ear by his wife",
       "ear by her man",
       "ear by her woman",
       "ear by her person",
       "ear by her child",
       "ear by her husband",
       "ear by her wife",
       "breast by a man",
       "breast by a woman",
       "breast by a person",
       "breast by a child",
       "breast by a husband",
       "breast by a wife",
       "breast by another man",
       "breast by another woman",
       "breast by another person",
       "breast by another child",
       "breast by another husband",
       "breast by another wife",
       "breast by his man",
       "breast by his woman",
       "breast by his person",
       "breast by his child",
       "breast by his husband",
       "breast by his wife",
       "breast by her man",
       "breast by her woman",
       "breast by her person",
       "breast by her child",
       "breast by her husband",
       "breast by her wife",
       "cheek by a man",
       "cheek by a woman",
       "cheek by a person",
       "cheek by a child",
       "cheek by a husband",
       "cheek by a wife",
       "cheek by another man",
       "cheek by another woman",
       "cheek by another person",
       "cheek by another child",
       "cheek by another husband",
       "cheek by another wife",
       "cheek by his man",
       "cheek by his woman",
       "cheek by his person",
       "cheek by his child",
       "cheek by his husband",
       "cheek by his wife",
       "cheek by her man",
       "cheek by her woman",
       "cheek by her person",
       "cheek by her child",
       "cheek by her husband",
       "cheek by her wife",
       "fight bite",
       "clenched fist injury",
       "closed fist injury",
       "punched in the teeth",
       "punched someone in the mouth",
       "punched him in the mouth",
       "punched on the teeth",
       "tooth cut on knuckle",
       "cut on knuckle by tooth",
       "knuckle cut by tooth"
      ],
      "add": -9
     }
    ],
    "clues": [
     {
      "text": "Knuckle hit a tooth",
      "keywords": [
       "fight bite",
       "clenched fist injury",
       "closed fist injury",
       "punched in the teeth",
       "punched someone in the mouth",
       "punched him in the mouth",
       "punched on the teeth",
       "tooth cut on knuckle",
       "cut on knuckle by tooth",
       "knuckle cut by tooth",
       "punched",
       "fight",
       "fist"
      ]
     },
     {
      "text": "HIV or hepatitis B named",
      "keywords": [
       "hiv positive",
       "hiv reactive",
       "hiv pos",
       "known hiv",
       "has hiv",
       "with hiv",
       "living with hiv",
       "is hiv",
       "plhiv",
       "aids",
       "on art",
       "hepatitis b",
       "hbsag positive"
      ]
     },
     {
      "text": "Violence at home",
      "keywords": ["husband", "wife", "partner", "boyfriend", "domestic violence", "beaten", "assault", "assaulted"]
     }
    ]
   },
   {
    "id": "monkey-bite",
    "tag": "Don't miss",
    "onlyHere": true,
    "said": [
     {
      "words": [
       "bite",
       "bites",
       "bit",
       "bitten",
       "biten",
       "byte",
       "attack",
       "attacked",
       "scratch",
       "scratches",
       "scratched",
       "lick",
       "licked",
       "saliva",
       "wound",
       "mauled",
       "gored",
       "rabies",
       "rabid",
       "arv",
       "contact",
       "touched",
       "fed",
       "milk",
       "hydrophobia",
       "aerophobia",
       "fear of water",
       "afraid of water",
       "scared of water",
       "fear of air",
       "fear of wind",
       "aversion to water"
      ],
      "unless": ["monkey", "monkeys", "macaque", "macaques", "langur"],
      "add": -9
     },
     {
      "words": [
       "puncture",
       "punctures",
       "punctured",
       "puncture wound",
       "puncture wounds",
       "deep",
       "deep bite",
       "deep wound",
       "crush",
       "crushed"
      ],
      "add": -0.8
     },
     {
      "words": [
       "face",
       "cheek",
       "nose",
       "ear",
       "eyelid",
       "lip",
       "lips",
       "forehead",
       "head",
       "scalp",
       "neck",
       "throat",
       "genitals",
       "genital",
       "penis",
       "scrotum",
       "vulva"
      ],
      "add": -0.8
     }
    ],
    "clues": [
     {
      "text": "Deep, or on the head, neck or trunk",
      "keywords": [
       "puncture",
       "punctures",
       "punctured",
       "puncture wound",
       "puncture wounds",
       "deep",
       "deep bite",
       "deep wound",
       "crush",
       "crushed",
       "face",
       "cheek",
       "nose",
       "ear",
       "eyelid",
       "lip",
       "lips",
       "forehead",
       "head",
       "scalp",
       "neck",
       "throat",
       "genitals",
       "genital",
       "penis",
       "scrotum",
       "vulva",
       "chest",
       "back",
       "abdomen"
      ]
     },
     {
      "text": "Blisters, fever or weakness within a month",
      "keywords": ["blister", "blisters", "vesicles", "fever", "febrile", "chills", "rigors", "shivering", "high temperature"]
     }
    ]
   },
   {
    "id": "rat-bite",
    "tag": "Common",
    "onlyHere": true,
    "said": [
     {
      "words": [
       "bite",
       "bites",
       "bit",
       "bitten",
       "biten",
       "byte",
       "attack",
       "attacked",
       "scratch",
       "scratches",
       "scratched",
       "lick",
       "licked",
       "saliva",
       "wound",
       "mauled",
       "gored",
       "rabies",
       "rabid",
       "arv",
       "contact",
       "touched",
       "fed",
       "milk",
       "hydrophobia",
       "aerophobia",
       "fear of water",
       "afraid of water",
       "scared of water",
       "fear of air",
       "fear of wind",
       "aversion to water"
      ],
      "unless": [
       "rat bite",
       "rat bites",
       "rat bit",
       "rat bitten",
       "rat scratch",
       "rat nibble",
       "rat attack",
       "mouse bite",
       "mouse bites",
       "mouse bit",
       "mouse bitten",
       "mouse scratch",
       "mouse nibble",
       "mouse attack",
       "squirrel bite",
       "squirrel bites",
       "squirrel bit",
       "squirrel bitten",
       "squirrel scratch",
       "squirrel nibble",
       "squirrel attack",
       "rodent bite",
       "rodent bites",
       "rodent bit",
       "rodent bitten",
       "rodent scratch",
       "rodent nibble",
       "rodent attack",
       "rabbit bite",
       "rabbit bites",
       "rabbit bit",
       "rabbit bitten",
       "rabbit scratch",
       "rabbit nibble",
       "rabbit attack",
       "bandicoot bite",
       "bandicoot bites",
       "bandicoot bit",
       "bandicoot bitten",
       "bandicoot scratch",
       "bandicoot nibble",
       "bandicoot attack",
       "bitten by rat",
       "bitten by mouse",
       "bitten by squirrel",
       "bitten by rodent",
       "bitten by rabbit",
       "bitten by bandicoot",
       "bitten by a rat",
       "bitten by a mouse",
       "bitten by a squirrel",
       "bitten by a rodent",
       "bitten by a rabbit",
       "bitten by a bandicoot",
       "bitten by the rat",
       "bitten by the mouse",
       "bitten by the squirrel",
       "bitten by the rodent",
       "bitten by the rabbit",
       "bitten by the bandicoot",
       "biten by rat",
       "biten by mouse",
       "biten by squirrel",
       "biten by rodent",
       "biten by rabbit",
       "biten by bandicoot",
       "biten by a rat",
       "biten by a mouse",
       "biten by a squirrel",
       "biten by a rodent",
       "biten by a rabbit",
       "biten by a bandicoot",
       "biten by the rat",
       "biten by the mouse",
       "biten by the squirrel",
       "biten by the rodent",
       "biten by the rabbit",
       "biten by the bandicoot",
       "bit by rat",
       "bit by mouse",
       "bit by squirrel",
       "bit by rodent",
       "bit by rabbit",
       "bit by bandicoot",
       "bit by a rat",
       "bit by a mouse",
       "bit by a squirrel",
       "bit by a rodent",
       "bit by a rabbit",
       "bit by a bandicoot",
       "bit by the rat",
       "bit by the mouse",
       "bit by the squirrel",
       "bit by the rodent",
       "bit by the rabbit",
       "bit by the bandicoot",
       "bite by rat",
       "bite by mouse",
       "bite by squirrel",
       "bite by rodent",
       "bite by rabbit",
       "bite by bandicoot",
       "bite by a rat",
       "bite by a mouse",
       "bite by a squirrel",
       "bite by a rodent",
       "bite by a rabbit",
       "bite by a bandicoot",
       "bite by the rat",
       "bite by the mouse",
       "bite by the squirrel",
       "bite by the rodent",
       "bite by the rabbit",
       "bite by the bandicoot",
       "bite of rat",
       "bite of mouse",
       "bite of squirrel",
       "bite of rodent",
       "bite of rabbit",
       "bite of bandicoot",
       "bite of a rat",
       "bite of a mouse",
       "bite of a squirrel",
       "bite of a rodent",
       "bite of a rabbit",
       "bite of a bandicoot",
       "bite of the rat",
       "bite of the mouse",
       "bite of the squirrel",
       "bite of the rodent",
       "bite of the rabbit",
       "bite of the bandicoot",
       "bite from rat",
       "bite from mouse",
       "bite from squirrel",
       "bite from rodent",
       "bite from rabbit",
       "bite from bandicoot",
       "bite from a rat",
       "bite from a mouse",
       "bite from a squirrel",
       "bite from a rodent",
       "bite from a rabbit",
       "bite from a bandicoot",
       "bite from the rat",
       "bite from the mouse",
       "bite from the squirrel",
       "bite from the rodent",
       "bite from the rabbit",
       "bite from the bandicoot",
       "scratched by rat",
       "scratched by mouse",
       "scratched by squirrel",
       "scratched by rodent",
       "scratched by rabbit",
       "scratched by bandicoot",
       "scratched by a rat",
       "scratched by a mouse",
       "scratched by a squirrel",
       "scratched by a rodent",
       "scratched by a rabbit",
       "scratched by a bandicoot",
       "scratched by the rat",
       "scratched by the mouse",
       "scratched by the squirrel",
       "scratched by the rodent",
       "scratched by the rabbit",
       "scratched by the bandicoot",
       "nibbled by rat",
       "nibbled by mouse",
       "nibbled by squirrel",
       "nibbled by rodent",
       "nibbled by rabbit",
       "nibbled by bandicoot",
       "nibbled by a rat",
       "nibbled by a mouse",
       "nibbled by a squirrel",
       "nibbled by a rodent",
       "nibbled by a rabbit",
       "nibbled by a bandicoot",
       "nibbled by the rat",
       "nibbled by the mouse",
       "nibbled by the squirrel",
       "nibbled by the rodent",
       "nibbled by the rabbit",
       "nibbled by the bandicoot",
       "attacked by rat",
       "attacked by mouse",
       "attacked by squirrel",
       "attacked by rodent",
       "attacked by rabbit",
       "attacked by bandicoot",
       "attacked by a rat",
       "attacked by a mouse",
       "attacked by a squirrel",
       "attacked by a rodent",
       "attacked by a rabbit",
       "attacked by a bandicoot",
       "attacked by the rat",
       "attacked by the mouse",
       "attacked by the squirrel",
       "attacked by the rodent",
       "attacked by the rabbit",
       "attacked by the bandicoot"
      ],
      "add": -9
     }
    ],
    "clues": [
     {
      "text": "Fever, rash or arthralgia days later",
      "keywords": [
       "fever",
       "febrile",
       "chills",
       "rigors",
       "shivering",
       "high temperature",
       "rash",
       "joint pain",
       "joint pains",
       "swollen glands",
       "swollen nodes",
       "ulcer at the bite",
       "bite opened again"
      ]
     },
     {
      "text": "Bitten while asleep",
      "keywords": ["asleep", "while sleeping", "at night", "in bed", "in sleep"]
     }
    ]
   },
   {
    "id": "mauling",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bear, leopard, boar, elephant or bull",
      "keywords": [
       "bear",
       "black bear",
       "himalayan bear",
       "leopard",
       "snow leopard",
       "tiger",
       "boar",
       "wild boar",
       "wild pig",
       "elephant",
       "bull",
       "yak",
       "buffalo",
       "gaur",
       "rhino",
       "bears",
       "elephants",
       "boars"
      ]
     },
     {
      "text": "Eye, scalp, neck, chest or abdomen",
      "keywords": ["eye injury", "eyeball", "eye torn", "scalp", "neck", "chest", "abdomen", "skull"]
     },
     {
      "text": "Heavy bleeding or faint",
      "keywords": ["heavy bleeding", "profuse bleeding", "fainted", "collapsed", "low bp", "drowsy"]
     }
    ],
    "days": [
     {"from": 7, "add": -1.5}
    ]
   },
   {
    "id": "rabies-illness",
    "tag": "Don't miss",
    "said": [
     {
      "words": [
       "stiff jaw",
       "jaw stiff",
       "jaw stiffness",
       "jaw is stiff",
       "stiffness of jaw",
       "stiffness of the jaw",
       "lockjaw",
       "lock jaw",
       "locked jaw",
       "jaw locked",
       "trismus",
       "cannot open mouth",
       "cannot open the mouth",
       "can t open mouth",
       "unable to open mouth",
       "unable to open the mouth",
       "not able to open mouth",
       "difficulty opening mouth",
       "difficulty in opening mouth",
       "difficulty opening the mouth",
       "arching of the back",
       "arching of back",
       "arched back",
       "back arching",
       "opisthotonus",
       "opisthotonos",
       "risus sardonicus",
       "spasms of the back",
       "spasm of the back",
       "body spasms",
       "spasms of the body",
       "whole body spasms",
       "generalised spasms",
       "generalized spasms"
      ],
      "unless": [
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
      ],
      "add": -1.5
     }
    ],
    "clues": [
     {
      "text": "Bite weeks or months ago, no full vaccine or no RIG",
      "keywords": [
       "months ago",
       "weeks ago",
       "month ago",
       "no vaccine",
       "not vaccinated",
       "no rig",
       "rig not given",
       "vaccine not completed",
       "incomplete vaccine"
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
     },
     {
      "text": "Restless, then calm and clear",
      "keywords": ["agitated", "agitation", "restless", "hallucinations", "talkative"]
     },
     {
      "text": "Ascending weakness",
      "keywords": [
       "legs are weak",
       "legs weak",
       "weak legs",
       "leg weakness",
       "weakness of legs",
       "weakness of the legs",
       "weakness of both legs",
       "weakness of lower limbs",
       "weakness of both lower limbs",
       "weakness going up",
       "ascending weakness",
       "ascending paralysis",
       "weakness of limbs",
       "limb weakness",
       "weakness of all limbs",
       "difficulty swallowing",
       "difficulty in swallowing",
       "cannot swallow",
       "unable to swallow"
      ]
     }
    ],
    "days": [
     {"to": 4, "add": -1},
     {"from": 10, "add": 0.4}
    ]
   },
   {
    "id": "tetanus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Trismus, or spasms with a clear mind",
      "keywords": [
       "stiff jaw",
       "jaw stiff",
       "jaw stiffness",
       "jaw is stiff",
       "stiffness of jaw",
       "stiffness of the jaw",
       "lockjaw",
       "lock jaw",
       "locked jaw",
       "jaw locked",
       "trismus",
       "cannot open mouth",
       "cannot open the mouth",
       "can t open mouth",
       "unable to open mouth",
       "unable to open the mouth",
       "not able to open mouth",
       "difficulty opening mouth",
       "difficulty in opening mouth",
       "difficulty opening the mouth",
       "arching of the back",
       "arching of back",
       "arched back",
       "back arching",
       "opisthotonus",
       "opisthotonos",
       "risus sardonicus",
       "spasms of the back",
       "spasm of the back",
       "body spasms",
       "spasms of the body",
       "whole body spasms",
       "generalised spasms",
       "generalized spasms",
       "spasms",
       "spasm"
      ]
     },
     {
      "text": "Never vaccinated, or not known",
      "keywords": ["no tetanus vaccine", "never had tetanus", "tt not taken", "tetanus not given", "no tt"]
     }
    ],
    "days": [
     {"to": 2, "add": -0.2},
     {"from": 3, "to": 21, "add": 0.3},
     {"from": 30, "add": -1}
    ]
   },
   {
    "id": "cellulitis",
    "tag": "Common",
    "onlyHere": true,
    "clues": [
     {
      "text": "Redness that spreads, joint still moves",
      "keywords": ["spreading redness", "redness spreading", "red streaks"]
     },
     {
      "text": "Diabetes",
      "keywords": ["diabetes", "diabetic", "dm"]
     }
    ]
   },
   {
    "id": "flesh-eating",
    "tag": "Don't miss",
    "onlyHere": true,
    "clues": [
     {
      "text": "Pain far past the redness, crackling, very ill",
      "keywords": ["out of proportion", "crackling", "crepitus", "purple skin", "skin purple", "sepsis", "septic"]
     }
    ]
   },
   {
    "id": "anaphylaxis",
    "tag": "Don't miss",
    "onlyHere": true,
    "clues": [
     {
      "text": "Urticaria, wheeze or faint after RIG or vaccine",
      "keywords": [
       "after rig",
       "after erig",
       "after the injection",
       "after injection",
       "after vaccine",
       "after the vaccine",
       "after arv",
       "hives",
       "wheeze",
       "urticaria"
      ]
     }
    ]
   },
   {
    "id": "meningitis-encephalitis",
    "tag": "Don't miss",
    "onlyHere": true,
    "clues": [
     {
      "text": "Fever with confusion, seizures or a stiff neck",
      "keywords": ["confused", "confusion", "fits", "seizure", "stiff neck", "neck stiffness", "drowsy"]
     }
    ]
   },
   {
    "id": "weak-breathing",
    "tag": "Don't miss",
    "onlyHere": true,
    "clues": [
     {
      "text": "Weak legs going up, reflexes lost",
      "keywords": [
       "legs are weak",
       "legs weak",
       "weak legs",
       "leg weakness",
       "weakness of legs",
       "weakness of the legs",
       "weakness of both legs",
       "weakness of lower limbs",
       "weakness of both lower limbs",
       "weakness going up",
       "ascending weakness",
       "ascending paralysis",
       "weakness of limbs",
       "limb weakness",
       "weakness of all limbs",
       "difficulty swallowing",
       "difficulty in swallowing",
       "cannot swallow",
       "unable to swallow",
       "reflexes absent",
       "absent reflexes"
      ]
     }
    ]
   },
   {
    "id": "anxiety-panic",
    "tag": "Common",
    "onlyHere": true,
    "clues": [
     {
      "text": "Very frightened of rabies",
      "keywords": ["frightened", "very anxious", "anxious", "panic", "worried", "cannot sleep"]
     }
    ]
   },
   {
    "id": "unknown-biter",
    "tag": "Don't miss",
    "onlyHere": true,
    "clues": [
     {
      "text": "The biter was not seen",
      "keywords": ["not seen", "did not see", "in the dark", "not sure what", "unknown animal"]
     }
    ]
   }
  ],
  "danger": [
   {
    "id": "rabies",
    "ddx": "rabies-cat3",
    "sites": ["nibble", "broken", "mucosa", "infected", "mauled", "monkey", "wild", "before"],
    "text": "Rabies: tingling at the bite, hydrophobia, or ascending weakness, mostly at 2 to 3 months"
   },
   {
    "id": "joint",
    "ddx": "bite-deep",
    "sites": ["broken", "infected", "human", "monkey", "mauled"],
    "text": "Joint or tendon: a finger held bent, pain when someone else straightens it"
   },
   {
    "id": "blood",
    "ddx": "bite-infected",
    "sites": ["broken", "infected", "mucosa", "monkey"],
    "text": "Sepsis: fever, shaking, confused, above all with no spleen or liver disease"
   },
   {
    "id": "tetanus",
    "ddx": "tetanus",
    "sites": ["broken", "infected", "mauled", "nerve", "human", "rat", "wild", "monkey"],
    "text": "Tetanus: trismus, then spasms, 3 to 21 days after"
   },
   {
    "id": "flesh",
    "ddx": "flesh-eating",
    "sites": ["infected"],
    "named": true,
    "text": "Necrotising fasciitis: pain far past the redness, crackling skin, very ill"
   },
   {
    "id": "skull",
    "ddx": "mauling",
    "sites": ["mauled"],
    "named": true,
    "text": "Skull, eye, chest or abdomen: a deep hole under a small tear"
   },
   {
    "id": "b-virus",
    "ddx": "monkey-bite",
    "sites": ["monkey"],
    "named": true,
    "text": "B virus: blisters, fever or numbness within a month of a monkey bite"
   },
   {
    "id": "rat-fever",
    "ddx": "rat-bite",
    "sites": ["rat"],
    "named": true,
    "text": "Rat-bite fever: fever, rash and arthralgia 3 days to 3 weeks later"
   },
   {
    "id": "snake",
    "ddx": "unknown-biter",
    "sites": ["rat"],
    "named": true,
    "text": "Snake: the biter was not seen; ptosis or abdominal pain by morning"
   },
   {
    "id": "blood-borne",
    "ddx": "human-bite",
    "sites": ["human"],
    "named": true,
    "text": "HIV and hepatitis B: blood passed, in either direction"
   },
   {
    "id": "gbs",
    "ddx": "weak-breathing",
    "sites": ["nerve"],
    "named": true,
    "text": "Guillain-Barré: weak legs going up, reflexes lost; count in one breath"
   },
   {
    "id": "brain",
    "ddx": "meningitis-encephalitis",
    "sites": ["nerve"],
    "named": true,
    "text": "Encephalitis: fever, confused, seizures; some causes can be treated"
   },
   {
    "id": "reaction",
    "ddx": "anaphylaxis",
    "words": [
     "after rig",
     "after erig",
     "after the injection",
     "after injection",
     "after vaccine",
     "after the vaccine",
     "after arv"
    ],
    "text": "Anaphylaxis: urticaria, wheeze or syncope within 30 minutes of RIG"
   },
   {
    "id": "harm",
    "ddx": "human-bite",
    "text": "Abuse: an adult's teeth, marks elsewhere, or a story that does not fit"
   }
  ],
  "course": [
   {
    "from": 0,
    "sites": ["nerve"],
    "named": true,
    "text": "rabies mostly starts 2 to 3 months after the bite, from 5 days to over a year; tetanus after 3 to 21 days"
   },
   {
    "from": 0,
    "to": 3,
    "sites": ["human"],
    "named": true,
    "text": "HIV medicine helps only if started within 72 hours of the bite"
   },
   {
    "from": 3.01,
    "sites": ["human"],
    "named": true,
    "text": "past 72 hours HIV medicine no longer helps; test now and again later"
   },
   {
    "from": 0,
    "sites": ["rat"],
    "named": true,
    "text": "rat-bite fever comes 3 days to 3 weeks after the bite"
   },
   {
    "from": 0,
    "sites": ["whole"],
    "named": true,
    "text": "with whole skin there is nothing to wait for"
   },
   {
    "from": 0,
    "sites": ["infected"],
    "named": true,
    "text": "no better after 1 to 2 days of antibiotic: refer"
   },
   {
    "from": 0,
    "sites": ["before"],
    "named": true,
    "text": "wash and give the first dose today, the second on day 3; infection shows in the first 1 to 3 days"
   },
   {
    "from": 0,
    "to": 1,
    "text": "today counts most: wash and first vaccine dose, with RIG if the skin broke; infection shows in the first 1 to 3 days"
   },
   {
    "from": 1.01,
    "to": 9.99,
    "text": "late, but not too late: wash and start the vaccine today; RIG up to 7 days after the first dose"
   },
   {
    "from": 10,
    "text": "a dog or cat still well 10 days after the bite did not give rabies; if it is gone or ill, start the vaccine now"
   }
  ],
  "do": [
   {
    "text": "Undress and look: scalp under the hair, ears, neck, hands, back. Children hide a bite, and are bitten on the face and head",
    "lead": true,
    "notSites": ["whole"]
   },
   {
    "text": "Under 2 years: vaccine into the front outer thighs, not the arms",
    "maxAgeY": 1,
    "notSites": ["whole", "human", "rat", "nerve"]
   },
   {
    "text": "Head, face, neck or hand: RIG first and into the wound, even when the road is long; a deep bite on the skull: X-ray or refer",
    "notSites": ["whole", "nibble", "human", "rat", "nerve"]
   },
   {
    "text": "Alone with the animal, bitten again and again, or a story that does not fit: think of neglect or abuse"
   },
   {
    "text": "Back for a later dose: give it today at 2 places (both upper arms; under 2 years both thighs), even if it is late; do not start again. Was RIG given? It can be, up to day 7 after the first dose",
    "words": [
     "for 2nd dose",
     "for 3rd dose",
     "for 2 nd dose",
     "for 3 rd dose",
     "for second dose",
     "for third dose",
     "for next dose",
     "for the 2nd dose",
     "for the 3rd dose",
     "for the 2 nd dose",
     "for the 3 rd dose",
     "for the second dose",
     "for the third dose",
     "for the next dose",
     "for his 2nd dose",
     "for his 3rd dose",
     "for his 2 nd dose",
     "for his 3 rd dose",
     "for his second dose",
     "for his third dose",
     "for his next dose",
     "for her 2nd dose",
     "for her 3rd dose",
     "for her 2 nd dose",
     "for her 3 rd dose",
     "for her second dose",
     "for her third dose",
     "for her next dose",
     "for my 2nd dose",
     "for my 3rd dose",
     "for my 2 nd dose",
     "for my 3 rd dose",
     "for my second dose",
     "for my third dose",
     "for my next dose",
     "due for 2nd dose",
     "due for 3rd dose",
     "due for 2 nd dose",
     "due for 3 rd dose",
     "due for second dose",
     "due for third dose",
     "due for next dose",
     "arv 2nd dose",
     "arv 3rd dose",
     "arv 2 nd dose",
     "arv 3 rd dose",
     "arv second dose",
     "arv third dose",
     "arv next dose",
     "rabies vaccine 2nd dose",
     "rabies vaccine 3rd dose",
     "rabies vaccine 2 nd dose",
     "rabies vaccine 3 rd dose",
     "rabies vaccine second dose",
     "rabies vaccine third dose",
     "rabies vaccine next dose",
     "missed 2nd dose",
     "missed 3rd dose",
     "missed 2 nd dose",
     "missed 3 rd dose",
     "missed second dose",
     "missed third dose",
     "missed next dose",
     "missed the 2nd dose",
     "missed the 3rd dose",
     "missed the 2 nd dose",
     "missed the 3 rd dose",
     "missed the second dose",
     "missed the third dose",
     "missed the next dose",
     "2nd dose of arv",
     "2nd dose arv",
     "2nd arv",
     "2nd dose of rabies vaccine",
     "2nd dose rabies vaccine",
     "2nd dose of anti rabies vaccine",
     "2nd rabies vaccine",
     "3rd dose of arv",
     "3rd dose arv",
     "3rd arv",
     "3rd dose of rabies vaccine",
     "3rd dose rabies vaccine",
     "3rd dose of anti rabies vaccine",
     "3rd rabies vaccine",
     "2 nd dose of arv",
     "2 nd dose arv",
     "2 nd arv",
     "2 nd dose of rabies vaccine",
     "2 nd dose rabies vaccine",
     "2 nd dose of anti rabies vaccine",
     "2 nd rabies vaccine",
     "3 rd dose of arv",
     "3 rd dose arv",
     "3 rd arv",
     "3 rd dose of rabies vaccine",
     "3 rd dose rabies vaccine",
     "3 rd dose of anti rabies vaccine",
     "3 rd rabies vaccine",
     "second dose of arv",
     "second dose arv",
     "second arv",
     "second dose of rabies vaccine",
     "second dose rabies vaccine",
     "second dose of anti rabies vaccine",
     "second rabies vaccine",
     "third dose of arv",
     "third dose arv",
     "third arv",
     "third dose of rabies vaccine",
     "third dose rabies vaccine",
     "third dose of anti rabies vaccine",
     "third rabies vaccine",
     "next dose of arv",
     "next dose arv",
     "next arv",
     "next dose of rabies vaccine",
     "next dose rabies vaccine",
     "next dose of anti rabies vaccine",
     "next rabies vaccine",
     "missed dose",
     "missed a dose",
     "missed arv",
     "arv day 3",
     "arv day 7",
     "vaccine day 3",
     "vaccine day 7",
     "day 3 dose",
     "day 7 dose",
     "day 3 vaccine",
     "day 7 vaccine",
     "day 3 arv",
     "day 7 arv"
    ],
    "notSites": ["whole", "nerve", "before", "human", "rat"]
   },
   {
    "text": "Wash now for 15 minutes with soap and running water, even if it was done at home; then povidone-iodine or spirit",
    "lead": true,
    "notSites": ["nerve", "mauled", "whole"]
   },
   {
    "text": "Airway, neck, breathing, bleeding; then eyes, skull, chest, abdomen, limbs. Keep warm, nil by mouth, surgeon now",
    "lead": true,
    "sites": ["mauled"],
    "named": true
   },
   {
    "text": "Quiet, dim room, no draught, little touch; gloves, mask and eye cover until rabies is ruled out",
    "lead": true,
    "sites": ["nerve"],
    "named": true
   },
   {
    "text": "Look in a good light for any crack, sore or scratch. None: wash with soap, no vaccine",
    "lead": true,
    "sites": ["whole"],
    "named": true
   },
   {
    "text": "Notify at once (NEWARS). List everyone touched by the saliva: they need the vaccine",
    "sites": ["nerve"],
    "named": true,
    "unless": [
     "stiff jaw",
     "jaw stiff",
     "jaw stiffness",
     "jaw is stiff",
     "stiffness of jaw",
     "stiffness of the jaw",
     "lockjaw",
     "lock jaw",
     "locked jaw",
     "jaw locked",
     "trismus",
     "cannot open mouth",
     "cannot open the mouth",
     "can t open mouth",
     "unable to open mouth",
     "unable to open the mouth",
     "not able to open mouth",
     "difficulty opening mouth",
     "difficulty in opening mouth",
     "difficulty opening the mouth",
     "arching of the back",
     "arching of back",
     "arched back",
     "back arching",
     "opisthotonus",
     "opisthotonos",
     "risus sardonicus",
     "spasms of the back",
     "spasm of the back",
     "body spasms",
     "spasms of the body",
     "whole body spasms",
     "generalised spasms",
     "generalized spasms"
    ]
   },
   {
    "text": "A clear case of rabies stays where it is, for comfort (national guideline). In any doubt: ring the specialist",
    "sites": ["nerve"],
    "named": true,
    "unless": [
     "stiff jaw",
     "jaw stiff",
     "jaw stiffness",
     "jaw is stiff",
     "stiffness of jaw",
     "stiffness of the jaw",
     "lockjaw",
     "lock jaw",
     "locked jaw",
     "jaw locked",
     "trismus",
     "cannot open mouth",
     "cannot open the mouth",
     "can t open mouth",
     "unable to open mouth",
     "unable to open the mouth",
     "not able to open mouth",
     "difficulty opening mouth",
     "difficulty in opening mouth",
     "difficulty opening the mouth",
     "arching of the back",
     "arching of back",
     "arched back",
     "back arching",
     "opisthotonus",
     "opisthotonos",
     "risus sardonicus",
     "spasms of the back",
     "spasm of the back",
     "body spasms",
     "spasms of the body",
     "whole body spasms",
     "generalised spasms",
     "generalized spasms"
    ]
   },
   {
    "text": "Tetanus: bag and mask by the bed, TIG, clean the wound, and refer to a hospital with an ICU today",
    "sites": ["nerve"],
    "named": true,
    "words": [
     "stiff jaw",
     "jaw stiff",
     "jaw stiffness",
     "jaw is stiff",
     "stiffness of jaw",
     "stiffness of the jaw",
     "lockjaw",
     "lock jaw",
     "locked jaw",
     "jaw locked",
     "trismus",
     "cannot open mouth",
     "cannot open the mouth",
     "can t open mouth",
     "unable to open mouth",
     "unable to open the mouth",
     "not able to open mouth",
     "difficulty opening mouth",
     "difficulty in opening mouth",
     "difficulty opening the mouth",
     "arching of the back",
     "arching of back",
     "arched back",
     "back arching",
     "opisthotonus",
     "opisthotonos",
     "risus sardonicus",
     "spasms of the back",
     "spasm of the back",
     "body spasms",
     "spasms of the body",
     "whole body spasms",
     "generalised spasms",
     "generalized spasms"
    ]
   },
   {
    "text": "Look at every mark yourself: any blood or break in the skin is category III. In doubt, take the higher one",
    "notSites": ["whole", "nerve", "mauled", "broken", "mucosa", "infected", "wild", "human", "rat"]
   },
   {
    "text": "Vaccine today, then day 3 and day 7. Do not wait for the RIG, or to see what becomes of the animal",
    "notSites": ["whole", "nerve", "before", "human", "rat"],
    "to": 9.99,
    "unless": [
     "for 2nd dose",
     "for 3rd dose",
     "for 2 nd dose",
     "for 3 rd dose",
     "for second dose",
     "for third dose",
     "for next dose",
     "for the 2nd dose",
     "for the 3rd dose",
     "for the 2 nd dose",
     "for the 3 rd dose",
     "for the second dose",
     "for the third dose",
     "for the next dose",
     "for his 2nd dose",
     "for his 3rd dose",
     "for his 2 nd dose",
     "for his 3 rd dose",
     "for his second dose",
     "for his third dose",
     "for his next dose",
     "for her 2nd dose",
     "for her 3rd dose",
     "for her 2 nd dose",
     "for her 3 rd dose",
     "for her second dose",
     "for her third dose",
     "for her next dose",
     "for my 2nd dose",
     "for my 3rd dose",
     "for my 2 nd dose",
     "for my 3 rd dose",
     "for my second dose",
     "for my third dose",
     "for my next dose",
     "due for 2nd dose",
     "due for 3rd dose",
     "due for 2 nd dose",
     "due for 3 rd dose",
     "due for second dose",
     "due for third dose",
     "due for next dose",
     "arv 2nd dose",
     "arv 3rd dose",
     "arv 2 nd dose",
     "arv 3 rd dose",
     "arv second dose",
     "arv third dose",
     "arv next dose",
     "rabies vaccine 2nd dose",
     "rabies vaccine 3rd dose",
     "rabies vaccine 2 nd dose",
     "rabies vaccine 3 rd dose",
     "rabies vaccine second dose",
     "rabies vaccine third dose",
     "rabies vaccine next dose",
     "missed 2nd dose",
     "missed 3rd dose",
     "missed 2 nd dose",
     "missed 3 rd dose",
     "missed second dose",
     "missed third dose",
     "missed next dose",
     "missed the 2nd dose",
     "missed the 3rd dose",
     "missed the 2 nd dose",
     "missed the 3 rd dose",
     "missed the second dose",
     "missed the third dose",
     "missed the next dose",
     "2nd dose of arv",
     "2nd dose arv",
     "2nd arv",
     "2nd dose of rabies vaccine",
     "2nd dose rabies vaccine",
     "2nd dose of anti rabies vaccine",
     "2nd rabies vaccine",
     "3rd dose of arv",
     "3rd dose arv",
     "3rd arv",
     "3rd dose of rabies vaccine",
     "3rd dose rabies vaccine",
     "3rd dose of anti rabies vaccine",
     "3rd rabies vaccine",
     "2 nd dose of arv",
     "2 nd dose arv",
     "2 nd arv",
     "2 nd dose of rabies vaccine",
     "2 nd dose rabies vaccine",
     "2 nd dose of anti rabies vaccine",
     "2 nd rabies vaccine",
     "3 rd dose of arv",
     "3 rd dose arv",
     "3 rd arv",
     "3 rd dose of rabies vaccine",
     "3 rd dose rabies vaccine",
     "3 rd dose of anti rabies vaccine",
     "3 rd rabies vaccine",
     "second dose of arv",
     "second dose arv",
     "second arv",
     "second dose of rabies vaccine",
     "second dose rabies vaccine",
     "second dose of anti rabies vaccine",
     "second rabies vaccine",
     "third dose of arv",
     "third dose arv",
     "third arv",
     "third dose of rabies vaccine",
     "third dose rabies vaccine",
     "third dose of anti rabies vaccine",
     "third rabies vaccine",
     "next dose of arv",
     "next dose arv",
     "next arv",
     "next dose of rabies vaccine",
     "next dose rabies vaccine",
     "next dose of anti rabies vaccine",
     "next rabies vaccine",
     "missed dose",
     "missed a dose",
     "missed arv",
     "arv day 3",
     "arv day 7",
     "vaccine day 3",
     "vaccine day 7",
     "day 3 dose",
     "day 7 dose",
     "day 3 vaccine",
     "day 7 vaccine",
     "day 3 arv",
     "day 7 arv"
    ]
   },
   {
    "text": "Dog or cat seen alive and well today: no vaccine needed. Ill, dead, gone or a wild animal: vaccine today, then day 3 and day 7, even after months",
    "notSites": ["whole", "nerve", "before", "human", "rat"],
    "unless": [
     "for 2nd dose",
     "for 3rd dose",
     "for 2 nd dose",
     "for 3 rd dose",
     "for second dose",
     "for third dose",
     "for next dose",
     "for the 2nd dose",
     "for the 3rd dose",
     "for the 2 nd dose",
     "for the 3 rd dose",
     "for the second dose",
     "for the third dose",
     "for the next dose",
     "for his 2nd dose",
     "for his 3rd dose",
     "for his 2 nd dose",
     "for his 3 rd dose",
     "for his second dose",
     "for his third dose",
     "for his next dose",
     "for her 2nd dose",
     "for her 3rd dose",
     "for her 2 nd dose",
     "for her 3 rd dose",
     "for her second dose",
     "for her third dose",
     "for her next dose",
     "for my 2nd dose",
     "for my 3rd dose",
     "for my 2 nd dose",
     "for my 3 rd dose",
     "for my second dose",
     "for my third dose",
     "for my next dose",
     "due for 2nd dose",
     "due for 3rd dose",
     "due for 2 nd dose",
     "due for 3 rd dose",
     "due for second dose",
     "due for third dose",
     "due for next dose",
     "arv 2nd dose",
     "arv 3rd dose",
     "arv 2 nd dose",
     "arv 3 rd dose",
     "arv second dose",
     "arv third dose",
     "arv next dose",
     "rabies vaccine 2nd dose",
     "rabies vaccine 3rd dose",
     "rabies vaccine 2 nd dose",
     "rabies vaccine 3 rd dose",
     "rabies vaccine second dose",
     "rabies vaccine third dose",
     "rabies vaccine next dose",
     "missed 2nd dose",
     "missed 3rd dose",
     "missed 2 nd dose",
     "missed 3 rd dose",
     "missed second dose",
     "missed third dose",
     "missed next dose",
     "missed the 2nd dose",
     "missed the 3rd dose",
     "missed the 2 nd dose",
     "missed the 3 rd dose",
     "missed the second dose",
     "missed the third dose",
     "missed the next dose",
     "2nd dose of arv",
     "2nd dose arv",
     "2nd arv",
     "2nd dose of rabies vaccine",
     "2nd dose rabies vaccine",
     "2nd dose of anti rabies vaccine",
     "2nd rabies vaccine",
     "3rd dose of arv",
     "3rd dose arv",
     "3rd arv",
     "3rd dose of rabies vaccine",
     "3rd dose rabies vaccine",
     "3rd dose of anti rabies vaccine",
     "3rd rabies vaccine",
     "2 nd dose of arv",
     "2 nd dose arv",
     "2 nd arv",
     "2 nd dose of rabies vaccine",
     "2 nd dose rabies vaccine",
     "2 nd dose of anti rabies vaccine",
     "2 nd rabies vaccine",
     "3 rd dose of arv",
     "3 rd dose arv",
     "3 rd arv",
     "3 rd dose of rabies vaccine",
     "3 rd dose rabies vaccine",
     "3 rd dose of anti rabies vaccine",
     "3 rd rabies vaccine",
     "second dose of arv",
     "second dose arv",
     "second arv",
     "second dose of rabies vaccine",
     "second dose rabies vaccine",
     "second dose of anti rabies vaccine",
     "second rabies vaccine",
     "third dose of arv",
     "third dose arv",
     "third arv",
     "third dose of rabies vaccine",
     "third dose rabies vaccine",
     "third dose of anti rabies vaccine",
     "third rabies vaccine",
     "next dose of arv",
     "next dose arv",
     "next arv",
     "next dose of rabies vaccine",
     "next dose rabies vaccine",
     "next dose of anti rabies vaccine",
     "next rabies vaccine",
     "missed dose",
     "missed a dose",
     "missed arv",
     "arv day 3",
     "arv day 7",
     "vaccine day 3",
     "vaccine day 7",
     "day 3 dose",
     "day 7 dose",
     "day 3 vaccine",
     "day 7 vaccine",
     "day 3 arv",
     "day 7 arv"
    ],
    "from": 10
   },
   {
    "text": "Skin broken, or saliva in the eye or mouth: RIG into the wounds today. At a PHC: vaccine, then send to the district hospital, by day 7 at the latest",
    "notSites": ["whole", "nibble", "nerve", "before", "wild", "human", "rat"]
   },
   {
    "text": "Any bat, or a bite by a wild animal: category III. RIG into the wounds today; at a PHC: vaccine, then send to the district hospital",
    "sites": ["wild"],
    "named": true,
    "notSites": ["before", "whole"]
   },
   {
    "text": "No RIG for a scratch without blood",
    "sites": ["nibble"],
    "named": true,
    "notSites": ["wild", "before"],
    "unless": [
     "hiv",
     "plhiv",
     "on steroids",
     "on prednisolone",
     "chemotherapy",
     "transplant",
     "immunocompromised",
     "immunosuppressed",
     "low immunity",
     "weak immunity"
    ]
   },
   {
    "text": "Immunosuppression: all 3 vaccine days and RIG, for category II as well, even if vaccinated before",
    "words": [
     "hiv",
     "plhiv",
     "on steroids",
     "on prednisolone",
     "chemotherapy",
     "transplant",
     "immunocompromised",
     "immunosuppressed",
     "low immunity",
     "weak immunity"
    ],
    "notSites": ["whole", "nerve", "human", "rat"]
   },
   {
    "text": "Vaccinated before, 2 doses or more on a card: 1 dose at one place today and on day 3, no RIG",
    "sites": ["before"],
    "named": true,
    "notSites": ["human", "rat"],
    "unless": [
     "hiv",
     "plhiv",
     "on steroids",
     "on prednisolone",
     "chemotherapy",
     "transplant",
     "immunocompromised",
     "immunosuppressed",
     "low immunity",
     "weak immunity"
    ]
   },
   {
    "text": "Vaccinated: the patient or the animal? Only the patient's own doses, on a card, change the plan",
    "words": ["vaccinated", "immunised", "immunized", "vaccination"],
    "notSites": ["before", "nerve", "human", "rat"]
   },
   {
    "text": "Another animal bit as well: vaccine and RIG by that bite",
    "sites": ["human", "rat"],
    "named": true,
    "words": [
     "dog",
     "puppy",
     "pup",
     "dogs",
     "cat",
     "kitten",
     "cats",
     "monkey",
     "monkeys",
     "macaque",
     "macaques",
     "langur",
     "bat",
     "bats",
     "fox",
     "foxes",
     "jackal",
     "jackals",
     "wolf",
     "wolves",
     "mongoose",
     "wild dog",
     "wild dogs",
     "dhole",
     "wild cat",
     "wild animal",
     "wild animals",
     "leopard cat",
     "civet",
     "otter",
     "bear",
     "black bear",
     "himalayan bear",
     "leopard",
     "snow leopard",
     "tiger",
     "boar",
     "wild boar",
     "wild pig",
     "elephant",
     "bull",
     "yak",
     "buffalo",
     "gaur",
     "rhino",
     "bears",
     "elephants",
     "boars",
     "cow",
     "horse"
    ]
   },
   {
    "text": "No rabies vaccine after a rat, mouse or squirrel. Nobody saw it: treat as a snake bite, watch 24 hours",
    "sites": ["rat"],
    "named": true
   },
   {
    "text": "Fever, rash or arthralgia within 3 weeks: come back the same day",
    "sites": ["rat"],
    "named": true,
    "unless": [
     "fever",
     "febrile",
     "chills",
     "rigors",
     "shivering",
     "high temperature",
     "rash",
     "joint pain",
     "joint pains",
     "swollen glands",
     "swollen nodes",
     "ulcer at the bite",
     "bite opened again"
    ]
   },
   {
    "text": "Fever, rash or arthralgia now: rat-bite fever, leptospirosis or scrub typhus. Blood tests and treatment today",
    "sites": ["rat"],
    "named": true,
    "words": [
     "fever",
     "febrile",
     "chills",
     "rigors",
     "shivering",
     "high temperature",
     "rash",
     "joint pain",
     "joint pains",
     "swollen glands",
     "swollen nodes",
     "ulcer at the bite",
     "bite opened again"
    ]
   },
   {
    "text": "No rabies vaccine. If blood passed: HIV test for both, and ring about HIV medicine within 72 hours; hepatitis B vaccine if never had",
    "sites": ["human"],
    "named": true
   },
   {
    "text": "Knuckle cut on a tooth: look with the fist closed. It often goes into the joint",
    "sites": ["human"],
    "named": true
   },
   {
    "text": "Monkey: ask the district hospital today about medicine against B virus (see Treatment)",
    "sites": ["monkey"],
    "named": true
   },
   {
    "text": "Td if the last one was over 5 years ago; TIG as well with under 3 doses ever",
    "notSites": ["whole", "nerve"]
   },
   {
    "text": "Antibiotic for 5 days; open and wash it, draw round the redness, look again tomorrow",
    "sites": ["infected"],
    "named": true
   },
   {
    "text": "Antibiotic for 3 days: hand, foot or face, puncture, cat or human bite, immunosuppression. Not for a clean graze",
    "notSites": ["whole", "nibble", "infected", "nerve", "mauled"]
   },
   {
    "text": "Hand: each finger bends and straightens against a push? Splint it and raise it",
    "words": ["hand", "finger", "fingers", "thumb", "knuckle", "knuckles", "wrist", "palm"],
    "notSites": ["whole", "nerve"]
   },
   {
    "text": "Pregnant: the same vaccine and RIG, at the same dose",
    "pregnant": true,
    "words": ["pregnant", "gestation", "antenatal"],
    "notSites": ["whole", "nerve", "human", "rat"]
   },
   {
    "text": "Ask about the animal: ill, strange, dead, gone, bit others? Tell the livestock office",
    "notSites": ["human", "rat"]
   },
   {
    "text": "Write the dates of the next doses on a card; come back for redness, pus, fever, a stiff finger or a stiff jaw",
    "notSites": ["whole", "nerve", "mauled", "human", "rat"]
   }
  ],
  "avoid": [
   {
    "text": "If it is rabies: vaccine, RIG, or a breathing tube",
    "sites": ["nerve"],
    "named": true
   },
   {
    "text": "Noise, light, touch and draughts, which bring on the spasms",
    "sites": ["nerve"],
    "named": true
   },
   {
    "text": "Vaccine for fear alone, when the skin is whole",
    "sites": ["whole"],
    "named": true
   },
   {
    "text": "RIG for a scratch without blood",
    "sites": ["nibble"],
    "named": true,
    "notSites": ["wild"],
    "unless": [
     "hiv",
     "plhiv",
     "on steroids",
     "on prednisolone",
     "chemotherapy",
     "transplant",
     "immunocompromised",
     "immunosuppressed",
     "low immunity",
     "weak immunity"
    ]
   },
   {
    "text": "Waiting for the animal to fall ill, or for the RIG, before the first vaccine dose",
    "notSites": ["whole", "nerve", "human", "rat"]
   },
   {
    "text": "Stitches today",
    "notSites": ["whole", "nibble", "nerve", "mauled"]
   },
   {
    "text": "Herbs, butter or salt on the wound",
    "notSites": ["whole", "nerve"]
   },
   {
    "text": "Vaccine in the buttock, or the rest of the RIG into a muscle",
    "notSites": ["whole", "nibble", "nerve", "human", "rat"]
   }
  ],
  "approach": [
   {
    "title": "What is different in a child",
    "points": [
     "The vaccine is the same at every age and weight: 0.1 mL at 2 places on days 0, 3 and 7. Only the place changes: under 2 years the front outer thighs.",
     "RIG goes by weight: 40 IU/kg. A small child with many wounds: thin it 2 to 3 times with saline so that every wound gets some.",
     "Bites on the head, face and neck are commoner, and rabies comes sooner after them. No waiting.",
     "A small child's story is not sure. In doubt, take the higher category.",
     "Tetanus goes by the MCH card: pentavalent at 6, 10 and 14 weeks, DPT at 24 months, Td at about 6 and 13 years.",
     "Close a face wound only after the RIG, some hours later, loosely; ask the surgeon."
    ],
    "sources": ["rabies-bt2024", "nice-ng184", "neml2025", "guide"]
   },
   {
    "title": "The three categories",
    "points": [
     "I: fed, touched, licked on whole skin, drank the milk. No vaccine, if the story is sure.",
     "II: nibble, scratch or graze without any blood; raw meat or carcass of an animal with rabies. Wash and vaccine.",
     "III: any bite or scratch through the skin, a lick on a wound, saliva in the eye or mouth, any wild-animal bite, any bat. Wash, vaccine and RIG.",
     "In doubt between two, take the higher. In a Bhutan study only half of the answers were right, and the wrong ones were mostly too low."
    ],
    "sources": ["rabies-bt2024", "penjor2020"]
   },
   {
    "title": "The 10-day watch",
    "points": [
     "Only for a dog or cat that can be watched. Start the vaccine first.",
     "Still well 10 days after the bite: it did not give rabies.",
     "Sick, strange, dead or gone: finish the course, and tell the livestock office at once."
    ],
    "sources": ["rabies-bt2024"]
   },
   {
    "title": "Wound care",
    "points": [
     "15 minutes of soap and running water, also when the patient comes late. Then povidone-iodine or spirit.",
     "Leave it open. If the face or a gaping wound must be closed: RIG first, wait some hours, then a few loose stitches.",
     "Splint and raise a bitten hand. Look again in 1 to 2 days.",
     "No antibiotic when no blood was drawn and nothing is infected."
    ],
    "sources": ["rabies-bt2024", "nice-ng184", "murtagh-ch122"]
   },
   {
    "title": "Before going home",
    "points": [
     "A card with the dates of day 3 and day 7.",
     "Come back for redness, pus, fever, a stiff finger or a stiff jaw.",
     "Exposure to a probable rabid animal: tell the livestock office and the district health officer. Rabies in a person: NEWARS at once."
    ],
    "sources": ["rabies-bt2024", "penjor2019"]
   },
   {
    "title": "So that it does not happen again",
    "points": [
     "Never leave a small child alone with a dog, even the family's own.",
     "Teach: do not touch a dog that eats, sleeps or has pups; stand still like a tree, do not run.",
     "Tell someone at once after any bite, scratch or lick."
    ],
    "sources": ["guide"]
   }
  ],
  "alsoConsider": "Also consider: a snake or an insect when nothing was seen, a thorn or a wire scratch taken for a bite, cat-scratch disease (a big sore node weeks later), scrub typhus or leptospirosis when a fever comes later, encephalitis of another cause, and abuse.",
  "extraExam": ["general", "bite-wound", "nodes"],
  "dropExam": ["skin", "rash", "mouth-genitals", "bite-limb", "bleeding-points", "neck"],
  "likelyFrom": [0.5, 0.8],
  "testsFrom": [
   {"from": 0, "score": 1.5}
  ],
  "siteDdx": {
   "whole": [
    {"id": "rabies-cat1", "weight": 3.5},
    {"id": "rabies-cat2", "weight": 1.6},
    {"id": "rabies-cat3", "weight": 1.2},
    {"id": "anxiety-panic", "weight": 0.5},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "bite-deep", "weight": 0.3},
    {"id": "bite-infected", "weight": 0.3},
    {"id": "tetanus", "weight": 0.25},
    {"id": "rabies-illness", "weight": 0.2},
    {"id": "mauling", "weight": 0.1}
   ],
   "nibble": [
    {"id": "rabies-cat2", "weight": 3.6},
    {"id": "rabies-cat3", "weight": 2.2},
    {"id": "bite-wound", "weight": 0.9},
    {"id": "rabies-cat1", "weight": 0.8},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "bite-deep", "weight": 0.3},
    {"id": "bite-infected", "weight": 0.3},
    {"id": "tetanus", "weight": 0.25},
    {"id": "rabies-illness", "weight": 0.2},
    {"id": "mauling", "weight": 0.1}
   ],
   "broken": [
    {"id": "rabies-cat3", "weight": 3.8},
    {"id": "bite-wound", "weight": 2.9},
    {"id": "bite-deep", "weight": 1.5},
    {"id": "bite-infected", "weight": 1.2},
    {"id": "tetanus", "weight": 0.7},
    {"id": "rabies-cat2", "weight": 0.5},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "cellulitis", "weight": 0.3},
    {"id": "unknown-biter", "weight": 0.3},
    {"id": "rabies-illness", "weight": 0.2},
    {"id": "mauling", "weight": 0.1},
    {"id": "anaphylaxis", "weight": 0.15}
   ],
   "mucosa": [
    {"id": "rabies-cat3", "weight": 3.8},
    {"id": "bite-wound", "weight": 0.8},
    {"id": "rabies-cat2", "weight": 0.6},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "bite-deep", "weight": 0.3},
    {"id": "bite-infected", "weight": 0.3},
    {"id": "tetanus", "weight": 0.25},
    {"id": "rabies-illness", "weight": 0.2},
    {"id": "mauling", "weight": 0.1}
   ],
   "infected": [
    {"id": "bite-infected", "weight": 4.2},
    {"id": "rabies-cat3", "weight": 3.0},
    {"id": "bite-deep", "weight": 2.2},
    {"id": "cellulitis", "weight": 1.7},
    {"id": "flesh-eating", "weight": 0.9},
    {"id": "bite-wound", "weight": 0.8},
    {"id": "tetanus", "weight": 0.6},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "rabies-illness", "weight": 0.2},
    {"id": "mauling", "weight": 0.1}
   ],
   "mauled": [
    {"id": "mauling", "weight": 4.4},
    {"id": "rabies-cat3", "weight": 3.6},
    {"id": "bite-deep", "weight": 1.9},
    {"id": "bite-wound", "weight": 1.8},
    {"id": "tetanus", "weight": 0.8},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "bite-infected", "weight": 0.3},
    {"id": "flesh-eating", "weight": 0.3},
    {"id": "rabies-illness", "weight": 0.2}
   ],
   "nerve": [
    {"id": "rabies-illness", "weight": 3.8},
    {"id": "tetanus", "weight": 2.6},
    {"id": "rabies-cat3", "weight": 2.2},
    {"id": "weak-breathing", "weight": 1.2},
    {"id": "meningitis-encephalitis", "weight": 1.1},
    {"id": "anxiety-panic", "weight": 0.8},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "bite-deep", "weight": 0.3},
    {"id": "bite-infected", "weight": 0.3},
    {"id": "mauling", "weight": 0.1}
   ],
   "human": [
    {"id": "human-bite", "weight": 4.2},
    {"id": "rabies-cat3", "weight": 3.0},
    {"id": "bite-wound", "weight": 2.6},
    {"id": "bite-deep", "weight": 2.4},
    {"id": "rabies-cat2", "weight": 2.0},
    {"id": "bite-infected", "weight": 1.2},
    {"id": "tetanus", "weight": 0.6},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "rabies-illness", "weight": 0.2},
    {"id": "mauling", "weight": 0.1}
   ],
   "rat": [
    {"id": "rat-bite", "weight": 4.2},
    {"id": "rabies-cat3", "weight": 3.0},
    {"id": "rabies-cat2", "weight": 2.0},
    {"id": "bite-wound", "weight": 1.6},
    {"id": "bite-infected", "weight": 1.1},
    {"id": "unknown-biter", "weight": 1.0},
    {"id": "tetanus", "weight": 0.8},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "bite-deep", "weight": 0.3},
    {"id": "rabies-illness", "weight": 0.2},
    {"id": "mauling", "weight": 0.1}
   ],
   "monkey": [
    {"id": "rabies-cat3", "weight": 3.8},
    {"id": "monkey-bite", "weight": 3.4},
    {"id": "bite-wound", "weight": 2.7},
    {"id": "rabies-cat2", "weight": 1.4},
    {"id": "bite-deep", "weight": 1.0},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "bite-infected", "weight": 0.3},
    {"id": "tetanus", "weight": 0.25},
    {"id": "rabies-illness", "weight": 0.2},
    {"id": "mauling", "weight": 0.1}
   ],
   "wild": [
    {"id": "rabies-cat3", "weight": 4.0},
    {"id": "bite-wound", "weight": 2.4},
    {"id": "bite-deep", "weight": 0.8},
    {"id": "mauling", "weight": 0.6},
    {"id": "rabies-before", "weight": 0.4},
    {"id": "bite-infected", "weight": 0.3},
    {"id": "rabies-cat2", "weight": 0.3},
    {"id": "tetanus", "weight": 0.25},
    {"id": "rabies-illness", "weight": 0.2}
   ],
   "before": [
    {"id": "rabies-before", "weight": 5.0},
    {"id": "rabies-cat3", "weight": 2.4},
    {"id": "bite-wound", "weight": 2.2},
    {"id": "rabies-cat2", "weight": 1.4},
    {"id": "bite-deep", "weight": 0.3},
    {"id": "bite-infected", "weight": 0.3},
    {"id": "tetanus", "weight": 0.25},
    {"id": "rabies-illness", "weight": 0.2},
    {"id": "mauling", "weight": 0.1}
   ]
  }
 },
 "heavy-irregular-periods": {
  "title": "Heavy or irregular periods, or bleeding before the periods begin, in a girl",
  "ages": ["child"],
  "ddx": [
   {
    "id": "first-years-cycles",
    "tag": "Common",
    "clues": [
     {
      "text": "First period within 3 years",
      "keywords": ["first period", "since first period", "since menarche", "menarche", "started periods", "periods started"]
     },
     {
      "text": "Irregular, otherwise well",
      "keywords": ["irregular", "irregular periods", "well", "no pain", "every 2 weeks", "twice a month"]
     },
     {
      "text": "Heavy or long",
      "keywords": [
       "heavy",
       "heavy periods",
       "heavy bleeding",
       "soaking pads",
       "clots",
       "flooding",
       "more than 7 days",
       "long periods",
       "prolonged periods",
       "bleeding for"
      ]
     }
    ],
    "fromM": 96,
    "people": [
     {"fromM": 108, "add": 0.6}
    ],
    "said": [
     {
      "words": ["irregular", "irregular periods", "first period", "heavy periods", "period", "periods", "menses"],
      "add": 1
     },
     {
      "words": [
       "breast",
       "breasts",
       "breast bud",
       "breast buds",
       "breast development",
       "pubic hair",
       "growing fast",
       "grown fast",
       "tall for age",
       "bleeding periods not begun",
       "bleeding before periods",
       "bleeding before first period",
       "fell on",
       "fell astride",
       "straddle",
       "bicycle",
       "cycle",
       "fence",
       "fall",
       "fell"
      ],
      "add": -2.5
     }
    ]
   },
   {
    "id": "periods-not-yet",
    "tag": "Common",
    "clues": [
     {
      "text": "Never had one, otherwise well",
      "keywords": [
       "no periods yet",
       "no period yet",
       "periods not started",
       "period not started",
       "not started periods",
       "never had periods",
       "never had period",
       "no first period",
       "menarche not attained",
       "not attained menarche",
       "primary amenorrhoea",
       "primary amenorrhea"
      ]
     },
     {
      "text": "Breast buds already, or not yet",
      "keywords": [
       "breast",
       "breasts",
       "breast bud",
       "breast buds",
       "breast development",
       "pubic hair",
       "growing fast",
       "grown fast",
       "tall for age"
      ]
     }
    ],
    "fromM": 96,
    "said": [
     {
      "words": [
       "no periods yet",
       "no period yet",
       "periods not started",
       "period not started",
       "not started periods",
       "never had periods",
       "never had period",
       "no first period",
       "menarche not attained",
       "not attained menarche",
       "primary amenorrhoea",
       "primary amenorrhea"
      ],
      "add": 3,
      "unless": ["bleeding", "blood", "spotting", "bleeds"]
     }
    ]
   },
   {
    "id": "bleeding-disorder",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Heavy since menarche",
      "keywords": [
       "since first period",
       "since menarche",
       "every period heavy",
       "always heavy",
       "heavy",
       "heavy periods",
       "heavy bleeding",
       "soaking pads",
       "clots",
       "flooding",
       "more than 7 days",
       "long periods",
       "prolonged periods",
       "bleeding for"
      ]
     },
     {
      "text": "Bruises, nose or gum bleeding",
      "keywords": [
       "nose bleed",
       "nose bleeds",
       "bleeding gums",
       "gum bleeding",
       "bruises",
       "bruising",
       "easy bruising",
       "petechiae",
       "purple spots"
      ]
     },
     {
      "text": "Someone in the family bleeds",
      "keywords": [
       "family bleeding",
       "mother bleeds",
       "sister bleeds",
       "brother haemophilia",
       "haemophilia",
       "hemophilia",
       "bled after tooth",
       "bled after tooth extraction",
       "bled after injury"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "nose bleed",
       "nose bleeds",
       "bleeding gums",
       "gum bleeding",
       "bruises",
       "bruising",
       "easy bruising",
       "petechiae",
       "purple spots",
       "since first period",
       "since menarche",
       "haemophilia",
       "hemophilia",
       "bled after tooth",
       "bled after tooth extraction"
      ],
      "add": 2.4
     }
    ]
   },
   {
    "id": "anaemia",
    "tag": "Common",
    "clues": [
     {
      "text": "Pale, tired, breathless",
      "keywords": ["faint", "fainted", "dizzy", "very pale", "pale", "pallor", "breathless", "tired", "weak"]
     },
     {
      "text": "Hb low",
      "keywords": ["hb low", "low hb", "hb 6", "hb 7", "hb 8", "hb 9", "anaemia", "anaemic"]
     }
    ],
    "said": [
     {
      "words": ["faint", "fainted", "dizzy", "very pale", "pale", "pallor", "breathless", "low hb", "anaemia", "tired"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "early-puberty",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Breasts or hair before 8",
      "keywords": [
       "breast",
       "breasts",
       "breast bud",
       "breast buds",
       "breast development",
       "pubic hair",
       "growing fast",
       "grown fast",
       "tall for age"
      ]
     },
     {
      "text": "Bleeds like a period",
      "keywords": ["period", "periods", "monthly", "bleeding"]
     },
     {
      "text": "Headache, poor vision, seizures",
      "keywords": ["headache", "poor vision", "blurred vision", "fits", "seizure"]
     }
    ],
    "toM": 96,
    "people": [
     {"toM": 95, "add": 0.8}
    ],
    "said": [
     {
      "words": [
       "breast",
       "breasts",
       "breast bud",
       "breast buds",
       "breast development",
       "pubic hair",
       "growing fast",
       "grown fast",
       "tall for age",
       "monthly",
       "every month"
      ],
      "add": 1.8
     }
    ]
   },
   {
    "id": "forgotten-tampon",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Foul smell, discharge",
      "keywords": [
       "foul smelling",
       "foul smell",
       "bad smell",
       "foul",
       "smelly",
       "offensive",
       "smells bad",
       "fishy smell",
       "discharge"
      ]
     },
     {
      "text": "Put something in",
      "keywords": [
       "foreign body",
       "bead",
       "toilet paper",
       "tissue paper",
       "put something",
       "inserted",
       "something inside",
       "something left inside",
       "toy",
       "seed",
       "cotton"
      ]
     },
     {
      "text": "Comes back",
      "keywords": ["comes back", "recurrent", "again and again", "not better", "on and off"]
     }
    ],
    "people": [
     {"fromM": 18, "toM": 108, "add": 0.5}
    ],
    "said": [
     {
      "words": [
       "foul smelling",
       "foul smell",
       "bad smell",
       "foul",
       "smelly",
       "offensive",
       "smells bad",
       "fishy smell",
       "foreign body",
       "bead",
       "toilet paper",
       "tissue paper",
       "put something",
       "inserted",
       "something inside",
       "something left inside",
       "toy",
       "seed",
       "cotton",
       "discharge"
      ],
      "add": 1.8
     }
    ]
   },
   {
    "id": "straddle-injury",
    "tag": "Common",
    "clues": [
     {
      "text": "Fell astride",
      "keywords": ["fell on", "fell astride", "straddle", "bicycle", "cycle", "fence", "fall", "fell"]
     },
     {
      "text": "Bruise, pain",
      "keywords": ["bruise", "swelling", "pain"]
     }
    ],
    "fromM": 18,
    "said": [
     {
      "words": ["fell on", "fell astride", "straddle", "bicycle", "cycle", "fence", "fall", "fell"],
      "add": 2.8
     }
    ]
   },
   {
    "id": "sexual-assault",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "She says so, or somebody saw it",
      "keywords": [
       "touched",
       "abuse",
       "abused",
       "sexual abuse",
       "assault",
       "bleeding from vagina",
       "sexually",
       "raped",
       "rape",
       "molested",
       "someone touched",
       "touched by",
       "uncle",
       "hurt by"
      ]
     },
     {
      "text": "Fear, changed behaviour, pain on sitting",
      "keywords": [
       "afraid",
       "fearful",
       "behaviour change",
       "changed behaviour",
       "nightmares",
       "withdrawn",
       "pain on sitting",
       "bed wetting"
      ]
     },
     {
      "text": "A tear, sores or a bruise",
      "keywords": ["tear", "sores", "bruise", "bruises", "injury"]
     }
    ],
    "said": [
     {
      "words": [
       "touched",
       "abuse",
       "abused",
       "sexual abuse",
       "assault",
       "bleeding from vagina",
       "sexually",
       "raped",
       "rape",
       "molested",
       "someone touched",
       "touched by",
       "uncle",
       "hurt by"
      ],
      "add": 4
     },
     {
      "words": ["tear", "withdrawn", "behaviour change", "afraid"],
      "add": 1
     }
    ]
   },
   {
    "id": "early-pregnancy",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Missed period, sickness, sore breasts",
      "keywords": ["missed period", "missed periods", "late period", "vomiting", "nausea", "sore breasts"]
     },
     {
      "text": "Test positive, or abdomen growing",
      "keywords": ["pregnant", "upt positive", "pregnancy test positive", "abdomen growing", "belly growing"]
     }
    ],
    "fromM": 96,
    "people": [
     {"toM": 119, "add": -0.4}
    ],
    "said": [
     {
      "words": ["pregnant", "upt positive", "pregnancy test positive", "positive pregnancy test", "positive upt"],
      "add": 3
     },
     {
      "words": ["missed period", "missed periods", "late period"],
      "add": 1
     }
    ]
   },
   {
    "id": "ectopic-pregnancy",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pain low in the abdomen, or one-sided",
      "keywords": ["lower abdominal pain", "low abdominal pain", "one sided pain", "pelvic pain", "shoulder pain"]
     },
     {
      "text": "Syncope, after a missed period",
      "keywords": ["faint", "fainted", "pregnant", "upt positive"]
     }
    ],
    "fromM": 108,
    "said": [
     {
      "words": ["pregnant", "upt positive", "shoulder pain"],
      "add": 1
     }
    ]
   },
   {
    "id": "urethral-prolapse",
    "tag": "Common",
    "clues": [
     {
      "text": "Spots of blood, no pain",
      "keywords": ["spots of blood", "spotting", "painless", "no pain", "blood in pants", "blood in underwear"]
     },
     {
      "text": "A red ring or lump",
      "keywords": ["red lump", "red ring", "lump", "mass"]
     }
    ],
    "fromM": 24,
    "toM": 120,
    "said": [
     {
      "words": ["red lump", "red ring", "lump", "mass"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "bleeding-rash",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Purpura or bruises, otherwise well",
      "keywords": [
       "nose bleed",
       "nose bleeds",
       "bleeding gums",
       "gum bleeding",
       "bruises",
       "bruising",
       "easy bruising",
       "petechiae",
       "purple spots"
      ]
     },
     {
      "text": "A viral URTI some weeks before",
      "keywords": ["cold", "cough", "viral", "weeks back"]
     }
    ],
    "said": [
     {
      "words": ["petechiae", "purple spots", "purple rash", "bruises", "bruising"],
      "add": 1.6
     }
    ]
   },
   {
    "id": "leukaemia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bruises, pale, fever for weeks, bone pain",
      "keywords": [
       "nose bleed",
       "nose bleeds",
       "bleeding gums",
       "gum bleeding",
       "bruises",
       "bruising",
       "easy bruising",
       "petechiae",
       "purple spots",
       "bone pain",
       "weight loss",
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
      "words": [
       "bone pain",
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
    "id": "dengue",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever with sudden bleeding, the south",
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
       "body ache",
       "headache",
       "retro orbital pain",
       "phuentsholing",
       "gelephu",
       "samtse",
       "samdrup jongkhar"
      ]
     }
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
      "add": 1.6
     }
    ]
   },
   {
    "id": "period-pain",
    "tag": "Common",
    "clues": [
     {
      "text": "Cramps in the first days",
      "keywords": ["cramps", "pain during periods", "painful periods", "abdominal pain", "lower abdominal pain"]
     }
    ],
    "fromM": 108,
    "said": [
     {
      "words": ["cramps", "painful periods", "pain during periods"],
      "add": 1
     }
    ]
   },
   {
    "id": "hypothyroidism",
    "tag": "Common",
    "clues": [
     {
      "text": "Short, cold, constipated, slow",
      "keywords": [
       "short",
       "not growing",
       "cold intolerance",
       "constipation",
       "constipated",
       "slow",
       "gaining weight",
       "dry skin"
      ]
     },
     {
      "text": "Swelling in the neck",
      "keywords": ["goitre", "goiter", "neck swelling"]
     }
    ],
    "fromM": 60,
    "said": [
     {
      "words": ["goitre", "goiter", "neck swelling", "cold intolerance", "not growing"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "strep-vulva",
    "tag": "Common",
    "clues": [
     {
      "text": "Bright red, pus, after a sore throat",
      "keywords": ["pus", "bright red", "sore throat", "yellow discharge"]
     }
    ],
    "fromM": 18,
    "said": [
     {
      "words": ["pus", "bright red", "yellow discharge"],
      "add": 1.2
     }
    ]
   },
   {
    "id": "vaginitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Itch, soreness, soap",
      "keywords": ["itching", "itchy", "sore", "soreness", "burning", "soap", "bubble bath"]
     }
    ],
    "said": [
     {
      "words": ["itching", "itchy", "soreness", "burning"],
      "add": 1
     }
    ]
   },
   {
    "id": "lichen-sclerosus",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "White, thin skin, itch for months",
      "keywords": ["white skin", "white patch", "white patches"]
     }
    ],
    "fromM": 24,
    "said": [
     {
      "words": ["white skin", "white patch", "white patches"],
      "add": 2.4
     }
    ]
   },
   {
    "id": "uti",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Burning, haematuria taken for a period",
      "keywords": ["burning micturition", "burning urine", "pain on passing urine", "blood in urine", "red urine", "frequency"]
     }
    ],
    "said": [
     {
      "words": ["burning micturition", "burning urine", "blood in urine", "red urine", "pain on passing urine"],
      "add": 1.8
     }
    ]
   },
   {
    "id": "ovarian-cyst-torsion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Sudden one-sided pain with vomiting",
      "keywords": ["sudden pain", "one sided pain", "severe pain", "vomiting"]
     }
    ],
    "fromM": 84
   }
  ],
  "danger": [
   {
    "id": "flood",
    "ddx": "first-years-cycles",
    "text": "Flooding: a pad an hour, syncope, tachycardia, Hb under 10"
   },
   {
    "id": "clot",
    "ddx": "bleeding-disorder",
    "text": "Bleeding disorder, thrombocytopenia, leukaemia: heavy since menarche, bruises, nose or gum bleeding"
   },
   {
    "id": "preg",
    "ddx": "early-pregnancy",
    "text": "Pregnancy, also ectopic: late period, sickness, lower abdominal pain. Under 13 it means abuse"
   },
   {
    "id": "harm",
    "ddx": "sexual-assault",
    "text": "Abuse: she says so, a tear, fear, or a story that does not fit"
   },
   {"id": "puberty", "ddx": "early-puberty", "text": "Early puberty: breasts, hair or bleeding before 8 years"},
   {"id": "object", "ddx": "forgotten-tampon", "text": "Something inside: foul, blood-stained, comes back"}
  ],
  "course": [
   {
    "from": 0,
    "text": "menarche comes 2 to 3 years after the breast buds, mostly at 11 to 14 years; cycles of 21 to 45 days are normal for the first 3 years"
   }
  ],
  "do": [
   {"text": "See her with a woman she trusts, then a moment alone; explain each step", "lead": true},
   {"text": "Have her periods begun? Breast buds? No to both and she bleeds: it is never a period", "lead": true},
   {"text": "Pulse, BP, pale, bruises; height and weight on the chart", "lead": true},
   {"text": "Hb and CBC when it is heavy; pregnancy test in every girl with breast buds", "lead": true},
   {"text": "How many days, how many pads, clots, missed school; heavy since the first one?"},
   {
    "text": "Look at the outside only, on the lap or lying: injury, a red ring, an object, white skin. No speculum, no finger"
   },
   {"text": "Not yet 8 with breasts or bleeding: X-ray of the left hand, TSH, refer"}
  ],
  "avoid": "A speculum or a finger inside; hormones before the blood is taken; ibuprofen when she bruises; asking about abuse in front of the family",
  "approach": [
   {
    "title": "First: has she reached menarche?",
    "points": [
     "Yes, within 3 years: mostly cycles that have not settled. Treat the Hb and the heavy days.",
     "Yes, and heavy since the very first one: look for a bleeding disorder, 1 in 5 of those with very heavy periods.",
     "No, and under 8 with breasts or hair: early puberty.",
     "No, and no breasts: injury, an object, a red ring at the urethra, infection, white skin, abuse, rarely a tumour."
    ],
    "sources": ["guide"]
   },
   {
    "title": "Admit when",
    "points": [
     "Syncope, tachycardia, hypotension, a pad an hour, or Hb under 10 g/dL",
     "Bleeding with a positive pregnancy test",
     "She is not safe at home"
    ],
    "sources": ["guide"]
   },
   {
    "title": "Before going home",
    "points": [
     "Pads, and how to use them; school may go on",
     "A diary: days, pads, pain",
     "Iron for 3 months after the Hb is normal; back in 3 months"
    ],
    "sources": ["guide", "stg2024"]
   }
  ],
  "alsoConsider": "Also consider: a tumour of the vagina or ovary (a lump like grapes, an enlarging abdomen: refer this week), hormone tablets or creams eaten or used at home, cycles without ovulation (PCOS, later), an imperforate hymen (12 years, monthly abdominal pain, no period), blood from the rectum, and liver or renal failure.",
  "moreWords": [
   "bleeding before periods",
   "bleeding before first period",
   "bleeding periods not begun",
   "blood in pants",
   "blood in underwear",
   "periods at young age",
   "early periods",
   "early period",
   "period at 7 years",
   "period at 8 years"
  ],
  "extraExam": ["general", "skin", "abdomen", "breasts", "vulva", "growth", "neck"],
  "dropExam": ["speculum", "bimanual"],
  "noButton": ["pregnant", "contraceptive"],
  "siteLabels": {"between": "Bleeds, but periods have not begun|bleeding periods not begun"},
  "siteDdx": {
   "heavy": [
    {"id": "first-years-cycles", "weight": 3.0},
    {"id": "bleeding-disorder", "weight": 2.2},
    {"id": "anaemia", "weight": 1.4},
    {"id": "early-pregnancy", "weight": 0.7},
    {"id": "bleeding-rash", "weight": 0.8},
    {"id": "hypothyroidism", "weight": 0.6},
    {"id": "leukaemia", "weight": 0.4},
    {"id": "dengue", "weight": 0.4},
    {"id": "sexual-assault", "weight": 0.4}
   ],
   "irregular": [
    {"id": "first-years-cycles", "weight": 3.4},
    {"id": "hypothyroidism", "weight": 0.9},
    {"id": "early-pregnancy", "weight": 0.9},
    {"id": "bleeding-disorder", "weight": 0.7},
    {"id": "anaemia", "weight": 0.6},
    {"id": "sexual-assault", "weight": 0.4},
    {"id": "early-puberty", "weight": 0.4}
   ],
   "between": [
    {"id": "early-puberty", "weight": 1.8},
    {"id": "forgotten-tampon", "weight": 1.9},
    {"id": "straddle-injury", "weight": 1.6},
    {"id": "sexual-assault", "weight": 1.6},
    {"id": "urethral-prolapse", "weight": 1.4},
    {"id": "strep-vulva", "weight": 0.9},
    {"id": "vaginitis", "weight": 0.8},
    {"id": "lichen-sclerosus", "weight": 0.7},
    {"id": "uti", "weight": 0.6},
    {"id": "bleeding-rash", "weight": 0.6},
    {"id": "first-years-cycles", "weight": 0.8}
   ],
   "missed": [
    {"id": "early-pregnancy", "weight": 2.4},
    {"id": "first-years-cycles", "weight": 2.6},
    {"id": "periods-not-yet", "weight": 0.8},
    {"id": "hypothyroidism", "weight": 0.9},
    {"id": "sexual-assault", "weight": 0.8},
    {"id": "ectopic-pregnancy", "weight": 0.9}
   ],
   "pregnant": [
    {"id": "early-pregnancy", "weight": 4.0},
    {"id": "ectopic-pregnancy", "weight": 2.4},
    {"id": "sexual-assault", "weight": 2.6}
   ],
   "contraceptive": [
    {"id": "first-years-cycles", "weight": 1.8},
    {"id": "sexual-assault", "weight": 1.8},
    {"id": "early-pregnancy", "weight": 1.6}
   ],
   "painful": [
    {"id": "first-years-cycles", "weight": 2.0},
    {"id": "period-pain", "weight": 2.4},
    {"id": "bleeding-disorder", "weight": 1.2},
    {"id": "ectopic-pregnancy", "weight": 0.8},
    {"id": "early-pregnancy", "weight": 0.8},
    {"id": "ovarian-cyst-torsion", "weight": 0.8},
    {"id": "anaemia", "weight": 0.8},
    {"id": "uti", "weight": 0.4}
   ],
   "flooding": [
    {"id": "first-years-cycles", "weight": 2.6},
    {"id": "bleeding-disorder", "weight": 2.4},
    {"id": "early-pregnancy", "weight": 1.6},
    {"id": "ectopic-pregnancy", "weight": 1.2},
    {"id": "anaemia", "weight": 1.6},
    {"id": "straddle-injury", "weight": 0.7},
    {"id": "bleeding-rash", "weight": 0.9},
    {"id": "leukaemia", "weight": 0.5},
    {"id": "dengue", "weight": 0.5},
    {"id": "sexual-assault", "weight": 0.6}
   ],
   "later": [
    {"id": "early-pregnancy", "weight": 4.0},
    {"id": "sexual-assault", "weight": 2.6}
   ],
   "birth": [
    {"id": "early-pregnancy", "weight": 3.4},
    {"id": "sexual-assault", "weight": 2.6},
    {"id": "anaemia", "weight": 1.0}
   ],
   "loss": [
    {"id": "early-pregnancy", "weight": 4.0},
    {"id": "ectopic-pregnancy", "weight": 1.4},
    {"id": "sexual-assault", "weight": 2.6},
    {"id": "anaemia", "weight": 0.8}
   ],
   "bled": [
    {"id": "first-years-cycles", "weight": 1.8},
    {"id": "forgotten-tampon", "weight": 1.3},
    {"id": "early-puberty", "weight": 1.2},
    {"id": "straddle-injury", "weight": 1.1},
    {"id": "sexual-assault", "weight": 1.1},
    {"id": "bleeding-disorder", "weight": 1.0},
    {"id": "urethral-prolapse", "weight": 0.9},
    {"id": "early-pregnancy", "weight": 0.7},
    {"id": "strep-vulva", "weight": 0.5},
    {"id": "vaginitis", "weight": 0.5},
    {"id": "uti", "weight": 0.4},
    {"id": "bleeding-rash", "weight": 0.5}
   ],
   "late-bleed": [
    {"id": "early-pregnancy", "weight": 3.0},
    {"id": "first-years-cycles", "weight": 2.2},
    {"id": "ectopic-pregnancy", "weight": 2.0},
    {"id": "sexual-assault", "weight": 0.9}
   ],
   "heavy-irregular": [
    {"id": "first-years-cycles", "weight": 3.4},
    {"id": "bleeding-disorder", "weight": 1.9},
    {"id": "anaemia", "weight": 1.3},
    {"id": "hypothyroidism", "weight": 0.9},
    {"id": "early-pregnancy", "weight": 0.9},
    {"id": "bleeding-rash", "weight": 0.5},
    {"id": "leukaemia", "weight": 0.3},
    {"id": "sexual-assault", "weight": 0.4}
   ]
  }
 },
 "nose": {
  "title": "Cold, blocked nose or epistaxis in a child",
  "ages": ["child"],
  "ddx": [
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Under 10 days, plays and drinks",
      "keywords": ["playing", "plays", "active", "drinking well", "feeding well", "getting better", "improving"]
     },
     {
      "text": "Mild fever, cough, sore throat",
      "keywords": [
       "sore throat",
       "cough",
       "mild cough",
       "low grade fever",
       "mild fever",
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
      "text": "Others at home or school with a viral URTI",
      "keywords": [
       "others at home",
       "sibling has cold",
       "brother has cold",
       "sister has cold",
       "mother has cold",
       "classmates",
       "school"
      ]
     }
    ],
    "days": [
     {"to": 9.9, "add": 0.9},
     {"from": 21, "add": -2}
    ],
    "said": [
     {
      "words": [
       "cold",
       "colds",
       "a cold",
       "common cold",
       "common colds",
       "commom cold",
       "comon cold",
       "head cold",
       "severe cold",
       "bad cold",
       "having cold",
       "has cold",
       "having a cold",
       "has a cold",
       "had cold",
       "caught cold",
       "caught a cold",
       "catching cold",
       "catches cold",
       "catches cold often"
      ],
      "add": 0.5
     },
     {
      "words": [
       "after injury",
       "after trauma",
       "after fall",
       "after a fall",
       "after falling",
       "fell",
       "fall",
       "fell down",
       "fell on face",
       "hit",
       "got hit",
       "was hit",
       "hit by",
       "hit by ball",
       "hit by a ball",
       "punched",
       "punch",
       "punched on nose",
       "slapped",
       "assault",
       "assaulted",
       "beaten",
       "kicked",
       "kicked by",
       "fight",
       "rta",
       "road traffic accident",
       "accident",
       "motor accident",
       "bike accident",
       "trauma",
       "traumatic",
       "injury",
       "injured",
       "blow to",
       "blow to the nose",
       "blow to face",
       "blow on the nose",
       "struck",
       "bumped",
       "hurt nose",
       "hurt his nose",
       "hurt her nose",
       "injury to nose",
       "injury to the nose",
       "injury on nose",
       "injury on the nose",
       "injury of nose",
       "injury of the nose",
       "injury over nose",
       "injury over the nose",
       "injury nose",
       "trauma to nose",
       "trauma to the nose",
       "trauma on nose",
       "trauma on the nose",
       "trauma of nose",
       "trauma of the nose",
       "trauma over nose",
       "trauma over the nose",
       "trauma nose",
       "blow to nose",
       "blow to the nose",
       "blow on nose",
       "blow on the nose",
       "blow of nose",
       "blow of the nose",
       "blow over nose",
       "blow over the nose",
       "blow nose",
       "hit to nose",
       "hit to the nose",
       "hit on nose",
       "hit on the nose",
       "hit of nose",
       "hit of the nose",
       "hit over nose",
       "hit over the nose",
       "hit nose",
       "punch to nose",
       "punch to the nose",
       "punch on nose",
       "punch on the nose",
       "punch of nose",
       "punch of the nose",
       "punch over nose",
       "punch over the nose",
       "punch nose",
       "injury over to nose",
       "injury over to the nose",
       "injury over on nose",
       "injury over on the nose",
       "injury over of nose",
       "injury over of the nose",
       "injury over over nose",
       "injury over over the nose",
       "injury over nose",
       "blunt injury to nose",
       "blunt injury to the nose",
       "blunt injury on nose",
       "blunt injury on the nose",
       "blunt injury of nose",
       "blunt injury of the nose",
       "blunt injury over nose",
       "blunt injury over the nose",
       "blunt injury nose",
       "blunt trauma to nose",
       "blunt trauma to the nose",
       "blunt trauma on nose",
       "blunt trauma on the nose",
       "blunt trauma of nose",
       "blunt trauma of the nose",
       "blunt trauma over nose",
       "blunt trauma over the nose",
       "blunt trauma nose",
       "nose injury",
       "nasal injury",
       "nasal trauma",
       "nose trauma",
       "injured nose",
       "nose injured",
       "hurt nose",
       "hurt his nose",
       "hurt her nose",
       "nasal fracture",
       "nose fracture",
       "fracture nose",
       "fracture of nose",
       "fractured nose",
       "broken nose",
       "nose broken",
       "nasal bone fracture",
       "fracture nasal bone",
       "fracture of nasal bone",
       "nasal bone injury",
       "fell on nose",
       "fell on his nose",
       "fell on her nose",
       "fell on the nose",
       "punched on nose",
       "punched on the nose",
       "punched in nose",
       "punched in the nose",
       "hit on nose",
       "hit on the nose",
       "hit his nose",
       "hit her nose",
       "hit nose",
       "hit by ball on nose",
       "hit by a ball on nose",
       "hit by ball on the nose",
       "hit by a ball on the nose",
       "ball hit nose",
       "ball hit the nose",
       "ball hit his nose",
       "kicked on nose",
       "kicked on the nose",
       "deformed nose",
       "deformity of nose",
       "nose deformity",
       "crooked nose",
       "crooked nose after injury",
       "crooked nose after a punch",
       "nose crooked",
       "cut on nose",
       "cut on the nose",
       "laceration nose",
       "laceration of nose",
       "laceration on nose",
       "wound on nose",
       "nose wound",
       "swollen nose after",
       "septal haematoma",
       "septal hematoma",
       "septal abscess"
      ],
      "add": -2.4
     }
    ]
   },
   {
    "id": "allergic-rhinitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Sneezing bouts, itchy nose or eyes",
      "keywords": [
       "itchy nose",
       "itching nose",
       "nose itching",
       "nose itchy",
       "nose itch",
       "itching of nose",
       "itching of the nose",
       "itching in nose",
       "itching in the nose",
       "itch in the nose",
       "itchy nose and eyes",
       "itchy eyes and nose",
       "nasal itching",
       "nasal itch",
       "sneezing",
       "itchy eyes",
       "rubs nose",
       "rubbing nose"
      ]
     },
     {
      "text": "Asthma, eczema or allergy in the family",
      "keywords": [
       "asthma",
       "asthmatic",
       "known asthma",
       "eczema",
       "atopy",
       "atopic",
       "mother has asthma",
       "father has asthma",
       "asthma",
       "eczema",
       "allergy in the family",
       "itchy eyes",
       "watery eyes",
       "red itchy eyes",
       "sneezing"
      ]
     },
     {
      "text": "Dust, animals, a season, mornings",
      "keywords": [
       "dust",
       "to dust",
       "dusty",
       "sweeping",
       "while sweeping",
       "pollen",
       "spring",
       "in spring",
       "blue pine",
       "seasonal",
       "every spring",
       "every year",
       "every winter",
       "cat at home",
       "dog at home",
       "pets",
       "damp room",
       "mould",
       "bedding",
       "woollen",
       "early morning",
       "every morning",
       "in the morning",
       "mornings",
       "every winter",
       "every spring",
       "seasonal",
       "on and off",
       "recurrent"
      ]
     }
    ],
    "days": [
     {"to": 6, "add": -0.6},
     {"from": 21, "add": 1}
    ],
    "people": [
     {"toM": 24, "add": -1.4},
     {"fromM": 60, "add": 0.4}
    ],
    "said": [
     {
      "words": [
       "allergic rhinitis",
       "allergic nose",
       "nose allergy",
       "nasal allergy",
       "allergy of nose",
       "hay fever",
       "hayfever",
       "pollen allergy",
       "dust allergy",
       "allergy to dust",
       "allergic to dust",
       "cold allergy",
       "allergic cold",
       "seasonal rhinitis",
       "seasonal allergy",
       "perennial rhinitis",
       "allergic sneezing",
       "allergic rhinosinusitis",
       "allergic coryza"
      ],
      "add": 0.7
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
      "add": -1
     },
     {
      "words": [
       "after injury",
       "after trauma",
       "after fall",
       "after a fall",
       "after falling",
       "fell",
       "fall",
       "fell down",
       "fell on face",
       "hit",
       "got hit",
       "was hit",
       "hit by",
       "hit by ball",
       "hit by a ball",
       "punched",
       "punch",
       "punched on nose",
       "slapped",
       "assault",
       "assaulted",
       "beaten",
       "kicked",
       "kicked by",
       "fight",
       "rta",
       "road traffic accident",
       "accident",
       "motor accident",
       "bike accident",
       "trauma",
       "traumatic",
       "injury",
       "injured",
       "blow to",
       "blow to the nose",
       "blow to face",
       "blow on the nose",
       "struck",
       "bumped",
       "hurt nose",
       "hurt his nose",
       "hurt her nose",
       "injury to nose",
       "injury to the nose",
       "injury on nose",
       "injury on the nose",
       "injury of nose",
       "injury of the nose",
       "injury over nose",
       "injury over the nose",
       "injury nose",
       "trauma to nose",
       "trauma to the nose",
       "trauma on nose",
       "trauma on the nose",
       "trauma of nose",
       "trauma of the nose",
       "trauma over nose",
       "trauma over the nose",
       "trauma nose",
       "blow to nose",
       "blow to the nose",
       "blow on nose",
       "blow on the nose",
       "blow of nose",
       "blow of the nose",
       "blow over nose",
       "blow over the nose",
       "blow nose",
       "hit to nose",
       "hit to the nose",
       "hit on nose",
       "hit on the nose",
       "hit of nose",
       "hit of the nose",
       "hit over nose",
       "hit over the nose",
       "hit nose",
       "punch to nose",
       "punch to the nose",
       "punch on nose",
       "punch on the nose",
       "punch of nose",
       "punch of the nose",
       "punch over nose",
       "punch over the nose",
       "punch nose",
       "injury over to nose",
       "injury over to the nose",
       "injury over on nose",
       "injury over on the nose",
       "injury over of nose",
       "injury over of the nose",
       "injury over over nose",
       "injury over over the nose",
       "injury over nose",
       "blunt injury to nose",
       "blunt injury to the nose",
       "blunt injury on nose",
       "blunt injury on the nose",
       "blunt injury of nose",
       "blunt injury of the nose",
       "blunt injury over nose",
       "blunt injury over the nose",
       "blunt injury nose",
       "blunt trauma to nose",
       "blunt trauma to the nose",
       "blunt trauma on nose",
       "blunt trauma on the nose",
       "blunt trauma of nose",
       "blunt trauma of the nose",
       "blunt trauma over nose",
       "blunt trauma over the nose",
       "blunt trauma nose",
       "nose injury",
       "nasal injury",
       "nasal trauma",
       "nose trauma",
       "injured nose",
       "nose injured",
       "hurt nose",
       "hurt his nose",
       "hurt her nose",
       "nasal fracture",
       "nose fracture",
       "fracture nose",
       "fracture of nose",
       "fractured nose",
       "broken nose",
       "nose broken",
       "nasal bone fracture",
       "fracture nasal bone",
       "fracture of nasal bone",
       "nasal bone injury",
       "fell on nose",
       "fell on his nose",
       "fell on her nose",
       "fell on the nose",
       "punched on nose",
       "punched on the nose",
       "punched in nose",
       "punched in the nose",
       "hit on nose",
       "hit on the nose",
       "hit his nose",
       "hit her nose",
       "hit nose",
       "hit by ball on nose",
       "hit by a ball on nose",
       "hit by ball on the nose",
       "hit by a ball on the nose",
       "ball hit nose",
       "ball hit the nose",
       "ball hit his nose",
       "kicked on nose",
       "kicked on the nose",
       "deformed nose",
       "deformity of nose",
       "nose deformity",
       "crooked nose",
       "crooked nose after injury",
       "crooked nose after a punch",
       "nose crooked",
       "cut on nose",
       "cut on the nose",
       "laceration nose",
       "laceration of nose",
       "laceration on nose",
       "wound on nose",
       "nose wound",
       "swollen nose after",
       "septal haematoma",
       "septal hematoma",
       "septal abscess"
      ],
      "add": -1.5
     }
    ]
   },
   {
    "id": "adenoids",
    "tag": "Common",
    "clues": [
     {
      "text": "Snores, sleeps with the mouth open",
      "keywords": [
       "snoring",
       "snores",
       "snores at night",
       "mouth breathing",
       "breathes through mouth",
       "sleeps with mouth open",
       "open mouth",
       "pauses in breathing",
       "stops breathing in sleep",
       "apnoea",
       "apnea",
       "restless sleep",
       "bed wetting",
       "nasal voice"
      ]
     },
     {
      "text": "Ears again and again, or hears less",
      "keywords": ["recurrent ear infection", "ear discharge", "hearing loss", "not hearing well", "ear pain", "glue ear"]
     },
     {
      "text": "Restless, slow at school, grows poorly",
      "keywords": ["poor growth", "not gaining weight", "poor school performance", "hyperactive", "restless", "tired"]
     }
    ],
    "days": [
     {"to": 13, "add": -0.8},
     {"from": 60, "add": 0.8}
    ],
    "people": [
     {"toM": 12, "add": -1.2},
     {"fromM": 24, "toM": 84, "add": 0.6}
    ],
    "said": [
     {
      "words": [
       "snoring",
       "snores",
       "snores at night",
       "mouth breathing",
       "breathes through mouth",
       "sleeps with mouth open",
       "open mouth",
       "pauses in breathing",
       "stops breathing in sleep",
       "apnoea",
       "apnea",
       "restless sleep",
       "bed wetting",
       "nasal voice",
       "adenoid",
       "adenoids",
       "enlarged adenoids"
      ],
      "add": 1.8
     },
     {
      "words": [
       "after injury",
       "after trauma",
       "after fall",
       "after a fall",
       "after falling",
       "fell",
       "fall",
       "fell down",
       "fell on face",
       "hit",
       "got hit",
       "was hit",
       "hit by",
       "hit by ball",
       "hit by a ball",
       "punched",
       "punch",
       "punched on nose",
       "slapped",
       "assault",
       "assaulted",
       "beaten",
       "kicked",
       "kicked by",
       "fight",
       "rta",
       "road traffic accident",
       "accident",
       "motor accident",
       "bike accident",
       "trauma",
       "traumatic",
       "injury",
       "injured",
       "blow to",
       "blow to the nose",
       "blow to face",
       "blow on the nose",
       "struck",
       "bumped",
       "hurt nose",
       "hurt his nose",
       "hurt her nose",
       "injury to nose",
       "injury to the nose",
       "injury on nose",
       "injury on the nose",
       "injury of nose",
       "injury of the nose",
       "injury over nose",
       "injury over the nose",
       "injury nose",
       "trauma to nose",
       "trauma to the nose",
       "trauma on nose",
       "trauma on the nose",
       "trauma of nose",
       "trauma of the nose",
       "trauma over nose",
       "trauma over the nose",
       "trauma nose",
       "blow to nose",
       "blow to the nose",
       "blow on nose",
       "blow on the nose",
       "blow of nose",
       "blow of the nose",
       "blow over nose",
       "blow over the nose",
       "blow nose",
       "hit to nose",
       "hit to the nose",
       "hit on nose",
       "hit on the nose",
       "hit of nose",
       "hit of the nose",
       "hit over nose",
       "hit over the nose",
       "hit nose",
       "punch to nose",
       "punch to the nose",
       "punch on nose",
       "punch on the nose",
       "punch of nose",
       "punch of the nose",
       "punch over nose",
       "punch over the nose",
       "punch nose",
       "injury over to nose",
       "injury over to the nose",
       "injury over on nose",
       "injury over on the nose",
       "injury over of nose",
       "injury over of the nose",
       "injury over over nose",
       "injury over over the nose",
       "injury over nose",
       "blunt injury to nose",
       "blunt injury to the nose",
       "blunt injury on nose",
       "blunt injury on the nose",
       "blunt injury of nose",
       "blunt injury of the nose",
       "blunt injury over nose",
       "blunt injury over the nose",
       "blunt injury nose",
       "blunt trauma to nose",
       "blunt trauma to the nose",
       "blunt trauma on nose",
       "blunt trauma on the nose",
       "blunt trauma of nose",
       "blunt trauma of the nose",
       "blunt trauma over nose",
       "blunt trauma over the nose",
       "blunt trauma nose",
       "nose injury",
       "nasal injury",
       "nasal trauma",
       "nose trauma",
       "injured nose",
       "nose injured",
       "hurt nose",
       "hurt his nose",
       "hurt her nose",
       "nasal fracture",
       "nose fracture",
       "fracture nose",
       "fracture of nose",
       "fractured nose",
       "broken nose",
       "nose broken",
       "nasal bone fracture",
       "fracture nasal bone",
       "fracture of nasal bone",
       "nasal bone injury",
       "fell on nose",
       "fell on his nose",
       "fell on her nose",
       "fell on the nose",
       "punched on nose",
       "punched on the nose",
       "punched in nose",
       "punched in the nose",
       "hit on nose",
       "hit on the nose",
       "hit his nose",
       "hit her nose",
       "hit nose",
       "hit by ball on nose",
       "hit by a ball on nose",
       "hit by ball on the nose",
       "hit by a ball on the nose",
       "ball hit nose",
       "ball hit the nose",
       "ball hit his nose",
       "kicked on nose",
       "kicked on the nose",
       "deformed nose",
       "deformity of nose",
       "nose deformity",
       "crooked nose",
       "crooked nose after injury",
       "crooked nose after a punch",
       "nose crooked",
       "cut on nose",
       "cut on the nose",
       "laceration nose",
       "laceration of nose",
       "laceration on nose",
       "wound on nose",
       "nose wound",
       "swollen nose after",
       "septal haematoma",
       "septal hematoma",
       "septal abscess"
      ],
      "add": -1.8
     }
    ]
   },
   {
    "id": "acute-sinusitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Over 10 days, or better and then worse",
      "keywords": ["better then worse", "worse again", "not improving", "more than 10 days", "2 weeks", "12 days", "14 days"]
     },
     {
      "text": "Thick discharge, cough by day",
      "keywords": [
       "thick",
       "yellow",
       "yellowish",
       "green",
       "greenish",
       "yellow green",
       "yellowish green",
       "purulent",
       "mucopurulent",
       "mucoid",
       "pus like",
       "post nasal drip",
       "day time cough"
      ]
     },
     {
      "text": "39 °C with pus for 3 days",
      "keywords": ["high fever", "high grade fever", "temp 39", "facial pain", "headache"]
     }
    ],
    "days": [
     {"from": 10, "to": 30, "add": 1.8}
    ],
    "people": [
     {"toM": 12, "add": -1}
    ],
    "said": [
     {
      "words": [
       "sinusitis",
       "sinusitus",
       "acute sinusitis",
       "chronic sinusitis",
       "rhinosinusitis",
       "chronic rhinosinusitis",
       "acute rhinosinusitis",
       "maxillary sinusitis",
       "frontal sinusitis",
       "ethmoid sinusitis",
       "sinus infection",
       "sinus problem",
       "sinus trouble",
       "sinuses blocked",
       "blocked sinuses",
       "sinus congestion",
       "sinus block"
      ],
      "add": 0.8
     }
    ]
   },
   {
    "id": "influenza",
    "tag": "Common",
    "clues": [
     {
      "text": "Sudden high fever, body pain",
      "keywords": ["high fever", "high grade fever", "body ache", "body pain", "headache", "chills"]
     },
     {
      "text": "Others ill at school or at home",
      "keywords": ["outbreak", "others sick", "classmates sick", "many children sick", "covid contact", "family has covid"]
     }
    ],
    "said": [
     {
      "words": [
       "flu",
       "the flu",
       "influenza",
       "influenza like illness",
       "influenza like symptoms",
       "flu like illness",
       "flu like symptoms",
       "flu symptoms",
       "flue",
       "seasonal flu",
       "ili",
       "covid",
       "covid 19",
       "covid positive",
       "covid symptoms",
       "corona"
      ],
      "add": 2
     },
     {
      "words": ["high fever", "high grade fever"],
      "add": 0.7
     }
    ]
   },
   {
    "id": "nonallergic-rhinitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Smoke, cold air, strong smells",
      "keywords": [
       "bukhari",
       "bukhari smoke",
       "smoke",
       "kitchen smoke",
       "strong smell",
       "strong smells",
       "perfume",
       "incense",
       "cold air",
       "spicy food",
       "on eating",
       "while eating",
       "with hot food",
       "change of temperature",
       "weather change",
       "change of weather",
       "dust at work",
       "works in quarry",
       "quarry",
       "mine",
       "miner",
       "mining",
       "sawmill",
       "cement factory",
       "factory dust",
       "chemical fumes",
       "fumes"
      ]
     },
     {
      "text": "Decongestant drops for days",
      "keywords": [
       "nasal drops for weeks",
       "nasal drops for months",
       "using nasal drops",
       "uses nasal drops",
       "using nose drops",
       "uses nose drops",
       "on nasal drops",
       "otrivin",
       "nasivion",
       "xylometazoline",
       "oxymetazoline",
       "decongestant drops",
       "decongestant spray",
       "nasal decongestant",
       "decongestant",
       "decongestants",
       "drops daily",
       "drops every day",
       "using drops for",
       "cannot sleep without drops",
       "nose drops daily",
       "nasal drops daily",
       "nasal drops",
       "nose drops"
      ]
     }
    ],
    "days": [
     {"to": 6, "add": -0.8}
    ],
    "said": [
     {
      "words": [
       "nasal drops for weeks",
       "nasal drops for months",
       "using nasal drops",
       "uses nasal drops",
       "using nose drops",
       "uses nose drops",
       "on nasal drops",
       "otrivin",
       "nasivion",
       "xylometazoline",
       "oxymetazoline",
       "decongestant drops",
       "decongestant spray",
       "nasal decongestant",
       "decongestant",
       "decongestants",
       "drops daily",
       "drops every day",
       "using drops for",
       "cannot sleep without drops",
       "nose drops daily",
       "nasal drops daily",
       "nasal drops",
       "nose drops"
      ],
      "add": 1.6
     },
     {
      "words": [
       "bukhari",
       "bukhari smoke",
       "smoke",
       "kitchen smoke",
       "strong smell",
       "strong smells",
       "perfume",
       "incense",
       "cold air",
       "spicy food",
       "on eating",
       "while eating",
       "with hot food",
       "change of temperature",
       "weather change",
       "change of weather",
       "dust at work",
       "works in quarry",
       "quarry",
       "mine",
       "miner",
       "mining",
       "sawmill",
       "cement factory",
       "factory dust",
       "chemical fumes",
       "fumes"
      ],
      "add": 0.5
     }
    ]
   },
   {
    "id": "anterior-epistaxis",
    "tag": "Common",
    "clues": [
     {
      "text": "Picks the nose, dry air, crusts, a viral URTI",
      "keywords": [
       "nose picking",
       "picks nose",
       "picks his nose",
       "picks her nose",
       "picks the nose",
       "picking nose",
       "picking the nose",
       "dry nose",
       "dryness of nose",
       "nose dry",
       "crusts in nose",
       "crust in nose",
       "crusting in nose",
       "dry air",
       "blowing nose",
       "blows nose hard",
       "on blowing nose",
       "after blowing nose",
       "after a cold",
       "with a cold",
       "blowing nose"
      ]
     },
     {
      "text": "Small, stops with pressure",
      "keywords": [
       "stopped with pressure",
       "stops with pressure",
       "stopped on its own",
       "stops on its own",
       "small amount",
       "few drops"
      ]
     }
    ],
    "people": [
     {"toM": 24, "add": -0.8}
    ]
   },
   {
    "id": "nasal-vestibulitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Crusts or a tender lump at the nostril",
      "keywords": ["crusts", "crusting", "scab", "scabs", "painful nostril", "pustule", "red and swollen"]
     },
     {
      "text": "Sores on the face too",
      "keywords": ["impetigo", "sores on face", "boils"]
     }
    ],
    "said": [
     {
      "words": [
       "after injury",
       "after trauma",
       "after fall",
       "after a fall",
       "after falling",
       "fell",
       "fall",
       "fell down",
       "fell on face",
       "hit",
       "got hit",
       "was hit",
       "hit by",
       "hit by ball",
       "hit by a ball",
       "punched",
       "punch",
       "punched on nose",
       "slapped",
       "assault",
       "assaulted",
       "beaten",
       "kicked",
       "kicked by",
       "fight",
       "rta",
       "road traffic accident",
       "accident",
       "motor accident",
       "bike accident",
       "trauma",
       "traumatic",
       "injury",
       "injured",
       "blow to",
       "blow to the nose",
       "blow to face",
       "blow on the nose",
       "struck",
       "bumped",
       "hurt nose",
       "hurt his nose",
       "hurt her nose",
       "injury to nose",
       "injury to the nose",
       "injury on nose",
       "injury on the nose",
       "injury of nose",
       "injury of the nose",
       "injury over nose",
       "injury over the nose",
       "injury nose",
       "trauma to nose",
       "trauma to the nose",
       "trauma on nose",
       "trauma on the nose",
       "trauma of nose",
       "trauma of the nose",
       "trauma over nose",
       "trauma over the nose",
       "trauma nose",
       "blow to nose",
       "blow to the nose",
       "blow on nose",
       "blow on the nose",
       "blow of nose",
       "blow of the nose",
       "blow over nose",
       "blow over the nose",
       "blow nose",
       "hit to nose",
       "hit to the nose",
       "hit on nose",
       "hit on the nose",
       "hit of nose",
       "hit of the nose",
       "hit over nose",
       "hit over the nose",
       "hit nose",
       "punch to nose",
       "punch to the nose",
       "punch on nose",
       "punch on the nose",
       "punch of nose",
       "punch of the nose",
       "punch over nose",
       "punch over the nose",
       "punch nose",
       "injury over to nose",
       "injury over to the nose",
       "injury over on nose",
       "injury over on the nose",
       "injury over of nose",
       "injury over of the nose",
       "injury over over nose",
       "injury over over the nose",
       "injury over nose",
       "blunt injury to nose",
       "blunt injury to the nose",
       "blunt injury on nose",
       "blunt injury on the nose",
       "blunt injury of nose",
       "blunt injury of the nose",
       "blunt injury over nose",
       "blunt injury over the nose",
       "blunt injury nose",
       "blunt trauma to nose",
       "blunt trauma to the nose",
       "blunt trauma on nose",
       "blunt trauma on the nose",
       "blunt trauma of nose",
       "blunt trauma of the nose",
       "blunt trauma over nose",
       "blunt trauma over the nose",
       "blunt trauma nose",
       "nose injury",
       "nasal injury",
       "nasal trauma",
       "nose trauma",
       "injured nose",
       "nose injured",
       "hurt nose",
       "hurt his nose",
       "hurt her nose",
       "nasal fracture",
       "nose fracture",
       "fracture nose",
       "fracture of nose",
       "fractured nose",
       "broken nose",
       "nose broken",
       "nasal bone fracture",
       "fracture nasal bone",
       "fracture of nasal bone",
       "nasal bone injury",
       "fell on nose",
       "fell on his nose",
       "fell on her nose",
       "fell on the nose",
       "punched on nose",
       "punched on the nose",
       "punched in nose",
       "punched in the nose",
       "hit on nose",
       "hit on the nose",
       "hit his nose",
       "hit her nose",
       "hit nose",
       "hit by ball on nose",
       "hit by a ball on nose",
       "hit by ball on the nose",
       "hit by a ball on the nose",
       "ball hit nose",
       "ball hit the nose",
       "ball hit his nose",
       "kicked on nose",
       "kicked on the nose",
       "deformed nose",
       "deformity of nose",
       "nose deformity",
       "crooked nose",
       "crooked nose after injury",
       "crooked nose after a punch",
       "nose crooked",
       "cut on nose",
       "cut on the nose",
       "laceration nose",
       "laceration of nose",
       "laceration on nose",
       "wound on nose",
       "nose wound",
       "swollen nose after",
       "septal haematoma",
       "septal hematoma",
       "septal abscess"
      ],
      "add": -2.4
     }
    ]
   },
   {
    "id": "nasal-fracture",
    "tag": "Common",
    "clues": [
     {
      "text": "Fall, ball or blow",
      "keywords": [
       "after injury",
       "after trauma",
       "after fall",
       "after a fall",
       "after falling",
       "fell",
       "fall",
       "fell down",
       "fell on face",
       "hit",
       "got hit",
       "was hit",
       "hit by",
       "hit by ball",
       "hit by a ball",
       "punched",
       "punch",
       "punched on nose",
       "slapped",
       "assault",
       "assaulted",
       "beaten",
       "kicked",
       "kicked by",
       "fight",
       "rta",
       "road traffic accident",
       "accident",
       "motor accident",
       "bike accident",
       "trauma",
       "traumatic",
       "injury",
       "injured",
       "blow to",
       "blow to the nose",
       "blow to face",
       "blow on the nose",
       "struck",
       "bumped",
       "hurt nose",
       "hurt his nose",
       "hurt her nose",
       "fell",
       "fell down",
       "fall",
       "ball hit"
      ]
     },
     {
      "text": "Bent, swollen or tender bridge",
      "keywords": ["bent", "deformed", "crooked", "deviated", "swollen", "swelling", "black eye"]
     }
    ]
   },
   {
    "id": "nasal-foreign-body",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "One side, foul or blood-stained",
      "keywords": [
       "foul nasal discharge",
       "foul discharge from nose",
       "foul discharge from the nose",
       "foul discharge from both nostrils",
       "foul nose discharge",
       "foul runny nose",
       "foul running nose",
       "foul rhinorrhoea",
       "foul rhinorrhea",
       "foul nasal secretions",
       "foul nasal secretion",
       "foul mucus from nose",
       "foul discharge nose",
       "foul snot",
       "foul smelling nasal discharge",
       "foul smelling discharge from nose",
       "foul smelling discharge from the nose",
       "foul smelling discharge from both nostrils",
       "foul smelling nose discharge",
       "foul smelling runny nose",
       "foul smelling running nose",
       "foul smelling rhinorrhoea",
       "foul smelling rhinorrhea",
       "foul smelling nasal secretions",
       "foul smelling nasal secretion",
       "foul smelling mucus from nose",
       "foul smelling discharge nose",
       "foul smelling snot",
       "foul smell nasal discharge",
       "foul smell discharge from nose",
       "foul smell discharge from the nose",
       "foul smell discharge from both nostrils",
       "foul smell nose discharge",
       "foul smell runny nose",
       "foul smell running nose",
       "foul smell rhinorrhoea",
       "foul smell rhinorrhea",
       "foul smell nasal secretions",
       "foul smell nasal secretion",
       "foul smell mucus from nose",
       "foul smell discharge nose",
       "foul smell snot",
       "smelly nasal discharge",
       "smelly discharge from nose",
       "smelly discharge from the nose",
       "smelly discharge from both nostrils",
       "smelly nose discharge",
       "smelly runny nose",
       "smelly running nose",
       "smelly rhinorrhoea",
       "smelly rhinorrhea",
       "smelly nasal secretions",
       "smelly nasal secretion",
       "smelly mucus from nose",
       "smelly discharge nose",
       "smelly snot",
       "bad smelling nasal discharge",
       "bad smelling discharge from nose",
       "bad smelling discharge from the nose",
       "bad smelling discharge from both nostrils",
       "bad smelling nose discharge",
       "bad smelling runny nose",
       "bad smelling running nose",
       "bad smelling rhinorrhoea",
       "bad smelling rhinorrhea",
       "bad smelling nasal secretions",
       "bad smelling nasal secretion",
       "bad smelling mucus from nose",
       "bad smelling discharge nose",
       "bad smelling snot",
       "bad smell nasal discharge",
       "bad smell discharge from nose",
       "bad smell discharge from the nose",
       "bad smell discharge from both nostrils",
       "bad smell nose discharge",
       "bad smell runny nose",
       "bad smell running nose",
       "bad smell rhinorrhoea",
       "bad smell rhinorrhea",
       "bad smell nasal secretions",
       "bad smell nasal secretion",
       "bad smell mucus from nose",
       "bad smell discharge nose",
       "bad smell snot",
       "stinking nasal discharge",
       "stinking discharge from nose",
       "stinking discharge from the nose",
       "stinking discharge from both nostrils",
       "stinking nose discharge",
       "stinking runny nose",
       "stinking running nose",
       "stinking rhinorrhoea",
       "stinking rhinorrhea",
       "stinking nasal secretions",
       "stinking nasal secretion",
       "stinking mucus from nose",
       "stinking discharge nose",
       "stinking snot",
       "offensive nasal discharge",
       "offensive discharge from nose",
       "offensive discharge from the nose",
       "offensive discharge from both nostrils",
       "offensive nose discharge",
       "offensive runny nose",
       "offensive running nose",
       "offensive rhinorrhoea",
       "offensive rhinorrhea",
       "offensive nasal secretions",
       "offensive nasal secretion",
       "offensive mucus from nose",
       "offensive discharge nose",
       "offensive snot",
       "malodorous nasal discharge",
       "malodorous discharge from nose",
       "malodorous discharge from the nose",
       "malodorous discharge from both nostrils",
       "malodorous nose discharge",
       "malodorous runny nose",
       "malodorous running nose",
       "malodorous rhinorrhoea",
       "malodorous rhinorrhea",
       "malodorous nasal secretions",
       "malodorous nasal secretion",
       "malodorous mucus from nose",
       "malodorous discharge nose",
       "malodorous snot",
       "fetid nasal discharge",
       "fetid discharge from nose",
       "fetid discharge from the nose",
       "fetid discharge from both nostrils",
       "fetid nose discharge",
       "fetid runny nose",
       "fetid running nose",
       "fetid rhinorrhoea",
       "fetid rhinorrhea",
       "fetid nasal secretions",
       "fetid nasal secretion",
       "fetid mucus from nose",
       "fetid discharge nose",
       "fetid snot",
       "foetid nasal discharge",
       "foetid discharge from nose",
       "foetid discharge from the nose",
       "foetid discharge from both nostrils",
       "foetid nose discharge",
       "foetid runny nose",
       "foetid running nose",
       "foetid rhinorrhoea",
       "foetid rhinorrhea",
       "foetid nasal secretions",
       "foetid nasal secretion",
       "foetid mucus from nose",
       "foetid discharge nose",
       "foetid snot",
       "foul smell from nose",
       "foul smell from the nose",
       "foul smell from nostril",
       "foul smell in nose",
       "foul smell in the nose",
       "bad smell from nose",
       "bad smell from the nose",
       "bad smell from nostril",
       "bad smell in nose",
       "bad smell in the nose",
       "smell from nose",
       "smell from the nose",
       "smell from nostril",
       "smell in nose",
       "smell in the nose",
       "stink from nose",
       "stink from the nose",
       "stink from nostril",
       "stink in nose",
       "stink in the nose",
       "nose smells",
       "smelly nose",
       "ozaena",
       "ozena",
       "atrophic rhinitis",
       "one sided nasal obstruction",
       "one sided nasal block",
       "one sided nasal blockage",
       "one sided nasal discharge",
       "one sided nose block",
       "one sided blocked nose",
       "one sided nose blocked",
       "one sided nose discharge",
       "one sided nasal congestion",
       "one sided runny nose",
       "one sided running nose",
       "one sided nasal polyp",
       "one sided nasal mass",
       "one sided rhinorrhoea",
       "one sided rhinorrhea",
       "one sided foul nasal discharge",
       "one sided foul smelling nasal discharge",
       "one sided purulent nasal discharge",
       "one sided bloody nasal discharge",
       "one sided blood stained nasal discharge",
       "one side nasal obstruction",
       "one side nasal block",
       "one side nasal blockage",
       "one side nasal discharge",
       "one side nose block",
       "one side blocked nose",
       "one side nose blocked",
       "one side nose discharge",
       "one side nasal congestion",
       "one side runny nose",
       "one side running nose",
       "one side nasal polyp",
       "one side nasal mass",
       "one side rhinorrhoea",
       "one side rhinorrhea",
       "one side foul nasal discharge",
       "one side foul smelling nasal discharge",
       "one side purulent nasal discharge",
       "one side bloody nasal discharge",
       "one side blood stained nasal discharge",
       "unilateral nasal obstruction",
       "unilateral nasal block",
       "unilateral nasal blockage",
       "unilateral nasal discharge",
       "unilateral nose block",
       "unilateral blocked nose",
       "unilateral nose blocked",
       "unilateral nose discharge",
       "unilateral nasal congestion",
       "unilateral runny nose",
       "unilateral running nose",
       "unilateral nasal polyp",
       "unilateral nasal mass",
       "unilateral rhinorrhoea",
       "unilateral rhinorrhea",
       "unilateral foul nasal discharge",
       "unilateral foul smelling nasal discharge",
       "unilateral purulent nasal discharge",
       "unilateral bloody nasal discharge",
       "unilateral blood stained nasal discharge",
       "left sided nasal obstruction",
       "left sided nasal block",
       "left sided nasal blockage",
       "left sided nasal discharge",
       "left sided nose block",
       "left sided blocked nose",
       "left sided nose blocked",
       "left sided nose discharge",
       "left sided nasal congestion",
       "left sided runny nose",
       "left sided running nose",
       "left sided nasal polyp",
       "left sided nasal mass",
       "left sided rhinorrhoea",
       "left sided rhinorrhea",
       "left sided foul nasal discharge",
       "left sided foul smelling nasal discharge",
       "left sided purulent nasal discharge",
       "left sided bloody nasal discharge",
       "left sided blood stained nasal discharge",
       "right sided nasal obstruction",
       "right sided nasal block",
       "right sided nasal blockage",
       "right sided nasal discharge",
       "right sided nose block",
       "right sided blocked nose",
       "right sided nose blocked",
       "right sided nose discharge",
       "right sided nasal congestion",
       "right sided runny nose",
       "right sided running nose",
       "right sided nasal polyp",
       "right sided nasal mass",
       "right sided rhinorrhoea",
       "right sided rhinorrhea",
       "right sided foul nasal discharge",
       "right sided foul smelling nasal discharge",
       "right sided purulent nasal discharge",
       "right sided bloody nasal discharge",
       "right sided blood stained nasal discharge",
       "left side nasal obstruction",
       "left side nasal block",
       "left side nasal blockage",
       "left side nasal discharge",
       "left side nose block",
       "left side blocked nose",
       "left side nose blocked",
       "left side nose discharge",
       "left side nasal congestion",
       "left side runny nose",
       "left side running nose",
       "left side nasal polyp",
       "left side nasal mass",
       "left side rhinorrhoea",
       "left side rhinorrhea",
       "left side foul nasal discharge",
       "left side foul smelling nasal discharge",
       "left side purulent nasal discharge",
       "left side bloody nasal discharge",
       "left side blood stained nasal discharge",
       "right side nasal obstruction",
       "right side nasal block",
       "right side nasal blockage",
       "right side nasal discharge",
       "right side nose block",
       "right side blocked nose",
       "right side nose blocked",
       "right side nose discharge",
       "right side nasal congestion",
       "right side runny nose",
       "right side running nose",
       "right side nasal polyp",
       "right side nasal mass",
       "right side rhinorrhoea",
       "right side rhinorrhea",
       "right side foul nasal discharge",
       "right side foul smelling nasal discharge",
       "right side purulent nasal discharge",
       "right side bloody nasal discharge",
       "right side blood stained nasal discharge",
       "left nasal obstruction",
       "left nasal block",
       "left nasal blockage",
       "left nasal discharge",
       "left nose block",
       "left blocked nose",
       "left nose blocked",
       "left nose discharge",
       "left nasal congestion",
       "left runny nose",
       "left running nose",
       "left nasal polyp",
       "left nasal mass",
       "left rhinorrhoea",
       "left rhinorrhea",
       "left foul nasal discharge",
       "left foul smelling nasal discharge",
       "left purulent nasal discharge",
       "left bloody nasal discharge",
       "left blood stained nasal discharge",
       "right nasal obstruction",
       "right nasal block",
       "right nasal blockage",
       "right nasal discharge",
       "right nose block",
       "right blocked nose",
       "right nose blocked",
       "right nose discharge",
       "right nasal congestion",
       "right runny nose",
       "right running nose",
       "right nasal polyp",
       "right nasal mass",
       "right rhinorrhoea",
       "right rhinorrhea",
       "right foul nasal discharge",
       "right foul smelling nasal discharge",
       "right purulent nasal discharge",
       "right bloody nasal discharge",
       "right blood stained nasal discharge",
       "discharge from left nostril",
       "discharge from right nostril",
       "discharge from one nostril",
       "discharge from left nose",
       "discharge from right nose",
       "discharge from left side of nose",
       "discharge from right side of nose",
       "discharge from left side of the nose",
       "discharge from right side of the nose",
       "discharge from one side of nose",
       "discharge from one side of the nose",
       "discharge from left nasal cavity",
       "discharge from right nasal cavity",
       "discharge from one side nose",
       "discharge from left naris",
       "discharge from right naris",
       "discharge from nostril of left side",
       "discharge from nostril of right side",
       "discharge from the left nostril",
       "discharge from the right nostril",
       "pus from left nostril",
       "pus from right nostril",
       "pus from one nostril",
       "pus from left nose",
       "pus from right nose",
       "pus from left side of nose",
       "pus from right side of nose",
       "pus from left side of the nose",
       "pus from right side of the nose",
       "pus from one side of nose",
       "pus from one side of the nose",
       "pus from left nasal cavity",
       "pus from right nasal cavity",
       "pus from one side nose",
       "pus from left naris",
       "pus from right naris",
       "pus from nostril of left side",
       "pus from nostril of right side",
       "pus from the left nostril",
       "pus from the right nostril",
       "blocked left nostril",
       "blocked right nostril",
       "blocked one nostril",
       "blocked left nose",
       "blocked right nose",
       "blocked left side of nose",
       "blocked right side of nose",
       "blocked left side of the nose",
       "blocked right side of the nose",
       "blocked one side of nose",
       "blocked one side of the nose",
       "blocked left nasal cavity",
       "blocked right nasal cavity",
       "blocked one side nose",
       "blocked left naris",
       "blocked right naris",
       "blocked nostril of left side",
       "blocked nostril of right side",
       "blocked the left nostril",
       "blocked the right nostril",
       "blockage of left nostril",
       "blockage of right nostril",
       "blockage of one nostril",
       "blockage of left nose",
       "blockage of right nose",
       "blockage of left side of nose",
       "blockage of right side of nose",
       "blockage of left side of the nose",
       "blockage of right side of the nose",
       "blockage of one side of nose",
       "blockage of one side of the nose",
       "blockage of left nasal cavity",
       "blockage of right nasal cavity",
       "blockage of one side nose",
       "blockage of left naris",
       "blockage of right naris",
       "blockage of nostril of left side",
       "blockage of nostril of right side",
       "blockage of the left nostril",
       "blockage of the right nostril",
       "obstruction of left nostril",
       "obstruction of right nostril",
       "obstruction of one nostril",
       "obstruction of left nose",
       "obstruction of right nose",
       "obstruction of left side of nose",
       "obstruction of right side of nose",
       "obstruction of left side of the nose",
       "obstruction of right side of the nose",
       "obstruction of one side of nose",
       "obstruction of one side of the nose",
       "obstruction of left nasal cavity",
       "obstruction of right nasal cavity",
       "obstruction of one side nose",
       "obstruction of left naris",
       "obstruction of right naris",
       "obstruction of nostril of left side",
       "obstruction of nostril of right side",
       "obstruction of the left nostril",
       "obstruction of the right nostril",
       "left nostril blocked",
       "left nostril block",
       "left nostril blockage",
       "left nostril obstruction",
       "left nostril discharge",
       "left nostril is blocked",
       "left nostril obstructed",
       "right nostril blocked",
       "right nostril block",
       "right nostril blockage",
       "right nostril obstruction",
       "right nostril discharge",
       "right nostril is blocked",
       "right nostril obstructed",
       "one nostril blocked",
       "one nostril block",
       "one nostril blockage",
       "one nostril obstruction",
       "one nostril discharge",
       "one nostril is blocked",
       "one nostril obstructed",
       "left nose blocked",
       "left nose block",
       "left nose blockage",
       "left nose obstruction",
       "left nose discharge",
       "left nose is blocked",
       "left nose obstructed",
       "right nose blocked",
       "right nose block",
       "right nose blockage",
       "right nose obstruction",
       "right nose discharge",
       "right nose is blocked",
       "right nose obstructed",
       "left side of nose blocked",
       "left side of nose block",
       "left side of nose blockage",
       "left side of nose obstruction",
       "left side of nose discharge",
       "left side of nose is blocked",
       "left side of nose obstructed",
       "right side of nose blocked",
       "right side of nose block",
       "right side of nose blockage",
       "right side of nose obstruction",
       "right side of nose discharge",
       "right side of nose is blocked",
       "right side of nose obstructed",
       "left side of the nose blocked",
       "left side of the nose block",
       "left side of the nose blockage",
       "left side of the nose obstruction",
       "left side of the nose discharge",
       "left side of the nose is blocked",
       "left side of the nose obstructed",
       "right side of the nose blocked",
       "right side of the nose block",
       "right side of the nose blockage",
       "right side of the nose obstruction",
       "right side of the nose discharge",
       "right side of the nose is blocked",
       "right side of the nose obstructed",
       "one side of nose blocked",
       "one side of nose block",
       "one side of nose blockage",
       "one side of nose obstruction",
       "one side of nose discharge",
       "one side of nose is blocked",
       "one side of nose obstructed",
       "one side of the nose blocked",
       "one side of the nose block",
       "one side of the nose blockage",
       "one side of the nose obstruction",
       "one side of the nose discharge",
       "one side of the nose is blocked",
       "one side of the nose obstructed",
       "left nasal cavity blocked",
       "left nasal cavity block",
       "left nasal cavity blockage",
       "left nasal cavity obstruction",
       "left nasal cavity discharge",
       "left nasal cavity is blocked",
       "left nasal cavity obstructed",
       "right nasal cavity blocked",
       "right nasal cavity block",
       "right nasal cavity blockage",
       "right nasal cavity obstruction",
       "right nasal cavity discharge",
       "right nasal cavity is blocked",
       "right nasal cavity obstructed",
       "one side nose blocked",
       "one side nose block",
       "one side nose blockage",
       "one side nose obstruction",
       "one side nose discharge",
       "one side nose is blocked",
       "one side nose obstructed",
       "left naris blocked",
       "left naris block",
       "left naris blockage",
       "left naris obstruction",
       "left naris discharge",
       "left naris is blocked",
       "left naris obstructed",
       "right naris blocked",
       "right naris block",
       "right naris blockage",
       "right naris obstruction",
       "right naris discharge",
       "right naris is blocked",
       "right naris obstructed",
       "nostril of left side blocked",
       "nostril of left side block",
       "nostril of left side blockage",
       "nostril of left side obstruction",
       "nostril of left side discharge",
       "nostril of left side is blocked",
       "nostril of left side obstructed",
       "nostril of right side blocked",
       "nostril of right side block",
       "nostril of right side blockage",
       "nostril of right side obstruction",
       "nostril of right side discharge",
       "nostril of right side is blocked",
       "nostril of right side obstructed",
       "the left nostril blocked",
       "the left nostril block",
       "the left nostril blockage",
       "the left nostril obstruction",
       "the left nostril discharge",
       "the left nostril is blocked",
       "the left nostril obstructed",
       "the right nostril blocked",
       "the right nostril block",
       "the right nostril blockage",
       "the right nostril obstruction",
       "the right nostril discharge",
       "the right nostril is blocked",
       "the right nostril obstructed",
       "blood stained discharge from left nostril",
       "blood stained discharge from right nostril",
       "blood stained discharge from one nostril",
       "blood stained discharge from left nose",
       "blood stained discharge from right nose",
       "blood stained discharge from left side of nose",
       "blood stained discharge from right side of nose",
       "blood stained discharge from one side of nose",
       "bloodstained discharge from left nostril",
       "bloodstained discharge from right nostril",
       "bloodstained discharge from one nostril",
       "bloodstained discharge from left nose",
       "bloodstained discharge from right nose",
       "bloodstained discharge from left side of nose",
       "bloodstained discharge from right side of nose",
       "bloodstained discharge from one side of nose",
       "bloody discharge from left nostril",
       "bloody discharge from right nostril",
       "bloody discharge from one nostril",
       "bloody discharge from left nose",
       "bloody discharge from right nose",
       "bloody discharge from left side of nose",
       "bloody discharge from right side of nose",
       "bloody discharge from one side of nose",
       "foul discharge from left nostril",
       "foul discharge from right nostril",
       "foul discharge from one nostril",
       "foul discharge from left nose",
       "foul discharge from right nose",
       "foul discharge from left side of nose",
       "foul discharge from right side of nose",
       "foul discharge from one side of nose",
       "foul smelling discharge from left nostril",
       "foul smelling discharge from right nostril",
       "foul smelling discharge from one nostril",
       "foul smelling discharge from left nose",
       "foul smelling discharge from right nose",
       "foul smelling discharge from left side of nose",
       "foul smelling discharge from right side of nose",
       "foul smelling discharge from one side of nose",
       "smelly discharge from left nostril",
       "smelly discharge from right nostril",
       "smelly discharge from one nostril",
       "smelly discharge from left nose",
       "smelly discharge from right nose",
       "smelly discharge from left side of nose",
       "smelly discharge from right side of nose",
       "smelly discharge from one side of nose",
       "bad smelling discharge from left nostril",
       "bad smelling discharge from right nostril",
       "bad smelling discharge from one nostril",
       "bad smelling discharge from left nose",
       "bad smelling discharge from right nose",
       "bad smelling discharge from left side of nose",
       "bad smelling discharge from right side of nose",
       "bad smelling discharge from one side of nose",
       "purulent discharge from left nostril",
       "purulent discharge from right nostril",
       "purulent discharge from one nostril",
       "purulent discharge from left nose",
       "purulent discharge from right nose",
       "purulent discharge from left side of nose",
       "purulent discharge from right side of nose",
       "purulent discharge from one side of nose",
       "yellow discharge from left nostril",
       "yellow discharge from right nostril",
       "yellow discharge from one nostril",
       "yellow discharge from left nose",
       "yellow discharge from right nose",
       "yellow discharge from left side of nose",
       "yellow discharge from right side of nose",
       "yellow discharge from one side of nose",
       "green discharge from left nostril",
       "green discharge from right nostril",
       "green discharge from one nostril",
       "green discharge from left nose",
       "green discharge from right nose",
       "green discharge from left side of nose",
       "green discharge from right side of nose",
       "green discharge from one side of nose",
       "thick discharge from left nostril",
       "thick discharge from right nostril",
       "thick discharge from one nostril",
       "thick discharge from left nose",
       "thick discharge from right nose",
       "thick discharge from left side of nose",
       "thick discharge from right side of nose",
       "thick discharge from one side of nose",
       "pus discharge from left nostril",
       "pus discharge from right nostril",
       "pus discharge from one nostril",
       "pus discharge from left nose",
       "pus discharge from right nose",
       "pus discharge from left side of nose",
       "pus discharge from right side of nose",
       "pus discharge from one side of nose",
       "watery discharge from left nostril",
       "watery discharge from right nostril",
       "watery discharge from one nostril",
       "watery discharge from left nose",
       "watery discharge from right nose",
       "watery discharge from left side of nose",
       "watery discharge from right side of nose",
       "watery discharge from one side of nose",
       "clear discharge from left nostril",
       "clear discharge from right nostril",
       "clear discharge from one nostril",
       "clear discharge from left nose",
       "clear discharge from right nose",
       "clear discharge from left side of nose",
       "clear discharge from right side of nose",
       "clear discharge from one side of nose",
       "unable to breathe through left nostril",
       "unable to breathe through right nostril",
       "unable to breathe through one nostril",
       "unable to breathe from left nostril",
       "unable to breathe from right nostril",
       "unable to breathe from one nostril",
       "cannot breathe through left nostril",
       "cannot breathe through right nostril",
       "cannot breathe through one nostril",
       "cannot breathe from left nostril",
       "cannot breathe from right nostril",
       "cannot breathe from one nostril",
       "cant breathe through left nostril",
       "cant breathe through right nostril",
       "cant breathe through one nostril",
       "cant breathe from left nostril",
       "cant breathe from right nostril",
       "cant breathe from one nostril",
       "difficulty breathing through left nostril",
       "difficulty breathing through right nostril",
       "difficulty breathing through one nostril",
       "difficulty breathing from left nostril",
       "difficulty breathing from right nostril",
       "difficulty breathing from one nostril",
       "not able to breathe through left nostril",
       "not able to breathe through right nostril",
       "not able to breathe through one nostril",
       "not able to breathe from left nostril",
       "not able to breathe from right nostril",
       "not able to breathe from one nostril",
       "growth in left nostril",
       "growth in right nostril",
       "growth in one nostril",
       "growth left nostril",
       "growth right nostril",
       "mass in left nostril",
       "mass in right nostril",
       "mass in one nostril",
       "mass left nostril",
       "mass right nostril",
       "lump in left nostril",
       "lump in right nostril",
       "lump in one nostril",
       "lump left nostril",
       "lump right nostril",
       "polyp in left nostril",
       "polyp in right nostril",
       "polyp in one nostril",
       "polyp left nostril",
       "polyp right nostril",
       "swelling in left nostril",
       "swelling in right nostril",
       "swelling in one nostril",
       "swelling left nostril",
       "swelling right nostril"
      ]
     },
     {
      "text": "Put something in",
      "keywords": [
       "bead in nose",
       "bead in the nose",
       "bead in nostril",
       "bead in the nostril",
       "bead in left nostril",
       "bead in right nostril",
       "bead inside nose",
       "bead into nose",
       "bead nose",
       "bead up the nose",
       "bead stuck in nose",
       "bead of nose",
       "beads in nose",
       "beads in the nose",
       "beads in nostril",
       "beads in the nostril",
       "beads in left nostril",
       "beads in right nostril",
       "beads inside nose",
       "beads into nose",
       "beads nose",
       "beads up the nose",
       "beads stuck in nose",
       "beads of nose",
       "seed in nose",
       "seed in the nose",
       "seed in nostril",
       "seed in the nostril",
       "seed in left nostril",
       "seed in right nostril",
       "seed inside nose",
       "seed into nose",
       "seed nose",
       "seed up the nose",
       "seed stuck in nose",
       "seed of nose",
       "seeds in nose",
       "seeds in the nose",
       "seeds in nostril",
       "seeds in the nostril",
       "seeds in left nostril",
       "seeds in right nostril",
       "seeds inside nose",
       "seeds into nose",
       "seeds nose",
       "seeds up the nose",
       "seeds stuck in nose",
       "seeds of nose",
       "bean in nose",
       "bean in the nose",
       "bean in nostril",
       "bean in the nostril",
       "bean in left nostril",
       "bean in right nostril",
       "bean inside nose",
       "bean into nose",
       "bean nose",
       "bean up the nose",
       "bean stuck in nose",
       "bean of nose",
       "beans in nose",
       "beans in the nose",
       "beans in nostril",
       "beans in the nostril",
       "beans in left nostril",
       "beans in right nostril",
       "beans inside nose",
       "beans into nose",
       "beans nose",
       "beans up the nose",
       "beans stuck in nose",
       "beans of nose",
       "pea in nose",
       "pea in the nose",
       "pea in nostril",
       "pea in the nostril",
       "pea in left nostril",
       "pea in right nostril",
       "pea inside nose",
       "pea into nose",
       "pea nose",
       "pea up the nose",
       "pea stuck in nose",
       "pea of nose",
       "peas in nose",
       "peas in the nose",
       "peas in nostril",
       "peas in the nostril",
       "peas in left nostril",
       "peas in right nostril",
       "peas inside nose",
       "peas into nose",
       "peas nose",
       "peas up the nose",
       "peas stuck in nose",
       "peas of nose",
       "stone in nose",
       "stone in the nose",
       "stone in nostril",
       "stone in the nostril",
       "stone in left nostril",
       "stone in right nostril",
       "stone inside nose",
       "stone into nose",
       "stone up the nose",
       "stone stuck in nose",
       "stone of nose",
       "pebble in nose",
       "pebble in the nose",
       "pebble in nostril",
       "pebble in the nostril",
       "pebble in left nostril",
       "pebble in right nostril",
       "pebble inside nose",
       "pebble into nose",
       "pebble nose",
       "pebble up the nose",
       "pebble stuck in nose",
       "pebble of nose",
       "button in nose",
       "button in the nose",
       "button in nostril",
       "button in the nostril",
       "button in left nostril",
       "button in right nostril",
       "button inside nose",
       "button into nose",
       "button nose",
       "button up the nose",
       "button stuck in nose",
       "button of nose",
       "toy in nose",
       "toy in the nose",
       "toy in nostril",
       "toy in the nostril",
       "toy in left nostril",
       "toy in right nostril",
       "toy inside nose",
       "toy into nose",
       "toy nose",
       "toy up the nose",
       "toy stuck in nose",
       "toy of nose",
       "toy part in nose",
       "toy part in the nose",
       "toy part in nostril",
       "toy part in the nostril",
       "toy part in left nostril",
       "toy part in right nostril",
       "toy part inside nose",
       "toy part into nose",
       "toy part nose",
       "toy part up the nose",
       "toy part stuck in nose",
       "toy part of nose",
       "paper in nose",
       "paper in the nose",
       "paper in nostril",
       "paper in the nostril",
       "paper in left nostril",
       "paper in right nostril",
       "paper inside nose",
       "paper into nose",
       "paper nose",
       "paper up the nose",
       "paper stuck in nose",
       "paper of nose",
       "sponge in nose",
       "sponge in the nose",
       "sponge in nostril",
       "sponge in the nostril",
       "sponge in left nostril",
       "sponge in right nostril",
       "sponge inside nose",
       "sponge into nose",
       "sponge nose",
       "sponge up the nose",
       "sponge stuck in nose",
       "sponge of nose",
       "foam in nose",
       "foam in the nose",
       "foam in nostril",
       "foam in the nostril",
       "foam in left nostril",
       "foam in right nostril",
       "foam inside nose",
       "foam into nose",
       "foam nose",
       "foam up the nose",
       "foam stuck in nose",
       "foam of nose",
       "cotton in nose",
       "cotton in the nose",
       "cotton in nostril",
       "cotton in the nostril",
       "cotton in left nostril",
       "cotton in right nostril",
       "cotton inside nose",
       "cotton into nose",
       "cotton nose",
       "cotton up the nose",
       "cotton stuck in nose",
       "cotton of nose",
       "eraser in nose",
       "eraser in the nose",
       "eraser in nostril",
       "eraser in the nostril",
       "eraser in left nostril",
       "eraser in right nostril",
       "eraser inside nose",
       "eraser into nose",
       "eraser nose",
       "eraser up the nose",
       "eraser stuck in nose",
       "eraser of nose",
       "rubber in nose",
       "rubber in the nose",
       "rubber in nostril",
       "rubber in the nostril",
       "rubber in left nostril",
       "rubber in right nostril",
       "rubber inside nose",
       "rubber into nose",
       "rubber up the nose",
       "rubber stuck in nose",
       "rubber of nose",
       "maize in nose",
       "maize in the nose",
       "maize in nostril",
       "maize in the nostril",
       "maize in left nostril",
       "maize in right nostril",
       "maize inside nose",
       "maize into nose",
       "maize nose",
       "maize up the nose",
       "maize stuck in nose",
       "maize of nose",
       "maize seed in nose",
       "maize seed in the nose",
       "maize seed in nostril",
       "maize seed in the nostril",
       "maize seed in left nostril",
       "maize seed in right nostril",
       "maize seed inside nose",
       "maize seed into nose",
       "maize seed nose",
       "maize seed up the nose",
       "maize seed stuck in nose",
       "maize seed of nose",
       "corn in nose",
       "corn in the nose",
       "corn in nostril",
       "corn in the nostril",
       "corn in left nostril",
       "corn in right nostril",
       "corn inside nose",
       "corn into nose",
       "corn nose",
       "corn up the nose",
       "corn stuck in nose",
       "corn of nose",
       "rice in nose",
       "rice in the nose",
       "rice in nostril",
       "rice in the nostril",
       "rice in left nostril",
       "rice in right nostril",
       "rice inside nose",
       "rice into nose",
       "rice nose",
       "rice up the nose",
       "rice stuck in nose",
       "rice of nose",
       "peanut in nose",
       "peanut in the nose",
       "peanut in nostril",
       "peanut in the nostril",
       "peanut in left nostril",
       "peanut in right nostril",
       "peanut inside nose",
       "peanut into nose",
       "peanut nose",
       "peanut up the nose",
       "peanut stuck in nose",
       "peanut of nose",
       "nut in nose",
       "nut in the nose",
       "nut in nostril",
       "nut in the nostril",
       "nut in left nostril",
       "nut in right nostril",
       "nut inside nose",
       "nut into nose",
       "nut nose",
       "nut up the nose",
       "nut stuck in nose",
       "nut of nose",
       "chalk in nose",
       "chalk in the nose",
       "chalk in nostril",
       "chalk in the nostril",
       "chalk in left nostril",
       "chalk in right nostril",
       "chalk inside nose",
       "chalk into nose",
       "chalk nose",
       "chalk up the nose",
       "chalk stuck in nose",
       "chalk of nose",
       "crayon in nose",
       "crayon in the nose",
       "crayon in nostril",
       "crayon in the nostril",
       "crayon in left nostril",
       "crayon in right nostril",
       "crayon inside nose",
       "crayon into nose",
       "crayon nose",
       "crayon up the nose",
       "crayon stuck in nose",
       "crayon of nose",
       "pen cap in nose",
       "pen cap in the nose",
       "pen cap in nostril",
       "pen cap in the nostril",
       "pen cap in left nostril",
       "pen cap in right nostril",
       "pen cap inside nose",
       "pen cap into nose",
       "pen cap nose",
       "pen cap up the nose",
       "pen cap stuck in nose",
       "pen cap of nose",
       "plastic in nose",
       "plastic in the nose",
       "plastic in nostril",
       "plastic in the nostril",
       "plastic in left nostril",
       "plastic in right nostril",
       "plastic inside nose",
       "plastic into nose",
       "plastic up the nose",
       "plastic stuck in nose",
       "plastic of nose",
       "foreign body in nose",
       "foreign body in the nose",
       "foreign body in nostril",
       "foreign body in the nostril",
       "foreign body in left nostril",
       "foreign body in right nostril",
       "foreign body inside nose",
       "foreign body into nose",
       "foreign body nose",
       "foreign body up the nose",
       "foreign body stuck in nose",
       "foreign body of nose",
       "fb in nose",
       "fb in the nose",
       "fb in nostril",
       "fb in the nostril",
       "fb in left nostril",
       "fb in right nostril",
       "fb inside nose",
       "fb into nose",
       "fb nose",
       "fb up the nose",
       "fb stuck in nose",
       "fb of nose",
       "foreign object in nose",
       "foreign object in the nose",
       "foreign object in nostril",
       "foreign object in the nostril",
       "foreign object in left nostril",
       "foreign object in right nostril",
       "foreign object inside nose",
       "foreign object into nose",
       "foreign object nose",
       "foreign object up the nose",
       "foreign object stuck in nose",
       "foreign object of nose",
       "object in nose",
       "object in the nose",
       "object in nostril",
       "object in the nostril",
       "object in left nostril",
       "object in right nostril",
       "object inside nose",
       "object into nose",
       "object nose",
       "object up the nose",
       "object stuck in nose",
       "object of nose",
       "something in nose",
       "something in the nose",
       "something in nostril",
       "something in the nostril",
       "something in left nostril",
       "something in right nostril",
       "something inside nose",
       "something into nose",
       "something up the nose",
       "something stuck in nose",
       "something of nose",
       "insect in nose",
       "insect in the nose",
       "insect in nostril",
       "insect in the nostril",
       "insect in left nostril",
       "insect in right nostril",
       "insect inside nose",
       "insect into nose",
       "insect up the nose",
       "insect stuck in nose",
       "insect of nose",
       "magnet in nose",
       "magnet in the nose",
       "magnet in nostril",
       "magnet in the nostril",
       "magnet in left nostril",
       "magnet in right nostril",
       "magnet inside nose",
       "magnet into nose",
       "magnet nose",
       "magnet up the nose",
       "magnet stuck in nose",
       "magnet of nose",
       "battery in nose",
       "battery in the nose",
       "battery in nostril",
       "battery in the nostril",
       "battery in left nostril",
       "battery in right nostril",
       "battery inside nose",
       "battery into nose",
       "battery nose",
       "battery up the nose",
       "battery stuck in nose",
       "battery of nose",
       "button battery in nose",
       "button battery in the nose",
       "button battery in nostril",
       "button battery in the nostril",
       "button battery in left nostril",
       "button battery in right nostril",
       "button battery inside nose",
       "button battery into nose",
       "button battery nose",
       "button battery up the nose",
       "button battery stuck in nose",
       "button battery of nose",
       "coin in nose",
       "coin in the nose",
       "coin in nostril",
       "coin in the nostril",
       "coin in left nostril",
       "coin in right nostril",
       "coin inside nose",
       "coin into nose",
       "coin up the nose",
       "coin stuck in nose",
       "coin of nose",
       "nasal foreign body",
       "nasal fb",
       "nose fb",
       "nose foreign body",
       "inserted something in nose",
       "put something in nose",
       "put something in his nose",
       "put something in her nose",
       "put a bead in nose",
       "put a seed in nose",
       "put a stone in nose",
       "put a bead in his nose",
       "put a bead in her nose",
       "bead in his nose",
       "bead in her nose",
       "beads in his nose",
       "beads in her nose",
       "seed in his nose",
       "seed in her nose",
       "seeds in his nose",
       "seeds in her nose",
       "bean in his nose",
       "bean in her nose",
       "beans in his nose",
       "beans in her nose",
       "pea in his nose",
       "pea in her nose",
       "peas in his nose",
       "peas in her nose",
       "stone in his nose",
       "stone in her nose",
       "pebble in his nose",
       "pebble in her nose",
       "button in his nose",
       "button in her nose",
       "toy in his nose",
       "toy in her nose",
       "toy part in his nose",
       "toy part in her nose",
       "paper in his nose",
       "paper in her nose",
       "sponge in his nose",
       "sponge in her nose",
       "foam in his nose",
       "foam in her nose",
       "foreign body right nostril",
       "foreign body left nostril",
       "foreign body one nostril",
       "fb right nostril",
       "fb left nostril",
       "fb one nostril",
       "object right nostril",
       "object left nostril",
       "object one nostril",
       "put something",
       "put a",
       "pushed",
       "bead",
       "seed",
       "toy",
       "maize"
      ]
     }
    ],
    "people": [
     {"toM": 9, "add": -1.6},
     {"fromM": 12, "toM": 72, "add": 0.8},
     {"fromM": 108, "add": -0.6}
    ]
   },
   {
    "id": "posterior-epistaxis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Blood down the throat, or from both sides",
      "keywords": [
       "blood in throat",
       "blood in the throat",
       "blood down the throat",
       "blood running down the throat",
       "blood going down throat",
       "blood trickling down throat",
       "blood down throat",
       "swallowing blood",
       "swallowed blood",
       "spitting blood",
       "blood in mouth",
       "blood from mouth",
       "bleeding from mouth",
       "blood at the back of the throat",
       "blood in posterior pharynx",
       "blood in oropharynx",
       "both nostrils bleeding",
       "bleeding from both nostrils",
       "blood from both nostrils",
       "bleeding both nostrils",
       "vomited blood",
       "vomiting blood",
       "vomits blood",
       "vomitting blood"
      ]
     },
     {
      "text": "Not stopped by 10 minutes of pressure",
      "keywords": [
       "not stopping",
       "does not stop",
       "did not stop",
       "not stopped",
       "doesnt stop",
       "wont stop",
       "will not stop",
       "not controlled",
       "uncontrolled",
       "not controlled with pressure",
       "despite pressure",
       "in spite of pressure",
       "more than 20 minutes",
       "more than 30 minutes",
       "for 30 minutes",
       "for 1 hour",
       "for one hour",
       "for 2 hours",
       "for 3 hours",
       "for hours",
       "since 1 hour",
       "since 2 hours",
       "since 3 hours",
       "bleeding through the pack",
       "bleeding through pack",
       "bleeding despite pack",
       "bleeding after packing",
       "profuse",
       "profusely",
       "profuse bleeding",
       "massive",
       "massive bleeding",
       "massive epistaxis",
       "severe epistaxis",
       "severe nose bleed",
       "severe nosebleed",
       "severe nose bleeding",
       "severe bleeding",
       "profuse epistaxis",
       "heavy epistaxis",
       "torrential",
       "heavy nose bleed",
       "heavy nosebleed",
       "heavy nose bleeding",
       "heavy bleeding",
       "soaked towel",
       "soaked towels",
       "soaking towels",
       "a cup of blood",
       "cups of blood",
       "large amount of blood",
       "lot of blood",
       "lots of blood",
       "large clots",
       "posterior epistaxis",
       "posterior bleed",
       "posterior bleeding",
       "still bleeding",
       "continues to bleed",
       "bleeding continuously",
       "continuous bleeding"
      ]
     },
     {
      "text": "Syncope, clammy or tachycardic",
      "keywords": [
       "fainted",
       "fainting",
       "faint",
       "syncope",
       "collapsed",
       "collapse",
       "passed out",
       "loss of consciousness",
       "lost consciousness",
       "unconscious",
       "hypotension",
       "hypotensive",
       "low bp",
       "bp low",
       "in shock",
       "shock",
       "cold peripheries",
       "cold and clammy",
       "cold clammy",
       "clammy",
       "fast pulse",
       "pulse fast",
       "tachycardia",
       "bp 50",
       "bp 60",
       "bp 70",
       "bp 80",
       "bp 85",
       "bp 90",
       "pulse 110",
       "pulse 112",
       "pulse 114",
       "pulse 116",
       "pulse 118",
       "pulse 120",
       "pulse 122",
       "pulse 124",
       "pulse 126",
       "pulse 128",
       "pulse 130",
       "pulse 132",
       "pulse 134",
       "pulse 136",
       "pulse 138",
       "pulse 140",
       "pulse 142",
       "pulse 144",
       "pulse 146",
       "pulse 148",
       "pulse 150",
       "pulse 152",
       "pulse 154",
       "pulse 156",
       "pulse 158",
       "pulse 160",
       "pulse 162",
       "pulse 164",
       "pulse 166",
       "pulse 168",
       "very pale",
       "looks pale",
       "hb 5",
       "hb 6",
       "hb 7",
       "hb 4"
      ]
     }
    ],
    "said": [
     {
      "words": [
       "not stopping",
       "does not stop",
       "did not stop",
       "not stopped",
       "doesnt stop",
       "wont stop",
       "will not stop",
       "not controlled",
       "uncontrolled",
       "not controlled with pressure",
       "despite pressure",
       "in spite of pressure",
       "more than 20 minutes",
       "more than 30 minutes",
       "for 30 minutes",
       "for 1 hour",
       "for one hour",
       "for 2 hours",
       "for 3 hours",
       "for hours",
       "since 1 hour",
       "since 2 hours",
       "since 3 hours",
       "bleeding through the pack",
       "bleeding through pack",
       "bleeding despite pack",
       "bleeding after packing",
       "profuse",
       "profusely",
       "profuse bleeding",
       "massive",
       "massive bleeding",
       "massive epistaxis",
       "severe epistaxis",
       "severe nose bleed",
       "severe nosebleed",
       "severe nose bleeding",
       "severe bleeding",
       "profuse epistaxis",
       "heavy epistaxis",
       "torrential",
       "heavy nose bleed",
       "heavy nosebleed",
       "heavy nose bleeding",
       "heavy bleeding",
       "soaked towel",
       "soaked towels",
       "soaking towels",
       "a cup of blood",
       "cups of blood",
       "large amount of blood",
       "lot of blood",
       "lots of blood",
       "large clots",
       "posterior epistaxis",
       "posterior bleed",
       "posterior bleeding",
       "still bleeding",
       "continues to bleed",
       "bleeding continuously",
       "continuous bleeding"
      ],
      "add": 1.4
     },
     {
      "words": [
       "blood in throat",
       "blood in the throat",
       "blood down the throat",
       "blood running down the throat",
       "blood going down throat",
       "blood trickling down throat",
       "blood down throat",
       "swallowing blood",
       "swallowed blood",
       "spitting blood",
       "blood in mouth",
       "blood from mouth",
       "bleeding from mouth",
       "blood at the back of the throat",
       "blood in posterior pharynx",
       "blood in oropharynx",
       "both nostrils bleeding",
       "bleeding from both nostrils",
       "blood from both nostrils",
       "bleeding both nostrils",
       "vomited blood",
       "vomiting blood",
       "vomits blood",
       "vomitting blood"
      ],
      "add": 0.8
     },
     {
      "words": [
       "fainted",
       "fainting",
       "faint",
       "syncope",
       "collapsed",
       "collapse",
       "passed out",
       "loss of consciousness",
       "lost consciousness",
       "unconscious",
       "hypotension",
       "hypotensive",
       "low bp",
       "bp low",
       "in shock",
       "shock",
       "cold peripheries",
       "cold and clammy",
       "cold clammy",
       "clammy",
       "fast pulse",
       "pulse fast",
       "tachycardia",
       "bp 50",
       "bp 60",
       "bp 70",
       "bp 80",
       "bp 85",
       "bp 90",
       "pulse 110",
       "pulse 112",
       "pulse 114",
       "pulse 116",
       "pulse 118",
       "pulse 120",
       "pulse 122",
       "pulse 124",
       "pulse 126",
       "pulse 128",
       "pulse 130",
       "pulse 132",
       "pulse 134",
       "pulse 136",
       "pulse 138",
       "pulse 140",
       "pulse 142",
       "pulse 144",
       "pulse 146",
       "pulse 148",
       "pulse 150",
       "pulse 152",
       "pulse 154",
       "pulse 156",
       "pulse 158",
       "pulse 160",
       "pulse 162",
       "pulse 164",
       "pulse 166",
       "pulse 168",
       "very pale",
       "looks pale",
       "hb 5",
       "hb 6",
       "hb 7",
       "hb 4"
      ],
      "add": 1
     }
    ]
   },
   {
    "id": "bleeding-rash",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Bruises, petechiae or bleeding gums",
      "keywords": [
       "bruises",
       "bruising",
       "easy bruising",
       "bruises easily",
       "bruise easily",
       "bleeding gums",
       "gum bleeding",
       "gum bleed",
       "bleeding from gums",
       "bleeding from the gums",
       "bleeding from gum",
       "bleeding gum",
       "bleeding from nose and gums",
       "bleeding from gums and nose",
       "petechiae",
       "petechial rash",
       "petechia",
       "purpura",
       "purpuric rash",
       "purple spots",
       "red spots on legs",
       "red spots on skin",
       "ecchymosis",
       "ecchymoses",
       "low platelets",
       "platelets low",
       "platelet low",
       "low platelet",
       "low platelet count",
       "thrombocytopenia",
       "itp",
       "leukaemia",
       "leukemia",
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
      "text": "Bleeds long after cuts, or in the family",
      "keywords": [
       "haemophilia",
       "hemophilia",
       "von willebrand",
       "vwd",
       "bleeding disorder",
       "bleeding disorders",
       "family history of bleeding",
       "bleeding in the family",
       "family bleeds",
       "brother bleeds",
       "bled after tooth extraction",
       "bled after a tooth",
       "bled after tooth",
       "bleeds a lot after cuts",
       "bleeds easily",
       "bleeds for long after a cut",
       "hht",
       "osler weber rendu",
       "telangiectasia",
       "telangiectasias",
       "mother bleeds",
       "father bleeds",
       "brother bleeds",
       "sister bleeds",
       "haemophilia",
       "hemophilia",
       "von willebrand"
      ]
     },
     {
      "text": "A virus 1 to 4 weeks before",
      "keywords": ["cold last week", "viral fever", "after viral fever", "recent viral"]
     }
    ],
    "people": [
     {"toM": 24, "add": 0.8}
    ],
    "said": [
     {
      "words": [
       "bruises",
       "bruising",
       "easy bruising",
       "bruises easily",
       "bruise easily",
       "bleeding gums",
       "gum bleeding",
       "gum bleed",
       "bleeding from gums",
       "bleeding from the gums",
       "bleeding from gum",
       "bleeding gum",
       "bleeding from nose and gums",
       "bleeding from gums and nose",
       "petechiae",
       "petechial rash",
       "petechia",
       "purpura",
       "purpuric rash",
       "purple spots",
       "red spots on legs",
       "red spots on skin",
       "ecchymosis",
       "ecchymoses",
       "low platelets",
       "platelets low",
       "platelet low",
       "low platelet",
       "low platelet count",
       "thrombocytopenia",
       "itp",
       "leukaemia",
       "leukemia",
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
      ],
      "add": 1.8
     },
     {
      "words": [
       "haemophilia",
       "hemophilia",
       "von willebrand",
       "vwd",
       "bleeding disorder",
       "bleeding disorders",
       "family history of bleeding",
       "bleeding in the family",
       "family bleeds",
       "brother bleeds",
       "bled after tooth extraction",
       "bled after a tooth",
       "bled after tooth",
       "bleeds a lot after cuts",
       "bleeds easily",
       "bleeds for long after a cut",
       "hht",
       "osler weber rendu",
       "telangiectasia",
       "telangiectasias",
       "mother bleeds",
       "father bleeds",
       "brother bleeds",
       "sister bleeds",
       "haemophilia",
       "hemophilia",
       "von willebrand"
      ],
      "add": 1
     }
    ]
   },
   {
    "id": "leukaemia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pale, tired, bone pain, fevers, large nodes",
      "keywords": [
       "pale",
       "pallor",
       "tired",
       "bone pain",
       "leg pain",
       "weight loss",
       "recurrent fever",
       "swollen glands",
       "neck swelling"
      ]
     },
     {
      "text": "Bruises, petechiae or bleeding gums",
      "keywords": [
       "bruises",
       "bruising",
       "easy bruising",
       "bruises easily",
       "bruise easily",
       "bleeding gums",
       "gum bleeding",
       "gum bleed",
       "bleeding from gums",
       "bleeding from the gums",
       "bleeding from gum",
       "bleeding gum",
       "bleeding from nose and gums",
       "bleeding from gums and nose",
       "petechiae",
       "petechial rash",
       "petechia",
       "purpura",
       "purpuric rash",
       "purple spots",
       "red spots on legs",
       "red spots on skin",
       "ecchymosis",
       "ecchymoses",
       "low platelets",
       "platelets low",
       "platelet low",
       "low platelet",
       "low platelet count",
       "thrombocytopenia",
       "itp",
       "leukaemia",
       "leukemia",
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
     }
    ],
    "onlyHere": true,
    "said": [
     {
      "words": ["bone pain", "pale", "pallor", "recurrent fever", "weight loss"],
      "add": 1.4
     }
    ]
   },
   {
    "id": "dengue",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever, body pain, pain behind the eyes",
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
       "body ache",
       "retro orbital pain",
       "headache"
      ]
     },
     {
      "text": "Dengue around, or the south",
      "keywords": [
       "dengue",
       "dengue in village",
       "dengue season",
       "dengue area",
       "phuentsholing",
       "gelephu",
       "samdrup jongkhar",
       "samtse",
       "ns1 positive",
       "retro orbital pain",
       "pain behind eyes",
       "pain behind the eyes"
      ]
     }
    ],
    "onlyHere": true,
    "said": [
     {
      "words": ["dengue", "ns1 positive"],
      "add": 1
     }
    ]
   },
   {
    "id": "septal-haematoma",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Both sides blocked since the injury",
      "keywords": [
       "both sides blocked",
       "both nostrils blocked",
       "bilateral nasal obstruction",
       "blocked both sides",
       "blocked nose since injury",
       "blocked since injury"
      ]
     },
     {
      "text": "Soft, red or purple swelling of the septum",
      "keywords": [
       "septal haematoma",
       "septal hematoma",
       "septal abscess",
       "septal swelling",
       "swelling of septum",
       "swelling of the septum",
       "swollen septum",
       "septum swollen",
       "boggy septum",
       "purple swelling inside the nose",
       "red swelling inside the nose",
       "cherry red swelling"
      ]
     },
     {
      "text": "Fever, or pain that grows",
      "keywords": ["fever", "febrile", "increasing pain", "worsening pain", "severe pain", "throbbing pain", "throbbing"]
     }
    ],
    "onlyHere": true,
    "said": [
     {
      "words": [
       "septal haematoma",
       "septal hematoma",
       "septal abscess",
       "septal swelling",
       "swelling of septum",
       "swelling of the septum",
       "swollen septum",
       "septum swollen",
       "boggy septum",
       "purple swelling inside the nose",
       "red swelling inside the nose",
       "cherry red swelling"
      ],
      "add": 1.5
     },
     {
      "words": ["both sides blocked", "both nostrils blocked", "blocked both sides"],
      "add": 0.6
     }
    ]
   },
   {
    "id": "head-injury",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Knocked out, vomiting, seizure or drowsy",
      "keywords": [
       "loss of consciousness",
       "unconscious",
       "knocked out",
       "loc",
       "vomiting",
       "vomited",
       "seizure",
       "drowsy",
       "confused",
       "amnesia",
       "cannot remember"
      ]
     },
     {
      "text": "Black eyes, or blood from the ear",
      "keywords": ["black eyes", "raccoon eyes", "battle sign", "bleeding from ear", "blood from ear"]
     },
     {
      "text": "Fall from a height or a crash",
      "keywords": [
       "head injury",
       "after head injury",
       "fall from height",
       "fell from height",
       "hit head",
       "head trauma",
       "skull fracture",
       "base of skull fracture",
       "basal skull fracture",
       "rta",
       "road traffic accident",
       "fell from tree",
       "fell from a tree",
       "fell from roof",
       "black eyes",
       "accident",
       "motor accident"
      ]
     }
    ],
    "onlyHere": true,
    "said": [
     {
      "words": ["loss of consciousness", "unconscious", "vomiting", "drowsy", "seizure"],
      "add": 1
     }
    ]
   },
   {
    "id": "csf-rhinorrhoea",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Clear, salty, more on bending forward",
      "keywords": [
       "csf leak",
       "csf rhinorrhoea",
       "csf rhinorrhea",
       "csf from nose",
       "cerebrospinal fluid leak",
       "csf leakage",
       "salty fluid",
       "salty taste",
       "salty taste in throat",
       "halo sign",
       "clear fluid from nose",
       "clear fluid from the nose",
       "clear fluid from left nostril",
       "clear fluid from right nostril",
       "clear fluid from one nostril",
       "clear drip from nose",
       "clear drip from one nostril",
       "clear drip from left nostril",
       "clear drip from right nostril",
       "clear fluid dripping from nose",
       "clear discharge from one nostril",
       "clear discharge from left nostril",
       "clear discharge from right nostril",
       "clear discharge one nostril",
       "watery fluid from nose",
       "watery fluid from the nose",
       "watery fluid from left nostril",
       "watery fluid from right nostril",
       "watery fluid from one nostril",
       "watery drip from nose",
       "watery drip from one nostril",
       "watery drip from left nostril",
       "watery drip from right nostril",
       "watery fluid dripping from nose",
       "watery discharge from one nostril",
       "watery discharge from left nostril",
       "watery discharge from right nostril",
       "watery discharge one nostril",
       "clear watery fluid from nose",
       "clear watery fluid from the nose",
       "clear watery fluid from left nostril",
       "clear watery fluid from right nostril",
       "clear watery fluid from one nostril",
       "clear watery drip from nose",
       "clear watery drip from one nostril",
       "clear watery drip from left nostril",
       "clear watery drip from right nostril",
       "clear watery fluid dripping from nose",
       "clear watery discharge from one nostril",
       "clear watery discharge from left nostril",
       "clear watery discharge from right nostril",
       "clear watery discharge one nostril",
       "colourless fluid from nose",
       "colourless fluid from the nose",
       "colourless fluid from left nostril",
       "colourless fluid from right nostril",
       "colourless fluid from one nostril",
       "colourless drip from nose",
       "colourless drip from one nostril",
       "colourless drip from left nostril",
       "colourless drip from right nostril",
       "colourless fluid dripping from nose",
       "colourless discharge from one nostril",
       "colourless discharge from left nostril",
       "colourless discharge from right nostril",
       "colourless discharge one nostril",
       "clear salty fluid from nose",
       "clear salty fluid from the nose",
       "clear salty fluid from left nostril",
       "clear salty fluid from right nostril",
       "clear salty fluid from one nostril",
       "clear salty drip from nose",
       "clear salty drip from one nostril",
       "clear salty drip from left nostril",
       "clear salty drip from right nostril",
       "clear salty fluid dripping from nose",
       "clear salty discharge from one nostril",
       "clear salty discharge from left nostril",
       "clear salty discharge from right nostril",
       "clear salty discharge one nostril",
       "fluid leaking from nose",
       "fluid dripping from nose",
       "water dripping from one nostril",
       "nose drips when bending",
       "drips on bending forward",
       "drips when bending forward",
       "clear fluid nose",
       "watery discharge from one side of nose",
       "on bending",
       "bending forward",
       "clear",
       "watery"
      ]
     },
     {
      "text": "Head injury, or surgery on the nose or brain",
      "keywords": [
       "head injury",
       "after head injury",
       "fall from height",
       "fell from height",
       "hit head",
       "head trauma",
       "skull fracture",
       "base of skull fracture",
       "basal skull fracture",
       "rta",
       "road traffic accident",
       "fell from tree",
       "fell from a tree",
       "fell from roof",
       "black eyes",
       "raccoon eyes",
       "battle sign",
       "since accident",
       "since the accident",
       "since injury",
       "since the injury",
       "since fall",
       "since the fall",
       "after nose surgery",
       "after nasal surgery",
       "after sinus surgery",
       "after pituitary surgery",
       "after brain surgery",
       "after surgery",
       "after operation",
       "after accident",
       "after fall",
       "after a fall",
       "face injury",
       "facial injury"
      ]
     },
     {
      "text": "Neck stiffness, or meningitis before",
      "keywords": ["neck stiffness", "stiff neck", "meningitis", "previous meningitis"]
     }
    ],
    "said": [
     {
      "words": [
       "csf leak",
       "csf rhinorrhoea",
       "csf rhinorrhea",
       "csf from nose",
       "cerebrospinal fluid leak",
       "csf leakage",
       "salty fluid"
      ],
      "add": 1.5
     },
     {
      "words": [
       "head injury",
       "after head injury",
       "fall from height",
       "fell from height",
       "hit head",
       "head trauma",
       "skull fracture",
       "base of skull fracture",
       "basal skull fracture",
       "rta",
       "road traffic accident",
       "fell from tree",
       "fell from a tree",
       "fell from roof",
       "black eyes",
       "raccoon eyes",
       "battle sign",
       "since accident",
       "since the accident",
       "since injury",
       "since the injury",
       "since fall",
       "since the fall",
       "after nose surgery",
       "after nasal surgery",
       "after sinus surgery",
       "after pituitary surgery",
       "after brain surgery",
       "after surgery",
       "after operation",
       "after accident",
       "after fall",
       "after a fall",
       "face injury",
       "facial injury"
      ],
      "add": 0.6
     }
    ]
   },
   {
    "id": "sinusitis-spread",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Swollen eyelid, bulging eye, diplopia",
      "keywords": [
       "eyelid swelling",
       "swelling of eyelid",
       "swelling of the eyelid",
       "swelling of eyelids",
       "swollen eyelid",
       "swollen eyelids",
       "swollen eye",
       "eye swelling",
       "eye swollen",
       "swelling of eye",
       "swelling of the eye",
       "swelling around eye",
       "swelling around the eye",
       "swelling round the eye",
       "swelling around eyes",
       "periorbital swelling",
       "periorbital oedema",
       "periorbital edema",
       "periorbital cellulitis",
       "orbital cellulitis",
       "red swollen eye",
       "proptosis",
       "bulging eye",
       "eye bulging",
       "eye pushed forward",
       "painful eye movement",
       "painful eye movements",
       "pain on eye movement",
       "pain on moving the eye",
       "pain on moving eye",
       "double vision",
       "diplopia",
       "seeing double",
       "ophthalmoplegia",
       "cannot move eye",
       "reduced vision",
       "blurred vision",
       "blurring of vision",
       "loss of vision",
       "poor vision",
       "vision loss",
       "ptosis",
       "drooping eyelid",
       "cavernous sinus thrombosis",
       "cavernous sinus"
      ]
     },
     {
      "text": "Headache, vomiting, drowsy, stiff neck",
      "keywords": [
       "neck stiffness",
       "stiff neck",
       "neck stiff",
       "drowsy",
       "drowsiness",
       "confused",
       "confusion",
       "altered sensorium",
       "altered consciousness",
       "seizure",
       "seizures",
       "convulsion",
       "convulsions",
       "fits",
       "photophobia",
       "severe headache",
       "worst headache",
       "weakness of one side",
       "hemiparesis",
       "irritable and drowsy",
       "swelling of forehead",
       "forehead swelling",
       "swelling over forehead",
       "potts puffy tumour",
       "brain abscess"
      ]
     },
     {
      "text": "High fever",
      "keywords": ["high fever", "high grade fever", "toxic"]
     }
    ],
    "said": [
     {
      "words": [
       "eyelid swelling",
       "swelling of eyelid",
       "swelling of the eyelid",
       "swelling of eyelids",
       "swollen eyelid",
       "swollen eyelids",
       "swollen eye",
       "eye swelling",
       "eye swollen",
       "swelling of eye",
       "swelling of the eye",
       "swelling around eye",
       "swelling around the eye",
       "swelling round the eye",
       "swelling around eyes",
       "periorbital swelling",
       "periorbital oedema",
       "periorbital edema",
       "periorbital cellulitis",
       "orbital cellulitis",
       "red swollen eye",
       "proptosis",
       "bulging eye",
       "eye bulging",
       "eye pushed forward",
       "painful eye movement",
       "painful eye movements",
       "pain on eye movement",
       "pain on moving the eye",
       "pain on moving eye",
       "double vision",
       "diplopia",
       "seeing double",
       "ophthalmoplegia",
       "cannot move eye",
       "reduced vision",
       "blurred vision",
       "blurring of vision",
       "loss of vision",
       "poor vision",
       "vision loss",
       "ptosis",
       "drooping eyelid",
       "cavernous sinus thrombosis",
       "cavernous sinus"
      ],
      "add": 2.2
     },
     {
      "words": [
       "neck stiffness",
       "stiff neck",
       "neck stiff",
       "drowsy",
       "drowsiness",
       "confused",
       "confusion",
       "altered sensorium",
       "altered consciousness",
       "seizure",
       "seizures",
       "convulsion",
       "convulsions",
       "fits",
       "photophobia",
       "severe headache",
       "worst headache",
       "weakness of one side",
       "hemiparesis",
       "irritable and drowsy",
       "swelling of forehead",
       "forehead swelling",
       "swelling over forehead",
       "potts puffy tumour",
       "brain abscess"
      ],
      "add": 1.4
     }
    ]
   },
   {
    "id": "pneumonia",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Tachypnoea, indrawing",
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
      "text": "Fever, not drinking",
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
       "not drinking",
       "poor feeding",
       "not feeding"
      ]
     }
    ],
    "onlyHere": true,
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
      "add": 2.4
     }
    ]
   },
   {
    "id": "bronchiolitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Under 2 years, a viral URTI, then tachypnoea or wheeze",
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
       "wheezing"
      ]
     },
     {
      "text": "Feeds less",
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
    "toM": 24,
    "onlyHere": true,
    "people": [
     {"toM": 12, "add": 0.4}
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
       "wheeze",
       "wheezing"
      ],
      "add": 2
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
       "does not suck"
      ],
      "add": 0.6
     }
    ]
   },
   {
    "id": "measles-rubella",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever, red eyes, rash from the face down",
      "keywords": ["rash", "red eyes", "conjunctivitis", "maculopapular rash", "koplik", "fever with rash"]
     },
     {
      "text": "Not vaccinated, or a contact",
      "keywords": ["not vaccinated", "unvaccinated", "contact with measles", "measles contact"]
     }
    ],
    "onlyHere": true,
    "said": [
     {
      "words": ["rash", "red rash", "maculopapular rash", "koplik"],
      "add": 2.8
     },
     {
      "words": ["red eyes", "conjunctivitis"],
      "add": 0.8
     }
    ]
   },
   {
    "id": "diphtheria",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Blood-stained discharge, sore throat, grey membrane",
      "keywords": ["membrane", "grey patch", "sore throat", "blood stained discharge", "hoarse", "hoarseness"]
     },
     {
      "text": "Vaccines missed, swollen neck",
      "keywords": ["not vaccinated", "unvaccinated", "not immunized", "bull neck", "swollen neck"]
     }
    ],
    "onlyHere": true,
    "said": [
     {
      "words": ["membrane", "grey patch", "bull neck"],
      "add": 2.6
     },
     {
      "words": ["not vaccinated", "unvaccinated", "not immunized"],
      "add": 0.9
     }
    ]
   },
   {
    "id": "jna",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "One side blocked",
      "keywords": [
       "one sided nasal obstruction",
       "one sided nasal block",
       "one sided nasal blockage",
       "one sided nasal discharge",
       "one sided nose block",
       "one sided blocked nose",
       "one sided nose blocked",
       "one sided nose discharge",
       "one sided nasal congestion",
       "one sided runny nose",
       "one sided running nose",
       "one sided nasal polyp",
       "discharge from left nostril",
       "discharge from right nostril",
       "discharge from one nostril",
       "discharge from left nose",
       "discharge from right nose",
       "discharge from left side of nose",
       "discharge from right side of nose",
       "discharge from left side of the nose",
       "discharge from right side of the nose",
       "discharge from one side of nose",
       "discharge from one side of the nose",
       "discharge from left nasal cavity",
       "discharge from right nasal cavity",
       "discharge from one side nose",
       "discharge from left naris",
       "discharge from right naris",
       "discharge from nostril of left side",
       "discharge from nostril of right side",
       "discharge from the left nostril",
       "discharge from the right nostril",
       "pus from left nostril",
       "pus from right nostril",
       "pus from one nostril",
       "pus from left nose",
       "pus from right nose",
       "pus from left side of nose",
       "pus from right side of nose",
       "pus from left side of the nose",
       "pus from right side of the nose",
       "pus from one side of nose",
       "pus from one side of the nose",
       "pus from left nasal cavity",
       "pus from right nasal cavity",
       "pus from one side nose",
       "pus from left naris",
       "pus from right naris",
       "pus from nostril of left side",
       "pus from nostril of right side",
       "pus from the left nostril",
       "pus from the right nostril",
       "blocked left nostril",
       "blocked right nostril",
       "blocked one nostril",
       "blocked left nose",
       "blocked right nose",
       "blocked left side of nose",
       "blocked right side of nose",
       "blocked left side of the nose",
       "blocked right side of the nose",
       "blocked one side of nose",
       "blocked one side of the nose",
       "blocked left nasal cavity",
       "blocked right nasal cavity",
       "blocked one side nose",
       "blocked left naris",
       "blocked right naris",
       "blocked nostril of left side",
       "blocked nostril of right side",
       "blocked the left nostril",
       "blocked the right nostril",
       "blockage of left nostril",
       "blockage of right nostril",
       "blockage of one nostril",
       "blockage of left nose",
       "blockage of right nose",
       "blockage of left side of nose",
       "blockage of right side of nose",
       "blockage of left side of the nose",
       "blockage of right side of the nose",
       "blockage of one side of nose",
       "blockage of one side of the nose",
       "blockage of left nasal cavity",
       "blockage of right nasal cavity",
       "blockage of one side nose",
       "blockage of left naris",
       "blockage of right naris",
       "blockage of nostril of left side",
       "blockage of nostril of right side",
       "blockage of the left nostril",
       "blockage of the right nostril",
       "obstruction of left nostril",
       "obstruction of right nostril",
       "obstruction of one nostril",
       "obstruction of left nose",
       "obstruction of right nose",
       "obstruction of left side of nose",
       "obstruction of right side of nose",
       "obstruction of left side of the nose",
       "obstruction of right side of the nose",
       "obstruction of one side of nose",
       "obstruction of one side of the nose",
       "obstruction of left nasal cavity",
       "obstruction of right nasal cavity",
       "obstruction of one side nose",
       "obstruction of left naris",
       "obstruction of right naris",
       "obstruction of nostril of left side",
       "obstruction of nostril of right side",
       "obstruction of the left nostril",
       "obstruction of the right nostril",
       "left nostril blocked",
       "left nostril block",
       "left nostril blockage",
       "left nostril obstruction",
       "left nostril discharge",
       "left nostril is blocked",
       "left nostril obstructed",
       "right nostril blocked",
       "right nostril block",
       "right nostril blockage",
       "right nostril obstruction",
       "right nostril discharge",
       "right nostril is blocked",
       "right nostril obstructed",
       "one nostril blocked",
       "one nostril block",
       "one nostril blockage",
       "one nostril obstruction",
       "one nostril discharge",
       "one nostril is blocked",
       "one nostril obstructed",
       "left nose blocked",
       "left nose block",
       "left nose blockage",
       "left nose obstruction",
       "left nose discharge",
       "left nose is blocked",
       "left nose obstructed",
       "right nose blocked",
       "right nose block",
       "right nose blockage",
       "right nose obstruction",
       "right nose discharge",
       "right nose is blocked",
       "right nose obstructed",
       "left side of nose blocked",
       "left side of nose block",
       "left side of nose blockage",
       "left side of nose obstruction",
       "left side of nose discharge",
       "left side of nose is blocked",
       "left side of nose obstructed",
       "right side of nose blocked",
       "right side of nose block",
       "right side of nose blockage",
       "right side of nose obstruction",
       "right side of nose discharge",
       "right side of nose is blocked",
       "right side of nose obstructed",
       "left side of the nose blocked",
       "left side of the nose block",
       "left side of the nose blockage",
       "left side of the nose obstruction",
       "left side of the nose discharge",
       "left side of the nose is blocked",
       "left side of the nose obstructed",
       "right side of the nose blocked",
       "right side of the nose block",
       "right side of the nose blockage",
       "right side of the nose obstruction",
       "right side of the nose discharge",
       "right side of the nose is blocked",
       "right side of the nose obstructed",
       "one side of nose blocked",
       "one side of nose block",
       "one side of nose blockage",
       "one side of nose obstruction",
       "one side of nose discharge",
       "one side of nose is blocked",
       "one side of nose obstructed",
       "one side of the nose blocked",
       "one side of the nose block",
       "one side of the nose blockage",
       "one side of the nose obstruction",
       "one side of the nose discharge",
       "one side of the nose is blocked",
       "one side of the nose obstructed",
       "left nasal cavity blocked",
       "left nasal cavity block",
       "left nasal cavity blockage",
       "left nasal cavity obstruction",
       "left nasal cavity discharge",
       "left nasal cavity is blocked",
       "left nasal cavity obstructed",
       "right nasal cavity blocked",
       "right nasal cavity block",
       "right nasal cavity blockage",
       "right nasal cavity obstruction",
       "right nasal cavity discharge",
       "right nasal cavity is blocked",
       "right nasal cavity obstructed",
       "one side nose blocked",
       "one side nose block",
       "one side nose blockage",
       "one side nose obstruction",
       "one side nose discharge",
       "one side nose is blocked",
       "one side nose obstructed",
       "left naris blocked",
       "left naris block",
       "left naris blockage",
       "left naris obstruction",
       "left naris discharge",
       "left naris is blocked",
       "left naris obstructed",
       "right naris blocked",
       "right naris block",
       "right naris blockage",
       "right naris obstruction",
       "right naris discharge",
       "right naris is blocked",
       "right naris obstructed",
       "nostril of left side blocked",
       "nostril of left side block",
       "nostril of left side blockage",
       "nostril of left side obstruction",
       "nostril of left side discharge",
       "nostril of left side is blocked",
       "nostril of left side obstructed",
       "nostril of right side blocked",
       "nostril of right side block",
       "nostril of right side blockage",
       "nostril of right side obstruction",
       "nostril of right side discharge",
       "nostril of right side is blocked",
       "nostril of right side obstructed",
       "the left nostril blocked",
       "the left nostril block",
       "the left nostril blockage",
       "the left nostril obstruction",
       "the left nostril discharge",
       "the left nostril is blocked",
       "the left nostril obstructed",
       "the right nostril blocked",
       "the right nostril block",
       "the right nostril blockage",
       "the right nostril obstruction",
       "the right nostril discharge",
       "the right nostril is blocked",
       "the right nostril obstructed",
       "blood stained discharge from left nostril",
       "blood stained discharge from right nostril",
       "blood stained discharge from one nostril",
       "blood stained discharge from left nose",
       "blood stained discharge from right nose",
       "blood stained discharge from left side of nose",
       "blood stained discharge from right side of nose",
       "blood stained discharge from one side of nose",
       "bloodstained discharge from left nostril",
       "bloodstained discharge from right nostril",
       "bloodstained discharge from one nostril",
       "bloodstained discharge from left nose",
       "bloodstained discharge from right nose",
       "bloodstained discharge from left side of nose",
       "bloodstained discharge from right side of nose",
       "bloodstained discharge from one side of nose",
       "bloody discharge from left nostril",
       "bloody discharge from right nostril",
       "bloody discharge from one nostril",
       "bloody discharge from left nose",
       "bloody discharge from right nose",
       "bloody discharge from left side of nose",
       "bloody discharge from right side of nose",
       "bloody discharge from one side of nose",
       "foul discharge from left nostril",
       "foul discharge from right nostril",
       "foul discharge from one nostril",
       "foul discharge from left nose",
       "foul discharge from right nose",
       "foul discharge from left side of nose",
       "foul discharge from right side of nose",
       "foul discharge from one side of nose",
       "foul smelling discharge from left nostril",
       "foul smelling discharge from right nostril",
       "foul smelling discharge from one nostril",
       "foul smelling discharge from left nose",
       "foul smelling discharge from right nose",
       "foul smelling discharge from left side of nose",
       "foul smelling discharge from right side of nose",
       "foul smelling discharge from one side of nose",
       "smelly discharge from left nostril",
       "smelly discharge from right nostril",
       "smelly discharge from one nostril",
       "smelly discharge from left nose",
       "smelly discharge from right nose",
       "smelly discharge from left side of nose",
       "smelly discharge from right side of nose",
       "smelly discharge from one side of nose",
       "bad smelling discharge from left nostril",
       "bad smelling discharge from right nostril",
       "bad smelling discharge from one nostril",
       "bad smelling discharge from left nose",
       "bad smelling discharge from right nose",
       "bad smelling discharge from left side of nose",
       "bad smelling discharge from right side of nose",
       "bad smelling discharge from one side of nose",
       "purulent discharge from left nostril",
       "purulent discharge from right nostril",
       "purulent discharge from one nostril",
       "purulent discharge from left nose",
       "purulent discharge from right nose",
       "purulent discharge from left side of nose",
       "purulent discharge from right side of nose",
       "purulent discharge from one side of nose",
       "yellow discharge from left nostril",
       "yellow discharge from right nostril",
       "yellow discharge from one nostril",
       "yellow discharge from left nose",
       "yellow discharge from right nose",
       "yellow discharge from left side of nose",
       "yellow discharge from right side of nose",
       "yellow discharge from one side of nose",
       "green discharge from left nostril",
       "green discharge from right nostril",
       "green discharge from one nostril",
       "green discharge from left nose",
       "green discharge from right nose",
       "green discharge from left side of nose",
       "green discharge from right side of nose",
       "green discharge from one side of nose",
       "thick discharge from left nostril",
       "thick discharge from right nostril",
       "thick discharge from one nostril",
       "thick discharge from left nose",
       "thick discharge from right nose",
       "thick discharge from left side of nose",
       "thick discharge from right side of nose",
       "thick discharge from one side of nose",
       "pus discharge from left nostril",
       "pus discharge from right nostril",
       "pus discharge from one nostril",
       "pus discharge from left nose",
       "pus discharge from right nose",
       "pus discharge from left side of nose",
       "pus discharge from right side of nose",
       "pus discharge from one side of nose",
       "watery discharge from left nostril",
       "watery discharge from right nostril",
       "watery discharge from one nostril",
       "watery discharge from left nose",
       "watery discharge from right nose",
       "watery discharge from left side of nose",
       "watery discharge from right side of nose",
       "watery discharge from one side of nose",
       "clear discharge from left nostril",
       "clear discharge from right nostril",
       "clear discharge from one nostril",
       "clear discharge from left nose",
       "clear discharge from right nose",
       "clear discharge from left side of nose",
       "clear discharge from right side of nose",
       "clear discharge from one side of nose",
       "unable to breathe through left nostril",
       "unable to breathe through right nostril",
       "unable to breathe through one nostril",
       "unable to breathe from left nostril",
       "unable to breathe from right nostril",
       "unable to breathe from one nostril",
       "cannot breathe through left nostril",
       "cannot breathe through right nostril",
       "cannot breathe through one nostril",
       "cannot breathe from left nostril",
       "cannot breathe from right nostril",
       "cannot breathe from one nostril",
       "cant breathe through left nostril",
       "cant breathe through right nostril",
       "cant breathe through one nostril",
       "cant breathe from left nostril",
       "cant breathe from right nostril",
       "cant breathe from one nostril",
       "difficulty breathing through left nostril",
       "difficulty breathing through right nostril",
       "difficulty breathing through one nostril",
       "difficulty breathing from left nostril",
       "difficulty breathing from right nostril",
       "difficulty breathing from one nostril",
       "not able to breathe through left nostril",
       "not able to breathe through right nostril",
       "not able to breathe through one nostril",
       "not able to breathe from left nostril",
       "not able to breathe from right nostril",
       "not able to breathe from one nostril",
       "growth in left nostril",
       "growth in right nostril",
       "growth in one nostril",
       "growth left nostril",
       "growth right nostril",
       "mass in left nostril",
       "mass in right nostril",
       "mass in one nostril",
       "mass left nostril",
       "mass right nostril",
       "lump in left nostril",
       "lump in right nostril",
       "lump in one nostril",
       "lump left nostril",
       "lump right nostril",
       "polyp in left nostril",
       "polyp in right nostril",
       "polyp in one nostril",
       "polyp left nostril",
       "polyp right nostril",
       "swelling in left nostril",
       "swelling in right nostril",
       "swelling in one nostril",
       "swelling left nostril",
       "swelling right nostril",
       "one side blocked",
       "blocked one side",
       "unilateral"
      ]
     },
     {
      "text": "Heavy bleeds, again and again",
      "keywords": [
       "recurrent",
       "recurrent epistaxis",
       "again and again",
       "heavy",
       "profuse",
       "repeated",
       "many times",
       "on and off",
       "massive"
      ]
     },
     {
      "text": "Swollen cheek or bulging eye",
      "keywords": ["cheek swelling", "swelling of cheek", "facial swelling", "proptosis", "bulging eye"]
     }
    ],
    "who": "m",
    "fromM": 120
   },
   {
    "id": "nasal-leech",
    "tag": "Often missed",
    "clues": [
     {
      "text": "Stream or spring water in the last weeks",
      "keywords": [
       "stream water",
       "drank from stream",
       "drinks from stream",
       "drinking stream water",
       "drank stream water",
       "drinks stream water",
       "river water",
       "drank from river",
       "spring water",
       "forest",
       "swimming in pond",
       "swims in pond",
       "swam in river",
       "swims in river",
       "cowherd",
       "cattle herder",
       "cow herder",
       "herder",
       "trekking",
       "face in stream",
       "washed face in stream",
       "washes face in stream",
       "bathes in stream",
       "bathes in river",
       "camping",
       "works in forest",
       "collects firewood"
      ]
     },
     {
      "text": "Something moves inside",
      "keywords": ["something moving", "moving sensation", "crawling sensation", "crawling", "wriggling"]
     },
     {
      "text": "Blood on and off for days, one side",
      "keywords": ["on and off", "off and on", "few days", "one side", "one nostril", "intermittent"]
     },
     {
      "text": "Leech bites before",
      "keywords": ["leech", "leeches", "leech bite", "leech bites"]
     }
    ],
    "said": [
     {
      "words": [
       "stream water",
       "drank from stream",
       "drinks from stream",
       "drinking stream water",
       "drank stream water",
       "drinks stream water",
       "river water",
       "drank from river",
       "spring water",
       "forest",
       "swimming in pond",
       "swims in pond",
       "swam in river",
       "swims in river",
       "cowherd",
       "cattle herder",
       "cow herder",
       "herder",
       "trekking",
       "face in stream",
       "washed face in stream",
       "washes face in stream",
       "bathes in stream",
       "bathes in river",
       "camping",
       "works in forest",
       "collects firewood"
      ],
      "add": 1.2
     },
     {
      "words": [
       "leech in nose",
       "leech in the nose",
       "leech in nostril",
       "leech in the nostril",
       "leech in left nostril",
       "leech in right nostril",
       "leech inside nose",
       "leech inside the nose",
       "leech nose",
       "leech in one nostril",
       "leech from nose",
       "leech from the nose",
       "leech in his nose",
       "leech in her nose",
       "leeches in nose",
       "leeches in the nose",
       "leeches in nostril",
       "leeches in the nostril",
       "leeches in left nostril",
       "leeches in right nostril",
       "leeches inside nose",
       "leeches inside the nose",
       "leeches nose",
       "leeches in one nostril",
       "leeches from nose",
       "leeches from the nose",
       "leeches in his nose",
       "leeches in her nose",
       "leach in nose",
       "leach in the nose",
       "leach in nostril",
       "leach in the nostril",
       "leach in left nostril",
       "leach in right nostril",
       "leach inside nose",
       "leach inside the nose",
       "leach nose",
       "leach in one nostril",
       "leach from nose",
       "leach from the nose",
       "leach in his nose",
       "leach in her nose",
       "a leech in nose",
       "a leech in the nose",
       "a leech in nostril",
       "a leech in the nostril",
       "a leech in left nostril",
       "a leech in right nostril",
       "a leech inside nose",
       "a leech inside the nose",
       "a leech nose",
       "a leech in one nostril",
       "a leech from nose",
       "a leech from the nose",
       "a leech in his nose",
       "a leech in her nose",
       "nasal leech",
       "nose leech",
       "worm in nose",
       "worm in the nose",
       "something moving in nose",
       "something moving in the nose",
       "something moving inside nose",
       "something crawling in nose",
       "something crawling in the nose",
       "worm like thing in nose",
       "worm coming out of nose",
       "worm from nose"
      ],
      "add": 0.5
     }
    ]
   },
   {
    "id": "choanal-atresia",
    "tag": "Often missed",
    "clues": [
     {
      "text": "One side blocked since birth",
      "keywords": ["since birth", "from birth", "since infancy", "always blocked", "same side"]
     }
    ],
    "said": [
     {
      "words": ["since birth", "from birth", "since infancy"],
      "add": 3
     }
    ]
   }
  ],
  "testsFrom": [
   {"from": 0, "score": 1.5}
  ],
  "danger": [
   {
    "id": "feed",
    "ddx": "pneumonia",
    "sites": ["cold", "water", "blocked", "thick"],
    "text": "Pneumonia or bronchiolitis: tachypnoea, indrawing, wheeze, cannot drink"
   },
   {
    "id": "object",
    "ddx": "nasal-foreign-body",
    "sites": ["oneside", "object", "blocked", "thick", "water"],
    "text": "Foreign body: one side, foul or blood-stained. Button battery: out within the hour"
   },
   {
    "id": "severe",
    "ddx": "posterior-epistaxis",
    "sites": ["bleed", "bleed-fever", "injury-bleed"],
    "atSite": true,
    "text": "Severe epistaxis: not stopped by pressure, down the throat, pale, tachycardia"
   },
   {
    "id": "bleeder",
    "ddx": "bleeding-rash",
    "sites": ["bleed", "bleed-fever"],
    "atSite": true,
    "text": "ITP, haemophilia or leukaemia: bruises, petechiae, gum bleeding, under 2 years, family"
   },
   {
    "id": "dengue",
    "ddx": "dengue",
    "sites": ["bleed", "bleed-fever"],
    "atSite": true,
    "text": "Dengue: fever with epistaxis"
   },
   {
    "id": "haematoma",
    "ddx": "septal-haematoma",
    "sites": ["injury", "injury-bleed", "injury-sore", "injury-blocked"],
    "atSite": true,
    "text": "Septal haematoma: both sides blocked after an injury, soft red septum"
   },
   {
    "id": "head",
    "ddx": "head-injury",
    "sites": ["injury", "injury-bleed", "injury-sore", "injury-blocked", "injury-drip"],
    "atSite": true,
    "text": "Head injury: knocked out, vomiting, drowsy"
   },
   {
    "id": "csf",
    "ddx": "csf-rhinorrhoea",
    "sites": ["injury", "injury-bleed", "injury-sore", "injury-blocked", "injury-drip", "drip"],
    "atSite": true,
    "text": "CSF leak: clear fluid from one side"
   },
   {
    "id": "spread",
    "ddx": "sinusitis-spread",
    "sites": ["cold", "water", "thick", "sore", "blocked", "oneside", "smell"],
    "text": "Orbital cellulitis or brain abscess: swollen lid, diplopia, drowsy, stiff neck"
   },
   {
    "id": "measles",
    "ddx": "measles-rubella",
    "sites": ["cold", "water"],
    "text": "Measles: fever, red eyes, rash from the face down, vaccine missed"
   },
   {
    "id": "larynx",
    "ddx": "nasal-leech",
    "sites": ["leech"],
    "atSite": true,
    "text": "Leech in the larynx: hoarse, haemoptysis, noisy breathing"
   },
   {
    "id": "angiofibroma",
    "ddx": "jna",
    "sites": ["bleed", "oneside", "blocked"],
    "minAgeY": 10,
    "words": [
     "epistaxis",
     "epistaxsis",
     "epistasis",
     "epistaxix",
     "epitaxis",
     "epistxis",
     "anterior epistaxis",
     "posterior epistaxis",
     "recurrent epistaxis",
     "nosebleed",
     "nosebleeds",
     "nose bleed",
     "nose bleeds",
     "nose bleeding",
     "nasal bleed",
     "nasal bleeds",
     "nasal bleeding",
     "nose bled",
     "nose is bleeding",
     "bleeding nose",
     "bleeding nostril",
     "bleeding nostrils",
     "bloody nose",
     "nose blood",
     "blood nose",
     "nose bleedings",
     "nose bldg",
     "bleeding per nose",
     "bleed from nose",
     "bleeding from nose",
     "bleeding from the nose",
     "bleeding from nostril",
     "bleeding from nostrils",
     "bleeding from both nostrils",
     "bleeding from his nose",
     "bleeding from her nose",
     "bleeding through nose",
     "bleeding through the nose",
     "bleeding through nostril",
     "bleeding through nostrils",
     "bleeding through both nostrils",
     "bleeding through his nose",
     "bleeding through her nose",
     "bleed from nose",
     "bleed from the nose",
     "bleed from nostril",
     "bleed from nostrils",
     "bleed from both nostrils",
     "bleed from his nose",
     "bleed from her nose",
     "bleed through nose",
     "bleed through the nose",
     "bleed through nostril",
     "bleed through nostrils",
     "bleed through both nostrils",
     "bleed through his nose",
     "bleed through her nose",
     "bleeds from nose",
     "bleeds from the nose",
     "bleeds from nostril",
     "bleeds from nostrils",
     "bleeds from both nostrils",
     "bleeds from his nose",
     "bleeds from her nose",
     "bleeds through nose",
     "bleeds through the nose",
     "bleeds through nostril",
     "bleeds through nostrils",
     "bleeds through both nostrils",
     "bleeds through his nose",
     "bleeds through her nose",
     "blood from nose",
     "blood from the nose",
     "blood from nostril",
     "blood from nostrils",
     "blood from both nostrils",
     "blood from his nose",
     "blood from her nose",
     "blood through nose",
     "blood through the nose",
     "blood through nostril",
     "blood through nostrils",
     "blood through both nostrils",
     "blood through his nose",
     "blood through her nose",
     "bleeding on and off from nose",
     "bleeding on and off from the nose",
     "bleeding on and off from nostril",
     "bleeding on and off from nostrils",
     "bleeding on and off from both nostrils",
     "bleeding on and off from his nose",
     "bleeding on and off from her nose",
     "bleeding on and off through nose",
     "bleeding on and off through the nose",
     "bleeding on and off through nostril",
     "bleeding on and off through nostrils",
     "bleeding on and off through both nostrils",
     "bleeding on and off through his nose",
     "bleeding on and off through her nose",
     "blood coming from nose",
     "blood coming from the nose",
     "blood coming from nostril",
     "blood coming from nostrils",
     "blood coming from both nostrils",
     "blood coming from his nose",
     "blood coming from her nose",
     "blood coming through nose",
     "blood coming through the nose",
     "blood coming through nostril",
     "blood coming through nostrils",
     "blood coming through both nostrils",
     "blood coming through his nose",
     "blood coming through her nose",
     "blood coming out from nose",
     "blood coming out from the nose",
     "blood coming out from nostril",
     "blood coming out from nostrils",
     "blood coming out from both nostrils",
     "blood coming out from his nose",
     "blood coming out from her nose",
     "blood coming out through nose",
     "blood coming out through the nose",
     "blood coming out through nostril",
     "blood coming out through nostrils",
     "blood coming out through both nostrils",
     "blood coming out through his nose",
     "blood coming out through her nose",
     "profuse bleeding from nose",
     "profuse bleeding from the nose",
     "profuse bleeding from nostril",
     "profuse bleeding from nostrils",
     "profuse bleeding from both nostrils",
     "profuse bleeding from his nose",
     "profuse bleeding from her nose",
     "profuse bleeding through nose",
     "profuse bleeding through the nose",
     "profuse bleeding through nostril",
     "profuse bleeding through nostrils",
     "profuse bleeding through both nostrils",
     "profuse bleeding through his nose",
     "profuse bleeding through her nose",
     "heavy bleeding from nose",
     "heavy bleeding from the nose",
     "heavy bleeding from nostril",
     "heavy bleeding from nostrils",
     "heavy bleeding from both nostrils",
     "heavy bleeding from his nose",
     "heavy bleeding from her nose",
     "heavy bleeding through nose",
     "heavy bleeding through the nose",
     "heavy bleeding through nostril",
     "heavy bleeding through nostrils",
     "heavy bleeding through both nostrils",
     "heavy bleeding through his nose",
     "heavy bleeding through her nose",
     "recurrent bleeding from nose",
     "recurrent bleeding from the nose",
     "recurrent bleeding from nostril",
     "recurrent bleeding from nostrils",
     "recurrent bleeding from both nostrils",
     "recurrent bleeding from his nose",
     "recurrent bleeding from her nose",
     "recurrent bleeding through nose",
     "recurrent bleeding through the nose",
     "recurrent bleeding through nostril",
     "recurrent bleeding through nostrils",
     "recurrent bleeding through both nostrils",
     "recurrent bleeding through his nose",
     "recurrent bleeding through her nose",
     "blood clots from nose",
     "blood clots from the nose",
     "blood clots from nostril",
     "blood clots from nostrils",
     "blood clots from both nostrils",
     "blood clots from his nose",
     "blood clots from her nose",
     "blood clots through nose",
     "blood clots through the nose",
     "blood clots through nostril",
     "blood clots through nostrils",
     "blood clots through both nostrils",
     "blood clots through his nose",
     "blood clots through her nose",
     "haemorrhage from nose",
     "haemorrhage from the nose",
     "haemorrhage from nostril",
     "haemorrhage from nostrils",
     "haemorrhage from both nostrils",
     "haemorrhage from his nose",
     "haemorrhage from her nose",
     "haemorrhage through nose",
     "haemorrhage through the nose",
     "haemorrhage through nostril",
     "haemorrhage through nostrils",
     "haemorrhage through both nostrils",
     "haemorrhage through his nose",
     "haemorrhage through her nose",
     "bleeding from left nostril",
     "bleeding from right nostril",
     "bleeding from one nostril",
     "bleeding from left nose",
     "bleeding from right nose",
     "bleeding from left side of nose",
     "bleeding from right side of nose",
     "bleeding from left side of the nose",
     "bleeding from right side of the nose",
     "bleeding from one side of nose",
     "bleeding from one side of the nose",
     "bleeding from left nasal cavity",
     "bleeding from right nasal cavity",
     "bleeding from one side nose",
     "bleeding from left naris",
     "bleeding from right naris",
     "bleeding from nostril of left side",
     "bleeding from nostril of right side",
     "bleeding from the left nostril",
     "bleeding from the right nostril",
     "bleed from left nostril",
     "bleed from right nostril",
     "bleed from one nostril",
     "bleed from left nose",
     "bleed from right nose",
     "bleed from left side of nose",
     "bleed from right side of nose",
     "bleed from left side of the nose",
     "bleed from right side of the nose",
     "bleed from one side of nose",
     "bleed from one side of the nose",
     "bleed from left nasal cavity",
     "bleed from right nasal cavity",
     "bleed from one side nose",
     "bleed from left naris",
     "bleed from right naris",
     "bleed from nostril of left side",
     "bleed from nostril of right side",
     "bleed from the left nostril",
     "bleed from the right nostril",
     "blood from left nostril",
     "blood from right nostril",
     "blood from one nostril",
     "blood from left nose",
     "blood from right nose",
     "blood from left side of nose",
     "blood from right side of nose",
     "blood from left side of the nose",
     "blood from right side of the nose",
     "blood from one side of nose",
     "blood from one side of the nose",
     "blood from left nasal cavity",
     "blood from right nasal cavity",
     "blood from one side nose",
     "blood from left naris",
     "blood from right naris",
     "blood from nostril of left side",
     "blood from nostril of right side",
     "blood from the left nostril",
     "blood from the right nostril",
     "bleeding through left nostril",
     "bleeding through right nostril",
     "bleeding through one nostril",
     "bleeding through left nose",
     "bleeding through right nose",
     "bleeding through left side of nose",
     "bleeding through right side of nose",
     "bleeding through left side of the nose",
     "bleeding through right side of the nose",
     "bleeding through one side of nose",
     "bleeding through one side of the nose",
     "bleeding through left nasal cavity",
     "bleeding through right nasal cavity",
     "bleeding through one side nose",
     "bleeding through left naris",
     "bleeding through right naris",
     "bleeding through nostril of left side",
     "bleeding through nostril of right side",
     "bleeding through the left nostril",
     "bleeding through the right nostril",
     "bleeding in left nostril",
     "bleeding in right nostril",
     "bleeding in one nostril",
     "bleeding in left nose",
     "bleeding in right nose",
     "bleeding in left side of nose",
     "bleeding in right side of nose",
     "bleeding in left side of the nose",
     "bleeding in right side of the nose",
     "bleeding in one side of nose",
     "bleeding in one side of the nose",
     "bleeding in left nasal cavity",
     "bleeding in right nasal cavity",
     "bleeding in one side nose",
     "bleeding in left naris",
     "bleeding in right naris",
     "bleeding in nostril of left side",
     "bleeding in nostril of right side",
     "bleeding in the left nostril",
     "bleeding in the right nostril",
     "blood in nose",
     "blood in the nose",
     "bleeding in nose",
     "bleeding out of nose",
     "blood out of nose",
     "one sided nasal obstruction",
     "one sided nasal block",
     "one sided nasal blockage",
     "one sided nasal discharge",
     "one sided nose block",
     "one sided blocked nose",
     "one sided nose blocked",
     "one sided nose discharge",
     "one sided nasal congestion",
     "one sided runny nose",
     "one sided running nose",
     "one sided nasal polyp",
     "one sided nasal mass",
     "one sided rhinorrhoea",
     "one sided rhinorrhea",
     "one sided foul nasal discharge",
     "one sided foul smelling nasal discharge",
     "one sided purulent nasal discharge",
     "one sided bloody nasal discharge",
     "one sided blood stained nasal discharge",
     "one side nasal obstruction",
     "one side nasal block",
     "one side nasal blockage",
     "one side nasal discharge",
     "one side nose block",
     "one side blocked nose",
     "one side nose blocked",
     "one side nose discharge",
     "one side nasal congestion",
     "one side runny nose",
     "one side running nose",
     "one side nasal polyp",
     "one side nasal mass",
     "one side rhinorrhoea",
     "one side rhinorrhea",
     "one side foul nasal discharge",
     "one side foul smelling nasal discharge",
     "one side purulent nasal discharge",
     "one side bloody nasal discharge",
     "one side blood stained nasal discharge",
     "unilateral nasal obstruction",
     "unilateral nasal block",
     "unilateral nasal blockage",
     "unilateral nasal discharge",
     "unilateral nose block",
     "unilateral blocked nose",
     "unilateral nose blocked",
     "unilateral nose discharge",
     "unilateral nasal congestion",
     "unilateral runny nose",
     "unilateral running nose",
     "unilateral nasal polyp",
     "unilateral nasal mass",
     "unilateral rhinorrhoea",
     "unilateral rhinorrhea",
     "unilateral foul nasal discharge",
     "unilateral foul smelling nasal discharge",
     "unilateral purulent nasal discharge",
     "unilateral bloody nasal discharge",
     "unilateral blood stained nasal discharge",
     "left sided nasal obstruction",
     "left sided nasal block",
     "left sided nasal blockage",
     "left sided nasal discharge",
     "left sided nose block",
     "left sided blocked nose",
     "left sided nose blocked",
     "left sided nose discharge",
     "left sided nasal congestion",
     "left sided runny nose",
     "left sided running nose",
     "left sided nasal polyp",
     "left sided nasal mass",
     "left sided rhinorrhoea",
     "left sided rhinorrhea",
     "left sided foul nasal discharge",
     "left sided foul smelling nasal discharge",
     "left sided purulent nasal discharge",
     "left sided bloody nasal discharge",
     "left sided blood stained nasal discharge",
     "right sided nasal obstruction",
     "right sided nasal block",
     "right sided nasal blockage",
     "right sided nasal discharge",
     "right sided nose block",
     "right sided blocked nose",
     "right sided nose blocked",
     "right sided nose discharge",
     "right sided nasal congestion",
     "right sided runny nose",
     "right sided running nose",
     "right sided nasal polyp",
     "right sided nasal mass",
     "right sided rhinorrhoea",
     "right sided rhinorrhea",
     "right sided foul nasal discharge",
     "right sided foul smelling nasal discharge",
     "right sided purulent nasal discharge",
     "right sided bloody nasal discharge",
     "right sided blood stained nasal discharge",
     "left side nasal obstruction",
     "left side nasal block",
     "left side nasal blockage",
     "left side nasal discharge",
     "left side nose block",
     "left side blocked nose",
     "left side nose blocked",
     "left side nose discharge",
     "left side nasal congestion",
     "left side runny nose",
     "left side running nose",
     "left side nasal polyp",
     "left side nasal mass",
     "left side rhinorrhoea",
     "left side rhinorrhea",
     "left side foul nasal discharge",
     "left side foul smelling nasal discharge",
     "left side purulent nasal discharge",
     "left side bloody nasal discharge",
     "left side blood stained nasal discharge",
     "right side nasal obstruction",
     "right side nasal block",
     "right side nasal blockage",
     "right side nasal discharge",
     "right side nose block",
     "right side blocked nose",
     "right side nose blocked",
     "right side nose discharge",
     "right side nasal congestion",
     "right side runny nose",
     "right side running nose",
     "right side nasal polyp",
     "right side nasal mass",
     "right side rhinorrhoea",
     "right side rhinorrhea",
     "right side foul nasal discharge",
     "right side foul smelling nasal discharge",
     "right side purulent nasal discharge",
     "right side bloody nasal discharge",
     "right side blood stained nasal discharge",
     "left nasal obstruction",
     "left nasal block",
     "left nasal blockage",
     "left nasal discharge",
     "left nose block",
     "left blocked nose",
     "left nose blocked",
     "left nose discharge",
     "left nasal congestion",
     "left runny nose",
     "left running nose",
     "left nasal polyp",
     "left nasal mass",
     "left rhinorrhoea",
     "left rhinorrhea",
     "left foul nasal discharge",
     "left foul smelling nasal discharge",
     "left purulent nasal discharge",
     "left bloody nasal discharge",
     "left blood stained nasal discharge",
     "right nasal obstruction",
     "right nasal block",
     "right nasal blockage",
     "right nasal discharge",
     "right nose block",
     "right blocked nose",
     "right nose blocked",
     "right nose discharge",
     "right nasal congestion",
     "right runny nose",
     "right running nose",
     "right nasal polyp",
     "right nasal mass",
     "right rhinorrhoea",
     "right rhinorrhea",
     "right foul nasal discharge",
     "right foul smelling nasal discharge",
     "right purulent nasal discharge",
     "right bloody nasal discharge",
     "right blood stained nasal discharge"
    ],
    "text": "Angiofibroma: boy of 10 or more, one side blocked, heavy bleeds"
   }
  ],
  "course": [
   {
    "from": 0,
    "to": 10,
    "sites": ["cold", "water", "itch"],
    "text": "a viral URTI is gone in 7 to 10 days; the cough can last 3 weeks"
   },
   {
    "from": 10.01,
    "to": 20.9,
    "sites": ["cold", "water"],
    "text": "over 10 days without getting better: bacterial sinusitis, or allergy; a cough of 2 weeks needs a TB test (IMNCI)"
   },
   {
    "from": 21,
    "sites": ["cold", "water", "itch", "blocked"],
    "text": "over 3 weeks is not a viral URTI: allergic rhinitis, adenoids, sinusitis"
   },
   {
    "from": 0,
    "to": 9.9,
    "sites": ["thick"],
    "text": "under 10 days it is viral, whatever the colour, unless 39 °C with pus for 3 days, or worse again after getting better"
   },
   {
    "from": 10,
    "sites": ["thick"],
    "text": "10 days or more without getting better: bacterial sinusitis"
   },
   {
    "from": 0,
    "sites": ["oneside"],
    "text": "one side only needs a cause, even on the first day: look for a foreign body"
   },
   {
    "from": 0,
    "sites": ["injury", "injury-bleed", "injury-sore", "injury-blocked"],
    "text": "look at the septum today; a bent nose is set within 1 week in a child"
   },
   {
    "from": 0,
    "sites": ["bleed", "bleed-fever"],
    "text": "count the bleeds, not the days: how long each, which side, how much"
   },
   {
    "from": 0,
    "sites": ["sore"],
    "text": "see again in 2 days; the same day with fever, headache or a swollen lid"
   },
   {
    "from": 0,
    "sites": ["object"],
    "text": "a battery burns within hours; other objects smell and swell within days"
   },
   {
    "from": 0,
    "sites": ["leech"],
    "text": "it can stay for weeks, with bleeding on and off"
   },
   {"from": 0, "to": 10, "text": "a viral URTI is gone in 7 to 10 days"}
  ],
  "do": [
   {
    "text": "Bleeding now: sit up, lean forward, pinch the soft part for 10 minutes by the clock, breathe through the mouth",
    "sites": ["bleed", "bleed-fever", "injury-bleed"],
    "named": true,
    "lead": true
   },
   {
    "text": "Drinks or feeds? Breaths in one full minute, indrawing, SpO₂, temperature",
    "notSites": ["object", "leech", "injury", "bleed", "itch", "oneside", "sore"],
    "lead": true
   },
   {
    "text": "Pulse, BP, pallor; bruises, petechiae, gums, liver and spleen",
    "sites": ["bleed", "bleed-fever", "injury-bleed"],
    "named": true,
    "lead": true
   },
   {"text": "Look inside both nostrils with a good light, and in both ears", "lead": true},
   {
    "text": "No antibiotic for a viral URTI. Fluids, breast milk, saline drops before feeds, soothe the throat with a warm drink; honey only over 1 year",
    "sites": ["cold", "water"],
    "named": true
   },
   {
    "text": "Come back at once with fast or hard breathing, or if the child cannot drink; otherwise in 5 days if no better",
    "sites": ["cold", "water", "blocked"],
    "named": true
   },
   {
    "text": "Fails twice: paraffin gauze pack, an antibiotic while it is in, out in 2 to 3 days, and refer",
    "sites": ["bleed", "bleed-fever", "injury-bleed"],
    "named": true
   },
   {
    "text": "Going home: nails short, paraffin inside the nostrils at night, no picking, water on the bukhari",
    "sites": ["bleed", "bleed-fever"],
    "named": true
   },
   {
    "text": "Feel both sides of the septum with a cotton bud: a soft swelling is drained today",
    "sites": ["injury", "injury-bleed", "injury-sore", "injury-blocked"],
    "named": true
   },
   {
    "text": "GCS, neck, eyes, cheek bones, teeth. No X-ray for the nose alone. Does the story fit?",
    "sites": ["injury", "injury-bleed", "injury-sore", "injury-blocked", "injury-drip"],
    "named": true
   },
   {
    "text": "Dust, animals, damp: wash bedding hot, air the room, no bukhari smoke where the child sleeps",
    "sites": ["itch"],
    "named": true
   },
   {
    "text": "Ask about snoring, pauses in the sleep, hearing and school; height and weight on the chart",
    "sites": ["blocked"],
    "named": true
   },
   {
    "text": "Foreign body: a parent's kiss, then a blunt hook behind it with the child wrapped. One calm try, then refer",
    "sites": ["object", "oneside"],
    "named": true
   },
   {
    "text": "Leech: lignocaine spray or strong salt water, wait until it lets go, take it out whole, press for 10 minutes",
    "sites": ["leech"],
    "named": true
   },
   {
    "text": "Vaccine card: measles, pentavalent",
    "sites": ["cold", "water"],
    "named": true,
    "words": ["rash", "red eyes", "not vaccinated", "unvaccinated"]
   }
  ],
  "avoid": [
   {
    "text": "Sedating antihistamines and steroid injections for allergy",
    "sites": ["itch"],
    "named": true
   },
   {
    "text": "Sedatives and codeine in a child who snores",
    "sites": ["blocked"],
    "named": true,
    "words": [
     "snoring",
     "snores",
     "snores at night",
     "mouth breathing",
     "breathes through mouth",
     "sleeps with mouth open",
     "open mouth",
     "pauses in breathing",
     "stops breathing in sleep",
     "apnoea",
     "apnea",
     "restless sleep",
     "bed wetting",
     "nasal voice"
    ]
   },
   {
    "text": "Cold and cough syrups, chlorphenamine and decongestants under 6 years (never under 2)",
    "sites": ["cold", "water", "blocked", "thick", "itch"],
    "named": true
   },
   {
    "text": "Antibiotics for a viral URTI, or because the discharge is yellow",
    "sites": ["cold", "water", "thick", "itch"],
    "named": true
   },
   {
    "text": "Aspirin",
    "sites": ["cold", "water", "thick"],
    "named": true
   },
   {
    "text": "Head back, or lying flat; ibuprofen and aspirin",
    "sites": ["bleed", "bleed-fever", "injury-bleed"],
    "named": true
   },
   {
    "text": "Forceps on a round object, pushing it back, and a second struggle",
    "sites": ["object", "oneside"],
    "named": true
   },
   {
    "text": "Squeezing or cutting a furuncle of the nose",
    "sites": ["sore"],
    "named": true
   },
   {
    "text": "X-ray of the nose or sinuses",
    "sites": ["injury", "injury-bleed", "injury-sore", "injury-blocked", "thick"],
    "named": true
   }
  ],
  "approach": [
   {
    "title": "First: ill or not?",
    "points": [
     "Cannot drink or breastfeed, vomits everything, drowsy or a seizure: a danger sign, not a viral URTI. Refer.",
     "Fast is 50 breaths or more from 2 to 11 months, 40 or more from 1 to 5 years: pneumonia, whatever the nose does.",
     "Plays, drinks, breathes quietly: a viral URTI needs no test and no antibiotic. A child has several a year."
    ],
    "sources": ["imnci2025", "guide"]
   },
   {
    "title": "One side is never a simple cold",
    "points": [
     "Foul or blood-stained at 1 to 5 years: a foreign body until both nostrils are seen.",
     "Blood on and off after stream water: a leech.",
     "A boy of 10 or more with heavy bleeds: angiofibroma, never a biopsy.",
     "Blocked since birth: choanal atresia."
    ],
    "sources": ["guide", "stg2024"]
   },
   {
    "title": "Epistaxis: who needs tests?",
    "points": [
     "Well child, small bleeds, stops in 10 minutes: none. Nails, paraffin, treat the allergy.",
     "CBC, film, PT, APTT: under 2 years, heavy or long bleeds, bruises, pallor, or a family that bleeds.",
     "Fever: dengue first."
    ],
    "sources": ["guide", "stg2024"]
   },
   {
    "title": "Cold medicines at this age",
    "points": [
     "Under 6 years no cough or cold medicine: no benefit, and deaths in small children. Under 2 never.",
     "Oxymetazoline only from 6 years, 3 days at most.",
     "What helps: paracetamol for pain or a fever that distresses, saline drops, fluids, honey for the cough over 1 year."
    ],
    "sources": ["mhra-cold2009", "fda-cold", "neml2025", "guide"]
   }
  ],
  "alsoConsider": "Also consider: a deviated septum after an old injury, nasal polyps (in a child think of cystic fibrosis), a mass with a neck node or a swollen cheek (lymphoma, rhabdomyosarcoma: refer this week), rhinosporidiosis after pond water, invasive fungal sinusitis in leukaemia or diabetes (black crust: refer now), hypertension, and immune deficiency when sinus and chest infections keep coming.",
  "moreWords": ["cold in child", "runny nose in child"],
  "extraExam": ["general", "growth", "resp-look", "nose-sinuses", "mouth-ears", "ears", "eyes", "nodes", "chest"],
  "siteDdx": {
   "cold": [
    {"id": "viral-uri-bronchitis", "weight": 3.6},
    {"id": "allergic-rhinitis", "weight": 1.4},
    {"id": "influenza", "weight": 1.4},
    {"id": "pneumonia", "weight": 0.7},
    {"id": "bronchiolitis", "weight": 0.7},
    {"id": "acute-sinusitis", "weight": 0.6},
    {"id": "measles-rubella", "weight": 0.3},
    {"id": "adenoids", "weight": 0.4},
    {"id": "nonallergic-rhinitis", "weight": 0.4},
    {"id": "diphtheria", "weight": 0.1},
    {"id": "sinusitis-spread", "weight": 0.1}
   ],
   "water": [
    {"id": "viral-uri-bronchitis", "weight": 3.2},
    {"id": "allergic-rhinitis", "weight": 2.2},
    {"id": "nonallergic-rhinitis", "weight": 0.7},
    {"id": "influenza", "weight": 1.0},
    {"id": "pneumonia", "weight": 0.5},
    {"id": "bronchiolitis", "weight": 0.5},
    {"id": "nasal-foreign-body", "weight": 0.7},
    {"id": "acute-sinusitis", "weight": 0.5},
    {"id": "measles-rubella", "weight": 0.3},
    {"id": "csf-rhinorrhoea", "weight": 0.2},
    {"id": "adenoids", "weight": 0.5},
    {"id": "choanal-atresia", "weight": 0.1}
   ],
   "itch": [
    {"id": "allergic-rhinitis", "weight": 4.0},
    {"id": "viral-uri-bronchitis", "weight": 1.9},
    {"id": "nonallergic-rhinitis", "weight": 0.9},
    {"id": "adenoids", "weight": 0.6},
    {"id": "acute-sinusitis", "weight": 0.3},
    {"id": "nasal-foreign-body", "weight": 0.2}
   ],
   "blocked": [
    {"id": "viral-uri-bronchitis", "weight": 2.6},
    {"id": "allergic-rhinitis", "weight": 2.3},
    {"id": "adenoids", "weight": 2.5},
    {"id": "nasal-foreign-body", "weight": 1.0},
    {"id": "acute-sinusitis", "weight": 0.9},
    {"id": "nonallergic-rhinitis", "weight": 0.8},
    {"id": "choanal-atresia", "weight": 0.3},
    {"id": "septal-haematoma", "weight": 0.2},
    {"id": "sinusitis-spread", "weight": 0.2},
    {"id": "jna", "weight": 0.8},
    {"id": "bronchiolitis", "weight": 0.4}
   ],
   "thick": [
    {"id": "viral-uri-bronchitis", "weight": 3.0},
    {"id": "acute-sinusitis", "weight": 2.6},
    {"id": "nasal-foreign-body", "weight": 1.6},
    {"id": "adenoids", "weight": 0.9},
    {"id": "allergic-rhinitis", "weight": 0.6},
    {"id": "sinusitis-spread", "weight": 0.6},
    {"id": "diphtheria", "weight": 0.3},
    {"id": "nasal-vestibulitis", "weight": 0.3},
    {"id": "choanal-atresia", "weight": 0.2}
   ],
   "oneside": [
    {"id": "nasal-foreign-body", "weight": 4.2},
    {"id": "acute-sinusitis", "weight": 1.5},
    {"id": "nasal-leech", "weight": 1.0},
    {"id": "choanal-atresia", "weight": 0.8},
    {"id": "adenoids", "weight": 0.6},
    {"id": "allergic-rhinitis", "weight": 0.5},
    {"id": "jna", "weight": 2.2},
    {"id": "diphtheria", "weight": 0.4},
    {"id": "nasal-vestibulitis", "weight": 0.5},
    {"id": "septal-haematoma", "weight": 0.3}
   ],
   "bleed": [
    {"id": "anterior-epistaxis", "weight": 4.0},
    {"id": "bleeding-rash", "weight": 1.4},
    {"id": "allergic-rhinitis", "weight": 1.2},
    {"id": "posterior-epistaxis", "weight": 1.2},
    {"id": "nasal-foreign-body", "weight": 1.1},
    {"id": "nasal-leech", "weight": 0.9},
    {"id": "nasal-vestibulitis", "weight": 0.9},
    {"id": "leukaemia", "weight": 0.8},
    {"id": "dengue", "weight": 0.7},
    {"id": "jna", "weight": 1.4},
    {"id": "nasal-fracture", "weight": 0.3}
   ],
   "injury": [
    {"id": "nasal-fracture", "weight": 3.2},
    {"id": "septal-haematoma", "weight": 2.9},
    {"id": "head-injury", "weight": 2.2},
    {"id": "csf-rhinorrhoea", "weight": 1.5},
    {"id": "anterior-epistaxis", "weight": 1.6},
    {"id": "posterior-epistaxis", "weight": 0.5}
   ],
   "sore": [
    {"id": "nasal-vestibulitis", "weight": 3.6},
    {"id": "sinusitis-spread", "weight": 1.1},
    {"id": "nasal-foreign-body", "weight": 1.0},
    {"id": "septal-haematoma", "weight": 0.8},
    {"id": "allergic-rhinitis", "weight": 0.3}
   ],
   "object": [
    {"id": "nasal-foreign-body", "weight": 5.0},
    {"id": "nasal-leech", "weight": 0.8}
   ],
   "leech": [
    {"id": "nasal-leech", "weight": 4.4},
    {"id": "nasal-foreign-body", "weight": 1.0},
    {"id": "anterior-epistaxis", "weight": 0.6}
   ],
   "drip": [
    {"id": "csf-rhinorrhoea", "weight": 3.4},
    {"id": "head-injury", "weight": 1.6},
    {"id": "allergic-rhinitis", "weight": 1.4},
    {"id": "nasal-foreign-body", "weight": 1.2},
    {"id": "viral-uri-bronchitis", "weight": 1.0}
   ],
   "smell": [
    {"id": "viral-uri-bronchitis", "weight": 2.4},
    {"id": "influenza", "weight": 1.8},
    {"id": "allergic-rhinitis", "weight": 1.8},
    {"id": "adenoids", "weight": 1.6},
    {"id": "acute-sinusitis", "weight": 1.1},
    {"id": "head-injury", "weight": 0.7},
    {"id": "nasal-foreign-body", "weight": 0.6}
   ],
   "hit": [
    {"id": "nasal-fracture", "weight": 1.0}
   ],
   "fever": [
    {"id": "dengue", "weight": 1.0}
   ],
   "headhit": [
    {"id": "head-injury", "weight": 1.0}
   ],
   "injury-bleed": [
    {"id": "nasal-fracture", "weight": 3.0},
    {"id": "anterior-epistaxis", "weight": 2.8},
    {"id": "septal-haematoma", "weight": 2.5},
    {"id": "head-injury", "weight": 2.2},
    {"id": "csf-rhinorrhoea", "weight": 1.4},
    {"id": "posterior-epistaxis", "weight": 1.1},
    {"id": "bleeding-rash", "weight": 0.8}
   ],
   "injury-sore": [
    {"id": "nasal-fracture", "weight": 3.2},
    {"id": "septal-haematoma", "weight": 2.9},
    {"id": "head-injury", "weight": 2.0},
    {"id": "csf-rhinorrhoea", "weight": 1.2},
    {"id": "anterior-epistaxis", "weight": 0.8}
   ],
   "injury-blocked": [
    {"id": "septal-haematoma", "weight": 3.7},
    {"id": "nasal-fracture", "weight": 3.0},
    {"id": "head-injury", "weight": 1.8},
    {"id": "csf-rhinorrhoea", "weight": 1.2},
    {"id": "anterior-epistaxis", "weight": 0.8}
   ],
   "bleed-fever": [
    {"id": "dengue", "weight": 3.6},
    {"id": "anterior-epistaxis", "weight": 2.6},
    {"id": "bleeding-rash", "weight": 2.4},
    {"id": "leukaemia", "weight": 1.8},
    {"id": "posterior-epistaxis", "weight": 1.4},
    {"id": "viral-uri-bronchitis", "weight": 1.2},
    {"id": "measles-rubella", "weight": 0.3}
   ],
   "injury-drip": [
    {"id": "csf-rhinorrhoea", "weight": 3.8},
    {"id": "head-injury", "weight": 2.6},
    {"id": "viral-uri-bronchitis", "weight": 1.0},
    {"id": "allergic-rhinitis", "weight": 0.8}
   ]
  }
 }
});
