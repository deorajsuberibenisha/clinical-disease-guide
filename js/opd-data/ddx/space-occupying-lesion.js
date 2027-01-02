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
  "weights": {
   "headache": 2,
   "diarrhoea-vomiting": 0.4,
   "dizziness": 0.4,
   "limb-weakness": 0.7,
   "consciousness": 0.8,
   "fits": 0.9
  },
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
    },
    {
     "text": "A seizure with a headache for weeks, morning vomiting, ear discharge, cancer, TB or HIV: an abscess, tumour or brain infection until a scan. RBS, temperature, look at the discs, no lumbar puncture first, refer today for a CT head",
     "only": {
      "complaints": ["fits"]
     },
     "all": [
      [
       "seizure",
       "seizures",
       "siezure",
       "siezures",
       "convultion",
       "convultions",
       "fiting",
       "ceizure",
       "ceizures",
       "convulsive episode",
       "convulsive episodes",
       "convulsion",
       "convulsions",
       "convulsed",
       "convulsing",
       "fit",
       "fits",
       "a fit",
       "had fit",
       "had a fit",
       "had fits",
       "fitting",
       "gtcs",
       "epileptic fit",
       "epileptic attack",
       "status epilepticus",
       "jerking of limbs",
       "jerking of all limbs",
       "jerking of all four limbs",
       "jerking of arms and legs",
       "jerking of hands and legs",
       "jerking of body",
       "jerking of whole body",
       "jerky movements",
       "jerking movements",
       "body was jerking",
       "jerking all over",
       "tonic clonic",
       "uprolling of eyes",
       "up rolling of eyes",
       "uprolled eyes",
       "eyes rolled up",
       "rolling up of eyes",
       "abnormal body movements",
       "abnormal body movement",
       "frothing from mouth",
       "frothing from the mouth",
       "froth from mouth",
       "shaking of whole body",
       "whole body shaking"
      ],
      [
       "headache for weeks",
       "headache since weeks",
       "headache for months",
       "headache since months",
       "headache for 2 weeks",
       "headache for 3 weeks",
       "headache for 4 weeks",
       "headache for 5 weeks",
       "headache for 6 weeks",
       "headache for 8 weeks",
       "headache for 1 month",
       "headache for 2 months",
       "headache for 3 months",
       "headache for 4 months",
       "headache for 5 months",
       "headache for 6 months",
       "headache since 2 weeks",
       "headache since 3 weeks",
       "headache since 4 weeks",
       "headache since 5 weeks",
       "headache since 6 weeks",
       "headache since 8 weeks",
       "headache since 1 month",
       "headache since 2 months",
       "headache since 3 months",
       "headache since 4 months",
       "headache since 5 months",
       "headache since 6 months",
       "headache x 2 weeks",
       "headache x 3 weeks",
       "headache x 4 weeks",
       "headache x 5 weeks",
       "headache x 6 weeks",
       "headache x 8 weeks",
       "headache x 1 month",
       "headache x 2 months",
       "headache x 3 months",
       "headache x 4 months",
       "headache x 5 months",
       "headache x 6 months",
       "headache 2 weeks",
       "headache 3 weeks",
       "headache 2 months",
       "morning vomiting",
       "vomiting in the morning",
       "vomiting in mornings",
       "vomiting on waking",
       "morning headache",
       "ear discharge",
       "discharging ear",
       "discharge from ear",
       "pus from ear",
       "ear pus",
       "hiv",
       "plhiv",
       "known cancer",
       "ca lung",
       "ca breast",
       "lung cancer",
       "breast cancer",
       "on chemotherapy",
       "headache every morning",
       "headaches every morning",
       "vomiting every morning",
       "vomits every morning",
       "headache every morning",
       "headaches every morning",
       "vomiting every morning",
       "vomits every morning"
      ]
     ]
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
