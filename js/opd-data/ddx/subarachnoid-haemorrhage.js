OPD_DATA.add("ddx", {
 "subarachnoid-haemorrhage": {
  "name": "Subarachnoid haemorrhage",
  "page": "sah-adult",
  "ask": [
   "How fast did it start: seconds or minutes from the first pain to the worst? Peaking within 5 minutes (most within a minute) is a thunderclap.",
   "The worst headache ever, often at the back of the head and then all over, with neck pain or stiffness?",
   "Collapse, a seizure, vomiting or confusion at the start?",
   "Started on exertion, straining or during sex? It still needs a scan.",
   "A smaller sudden headache in the past few weeks (a warning bleed)?"
  ],
  "exam": ["general", "cns", "fundi", "eyes"],
  "tests": [
   {
    "test": "ct-head",
    "supports": "Blood around the brain; best within 6 hours of onset",
    "against": "A normal scan after 6 hours does not exclude it: a lumbar puncture at least 12 hours after onset is then needed (this guide's SAH chapter)"
   },
   {
    "test": "csf",
    "supports": "Blood, or yellow CSF (xanthochromia), at least 12 hours after onset",
    "against": "Clear CSF without xanthochromia, after a normal CT"
   }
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
    "note": "For pain while arranging urgent transfer for a CT scan; keep the patient lying quietly. Hospitals give stronger pain relief, such as morphine (this guide's SAH chapter).",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 300mg (Effervescent) tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No aspirin", "calc": null},
    "note": "Aspirin and other NSAIDs make bleeding worse.",
    "link": "#/drug/aspirin",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Aspirin: the NEMF lists pregnancy as a caution; avoid high doses late in pregnancy. Paracetamol is the safer choice."
     },
     "breastfeeding": {
      "action": "warn",
      "text": "Aspirin: the NEMF lists breastfeeding as a caution; use paracetamol or ibuprofen instead."
     },
     "minAgeY": 16
    },
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen or other NSAIDs", "calc": null},
    "note": "NSAIDs make bleeding worse.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C), and the guide's headache chapter advises against regular NSAIDs after 20 weeks. Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["guide"]
   },
   {
    "formulary": "NIMODIPINE",
    "formulation": "Nimodipine 30mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Once a bleed is confirmed: 60 mg (2 tablets) every 4 hours for 21 days (specialist)",
     "calc": null
    },
    "note": "Protects against delayed brain ischaemia; reduce the dose if the BP falls (this guide's SAH chapter). Stocked at NRH and RRH.",
    "link": null,
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Nimodipine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch45"],
  "short": "Subarachnoid haemorrhage",
  "weights": {"headache": 2, "dizziness": 0.2, "consciousness": 0.7, "fits": 0.4},
  "signs": [
   "thunderclap",
   "worst headache",
   "worst ever",
   "worst of my life",
   "worst of life",
   "sudden severe",
   "severe sudden",
   "sudden and severe",
   "severe and sudden",
   "suddenly severe",
   "sudden onset severe",
   "sudden headache",
   "sudden onset headache",
   "sudden onset of headache",
   "headache of sudden onset",
   "headache sudden"
  ],
  "look": [
   {"sys": "cns", "text": "Neck stiffness, GCS, focal signs"},
   {"sys": "eyes", "text": "Ptosis with a large pupil"}
  ],
  "first": [],
  "avoid": "Aspirin and NSAIDs if the headache was sudden and severe",
  "act": {
   "text": "Sudden severe headache: refer now for a CT head, within 6 hours if possible",
   "words": [
    "thunderclap",
    "worst headache",
    "worst ever",
    "worst of my life",
    "worst of life",
    "sudden severe",
    "severe sudden",
    "sudden and severe",
    "severe and sudden",
    "suddenly severe",
    "sudden onset severe",
    "sudden headache",
    "sudden onset headache",
    "sudden onset of headache",
    "headache of sudden onset",
    "headache sudden"
   ],
   "more": [
    {
     "text": "Sudden severe headache, then drowsy or confused: subarachnoid haemorrhage. Head up, RBS, refer now for a CT head",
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
      ["thunderclap", "sudden severe headache", "severe headache suddenly", "worst headache", "severe headache"]
     ]
    }
   ]
  },
  "finds": [
   ["stiff-neck", 3],
   ["third", 3],
   ["gcs-low", 2],
   ["papilloedema", 1]
  ],
  "often": "neck stiffness takes hours; refer for a CT on the story"
 }
});
