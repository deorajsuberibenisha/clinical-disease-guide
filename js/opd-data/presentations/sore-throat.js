OPD_DATA.add("presentations", {
 "sore-throat": {
  "title": "Sore throat",
  "synonyms": [
   "throat pain",
   "painful throat",
   "pain in throat",
   "pain in the throat",
   "throat ache",
   "throat infection",
   "tonsillitis",
   "tonsilitis",
   "pharyngitis",
   "pain on swallowing",
   "painful swallowing",
   "odynophagia"
  ],
  "alsoCovers": [
   "scratchy throat",
   "itchy throat",
   "throat irritation",
   "swollen tonsils",
   "tonsil swelling",
   "quinsy",
   "oral thrush"
  ],
  "ages": ["adult"],
  "redFlags": [
   {
    "id": "airway",
    "text": "Drooling, cannot swallow saliva, muffled voice, noisy breathing (stridor), or sitting forward to breathe",
    "detail": "Epiglottitis, a deep neck abscess or a large peritonsillar abscess. In adults with epiglottitis the throat can look almost normal.",
    "action": "Keep the patient sitting up and calm, with oxygen. Do not lie them down or examine the throat with a spatula. Transfer at once with someone who can manage the airway.",
    "page": "epiglottitis",
    "sources": ["murtagh-ch61", "guide"]
   },
   {
    "id": "quinsy",
    "text": "Severe one-sided throat pain with trismus (cannot open the mouth fully), a bulge beside one tonsil, or the uvula pushed to one side",
    "detail": "Peritonsillar abscess.",
    "action": "Give the first dose of IV benzylpenicillin with metronidazole, and refer for drainage to a hospital with an ENT surgeon.",
    "page": "peritonsillar-abscess",
    "sources": ["stg2024", "guide", "murtagh-ch61"]
   },
   {
    "id": "deep-neck",
    "text": "Neck swelling or a stiff, painful neck; or fever and pain not settling after 2 to 3 days of antibiotics",
    "detail": "A deep neck infection or abscess, or a peritonsillar abscess (STG 2024).",
    "action": "Sit the patient up, start IV antibiotics (ceftriaxone with metronidazole), and refer for surgery.",
    "page": "deep-neck-infection",
    "sources": ["stg2024", "guide", "murtagh-ch61"]
   },
   {
    "id": "membrane",
    "text": "A grey membrane on the tonsils or throat that sticks and bleeds when lifted, or a swollen 'bull neck'",
    "detail": "Diphtheria, especially if not fully vaccinated. A single case is a public health emergency.",
    "action": "Isolate, notify the district health officer at once, swab the throat, start erythromycin (or benzylpenicillin), and refer for antitoxin.",
    "page": "diphtheria",
    "sources": ["stg2024", "guide"]
   },
   {
    "id": "agranulocytosis",
    "text": "Sore throat or fever in someone on carbimazole, chemotherapy or another medicine that can stop the bone marrow; or with mouth ulcers, bleeding gums, bruising or pallor",
    "detail": "Agranulocytosis (no neutrophils), aplastic anaemia or leukaemia.",
    "action": "Stop carbimazole (or the suspected medicine) and get an urgent blood count. With fever, treat as neutropenic sepsis: start IV broad-spectrum antibiotics and refer urgently.",
    "page": "thyroid-adult",
    "sources": ["guide", "murtagh-ch61"]
   },
   {
    "id": "throat-cancer",
    "text": "A sore throat for over 3 weeks, especially one-sided or with ear pain, hoarseness, a neck lump or weight loss; above all over 45, or in a smoker or doma chewer",
    "detail": "Cancer of the throat, tongue or mouth. Pain on swallowing, ear pain and hoarseness together suggest throat cancer (Murtagh).",
    "action": "Examine the mouth and neck and refer to ENT. Do not keep repeating antibiotics.",
    "page": "oropharyngeal-cancer",
    "sources": ["murtagh-ch61", "guide"]
   },
   {
    "id": "cardiac",
    "text": "Throat or jaw tightness that comes on with exertion, or with sweating, breathlessness or nausea",
    "detail": "Angina or an MI can be felt in the throat (Murtagh).",
    "action": "ECG now (or refer for one), and manage as a possible acute coronary syndrome (see the ACS chapter).",
    "page": "acs-adult",
    "sources": ["murtagh-ch61", "guide"]
   },
   {
    "id": "foreign-body",
    "text": "Sudden sharp pain on swallowing after eating fish or meat with bones",
    "detail": "A bone stuck in the throat; it may not be visible.",
    "action": "Look with a good light. If it is not seen, or cannot be removed easily, refer to ENT.",
    "page": "ent-foreignbody",
    "sources": ["murtagh-ch61"]
   },
   {
    "id": "unexplained-thrush",
    "text": "Candidiasis in the mouth or throat with no clear cause (no steroid inhaler, recent antibiotics or dentures)",
    "detail": "Diabetes or a weak immune system, including HIV (Murtagh).",
    "action": "Check the blood glucose and offer an HIV test.",
    "page": "oral-candidiasis",
    "sources": ["murtagh-ch61", "guide"]
   }
  ],
  "ddx": [
   {
    "id": "viral-pharyngitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Cough, rhinorrhoea or hoarse voice",
      "keywords": [
       "cough",
       "runny nose",
       "running nose",
       "blocked nose",
       "sneezing",
       "coryza",
       "hoarse",
       "hoarseness",
       "common cold"
      ]
     },
     {
      "text": "Red eyes",
      "keywords": ["red eyes", "red eye", "conjunctivitis"]
     }
    ],
    "days": [
     {"from": 15, "add": -2}
    ]
   },
   {
    "id": "strep-pharyngitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "high temperature", "rigors"]
     },
     {
      "text": "Pus or white spots on the tonsils",
      "keywords": ["pus", "exudate", "white spots", "follicular"]
     },
     {
      "text": "Tender lymph nodes at the front of the neck",
      "keywords": ["tender glands", "swollen glands", "neck glands", "tender nodes", "lymph nodes", "lymphadenopathy"]
     },
     {
      "text": "Rheumatic fever or RHD before",
      "keywords": ["rheumatic", "rhd", "benzathine", "penidure"]
     }
    ],
    "days": [
     {"from": 15, "add": -1}
    ]
   },
   {
    "id": "infectious-mononucleosis",
    "tag": "Often missed",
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
    ]
   },
   {
    "id": "oral-candidiasis",
    "tag": "Common",
    "clues": [
     {
      "text": "White patches or a bad taste",
      "keywords": ["white patches", "white patch", "thrush", "candida", "metallic taste", "bad taste"]
     },
     {
      "text": "Steroid inhaler, antibiotics or dentures",
      "keywords": ["inhaler", "budesonide", "beclometasone", "beclomethasone", "fluticasone", "antibiotic", "denture"]
     },
     {
      "text": "Diabetes or HIV",
      "keywords": ["diabetes", "diabetic", "hiv", "metformin", "insulin"]
     }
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
      "text": "Cannot open the mouth or swallow saliva",
      "keywords": ["trismus", "drooling", "cannot open", "can t open", "unable to open", "cannot swallow", "unable to swallow"]
     },
     {
      "text": "Muffled voice or ear pain",
      "keywords": ["hot potato", "muffled", "ear pain", "earache"]
     }
    ]
   },
   {
    "id": "epiglottitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Drooling or unable to swallow",
      "keywords": ["drooling", "unable to swallow", "cannot swallow", "can t swallow"]
     },
     {
      "text": "Noisy breathing or a muffled voice",
      "keywords": ["stridor", "noisy breathing", "muffled"]
     }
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
    ]
   },
   {
    "id": "throat-cancer",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Smoker, doma chewer or drinker",
      "keywords": ["smoker", "smokes", "smoking", "doma", "betel", "areca", "tobacco", "khaini", "alcohol"]
     },
     {
      "text": "3 weeks or more, or one-sided",
      "keywords": ["3 weeks", "three weeks", "4 weeks", "1 month", "one month", "months", "one sided"],
      "minDays": 21
     },
     {
      "text": "Ear pain, hoarseness, a neck lump or weight loss",
      "keywords": ["ear pain", "earache", "hoarse", "hoarseness", "neck lump", "lump in the neck", "weight loss", "lost weight"]
     }
    ],
    "days": [
     {"from": 21, "add": 3},
     {"to": 20, "add": -2}
    ]
   },
   {
    "id": "rabies-illness",
    "tag": "Don't miss",
    "onlySaid": true,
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
    ]
   }
  ],
  "extraExam": ["general", "nodes", "neck", "nose-sinuses", "mouth-ears", "chest"],
  "approach": [
   {
    "title": "Viral or streptococcal?",
    "points": [
     "Most sore throats are viral (about 7 in 10) and settle in a few days without antibiotics. Group A strep causes about 1 in 10 in adults (Murtagh).",
     "A cough, rhinorrhoea, hoarse voice, red eyes or a viral rash point to a virus. In a viral sore throat the fever is slight and the throat is red or looks normal (STG 2024).",
     "Centor score, one point each: fever over 38 °C, swollen tonsils with exudate, tender swollen nodes at the front of the neck, and no cough. 0 to 2: no antibiotic; 3 or 4: consider one (this guide's URTI chapter). Even all four do not prove strep.",
     "Antibiotics shorten streptococcal pharyngitis by only about a day, but a full course prevents rheumatic fever, which still causes heart disease in Bhutan. Always treat streptococcal pharyngitis in someone with past rheumatic fever or rheumatic heart disease."
    ],
    "sources": ["murtagh-ch61", "stg2024", "guide"]
   },
   {
    "title": "Probability diagnosis",
    "points": [
     "Viral pharyngitis",
     "Strep tonsillitis",
     "Postnasal drip from rhinitis or sinusitis (often a rough rather than a sore throat)",
     "Oral candidiasis",
     "Infectious mononucleosis"
    ],
    "sources": ["murtagh-ch61"]
   },
   {
    "title": "Serious, not to be missed",
    "points": [
     "Angina or an MI felt in the throat",
     "Cancer of the throat, tongue base or soft palate",
     "Blood disorders: agranulocytosis, acute leukaemia",
     "Epiglottitis, in adults as well as children",
     "Peritonsillar abscess and other throat abscesses",
     "Diphtheria",
     "HIV infection, including its first illness",
     "Vincent angina (an ulcerating gum infection)"
    ],
    "sources": ["murtagh-ch61"]
   },
   {
    "title": "Pitfalls (often missed)",
    "points": [
     "A fish or meat bone stuck in the throat",
     "Infectious mononucleosis treated as strep: amoxicillin then causes a rash",
     "Candidiasis, including from steroid inhalers",
     "Sexually transmitted infections of the throat: gonorrhoea, herpes simplex, syphilis",
     "Irritants: tobacco smoke, smoke from the bukhari or an open fire, chemicals",
     "Burns from hot food or drink, acids or alkalis; too much shouting or singing",
     "Reflux reaching the throat",
     "Tonsil stones (also a cause of bad breath)",
     "Angioedema",
     "Mouth breathing with a blocked nose",
     "Aphthous ulcers",
     "Thyroiditis",
     "Glossopharyngeal neuralgia"
    ],
    "sources": ["murtagh-ch61"]
   },
   {
    "title": "Masquerades to check",
    "points": [
     "Depression",
     "Diabetes, through candidiasis",
     "Medicines: agranulocytosis from carbimazole and others; NSAIDs can themselves cause a sore throat",
     "Anaemia",
     "Thyroiditis (a tender thyroid)",
     "Problems in the cervical spine"
    ],
    "sources": ["murtagh-ch61"]
   },
   {
    "title": "Questions that help",
    "points": [
     "Ask the patient to point to the pain: the throat itself, deep in the neck, or the side of the neck?",
     "Fever, cough, rhinorrhoea, ear pain, or a metallic taste?",
     "Smoking, doma, a steroid inhaler, smoke or chemicals; diphtheria vaccination?",
     "Brought on by exertion (angina)? Medicines such as carbimazole?",
     "Past rheumatic fever; how many throat infections this year; a sexual history when relevant?"
    ],
    "sources": ["murtagh-ch61", "guide"]
   },
   {
    "title": "What the throat shows",
    "points": [
     "Mild redness with prominent lymphoid patches, no pus, and nodes that are not tender: a virus.",
     "Red, swollen tonsils with pus, very tender nodes and bad breath: strep.",
     "A thick creamy-white coat over both tonsils, a swollen uvula and spots on the palate: infectious mononucleosis.",
     "A grey membrane spreading beyond the tonsils in a pale, ill patient with a swollen neck: diphtheria.",
     "Small creamy patches that scrape off to leave a raw, bleeding surface: candidiasis.",
     "Small blisters and ulcers on the soft palate: herpangina. Ulcers spreading beyond the tonsils: herpes simplex.",
     "A tense bulge above one tonsil with the uvula pushed across: peritonsillar abscess.",
     "Severe pain and drooling with a near-normal throat in an adult: think of epiglottitis."
    ],
    "sources": ["murtagh-ch61"]
   },
   {
    "title": "Relieving the pain",
    "points": [
     "Paracetamol or ibuprofen, plenty of fluids, and salt-water gargles (1 teaspoon of salt in a glass of warm water) 2 to 3 times a day (STG 2024).",
     "Lozenges and anaesthetic sprays give only brief, modest relief (Murtagh).",
     "For very severe pain, drooling or dysphagia, a single dose of a steroid (dexamethasone 10 mg) helps, given with the antibiotic (Murtagh; this guide's tonsillitis chapter).",
     "Explain that a viral sore throat lasts a few days, and when to come back: worse after 2 to 3 days, one-sided pain, drooling, or trouble opening the mouth."
    ],
    "sources": ["stg2024", "murtagh-ch61", "guide"]
   },
   {
    "title": "Treating streptococcal pharyngitis",
    "points": [
     "Penicillin V or amoxicillin for 10 days (STG 2024: amoxicillin for 7 to 10 days). Symptoms settle in a day or two, but the full course clears the streptococcus and protects against rheumatic fever.",
     "One injection of benzathine penicillin when the course is unlikely to be finished.",
     "Murtagh prefers penicillin V: infectious mononucleosis can look the same, and amoxicillin then causes a rash in most patients (penicillin in about half). When infectious mononucleosis is likely, check a blood count before any antibiotic.",
     "Recurrent tonsillitis: refer for a tonsillectomy opinion after 7 or more episodes in a year, 5 a year for 2 years, or 3 a year for 3 years (STG 2024)."
    ],
    "sources": ["stg2024", "murtagh-ch61", "guide"]
   },
   {
    "title": "When to refer, and practice tips",
    "points": [
     "Refer: epiglottitis, a foreign body you cannot reach, a peritonsillar abscess or other throat abscess, recurrent tonsillitis for a tonsillectomy opinion, suspected diphtheria or HIV, no response to treatment, or a wider illness not yet diagnosed.",
     "A creamy membrane coating both tonsils points to infectious mononucleosis; a grey one that bleeds, to diphtheria.",
     "Primary herpes simplex can mimic a severe streptococcal pharyngitis in adults: look for ulcers spreading beyond the tonsils.",
     "A throat swab is worth taking only when the result changes care: possible diphtheria or TB, or when strep must be proved (an outbreak in a boarding school, for example).",
     "Hoarseness with painful swallowing and ear pain (referred from the throat): look for throat cancer in any adult.",
     "In an older person a sore throat may still be viral, but rule out cancer."
    ],
    "sources": ["murtagh-ch61", "stg2024"]
   },
   {
    "title": "Murtagh's red flag pointers for sore throat",
    "points": [
     "Fever that stays high",
     "No better despite antibiotics",
     "A medicine that can cause agranulocytosis",
     "Drooling, which may mean epiglottitis: leave the throat unexamined",
     "Stridor or laboured breathing",
     "Sudden sharp pain when swallowing, as from a bone",
     "A large, tense peritonsillar abscess",
     "Candidiasis, which may point to diabetes or a weak immune system"
    ],
    "sources": ["murtagh-ch61"]
   }
  ],
  "alsoConsider": "Also consider: herpangina or herpes simplex (blisters and ulcers), gonorrhoea or syphilis of the throat, the first illness of HIV, Vincent angina (ulcerated, bleeding gums), aphthous ulcers, subacute thyroiditis (a tender thyroid), reflux, angioedema, tonsil stones, a dry throat from mouth breathing, and TB of the throat.",
  "sources": ["stg2024", "neml2025", "murtagh-ch61", "guide"],
  "updated": "2026-12-11",
  "review": "2027-12-11",
  "abbr": ["st", "sorethroat", "soar throat", "throat sore", "throat soreness", "pain throat"],
  "danger": [
   {"id": "airway", "ddx": "epiglottitis", "text": "Epiglottitis: drooling, stridor, muffled voice"},
   {
    "id": "quinsy",
    "ddx": "peritonsillar-abscess",
    "text": "Peritonsillar abscess: one-sided pain, cannot open the mouth"
   },
   {"id": "diphtheria", "ddx": "diphtheria", "text": "Diphtheria: grey membrane, swollen neck, not vaccinated"},
   {"id": "agranulocytosis", "text": "Agranulocytosis: on carbimazole or chemotherapy (urgent blood count)"},
   {
    "id": "throat-cancer",
    "ddx": "throat-cancer",
    "text": "Throat cancer: 3 weeks or more, neck lump, doma or tobacco",
    "minDays": 21
   },
   {"id": "cardiac", "text": "MI: throat tightness on exertion, sweating"}
  ],
  "course": [
   {"from": 4, "to": 20, "text": "a viral sore throat should be settling; think of strep or an abscess"},
   {"from": 21, "text": "think of throat cancer and refer to ENT"}
  ],
  "do": [
   {
    "text": "Centor score (fever, pus on the tonsils, tender front neck nodes, no cough): consider an antibiotic at 3 or 4"
   }
  ],
  "avoid": "Antibiotics when the Centor score is 0 to 2"
 }
});
