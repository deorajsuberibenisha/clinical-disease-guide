OPD_DATA.add("ddx", {
 "hyphaema": {
  "name": "Hyphaema or traumatic iritis",
  "page": "eye-injury",
  "ask": [
   "Ball, fist, stick or stone?",
   "Blurred since then? Drowsy or vomiting?",
   "Photophobia, a dull ache? Iritis.",
   "Warfarin, aspirin, a bleeding disorder?"
  ],
  "exam": ["eyes", "cns"],
  "tests": [
   {"test": "slit-lamp", "supports": "Every one, today", "against": ""},
   {"test": "iop", "supports": "The blood can block the outflow", "against": ""}
  ],
  "treatment": [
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
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No aspirin, ibuprofen or diclofenac", "calc": null},
    "note": "They make it bleed more. Paracetamol instead.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Rigid shield, rest with the head up, eye team today, sitting up on the way.",
  "sources": ["stg2024", "guide", "murtagh-ch40"],
  "short": "Hyphaema or traumatic iritis",
  "weights": {"eye": 0.2},
  "signs": ["hyphaema", "hyphema", "traumatic iritis"],
  "look": [
   {"sys": "eyes", "text": "Sitting up: blood level in front of the iris"},
   {"sys": "cns", "text": "GCS"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Blood in front of the pupil: hyphaema. Sit up, rigid shield, rest, no NSAID, eye team today",
   "words": [
    "hyphaema",
    "hyphema",
    "traumatic iritis",
    "hyphaema",
    "hyphema",
    "blood in front of the pupil",
    "blood in front of pupil",
    "blood in the anterior chamber",
    "blood in anterior chamber",
    "blood level in eye",
    "blood level in the eye",
    "blood inside eye",
    "blood inside the eye",
    "blood behind the cornea"
   ],
   "only": {
    "complaints": ["eye"]
   }
  },
  "finds": [
   ["blood-level", 3],
   ["acuity", 2]
  ]
 }
});
