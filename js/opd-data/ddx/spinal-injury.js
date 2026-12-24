OPD_DATA.add("ddx", {
 "spinal-injury": {
  "name": "Injury of the spine",
  "page": "spinal-injury-adult",
  "ask": [
   "How far did they fall, and on what? A tree, a roof, a cliff, a vehicle, falling rock?",
   "Landed on the feet or buttocks? Look at the heels too.",
   "Weak, numb or tingling legs? Can they pass urine?",
   "Over 65, a stiff spine, or a steroid? A small fall is enough.",
   "Belly, chest, pelvis and head: what else is hurt?"
  ],
  "exam": ["general", "back", "leg-nerves", "cns", "chest", "abdomen", "msk"],
  "tests": [
   {
    "test": "xray-spine",
    "supports": "Whole painful part, front and side",
    "against": "A normal film with weak legs or bad pain still needs a CT or MRI"
   },
   {"test": "mri-spine", "supports": "Weak or numb legs", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Blood in the belly", "against": ""},
   {"test": "cbc", "supports": "Blood loss", "against": ""},
   {"test": "urine-re", "supports": "Blood: the kidney", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "For severe pain. Watch the breathing and the BP.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor kidney function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["neml2025", "stg2024", "guide"]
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
    "note": "Milder pain, when nothing is broken.",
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
    "dose": {"text": "No diclofenac or ibuprofen until bleeding has been excluded", "calc": null},
    "note": "Think of the belly, the chest and the pelvis first.",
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
    "sources": ["guide"]
   },
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid for an injured cord", "calc": null},
    "note": "No clear benefit, and more infections.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Dexamethasone: the NEMF advises avoiding it in breastfeeding; this guide's card calls it compatible."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Collar if the neck may be hurt, a firm board for moving only, log roll. Refer with weak legs, a broken vertebra, or pain that stops them walking.",
  "sources": ["stg2024", "guide"],
  "short": "Spine injury",
  "weights": {"back-pain": 0.3, "fever": -2, "chest-pain": 0.2},
  "signs": [],
  "look": [
   {"sys": "msk", "text": "Log roll: tender spine, a step, bruises; heels and pelvis"},
   {"sys": "cns", "text": "Power, feeling, anal tone"}
  ],
  "first": [
   {"test": "xray-spine", "when": null}
  ],
  "avoid": "Sitting or standing them up before the spine is cleared",
  "act": {
   "text": "Possible spine injury: keep the spine still (log roll, collar if the neck may be hurt), pain relief, X-ray, look for other injuries, refer",
   "words": [
    "fell from",
    "fall from",
    "fallen from",
    "from a tree",
    "from tree",
    "from a roof",
    "from a cliff",
    "from height",
    "from a height",
    "rta",
    "rtc",
    "road traffic accident",
    "road accident",
    "vehicle accident",
    "car accident",
    "bike accident",
    "motorbike accident",
    "accident",
    "landslide",
    "crushed",
    "rock fall",
    "hit by a vehicle",
    "rolled over"
   ],
   "only": {
    "complaints": ["back-pain"]
   }
  },
  "finds": [
   ["spine-bruise", 3],
   ["one-vertebra", 3],
   ["step", 2],
   ["numb-level", 3],
   ["legs-weak", 2],
   ["anal-tone", 2]
  ]
 }
});
