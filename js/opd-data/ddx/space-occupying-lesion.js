OPD_DATA.add("ddx", {
 "space-occupying-lesion": {
  "name": "Raised intracranial pressure (tumour, abscess, subdural haematoma)",
  "page": "brain-tumour-adult",
  "ask": [
   "Getting steadily worse over days to weeks?",
   "Worst on waking, or waking the patient, with vomiting (sometimes without nausea first)?",
   "Worse on coughing, sneezing, straining or bending?",
   "New seizures, weakness, unsteadiness, a change in personality, or confusion?",
   "HIV, cancer, TB, a recent ear or sinus infection, a head injury or anticoagulants? Or a young overweight woman with brief greying-out of vision (idiopathic intracranial hypertension)?"
  ],
  "exam": ["general", "cns", "fundi", "eyes", "mouth-ears"],
  "tests": [
   {
    "test": "ct-head",
    "supports": "A mass, abscess, subdural collection or swelling",
    "against": "A normal CT does not exclude early infection, cryptococcal meningitis or venous thrombosis (Murtagh). MRI is at NRH"
   },
   {
    "test": "hiv-rapid",
    "supports": "A weak immune system raises the chance of TB, cryptococcal infection, toxoplasmosis or lymphoma",
    "against": ""
   },
   {"test": "cxr", "supports": "Lung cancer (the commonest source of brain secondaries) or TB", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For pain while arranging a CT scan. No lumbar puncture until a scan has excluded a mass: it can cause the brain to herniate (Murtagh; this guide's IIH chapter).",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "On specialist advice, for swelling around a tumour: 8 to 16 mg a day (2 to 4 mL IV or IM), then the lowest dose that works",
     "calc": null
    },
    "note": "Not for a chronic subdural haematoma (it worsened outcomes), and not before a biopsy if lymphoma is possible (this guide's brain tumour and subdural chapters).",
    "link": "#/drug/dexamethasone",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Dexamethasone: the NEMF advises avoiding it in breastfeeding; this guide's card calls it compatible."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch45"],
  "short": "Raised intracranial pressure",
  "weights": {"headache": 2, "diarrhoea-vomiting": 0.4, "dizziness": 0.4, "limb-weakness": 0.7, "consciousness": 0.8},
  "signs": [],
  "look": [
   {"sys": "eyes", "text": "Papilloedema"},
   {"sys": "cns", "text": "Weakness, unsteady walking"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Refer for a CT head; no lumbar puncture before it",
   "words": ["papilloedema", "papilledema", "worst on waking", "worse on waking"],
   "all": [
    ["headache", "ha", "head ache"],
    [
     "vomiting in the morning",
     "morning vomiting",
     "vomiting on waking",
     "morning headache",
     "worse each week",
     "getting worse",
     "progressive",
     "hiv",
     "tb",
     "cancer"
    ]
   ],
   "sites": ["unsteady"],
   "more": [
    {
     "text": "Weakness that grows week by week, with morning headache, vomiting, seizures or a known cancer: brain tumour or abscess until a CT. Refer today, no lumbar puncture first",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "sites": ["stroke", "limb", "face", "facenumb"],
     "all": [
      [
       "for weeks",
       "since weeks",
       "getting worse",
       "worsening",
       "progressive",
       "gradually",
       "increasing",
       "known cancer"
      ],
      ["headache", "morning headache", "vomiting", "seizure", "seizures", "fits", "known cancer"]
     ]
    },
    {
     "text": "Mind, walk or headache changed or worse over weeks, above all after a fall, with an anticoagulant or alcohol: subdural haematoma, tumour or abscess until a CT. RBS, refer today, now when drowsy; no lumbar puncture first",
     "only": {
      "complaints": ["consciousness"]
     },
     "all": [
      [
       "confused",
       "confusion",
       "disoriented",
       "disorientation",
       "not oriented",
       "delirium",
       "delirious",
       "altered sensorium",
       "altered mental status",
       "altered behaviour",
       "altered consciousness",
       "encephalopathy",
       "drowsy",
       "drowsiness",
       "lethargic",
       "stupor",
       "obtunded",
       "hard to wake",
       "semi conscious",
       "semiconscious",
       "not fully conscious",
       "low gcs",
       "gcs low",
       "unconscious",
       "unresponsive",
       "coma",
       "comatose",
       "not waking",
       "not waking up",
       "not responding",
       "hallucinations",
       "hallucinating",
       "seeing things",
       "agitated",
       "abnormal behaviour",
       "staring"
      ],
      [
       "morning headache",
       "for weeks",
       "worse every week",
       "headache for weeks",
       "known cancer",
       "personality change"
      ]
     ]
    },
    {
     "text": "Mind, walk or headache changed or worse over weeks, above all after a fall, with an anticoagulant or alcohol: subdural haematoma, tumour or abscess until a CT. RBS, refer today, now when drowsy; no lumbar puncture first",
     "only": {
      "complaints": ["consciousness"]
     },
     "words": [
      "confused",
      "confusion",
      "disoriented",
      "disorientation",
      "not oriented",
      "delirium",
      "delirious",
      "altered sensorium",
      "altered mental status",
      "altered behaviour",
      "altered consciousness",
      "encephalopathy",
      "drowsy",
      "drowsiness",
      "lethargic",
      "stupor",
      "obtunded",
      "hard to wake",
      "semi conscious",
      "semiconscious",
      "not fully conscious",
      "low gcs",
      "gcs low"
     ],
     "aged": {"consciousness": 15},
     "unless": ["known dementia", "for years", "since years"]
    }
   ]
  },
  "finds": [
   ["papilloedema", 3],
   ["hemiparesis", 2],
   ["unsteady", 2],
   ["sixth", 2],
   ["dysphasia", 1]
  ]
 }
});
