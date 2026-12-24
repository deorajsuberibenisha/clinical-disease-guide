OPD_DATA.add("ddx", {
 "cluster-headache": {
  "name": "Cluster headache",
  "page": "cluster-headache",
  "ask": [
   "Attacks of severe pain around or behind one eye, always the same side, lasting 15 minutes to 3 hours?",
   "Restless, pacing or rocking during the attack, rather than lying still?",
   "On the same side: a red, watering eye, a blocked or runny nostril, or a drooping eyelid?",
   "Attacks at the same time each day, often 1 to 2 hours after falling asleep, every day for weeks, then gone for months?",
   "Mostly men. Alcohol sets off attacks during a bout."
  ],
  "exam": ["general", "eyes", "cns"],
  "tests": [],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "100% oxygen at 12 to 15 L/min through a non-rebreather mask, sitting up, for 15 to 20 minutes",
     "calc": null
    },
    "note": "Stops most attacks within 15 minutes (this guide's cluster headache chapter), and oxygen is on the NEML down to PHC. Injected or nasal sumatriptan also works but is not on the NEML 2025.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch45", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "To bridge a bout while prevention starts: 50 mg (two 20 mg and two 5 mg tablets) once daily for 10 days, then reduce over 3 weeks",
     "calc": null
    },
    "note": "Short course only; check the glucose in diabetes. Stocked from DH.",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch45", "neml2025"]
   },
   {
    "formulary": "VERAPAMIL",
    "formulation": "Verapamil 40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Prevention during a bout, started by a specialist: 240 to 960 mg a day, every 6 to 8 hours (NEMF), starting low (for example 80 mg, 2 tablets, every 8 hours) with an ECG before each increase",
     "calc": null
    },
    "note": "The first-choice preventive (this guide's chapter). Not with heart block, a slow pulse or heart failure (NEMF). Stocked at NRH and RRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch45", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "Tablets for pain do not help cluster attacks", "calc": null},
    "note": "Paracetamol, NSAIDs, opioids and ergots by mouth work too slowly for attacks this short (this guide's cluster headache chapter).",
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
      "text": "Ibuprofen: avoid in moderate kidney disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch45"],
  "short": "Cluster headache",
  "weights": {"headache": 2, "fever": -1},
  "signs": [],
  "look": [
   {"sys": "eyes", "text": "Red watering eye, drooping lid on the painful side"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["droop-water", 3],
   ["horner", 2]
  ]
 }
});
