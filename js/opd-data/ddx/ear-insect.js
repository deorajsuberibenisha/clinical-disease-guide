OPD_DATA.add("ddx", {
 "ear-insect": {
  "name": "Insect or leech in the ear",
  "page": "ent-foreignbody",
  "ask": [
   "Sudden pain and noise, something moves?",
   "Eardrum whole before: no discharge, no hole?",
   "All of it out: legs, head of a tick?"
  ],
  "exam": ["ears"],
  "tests": [],
  "treatment": [
   {
    "formulary": "LIGNOCAINE",
    "formulation": "Lignocaine 2% injection (plain) with preservative (30mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Fill the canal once, bad ear up, until nothing moves; 20 minutes also numbs it a little",
     "calc": null
    },
    "note": "It kills the insect and numbs the canal. Only with a whole eardrum: vertigo can follow. None at hand: cooking oil. The STG allows no oil for a foreign body; a live insect is the exception.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["roberts-ch64", "guide"]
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
  "noFirstLineVerdict": "Kill it first, then forceps, hook or syringe. Look again at the drum.",
  "sources": ["roberts-ch64", "guide", "murtagh-ch39"],
  "short": "Insect or leech in the ear",
  "weights": {"ear": 0.8},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "What it is, alive or dead; the drum after"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["ear-live", 3]
  ]
 }
});
