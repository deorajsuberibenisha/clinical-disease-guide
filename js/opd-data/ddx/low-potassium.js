OPD_DATA.add("ddx", {
 "low-potassium": {
  "name": "Hypokalaemia or periodic paralysis",
  "page": "periodic-paralysis",
  "ask": [
   "Limbs weak within hours, often on waking; face and breathing spared?",
   "Loose stools, vomiting, furosemide, IV fluids without potassium?",
   "A heavy meal, sweets or hard work the day before? Attacks before?",
   "Weight loss, tremor, tachycardia? Hyperthyroidism, above all in a young man."
  ],
  "exam": ["general", "motor", "leg-nerves", "heart", "pulse", "neck"],
  "tests": [
   {"test": "rft", "supports": "Potassium under 3.5", "against": "Normal between attacks"},
   {"test": "ecg", "supports": "U waves, flat T, long QU", "against": ""},
   {"test": "tsh", "supports": "Every one with an attack", "against": ""},
   {"test": "ck", "supports": "Under 2.5: muscle breaks down", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "POTASSIUM CHLORIDE",
    "formulation": "Potassium chloride 600mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 tablet (600 mg, 8 mmol) 2 to 3 times a day with food and a full glass of water", "calc": null},
    "note": "Mild weakness, potassium 3 to 3.5. Check again in 2 days. Stop when it is normal.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: give less in renal impairment: the potassium climbs."}
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "POTASSIUM CHLORIDE",
    "formulation": "Potassium chloride 600mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "An attack, and swallows well: 0.2 to 0.4 mmol/kg every 30 minutes (at 50 kg 2 tablets) until the strength comes back; at most 200 mmol (25 tablets) in 24 hours",
     "calc": null
    },
    "note": "With the ECG, potassium every 1 to 2 hours: it overshoots as the attack ends, so stop early.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: give less in renal impairment: the potassium climbs."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "POTASSIUM CHLORIDE",
    "formulation": "Potassium chloride 15% injection (10mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Cannot swallow, an arrhythmia, or potassium under 2.5: 20 mmol (1 ampoule of 10 mL) mixed into 500 mL of normal saline IV over 2 hours",
     "calc": null
    },
    "note": "Never undiluted, never as a push, at most 10 mmol an hour in an arm vein. In an attack keep the saline and the glucose small: both push the potassium down. Stocked from DH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: give less in renal impairment: the potassium climbs."}
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "murtagh-ch57"],
  "short": "Hypokalaemia or periodic paralysis",
  "weights": {"limb-weakness": 1},
  "signs": [
   "periodic paralysis",
   "hypokalaemia",
   "hypokalemia",
   "low potassium",
   "hypokalemic paralysis",
   "hypokalaemic paralysis",
   "u waves",
   "u wave"
  ],
  "look": [
   {"sys": "cns", "text": "Limp limbs, reflexes weak; face and breathing spared"},
   {"sys": "nodes", "text": "Goitre"},
   {"sys": "cvs", "text": "Irregular pulse"}
  ],
  "first": [
   {"test": "rft", "when": null},
   {"test": "ecg", "when": null},
   {"test": "tsh", "when": null}
  ],
  "avoid": "Glucose infusion in hypokalaemic paralysis: the potassium drops further",
  "act": {
   "text": "Weak limbs on waking, after loose stools, a heavy meal or a diuretic, or with thyroid signs: potassium and ECG now. Treat at once (see Treatment), no IV push, no glucose infusion",
   "words": [
    "periodic paralysis",
    "hypokalaemia",
    "hypokalemia",
    "low potassium",
    "hypokalemic paralysis",
    "hypokalaemic paralysis",
    "u waves",
    "u wave"
   ],
   "all": [
    [
     "on waking",
     "since waking",
     "since waking up",
     "after waking",
     "woke up",
     "woke up with",
     "wakes up",
     "after sleep",
     "woke up weak",
     "after heavy meal",
     "after a heavy meal",
     "after big meal",
     "after a feast",
     "after rest",
     "after exercise",
     "after heavy work",
     "similar episodes",
     "similar episode",
     "same episode before",
     "previous episodes",
     "recurrent",
     "attacks",
     "again and again",
     "comes and goes",
     "recovers by itself",
     "diarrhoea",
     "loose stools",
     "loose stool",
     "loose motion",
     "loose motions",
     "vomiting",
     "vomited",
     "watery stool",
     "watery stools",
     "furosemide",
     "frusemide",
     "hydrochlorothiazide",
     "diuretic",
     "diuretics",
     "water tablet",
     "laxative",
     "laxatives",
     "low potassium",
     "hypokalaemia",
     "hypokalemia",
     "periodic paralysis",
     "thyroid",
     "hyperthyroidism",
     "thyrotoxicosis",
     "palpitation",
     "palpitations",
     "goitre"
    ]
   ],
   "sites": ["legs", "proximal", "tetany"],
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
    "weakness of one side",
    "one sided weakness",
    "slurred speech"
   ]
  },
  "avoidOnly": {
   "sites": ["legs", "proximal"]
  },
  "finds": [
   ["legs-weak", 3],
   ["reflex-lost", 2],
   ["proximal", 2],
   ["irregular", 2],
   ["goitre", 2],
   ["fine-tremor", 1],
   ["no-stand", 1]
  ]
 }
});
