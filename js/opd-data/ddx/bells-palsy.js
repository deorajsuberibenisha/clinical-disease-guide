OPD_DATA.add("ddx", {
 "bells-palsy": {
  "name": "Bell palsy",
  "page": "bells-palsy-adult",
  "ask": [
   "Forehead too, and the eye does not close? The nerve. Forehead moves: stroke.",
   "Within 3 days, arm, leg and speech normal?",
   "Ear pain with blisters, a discharging ear, a lump in front of the ear? Another cause.",
   "Both sides, slow over weeks, or again? Refer."
  ],
  "exam": ["cranial", "ears", "mouth-ears", "eyes", "skin-nerves", "motor"],
  "tests": [
   {"test": "rbs", "supports": "Diabetes; before the steroid", "against": ""},
   {"test": "hiv-rapid", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "50 mg (2 and a half tablets) once a day for 10 days. Or 60 mg (3 tablets) for 5 days, then 10 mg less each day for 5 days",
     "calc": null
    },
    "note": "From 16 years, within 72 hours. Check the RBS. Not with a discharging ear or possible TB. Stocked from DH.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; weigh it with the obstetrician."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CARBOXYMETHYLCELLULOSE",
    "formulation": "Carboxymethyl cellulose 1% eye drop (10mL)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 to 2 drops in the open eye every 3 to 4 hours by day, until it closes", "calc": null},
    "note": "Tape the lid shut at night. Stocked from DH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 400mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No acyclovir alone", "calc": null},
    "note": "Alone it does nothing for Bell palsy. Blisters on the ear or palate: that is Ramsay Hunt syndrome, which needs it.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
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
  "noFirstLineVerdict": "Most recover within 3 months. Massage the face, chew on both sides. See again in 1 week, then at 1 to 2 months. Red or painful eye: eye unit today. No recovery at 3 months, or a new sign: refer.",
  "sources": ["guide", "stg2024", "murtagh-ch22"],
  "short": "Bell palsy",
  "weights": {"limb-weakness": 1.2},
  "signs": [
   "bell palsy",
   "bells palsy",
   "bell s palsy",
   "lmn facial palsy",
   "facial palsy lmn",
   "lower motor neuron facial palsy",
   "lower motor neurone facial palsy",
   "bell phenomenon"
  ],
  "look": [
   {"sys": "cns", "text": "Forehead and eye closure; then arms, legs, speech"},
   {"sys": "ent", "text": "Ear canal and palate: blisters, pus; the parotid"},
   {"sys": "eyes", "text": "Dry or red cornea"}
  ],
  "first": [
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Ask them to raise the eyebrows. Forehead still wrinkles, or an arm, a leg or the speech is weak: stroke, refer now. Whole half still and the eye stays open: Bell palsy, treat within 72 hours (see Treatment), tape the eye shut at night",
   "words": [
    "bell palsy",
    "bells palsy",
    "bell s palsy",
    "lmn facial palsy",
    "facial palsy lmn",
    "lower motor neuron facial palsy",
    "lower motor neurone facial palsy",
    "bell phenomenon"
   ],
   "all": [],
   "sites": ["face"],
   "only": {
    "complaints": ["limb-weakness"]
   },
   "unless": [
    "gradual",
    "gradually",
    "slowly",
    "for months",
    "since months",
    "for years",
    "since years",
    "for weeks",
    "since weeks",
    "long standing",
    "old stroke with weakness",
    "slurred speech",
    "one sided weakness",
    "weakness of one side"
   ],
   "under": {"limb-weakness": 30}
  },
  "finds": [
   ["face-lmn", 3]
  ]
 }
});
