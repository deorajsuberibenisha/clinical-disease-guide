OPD_DATA.add("presentations", {
 "cough": {
  "title": "Cough",
  "synonyms": [
   "coughing",
   "dry cough",
   "productive cough",
   "wet cough",
   "chesty cough",
   "cough with sputum",
   "expectoration"
  ],
  "alsoCovers": [
   "coughing blood",
   "blood in sputum",
   "haemoptysis",
   "hemoptysis",
   "phlegm",
   "sputum",
   "wheeze",
   "wheezing",
   "chest congestion"
  ],
  "ages": ["adult"],
  "redFlags": [
   {
    "id": "breathing",
    "text": "Breathless, respiratory rate 24 or more, or SpO₂ below 94%",
    "detail": "Pneumonia (or lung involvement in scrub typhus or leptospirosis), a severe asthma or COPD attack, heart failure, a pneumothorax or a pulmonary embolism.",
    "action": "Oxygen (in COPD aim for 88 to 92%), chest X-ray, treat the cause as severe and refer.",
    "page": "pneumonia-adult",
    "sources": ["stg2024", "guide"]
   },
   {
    "id": "severe-asthma",
    "text": "Severe asthma: talks in words, respiratory rate over 30, pulse over 120, SpO₂ below 90% or peak flow 50% or less of best; or a silent chest, drowsiness or confusion",
    "detail": "A severe or life-threatening attack (STG 2024 table 3.1).",
    "action": "Oxygen, nebulised salbutamol, and hydrocortisone 200 mg IV or dexamethasone 4 mg IV; refer if not improving. Never sedate.",
    "page": "asthma-adult",
    "sources": ["stg2024", "guide"]
   },
   {
    "id": "severe-pneumonia",
    "text": "Cough with confusion, respiratory rate 30 or more, or BP below 90 systolic or 60 or less diastolic",
    "detail": "Severe pneumonia or sepsis. Each of these is a CRB-65 point, and so is age 65 or over (2 or more: consider hospital; 3 or more: severe). Older people may have little fever.",
    "action": "Give the first antibiotic dose (ampicillin with gentamicin, or ceftriaxone), oxygen, and refer.",
    "page": "pneumonia-adult",
    "sources": ["stg2024", "guide", "murtagh-ch32"]
   },
   {
    "id": "tb-symptoms",
    "text": "Cough for 2 weeks or more; or any cough with fever, night sweats, weight loss, blood in the sputum or chest pain; or a chest X-ray that suggests TB",
    "detail": "Presumptive TB (national TB guideline 2024, as in this guide's TB chapter).",
    "action": "Sputum for Xpert MTB/RIF with a chest X-ray, and an HIV test. Where there is no GeneXpert, send sputum to the nearest GeneXpert site (and do smears where the laboratory does them).",
    "page": "tb-adult",
    "sources": ["tb2024", "guide"]
   },
   {
    "id": "haemoptysis",
    "text": "Coughing blood (more than streaks), or any blood in a smoker or someone over 50",
    "detail": "TB, lung cancer, bronchiectasis or a pulmonary embolism. Blood from the nose or throat, or vomited blood, is not haemoptysis.",
    "action": "Sputum for TB and a chest X-ray; refer urgently if more than a few spoonfuls or with breathlessness.",
    "page": "haemoptysis-adult",
    "sources": ["murtagh-ch32", "guide"]
   },
   {
    "id": "lung-cancer",
    "text": "Over 50 or a smoker, with a new or changed cough, hoarseness, weight loss or finger clubbing",
    "detail": "Lung cancer (also TB). Murtagh stresses that an unexplained cough in anyone over 50 needs lung cancer ruled out.",
    "action": "Chest X-ray now, and refer if it is abnormal or the cough persists.",
    "page": "lung-cancer-adult",
    "sources": ["murtagh-ch32", "guide"]
   },
   {
    "id": "heart-failure",
    "text": "Cough or breathlessness on lying flat or at night, with swollen ankles or a raised JVP",
    "detail": "Left ventricular failure. Pink frothy sputum means pulmonary oedema.",
    "action": "ECG and chest X-ray; assess and refer (see the heart failure chapter).",
    "page": "hf-adult",
    "sources": ["murtagh-ch32", "guide"]
   },
   {
    "id": "sudden-chest-pain",
    "text": "Sudden breathlessness with one-sided chest pain, or after recent surgery or bed rest",
    "detail": "A pneumothorax or a pulmonary embolism.",
    "action": "Oxygen and refer urgently; chest X-ray if it will not delay transfer.",
    "page": "vte-adult",
    "sources": ["murtagh-ch32", "stg2024"]
   },
   {
    "id": "stridor",
    "text": "Stridor, or a cough that began suddenly with choking",
    "detail": "An inhaled foreign body or an obstructed upper airway.",
    "action": "Keep the patient upright and refer urgently.",
    "page": null,
    "sources": ["murtagh-ch32"]
   }
  ],
  "ddx": [
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Started with a cold",
      "keywords": ["runny nose", "running nose", "coryza", "sneezing", "common cold", "sore throat", "blocked nose"]
     },
     {
      "text": "Wheeze with the cold",
      "keywords": ["wheeze", "wheezing", "wheezy"]
     }
    ],
    "days": [
     {"to": 13, "add": 1},
     {"from": 14, "add": -1},
     {"from": 22, "add": -1}
    ]
   },
   {
    "id": "pneumonia",
    "tag": "Common",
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
      "text": "Breathless",
      "keywords": ["breathless", "breathlessness", "shortness of breath", "dyspnoea", "dyspnea"]
     }
    ]
   },
   {
    "id": "pulmonary-tb",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Cough for 2 weeks or more",
      "keywords": ["2 weeks", "two weeks", "3 weeks", "three weeks", "1 month", "one month", "2 months"],
      "minDays": 14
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
     }
    ],
    "days": [
     {"from": 14, "add": 3},
     {"to": 13, "add": -2}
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
    "days": [
     {"from": 57, "add": 1}
    ]
   },
   {
    "id": "copd",
    "tag": "Common",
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
     }
    ],
    "days": [
     {"from": 57, "add": 1}
    ]
   },
   {
    "id": "postnasal-drip",
    "tag": "Common",
    "clues": [
     {
      "text": "Runny or blocked nose, sneezing",
      "keywords": ["runny nose", "running nose", "blocked nose", "sneezing", "rhinitis", "sinusitis"]
     },
     {
      "text": "Mucus dripping down the throat",
      "keywords": ["postnasal", "post nasal", "throat clearing", "clearing the throat", "dripping"]
     },
     {
      "text": "Facial pain",
      "keywords": ["facial pain", "sinus pain"]
     }
    ],
    "days": [
     {"from": 57, "add": 1}
    ]
   },
   {
    "id": "gord",
    "tag": "Often missed",
    "clues": [
     {
      "text": "Heartburn or sour taste",
      "keywords": ["heartburn", "acidity", "sour taste", "regurgitation", "reflux"]
     },
     {
      "text": "After meals or lying down",
      "keywords": ["after meals", "after eating", "lying down", "lying flat"]
     },
     {
      "text": "Hoarse voice",
      "keywords": ["hoarse", "hoarseness"]
     }
    ],
    "days": [
     {"from": 57, "add": 1}
    ]
   },
   {
    "id": "ace-inhibitor-cough",
    "tag": "Check the drug list",
    "clues": [
     {
      "text": "On an ACE inhibitor",
      "keywords": ["enalapril", "ramipril", "lisinopril", "captopril", "perindopril", "ace inhibitor"]
     },
     {
      "text": "Dry, tickly cough",
      "keywords": ["dry cough", "tickly", "tickle"]
     },
     {
      "text": "On a beta-blocker",
      "keywords": ["atenolol", "propranolol", "metoprolol", "bisoprolol", "carvedilol", "timolol"]
     }
    ],
    "days": [
     {"from": 57, "add": 1}
    ]
   },
   {
    "id": "pertussis",
    "tag": "Often missed",
    "clues": [
     {
      "text": "Bouts ending in a whoop or vomiting",
      "keywords": ["whoop", "whooping", "paroxysmal", "paroxysm", "bouts", "post tussive"]
     },
     {
      "text": "Coughing child or a baby at home",
      "keywords": ["coughing child", "child with cough", "baby", "infant"]
     }
    ]
   }
  ],
  "extraExam": ["general", "hands", "nodes", "mouth-ears", "chest", "heart", "jvp-legs"],
  "approach": [
   {
    "title": "How long has the cough lasted?",
    "points": [
     "Under 3 weeks (acute): usually a viral upper respiratory infection or acute bronchitis; the cough after a cold can last 3 weeks.",
     "A viral cough should settle within about 2 weeks. In Bhutan, a cough of 2 weeks or more means a sputum test for TB.",
     "Over 8 weeks (chronic): once TB and lung cancer are excluded, the common causes are postnasal drip, asthma, reflux, COPD or smoking, and ACE inhibitors. More than one can act at once."
    ],
    "sources": ["murtagh-ch32", "guide", "tb2024"]
   },
   {
    "title": "Probability diagnosis",
    "points": [
     "Upper respiratory infection",
     "Postnasal drip (rhinitis, sinusitis)",
     "Smoking",
     "Acute bronchitis",
     "Chronic bronchitis or COPD"
    ],
    "sources": ["murtagh-ch32"]
   },
   {
    "title": "Serious, not to be missed",
    "points": [
     "Left ventricular failure",
     "Lung cancer",
     "Tuberculosis",
     "Pneumonia, influenza, COVID-19 and lung abscess",
     "HIV infection (pneumocystis pneumonia can present as a chronic cough)",
     "Asthma",
     "Inhaled foreign body",
     "Pneumothorax"
    ],
    "sources": ["murtagh-ch32"]
   },
   {
    "title": "Pitfalls (often missed)",
    "points": [
     "Atypical pneumonia",
     "Reflux, especially a cough at night",
     "Bronchiectasis",
     "Whooping cough, often without the whoop",
     "Obstructive sleep apnoea",
     "Interstitial lung disease and sarcoidosis",
     "Eosinophilic bronchitis and vocal cord dysfunction",
     "Calling a smoker's lung cancer a 'smoker's cough'",
     "Missing TB in older people by blaming age, bronchitis or smoking",
     "Delaying the chest X-ray"
    ],
    "sources": ["murtagh-ch32"]
   },
   {
    "title": "Masquerades to check",
    "points": [
     "Medicines: ACE inhibitors, beta-blockers, inhaled steroids, sulfasalazine; some cytotoxic drugs scar the lungs",
     "Habit or psychogenic cough: barking, and absent during sleep"
    ],
    "sources": ["murtagh-ch32"]
   },
   {
    "title": "Questions that help",
    "points": [
     "How much sputum (a teaspoon, an eggcup or more), what colour, and any blood?",
     "Fever, sweats, weight loss, wheeze, hay fever, or TB in the family?",
     "Smoking and smoke at home (bukhari, open fire); work with dust, mining, mouldy hay, or birds?",
     "Could something have been inhaled? Recent surgery or bed rest, or swollen legs (pulmonary embolism, heart failure)?"
    ],
    "sources": ["murtagh-ch32", "guide"]
   },
   {
    "title": "Clues in the cough and the sputum",
    "points": [
     "Dry and chronic: reflux or an ACE inhibitor. In bouts with a whoop: whooping cough. Barking: the larynx. Weak and 'bovine', without the explosive start: vocal cord palsy, often from lung cancer.",
     "At night: asthma, heart failure, postnasal drip, chronic bronchitis, whooping cough. On waking: bronchiectasis, asthma, chronic bronchitis, reflux. With a change of posture: bronchiectasis or lung abscess.",
     "Sputum: clear and white in uninfected bronchitis; yellow or green means cells, not always bacteria (asthma too); rusty in pneumococcal pneumonia; copious in bronchiectasis; foul in lung abscess; pink and frothy in pulmonary oedema.",
     "Haemoptysis: always think of TB and cancer. Blood-stained saliva from the nose or sinuses, or vomited blood, is not haemoptysis."
    ],
    "sources": ["murtagh-ch32"]
   },
   {
    "title": "Examination pointers",
    "points": [
     "Neck and armpit nodes, finger clubbing, and a small pupil with a droopy lid (Horner syndrome) suggest lung cancer.",
     "Fine crackles: pulmonary oedema, lung fibrosis or early pneumonia. Coarse crackles: resolving pneumonia, bronchiectasis or TB.",
     "Look at the sputum yourself. The first test is usually a plain chest X-ray."
    ],
    "sources": ["murtagh-ch32"]
   },
   {
    "title": "Relieving the cough",
    "points": [
     "Over-the-counter cough medicines (antihistamines, decongestants, expectorants, codeine) have little or no evidence (Murtagh). Honey is safe and has some evidence (this guide's bronchitis chapter).",
     "Inhaled asthma medicines help only if the airways are over-sensitive: for a suspected asthma cough, try a steroid inhaler for 2 to 4 weeks.",
     "Reflux cough: a PPI trial of 8 to 12 weeks with diet advice, but only when there are reflux symptoms.",
     "Avoid cold air, tobacco and stove smoke."
    ],
    "sources": ["murtagh-ch32", "guide"]
   },
   {
    "title": "When to refer, and practice tips",
    "points": [
     "Refer for bronchoscopy when lung cancer has to be excluded: a normal chest X-ray does not rule it out.",
     "Hoarseness that persists needs the larynx examined by ENT.",
     "Evidence of pulmonary TB: refer into the national TB programme.",
     "Think of TB with an unusual cough, with or without wheeze. Bright red blood in the sputum of a young person can be the first sign of TB.",
     "Do not accept bronchitis as the cause of haemoptysis until lung cancer has been excluded. A large bleed is usually bronchiectasis or TB.",
     "Bouts of coughing can end in vomiting or fainting (cough syncope)."
    ],
    "sources": ["murtagh-ch32"]
   },
   {
    "title": "Murtagh's red flag pointers for cough",
    "points": [
     "Age over 50",
     "Smoking or vaping",
     "Asbestos exposure",
     "A persistent cough",
     "Hoarseness",
     "TB exposure",
     "Haemoptysis",
     "Unexplained weight loss",
     "Breathlessness, especially at rest or at night",
     "Fever"
    ],
    "sources": ["murtagh-ch32"]
   }
  ],
  "alsoConsider": "Also consider: lung abscess (copious foul sputum), bronchiectasis, pleural effusion, interstitial lung disease, pulmonary embolism, pneumocystis pneumonia in HIV, influenza or COVID-19, smoker's cough, habit cough, and lung disease from work (dust, smoke, mouldy hay, birds).",
  "sources": ["stg2024", "tb2024", "neml2025", "murtagh-ch32", "guide"],
  "updated": "2026-12-11",
  "review": "2027-12-11",
  "abbr": ["cgh"],
  "danger": [
   {
    "id": "severe-chest",
    "text": "Severe pneumonia or asthma: fast breathing, SpO₂ below 94%, cannot finish sentences"
   },
   {
    "id": "tb",
    "ddx": "pulmonary-tb",
    "text": "TB: 2 weeks or more, night sweats, weight loss, blood in the sputum"
   },
   {"id": "lung-cancer", "text": "Lung cancer: smoker or over 50 with a new or changed cough", "minDays": 14},
   {"id": "heart-failure", "text": "Heart failure: worse lying flat, swollen ankles"},
   {"id": "pe-pneumothorax", "text": "Pulmonary embolism or pneumothorax: sudden breathlessness, one-sided pain"},
   {"id": "inhaled-object", "text": "Inhaled object: began with choking, stridor"}
  ],
  "course": [
   {
    "from": 0,
    "to": 13,
    "text": "usually viral, and most settle within 2 weeks; with weight loss, night sweats or blood in the sputum, test for TB now"
   },
   {"from": 14, "to": 56, "text": "test for TB from 2 weeks, although a viral cough can last 3 to 4 weeks"},
   {
    "from": 57,
    "text": "exclude TB and lung cancer, then postnasal drip, asthma, reflux, COPD, an ACE inhibitor"
   }
  ],
  "do": [
   {
    "from": 14,
    "text": "Chest X-ray, and sputum for TB (send it if it is not done here)",
    "notWith": "pulmonary-tb"
   }
  ],
  "avoid": "Codeine and cough syrups (little benefit)"
 }
});
