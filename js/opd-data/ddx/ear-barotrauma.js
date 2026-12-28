OPD_DATA.add("ddx", {
 "ear-barotrauma": {
  "name": "Barotrauma or Eustachian tube dysfunction",
  "page": "eustachian-tube-dysfunction",
  "ask": [
   "Full or popping, hearing dull, with a viral URTI or on a pass?",
   "Pain on landing, driving down or diving?",
   "Vertigo and deafness after a dive or strain? Inner ear: ENT today."
  ],
  "exam": ["ears", "hearing", "nose-sinuses"],
  "tests": [],
  "treatment": [
   {
    "formulary": "OXYMETAZOLINE",
    "formulation": "Oxymetazoline 0.05% nasal drop (5mL)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 to 2 drops in each nostril twice a day, for 3 days at most", "calc": null},
    "note": "Only with a blocked nose. Care with hypertension and heart disease (NEMF). Stocked from the district hospital up.",
    "link": "#/drug/oxymetazoline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Oxymetazoline: NEMF pregnancy category C. Saline first."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Swallow, yawn, chew; blow gently against a pinched nose. Most clear in days to weeks. No flying or diving with a viral URTI. Over 3 months, or one side only: ENT.",
  "sources": ["guide", "neml2025", "murtagh-ch39"],
  "short": "Barotrauma or Eustachian tube dysfunction",
  "weights": {"ear": 1.4},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Drum drawn in, red or with blood behind; nose"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["drum-in", 3],
   ["drum-dull", 1]
  ]
 }
});
