OPD_DATA.add("presentations", {
 "fever": {
  "title": "Fever",
  "synonyms": ["pyrexia", "temperature", "high temperature", "feverish", "febrile", "chills", "rigors"],
  "alsoCovers": ["fever with headache", "fever with rash", "fever with body ache", "fever with chills"],
  "ages": ["adult"],
  "redFlags": [
   {
    "id": "shock",
    "text": "Low BP, cold hands and feet, capillary refill over 2 seconds",
    "detail": "Septic shock or dengue shock.",
    "action": "Resuscitate with IV fluid, take a blood culture if you can, give the first antibiotic dose (ceftriaxone with doxycycline; artesunate if the malaria test is positive) and refer.",
    "page": "sepsis-adult",
    "sources": ["stg2024", "guide", "murtagh-ch42"]
   },
   {
    "id": "breathing",
    "text": "Breathless, respiratory rate 24 or more, or SpO₂ below 94%",
    "detail": "Pneumonia (or lung involvement in scrub typhus or leptospirosis), a severe asthma or COPD attack, heart failure, a pneumothorax or a pulmonary embolism.",
    "action": "Oxygen (in COPD aim for 88 to 92%), chest X-ray, treat the cause as severe and refer.",
    "page": "pneumonia-adult",
    "sources": ["stg2024", "guide"]
   },
   {
    "id": "altered-consciousness",
    "text": "Confusion, drowsiness, fits or neck stiffness",
    "detail": "With fever: meningitis, encephalitis or cerebral malaria. Without fever, meningitis is still possible (paracetamol can hide a fever); also a bleed, a stroke, a tumour or carbon monoxide.",
    "action": "Check the RBS. If meningitis is possible (any fever, or neck stiffness or confusion without a thunderclap start), give ceftriaxone 2 g IV now. Where there is fever, do a malaria RDT first; add dexamethasone unless the RDT is positive (steroids harm cerebral malaria). Refer urgently; for a CT scan if the start was sudden, or with focal signs or papilloedema.",
    "page": "meningitis-adult",
    "sources": ["stg2024", "who-meningitis2025", "malaria2024", "guide"]
   },
   {
    "id": "bleeding",
    "text": "Bleeding (gums, nose, vomit, stool) or a petechial or purpuric rash",
    "detail": "Severe dengue, meningococcaemia or leptospirosis.",
    "action": "CBC now; no NSAIDs or intramuscular injections; refer.",
    "page": "dengue-adult",
    "sources": ["stg2024", "dengue2020"]
   },
   {
    "id": "dengue-warning",
    "text": "Dengue warning signs",
    "detail": "Abdominal pain, persistent vomiting, fluid accumulation, mucosal bleeding, lethargy or restlessness, liver over 2 cm, rising haematocrit with falling platelets.",
    "action": "Admit for IV fluids and close monitoring.",
    "page": "dengue-adult",
    "sources": ["dengue2020", "who-dengue2025"]
   },
   {
    "id": "jaundice-oliguria",
    "text": "Jaundice, dark urine, or passing little urine",
    "detail": "Severe leptospirosis, severe malaria, hepatitis or biliary sepsis (fever with rigors, jaundice and right upper abdominal pain).",
    "action": "LFT, RFT and a malaria RDT; refer.",
    "page": "leptospirosis",
    "sources": ["stg2024", "murtagh-ch42"]
   },
   {
    "id": "hyperglycaemia-vomiting",
    "text": "Diabetes with a high RBS, vomiting, or ketones in the urine",
    "detail": "Infection can tip a person with diabetes into DKA.",
    "action": "Check RBS and urine ketones; start IV fluid and refer as possible DKA.",
    "page": "dka-adult",
    "sources": ["stg2024"]
   },
   {
    "id": "fever-2-weeks",
    "text": "Fever for more than 2 weeks",
    "detail": "Prolonged fever is usually an unusual presentation of a common disease: tuberculosis, enteric fever, an abscess, endocarditis, HIV, lymphoma.",
    "action": "Investigate in a series: CBC with ESR, chest X-ray, urine, blood culture, LFT and an HIV test first; then targeted tests. Re-take the history and re-examine at each visit.",
    "page": "tb-adult",
    "sources": ["murtagh-ch42", "stg2024"]
   }
  ],
  "ddx": [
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
     }
    ],
    "days": [
     {"from": 5, "add": 1}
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
     {"to": 4, "add": 1},
     {"from": 15, "add": -2}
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
     {"from": 15, "add": 1}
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
     }
    ]
   },
   {
    "id": "pneumonia",
    "tag": "Common",
    "clues": [
     {
      "text": "Cough or breathlessness",
      "keywords": ["cough", "sputum", "breathless", "breathlessness", "shortness of breath"]
     },
     {
      "text": "Pain on breathing",
      "keywords": ["pleuritic", "chest pain", "pain on breathing"]
     }
    ]
   },
   {
    "id": "pulmonary-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever or cough for 2 weeks or more",
      "keywords": ["2 weeks", "two weeks", "3 weeks", "three weeks", "1 month", "one month", "2 months"],
      "minDays": 14
     },
     {
      "text": "Night sweats or weight loss",
      "keywords": ["night sweat", "weight loss", "lost weight", "losing weight"]
     }
    ],
    "days": [
     {"from": 14, "add": 3},
     {"to": 13, "add": -1}
    ]
   }
  ],
  "extraExam": ["general", "mouth-ears", "chest", "heart", "abdomen", "loin"],
  "approach": [
   {
    "title": "How long has the fever lasted?",
    "points": [
     "Under 3 days: usually a self-limiting viral infection. Still look for a focus (urine, chest, ears, throat, skin); with no focus, check the urine.",
     "4 to 14 days: most viral fevers have settled by day 4 or 5, so think of a less common infection. In Bhutan, by season and place: scrub typhus, dengue, enteric fever, leptospirosis, malaria.",
     "Over 14 days: usually an unusual presentation of a common disease, not an exotic one. Investigate in a series, broad first and then focused, and re-take the history and re-examine at each visit."
    ],
    "sources": ["murtagh-ch42"]
   },
   {
    "title": "Probability diagnosis",
    "points": [
     "Viral respiratory infection (including influenza and COVID-19)",
     "Urinary tract infection, including pyelonephritis",
     "Pneumonia",
     "Gastroenteritis",
     "Where acquired in the tropics: malaria, dengue, viral hepatitis"
    ],
    "sources": ["murtagh-ch42", "murtagh-ch128"]
   },
   {
    "title": "Serious, not to be missed",
    "points": [
     "Sepsis: easily missed in the elderly and the immunocompromised",
     "Meningitis, meningococcaemia, encephalitis",
     "Falciparum malaria",
     "Enteric fever",
     "Tuberculosis",
     "Infective endocarditis",
     "Amoebic liver abscess",
     "HIV seroconversion illness",
     "Febrile neutropenia after chemotherapy"
    ],
    "sources": ["murtagh-ch42", "murtagh-ch128"]
   },
   {
    "title": "Pitfalls (often missed)",
    "points": [
     "Drug fever (for example penicillins, cephalosporins, sulfonamides, phenytoin, allopurinol): settles within 48 hours of stopping the drug",
     "Ascending cholangitis: fever with rigors, jaundice and right upper abdominal pain",
     "Dengue and leptospirosis",
     "Bronchopneumonia in the elderly",
     "Connective tissue disease and vasculitis (SLE, rheumatoid arthritis, giant cell arteritis)",
     "Lymphoma and leukaemia"
    ],
    "sources": ["murtagh-ch42", "murtagh-ch128"]
   },
   {
    "title": "Masquerades to check",
    "points": [
     "Drugs, including a reaction to antimalarials",
     "Urinary infection: check the urine when there is no obvious focus"
    ],
    "sources": ["murtagh-ch42", "murtagh-ch128"]
   },
   {
    "title": "Clinical clues",
    "points": [
     "True rigors (teeth chattering, bed shaking, cannot be stopped) suggest bacteraemia, pyelonephritis, malaria, biliary sepsis or an abscess, not a simple viral fever.",
     "Dry cough without chest signs: think of malaria, typhoid or amoebic liver abscess.",
     "Typhoid: step-ladder fever, abdominal pain and a relatively slow pulse.",
     "Dengue: fever, severe aches (headache, pain behind the eyes) and rash. Myalgia with fever under 39 °C favours dengue over malaria.",
     "Leptospirosis: abrupt fever, headache and red eyes.",
     "Skin: an eschar suggests scrub typhus; rose spots, typhoid; petechiae, dengue, leptospirosis or meningococcus.",
     "Ask every patient with unexplained fever about animal contact: a missed zoonosis stays undiagnosed."
    ],
    "sources": ["murtagh-ch42", "murtagh-ch128", "murtagh-ch19"]
   },
   {
    "title": "Special groups",
    "points": [
     "Elderly: the fever may be blunted or absent; fever in an older person is sepsis until proved otherwise (chest and urine first).",
     "Immunocompromised (HIV, steroids, chemotherapy): consider opportunistic infection. Fever with neutrophils below 0.5 after chemotherapy is febrile neutropenia: start broad-spectrum antibiotics and refer urgently.",
     "Temperature over 41 °C: think of heatstroke, a CNS cause, or neuroleptic malignant syndrome in someone on an antipsychotic."
    ],
    "sources": ["murtagh-ch42"]
   },
   {
    "title": "Murtagh's red flag pointers (sensitive, not specific)",
    "points": [
     "High fever, repeated rigors, drenching night sweats",
     "Severe myalgia or severe pain anywhere (think of sepsis)",
     "Severe sore throat or difficulty swallowing (think of epiglottitis)",
     "Incessant vomiting",
     "Unexplained rash, jaundice or marked pallor",
     "Tachycardia, tachypnoea, altered mental state"
    ],
    "sources": ["murtagh-ch42"]
   }
  ],
  "alsoConsider": "Also consider: urinary tract infection or pyelonephritis (check the urine), influenza or COVID-19, hepatitis A or E, an abscess (liver, dental, pelvic), infective endocarditis, HIV seroconversion, and drug fever.",
  "sources": ["stg2024", "malaria2024", "dengue2020", "zoonoses2025", "murtagh-ch42", "murtagh-ch128"],
  "updated": "2026-12-10",
  "review": "2027-12-10",
  "abbr": ["fvr", "temp", "high temp", "puo", "fuo"],
  "danger": [
   {"id": "sepsis", "text": "Sepsis: low BP, cold hands, fast breathing"},
   {"id": "meningitis", "ddx": "meningitis-encephalitis", "text": "Meningitis: neck stiffness, confusion, fits"},
   {
    "id": "severe-dengue",
    "ddx": "dengue",
    "text": "Severe dengue: abdominal pain, repeated vomiting, bleeding, drowsiness"
   },
   {"id": "malaria", "ddx": "malaria", "text": "Malaria: risk area or travel, rigors"},
   {"id": "severe-lepto", "ddx": "leptospirosis", "text": "Severe leptospirosis: jaundice, little urine"},
   {
    "id": "tb",
    "ddx": "pulmonary-tb",
    "text": "TB: 2 weeks or more, night sweats, weight loss, blood in the sputum",
    "minDays": 14
   },
   {
    "id": "dka",
    "text": "DKA: diabetes with vomiting or a high RBS",
    "words": ["diabetes", "diabetic", "dm", "t2dm", "t1dm"]
   }
  ],
  "course": [
   {
    "from": 0,
    "to": 3,
    "text": "often viral, but dengue, scrub typhus and malaria begin the same way; look for a focus (urine, chest, ears, throat, skin)"
   },
   {"from": 4, "to": 14, "text": "past most viral fevers; think of the tropical fevers"},
   {"from": 15, "text": "think of TB, enteric fever, an abscess, endocarditis, HIV, lymphoma"}
  ],
  "do": [
   {"text": "Urine test if there is no focus"},
   {"from": 15, "text": "Chest X-ray, and sputum for TB if there is a cough", "notWith": "pulmonary-tb"}
  ],
  "avoid": null
 }
});
