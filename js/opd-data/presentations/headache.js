OPD_DATA.add("presentations", {
 "headache": {
  "title": "Headache",
  "synonyms": [
   "headaches",
   "head ache",
   "head pain",
   "headpain",
   "head paining",
   "pain in the head",
   "pain in head",
   "pain over the head",
   "migraine",
   "migraines",
   "cephalgia"
  ],
  "alsoCovers": [
   "heavy head",
   "heaviness of head",
   "heaviness of the head",
   "heaviness in the head",
   "head heaviness",
   "sinus pain",
   "sinus headache",
   "pain behind the eyes",
   "pain behind the eye",
   "temple pain",
   "pain in the temple"
  ],
  "ages": ["adult"],
  "redFlags": [
   {
    "id": "thunderclap",
    "text": "A sudden severe headache that reaches its worst within 5 minutes, most within a minute (thunderclap), or 'the worst headache ever'; with or without collapse, vomiting or neck stiffness",
    "detail": "Subarachnoid haemorrhage until proved otherwise; also a bleed into the brain, cerebral venous thrombosis, a tear in a neck artery (dissection) or pituitary bleeding. About a third have a smaller warning headache in the weeks before (Murtagh).",
    "action": "Refer at once for a CT scan (NRH or RRH), within 6 hours of onset if possible. Paracetamol for the pain; no aspirin or NSAIDs. Do not wait to see if it settles.",
    "page": "sah-adult",
    "sources": ["guide", "murtagh-ch45"]
   },
   {
    "id": "altered-consciousness",
    "text": "Confusion, drowsiness, seizures or neck stiffness",
    "detail": "With fever: meningitis, encephalitis or cerebral malaria. Without fever, meningitis is still possible (paracetamol can hide a fever); also a bleed, a stroke, a tumour or carbon monoxide.",
    "action": "Check the RBS. If meningitis is possible (any fever, or neck stiffness or confusion without a thunderclap start), give ceftriaxone 2 g IV now. Where there is fever, do a malaria RDT first; add dexamethasone unless the RDT is positive (steroids harm cerebral malaria). Refer urgently; for a CT scan if the start was sudden, or with focal signs or papilloedema.",
    "page": "meningitis-adult",
    "sources": ["stg2024", "who-meningitis2025", "malaria2024", "guide"]
   },
   {
    "id": "fever-headache",
    "text": "Fever with the headache",
    "detail": "Meningitis, or a fever common in Bhutan: malaria, scrub typhus, dengue, enteric fever or leptospirosis (NICE, in this guide's headache chapter; Murtagh).",
    "action": "Add Fever as a complaint, if it is not one already, to open its differentials and tests (malaria RDT, scrub typhus, dengue). With neck stiffness, confusion or a purpuric rash, give ceftriaxone 2 g IV now and refer.",
    "page": "meningitis-adult",
    "sources": ["guide", "murtagh-ch45"]
   },
   {
    "id": "focal",
    "text": "New weakness or numbness of the face, arm or leg, dysarthria, diplopia, loss of vision, unsteadiness, or unequal pupils",
    "detail": "A stroke or TIA, a bleed, a tumour or abscess, or arterial dissection. A large pupil with ptosis suggests an aneurysm pressing on the third nerve.",
    "action": "Check the BP and blood glucose. No aspirin until a CT has excluded a bleed (this guide's stroke chapter). Refer urgently for a CT scan; if the weakness began in the last few hours, refer as a stroke emergency.",
    "page": "stroke-adult",
    "sources": ["murtagh-ch45", "guide"]
   },
   {
    "id": "raised-icp",
    "text": "Headache getting steadily worse over days or weeks, waking the patient or worst on waking with vomiting, or worse on coughing, straining or bending; or any new headache with HIV or cancer",
    "detail": "Raised intracranial pressure: a tumour, brain abscess, TB or cryptococcal meningitis, a chronic subdural haematoma, idiopathic intracranial hypertension or venous sinus thrombosis.",
    "action": "Look at the fundi for papilloedema and check for focal signs. Refer for a CT scan. No lumbar puncture until a scan has excluded a mass.",
    "page": "brain-tumour-adult",
    "sources": ["murtagh-ch45", "guide"]
   },
   {
    "id": "gca",
    "text": "Over 50 with a new headache, especially with a tender scalp or temple, jaw pain on chewing, or any blurring or loss of vision",
    "detail": "Giant cell (temporal) arteritis. Untreated, it can blind within days, and the visual loss is usually permanent.",
    "action": "CBC with ESR (and CRP where available) today. If it is likely, start prednisolone 40 to 60 mg at once, without waiting for results, and refer within 24 hours; the same day if vision is affected.",
    "page": "pmr-gca-adult",
    "sources": ["guide", "murtagh-ch45"]
   },
   {
    "id": "head-injury",
    "text": "A head injury in the last 3 months, especially in an older person, a heavy drinker, or someone on aspirin, clopidogrel or warfarin",
    "detail": "A subdural (or extradural) haematoma. A chronic subdural can appear weeks later with headache, confusion or drowsiness.",
    "action": "Refer for a CT scan; urgently if drowsy, vomiting or getting worse. Name any anticoagulant in the referral.",
    "page": "chronic-subdural-adult",
    "sources": ["murtagh-ch45", "guide"]
   },
   {
    "id": "red-eye",
    "text": "A red, painful eye with blurred vision or haloes around lights, a hazy cornea, or a mid-sized pupil that reacts poorly; often with vomiting",
    "detail": "Acute angle-closure glaucoma. The eye feels stony hard through the closed lid (STG 2024). Vision can be lost within hours.",
    "action": "Give acetazolamide 500 mg and timolol drops where stocked (DH and up), with pain relief and an anti-emetic, and send to the eye team the same day.",
    "page": "glaucoma",
    "sources": ["stg2024", "guide"]
   },
   {
    "id": "bp-crisis",
    "text": "BP 180/110 or higher with confusion, seizures, blurred vision, swollen discs (papilloedema) or retinal haemorrhages, chest pain, breathlessness or oliguria",
    "detail": "A hypertensive emergency (encephalopathy, malignant hypertension, stroke, heart failure, kidney injury). On its own, a raised BP is an uncommon cause of headache (Murtagh).",
    "action": "Refer urgently for admission and controlled lowering. No sublingual nifedipine. Without these features: rest 30 minutes and recheck, start or step up tablets, and review within a week (this guide's hypertension chapter).",
    "page": "htn-adult",
    "sources": ["guide", "murtagh-ch45"]
   },
   {
    "id": "pregnancy",
    "text": "Headache in pregnancy after 20 weeks or within 6 weeks of delivery, especially with BP 140/90 or more, blurred vision or pain under the ribs",
    "detail": "Pre-eclampsia (eclampsia if seizures follow); after delivery, also cerebral venous thrombosis. A headache unlike her usual migraine is a red flag (Murtagh).",
    "action": "Check the BP and urine protein now. With severe features (BP 160/110 or more, headache, visual change, epigastric pain) give magnesium sulphate (STG 2024: 4 g IV and 10 g IM) where stocked (DH and up) and refer urgently, controlling the BP (this guide's pre-eclampsia chapter).",
    "page": "preeclampsia-preg",
    "sources": ["stg2024", "guide", "murtagh-ch45"]
   },
   {
    "id": "carbon-monoxide",
    "text": "Others at home also ill with headache, dizziness or vomiting; or symptoms that start indoors near a bukhari, charcoal brazier, gas heater or generator and ease outside",
    "detail": "Carbon monoxide poisoning. The pulse oximeter reads falsely normal.",
    "action": "Move everyone into fresh air and give 100% oxygen by a non-rebreather mask (STG 2024). Refer after any loss of consciousness, with confusion or chest pain, or in pregnancy, and check the others in the house.",
    "page": "carbon-monoxide",
    "sources": ["stg2024", "guide"]
   },
   {
    "id": "altitude",
    "text": "Headache within days of going up to 2,400 m or higher, with unsteadiness, confusion, or breathlessness at rest",
    "detail": "High-altitude cerebral oedema or pulmonary oedema: both can kill within hours (STG 2024 §1.8).",
    "action": "Descend now and give oxygen; dexamethasone 8 mg then 4 mg 6-hourly for cerebral oedema, nifedipine 20 mg 8-hourly for pulmonary oedema (STG 2024). Never go higher.",
    "page": "altitude-adult",
    "sources": ["stg2024", "guide"]
   }
  ],
  "ddx": [
   {
    "id": "tension-type-headache",
    "tag": "Common",
    "clues": [
     {
      "text": "Pressing or tight band, both sides",
      "keywords": [
       "tight",
       "band",
       "pressing",
       "head pressure",
       "pressure in the head",
       "both sides",
       "bilateral",
       "heaviness",
       "heavy head",
       "squeezing"
      ]
     },
     {
      "text": "Stress, worry or low mood",
      "keywords": [
       "stress",
       "stressed",
       "tension",
       "worry",
       "worried",
       "anxiety",
       "anxious",
       "depressed",
       "depression",
       "low mood",
       "exams"
      ]
     },
     {
      "text": "Neck ache",
      "keywords": ["neck ache", "neck pain", "sore neck", "shoulder pain", "shoulders tight"]
     }
    ]
   },
   {
    "id": "migraine",
    "tag": "Common",
    "clues": [
     {
      "text": "Throbbing, one-sided",
      "keywords": [
       "throbbing",
       "pulsating",
       "pounding",
       "one sided",
       "one side of the head",
       "unilateral headache",
       "half of the head",
       "hemicranial"
      ]
     },
     {
      "text": "Nausea, vomiting, or dislike of light or noise",
      "keywords": [
       "nausea",
       "nauseated",
       "vomiting",
       "vomited",
       "photophobia",
       "phonophobia",
       "light hurts",
       "dislikes light",
       "sensitive to light",
       "light sensitivity",
       "sensitive to noise",
       "noise sensitivity"
      ]
     },
     {
      "text": "Aura",
      "keywords": ["aura", "flashing lights", "flashes", "zigzag", "zig zag", "blind spot", "scintillating"]
     },
     {
      "text": "Recurrent attacks or family history",
      "keywords": ["recurrent", "attacks", "since childhood", "periods", "menstrual", "family history"]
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
    "days": [
     {"to": 30, "add": -1}
    ]
   },
   {
    "id": "acute-sinusitis",
    "tag": "Common",
    "clues": [
     {
      "text": "Blocked nose or discoloured discharge",
      "keywords": [
       "blocked nose",
       "nasal discharge",
       "runny nose",
       "green discharge",
       "yellow discharge",
       "purulent",
       "sinus",
       "sinusitis",
       "catarrh",
       "common cold",
       "head cold"
      ]
     },
     {
      "text": "Face pain, worse bending forward",
      "keywords": ["cheek", "cheeks", "face pain", "facial pain", "bending", "bend forward", "forehead"]
     },
     {
      "text": "Upper tooth pain",
      "keywords": ["tooth", "teeth", "toothache", "dental"]
     }
    ]
   },
   {
    "id": "cluster-headache",
    "tag": "Less common",
    "clues": [
     {
      "text": "Pain around one eye, with a watering eye or runny nostril",
      "keywords": ["around the eye", "behind the eye", "watering", "tearing", "lacrimation", "runny nostril"]
     },
     {
      "text": "Restless during attacks",
      "keywords": ["restless", "pacing", "rocking", "agitated"]
     },
     {
      "text": "Same time each day, waking from sleep",
      "keywords": ["same time", "every night", "clusters", "bouts", "alarm clock"]
     }
    ]
   },
   {
    "id": "meningitis-encephalitis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Fever",
      "keywords": ["fever", "febrile", "high temperature", "rigors", "chills"]
     },
     {
      "text": "Neck stiffness or dislike of light",
      "keywords": ["neck stiffness", "stiff neck", "photophobia"]
     },
     {
      "text": "Confusion, drowsiness or seizures",
      "keywords": [
       "confusion",
       "confused",
       "drowsy",
       "drowsiness",
       "seizure",
       "fits",
       "a fit",
       "had fit",
       "convulsion",
       "altered"
      ]
     },
     {
      "text": "Non-blanching rash",
      "keywords": ["purpura", "purpuric", "petechiae", "non blanching"]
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
    ]
   },
   {
    "id": "giant-cell-arteritis",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Tender scalp or temple",
      "keywords": ["scalp", "temple pain", "pain in the temple", "tender temple", "temporal", "combing", "tender scalp"]
     },
     {
      "text": "Jaw pain on chewing",
      "keywords": ["jaw", "chewing", "claudication"]
     },
     {
      "text": "Change in vision",
      "keywords": ["blurred vision", "double vision", "loss of vision", "vision loss", "blurring", "diplopia"]
     },
     {
      "text": "Shoulder and hip stiffness",
      "keywords": ["polymyalgia", "shoulder stiffness", "hip stiffness", "morning stiffness"]
     }
    ]
   },
   {
    "id": "space-occupying-lesion",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Getting worse over weeks; worst on waking with vomiting",
      "keywords": ["getting worse", "worsening", "progressive", "on waking", "in the morning", "wakes"]
     },
     {
      "text": "Worse on coughing, straining or bending",
      "keywords": ["coughing", "straining", "sneezing", "bending"]
     },
     {
      "text": "Seizures, weakness or personality change",
      "keywords": ["seizure", "fits", "weakness", "personality", "behaviour change", "unsteady"]
     },
     {
      "text": "HIV, cancer or TB",
      "keywords": [
       "hiv",
       "known cancer",
       "lung cancer",
       "breast cancer",
       "cancer treatment",
       "chemotherapy",
       "tb",
       "tuberculosis"
      ]
     }
    ]
   },
   {
    "id": "acute-angle-closure-glaucoma",
    "tag": "Don't miss",
    "clues": [
     {
      "text": "Red, painful eye with haloes",
      "keywords": ["red eye", "eye pain", "painful eye", "haloes", "halos", "rainbow", "blurred vision"]
     },
     {
      "text": "Pain over the brow with vomiting",
      "keywords": ["brow", "over the eye", "vomiting"]
     }
    ]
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
    ]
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
    ]
   },
   {
    "id": "viral-uri-bronchitis",
    "tag": "Common",
    "onlySaid": true,
    "beside": [
     {
      "with": ["nose"],
      "behind": true,
      "add": 2.2
     }
    ],
    "said": [
     {
      "words": [
       "runny nose",
       "running nose",
       "nose running",
       "blocked nose",
       "nose blocked",
       "nose block",
       "stuffy nose",
       "nasal congestion",
       "nasal block",
       "nasal blockage",
       "nasal obstruction",
       "nasal discharge",
       "rhinorrhoea",
       "rhinorrhea",
       "coryza",
       "coryzal symptoms",
       "sneezing",
       "urti",
       "upper respiratory tract infection",
       "common cold",
       "head cold",
       "has a cold",
       "having a cold",
       "had a cold",
       "caught cold",
       "caught a cold",
       "cold symptoms",
       "cold and flu",
       "cold cough",
       "cough cold",
       "cold and cough",
       "cough and cold"
      ],
      "add": 0.8
     }
    ],
    "clues": [
     {
      "text": "Runny or blocked nose, sneezing",
      "keywords": [
       "runny nose",
       "running nose",
       "nose running",
       "blocked nose",
       "nose blocked",
       "nose block",
       "stuffy nose",
       "nasal congestion",
       "nasal block",
       "nasal blockage",
       "nasal obstruction",
       "nasal discharge",
       "rhinorrhoea",
       "rhinorrhea",
       "coryza",
       "coryzal symptoms",
       "sneezing",
       "urti",
       "upper respiratory tract infection",
       "common cold",
       "head cold",
       "has a cold",
       "having a cold",
       "had a cold",
       "caught cold",
       "caught a cold",
       "cold symptoms",
       "cold and flu",
       "cold cough",
       "cough cold",
       "cold and cough",
       "cough and cold"
      ]
     }
    ]
   },
   {
    "id": "influenza",
    "tag": "Common",
    "onlySaid": true,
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
      "add": 1
     }
    ],
    "clues": [
     {
      "text": "Sudden start, myalgia, others ill",
      "keywords": [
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
       "corona",
       "loss of smell",
       "loss of taste",
       "many students sick",
       "classmates sick"
      ]
     }
    ]
   },
   {
    "id": "methanol-poisoning",
    "tag": "Don't miss",
    "onlySaid": true,
    "said": [
     {
      "words": [
       "blurred vision",
       "blurring of vision",
       "blurry vision",
       "dim vision",
       "vision dim",
       "vision blurred",
       "loss of vision",
       "vision loss",
       "reduced vision",
       "poor vision",
       "cannot see",
       "can not see",
       "unable to see",
       "not able to see",
       "snowfield vision",
       "snow field",
       "vision is blurred",
       "vision is dim",
       "blindness",
       "blind",
       "bov",
       "dov"
      ],
      "add": 2.6
     },
     {
      "words": [
       "methanol",
       "methylated spirit",
       "industrial spirit",
       "surgical spirit",
       "denatured spirit",
       "industrial alcohol",
       "adulterated alcohol",
       "illicit alcohol",
       "spurious liquor",
       "spurious alcohol",
       "sanitizer",
       "sanitiser",
       "hand rub",
       "antifreeze",
       "ethylene glycol",
       "home brewed alcohol",
       "homemade alcohol",
       "home made alcohol",
       "unknown alcohol",
       "bad ara"
      ],
      "add": 2
     },
     {
      "words": [
       "alcohol daily",
       "daily alcohol",
       "drinks daily",
       "drinking daily",
       "drinks alcohol daily",
       "alcohol every day",
       "chronic alcohol",
       "chronic alcoholic",
       "alcohol for years",
       "alcoholic for years"
      ],
      "add": -2
     },
     {
      "words": ["night blindness", "blind at night", "cannot see at night", "can not see at night", "poor vision at night"],
      "add": -5
     },
     {
      "words": ["sprayed", "spraying", "after spray", "field spray", "orchard spray"],
      "unless": [
       "alcohol",
       "ara",
       "spirit",
       "liquor",
       "whisky",
       "rum",
       "vodka",
       "drinking alcohol",
       "drank alcohol",
       "home brew",
       "methanol",
       "methylated spirit",
       "industrial spirit",
       "surgical spirit",
       "denatured spirit",
       "industrial alcohol",
       "adulterated alcohol",
       "illicit alcohol",
       "spurious liquor",
       "spurious alcohol",
       "sanitizer",
       "sanitiser",
       "hand rub",
       "antifreeze",
       "ethylene glycol",
       "home brewed alcohol",
       "homemade alcohol",
       "home made alcohol",
       "unknown alcohol",
       "bad ara"
      ],
      "add": -4
     }
    ],
    "clues": [
     {
      "text": "Alcohol or spirit in the last 2 days",
      "keywords": [
       "alcohol",
       "ara",
       "spirit",
       "liquor",
       "whisky",
       "rum",
       "vodka",
       "drinking alcohol",
       "drank alcohol",
       "home brew",
       "methanol",
       "methylated spirit",
       "industrial spirit",
       "surgical spirit",
       "denatured spirit",
       "industrial alcohol",
       "adulterated alcohol",
       "illicit alcohol",
       "spurious liquor",
       "spurious alcohol",
       "sanitizer",
       "sanitiser",
       "hand rub",
       "antifreeze",
       "ethylene glycol",
       "home brewed alcohol",
       "homemade alcohol",
       "home made alcohol",
       "unknown alcohol",
       "bad ara"
      ]
     }
    ]
   }
  ],
  "extraExam": ["general", "head-scalp", "eyes", "fundi", "nose-sinuses", "neck", "cns"],
  "approach": [
   {
    "title": "Primary or secondary?",
    "points": [
     "Most headaches are primary: tension-type headache, migraine, or a mixture of these with medication overuse. Name them with confidence, and look for the few with a dangerous cause (this guide's headache chapter).",
     "The time course is the strongest clue. A sudden, a new or a steadily worsening headache needs its cause found (Murtagh).",
     "Always measure the BP. A raised BP is rarely the cause of a headache by itself: keep looking for another cause unless the BP is very high with signs of organ damage (Murtagh; this guide's hypertension chapter).",
     "Primary headaches are diagnosed by history and examination: do not order a CT scan just to reassure (this guide's headache chapter)."
    ],
    "sources": ["murtagh-ch45", "guide"]
   },
   {
    "title": "Probability diagnosis",
    "points": [
     "Acute: a respiratory or other feverish illness",
     "Recurrent or chronic: tension-type headache, migraine (including chronic migraine), and mixed headaches combining tension, neck problems, migraine and analgesic overuse",
     "Medication-overuse headache"
    ],
    "sources": ["murtagh-ch45", "stg2024"]
   },
   {
    "title": "Serious, not to be missed",
    "points": [
     "Bleeding: subarachnoid haemorrhage, a bleed into the brain, a subdural or extradural haematoma",
     "Stroke or TIA, a tear in a neck artery (dissection), cerebral venous thrombosis",
     "Giant cell (temporal) arteritis",
     "Brain or pituitary tumours",
     "Infection: meningitis (including TB and cryptococcal), encephalitis, brain abscess",
     "Acute angle-closure glaucoma",
     "Idiopathic intracranial hypertension",
     "Pre-eclampsia; carbon monoxide; high-altitude cerebral oedema"
    ],
    "sources": ["murtagh-ch45", "guide"]
   },
   {
    "title": "Pitfalls (often missed)",
    "points": [
     "Headache from the neck (cervicogenic), common and treatable",
     "Sinusitis without obvious nose symptoms",
     "Teeth and jaw joint (TMJ) problems",
     "Uncorrected vision: uncommon, but check the acuity",
     "Herpes zoster of the forehead before the rash appears",
     "Headache with coughing, exertion or sex (scan the first episode)",
     "Low blood glucose; sleep apnoea",
     "Headache after a lumbar puncture or spinal anaesthetic (eased by lying flat)",
     "Headache that lingers after a head injury",
     "Repeated thunderclap headaches from narrowing brain arteries (reversible vasoconstriction)"
    ],
    "sources": ["murtagh-ch45"]
   },
   {
    "title": "Masquerades to check",
    "points": [
     "Depression and anxiety",
     "Medicines: analgesics (rebound), nitrates and calcium-channel blockers, the combined pill, steroids, NSAIDs, caffeine, alcohol",
     "Anaemia (usually when Hb is under 100 g/L)",
     "Thyroid disease, too low or too high",
     "Diabetes, through low glucose",
     "Neck problems (cervical spine)",
     "Urinary infection"
    ],
    "sources": ["murtagh-ch45"]
   },
   {
    "title": "Questions that help",
    "points": [
     "How did it start: how many seconds or minutes to its worst? Is this the first, the worst, or different from the usual?",
     "Where is it, what is it like, how long does it last, what time of day is it worst, and does it wake you?",
     "Nausea, vomiting, light or noise sensitivity; flashing lights or another aura; a red or watering eye?",
     "Fever, neck stiffness, weakness, numbness, or a change in speech or vision?",
     "Every medicine and analgesic, and on how many days a month; caffeine and alcohol; a head injury; pregnancy?",
     "Work, stress, sleep and mood; a recent trip to altitude; how the home is heated?"
    ],
    "sources": ["murtagh-ch45", "guide"]
   },
   {
    "title": "Telling the common ones apart",
    "points": [
     "Tension-type: both sides, pressing or a tight band, mild to moderate, not worse with activity, no vomiting; often daily for hours (STG 2024).",
     "Migraine: often one side, throbbing, moderate to severe, worse with activity, with nausea or dislike of light and noise; 4 to 72 hours; an aura in about a quarter.",
     "Cluster: severe pain around one eye for 15 minutes to 3 hours, with a red watering eye and blocked nostril on that side; the patient paces.",
     "Medication overuse: a dull daily headache, present on waking, in someone taking analgesics on most days.",
     "Sinusitis: pain over the forehead or cheeks, worse on bending, with a blocked nose.",
     "Raised pressure: worse in the morning and on coughing or straining, with vomiting and, later, drowsiness."
    ],
    "sources": ["stg2024", "guide", "murtagh-ch45"]
   },
   {
    "title": "Examining the patient",
    "points": [
     "Temperature, pulse and BP; level of consciousness and mood.",
     "Neck stiffness; then the neck itself: tender upper neck joints (C2 to C3) that reproduce the headache point to the neck.",
     "Temporal arteries (tender, thickened, weak pulse), scalp, sinuses, teeth and jaw joints.",
     "Eyes: visual acuity, pupils, eye movements and fields; look at the fundi for papilloedema.",
     "Power, sensation, reflexes, plantar responses and walking."
    ],
    "sources": ["murtagh-ch45", "stg2024"]
   },
   {
    "title": "Treating the common headaches",
    "points": [
     "Tension-type: reassurance, relaxation, regular meals and sleep, and paracetamol, aspirin or an NSAID for bad days; ask about depression (STG 2024). Neck exercises for a stiff neck.",
     "Migraine attack: treat early with ibuprofen and metoclopramide (STG 2024), or aspirin 900 mg or paracetamol 1 g with metoclopramide, and rest in a dark, quiet room. No opioids. No triptan is on the NEML 2025.",
     "Migraine prevention when attacks are frequent or disabling: propranolol or amitriptyline (STG 2024), each given about 6 weeks at a full dose before judging it.",
     "Migraine with aura: avoid the combined pill and offer another method (Murtagh; this guide's chapter).",
     "For any headache, keep analgesics to fewer than 10 to 15 days a month, to prevent medication-overuse headache."
    ],
    "sources": ["stg2024", "guide", "murtagh-ch45"]
   },
   {
    "title": "When to refer, and practice tips",
    "points": [
     "Refer: a thunderclap headache or any suspicion of a bleed; new or lasting neurological symptoms; migraine with an unusual or long aura; signs that do not fit a primary headache; an uncertain diagnosis; or attack treatment needed on more than 8 to 10 days a month (Murtagh).",
     "A new kind of headache in an older person (over 50 to 55): look for giant cell arteritis, a tumour or a subdural haematoma, and check the ESR.",
     "Back within 24 hours with headache and vomiting: rethink the diagnosis before calling it migraine.",
     "A one-sided headache that never switches sides needs a scan for a structural cause, such as a malformed blood vessel.",
     "Headache at the back of the head with neck pain often comes from the neck: once serious causes are excluded, treat with exercises and physiotherapy.",
     "Treat a sudden severe headache as a subarachnoid haemorrhage until a scan says otherwise."
    ],
    "sources": ["murtagh-ch45", "guide"]
   },
   {
    "title": "Red flag pointers (Murtagh)",
    "points": [
     "A sudden start, especially in someone who does not get headaches",
     "Severe, disabling pain, or pain that keeps getting worse",
     "Fever, vomiting, drowsiness, confusion or a change in personality",
     "Worse on bending, changing posture, coughing or sneezing; worst in the morning; waking from sleep",
     "Neurological or visual symptoms or signs; a seizure",
     "A young overweight woman whose vision is failing",
     "New after 50, after a head injury, or in pregnancy or soon after birth when unlike her usual migraine",
     "On examination: reduced consciousness, neck stiffness, abnormal vital signs, focal signs, tender poorly pulsating temporal arteries, or papilloedema"
    ],
    "sources": ["murtagh-ch45"]
   },
   {
    "title": "Seen often in Bhutan",
    "points": [
     "Altitude: headache with nausea after going up to 2,400 m or more is mountain sickness until proved otherwise, for example in Laya, Lunana, Merak, Sakteng or on the high passes and treks (STG 2024; this guide's altitude chapter).",
     "Carbon monoxide from bukharis and charcoal braziers in closed rooms in winter: ask who else at home is unwell (STG 2024).",
     "No triptan is on the NEML 2025: ibuprofen or aspirin with metoclopramide is the attack treatment. Ergotamine with caffeine is listed but best avoided (this guide's headache chapter).",
     "Tension-type headache and depression often go together: ask about mood (STG 2024)."
    ],
    "sources": ["stg2024", "guide"]
   }
  ],
  "alsoConsider": "Also consider: headache from the neck (cervicogenic) and occipital neuralgia, dental pain and jaw joint (TMJ) problems, eye strain from uncorrected vision, herpes zoster of the forehead before the rash, trigeminal neuralgia (brief electric-shock pains in the face), idiopathic intracranial hypertension, cerebral venous thrombosis, a tear in a neck artery (neck pain after a twist or minor injury), a pituitary tumour, a hangover or caffeine withdrawal, low blood glucose, sleep apnoea, anaemia, low CSF pressure after a lumbar puncture (better lying flat), and headaches brought on by coughing, exertion or sex (scan the first one).",
  "sources": ["stg2024", "neml2025", "murtagh-ch45", "guide"],
  "updated": "2026-12-11",
  "review": "2027-12-11",
  "abbr": ["ha", "ceph", "pain head"],
  "danger": [
   {
    "id": "meningitis",
    "ddx": "meningitis-encephalitis",
    "text": "Meningitis: neck stiffness, confusion, seizures"
   },
   {
    "id": "sah",
    "ddx": "subarachnoid-haemorrhage",
    "text": "Subarachnoid haemorrhage: sudden, worst ever (CT today)"
   },
   {
    "id": "raised-pressure",
    "ddx": "space-occupying-lesion",
    "text": "Raised intracranial pressure: worst on waking, vomiting, seizures"
   },
   {"id": "stroke", "text": "Stroke: weakness, dysarthria, loss of vision"},
   {
    "id": "gca",
    "ddx": "giant-cell-arteritis",
    "minAgeY": 50,
    "text": "Giant cell arteritis: over 50, jaw pain, tender temple"
   },
   {
    "id": "pre-eclampsia",
    "female": true,
    "lit": ["pregnant", "pregnancy", "postpartum", "post partum", "postnatal", "delivered", "gestation"],
    "text": "Pre-eclampsia: after 20 weeks or just delivered, BP 140/90 or more"
   },
   {"id": "glaucoma", "ddx": "acute-angle-closure-glaucoma", "text": "Acute glaucoma: red painful eye, haloes"},
   {
    "id": "carbon-monoxide",
    "ddx": "carbon-monoxide",
    "text": "Carbon monoxide: bukhari or charcoal, others ill"
   },
   {
    "id": "altitude",
    "ddx": "acute-mountain-sickness",
    "text": "Altitude sickness: recent ascent, unsteady, confused or breathless (descend)"
   },
   {"id": "subdural", "text": "Subdural: head injury in the last 3 months"}
  ],
  "course": [],
  "do": [
   {
    "text": "Pregnant or just delivered: BP and urine protein now",
    "pregnant": true,
    "words": ["pregnant", "pregnancy", "postpartum", "post partum", "postnatal", "delivered", "gestation"]
   },
   {"text": "BP, and look at the fundi"}
  ],
  "avoid": null
 }
});
