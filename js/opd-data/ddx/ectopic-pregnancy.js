OPD_DATA.add("ddx", {
 "ectopic-pregnancy": {
  "name": "Ectopic pregnancy",
  "page": "ectopic-preg",
  "ask": [
   "Last normal period? Late, missed, or lighter than usual?",
   "Bleeding, even slight? It can be mistaken for a period.",
   "Fainting, dizziness, or pain at the tip of the shoulder?",
   "PID, an ectopic, or tubal surgery before; trying for a baby for long; an IUD or sterilised?",
   "Using contraception does not exclude it."
  ],
  "exam": ["general", "abdomen", "pelvic"],
  "tests": [
   {
    "test": "pregnancy-test",
    "supports": "Positive: ectopic until an ultrasound shows a pregnancy in the womb",
    "against": "A negative urine test makes it very unlikely"
   },
   {
    "test": "ultrasound-abdomen",
    "supports": "Empty womb with a positive test; free fluid",
    "against": "A pregnancy seen in the womb"
   },
   {
    "test": "cbc",
    "supports": "Hb; send blood for group and cross-match",
    "against": "A normal Hb early does not exclude bleeding"
   }
  ],
  "treatment": [
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "In shock: 20 mL/kg fast, then blood", "calc": null},
    "note": "Two large IV lines, blood group and cross-match, keep warm, and go now to a hospital that can operate (STG 2024).",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Pain relief (STG 2024). Small doses: watch the BP.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor kidney function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["stg2024", "guide"]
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
    "note": "For mild pain, in a stable patient.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "DICLOFENAC SODIUM",
    "formulation": "Diclofenac sodium 25mg/mL for both IM and IV injection (3mL) ampoule",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No diclofenac or ibuprofen", "calc": null},
    "note": "Bleeding is the danger.",
    "link": "#/drug/diclofenac",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diclofenac: avoid in pregnancy, especially from 20 weeks (this guide's diclofenac card; NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: diclofenac is not recommended in moderate kidney impairment."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "NEMF: diclofenac is not recommended in severe kidney impairment."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch94"],
  "short": "Ectopic pregnancy",
  "weights": {
   "abdominal-pain": 1.4,
   "diarrhoea-vomiting": 0.5,
   "urine-symptoms": 0.4,
   "back-pain": 0.4,
   "joint-pain": 0.2,
   "dizziness": 0.5,
   "vaginal-discharge": 0.5
  },
  "signs": [
   "missed period",
   "missed periods",
   "missed her period",
   "missed my period",
   "period is late",
   "period late",
   "late period",
   "overdue period",
   "amenorrhoea",
   "amenorrhea",
   "positive pregnancy test",
   "pregnancy test positive",
   "upt positive",
   "positive upt"
  ],
  "look": [
   {"sys": "general", "text": "Pallor, fast pulse, low BP"},
   {"sys": "abdomen", "text": "One-sided lower tenderness; cervical motion tenderness"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Possible ectopic: two IV lines, blood group, ultrasound, refer now",
   "words": [
    "missed period",
    "missed periods",
    "missed her period",
    "missed my period",
    "period is late",
    "period late",
    "late period",
    "overdue period",
    "amenorrhoea",
    "amenorrhea",
    "positive pregnancy test",
    "pregnancy test positive",
    "upt positive",
    "positive upt"
   ],
   "all": [
    ["pain", "ache", "cramps", "cramp"],
    ["collapse", "collapsed", "fainted", "fainting", "syncope", "passed out", "loss of consciousness"]
   ],
   "sex": "f",
   "only": {
    "complaints": ["abdominal-pain"],
    "words": [
     "pain",
     "ache",
     "cramps",
     "cramp",
     "bleeding",
     "spotting",
     "collapse",
     "collapsed",
     "fainted",
     "fainting",
     "syncope",
     "passed out",
     "blackout",
     "blacked out",
     "loss of consciousness",
     "lost consciousness",
     "loc",
     "unconscious",
     "shoulder tip"
    ]
   },
   "more": [
    {
     "text": "Possible ectopic: two IV lines, blood group, ultrasound, refer now",
     "words": ["ruptured ectopic"],
     "sex": "f",
     "only": {
      "complaints": ["vaginal-discharge"]
     },
     "all": [
      ["blood stained", "blood tinged", "bloody", "brownish", "brown discharge"],
      [
       "missed period",
       "missed periods",
       "missed her period",
       "missed my period",
       "period is late",
       "period late",
       "late period",
       "overdue period",
       "amenorrhoea",
       "amenorrhea",
       "positive pregnancy test",
       "pregnancy test positive",
       "upt positive",
       "positive upt"
      ]
     ]
    }
   ]
  },
  "who": "fertile",
  "test": ["pregnancy test", "urine pregnancy test", "upt", "hcg", "beta hcg", "urine hcg"]
 }
});
