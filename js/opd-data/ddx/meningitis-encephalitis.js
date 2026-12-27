OPD_DATA.add("ddx", {
 "meningitis-encephalitis": {
  "name": "Meningitis or encephalitis",
  "page": "meningitis-adult",
  "ask": [
   "Headache with neck stiffness, vomiting or dislike of light?",
   "Confusion, drowsiness, seizures or a change in behaviour?",
   "Non-blanching rash?",
   "Ear or sinus infection, head injury, HIV or steroid use?"
  ],
  "exam": ["general", "cns", "skin", "mouth-ears"],
  "tests": [
   {
    "test": "csf",
    "supports": "Bacterial: turbid, high neutrophils, low glucose, high protein. Viral: lymphocytes, normal glucose",
    "against": "Normal CSF makes meningitis unlikely"
   },
   {"test": "blood-culture", "supports": "Organism grown", "against": ""},
   {"test": "cbc", "supports": "High neutrophils", "against": ""},
   {"test": "rbs", "supports": "Needed to read the CSF glucose (CSF to blood ratio)", "against": ""},
   {"test": "malaria-rdt", "supports": "Positive: think of cerebral malaria", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "first-line",
    "dose": {"text": "2 g IV 12-hourly", "calc": null},
    "note": "Give within the first hour, with dexamethasone unless the malaria RDT is positive. Do not wait for the lumbar puncture.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: eGFR below 10, maximum ceftriaxone 2 g a day."}
    ],
    "sources": ["stg2024", "who-meningitis2025"]
   },
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "10 mg IV (2.5 mL) just before or with the first antibiotic dose", "calc": null},
    "note": "Do a malaria RDT first: do not give it if the RDT is positive, as steroids harm cerebral malaria. Stop it if the cause turns out not to be bacterial.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "murtagh-ch20", "malaria2024", "guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "Pre-referral: 2 g (8 vials of 250 mg) IV or IM, once, before transfer", "calc": null},
    "note": "Where only 250 mg vials are stocked. Murtagh advises giving the first antibiotic dose before the patient reaches hospital.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["murtagh-ch20", "stg2024"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "who-meningitis2025", "murtagh-ch20"],
  "short": "Meningitis or encephalitis",
  "weights": {"fever": 2, "headache": 2, "diarrhoea-vomiting": 0.4, "dizziness": 0.2, "rash-itch": 0.3, "animal-bite": 0.1},
  "signs": ["neck stiffness", "stiff neck", "purpura", "purpuric", "non blanching"],
  "look": [
   {"sys": "cns", "text": "Neck stiffness, GCS, Kernig, focal signs"},
   {"sys": "skin", "text": "Non-blanching rash"},
   {"sys": "ent", "text": "Ear infection"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Possible meningitis: first antibiotic dose now (see Treatment), check the RBS and a malaria RDT, and refer",
   "words": [
    "neck stiffness",
    "stiff neck",
    "purpura",
    "purpuric",
    "non blanching",
    "confusion",
    "confused",
    "drowsy",
    "drowsiness",
    "fits",
    "a fit",
    "had fit",
    "seizure",
    "seizures",
    "convulsion",
    "convulsions",
    "convulsed",
    "altered consciousness",
    "altered sensorium",
    "altered mental"
   ],
   "only": {
    "complaints": ["fever", "headache"],
    "words": [
     "fever",
     "febrile",
     "fvr",
     "temp",
     "high temp",
     "pyrexia",
     "puo",
     "fuo",
     "headache",
     "neck stiffness",
     "stiff neck",
     "photophobia",
     "purpura",
     "purpuric",
     "non blanching"
    ]
   },
   "sameAs": "head-injury",
   "needs": {
    "dizziness": [
     "fever",
     "febrile",
     "fvr",
     "temp",
     "high temp",
     "pyrexia",
     "puo",
     "fuo",
     "neck stiffness",
     "stiff neck",
     "photophobia",
     "purpura",
     "purpuric",
     "non blanching",
     "meningitis"
    ],
    "rash-itch": [
     "fever",
     "febrile",
     "fvr",
     "temp",
     "high temp",
     "pyrexia",
     "puo",
     "fuo",
     "neck stiffness",
     "stiff neck",
     "photophobia",
     "meningitis"
    ]
   },
   "more": [
    {
     "text": "Purpura with a fever: possible meningococcal infection. First antibiotic now, before the journey (see Treatment), mask, refer now",
     "words": ["meningococcal", "meningococcaemia", "meningococcemia"],
     "only": {
      "complaints": ["rash-itch"]
     },
     "all": [
      [
       "purple",
       "purple spots",
       "purple rash",
       "purple spot",
       "purpura",
       "purpuric",
       "do not fade",
       "does not fade",
       "not fading",
       "non blanching",
       "do not blanch",
       "does not blanch"
      ],
      [
       "fever",
       "febrile",
       "fvr",
       "temp",
       "high temp",
       "pyrexia",
       "puo",
       "fuo",
       "drowsy",
       "confused",
       "neck stiffness",
       "stiff neck",
       "hypotension",
       "hypotensive",
       "low bp",
       "bp low",
       "bp falling",
       "in shock",
       "bp 50",
       "bp 60",
       "bp 70",
       "bp 80"
      ]
     ]
    },
    {
     "text": "Fever, headache and dislike of light: look for meningitis now. Stiff neck, Kernig, non-blanching rash, GCS. Any of them, or still in doubt: first antibiotic dose now (see Treatment), refer",
     "only": {
      "complaints": ["fever", "headache"]
     },
     "all": [
      ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo"],
      ["headache", "head ache", "headaches", "severe headache", "head pain", "pain in head", "pain in the head"],
      [
       "photophobia",
       "cannot look at light",
       "cannot look at the light",
       "unable to look at light",
       "not able to look at light",
       "light hurts",
       "light hurts eyes",
       "light hurts the eyes",
       "eyes hurt in light",
       "dislikes light",
       "dislike of light",
       "sensitive to light",
       "sensitivity to light",
       "light sensitivity",
       "cannot tolerate light",
       "cannot bear light",
       "afraid of light",
       "avoids light",
       "light sensitive",
       "bothered by light",
       "pain on looking at light"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["stiff-neck", 3],
   ["kernig", 3],
   ["brudzinski", 3],
   ["gcs-low", 2],
   ["no-fade", 3],
   ["petechiae", 2],
   ["drowsy", 2],
   ["font-bulge", 1],
   ["pus-ear", 1]
  ]
 }
});
