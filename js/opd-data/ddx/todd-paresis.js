OPD_DATA.add("ddx", {
 "todd-paresis": {
  "name": "Todd paresis (weakness after a seizure)",
  "page": "epilepsy-adult",
  "ask": [
   "A seizure seen just before, tongue bitten?",
   "Getting better by the hour, gone within a day?",
   "First seizure, fever, a blow, over 30? CT.",
   "Woke up weak and nobody saw a seizure? Treat as a stroke."
  ],
  "exam": ["general", "cns", "motor", "cranial", "mouth-ears"],
  "tests": [
   {"test": "rbs", "supports": "Every one, now", "against": ""},
   {"test": "ct-head", "supports": "First one, not gone in a day, fever, a blow, over 30", "against": ""},
   {"test": "rft", "supports": "", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Stroke until it is going: write down the time, RBS, and ring for a CT when it is no better within an hour. Gone: look for the cause of the seizure and see its card.",
  "sources": ["guide", "murtagh-ch120"],
  "short": "Todd paresis (after a seizure)",
  "weights": {"limb-weakness": 0.5},
  "signs": ["todd paresis", "todds paresis", "todd s paresis", "todds palsy"],
  "look": [
   {"sys": "cns", "text": "Power now, and again every 15 minutes; GCS"},
   {"sys": "ent", "text": "Bite on the side of the tongue"},
   {"sys": "head", "text": "Wound, swelling"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "ct-head", "when": "first seizure, or no better in an hour"}
  ],
  "avoid": null,
  "act": {
   "text": "Weak after a seizure: RBS now, write the time. It counts as a stroke until the strength is coming back. No better within an hour, a first seizure, fever or a blow: CT head, refer now",
   "words": ["todd paresis", "todds paresis", "todd s paresis", "todds palsy"],
   "all": [],
   "sites": ["afterfit"],
   "only": {
    "complaints": ["limb-weakness"]
   },
   "more": [
    {
     "text": "Weak after a seizure: RBS now, write the time. It counts as a stroke until the strength is coming back. No better within an hour, a first seizure, fever or a blow: CT head, refer now",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "sites": ["stroke", "limb", "legs"],
     "all": [
      ["seizure", "seizures", "fit", "fits", "had a fit", "convulsion", "convulsions", "epilepsy", "epileptic"]
     ]
    }
   ]
  },
  "finds": [
   ["hemiparesis", 2],
   ["plantar-up", 1],
   ["drowsy", 1],
   ["confused", 1]
  ]
 }
});
