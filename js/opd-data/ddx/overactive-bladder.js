OPD_DATA.add("ddx", {
 "overactive-bladder": {
  "name": "Overactive bladder",
  "page": "urinary-incontinence-adult",
  "ask": [
   "A sudden need that cannot wait, day and night, without burning?",
   "How much tea, coffee, alcohol and water, and how late in the day?",
   "A water tablet, or a new medicine?",
   "Leaks on the way to the toilet?",
   "Stroke, back trouble, weak legs, or diabetes?"
  ],
  "exam": ["general", "abdomen", "cns", "rectal", "bimanual"],
  "tests": [
   {"test": "urine-re", "supports": "Clean", "against": "Infection, blood or glucose: treat that first"},
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "How much urine is left after passing it", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "OXYBUTYNIN",
    "formulation": "Oxybutynin 2.5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg (2 tablets) 2 to 3 times a day, after 6 weeks of bladder training", "calc": null},
    "note": "Stocked at RRH and NRH. Not with a poor stream or retention, glaucoma or myasthenia (NEMF). Older people: 2.5 mg twice daily; not when frail or forgetful.",
    "link": null,
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Oxybutynin: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Bladder training for 6 weeks comes first: pass urine by the clock, and add half an hour every few days. Less tea, coffee and alcohol; little to drink in the evening.",
  "sources": ["guide", "neml2025", "murtagh-ch64"],
  "short": "Overactive bladder",
  "weights": {"urine-symptoms": 1, "fever": -2, "vaginal-discharge": 0.35},
  "signs": [],
  "look": [
   {"sys": "cns", "text": "Leg power and reflexes"}
  ],
  "first": [
   {"test": "urine-re", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["legs-weak", 1],
   ["reflex-brisk", 1]
  ]
 }
});
