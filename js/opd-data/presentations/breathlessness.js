OPD_DATA.add("presentations", {
 "breathlessness": {
  "title": "Breathlessness",
  "synonyms": [
   "breathless",
   "shortness of breath",
   "short of breath",
   "short breath",
   "shortness of breathe",
   "breath shortness",
   "breathlesness",
   "breathlessnes",
   "shortness breath",
   "sob",
   "difficulty breathing",
   "difficulty in breathing",
   "difficulty with breathing",
   "difficulty to breathe",
   "difficult breathing",
   "difficulty breath",
   "difficulty of breathing",
   "feeling suffocated",
   "suffocated",
   "cannot get enough air",
   "not getting enough air",
   "not enough air",
   "puffing",
   "hyperventilation",
   "hyperventilating",
   "breathing difficulty",
   "breathing difficulties",
   "breathing problem",
   "breathing problems",
   "breathing trouble",
   "problem breathing",
   "problem in breathing",
   "problem with breathing",
   "trouble breathing",
   "trouble in breathing",
   "cannot breathe",
   "can t breathe",
   "cant breathe",
   "unable to breathe",
   "not able to breathe",
   "could not breathe",
   "hard to breathe",
   "dyspnoea",
   "dyspnea",
   "dyspneoa",
   "exertional dyspnoea",
   "exertional dyspnea",
   "out of breath",
   "runs out of breath",
   "gasping",
   "gasping for breath",
   "gasping for air",
   "air hunger",
   "suffocation",
   "suffocating",
   "feeling of suffocation",
   "sense of suffocation",
   "laboured breathing",
   "labored breathing",
   "heavy breathing",
   "panting",
   "fast breathing",
   "breathing fast",
   "rapid breathing",
   "tachypnoea",
   "tachypnea",
   "respiratory distress",
   "orthopnoea",
   "orthopnea",
   "paroxysmal nocturnal dyspnoea",
   "wheeze",
   "wheezes",
   "wheezing",
   "wheezy",
   "wheezy chest",
   "whistling chest",
   "whistling in the chest",
   "whistling sound from chest",
   "whistling sound in chest",
   "whistling sound",
   "noisy breathing",
   "noisy chest",
   "stridor",
   "cannot get a full breath",
   "cannot take a full breath",
   "not able to take a full breath",
   "unable to take a full breath",
   "cannot get full breath",
   "cannot take full breath",
   "cannot take a deep breath",
   "not able to take a deep breath",
   "unable to take a deep breath",
   "cannot take deep breath",
   "not able to take deep breath",
   "unable to take deep breath",
   "unable to take full breath",
   "sighing",
   "sighing breathing",
   "frequent sighing",
   "choking on food",
   "choking on meat",
   "choked on food",
   "choked on meat",
   "choking on",
   "choked on",
   "choking episode",
   "acute severe asthma",
   "asthma attack",
   "attack of asthma",
   "asthma exacerbation",
   "exacerbation of asthma",
   "acute exacerbation of asthma",
   "copd exacerbation",
   "exacerbation of copd",
   "acute exacerbation of copd",
   "aecopd",
   "copd flare",
   "asthma flare"
  ],
  "alsoCovers": [],
  "alone": [
   "asthma",
   "asthmatic",
   "bronchial asthma",
   "copd",
   "heart failure",
   "ccf",
   "chf",
   "pulmonary oedema",
   "pulmonary edema",
   "low saturation",
   "desaturation",
   "anaphylaxis",
   "choking",
   "cannot lie flat",
   "unable to lie flat",
   "not able to lie flat",
   "swollen tongue",
   "tongue swelling",
   "swelling of tongue",
   "swelling of the tongue"
  ],
  "ages": ["adult"],
  "redFlags": [],
  "ddx": [
   {
    "id": "asthma",
    "tag": "Common",
    "people": [
     {"to": 39, "add": 0.6},
     {"from": 40, "to": 54, "add": 0.2},
     {"from": 60, "add": -0.2}
    ],
    "clues": [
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
     },
     {
      "text": "Better with an inhaler",
      "keywords": [
       "better with inhaler",
       "relieved by inhaler",
       "better with salbutamol",
       "relieved by salbutamol",
       "asthalin",
       "nebulised before",
       "nebulisation"
      ]
     }
    ]
   },
   {
    "id": "copd",
    "tag": "Common",
    "people": [
     {"to": 34, "add": -1.7},
     {"from": 35, "to": 39, "add": -1},
     {"from": 40, "to": 49, "add": -0.1},
     {"from": 50, "add": 0.2},
     {"from": 55, "add": 0.6}
    ],
    "clues": [
     {
      "text": "Smoker or long smoke exposure",
      "keywords": ["smoker", "smoking", "cigarette", "bidi", "bukhari", "biomass", "pack years"]
     },
     {
      "text": "Daily sputum, worse in winter",
      "keywords": ["every morning", "daily sputum", "winter", "chronic bronchitis"]
     },
     {
      "text": "Known COPD",
      "keywords": ["copd", "emphysema", "tiotropium"]
     },
     {
      "text": "More sputum, or thicker and green",
      "keywords": ["more sputum", "green sputum", "yellow sputum", "purulent", "increased sputum"]
     }
    ],
    "days": [
     {"from": 28, "add": 0.4}
    ]
   },
   {
    "id": "pneumonia",
    "tag": "Don't miss",
    "people": [
     {"from": 60, "add": 0.2}
    ],
    "clues": [
     {
      "text": "Fever or rigors",
      "keywords": ["fever", "febrile", "rigor", "chills"]
     },
     {
      "text": "Pain on breathing",
      "keywords": ["pleuritic", "chest pain", "pain on breathing"]
     },
     {
      "text": "Coloured or rusty sputum",
      "keywords": ["rusty", "purulent", "yellow sputum", "green sputum", "yellowish sputum", "greenish sputum"]
     },
     {
      "text": "Cough",
      "keywords": ["cough", "coughing", "productive cough"]
     }
    ],
    "days": [
     {"to": 0.9, "add": -0.4},
     {"from": 1, "to": 13, "add": 0.3},
     {"from": 21, "add": -1}
    ]
   },
   {
    "id": "heart-failure",
    "tag": "Don't miss",
    "people": [
     {"to": 39, "add": -0.6},
     {"from": 60, "add": 0.6},
     {"pregnant": true, "add": 0.5}
    ],
    "clues": [
     {
      "text": "Worse lying flat, or wakes gasping",
      "keywords": ["cannot lie flat"]
     },
     {
      "text": "Swollen legs",
      "keywords": [
       "swollen legs",
       "leg swelling",
       "swelling of legs",
       "pedal oedema",
       "pedal edema",
       "both legs swollen",
       "ankle swelling"
      ]
     },
     {
      "text": "Heart disease, high BP, or a birth in the last months",
      "keywords": [
       "heart failure",
       "heart disease",
       "hypertension",
       "hypertensive",
       "htn",
       "previous mi",
       "rheumatic heart",
       "cardiomyopathy",
       "ihd",
       "delivered",
       "postpartum"
      ]
     }
    ],
    "days": [
     {"from": 14, "add": 0.3}
    ]
   },
   {
    "id": "anaemia",
    "tag": "Common",
    "people": [
     {"who": "f", "to": 49, "add": 0.6},
     {"who": "m", "to": 59, "add": -0.3},
     {"pregnant": true, "add": 0.5}
    ],
    "clues": [
     {
      "text": "Pale and tired",
      "keywords": ["pale", "pallor", "tired", "tiredness", "fatigue", "easy fatigability", "weak and tired", "palpitations"]
     },
     {
      "text": "Heavy periods, births, piles or black stool",
      "keywords": [
       "heavy periods",
       "heavy menstrual bleeding",
       "heavy bleeding",
       "menorrhagia",
       "long periods",
       "piles",
       "haemorrhoids",
       "hemorrhoids",
       "black stool",
       "black stools",
       "melaena",
       "melena",
       "vomiting blood",
       "postpartum haemorrhage",
       "pph"
      ]
     },
     {
      "text": "Hookworm, little meat, NSAIDs",
      "keywords": [
       "worms",
       "worm",
       "hookworm",
       "barefoot",
       "vegetarian",
       "poor diet",
       "nsaid",
       "nsaids",
       "painkillers",
       "aspirin"
      ]
     },
     {
      "text": "Anaemia before",
      "keywords": ["anaemia", "anemia", "anaemic", "anemic", "blood transfusion", "iron tablets"]
     }
    ],
    "days": [
     {"to": 6, "add": -0.5},
     {"from": 28, "add": 0.5}
    ]
   },
   {
    "id": "anxiety-panic",
    "tag": "Common",
    "people": [
     {"to": 39, "add": 0.6},
     {"from": 60, "add": -1.2},
     {"who": "f", "add": 0.1}
    ],
    "clues": [
     {
      "text": "Attacks with a racing heart and fear of dying",
      "keywords": [
       "attacks",
       "attack like",
       "episodes",
       "racing heart",
       "palpitations",
       "palpitation",
       "fear of dying",
       "feels like dying",
       "panic",
       "panic attack",
       "fear",
       "impending doom"
      ]
     },
     {
      "text": "Tingling hands or mouth, or cannot get a full breath",
      "keywords": ["tingling", "around the mouth", "numb hands", "numb fingers", "choking", "trembling"]
     },
     {
      "text": "Worry, poor sleep, a loss or stress",
      "keywords": [
       "worry",
       "worried",
       "worries",
       "anxious",
       "anxiety",
       "stress",
       "stressed",
       "tension",
       "poor sleep",
       "cannot sleep",
       "insomnia",
       "low mood",
       "sad",
       "divorce",
       "exam",
       "exams",
       "family problem",
       "death in the family"
      ]
     },
     {
      "text": "The same before, and tests were normal",
      "keywords": ["same before", "similar attacks", "ecg normal before", "tests normal", "all tests normal"]
     },
     {
      "text": "At rest, not on effort",
      "keywords": ["not on exertion", "only at rest", "better when busy", "better on walking"]
     }
    ],
    "days": [
     {"from": 28, "add": 0.2}
    ]
   },
   {
    "id": "heart-attack",
    "tag": "Don't miss",
    "people": [
     {"to": 29, "add": -0.9},
     {"from": 30, "to": 39, "add": -0.4},
     {"from": 60, "add": 0.5}
    ],
    "clues": [
     {
      "text": "Tight or heavy chest, arm or jaw",
      "keywords": [
       "chest heaviness",
       "heavy chest",
       "chest tightness",
       "tight chest",
       "chest pressure",
       "chest pain",
       "left arm",
       "arm pain",
       "jaw",
       "jaw pain",
       "epigastric pain"
      ]
     },
     {
      "text": "Sweating, vomiting or a faint",
      "keywords": [
       "sweating",
       "sweaty",
       "cold sweat",
       "sweat",
       "diaphoresis",
       "profuse sweating",
       "clammy",
       "vomiting",
       "vomited",
       "vomits",
       "vomit",
       "nausea",
       "fainted",
       "fainting",
       "faint",
       "syncope",
       "collapse",
       "collapsed",
       "passed out",
       "blackout",
       "loss of consciousness",
       "dizzy",
       "dizziness"
      ]
     },
     {
      "text": "Diabetes, high BP, smoking, heart or kidney disease",
      "keywords": [
       "diabetes",
       "diabetic",
       "dm",
       "t2dm",
       "hypertension",
       "hypertensive",
       "htn",
       "high bp",
       "smoker",
       "smoking",
       "smokes",
       "tobacco",
       "khaini",
       "ihd",
       "heart disease",
       "previous mi",
       "heart attack before",
       "angioplasty",
       "stent",
       "ckd",
       "dyslipidaemia",
       "dyslipidemia",
       "high cholesterol",
       "father had heart attack",
       "family history of heart"
      ]
     }
    ],
    "days": [
     {"to": 2, "add": 0.3},
     {"from": 7, "to": 13, "add": -0.5},
     {"from": 14, "add": -1}
    ]
   },
   {
    "id": "pulmonary-embolism",
    "tag": "Don't miss",
    "people": [
     {"pregnant": true, "add": 0.6}
    ],
    "clues": [
     {
      "text": "One leg swollen or sore, or a clot before",
      "keywords": [
       "calf",
       "swollen calf",
       "calf pain",
       "calf swelling",
       "swollen leg",
       "leg swollen",
       "leg swelling",
       "swollen left calf",
       "swollen right calf",
       "one leg swollen",
       "dvt",
       "clot",
       "pulmonary embolism"
      ]
     },
     {
      "text": "An operation, plaster, birth or days in bed",
      "keywords": [
       "operated",
       "operation",
       "surgery",
       "recent surgery",
       "plaster",
       "plaster cast",
       "bed rest",
       "bedridden",
       "delivered",
       "delivery",
       "postpartum",
       "caesarean",
       "lscs",
       "gave birth",
       "long flight",
       "long drive",
       "long journey",
       "immobile"
      ]
     },
     {
      "text": "Pregnant, the pill, or cancer",
      "keywords": [
       "pregnant",
       "pregnancy",
       "oral contraceptive",
       "ocp",
       "contraceptive pill",
       "the pill",
       "cancer",
       "chemotherapy"
      ],
      "pregnant": true
     },
     {
      "text": "Blood in the sputum",
      "keywords": [
       "coughing blood",
       "coughed blood",
       "coughed up blood",
       "blood in sputum",
       "blood in the sputum",
       "blood stained sputum",
       "haemoptysis",
       "hemoptysis"
      ]
     },
     {
      "text": "Pain on breathing in, or a faint",
      "keywords": ["pleuritic", "pain on breathing in", "pain on breathing", "fainted", "syncope", "collapsed"]
     }
    ],
    "days": [
     {"to": 6, "add": 0.2},
     {"from": 28, "add": -0.4}
    ]
   },
   {
    "id": "pneumothorax",
    "tag": "Don't miss",
    "people": [
     {"who": "m", "to": 39, "add": 0.5}
    ],
    "clues": [
     {
      "text": "Tall and thin, or a smoker",
      "keywords": ["tall", "tall and thin", "thin", "marfan", "smoker", "smoking", "smokes", "bukhari", "tobacco", "cigarettes"]
     },
     {
      "text": "COPD, old TB, asthma, or one before",
      "keywords": ["copd", "old tb", "asthma", "pneumothorax", "collapsed lung"]
     },
     {
      "text": "Quiet, drum-like side",
      "keywords": [
       "absent breath sounds",
       "breath sounds absent",
       "no breath sounds",
       "air entry absent",
       "absent air entry",
       "no air entry",
       "reduced air entry",
       "decreased air entry",
       "hyperresonant",
       "hyper resonant",
       "resonant"
      ]
     },
     {
      "text": "Pain on one side",
      "keywords": [
       "one sided pain",
       "pain on one side",
       "left sided chest pain",
       "right sided chest pain",
       "sharp chest pain",
       "pleuritic"
      ]
     }
    ],
    "days": [
     {"to": 6, "add": 0.1},
     {"from": 14, "add": -0.6}
    ]
   },
   {
    "id": "pleural-effusion",
    "tag": "Don't miss",
    "people": [
     {"to": 45, "add": 0.1}
    ],
    "clues": [
     {
      "text": "Evening fever, sweats or weight loss",
      "keywords": [
       "evening fever",
       "night sweat",
       "night sweats",
       "weight loss",
       "lost weight",
       "losing weight",
       "loss of appetite"
      ]
     },
     {
      "text": "One base dull, no breath sounds there",
      "keywords": [
       "dull",
       "stony dull",
       "dullness",
       "reduced air entry",
       "decreased air entry",
       "reduced breath sounds",
       "decreased breath sounds",
       "effusion",
       "pleural effusion",
       "fluid in the lung",
       "fluid in lung",
       "fluid in chest"
      ]
     },
     {
      "text": "TB before, a contact, or HIV",
      "keywords": ["tb", "tuberculosis", "tb contact", "hiv", "plhiv", "contact with tb"]
     },
     {
      "text": "Fever back after a pneumonia",
      "keywords": ["after pneumonia", "recent pneumonia", "fever again", "fever came back", "swinging fever", "empyema"]
     }
    ],
    "days": [
     {"to": 2, "add": -0.3},
     {"from": 14, "to": 60, "add": 0.4}
    ]
   },
   {
    "id": "pulmonary-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cough",
      "keywords": ["cough", "dry cough", "productive cough", "chronic cough"]
     },
     {
      "text": "Night sweats or weight loss",
      "keywords": ["night sweat", "weight loss", "lost weight", "losing weight"]
     },
     {
      "text": "Blood in the sputum",
      "keywords": ["haemoptysis", "hemoptysis", "blood in sputum", "blood stained", "coughing blood"]
     },
     {
      "text": "TB contact or TB before",
      "keywords": ["tb", "tuberculosis", "dots"]
     },
     {
      "text": "Mine, quarry, tunnel or crusher work",
      "keywords": [
       "mine",
       "miner",
       "mining",
       "quarry",
       "tunnel",
       "crusher",
       "stone crushing",
       "silica",
       "stone cutter",
       "silicosis"
      ]
     }
    ],
    "days": [
     {"to": 13, "add": -0.6},
     {"from": 14, "add": 0.9}
    ]
   },
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Started with a cold",
      "keywords": ["runny nose", "running nose", "coryza", "sneezing", "common cold", "sore throat", "blocked nose"]
     }
    ],
    "days": [
     {"to": 13, "add": 0.2},
     {"from": 21, "add": -0.8}
    ]
   },
   {
    "id": "valve-disease",
    "tag": "Don't miss",
    "people": [
     {"to": 49, "add": 0.3},
     {"pregnant": true, "add": 0.4}
    ],
    "clues": [
     {
      "text": "A murmur, or valve disease before",
      "keywords": ["murmur", "valve disease", "valve replacement", "mitral", "aortic stenosis", "rheumatic heart", "rhd"]
     },
     {
      "text": "A faint on effort",
      "keywords": [
       "fainted",
       "fainting",
       "faint",
       "syncope",
       "collapse",
       "collapsed",
       "passed out",
       "blackout",
       "loss of consciousness",
       "dizzy",
       "dizziness"
      ]
     },
     {
      "text": "Rheumatic fever as a child",
      "keywords": ["rheumatic fever", "penicillin injections", "benzathine", "joint pains as a child"]
     },
     {
      "text": "Uneven pulse, or a stroke before",
      "keywords": ["irregular pulse", "irregularly irregular", "atrial fibrillation", "af", "stroke"]
     }
    ],
    "days": [
     {"from": 28, "add": 0.3}
    ]
   },
   {
    "id": "angina",
    "tag": "Don't miss",
    "people": [
     {"to": 39, "add": -0.7},
     {"who": "f", "from": 40, "to": 49, "add": -0.3},
     {"from": 50, "add": 0.4}
    ],
    "clues": [
     {
      "text": "Gone within minutes of rest, or with a tablet under the tongue",
      "keywords": [
       "goes with rest",
       "relieved by rest",
       "better with rest",
       "stops on resting",
       "goes away with rest",
       "minutes with rest",
       "minutes of rest",
       "on resting",
       "relieved by sorbitrate",
       "sorbitrate",
       "under the tongue",
       "nitroglycerin",
       "gtn"
      ]
     },
     {
      "text": "Diabetes, high BP, smoking, heart disease",
      "keywords": [
       "diabetes",
       "diabetic",
       "dm",
       "t2dm",
       "hypertension",
       "hypertensive",
       "htn",
       "high bp",
       "smoker",
       "smoking",
       "smokes",
       "tobacco",
       "khaini",
       "ihd",
       "heart disease",
       "previous mi",
       "heart attack before",
       "angioplasty",
       "stent",
       "ckd",
       "dyslipidaemia",
       "dyslipidemia",
       "high cholesterol",
       "father had heart attack",
       "family history of heart"
      ]
     },
     {
      "text": "Known angina",
      "keywords": ["known angina", "angina"]
     },
     {
      "text": "Tight chest with it",
      "keywords": ["chest tightness", "tight chest", "chest pain", "chest heaviness"]
     }
    ],
    "days": [
     {"from": 14, "add": 0.3}
    ]
   },
   {
    "id": "fast-heartbeat",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Palpitations that start and stop suddenly",
      "keywords": [
       "palpitation",
       "palpitations",
       "heart racing",
       "racing heart",
       "fast heart",
       "pounding",
       "sudden palpitations",
       "irregular heartbeat",
       "irregular pulse"
      ]
     },
     {
      "text": "Faint or breathless with it",
      "keywords": [
       "fainted",
       "fainting",
       "faint",
       "syncope",
       "collapse",
       "collapsed",
       "passed out",
       "blackout",
       "loss of consciousness",
       "dizzy",
       "dizziness"
      ]
     },
     {
      "text": "Thyroid, valve disease, alcohol, salbutamol, strong tea",
      "keywords": [
       "thyroid",
       "hyperthyroid",
       "valve disease",
       "rheumatic heart",
       "salbutamol",
       "strong tea",
       "coffee",
       "energy drink"
      ]
     },
     {
      "text": "Sudden death in the family",
      "keywords": ["sudden death"]
     },
     {
      "text": "A pulse over 150",
      "keywords": [
       "sudden palpitations",
       "pulse 150",
       "pulse 160",
       "pulse 170",
       "pulse 180",
       "pulse 190",
       "pulse 200",
       "pulse 210",
       "pulse 220",
       "hr 160",
       "hr 170",
       "hr 180",
       "hr 190",
       "hr 200"
      ]
     }
    ]
   },
   {
    "id": "anaphylaxis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Hives, itching, or a swollen face, lips or tongue",
      "keywords": [
       "hives",
       "urticaria",
       "itching",
       "itching all over",
       "rash all over",
       "swelling of face",
       "swelling of the face",
       "swollen face",
       "facial swelling",
       "swollen lips",
       "swelling of lips",
       "lip swelling",
       "lips swollen",
       "welts"
      ]
     },
     {
      "text": "After a medicine, an injection, food or a sting",
      "keywords": [
       "after an injection",
       "after injection",
       "after antibiotic",
       "after eating",
       "after taking",
       "stung",
       "sting",
       "bee",
       "wasp",
       "hornet",
       "antivenom",
       "peanut",
       "prawn",
       "ceftriaxone injection",
       "penicillin injection"
      ]
     },
     {
      "text": "Low BP, a faint or vomiting",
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
     }
    ],
    "days": [
     {"to": 0.9, "add": 0.6},
     {"from": 2, "add": -2}
    ]
   },
   {
    "id": "unfit-overweight",
    "tag": "Common",
    "clues": [
     {
      "text": "Overweight",
      "keywords": ["overweight", "obese", "obesity", "bmi 30", "bmi 32", "bmi 35", "weight gain", "gained weight"]
     },
     {
      "text": "Little walking or exercise",
      "keywords": ["no exercise", "sedentary", "desk job", "sits all day", "office work", "unfit", "deconditioned"]
     },
     {
      "text": "Tests normal",
      "keywords": ["ecg normal", "hb normal", "cxr normal", "chest x ray normal", "spo2 normal", "all tests normal"]
     },
     {
      "text": "Snores, sleepy by day",
      "keywords": ["snoring", "snores", "sleepy by day", "sleep apnoea", "osa"]
     }
    ],
    "days": [
     {"to": 13, "add": -0.5},
     {"from": 60, "add": 0.6}
    ]
   },
   {
    "id": "bronchiectasis",
    "tag": "Common",
    "clues": [
     {
      "text": "Much sputum every day",
      "keywords": [
       "cupful",
       "cupfuls",
       "cupfuls of sputum",
       "copious sputum",
       "lots of sputum",
       "sputum every day",
       "foul sputum",
       "daily sputum",
       "large amount of sputum"
      ]
     },
     {
      "text": "TB, measles or a bad pneumonia before",
      "keywords": [
       "tb 10 years ago",
       "old tb",
       "past tb",
       "previous tb",
       "tb before",
       "treated for tb",
       "ptb",
       "post tb",
       "completed att",
       "measles",
       "whooping cough",
       "years ago"
      ]
     },
     {
      "text": "Blood in the sputum at times",
      "keywords": [
       "coughing blood",
       "coughed blood",
       "coughed up blood",
       "blood in sputum",
       "blood in the sputum",
       "blood stained sputum",
       "haemoptysis",
       "hemoptysis"
      ]
     },
     {
      "text": "Clubbed fingers, coarse crackles",
      "keywords": ["clubbing", "clubbed", "coarse crackles", "coarse crepitations", "coarse crepts"]
     }
    ],
    "days": [
     {"to": 6, "add": -0.2},
     {"from": 28, "add": 0.5}
    ]
   },
   {
    "id": "dust-lung",
    "tag": "Common",
    "people": [
     {"to": 29, "add": -0.5},
     {"who": "f", "add": -0.3}
    ],
    "clues": [
     {
      "text": "Mine, quarry, tunnel or crusher work",
      "keywords": [
       "mine",
       "miner",
       "mining",
       "quarry",
       "tunnel",
       "crusher",
       "stone crushing",
       "stone crusher",
       "silica",
       "stone cutter",
       "stone cutting",
       "stone carver",
       "sandblasting",
       "silicosis",
       "dust at work",
       "cement factory"
      ]
     },
     {
      "text": "Years of it, or others at work ill",
      "keywords": [
       "for 5 years",
       "for 10 years",
       "for 15 years",
       "for 20 years",
       "for many years",
       "no mask",
       "without mask",
       "co workers",
       "coworkers"
      ]
     },
     {
      "text": "Dry cough",
      "keywords": ["dry cough"]
     },
     {
      "text": "Shadows in the upper lungs",
      "keywords": ["nodules", "upper zone", "upper lobe shadows"]
     }
    ],
    "days": [
     {"to": 27, "add": -0.3},
     {"from": 60, "add": 0.7}
    ]
   },
   {
    "id": "lung-scarring",
    "tag": "Don't miss",
    "people": [
     {"to": 39, "add": -0.3},
     {"from": 50, "add": 0.3}
    ],
    "clues": [
     {
      "text": "Dry cough for months",
      "keywords": ["dry cough"]
     },
     {
      "text": "Fine crackles or clubbed fingers",
      "keywords": ["fine crackles", "fine crepitations", "fine crepts", "velcro", "clubbing", "clubbed"]
     },
     {
      "text": "Birds, mouldy hay, or a medicine",
      "keywords": [
       "pigeon",
       "pigeons",
       "birds",
       "poultry",
       "chicken farm",
       "hay",
       "mouldy",
       "nitrofurantoin",
       "methotrexate",
       "amiodarone",
       "radiotherapy"
      ]
     },
     {
      "text": "Joint or skin disease",
      "keywords": ["rheumatoid", "scleroderma", "sle", "lupus", "raynaud", "tight skin", "joint pains"]
     }
    ],
    "days": [
     {"to": 27, "add": -0.3},
     {"from": 60, "add": 0.7}
    ]
   },
   {
    "id": "lung-cancer",
    "tag": "Don't miss",
    "people": [
     {"to": 39, "add": -0.5},
     {"from": 55, "add": 0.4}
    ],
    "clues": [
     {
      "text": "Weight loss",
      "keywords": ["weight loss", "lost weight", "losing weight", "loss of appetite"]
     },
     {
      "text": "Blood in the sputum",
      "keywords": [
       "coughing blood",
       "coughed blood",
       "coughed up blood",
       "blood in sputum",
       "blood in the sputum",
       "blood stained sputum",
       "haemoptysis",
       "hemoptysis"
      ]
     },
     {
      "text": "Smoker, bukhari smoke, mine or quarry",
      "keywords": [
       "smoker",
       "smoking",
       "smokes",
       "bukhari",
       "tobacco",
       "cigarettes",
       "mine",
       "miner",
       "mining",
       "quarry",
       "tunnel",
       "crusher",
       "stone crushing",
       "silica",
       "stone cutter",
       "silicosis"
      ]
     },
     {
      "text": "Hoarse, a neck gland, or a weak hand",
      "keywords": [
       "hoarse",
       "hoarseness",
       "hoarse voice",
       "neck gland",
       "neck node",
       "supraclavicular",
       "clubbing",
       "finger clubbing",
       "weak hand",
       "swollen face"
      ]
     }
    ],
    "days": [
     {"to": 13, "add": -0.4},
     {"from": 28, "add": 0.7}
    ]
   },
   {
    "id": "airway-block",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Choked, or cannot speak or cough",
      "keywords": [
       "cannot speak",
       "cannot cough",
       "meat stuck",
       "food stuck in throat",
       "false teeth",
       "doma",
       "while eating",
       "false tooth",
       "denture"
      ]
     },
     {
      "text": "On an ACE inhibitor, or no hives",
      "keywords": [
       "enalapril",
       "lisinopril",
       "ramipril",
       "captopril",
       "perindopril",
       "ace inhibitor",
       "no hives",
       "no urticaria"
      ]
     },
     {
      "text": "Hoarse, a neck lump, or a tube before",
      "keywords": [
       "hoarse",
       "hoarseness",
       "hoarse voice",
       "change of voice",
       "voice change",
       "neck lump",
       "neck swelling",
       "goitre",
       "goiter",
       "tracheostomy",
       "intubated",
       "intubation",
       "thyroidectomy",
       "laryngeal cancer"
      ]
     }
    ]
   },
   {
    "id": "pneumocystis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "HIV, a long steroid or chemotherapy",
      "keywords": ["hiv", "plhiv", "aids", "prednisolone", "steroid", "steroids", "chemotherapy", "transplant", "methotrexate"]
     },
     {
      "text": "Not on HIV medicines, or a low CD4",
      "keywords": [
       "not on treatment",
       "not on art",
       "not on arv",
       "stopped art",
       "stopped treatment",
       "defaulted",
       "never tested for hiv",
       "low cd4",
       "cd4 low",
       "cd4 100",
       "cd4 50"
      ]
     },
     {
      "text": "Dry cough, fever, weight loss",
      "keywords": [
       "dry cough",
       "fever",
       "febrile",
       "rigors",
       "chills",
       "shivering",
       "high temperature",
       "weight loss",
       "lost weight",
       "losing weight"
      ]
     },
     {
      "text": "The SpO₂ falls on walking",
      "keywords": [
       "drops on walking",
       "falls on walking",
       "desaturates",
       "desaturation",
       "desaturates on walking",
       "desaturation on walking"
      ]
     },
     {
      "text": "Thrush",
      "keywords": ["thrush", "oral thrush", "oral candidiasis", "white patches"]
     }
    ],
    "days": [
     {"to": 2, "add": -0.2},
     {"from": 7, "to": 60, "add": 0.5}
    ]
   },
   {
    "id": "kidney-failure",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Little urine, or swelling",
      "keywords": [
       "little urine",
       "less urine",
       "reduced urine",
       "decreased urine",
       "oliguria",
       "anuria",
       "swelling of legs",
       "leg swelling",
       "facial swelling",
       "facial puffiness",
       "swollen legs"
      ]
     },
     {
      "text": "Diabetes, high BP or known kidney disease",
      "keywords": ["diabetes", "diabetic", "hypertension", "htn", "ckd", "kidney disease", "dialysis", "high creatinine"]
     },
     {
      "text": "Itching or hiccups",
      "keywords": ["itching", "hiccup", "hiccups", "pruritus"]
     },
     {
      "text": "Painkillers or herbal medicine",
      "keywords": ["nsaid", "nsaids", "diclofenac", "ibuprofen", "painkillers", "herbal", "traditional medicine"]
     }
    ]
   },
   {
    "id": "hyperthyroidism",
    "tag": "Common",
    "people": [
     {"who": "f", "add": 0.1}
    ],
    "onlyHere": true,
    "clues": [
     {
      "text": "Palpitations, tremor or feeling hot",
      "keywords": [
       "palpitation",
       "palpitations",
       "tremor",
       "tremors",
       "heat intolerance",
       "feeling hot",
       "sweating",
       "excessive sweating"
      ]
     },
     {
      "text": "Weight loss in spite of eating well",
      "keywords": ["weight loss", "lost weight", "losing weight", "good appetite", "increased appetite", "eating well"]
     },
     {
      "text": "Neck swelling or staring eyes",
      "keywords": ["goitre", "goiter", "neck swelling", "thyroid", "exophthalmos", "staring eyes"]
     }
    ],
    "days": [
     {"to": 6, "add": -0.1},
     {"from": 14, "add": 0.3}
    ]
   },
   {
    "id": "hape",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Went up high in the last days",
      "keywords": [
       "altitude",
       "high altitude",
       "laya",
       "lunana",
       "lingshi",
       "merak",
       "sakteng",
       "gasa",
       "trek",
       "trekking",
       "trekked",
       "base camp",
       "high camp",
       "high pass",
       "snowman",
       "jomolhari",
       "went up",
       "came up",
       "climbed up"
      ]
     },
     {
      "text": "Breathless at rest",
      "keywords": ["breathless at rest", "breathless on rest", "short of breath at rest", "breathlessness at rest"]
     },
     {
      "text": "Cough, then froth",
      "keywords": ["froth", "frothy", "frothy sputum", "pink sputum", "pink frothy"]
     },
     {
      "text": "Headache, unsteady or confused",
      "keywords": ["unsteady", "ataxia", "staggering", "headache at altitude"]
     },
     {
      "text": "Came up within the last 5 days",
      "keywords": [
       "went up",
       "came up",
       "climbed up",
       "drove up",
       "arrived yesterday",
       "reached yesterday",
       "trek",
       "trekking",
       "trekked",
       "base camp",
       "high camp",
       "high pass",
       "snowman"
      ]
     },
     {
      "text": "Breathless even at rest",
      "keywords": ["at rest", "blue lips", "cyanosis"]
     }
    ],
    "days": [
     {"to": 6, "add": 0.5},
     {"from": 14, "add": -0.6}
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
      "keywords": ["deep breathing", "kussmaul", "acidotic breathing", "fruity breath"]
     },
     {
      "text": "Missed insulin",
      "keywords": ["missed insulin", "stopped insulin", "out of insulin"]
     },
     {
      "text": "Insulin not taken",
      "keywords": [
       "not on insulin",
       "not taking insulin",
       "no insulin",
       "insulin finished",
       "missed insulin",
       "stopped insulin"
      ]
     },
     {
      "text": "Thirst, passing much urine, weight loss",
      "keywords": ["thirst", "thirsty", "polyuria", "polydipsia", "passing much urine"]
     }
    ],
    "days": [
     {"from": 14, "add": -0.4}
    ]
   },
   {
    "id": "gord",
    "tag": "Common",
    "onlyHere": true,
    "clues": [
     {
      "text": "Heartburn or sour taste",
      "keywords": ["heartburn", "acidity", "sour taste", "regurgitation", "reflux"]
     },
     {
      "text": "After meals or lying down",
      "keywords": ["after meals", "after eating"]
     }
    ],
    "days": [
     {"from": 14, "add": 0.1}
    ]
   },
   {
    "id": "pregnancy-breathless",
    "tag": "Common",
    "pregnant": true,
    "clues": [
     {
      "text": "Fine at rest, came slowly",
      "keywords": ["comfortable at rest", "fine at rest", "not at rest", "came slowly", "gradual", "gradually"]
     },
     {
      "text": "Pregnant",
      "keywords": ["pregnant", "pregnancy", "weeks pregnant", "antenatal", "anc"],
      "pregnant": true
     },
     {
      "text": "Hb, BP and SpO₂ normal",
      "keywords": ["hb normal", "bp normal", "spo2 normal", "ecg normal"]
     }
    ],
    "days": [
     {"to": 1, "add": -0.5},
     {"from": 14, "add": 0.3}
    ]
   },
   {
    "id": "lung-pressure",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Lives high up for years",
      "keywords": [
       "lives at high altitude",
       "lives in laya",
       "lives in lunana",
       "lives in lingshi",
       "lives in merak",
       "lives in sakteng",
       "highlander",
       "yak herder"
      ]
     },
     {
      "text": "Blue lips, dark red face, or a high Hb",
      "keywords": [
       "blue lips",
       "cyanosis",
       "dark red face",
       "red face",
       "plethoric",
       "high hb",
       "hb 19",
       "hb 20",
       "hb 21",
       "hb 22",
       "hb 23"
      ]
     },
     {
      "text": "A faint on effort, or swollen legs",
      "keywords": ["fainted", "syncope", "swollen legs", "leg swelling", "swelling of legs", "pedal oedema", "pedal edema"]
     },
     {
      "text": "Clear chest",
      "keywords": ["chest clear", "lungs clear", "clear chest", "clear lungs"]
     }
    ],
    "days": [
     {"to": 27, "add": -0.2},
     {"from": 60, "add": 0.6}
    ]
   },
   {
    "id": "weak-breathing",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Weak legs or arms, going up",
      "keywords": [
       "weak legs",
       "legs weak",
       "weakness of legs",
       "leg weakness",
       "limb weakness",
       "arms weak",
       "weakness going up",
       "ascending weakness",
       "cannot stand",
       "cannot walk"
      ]
     },
     {
      "text": "Tingling feet, reflexes gone",
      "keywords": [
       "tingling feet",
       "tingling of feet",
       "tingling hands and feet",
       "numb feet",
       "no reflexes",
       "absent reflexes",
       "reflexes absent",
       "areflexia"
      ]
     },
     {
      "text": "Drooping eyelids, double vision, nasal voice",
      "keywords": [
       "drooping eyelids",
       "drooping eyelid",
       "ptosis",
       "double vision",
       "diplopia",
       "nasal voice",
       "slurred speech",
       "difficulty swallowing",
       "trouble swallowing"
      ]
     },
     {
      "text": "Worse by the evening, or after loose stools",
      "keywords": [
       "worse in the evening",
       "worse by evening",
       "after diarrhoea",
       "after loose stools",
       "recent diarrhoea",
       "myasthenia",
       "guillain barre",
       "gbs"
      ]
     }
    ],
    "days": [
     {"from": 60, "add": -0.2}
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
    "id": "poisoning",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Pesticide",
      "keywords": [
       "pesticide",
       "insecticide",
       "sprayed",
       "spraying",
       "weedicide",
       "rat poison",
       "small pupils",
       "drooling",
       "salivation"
      ]
     },
     {
      "text": "Wild plants, roots or honey; tingling mouth",
      "keywords": [
       "aconite",
       "tshendu",
       "wild honey",
       "mad honey",
       "honey",
       "wild root",
       "wild roots",
       "wild plant",
       "wild plants",
       "wild vegetable",
       "tingling",
       "traditional medicine",
       "herbal"
      ]
     },
     {
      "text": "Self-harm",
      "keywords": ["self harm", "took poison", "drank poison", "overdose"]
     },
     {
      "text": "Drooling, sweating, small pupils",
      "keywords": [
       "drooling",
       "excess saliva",
       "salivation",
       "sweating",
       "small pupils",
       "pinpoint pupils",
       "wet chest",
       "smell of pesticide",
       "garlic smell"
      ]
     }
    ]
   },
   {
    "id": "carbon-monoxide",
    "tag": "Don't miss",
    "onlyHere": true,
    "clues": [
     {
      "text": "Bukhari, charcoal or a heater in a closed room",
      "keywords": ["charcoal", "brazier", "heater", "stove", "generator", "closed room", "kerosene", "bukhari in"]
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
     },
     {
      "text": "Headache, dizzy, vomiting",
      "keywords": ["headache", "dizzy", "dizziness", "vomiting", "vomited", "vomits", "vomit"]
     }
    ]
   },
   {
    "id": "epiglottitis",
    "tag": "Don't miss",
    "onlyHere": true,
    "clues": [
     {
      "text": "Drooling or unable to swallow",
      "keywords": ["drooling", "unable to swallow", "cannot swallow", "can t swallow"]
     },
     {
      "text": "Noisy breathing or a muffled voice",
      "keywords": ["muffled"]
     },
     {
      "text": "Sore throat with a fever",
      "keywords": [
       "sore throat",
       "fever",
       "febrile",
       "rigors",
       "chills",
       "shivering",
       "high temperature",
       "muffled voice",
       "hot potato voice"
      ]
     }
    ]
   },
   {
    "id": "pericarditis",
    "tag": "Don't miss",
    "onlyHere": true,
    "clues": [
     {
      "text": "Worse lying flat, better leaning forward",
      "keywords": [
       "worse lying",
       "worse lying flat",
       "worse lying down",
       "worse on lying down",
       "sitting forward",
       "leaning forward",
       "bending forward",
       "better sitting",
       "better sitting up"
      ]
     },
     {
      "text": "Fever, or a virus lately",
      "keywords": [
       "fever",
       "febrile",
       "rigors",
       "chills",
       "shivering",
       "high temperature",
       "recent cold",
       "viral illness",
       "after a cold",
       "flu"
      ]
     },
     {
      "text": "A rub",
      "keywords": ["rub", "pericardial rub", "friction rub"]
     },
     {
      "text": "TB, kidney failure, lupus, or a recent heart attack",
      "keywords": ["tb", "tb contact", "dialysis", "kidney failure", "ckd", "lupus", "sle", "heart attack last month"]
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
      "text": "Fever for days",
      "keywords": ["fever", "febrile", "rigors", "chills", "shivering", "high temperature"]
     }
    ],
    "days": [
     {"from": 21, "add": -0.4}
    ]
   },
   {
    "id": "chest-injury",
    "tag": "Common",
    "onlyHere": true,
    "clues": [
     {
      "text": "A fall, blow or crush",
      "keywords": [
       "injury",
       "hit in",
       "hit on",
       "blow to",
       "assault",
       "assaulted",
       "punched",
       "beaten",
       "blunt",
       "gunshot",
       "arrow",
       "steering wheel",
       "handlebar",
       "fracture",
       "fractured",
       "fell from"
      ]
     },
     {
      "text": "Sore, crackling or bruised ribs",
      "keywords": ["tender rib", "tender ribs", "ribs tender", "bruise", "bruised", "crepitus", "crackling", "rib tenderness"]
     },
     {
      "text": "Breathless or coughing blood after it",
      "keywords": [
       "breathless after the fall",
       "breathless since the fall",
       "breathless after the injury",
       "breathless since the injury",
       "coughing blood after the fall",
       "coughing blood since the injury",
       "flail"
      ]
     },
     {
      "text": "Weak bones, or a long hard cough",
      "keywords": ["osteoporosis", "prednisolone", "steroid", "steroids", "coughing for weeks", "chronic cough"]
     },
     {
      "text": "Sore ribs",
      "keywords": ["tender ribs", "tender rib", "rib pain", "sore ribs", "bruise", "bruised"]
     }
    ]
   }
  ],
  "sitesAsk": {"label": "What is it like?", "aria": "What is the breathlessness like?"},
  "sites": [
   {
    "id": "sudden",
    "label": "Sudden, in minutes",
    "buttons": [
     {"label": "Sudden, in minutes", "text": "sudden"}
    ],
    "words": [
     "acute breathlessness",
     "acute shortness of breath",
     "acute sob",
     "acute dyspnoea",
     "acute dyspnea",
     "sudden",
     "suddenly",
     "sudden onset",
     "acute onset",
     "abrupt",
     "abruptly",
     "all at once",
     "within minutes",
     "in minutes",
     "over minutes"
    ],
    "ddx": [
     {"id": "pulmonary-embolism", "weight": 2.5},
     {"id": "heart-attack", "weight": 2.2},
     {"id": "asthma", "weight": 2.1},
     {"id": "pneumothorax", "weight": 1.9},
     {"id": "heart-failure", "weight": 1.8},
     {"id": "anxiety-panic", "weight": 1.7},
     {"id": "copd", "weight": 1.5},
     {"id": "anaphylaxis", "weight": 1.4},
     {"id": "fast-heartbeat", "weight": 1.4},
     {"id": "pneumonia", "weight": 1},
     {"id": "airway-block", "weight": 0.9},
     {"id": "angina", "weight": 0.6},
     {"id": "valve-disease", "weight": 0.6},
     {"id": "hape", "weight": 0.6},
     {"id": "pericarditis", "weight": 0.4},
     {"id": "pleural-effusion", "weight": 0.4},
     {"id": "chest-injury", "weight": 0.3},
     {"id": "carbon-monoxide", "weight": 0.3},
     {"id": "poisoning", "weight": 0.3},
     {"id": "krait-bite", "weight": 0.3},
     {"id": "epiglottitis", "weight": 0.3},
     {"id": "kidney-failure", "weight": 0.3},
     {"id": "dka", "weight": 0.3},
     {"id": "anaemia", "weight": 0.3},
     {"id": "weak-breathing", "weight": 0.2},
     {"id": "pregnancy-breathless", "weight": 0.1}
    ]
   },
   {
    "id": "wheeze",
    "label": "With a wheeze",
    "buttons": [
     {"label": "With a wheeze", "text": "with a wheeze"}
    ],
    "words": [
     "wheeze",
     "wheezes",
     "wheezing",
     "wheezy",
     "whistling",
     "whistle",
     "noisy chest",
     "asthma attack",
     "attack of asthma",
     "acute severe asthma",
     "asthma exacerbation",
     "exacerbation of asthma",
     "copd exacerbation",
     "exacerbation of copd",
     "aecopd",
     "rhonchi",
     "asthma flare",
     "copd flare"
    ],
    "ddx": [
     {"id": "asthma", "weight": 3.2},
     {"id": "copd", "weight": 2.5},
     {"id": "heart-failure", "weight": 1.8},
     {"id": "viral-uri-bronchitis", "weight": 1.6},
     {"id": "anaphylaxis", "weight": 1.4},
     {"id": "pneumonia", "weight": 1},
     {"id": "bronchiectasis", "weight": 0.8},
     {"id": "pulmonary-embolism", "weight": 0.6},
     {"id": "airway-block", "weight": 0.5},
     {"id": "gord", "weight": 0.4},
     {"id": "lung-cancer", "weight": 0.4},
     {"id": "pulmonary-tb", "weight": 0.4},
     {"id": "hape", "weight": 0.3},
     {"id": "poisoning", "weight": 0.3},
     {"id": "anxiety-panic", "weight": 0.3},
     {"id": "valve-disease", "weight": 0.3},
     {"id": "scrub-typhus", "weight": 0.2}
    ]
   },
   {
    "id": "effort",
    "label": "On effort",
    "buttons": [
     {"label": "On effort", "text": "on effort"}
    ],
    "words": [
     "exertion",
     "exertional",
     "on effort",
     "with effort",
     "on walking",
     "while walking",
     "when walking",
     "after walking",
     "walking uphill",
     "walking fast",
     "uphill",
     "climbing",
     "climbing stairs",
     "stairs",
     "upstairs",
     "on exercise",
     "with exercise",
     "on running",
     "while running",
     "on activity",
     "with activity",
     "while working",
     "on working",
     "doe",
     "soboe",
     "nyha"
    ],
    "ddx": [
     {"id": "heart-failure", "weight": 2.5},
     {"id": "copd", "weight": 2.3},
     {"id": "anaemia", "weight": 2.2},
     {"id": "pregnancy-breathless", "weight": 2.2},
     {"id": "angina", "weight": 1.6},
     {"id": "asthma", "weight": 1.6},
     {"id": "valve-disease", "weight": 1.5},
     {"id": "unfit-overweight", "weight": 1.2},
     {"id": "dust-lung", "weight": 1},
     {"id": "hyperthyroidism", "weight": 1},
     {"id": "pleural-effusion", "weight": 0.9},
     {"id": "pulmonary-embolism", "weight": 0.9},
     {"id": "pneumonia", "weight": 0.9},
     {"id": "lung-scarring", "weight": 0.9},
     {"id": "heart-attack", "weight": 0.8},
     {"id": "pulmonary-tb", "weight": 0.7},
     {"id": "bronchiectasis", "weight": 0.7},
     {"id": "fast-heartbeat", "weight": 0.7},
     {"id": "lung-pressure", "weight": 0.6},
     {"id": "anxiety-panic", "weight": 0.6},
     {"id": "lung-cancer", "weight": 0.5},
     {"id": "kidney-failure", "weight": 0.5},
     {"id": "pneumocystis", "weight": 0.5},
     {"id": "hape", "weight": 0.5},
     {"id": "pneumothorax", "weight": 0.4},
     {"id": "pericarditis", "weight": 0.3},
     {"id": "viral-uri-bronchitis", "weight": 0.3}
    ]
   },
   {
    "id": "flat",
    "label": "Lying flat or at night",
    "buttons": [
     {"label": "Lying flat or at night", "text": "on lying flat"}
    ],
    "words": [
     "lying flat",
     "on lying",
     "lying down",
     "lie flat",
     "lie down",
     "when lying",
     "lies down",
     "orthopnoea",
     "orthopnea",
     "pnd",
     "paroxysmal nocturnal dyspnoea",
     "breathless at night",
     "breathlessness at night",
     "sob at night",
     "shortness of breath at night",
     "difficulty breathing at night",
     "dyspnoea at night",
     "nocturnal dyspnoea",
     "nocturnal breathlessness",
     "wakes breathless",
     "wakes up breathless",
     "wakes at night breathless",
     "wakes up at night breathless",
     "wakes up at night with breathlessness",
     "wakes gasping",
     "wakes up gasping",
     "gasping at night",
     "sleeps sitting",
     "sleeps sitting up",
     "sleeps propped up",
     "more pillows",
     "two pillows",
     "three pillows",
     "2 pillows",
     "3 pillows"
    ],
    "ccWords": ["wakes at night", "wakes up at night", "gets up at night", "suffocation at night", "suffocated at night"],
    "ddx": [
     {"id": "heart-failure", "weight": 3.3},
     {"id": "asthma", "weight": 2},
     {"id": "copd", "weight": 1.7},
     {"id": "valve-disease", "weight": 1.7},
     {"id": "gord", "weight": 1.2},
     {"id": "anxiety-panic", "weight": 1.1},
     {"id": "pleural-effusion", "weight": 1},
     {"id": "kidney-failure", "weight": 0.9},
     {"id": "heart-attack", "weight": 0.8},
     {"id": "unfit-overweight", "weight": 0.8},
     {"id": "pneumonia", "weight": 0.7},
     {"id": "pericarditis", "weight": 0.6},
     {"id": "anaemia", "weight": 0.6},
     {"id": "pregnancy-breathless", "weight": 0.6},
     {"id": "pulmonary-embolism", "weight": 0.5},
     {"id": "weak-breathing", "weight": 0.5},
     {"id": "hape", "weight": 0.5},
     {"id": "airway-block", "weight": 0.4},
     {"id": "pulmonary-tb", "weight": 0.4},
     {"id": "fast-heartbeat", "weight": 0.4},
     {"id": "angina", "weight": 0.4},
     {"id": "lung-cancer", "weight": 0.3},
     {"id": "bronchiectasis", "weight": 0.3},
     {"id": "lung-pressure", "weight": 0.3}
    ]
   },
   {
    "id": "sigh",
    "label": "Cannot get a full breath",
    "buttons": [
     {"label": "Cannot get a full breath", "text": "cannot get a full breath"}
    ],
    "words": [
     "full breath",
     "satisfying breath",
     "sighing",
     "sighs",
     "sigh",
     "deep sighs",
     "yawning",
     "tingling around the mouth",
     "tingling around mouth",
     "tingling of lips",
     "tingling lips",
     "tingling mouth",
     "tingling fingers",
     "hyperventilation",
     "hyperventilating"
    ],
    "ddx": [
     {"id": "anxiety-panic", "weight": 3.2},
     {"id": "asthma", "weight": 1.7},
     {"id": "pregnancy-breathless", "weight": 1.6},
     {"id": "heart-failure", "weight": 1.4},
     {"id": "copd", "weight": 1.2},
     {"id": "pulmonary-embolism", "weight": 1},
     {"id": "anaemia", "weight": 0.9},
     {"id": "pneumonia", "weight": 0.8},
     {"id": "heart-attack", "weight": 0.8},
     {"id": "pneumothorax", "weight": 0.6},
     {"id": "valve-disease", "weight": 0.6},
     {"id": "hyperthyroidism", "weight": 0.6},
     {"id": "angina", "weight": 0.6},
     {"id": "pleural-effusion", "weight": 0.6},
     {"id": "fast-heartbeat", "weight": 0.6},
     {"id": "unfit-overweight", "weight": 0.5},
     {"id": "dka", "weight": 0.4},
     {"id": "weak-breathing", "weight": 0.4},
     {"id": "lung-scarring", "weight": 0.3},
     {"id": "gord", "weight": 0.3}
    ]
   },
   {
    "id": "noisy",
    "label": "Noisy on breathing in, or choking",
    "words": [
     "stridor",
     "noisy breathing",
     "noise on breathing in",
     "noisy on breathing in",
     "choking on",
     "choking on food",
     "choking on meat",
     "choked on",
     "choked on food",
     "choked on meat",
     "choked",
     "choked while eating",
     "choking while eating",
     "choking episode",
     "foreign body",
     "swollen tongue",
     "swelling of tongue",
     "tongue swelling",
     "swelling of the tongue"
    ],
    "ddx": [
     {"id": "airway-block", "weight": 3.2},
     {"id": "epiglottitis", "weight": 1.9},
     {"id": "anaphylaxis", "weight": 1.8},
     {"id": "asthma", "weight": 1.2},
     {"id": "lung-cancer", "weight": 0.6},
     {"id": "copd", "weight": 0.6},
     {"id": "heart-failure", "weight": 0.5},
     {"id": "pneumonia", "weight": 0.4},
     {"id": "poisoning", "weight": 0.4},
     {"id": "weak-breathing", "weight": 0.4},
     {"id": "anxiety-panic", "weight": 0.4},
     {"id": "krait-bite", "weight": 0.3},
     {"id": "hyperthyroidism", "weight": 0.3}
    ]
   },
   {
    "id": "injury",
    "label": "After an injury",
    "words": [
     "fall",
     "fell",
     "fallen",
     "after a fall",
     "accident",
     "rta",
     "rtc",
     "trauma",
     "chest injury",
     "injured",
     "hit by",
     "hit in the chest",
     "blow to the chest",
     "landslide",
     "kicked",
     "gored",
     "crushed",
     "stabbed",
     "stab wound",
     "rib fracture",
     "broken rib",
     "broken ribs",
     "fractured rib",
     "fractured ribs"
    ],
    "ddx": [
     {"id": "chest-injury", "weight": 3.4},
     {"id": "pneumothorax", "weight": 2},
     {"id": "pulmonary-embolism", "weight": 0.6},
     {"id": "pneumonia", "weight": 0.6},
     {"id": "heart-attack", "weight": 0.5},
     {"id": "pleural-effusion", "weight": 0.5},
     {"id": "anaemia", "weight": 0.5},
     {"id": "heart-failure", "weight": 0.3},
     {"id": "asthma", "weight": 0.3},
     {"id": "anxiety-panic", "weight": 0.3}
    ]
   }
  ],
  "notSites": [
   "sudden death",
   "sudden weight loss",
   "sudden palpitations",
   "fall asleep",
   "falls asleep",
   "fell asleep",
   "falling asleep",
   "fell ill",
   "fell sick",
   "hair fall",
   "bp fell",
   "no trauma",
   "no injury",
   "without injury",
   "pain on walking",
   "pain on climbing",
   "difficulty walking",
   "choking sensation",
   "feeling of choking",
   "foreign body sensation",
   "dizzy on lying down",
   "pain on lying down",
   "worse on lying down pain",
   "breathing in",
   "whistling in the ear",
   "cough at night"
  ],
  "extraExam": ["general", "chest", "pef", "heart", "jvp-legs", "calves", "hands", "neck"],
  "approach": [
   {
    "title": "First: how sick, and is it the airway, the lungs or the heart?",
    "points": [
     "Measure before the long history: SpO₂, breathing rate for a full minute, pulse, BP. Can they finish a sentence?",
     "In danger: only single words, drowsy or confused, blue, a silent chest, SpO₂ under 92%, breathing over 30 a minute.",
     "Sit them up. Oxygen to 94 to 98%; 88 to 92% with COPD. In a high village a healthy person's SpO₂ is lower too: compare.",
     "Noise on breathing in is the throat or windpipe. A wheeze on breathing out is the small airways, or the heart."
    ],
    "sources": ["guide", "stg2024", "murtagh-ch38"]
   },
   {
    "title": "Probability diagnosis",
    "points": [
     "Asthma in the young; COPD from 40, from smoke in the kitchen as well as tobacco",
     "Pneumonia and bronchitis",
     "Heart failure from 60",
     "Anaemia; unfit or overweight",
     "Worry and overbreathing"
    ],
    "sources": ["murtagh-ch38", "guide"]
   },
   {
    "title": "Serious, not to be missed",
    "points": [
     "Heart: heart attack, water on the lungs, a fast heart, a tight valve, fluid round the heart",
     "Clot in the lung; collapsed lung",
     "Severe asthma, pneumonia, TB, fluid or pus round the lung, PCP",
     "Anaphylaxis, choking, epiglottitis",
     "Acid blood: diabetes, kidney failure. Pesticide, carbon monoxide, a krait bite",
     "Weak breathing muscles; cancer"
    ],
    "sources": ["murtagh-ch38", "guide"]
   },
   {
    "title": "Pitfalls (often missed)",
    "points": [
     "A heart attack with no pain, only breathlessness: diabetes, women, old age",
     "Many small clots: breathless for weeks, with a clear chest and a normal X-ray",
     "Asthma called bronchitis again and again; heart failure called asthma after 50",
     "Scarred lungs from dust, birds, hay or a medicine (nitrofurantoin, methotrexate, amiodarone)",
     "Kidney failure. Anaemia called weakness",
     "Failing muscles with a normal SpO₂"
    ],
    "sources": ["murtagh-ch38", "guide"]
   },
   {
    "title": "How fast it came",
    "points": [
     "Minutes: clot, collapsed lung, heart attack, fast heart, anaphylaxis, choking, panic",
     "Hours: asthma, COPD flare, water on the lungs, pneumonia, altitude, diabetes, poison",
     "Days to weeks: heart failure, fluid round the lung, TB, anaemia, PCP, cancer",
     "Months to years: COPD, scarred or dusty lungs, damage after TB, valve disease, anaemia, weight"
    ],
    "sources": ["murtagh-ch38", "guide"]
   },
   {
    "title": "Masquerades to check",
    "points": [
     "Anxiety and depression",
     "Anaemia",
     "Diabetes: deep, fast breathing with vomiting",
     "Thyroid disease",
     "Medicines: beta-blocker, NSAID and aspirin (asthma), ACE inhibitor (swelling, cough)"
    ],
    "sources": ["murtagh-ch38"]
   },
   {
    "title": "Questions that help",
    "points": [
     "How far can you walk on the flat? How many stairs? What could you do last year?",
     "Does it come lying flat? How many pillows? Does it wake you?",
     "Did it come in a moment, in hours or over weeks?",
     "Wheeze, cough, sputum, blood, fever, chest pain, palpitations, swollen legs?",
     "Heavy periods, black stool, a birth, an operation, a long journey?",
     "Work: dust, hay, birds, pesticide. At home: bukhari, open fire. Tobacco: how much, how long?",
     "Which village, how high, and when did you arrive?",
     "Asthma, TB, heart trouble, HIV, diabetes? Which tablets and inhalers?",
     "What do you fear it is?"
    ],
    "sources": ["murtagh-ch38", "guide"]
   },
   {
    "title": "Examining the patient",
    "points": [
     "General: sentences, colour, pale palms, sweat, fever, weight and BMI. Measure the breathing rate yourself.",
     "Hands: clubbed fingers mean cancer, scarred or damaged lungs, long infection. Not COPD alone.",
     "Neck: windpipe in the middle, goitre, glands, noise on breathing in, full neck veins.",
     "Chest: compare the two sides. Dull: fluid. Drum-like and quiet: air. Silent all over: an attack about to kill.",
     "Heart: rate and rhythm, a murmur, an extra sound. Legs: swelling of both, or one big calf.",
     "Peak flow before and 15 minutes after an inhaler. A clear rise points to asthma.",
     "SpO₂ after a minute of walking, when it is normal at rest."
    ],
    "sources": ["murtagh-ch38", "guide"]
   },
   {
    "title": "Tests that change what you do",
    "points": [
     "Hb: at every post. CBC from the smallest hospital up.",
     "ECG from 40, and at any age when it is sudden, on effort or lying flat.",
     "Chest X-ray for everyone but a known asthma attack that is getting better.",
     "Sputum for TB (Xpert) from 2 weeks. HIV test.",
     "RBS, kidneys and potassium when breathing is deep and fast.",
     "Echocardiogram for a murmur, swollen legs, a big heart, or breathless on effort with a clear chest.",
     "BNP and D-dimer: JDWNRH only. CT and troponin: regional hospitals and JDWNRH."
    ],
    "sources": ["guide", "stg2024", "hss2019"]
   },
   {
    "title": "When to refer, and practice tips",
    "points": [
     "Now, sitting up, with oxygen and a nurse: any danger sign, a possible clot, heart attack, collapsed lung, water on the lungs, noise on breathing in, weak muscles.",
     "This week: heart failure, one-sided fluid, a murmur, Hb under 8, PCP, clubbed fingers.",
     "A first wheeze after 40 is the heart or COPD before it is asthma.",
     "No sedative for anyone breathless without a diagnosis.",
     "Panic is named last, after the SpO₂, ECG and Hb. No paper bag: it is dangerous when the cause is the lungs or the heart.",
     "Every smoker who comes breathless is ready to hear about stopping."
    ],
    "sources": ["murtagh-ch38", "guide", "stg2024"]
   },
   {
    "title": "Seen often in Bhutan",
    "points": [
     "COPD in women who never smoked: years of kitchen and bukhari smoke.",
     "Mines, quarries, crushers, tunnels and stone carving: silica, with TB on top. Write the work down.",
     "TB in the past: damaged lungs that bleed and get infected. Test again before treating as TB.",
     "Laya, Lunana, Lingshi, Merak, Sakteng, passes and treks: water in the lungs within days. People who live there for years: too thick blood.",
     "Rheumatic valve disease, found when a young woman is pregnant.",
     "Hookworm, many pregnancies and tea with every meal: anaemia.",
     "The south in the rains: a krait bite no one noticed; scrub typhus and malaria that reach the lungs.",
     "Pesticide, sprayed or swallowed: a wet chest and tiny pupils. Ask kindly, and alone.",
     "Meat, doma and false teeth: what adults choke on, more so after ara."
    ],
    "sources": ["guide", "stg2024"]
   }
  ],
  "alsoConsider": "Also consider: chemical pneumonia after vomit goes down the wrong way, a lung abscess, mushroom or hay fever of the lungs, sarcoidosis, a high diaphragm (nerve damage, a big liver, ascites), a bent spine, motor neurone disease, tetanus, sepsis, blood loss, malaria and leptospirosis with wet lungs, a scorpion sting, aspirin overdose, heat, cirrhosis, heart muscle disease after a birth, sleep apnoea, a narrow windpipe after a breathing tube, vocal cords closing, thalassaemia, fever.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch38"],
  "updated": "2026-12-23",
  "review": "2027-12-23",
  "abbr": [
   "doe",
   "soboe",
   "s o b",
   "pnd",
   "diff breathing",
   "diff in breathing",
   "breathing diff",
   "breathles",
   "brethless"
  ],
  "danger": [
   {
    "id": "severe-chest",
    "ddx": "asthma",
    "text": "Severe asthma or COPD: single words, silent chest, drowsy, SpO₂ under 92%"
   },
   {
    "id": "injury",
    "ddx": "chest-injury",
    "words": [
     "fall",
     "fell",
     "injury",
     "injured",
     "accident",
     "rta",
     "trauma",
     "twisted",
     "crushed",
     "hit by",
     "kicked",
     "landslide",
     "sprain",
     "hit in",
     "hit on",
     "stabbed",
     "gored",
     "rib fracture",
     "broken rib",
     "broken ribs"
    ],
    "text": "Chest injury: air or blood round the lung"
   },
   {
    "id": "heart-attack",
    "ddx": "heart-attack",
    "minAgeY": 35,
    "text": "Heart attack: can be only breathlessness; sweating, tight chest, diabetes"
   },
   {
    "id": "heart-failure",
    "ddx": "heart-failure",
    "text": "Heart failure with water on the lungs: cannot lie flat, crackles, pink froth, swollen legs"
   },
   {
    "id": "tb-fluid",
    "ddx": "pleural-effusion",
    "minDays": 14,
    "text": "TB, or fluid round the lung: evening fever, weight loss, one dull base"
   },
   {
    "id": "clot",
    "ddx": "pulmonary-embolism",
    "text": "Clot in the lung: sudden, clear chest, one swollen leg; after a birth, an operation or days in bed"
   },
   {
    "id": "anaemia",
    "ddx": "anaemia",
    "minDays": 7,
    "text": "Severe anaemia: pale palms, Hb under 7, breathless at rest"
   },
   {"id": "pneumothorax", "ddx": "pneumothorax", "text": "Collapsed lung: sudden, one side quiet and drum-like"},
   {
    "id": "anaphylaxis",
    "ddx": "anaphylaxis",
    "text": "Anaphylaxis: hives, swelling, a faint, soon after a medicine, food or a sting"
   },
   {
    "id": "pneumonia",
    "ddx": "pneumonia",
    "text": "Pneumonia: fever, cough, breathing over 30 a minute, confused"
   },
   {
    "id": "pcp",
    "ddx": "pneumocystis",
    "words": ["hiv", "plhiv", "aids", "steroid", "steroids", "prednisolone", "chemotherapy", "transplant"],
    "text": "PCP: HIV or a steroid, dry cough, SpO₂ falls on walking"
   },
   {
    "id": "muscles",
    "ddx": "weak-breathing",
    "words": [
     "weak legs",
     "legs weak",
     "leg weakness",
     "weakness of legs",
     "limb weakness",
     "ptosis",
     "drooping eyelids",
     "double vision"
    ],
    "text": "Weak breathing muscles: limbs or eyelids weak, SpO₂ still normal"
   },
   {
    "id": "hape",
    "ddx": "hape",
    "words": [
     "altitude",
     "high altitude",
     "laya",
     "lunana",
     "lingshi",
     "merak",
     "sakteng",
     "gasa",
     "trek",
     "trekking",
     "trekked",
     "base camp",
     "high camp",
     "high pass",
     "snowman",
     "jomolhari"
    ],
    "text": "Water in the lungs from altitude: breathless at rest, cough, 1 to 5 days after going up"
   },
   {
    "id": "lung-cancer",
    "ddx": "lung-cancer",
    "minAgeY": 40,
    "minDays": 14,
    "text": "Lung cancer: from 40, weight loss, blood in the sputum, a hoarse voice"
   },
   {
    "id": "dka",
    "ddx": "dka",
    "words": ["diabetes", "diabetic", "dm", "t1dm", "t2dm", "vomiting", "thirsty", "deep breathing"],
    "text": "DKA: diabetes, vomiting, deep, fast breathing"
   },
   {
    "id": "poisoning",
    "ddx": "poisoning",
    "words": ["pesticide", "insecticide", "poison", "drooling", "small pupils"],
    "text": "Pesticide: drooling, wet chest, small pupils, slow pulse"
   },
   {
    "id": "airway",
    "ddx": "airway-block",
    "sites": ["noisy"],
    "lit": [
     "stridor",
     "noisy breathing",
     "noise on breathing in",
     "choking",
     "choked",
     "swollen tongue",
     "swelling of tongue",
     "tongue swelling"
    ],
    "text": "Blocked airway: noise on breathing in, cannot speak or cough, a swollen tongue"
   }
  ],
  "course": [
   {
    "from": 0,
    "sites": ["noisy"],
    "text": "noise on breathing in is a narrow throat or windpipe: transfer today, however well they look"
   },
   {
    "from": 0,
    "sites": ["injury"],
    "text": "air or blood round the lung first, then broken ribs; look again after a few hours"
   },
   {
    "from": 0,
    "to": 13,
    "sites": ["sudden"],
    "text": "a clot, air round the lung, the heart and an allergy first; asthma and panic after them"
   },
   {
    "from": 14,
    "sites": ["sudden"],
    "text": "a clot, or air that is still there: X-ray and ECG today"
   },
   {
    "from": 0,
    "to": 13,
    "sites": ["wheeze"],
    "text": "asthma or COPD most often; a first wheeze after 40 can be the heart"
   },
   {
    "from": 14,
    "sites": ["wheeze"],
    "text": "asthma, COPD or the heart; a wheeze in one spot only is a growth or something breathed in"
   },
   {
    "from": 0,
    "sites": ["flat"],
    "text": "the heart first: X-ray and ECG today, an echo within 2 weeks; then asthma, acid and weight"
   },
   {
    "from": 0,
    "to": 13,
    "sites": ["effort"],
    "text": "new on effort: the heart, a clot, pneumonia and anaemia"
   },
   {
    "from": 14,
    "to": 59,
    "sites": ["effort"],
    "text": "the heart, anaemia, TB and fluid; angina can be felt only as breathlessness"
   },
   {
    "from": 60,
    "sites": ["effort"],
    "text": "anaemia, the heart and COPD; then dusty or scarred lungs; being unfit comes last"
   },
   {
    "from": 0,
    "sites": ["sigh"],
    "text": "worry is likely only when the SpO₂, pulse, ECG and Hb are normal and walking does not bring it on"
   },
   {
    "from": 0,
    "to": 2,
    "text": "asthma, the heart, a clot, air round the lung and an allergy come in hours: measure first"
   },
   {"from": 3, "to": 13, "text": "pneumonia, asthma, COPD and the heart; a clot at any time"},
   {
    "from": 14,
    "to": 59,
    "text": "TB, fluid round the lung, the heart and anaemia take weeks: X-ray, Hb and sputum for TB"
   },
   {"from": 60, "text": "COPD, the heart, anaemia and TB; then dust, scars and damage after TB"}
  ],
  "do": [
   {
    "text": "SpO₂, breathing rate for a full minute, pulse, BP; can they finish a sentence?",
    "lead": true,
    "to": 13,
    "notBeside": ["chest-pain"]
   },
   {
    "text": "SpO₂, breathing rate for a full minute, pulse, BP; can they finish a sentence?",
    "lead": true,
    "from": 14
   },
   {
    "text": "Sit them up. Oxygen if the saturation is under 92%: aim for 94 to 98% (COPD 88 to 92%)",
    "lead": true,
    "notWith": ["anaphylaxis"]
   },
   {
    "text": "ECG, as a heart attack can be only breathlessness",
    "minAgeY": 40,
    "sites": ["sudden", "wheeze", "effort", "flat", "sigh", "injury"],
    "notBeside": ["chest-pain"],
    "test": "ecg",
    "away": "No ECG here: send for one today"
   },
   {
    "text": "ECG",
    "sites": ["sudden", "effort", "flat"],
    "named": true,
    "notBeside": ["chest-pain"],
    "test": "ecg",
    "away": "No ECG here: send for one today"
   },
   {
    "text": "Chest X-ray",
    "sites": ["sudden", "effort", "flat", "sigh", "injury"],
    "unless": [
     "known asthmatic",
     "known asthma",
     "k c o asthma",
     "asthma attack",
     "exacerbation of asthma",
     "asthma exacerbation"
    ],
    "test": "cxr",
    "away": "Send for a chest X-ray"
   },
   {
    "text": "Peak flow before and 15 minutes after the inhaler",
    "sites": ["wheeze", "flat"],
    "notWith": [
     "asthma",
     "anaphylaxis",
     "airway-block",
     "heart-failure",
     "pulmonary-embolism",
     "pneumothorax",
     "weak-breathing",
     "chest-injury",
     "epiglottitis",
     "poisoning",
     "carbon-monoxide",
     "dka",
     "hape",
     "heart-attack",
     "anaemia"
    ]
   },
   {
    "text": "CBC",
    "sites": ["effort", "flat", "sigh"],
    "test": "cbc",
    "away": "Hb: it can be done at every post"
   },
   {
    "text": "Sputum Xpert MTB/RIF",
    "from": 14,
    "sites": ["effort", "wheeze", "flat"],
    "test": "xpert",
    "away": "Sputum for TB: send 2 samples"
   },
   {
    "text": "HIV rapid test",
    "from": 14,
    "sites": ["effort"],
    "test": "hiv-rapid",
    "away": "Send for an HIV test"
   },
   {
    "text": "All normal at rest: walk them for a minute and measure again",
    "notWith": [
     "asthma",
     "anaphylaxis",
     "airway-block",
     "heart-failure",
     "pulmonary-embolism",
     "pneumothorax",
     "weak-breathing",
     "chest-injury",
     "epiglottitis",
     "poisoning",
     "carbon-monoxide",
     "dka",
     "hape",
     "heart-attack",
     "anaemia"
    ],
    "from": 14,
    "sites": ["effort", "sigh"]
   },
   {
    "text": "Pregnancy test in every woman who could be pregnant",
    "sites": ["sudden", "effort", "flat", "sigh", "injury"],
    "untested": ["pregnancy test", "urine pregnancy test", "upt", "hcg", "beta hcg", "urine hcg"]
   }
  ],
  "avoid": [
   {"text": "A sedative or sleeping tablet before the cause is known"},
   {
    "text": "Looking in the throat, or laying them flat",
    "sites": ["noisy"],
    "named": true
   },
   {
    "text": "High-flow oxygen in COPD: 88 to 92% is enough",
    "minAgeY": 40,
    "sites": ["wheeze", "effort", "sudden"]
   },
   {
    "text": "Calling it panic before the SpO₂, ECG and Hb; a paper bag",
    "sites": ["sigh"],
    "named": true
   },
   {
    "text": "A beta-blocker or an NSAID with a wheeze",
    "sites": ["wheeze"],
    "named": true
   },
   {
    "text": "A fast drip with swollen legs or a wet chest",
    "sites": ["flat"],
    "named": true
   },
   {
    "text": "TB treatment again without a new test",
    "from": 14,
    "sites": ["effort"]
   }
  ],
  "testsFrom": [
   {"from": 0, "to": 6, "score": 3.5},
   {"from": 7, "score": 2.8}
  ]
 }
});
